// Every snippet in the knowledge base, dashboard and workflow guides. All of
// them were compiled in strict mode against corsair 0.2.183, github 0.1.27 and
// slack 0.1.20 from npm on 24 December 2026. The searches, the queue and both
// workflow versions were also run on a local database with example rows.
const setup = (
	plugins: string,
) => `npm install corsair ${plugins} better-sqlite3 tsx

# Corsair's five tables
curl -sO \\
  https://raw.githubusercontent.com/corsairdev/corsair/main/demo/testing/migration.sql
sqlite3 corsair.db < migration.sql

# The value for CORSAIR_KEK
openssl rand -base64 32`;
export const install = setup('@corsair-dev/github \\\n  @corsair-dev/slack');
export const installGithub = setup('@corsair-dev/github');

export const env = `CORSAIR_KEK=...
CORSAIR_API_KEY=ck_dev_...
CORSAIR_SIGNING_SECRET=...`;

export const workflowEnv = `${env}
SLACK_RELEASES_CHANNEL=C0123ABCD
# Only for the repository of acme. Never give two tenants one secret.
GITHUB_WEBHOOK_SECRET=...`;

const imports = `import Database from 'better-sqlite3';
import { createCorsair } from 'corsair';
import { github } from '@corsair-dev/github';
import { slack } from '@corsair-dev/slack';`;

const rest = `  kek: process.env.CORSAIR_KEK!,
  multiTenancy: true,
  hub: {
    projectApiKey: process.env.CORSAIR_API_KEY!,
    signingSecret: process.env.CORSAIR_SIGNING_SECRET!,
  },
});`;

export const configure = `${imports}

export const corsair = createCorsair({
  plugins: [
    github({ authType: 'managed' }), // Corsair's GitHub app
    slack({ authType: 'managed' }), // Corsair's Slack app
  ],
  database: new Database('corsair.db'),
${rest}`;

export const configureGithub = `import Database from 'better-sqlite3';
import { createCorsair } from 'corsair';
import { github } from '@corsair-dev/github';

export const corsair = createCorsair({
  plugins: [github({ authType: 'managed' })], // Corsair's GitHub app
  database: new Database('corsair.db'),
${rest}`;

export const syncBoth = `import { corsair } from './corsair';

// search.ts reads the copy that this saves. A save that fails stops the sync.
export async function sync(orgId: string, channel: string) {
  const { github, slack } = corsair.withTenant(orgId);

  for (let page = 1; ; page++) {
    const issues = await github.api.issues.list({
      owner: 'acme', repo: 'app', state: 'all', perPage: 100, page,
    });
    for (const issue of issues)
      await github.db.issues.upsertByEntityId(String(issue.id), issue);
    if (issues.length < 100) break;
  }

  let cursor: string | undefined;
  do {
    const history = await slack.api.channels.getHistory({
      channel, limit: 200, cursor,
    });
    for (const message of history.messages ?? [])
      if (message.ts)
        await slack.db.messages.upsertByEntityId(message.ts, {
          ...message, id: message.ts, channel,
        });
    cursor = history.response_metadata?.next_cursor || undefined;
  } while (cursor);
}`;

export const syncIssues = `import { corsair } from './corsair';

// The queue reads the copy that this saves. A save that fails stops the sync.
export async function sync(orgId: string) {
  const { github } = corsair.withTenant(orgId);

  for (let page = 1; ; page++) {
    const issues = await github.api.issues.list({
      owner: 'acme', repo: 'app', state: 'all', perPage: 100, page,
    });
    for (const issue of issues)
      await github.db.issues.upsertByEntityId(String(issue.id), issue);
    if (issues.length < 100) break;
  }
}`;

export const search = `import { corsair } from './corsair';

type Access = {
  repositories: ReadonlySet<string>; // GitHub API URLs
  channels: ReadonlySet<string>;
};

export async function search(orgId: string, query: string, access: Access) {
  const { github, slack } = corsair.withTenant(orgId);
  const contains = query.trim();
  if (!contains) throw new Error('Enter a search term');

  const [issues, messages] = await Promise.all([
    github.db.issues.search({
      data: { title: { contains } }, limit: 25,
    }),
    slack.db.messages.search({
      // The published Slack types reject this filter. It works when it runs.
      data: { text: { contains } } as never, limit: 25,
    }),
  ]);

  const visible = [
    ...issues.filter(({ data }) =>
      !data.pullRequest && data.repositoryUrl &&
      access.repositories.has(data.repositoryUrl) && data.htmlUrl
    ).map(({ data, updated_at }) => ({
      source: 'GitHub', text: data.title, number: data.number,
      url: data.htmlUrl, updated_at,
    })),
    ...messages.filter(({ data }) =>
      access.channels.has(data.channel) && data.ts && data.text
    ).map(({ data, updated_at }) => ({
      source: 'Slack', text: data.text, updated_at,
      channel: data.channel, ts: data.ts,
    })),
  ].sort((a, b) =>
    new Date(b.updated_at).getTime() - new Date(a.updated_at).getTime()
  );

  const missing: string[] = [];
  const selected = new Set<typeof visible[number]>();
  for (const source of ['GitHub', 'Slack']) {
    const match = visible.find(row => row.source === source);
    if (match) selected.add(match);
    else missing.push(source);
  }
  for (const row of visible) {
    if (selected.size === 10) break;
    selected.add(row);
  }
  return { matches: visible.filter(row => selected.has(row)), missing };
}

export async function slackLink(
  orgId: string, access: Access, channel: string, ts?: string,
) {
  if (!ts || !access.channels.has(channel)) return;
  const { slack } = corsair.withTenant(orgId);
  const result = await slack.api.messages.getPermalink({
    channel, message_ts: ts,
  });
  return result.permalink;
}`;

