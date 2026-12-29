import { sql } from 'kysely';
import { bindEndpointsRecursively } from '../core/endpoints/bind';
import type { ProviderApprovalAnswer } from '../core/permissions';
import {
	buildPermissionsNamespace,
	PermissionRequiredError,
	ProviderApprovalRequiredError,
	runWithMode,
} from '../core/permissions';
import type { CorsairPlugin } from '../core/plugins';
import type { CorsairDatabase } from '../db/kysely/database';
import { executePermission } from '../permissions';
import { applyPermissionDecision } from '../tunnel';
import { createTestDatabase } from './setup-db';

type Args = { to: string };
type Api = { send: (args: Args) => Promise<string> };

const REQUEST = {
	message: '**To:** dana@example.com',
	question: 'Allow Corsair to use send_message?',
	choices: [
		{ value: 'ALLOW_ONCE', label: 'Allow once' },
		{ value: 'ALLOW_TOOL_ALWAYS', label: 'Always allow this tool' },
		{ value: 'DENY_ONCE', label: "Don't allow" },
	],
	resume: { tool: 'send_message', state: 'opaque' },
};

describe('a provider that asks the person itself', () => {
	let database: CorsairDatabase;
	let cleanup: () => void;
	let answers: (ProviderApprovalAnswer | undefined)[];
	/** The states of every answer each call had. */
	let all: string[][];
	/** What the provider asks about one call, in order. */
	let questions: string[];
	let account: string | undefined;
	let api: Api;

	beforeEach(async () => {
		all = [];
		questions = ['opaque'];
		account = undefined;
		({ database, cleanup } = createTestDatabase());
		await sql`CREATE TABLE corsair_permissions (
			id TEXT PRIMARY KEY, created_at INTEGER NOT NULL, updated_at INTEGER NOT NULL,
			token TEXT NOT NULL, plugin TEXT NOT NULL, endpoint TEXT NOT NULL, args TEXT NOT NULL,
			tenant_id TEXT NOT NULL, status TEXT NOT NULL, expires_at TEXT NOT NULL, error TEXT,
			provider_request TEXT
		)`.execute(database.db);
		answers = [];
		const tree: Record<string, unknown> = {};
		bindEndpointsRecursively({
			endpoints: {
				send: async (
					ctx: { approvalAnswers?: ProviderApprovalAnswer[] },
					args: Args,
				) => {
					const given = ctx.approvalAnswers ?? [];
					answers.push(given.at(-1));
					all.push(given.map((a) => a.resume.state as string));
					const next = questions.find(
						(state) => !given.some((a) => a.resume.state === state),
					);
					if (next)
						throw new ProviderApprovalRequiredError({
							...REQUEST,
							resume: { ...REQUEST.resume, state: next },
						});
					return args.to === 'dana' ? 'sent' : args.to;
				},
			},
			hooks: undefined,
			ctx: { $getAccountId: async () => account },
			tree,
			pluginId: 'demo',
			errorHandlers: {},
			currentPath: [],
			endpointMeta: { send: { riskLevel: 'write' } },
			plugin: {
				id: 'demo',
				providerApprovals: true,
				remoteTools: {
					operations: { send: { tool: 'send_message' } },
					covers: (_operation: string, input: Args) =>
						input.to === 'everyone' ? 'one person at a time.' : null,
				},
			} as unknown as CorsairPlugin,
			database,
		});
		api = tree as Api;
		jest.spyOn(console, 'log').mockImplementation(() => {});
		jest.spyOn(console, 'error').mockImplementation(() => {});
	});
	afterEach(() => {
		jest.restoreAllMocks();
		cleanup();
	});

	const rows = () =>
		database.db
			.selectFrom('corsair_permissions')
			.selectAll()
			.orderBy('created_at')
			.execute();
	const instance = () => ({
		[Symbol.for('corsair:internal')]: {
			database,
			plugins: [],
			kek: 'kek',
			multiTenancy: false,
		},
		permissions: buildPermissionsNamespace(database),
		demo: { api: { ...api } },
	});
	const held = async (args: Args = { to: 'dana' }) => {
		const error = await api.send(args).catch((e) => e);
		expect(error).toBeInstanceOf(PermissionRequiredError);
		return error as PermissionRequiredError;
	};
	const last = async () => (await rows()).at(-1)!;

	it('holds the call for a day, with the provider’s request beside it', async () => {
		expect((await held()).reason).toBe('pending');
		const row = await last();
		expect(row).toMatchObject({ status: 'pending', endpoint: 'send' });
		expect(JSON.parse(row.provider_request!)).toEqual(REQUEST);
		const hours = (Date.parse(row.expires_at) - Date.now()) / 3_600_000;
		expect(hours).toBeGreaterThan(23);
	});

	it('does not ask the provider again while the person decides', async () => {
		await held();
		await held();
		expect(answers).toHaveLength(1);
		expect(await rows()).toHaveLength(1);
	});

	it('gives the repeated call the person’s choice, once', async () => {
		await held();
		const { token } = await last();
		await applyPermissionDecision(
			instance(),
			token,
			'approved',
			'ALLOW_TOOL_ALWAYS',
		);
		await expect(api.send({ to: 'dana' })).resolves.toBe('sent');
		expect(answers.at(-1)).toEqual({
			choice: 'ALLOW_TOOL_ALWAYS',
			resume: REQUEST.resume,
		});
		expect((await last()).status).toBe('completed');
		await held();
	});

	it('takes the narrowest yes from a page that shows no choices', async () => {
		await held();
		await applyPermissionDecision(instance(), (await last()).token, 'approved');
		await api.send({ to: 'dana' });
		expect(answers.at(-1)?.choice).toBe('ALLOW_ONCE');
	});

	it.each(['ALLOW_EVERYTHING', 'DENY_ONCE'])(
		'refuses %s as an approval and leaves the call waiting',
		async (choice) => {
			await held();
			await expect(
				applyPermissionDecision(
					instance(),
					(await last()).token,
					'approved',
					choice,
				),
			).rejects.toThrow(/did not offer/);
			expect((await last()).status).toBe('pending');
		},
	);

	it('tells the agent about a refusal without asking the provider again', async () => {
		await held();
		await applyPermissionDecision(instance(), (await last()).token, 'denied');
		expect((await held()).reason).toBe('denied');
		expect(answers).toHaveLength(1);
	});

	it('keeps the first answer when the provider asks a second question about the same call', async () => {
		questions = ['first', 'second'];
		const approve = async () =>
			applyPermissionDecision(instance(), (await last()).token, 'approved');
		await held();
		await approve();
		await held();
		expect((await rows()).map((r) => r.status)).toEqual([
			'completed',
			'pending',
		]);
		await approve();
		await expect(api.send({ to: 'dana' })).resolves.toBe('sent');
		expect(all).toEqual([[], ['first'], ['first', 'second']]);
	});

	it('gives one account’s answer, or refusal, to no other account', async () => {
		account = 'ada';
		await held();
		await applyPermissionDecision(instance(), (await last()).token, 'denied');
		expect((await held()).reason).toBe('denied');
		account = 'team';
		expect((await held()).reason).toBe('pending');
		await applyPermissionDecision(instance(), (await last()).token, 'approved');
		account = 'ada';
		expect((await held()).reason).toBe('denied');
		account = 'team';
		await expect(api.send({ to: 'dana' })).resolves.toBe('sent');
	});

	it('takes one account’s yes to the provider for no other account’s approval of ours', async () => {
		account = 'ada';
		await held();
		await applyPermissionDecision(instance(), (await last()).token, 'approved');
		account = 'team';
		questions = [];
		await expect(
			runWithMode('strict', () => api.send({ to: 'dana' })),
		).rejects.toThrow(/approval/i);
		expect((await rows()).map((r) => r.status)).toEqual([
			'approved',
			'pending',
		]);
	});

	it('runs an approved call as the account the provider asked about', async () => {
		account = 'ada';
		await held();
		const { token } = await last();
		await applyPermissionDecision(instance(), token, 'approved');
		const asked: unknown[] = [];
		const withTenant = (...args: unknown[]) => {
			asked.push(args);
			return instance();
		};
		await executePermission({ ...instance(), withTenant } as never, token);
		expect(asked).toEqual([['default', { accounts: { demo: 'ada' } }]]);
	});

	it('refuses a call the provider’s tools can’t do before anyone is asked', async () => {
		const send = () =>
			runWithMode('strict', () => api.send({ to: 'everyone' }));
		await expect(send()).rejects.toMatchObject({ name: 'NotCoveredError' });
		expect(answers).toHaveLength(0);
		expect(await rows()).toHaveLength(0);
	});

	it('needs a new request for other arguments', async () => {
		await held();
		await applyPermissionDecision(instance(), (await last()).token, 'approved');
		await held({ to: 'eve' });
		expect(await rows()).toHaveLength(2);
	});

	it('asks for our own approval first on a strict link, then for the provider’s, and runs once', async () => {
		const strict = (args: Args) => runWithMode('strict', () => api.send(args));
		await expect(strict({ to: 'dana' })).rejects.toThrow(/approval/i);
		expect(answers).toHaveLength(0);
		await applyPermissionDecision(instance(), (await last()).token, 'approved');
		await expect(strict({ to: 'dana' })).rejects.toThrow(/approval/i);
		const [ours, theirs] = await rows();
		expect(ours).toMatchObject({ status: 'completed' });
		expect(theirs).toMatchObject({ status: 'pending' });
		await applyPermissionDecision(instance(), theirs!.token, 'approved');
		await expect(strict({ to: 'dana' })).resolves.toBe('sent');
		expect(answers.filter(Boolean)).toHaveLength(1);
	});

	it('lets no approval through a readonly scope', async () => {
		await held();
		await applyPermissionDecision(instance(), (await last()).token, 'approved');
		await expect(
			runWithMode('readonly', () => api.send({ to: 'dana' })),
		).rejects.toThrow(/readonly/);
		expect((await last()).status).toBe('approved');
	});

	it('runs through executePermission with the person’s choice', async () => {
		await held();
		const { token } = await last();
		await applyPermissionDecision(instance(), token, 'approved', 'ALLOW_ONCE');
		await expect(
			executePermission(instance() as never, token),
		).resolves.toMatchObject({ result: 'sent' });
		expect(answers.at(-1)?.choice).toBe('ALLOW_ONCE');
	});
});

it('hands every other plugin its args unread, so its own checks answer for them', async () => {
	const tree: Record<string, unknown> = {};
	bindEndpointsRecursively({
		endpoints: { send: async (_ctx: unknown, args: unknown) => typeof args },
		hooks: undefined,
		ctx: {},
		tree,
		pluginId: 'demo',
		errorHandlers: {},
		currentPath: [],
		endpointMeta: { send: { riskLevel: 'write' } },
		plugin: { id: 'demo' } as unknown as CorsairPlugin,
		database: undefined,
	});
	const args: Record<string, unknown> = { to: 'dana' };
	args.self = args;
	await expect(
		(tree as { send: (args: unknown) => Promise<string> }).send(args),
	).resolves.toBe('object');
});
