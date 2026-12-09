// Single source for facts used across the site.

/** Latest stable Kotauth release (never a release candidate). The changelog build checks it against CHANGELOG.md. */
export const VERSION = '1.37.0';

export const SITE_URL = 'https://kotauth.com';

export const links = {
  github: 'https://github.com/inumansoul/kotauth',
  contributing: 'https://github.com/inumansoul/kotauth/blob/main/CONTRIBUTING.md',
  issues: 'https://github.com/inumansoul/kotauth/issues',
  newIssue: 'https://github.com/inumansoul/kotauth/issues/new',
  discussions: 'https://github.com/inumansoul/kotauth/discussions',
  advisory: 'https://github.com/inumansoul/kotauth/security/advisories/new',
  changelogMd: 'https://github.com/inumansoul/kotauth/blob/main/CHANGELOG.md',
  // The 1.14.0 to 1.16.0 entries close the findings of the June 2026 internal review.
  reviewFixes: 'https://github.com/inumansoul/kotauth/blob/main/CHANGELOG.md#1140---2026-06-11',
  docs: 'https://docs.kotauth.com/',
  quickstart: 'https://docs.kotauth.com/getting-started/quickstart/',
  apiDocs: 'https://docs.kotauth.com/api/overview/',
  mcpDocs: 'https://docs.kotauth.com/mcp/overview/',
  oriana: 'https://oriana.com.py',
} as const;

export const QUICKSTART_COMMANDS =
  'curl -O https://raw.githubusercontent.com/inumansoul/kotauth/main/docker-compose.yml\ndocker compose up -d';

export const CONTACT_FORM_ENDPOINT = 'https://formspree.io/f/xnjoqarv';