export const trySearch = `// npx tsx --env-file=.env try.mts
import { search } from './search';

// What this viewer can open in GitHub and Slack.
const access = {
  repositories: new Set(['https://api.github.com/repos/acme/app']),
  channels: new Set(['C0123ABCD']),
};

console.log(await search('acme', 'Atlas', access));`;

export const queue = `import { corsair } from './corsair';

const owner = 'acme';
const repo = 'app';
const repositoryUrl = 'https://api.github.com/repos/' + owner + '/' + repo;

export function issueQueue(
  orgId: string, canClose: (issueNumber: number) => Promise<boolean>,
) {
  const { github } = corsair.withTenant(orgId);
  const issues = github.db.issues;

  async function openIssues() {
    const queue: Awaited<ReturnType<typeof issues.search>> = [];
    for (let offset = 0; ; offset += 50) {
      const rows = await issues.search({
        data: { state: 'open', repositoryUrl }, limit: 50, offset,
      });
      for (const row of rows) {
        if (!row.data.pullRequest) queue.push(row);
        if (queue.length === 50) return queue;
      }
      if (rows.length < 50) return queue;
    }
  }

  async function close(rowId: string) {
    const row = await issues.findById(rowId);
    if (!row || row.data.repositoryUrl !== repositoryUrl ||
        row.data.pullRequest || row.data.state !== 'open' ||
        !(await canClose(row.data.number))) {
      throw new Error('Cannot close this issue');
    }
    const closed = await github.api.issues.update({
      owner, repo, issueNumber: row.data.number, state: 'closed',
    });
    // GitHub confirmed the close. Retry only the local save.
    const save = () => issues.upsertByEntityId(String(closed.id), closed);
    await save().catch(() => save());
    return openIssues();
  }

  return { openIssues, close };
}`;

export const tryQueue = `// npx tsx --env-file=.env try.mts
import { issueQueue } from './issues';

// In your app, canClose checks the signed-in viewer.
const queue = issueQueue('acme', async () => true);

for (const { id, data } of await queue.openIssues()) {
  console.log(id, '#' + data.number, data.title);
}`;

export const webhookRoute = `import { processWebhook } from 'corsair';
import { corsair } from '@/server/corsair';

export async function POST(req: Request) {
  const { response, responseHeaders } = await processWebhook(
    corsair,
    Object.fromEntries(req.headers),
    await req.text(), // the raw body, because the signature covers it
    { tenantId: 'acme' }, // set here, because anyone can change the URL
  );
  const refused = response?.success === false;
  return Response.json(response ?? { success: true }, {
    status: refused ? (response.statusCode ?? 400) : 200,
    headers: responseHeaders,
  });
}`;

export const announce = `${imports}

export const corsair = createCorsair({
  plugins: [
    slack({ authType: 'managed' }),
    github({
      authType: 'managed',
      webhookSecret: process.env.GITHUB_WEBHOOK_SECRET,
      webhookHooks: {
        pullRequest: { closed: {
          after: async (ctx, result) => {
            const pr = result.data?.pull_request;
            if (!pr?.merged) return;

            const channel = process.env.SLACK_RELEASES_CHANNEL;
            if (!channel) throw new Error('Set SLACK_RELEASES_CHANNEL');
            if (!ctx.tenantId) throw new Error('No tenant on this event');
            const tenant = corsair.withTenant(ctx.tenantId);
            await tenant.slack.api.messages.post({
              channel,
              text: \`Merged \${pr.title}\\n\${pr.html_url}\`,
            });
          },
        } },
      },
    }),
  ],
  database: new Database('corsair.db'),
${rest}`;

export const announceOnce = `${imports}

const database = new Database('corsair.db');
database.exec(\`CREATE TABLE IF NOT EXISTS deliveries (
  tenant TEXT NOT NULL, delivery TEXT NOT NULL, slack_ts TEXT,
  PRIMARY KEY (tenant, delivery)
)\`);
const claim = database.prepare(\`INSERT INTO deliveries (tenant, delivery)
  VALUES (?, ?) ON CONFLICT DO NOTHING\`);
const finish = database.prepare(\`UPDATE deliveries SET slack_ts = ?
  WHERE tenant = ? AND delivery = ?\`);

export const corsair = createCorsair({
  plugins: [
    slack({ authType: 'managed' }),
    github({
      authType: 'managed',
      webhookSecret: process.env.GITHUB_WEBHOOK_SECRET,
      webhookHooks: {
        pullRequest: { closed: {
          before(ctx, args) {
            const id = Object.entries(args.headers).find(
              ([name]) => name.toLowerCase() === 'x-github-delivery'
            )?.[1];
            if (typeof id !== 'string' || !id.trim()) {
              throw new Error('Missing X-GitHub-Delivery');
            }
            return { ctx, args, passToAfter: id };
          },
          async after(ctx, result, id) {
            const pr = result.data?.pull_request;
            if (!pr?.merged || !id) return;

            const channel = process.env.SLACK_RELEASES_CHANNEL;
            if (!channel) throw new Error('Set SLACK_RELEASES_CHANNEL');
            if (!ctx.tenantId) throw new Error('No tenant on this event');
            const tenant = corsair.withTenant(ctx.tenantId);
            if (!claim.run(ctx.tenantId, id).changes) return;
            const sent = await tenant.slack.api.messages.post({
              channel,
              text: \`Merged \${pr.title}\\n\${pr.html_url}\`,
            });
            if (!sent.ok || !sent.ts) throw new Error('Check Slack');
            finish.run(sent.ts, ctx.tenantId, id);
          },
        } },
      },
    }),
  ],
  database,
${rest}`;

export const deliveries = `SELECT delivery, slack_ts
FROM deliveries
WHERE tenant = 'acme';`;
