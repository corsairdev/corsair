import { sql } from 'kysely';
import { bindEndpointsRecursively } from '../core/endpoints/bind';
import type { CorsairDatabase } from '../db/kysely/database';
import { createTestDatabase } from './setup-db';

jest.mock('../hub/permission', () => ({
	createHubPermissionSession: async () => ({
		approvalUrl: 'https://hub.example/approve/sess-1',
	}),
	formatHubApprovalMessage: (url: string) => `Approval required. Visit ${url}`,
}));

type Options = Partial<Parameters<typeof bindEndpointsRecursively>[0]>;
type Api = { purge: (args: { id: number }) => Promise<string> };

const hub = {
	apiUrl: 'https://hub.example',
	projectApiKey: 'ck_dev_test_key',
	signingSecret: 'secret',
};
const LEVELS = ['log', 'info', 'warn', 'error', 'debug'] as const;

describe('the approval token in the console', () => {
	let database: CorsairDatabase;
	let cleanup: () => void;
	let printed: string[];

	beforeEach(async () => {
		({ database, cleanup } = createTestDatabase());
		await sql`CREATE TABLE corsair_permissions (
			id TEXT PRIMARY KEY, created_at INTEGER NOT NULL, updated_at INTEGER NOT NULL,
			token TEXT NOT NULL, plugin TEXT NOT NULL, endpoint TEXT NOT NULL, args TEXT NOT NULL,
			tenant_id TEXT NOT NULL, status TEXT NOT NULL, expires_at TEXT NOT NULL, error TEXT
		)`.execute(database.db);
		printed = [];
		for (const level of LEVELS) {
			jest.spyOn(console, level).mockImplementation((...parts) => {
				printed.push(parts.map(String).join(' '));
			});
		}
	});

	afterEach(() => {
		jest.restoreAllMocks();
		cleanup();
	});

	/** Two calls by default, so both the new and the already pending request are logged. */
	async function block(options: Options, calls = 2) {
		// unknown: bindEndpointsRecursively fills `tree` in, so nothing narrower is assignable.
		const tree: Record<string, unknown> = {};
		bindEndpointsRecursively({
			endpoints: { purge: async () => 'purged' },
			ctx: {},
			tree,
			pluginId: 'demo',
			errorHandlers: {},
			currentPath: [],
			endpointMeta: { purge: { riskLevel: 'destructive' } },
			permissionsConfig: { mode: 'cautious' },
			database,
			...options,
		} as Parameters<typeof bindEndpointsRecursively>[0]);
		const messages: string[] = [];
		for (let i = 0; i < calls; i++) {
			await (tree as Api).purge({ id: 1 }).catch((error: Error) => {
				messages.push(error.message);
			});
		}
		const [row, ...others] = await database.db
			.selectFrom('corsair_permissions')
			.selectAll()
			.execute();
		expect(others).toEqual([]);
		return { row: row!, messages, output: printed.join('\n') };
	}

	it('prints it when nothing else hands it over', async () => {
		const { row, output } = await block({});
		expect(output).toContain(`Permission token: ${row.token}`);
		expect(output).toContain(row.id);
		expect(output).toContain('Use the token to approve or deny this request.');
	});

	it.each<[string, Options, (token: string) => string]>([
		['Hub', { hubConfig: hub }, () => 'https://hub.example/approve/sess-1'],
		[
			'a review page',
			{ manualConfig: { approvalBaseUrl: 'https://app.example/approve' } },
			(token) => `https://app.example/approve/${token}`,
		],
		[
			'formatAsyncMessage',
			{
				permissionsOptions: {
					timeout: '10m',
					onTimeout: 'deny',
					formatAsyncMessage: ({ token }) => `token=${token}`,
				},
			},
			(token) => `token=${token}`,
		],
	])('keeps it out when %s delivers it', async (_name, options, delivered) => {
		const { row, messages, output } = await block(options);
		for (const message of messages) {
			expect(message).toContain(delivered(row.token));
		}
		expect(messages).toHaveLength(2);
		expect(output).not.toContain(row.token);
		expect(output).not.toContain('Use the token');
		expect(output.split(row.id)).toHaveLength(3);
	});

	it.each<[string, Options]>([
		[
			'only a callback is set',
			{ manualConfig: { onApprovalRequired: () => 'ask Sam' } },
		],
		[
			'an empty review page wins over Hub',
			{ hubConfig: hub, manualConfig: { approvalBaseUrl: ' ' } },
		],
	])('prints it when %s, so no link is made', async (_name, options) => {
		const { row, messages, output } = await block(options);
		expect(messages.join()).not.toContain(row.token);
		expect(output).toContain(`Permission token: ${row.token}`);
	});

	it.each([
		['set', 'synchronous' as const],
		['chosen per call', () => 'synchronous' as const],
	])(
		'prints it in synchronous mode (%s), which waits before a link is made',
		async (_name, mode) => {
			const { row, output } = await block(
				{
					hubConfig: hub,
					permissionsOptions: { timeout: '1s', onTimeout: 'deny', mode },
				},
				1,
			);
			expect(output).toContain(`Permission token: ${row.token}`);
			expect(output).toContain(
				'Use the token to approve or deny this request.',
			);
		},
	);
});
