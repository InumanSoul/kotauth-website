// Builds the changelog page from Kotauth's CHANGELOG.md at build time.
//
// Source: the file at the release tag that matches VERSION, so the page can never show a release
// the site doesn't know about. Set KOTAUTH_CHANGELOG_PATH to read a local copy instead (offline builds).
import { readFile } from 'node:fs/promises';
import { VERSION } from '@/config/site';

export type Tag = 'Added' | 'Changed' | 'Fixed' | 'Security' | 'Removed' | 'Breaking';
export interface Entry { tag: Tag; html: string }
export interface Release { version: string; date: string; entries: Entry[] }
export interface ReleaseGroup {
  /** "1.37.0", or "1.30.0 – 1.30.2" when patch releases are folded into their minor. */
  label: string;
  date: string;
  current: boolean;
  entries: Entry[];
}

const SECTIONS: ReadonlySet<string> = new Set(['Added', 'Changed', 'Fixed', 'Security', 'Removed']);
const MINOR_RELEASES_SHOWN = 7;

let cached: Promise<ReleaseGroup[]> | undefined;

/** Release groups for the page, newest first. Loaded once per build. */
export function getReleaseGroups(): Promise<ReleaseGroup[]> {
  cached ??= loadSource().then((md) => groupByMinor(parseChangelog(md)));
  return cached;
}

async function loadSource(): Promise<string> {
  const localPath = process.env.KOTAUTH_CHANGELOG_PATH;
  if (localPath) return readFile(localPath, 'utf8');
  const url = `https://raw.githubusercontent.com/inumansoul/kotauth/v${VERSION}/CHANGELOG.md`;
  const res = await fetch(url);
  if (!res.ok) throw new Error(`Changelog: could not fetch ${url} (HTTP ${res.status}). Set KOTAUTH_CHANGELOG_PATH to build offline.`);
  return res.text();
}

export function parseChangelog(md: string): Release[] {
  const releases: Release[] = [];
  const headings = [...md.matchAll(/^## \[(\d+\.\d+\.\d+)\] - (\d{4}-\d{2}-\d{2})\s*$/gm)];
  headings.forEach((h, i) => {
    const body = md.slice(h.index! + h[0].length, headings[i + 1]?.index ?? md.length);
    releases.push({ version: h[1], date: h[2], entries: parseRelease(body) });
  });

  if (releases[0]?.version !== VERSION) {
    throw new Error(
      `Changelog: newest release in CHANGELOG.md is ${releases[0]?.version ?? 'missing'}, but the site's VERSION is ${VERSION}. Update src/config/site.ts.`,
    );
  }
  return releases;
}

function parseRelease(body: string): Entry[] {
  const entries: Entry[] = [];
  const sections = body.split(/^### +(.+?)\s*$/m); // [before, name, content, name, content, …]
  for (let i = 1; i < sections.length; i += 2) {
    const name = sections[i];
    if (!SECTIONS.has(name)) continue; // Migrations, Notes, Chore, Translation keys…
    for (const bullet of topLevelBullets(sections[i + 1])) {
      const lead = leadSentence(bullet);
      const breaking = /^BREAKING(?: CHANGES?)?:?\s*/i.exec(lead);
      entries.push({
        tag: breaking ? 'Breaking' : (name as Tag),
        html: renderInline(breaking ? lead.slice(breaking[0].length) : lead),
      });
    }
  }
  return entries;
}

/** Top-level "- " bullets with their wrapped continuation lines; nested bullets are dropped. */
function topLevelBullets(section: string): string[] {
  const bullets: string[] = [];
  let current: string[] | null = null;
  let nested = false;
  for (const line of section.split('\n')) {
    if (/^- /.test(line)) {
      if (current) bullets.push(current.join(' '));
      current = [line.slice(2).trim()];
      nested = false;
    } else if (current && /^\s+[-*] /.test(line)) {
      nested = true;
    } else if (current && !nested && /^\s+\S/.test(line)) {
      current.push(line.trim());
    } else if (current && line.trim() === '') {
      nested = false;
    }
  }
  if (current) bullets.push(current.join(' '));
  return bullets;
}

/** The bullet's bold lead sentence, or its first sentence when it has none. */
function leadSentence(text: string): string {
  const bold = /^\*\*(.+?)\*\*/.exec(text);
  let lead: string;
  if (bold) {
    lead = bold[1].trim();
  } else {
    const plain = text.replace(/\*\*/g, '');
    const end = plain.search(/[.!?](\s|$)/);
    lead = (end === -1 ? plain : plain.slice(0, end + 1)).trim();
  }
  // Some leads end in ":" or run on into the bullet's body; end each row as a sentence.
  return /[.!?)]$/.test(lead) ? lead : `${lead.replace(/[:;,]$/, '')}.`;
}

const escapeHtml = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/** Escapes everything, then keeps only inline code; links and emphasis become plain text. */
function renderInline(md: string): string {
  return md
    .split(/(`[^`]+`)/)
    .map((part) =>
      part.startsWith('`') && part.endsWith('`') && part.length > 1
        ? `<code>${escapeHtml(part.slice(1, -1))}</code>`
        : escapeHtml(part.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/[*_]{1,2}([^*_]+)[*_]{1,2}/g, '$1')),
    )
    .join('');
}

/** Folds patch releases into their minor and keeps the newest MINOR_RELEASES_SHOWN minors. */
function groupByMinor(releases: Release[]): ReleaseGroup[] {
  const groups: { key: string; releases: Release[] }[] = [];
  for (const r of releases) {
    const key = r.version.split('.').slice(0, 2).join('.');
    const last = groups[groups.length - 1];
    if (last?.key === key) last.releases.push(r);
    else groups.push({ key, releases: [r] });
  }
  return groups.slice(0, MINOR_RELEASES_SHOWN).map((g, i) => {
    const newest = g.releases[0];
    const oldest = g.releases[g.releases.length - 1];
    return {
      label: g.releases.length > 1 ? `${oldest.version} – ${newest.version}` : newest.version,
      date: newest.date,
      current: i === 0,
      entries: g.releases.flatMap((r) => r.entries),
    };
  });
}
