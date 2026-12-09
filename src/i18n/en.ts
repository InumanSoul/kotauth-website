// English copy: the approved source. es.ts and pt.ts must match this shape.
// Wording follows website-redesign/*.dc.html exactly, except where a comment marks a
// claim corrected to match the product (approved 2026-12-09).

const en = {
  meta: {
    home: {
      title: 'Kotauth: a sign-in for every customer you onboard',
      description:
        'Open-source identity for B2B SaaS. Each customer gets a workspace with its own users, branding, domain and single sign-on.',
    },
    features: {
      title: 'Features: everything in the box',
      description: 'One image, one database. No paid edition, no feature flags. Sign-in, per-customer workspaces, security and APIs in Kotauth.',
    },
    security: {
      title: 'Security you can check',
      description: 'Kotauth is open source. This page lists what protects your users and where we have been wrong.',
    },
    roadmap: {
      title: 'Roadmap: what we are building next',
      description: 'Priorities follow what B2B teams ask us for. Tell us what is blocking you.',
    },
    changelog: {
      title: 'Changelog: every release, including what broke',
      description: 'Every Kotauth release, generated from CHANGELOG.md in the repository, so it never drifts from the code.',
    },
    contact: {
      title: 'Contact: talk to the people who build it',
      description: 'Kotauth is maintained by the Oriana team in Paraguay. We answer in English, Spanish and Portuguese.',
    },
    // Not drawn in the design: unchanged from the previous site.
    notFound: {
      title: 'Page Not Found | Kotauth',
      description: "The page you're looking for doesn't exist.",
      heading: 'Page not found',
      body: "The page you're looking for doesn't exist or has been moved.",
      backToHome: 'Back to home',
    },
    privacy: {
      title: 'Privacy Policy | Kotauth',
      description:
        "Kotauth's privacy policy. We use OpenPanel for privacy-friendly, cookieless analytics. No personal data is sold or shared with third parties.",
    },
    terms: {
      title: 'Terms of Service | Kotauth',
      description:
        "Kotauth's terms of service. Kotauth is open-source software provided under the MIT License. Review the terms governing use of the kotauth.com website and related services.",
    },
  },

  common: {
    skipToContent: 'Skip to content',
    nav: {
      label: 'Main',
      home: 'Kotauth home',
      features: 'Features',
      security: 'Security',
      changelog: 'Changelog',
      docs: 'Docs',
      github: 'GitHub',
      getStarted: 'Get started',
    },
    header: {
      changeLanguage: 'Change language',
      switchTheme: 'Switch between light and dark theme',
    },
    closing: {
      title: 'Give your next customer their own sign-in.',
      sub: 'Open source under MIT · Running in under two minutes',
      getStarted: 'Get started',
      viewOnGithub: 'View on GitHub',
    },
    footer: {
      taglineBefore: 'Open-source identity for B2B SaaS. Maintained by ',
      taglineAfter: '.',
      license: 'MIT License',
      product: 'Product',
      features: 'Features',
      security: 'Security',
      roadmap: 'Roadmap',
      changelog: 'Changelog',
      resources: 'Resources',
      documentation: 'Documentation',
      apiReference: 'API reference',
      mcpDocs: 'MCP docs',
      github: 'GitHub',
      company: 'Company',
      contact: 'Contact',
      privacy: 'Privacy',
      terms: 'Terms',
    },
  },

  home: {
    hero: {
      title: 'A sign-in for every customer you onboard.',
      lede: 'Open-source identity for B2B SaaS. Each customer gets a workspace with its own users, branding, domain and single sign-on.',
      getStarted: 'Get started',
      viewOnGithub: 'View on GitHub',
      note: 'Self-hosted and free at any user count. No account to create.',
      shotAlt:
        'Kotauth admin console, workspace overview: a Needs attention list, counts for users, applications, sessions and sign-ins, recent activity and the applications list',
    },
    trust: {
      text: 'Built and maintained by Oriana. It runs sign-in in production across the Oriana ecosystem.',
    },
    start: {
      title: 'Run it with two commands.',
      lede: 'It starts with two sample workspaces, so you can compare two customers side by side before you write any code.',
      copy: 'Copy the commands',
      copied: 'Copied',
      quickstart: 'Read the quickstart →',
      needs: 'Needs Docker and Docker Compose.',
    },
    signin: {
      title: 'It starts with a sign-in page for each customer.',
      lede: 'Colors, logo and layout are set in the console and previewed on the real page. Every workspace on the instance gets its own.',
      previous: 'Previous screen',
      next: 'Next screen',
      slides: [
        {
          title: 'Acme Corp.',
          caption: 'Dark preset, centered layout.',
          alt: 'Hosted sign-in page for the Acme Corp workspace: dark theme, centered card with username, password and a passkey button',
        },
        {
          title: 'Startup Labs.',
          caption: 'Its own colors, split layout with a tagline. Same instance.',
          alt: 'Hosted sign-in page for the Startup Labs workspace: light theme with an orange accent, split layout with a tagline panel',
        },
        {
          title: 'The editor.',
          caption: 'Set it in the console, with the real page as the preview.',
          alt: 'Branding editor in the admin console, with theme controls, contrast ratios and a preview of the real sign-in page',
        },
      ],
      points: [
        { title: 'Their identity provider', body: 'Any OpenID Connect provider per workspace. SAML is on the roadmap.' },
        // Was "with setup steps for Okta and Microsoft Entra ID": the steps are notes in the console, not a guide.
        { title: 'Their directory', body: 'SCIM 2.0 for users and groups, with setup notes in the console for Okta and Microsoft Entra ID.' },
        { title: 'Their domain', body: "Sign-in pages, the issuer and every emailed link on the customer's own domain." },
      ],
    },
    more: {
      title: "And it doesn't stop at sign-in.",
      learnMore: 'Learn more →',
      tiles: [
        {
          title: 'Passkeys, passwords, email codes',
          body: 'One switch per method in each workspace, with a second factor on every path.',
          alt: 'Sign-in methods page with the sign-in flow choice and switches for password and passkey',
        },
        {
          title: 'Roles and groups',
          body: 'See who has access and why. Your API reads roles from the token.',
          alt: "A group's page with its members and the roles every member gets",
        },
        {
          title: 'Audit log and webhooks',
          body: 'Every sign-in and admin change recorded, and sent to your systems with retry.',
          alt: 'Audit log with filters and rows of sign-in and token events',
        },
        {
          title: 'Account portal',
          body: 'Users manage their own passkeys, authenticator app and sessions.',
          alt: "Account portal in a workspace's own theme, on the two-factor authentication page",
        },
      ],
    },
    stack: {
      title: 'Works with what you already run.',
      lede: 'Standard protocols, so nothing in your stack needs a Kotauth SDK.',
      chips: [
        'Any OIDC library',
        'OAuth 2.0',
        'SCIM 2.0',
        'Google sign-in',
        'GitHub sign-in',
        'Webhooks',
        'REST API',
        'MCP for Claude and Cursor',
        'Docker',
        'PostgreSQL',
        'Redis, optional',
      ],
    },
    openSource: {
      title: 'Open source, all of it.',
      lede: 'MIT licensed, with no paid edition holding features back. Read the code, open an issue or send a pull request.',
      star: 'Star on GitHub',
      contribute: 'How to contribute →',
    },
  },

  features: {
    title: 'Everything in the box.',
    lede: 'One image, one database. No paid edition, no feature flags.',
    sections: {
      signin: {
        title: 'Sign-in',
        lede: 'Standards-based, so any OIDC client works.',
        cards: [
          { title: 'OAuth 2.0 and OpenID Connect', body: 'Authorization Code with PKCE, client credentials, refresh rotation, introspection, revocation and discovery.' },
          { title: 'Passkeys', body: 'Fingerprint, face or security key. A passkey also counts as the second factor.' },
          // Was "with lifetimes you set per workspace": only the email link's lifetime is configurable; codes last 10 minutes.
          { title: 'Email link and email code', body: 'Passwordless by email, with an email-link lifetime you set per workspace.' },
          { title: 'MFA and step-up', body: 'Authenticator apps and recovery codes on every sign-in path, with acr_values for step-up.' },
          // Was "with accounts created on first sign-in": creation on first sign-in is off by default.
          { title: 'Social and OIDC providers', body: 'Google, GitHub or any OpenID Connect provider, with accounts created on first sign-in if you allow it.' },
          { title: 'Sign-in flow', body: 'One page or identifier first, by username, email or either, chosen per workspace.' },
        ],
      },
      customer: {
        title: 'Per customer',
        lede: 'One instance, many customers, kept apart.',
        shotAlt: 'Branding editor with theme controls, contrast ratios and a preview of the real sign-in page',
        shotCaption: 'Settings → Branding, v1.37.0 with sample data.',
        cards: [
          { title: 'Workspaces', body: 'Separate users, signing keys, policies and audit log for each customer.' },
          { title: 'Branding', body: 'Colors, layout, uploaded logo and emails per workspace, previewed on the real page.' },
          { title: 'Workspace domain', body: "Serve a workspace from the customer's own domain." },
          // Was "with setup steps": the steps are notes in the console.
          { title: 'SCIM 2.0', body: 'User and group provisioning, with setup notes in the console for Okta and Microsoft Entra ID.' },
          { title: 'Roles and groups', body: 'Composite roles and nested groups, with a view of who holds each role and why.' },
          { title: 'Token claims', body: 'Claim mappers put user attributes into tokens.' },
          { title: 'Consent screen', body: 'Users approve the scopes an application asks for.' },
          { title: 'Account portal', body: 'Users manage their own passkeys, authenticator app, recovery codes and sessions.' },
        ],
      },
      security: {
        title: 'Security',
        lede: 'On by default.',
        cards: [
          { title: 'Encryption at rest', body: 'AES-256-GCM for secrets. Backups derive keys with PBKDF2.' },
          // Was "Known-compromised passwords are refused": the check is a per-workspace setting, off by default.
          { title: 'Breached-password check', body: 'Turn it on per workspace to refuse known-compromised passwords at sign-up and reset.' },
          // Was "revokes the whole family": reuse revokes every session the user has in the workspace.
          { title: 'Refresh replay detection', body: 'A reused refresh token ends every session the user has in the workspace.' },
          // Was "Append-only": the chain makes edits detectable; the app does not block them.
          { title: 'Audit log', body: 'HMAC-chained per workspace, so an edited or deleted entry shows.' },
          // Was "Maximum concurrent sessions per application": one workspace setting, counted per application.
          { title: 'Session limits', body: 'A cap on how many sessions a user holds in each application.' },
          { title: 'Impersonation', body: 'Audited support sessions that carry the RFC 8693 act claim.' },
        ],
      },
      build: {
        title: 'Build and run',
        lede: 'Scriptable from day one.',
        shotAlt: 'One webhook endpoint with its health, delivery history and signing secret',
        shotCaption: 'Settings → Webhooks → an endpoint, v1.37.0 with sample data.',
        cards: [
          { title: 'REST API', body: 'Scoped API keys per workspace and an OpenAPI document that covers the whole API.' },
          { title: 'MCP server', body: "56 tools for AI assistants, limited by the API key's scopes." },
          { title: 'Webhooks', body: 'HMAC-signed deliveries with history, retry and secret rotation.' },
          { title: 'Docker', body: 'Non-root, read-only image with automatic migrations.' },
          { title: 'Backup and restore', body: 'Encrypted workspace export and import, uploaded images included.' },
          { title: 'Scale out', body: 'Redis for shared sessions and rate limits across replicas.' },
        ],
      },
    },
    notYet: {
      label: 'Not built yet:',
      text: 'SAML 2.0 and LDAP. If a customer needs either this quarter, Keycloak is the better pick.',
      link: 'See the roadmap →',
    },
  },

  security: {
    title: 'Security you can check.',
    lede: 'Kotauth is open source. This page lists what protects your users and where we have been wrong.',
    protects: {
      title: 'What protects your users',
      cards: [
        // Was "Breached passwords are refused": a per-workspace setting, off by default.
        { title: 'Passwords', body: 'Hashed with bcrypt. Breached passwords can be refused per workspace.' },
        { title: 'Tokens', body: 'Short-lived access tokens, rotating refresh tokens, replay detection.' },
        { title: 'Second factor', body: 'Required on every sign-in path when the workspace asks for it.' },
        { title: 'Workspace separation', body: 'Each workspace has its own directory and RS256 keys. Tokens are refused outside their workspace.' },
        // Lockout added to the body: it exists but is off by default.
        { title: 'Rate limits and lockout', body: 'Per-IP limits on sign-in, token, MFA and email-code endpoints, and an account lockout you can turn on.' },
        // Was "Append-only, HMAC-chained": the chain makes edits detectable; the app does not block them.
        { title: 'Audit log', body: 'HMAC-chained, so an edited or deleted entry shows. Queryable by API.' },
      ],
    },
    shipped: {
      title: 'Locked down as shipped',
      lede: 'The container, before you configure anything.',
      rows: [
        { title: 'Non-root', body: 'Runs as UID 10001.' },
        { title: 'Read-only filesystem', body: 'Explicit writable mounts only.' },
        { title: 'No new privileges', body: 'Set in both compose files.' },
        { title: 'Works offline', body: 'Turn off the update check for air-gapped networks.' },
      ],
    },
    found: {
      title: 'What we found, and when we fixed it',
      // "review" -> "internal review": it was a self-audit. The link replaces [LINK TO PUBLISHED SUMMARY].
      reviewTitle: 'June 2026 internal review',
      reviewBody: '7 high findings, all fixed by v1.16.',
      reviewLink: 'The fixes in the changelog →',
      fixesTitle: 'Security fixes in the changelog',
      fixesBody: 'Every fix is tagged Security with the version that carries it.',
      policyTitle: 'Upgrade policy',
      // Replaces [HOW BREAKING CHANGES ARE ANNOUNCED AND HOW LONG A VERSION GETS FIXES].
      policyBody: 'Versions follow SemVer and breaking changes are marked in the changelog. Only the latest release gets fixes, so upgrade to receive them.',
    },
    report: {
      title: 'Report a vulnerability',
      // [SECURITY EMAIL] dropped (advisory only); [N] = 2.
      lede: 'Please do not open a public issue. Use a private advisory on GitHub. We reply within 2 working days.',
      cta: 'Open a private advisory',
    },
  },

  roadmap: {
    title: 'What we are building next.',
    lede: 'Priorities follow what B2B teams ask us for. Tell us what is blocking you.',
    groups: [
      {
        title: 'Just shipped',
        note: 'v1.31 to v1.37.',
        items: [
          { title: 'Redesigned admin console', body: 'Overview, Directory, Authentication, Logs and Settings rebuilt around five page types.' },
          { title: 'Workspace domains', body: "A customer's sign-in pages and issuer on its own domain." },
          { title: 'Consent screen', body: 'Users approve the scopes an application asks for.' },
          { title: 'Identifier-first sign-in', body: 'A sign-in flow you choose per workspace.' },
          { title: 'Passkey as second factor', body: 'With recovery codes for passkey users.' },
          { title: 'Image uploads', body: 'Logo, favicon, background and application icons.' },
          { title: 'Webhook delivery history', body: 'Per-endpoint pages with retry, test events and secret rotation.' },
        ],
      },
      {
        title: 'Next',
        note: 'In priority order. Nothing here has a date.',
        items: [
          { title: 'SAML 2.0', body: 'For customers whose identity provider does not offer OIDC.' },
          { title: 'LDAP and Active Directory', body: 'Read users and groups from an on-premise directory.' },
          { title: 'Claim-to-role mapping', body: 'Turn identity-provider claims into roles and groups.' },
          { title: 'Metrics and Helm chart', body: 'Prometheus metrics and Kubernetes manifests.' },
          { title: 'Audit log export', body: 'Scheduled export to storage or a SIEM.' },
        ],
      },
      {
        title: 'Later',
        note: 'Tell us if you need these sooner.',
        items: [
          { title: 'Typed SDK', body: 'A JVM client first, wrapping the REST API and OIDC flows.' },
          { title: 'Per-workspace email templates', body: 'HTML templates that share the workspace theme.' },
          { title: 'Bulk user operations', body: 'Over the admin API.' },
        ],
      },
      {
        title: 'Out of scope',
        note: 'So you know what to pair Kotauth with.',
        items: [
          { title: 'Secrets manager', body: "Use Vault or your cloud's secrets service." },
          { title: 'Directory server', body: 'LDAP sync is planned. Serving LDAP is not.' },
          { title: 'CDN or WAF', body: 'Kotauth expects a reverse proxy in front of it.' },
        ],
      },
    ],
    say: {
      title: 'Have a say in what ships next.',
      discussion: 'Join the discussion',
      request: 'Request a feature →',
    },
  },

  changelog: {
    title: 'Every release, including what broke.',
    lede: 'Generated from CHANGELOG.md in the repository, so it never drifts from the code.',
    // Shown only on translated pages; empty in English.
    languageNote: '',
    current: 'Current',
    older: 'Older releases on GitHub →',
    tags: {
      Added: 'Added',
      Changed: 'Changed',
      Fixed: 'Fixed',
      Security: 'Security',
      Removed: 'Removed',
      Breaking: 'Breaking',
    },
  },

  contact: {
    title: 'Talk to the people who build it.',
    lede: 'Kotauth is maintained by the Oriana team in Paraguay. We answer in English, Spanish and Portuguese.',
    cards: {
      bug: { title: 'Found a bug', body: 'Open an issue with steps to reproduce.', link: 'GitHub Issues →' },
      question: { title: 'Have a question', body: 'Ask where others can find the answer later.', link: 'GitHub Discussions →' },
      security: { title: 'Security report', body: 'Please report privately.', link: 'How to reach us →' },
    },
    write: {
      title: 'Write to the team',
      // [N] = 2.
      lede: 'For evaluations, integration help and partnerships. We reply within 2 working days.',
    },
    form: {
      name: 'Name',
      email: 'Work email',
      topic: 'What is this about?',
      topics: ['Evaluating Kotauth for our product', 'Integration help', 'Partnership', 'Something else'],
      message: 'Message',
      send: 'Send message',
      sending: 'Sending…',
      sent: 'Thanks. Your message is on its way, and we reply within 2 working days.',
      error: 'The message could not be sent. Please try again, or open a GitHub Discussion.',
    },
  },
};

type Widen<T> = T extends string ? string : T extends readonly (infer U)[] ? Widen<U>[] : { [K in keyof T]: Widen<T[K]> };
export type Translations = Widen<typeof en>;
export default en;
