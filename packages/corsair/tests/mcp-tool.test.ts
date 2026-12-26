import { callMcpTool } from '../async-core/mcp-tool';
import type { ProviderApprovalAnswer } from '../core/permissions';
import {
	asProviderApproval,
	PermissionRequiredError,
} from '../core/permissions';
import { mayHaveRun } from '../core/permissions/claim';
import type { StandInAnswer, StandInTools } from './mcp-stand-in';
import { createMcpStandIn } from './mcp-stand-in';

const TOOLS: StandInTools = {
	send: {
		input: {
			type: 'object',
			properties: { to: { type: 'string' } },
			required: ['to'],
		},
		output: { type: 'object', properties: { id: { type: 'string' } } },
	},
};
const realFetch = globalThis.fetch;
afterEach(() => {
	globalThis.fetch = realFetch;
});

function serve(
	answer: StandInAnswer,
	options?: Parameters<typeof createMcpStandIn>[2],
) {
	const server = createMcpStandIn(TOOLS, () => answer, options);
	globalThis.fetch = server.fetch;
	return server;
}
const send = (over: Partial<Parameters<typeof callMcpTool>[0]> = {}) =>
	callMcpTool<{ id?: string }>({
		url: 'https://mcp.example/mcp/v1',
		token: 'good-token',
		tool: 'send',
		args: { to: 'dana@example.com' },
		...over,
	});
const errorOf = (p: Promise<unknown>) =>
	p.then(
		() => {
			throw new Error('expected a failure');
		},
		(e) => e,
	);

describe('callMcpTool', () => {
	it('returns the structured answer', async () => {
		serve({ result: { id: 'm1' } });
		await expect(send()).resolves.toEqual({ id: 'm1' });
	});

	it.each([1, 7, 4096])(
		'reads an event stream in chunks of %i bytes and does not wait for its end',
		async (chunkBytes) => {
			const id = 'é'.repeat(chunkBytes === 4096 ? 400_000 : 50);
			serve({ result: { id } }, { stream: { chunkBytes } });
			await expect(send()).resolves.toEqual({ id });
		},
	);

	it('says 401 for a refused token, so the caller can refresh it', async () => {
		serve({ result: {} });
		const error = await errorOf(send({ token: 'old' }));
		expect(error).toMatchObject({ name: 'ApiError', status: 401 });
		expect(error.message).toContain('invalid authentication');
	});

	it.each([
		[{ text: 'Missing', code: 404 }, 404, false],
		[{ text: 'Quota exceeded for quota metric' }, 429, false],
		[{ text: 'Internal error encountered.' }, 500, true],
		[{ text: 'Requested entity was not found.' }, 404, false],
		[{ text: 'Invalid value' }, 400, false],
	])('gives %o its status', async (error, status, ran) => {
		serve({ error });
		const thrown = await errorOf(send());
		expect(thrown.status).toBe(status);
		expect(mayHaveRun(thrown)).toBe(ran);
	});

	it('keeps Retry-After from an HTTP 429', async () => {
		serve({ http: { status: 429, retryAfter: '12' } });
		await expect(errorOf(send())).resolves.toMatchObject({
			status: 429,
			retryAfter: 12_000,
		});
	});

	it('says an administrator blocked the call in the server’s words', async () => {
		serve({
			error: {
				text: 'Your administrator has blocked third-party agents from performing this action.',
				code: 403,
				reason: 'AdminPolicyBlock',
			},
		});
		const error = await errorOf(send());
		expect(error.status).toBe(403);
		expect(error.message).toContain('administrator has blocked');
	});

	it('hands the approval request up, then runs with the answer', async () => {
		const server = serve({
			ask: { message: '**To:** dana', question: 'Allow Corsair to use send?' },
			result: { id: 'm1' },
		});
		const request = asProviderApproval(await errorOf(send()));
		expect(request).toMatchObject({
			message: '**To:** dana',
			question: 'Allow Corsair to use send?',
		});
		expect(request?.choices[1]).toEqual({
			value: 'ALLOW_AUDIENCE_ALWAYS',
			label: 'Always allow for these recipients',
		});
		const answer = { choice: 'ALLOW_ONCE', resume: request!.resume };
		await expect(send({ answers: [answer] })).resolves.toEqual({ id: 'm1' });
		expect(server.calls.at(-1)?.choice).toBe('ALLOW_ONCE');
	});

	it('does not spend an answer on other arguments: the server asks again', async () => {
		const server = serve({
			ask: { message: '', question: 'Allow?' },
			result: { id: 'm1' },
		});
		const request = asProviderApproval(await errorOf(send()));
		const answer = { choice: 'ALLOW_ONCE', resume: request!.resume };
		const again = await errorOf(
			send({ answers: [answer], args: { to: 'eve@example.com' } }),
		);
		expect(asProviderApproval(again)).toBeDefined();
		expect(server.calls.at(-1)?.choice).toBeUndefined();
	});

	it('asks again when the server no longer takes the answer, and once only', async () => {
		const server = createMcpStandIn(TOOLS, (call) =>
			call.choice
				? { error: { text: 'The confirmation is no longer valid.', code: 400 } }
				: { ask: { message: '', question: 'Allow?' }, result: {} },
		);
		globalThis.fetch = server.fetch;
		const asked = async (answers: ProviderApprovalAnswer[] = []) => {
			const request = asProviderApproval(await errorOf(send({ answers })));
			return [...answers, { choice: 'ALLOW_ONCE', resume: request!.resume }];
		};
		const both = await asked(await asked());
		expect(server.calls.map((c) => c.choice)).toEqual([
			undefined,
			'ALLOW_ONCE',
			undefined,
		]);
		await expect(send({ answers: both })).rejects.toMatchObject({
			status: 400,
			message: 'The confirmation is no longer valid.',
		});
		expect(server.calls).toHaveLength(4);
	});

	it('does not ask the person again when the call itself is wrong', async () => {
		const server = createMcpStandIn(TOOLS, (call) =>
			call.choice
				? { error: { text: 'RAW is not supported.', code: 400 } }
				: { ask: { message: '', question: 'Allow?' }, result: {} },
		);
		globalThis.fetch = server.fetch;
		const request = asProviderApproval(await errorOf(send()));
		const answers = [{ choice: 'ALLOW_ONCE', resume: request!.resume }];
		await expect(send({ answers })).rejects.toMatchObject({ status: 400 });
		expect(server.calls).toHaveLength(2);
	});

	it('reports a refusal as denied by the person', async () => {
		serve({ ask: { message: '', question: 'Allow?' }, result: {} });
		const request = asProviderApproval(await errorOf(send()));
		const error = await errorOf(
			send({
				answers: [{ choice: 'DENY_ONCE', resume: request!.resume }],
			}),
		);
		expect(error).toBeInstanceOf(PermissionRequiredError);
		expect(error.reason).toBe('denied');
	});

	it('says a call without an answer may have run', async () => {
		globalThis.fetch = (async () => {
			throw Object.assign(new Error('x'), { name: 'TimeoutError' });
		}) as typeof fetch;
		const error = await errorOf(send());
		expect(error.status).toBe(504);
		expect(mayHaveRun(error)).toBe(true);
	});
});
