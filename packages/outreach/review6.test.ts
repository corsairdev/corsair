// Review 6 (BATCH-Y Y87, Y90, Y105, Y106, Y110, R8): risk levels for writes that move a
// sequence or change what it sends, writes that landed with an unexpected answer, empty 2xx
// answers, and values with no letter or digit in an error echo. Error bodies are Outreach's
// JSON:API `errors` list (developers.outreach.io/api/making-requests, Error Responses).
import type { ApiError } from 'corsair/http';
import { OUTREACH_OAUTH_SCOPES } from './client';
import { createOutreachOperation } from './endpoints';
import { outreachEndpointMeta } from './endpoints/catalog';
import type { OutreachContext } from './index';
import { outreach } from './index';

const KEY = 'outreach-test-token-5d81c0';
const JSON_API = 'application/vnd.api+json';

let sent: { url: URL; method: string }[] = [];

function context(): OutreachContext {
	return {
		key: KEY,
		tenantId: 'default',
		options: {},
		db: {},
		$getAccountId: async () => '',
		keys: {
			get_access_token: () => Promise.resolve(KEY),
			get_webhook_signature: () => Promise.resolve('whsec-outreach-test-81f2'),
		},
		// `unknown` because a test context fills only the fields the endpoints read.
	} as unknown as OutreachContext;
}

/** Answers every call with this status and raw body text (`''` for no body). */
function answer(status: number, text: string, type = JSON_API) {
	jest.spyOn(globalThis, 'fetch').mockImplementation(async (input, init) => {
		sent.push({
			url: new URL(String(input)),
			method: String(init?.method ?? 'GET'),
		});
		return new Response(text === '' ? null : text, {
			status,
			headers: text === '' ? {} : { 'content-type': type },
		});
	});
}

beforeEach(() => {
	sent = [];
});

describe('risk levels (R8, Y87)', () => {
	const risk = (id: string) =>
		outreachEndpointMeta[id as keyof typeof outreachEndpointMeta]?.riskLevel;

	it('asks approval for writes that complete a sequence task', () => {
		// "Log a call": `relationships.task.meta.complete: true` completes the task, and
		// `sequenceAction` advances or finishes the sequence, which can send its next email.
		expect(risk('calls.create')).toBe('destructive');
		expect(risk('tasks.logMeetInPerson')).toBe('destructive');
		expect(risk('tasks.markComplete')).toBe('destructive');
	});

	it('asks approval for writes that change what every future sequence step sends', () => {
		for (const id of [
			'templates.update',
			'sequenceTemplates.create',
			'sequenceTemplates.update',
			'snippets.update',
		]) {
			expect([id, risk(id)]).toEqual([id, 'destructive']);
		}
	});

	it('asks approval for a product update, which deletes with `deleted: true` (Y118)', () => {
		expect(risk('products.update')).toBe('destructive');
	});
});

describe('empty 2xx answers are success on every route (Y105)', () => {
	it('reads an empty 200 on a read as success', async () => {
		answer(200, '');
		const result = await createOutreachOperation('prospects.get')(context(), {
			id: 1,
		});
		expect(result).toEqual({ success: true });
		expect(sent[0]?.method).toBe('GET');
	});

	it('reads an empty 201 on a write as success', async () => {
		answer(201, '');
		const result = await createOutreachOperation('prospects.create')(
			context(),
			{ attributes: { firstName: 'Sally' } },
		);
		expect(result).toEqual({ success: true });
		expect(sent).toHaveLength(1);
	});

	it('reads a whitespace-only 200 on a write as success', async () => {
		answer(200, ' \n');
		const result = await createOutreachOperation('prospects.update')(
			context(),
			{ id: 1, attributes: { title: 'CEO' } },
		);
		expect(result).toEqual({ success: true });
	});
});

describe('a write that landed is never thrown (Y90, Y110)', () => {
	it('hands back a webhook answer of an unexpected shape, masked, and says it landed', async () => {
		// `id` as a string does not match the documented integer, so the answer can't parse.
		answer(
			201,
			JSON.stringify({
				data: {
					type: 'webhook',
					id: 'wh-7',
					attributes: {
						url: 'https://foo.bar/outreach?token=SECRET-PATH-81',
						secret: 'whsec-LEAK-0193',
						cleanupToken: 'cleanup-LEAK-77',
						active: true,
					},
				},
			}),
		);
		const result = await createOutreachOperation('webhooks.create')(context(), {
			attributes: { url: 'https://foo.bar/outreach', active: true },
		});
		expect(result).toEqual({
			landed: true,
			note: 'Outreach accepted webhooks.create with a 2xx, but its answer is not in the documented shape. It is returned as it came under `answer`; do not send the write again.',
			answer: {
				data: {
					type: 'webhook',
					id: 'wh-7',
					attributes: { url: 'https://foo.bar/[REDACTED]', active: true },
				},
			},
		});
		expect(JSON.stringify(result)).not.toMatch(/LEAK|SECRET-PATH/);
		expect(sent).toHaveLength(1);
	});

	it('hands back a write answered with an HTML page instead of throwing', async () => {
		answer(200, '<!doctype html><title>Proxy</title>', 'text/html');
		const result = await createOutreachOperation('prospects.update')(
			context(),
			{ id: 1, attributes: { title: 'CEO' } },
		);
		expect(result).toEqual({
			landed: true,
			note: 'Outreach accepted prospects.update with a 2xx, but its answer is not in the documented shape. It is returned as it came under `answer`; do not send the write again.',
			answer: { body: '<!doctype html><title>Proxy</title>' },
		});
	});

	it('still throws on a read whose answer is an HTML page', async () => {
		answer(200, '<!doctype html><title>Proxy</title>', 'text/html');
		await expect(
			createOutreachOperation('prospects.get')(context(), { id: 1 }),
		).rejects.toThrow(
			'Outreach prospects.get answered with an HTML page, not JSON',
		);
	});

	it('still throws on a read whose answer does not match its schema', async () => {
		answer(
			200,
			JSON.stringify({ data: { type: 'prospect', id: 'not-a-number' } }),
		);
		await expect(
			createOutreachOperation('prospects.get')(context(), { id: 1 }),
		).rejects.toThrow(
			'Outreach prospects.get response did not match its documented schema',
		);
	});
});

describe('a sent value with no letter or digit never garbles the reason (Y106)', () => {
	it.each([
		['a space', ' '],
		['a dash', '-'],
		['a comma', ','],
	])(
		'keeps the whole reason when an identifier is sent as %s',
		async (_name, id) => {
			const detail = `Could not find 'orgSetting' with ID '${id}' - IDs are UUIDs, e.g. 0f6c2b1e-8d43.`;
			answer(
				404,
				JSON.stringify({
					errors: [
						{ id: 'resourceNotFound', title: 'Resource Not Found', detail },
					],
				}),
			);
			const error = await createOutreachOperation('orgSettings.update')(
				context(),
				{ id, attributes: { sendExclusions: 'ceo@acme.example' } },
			).catch((caught: unknown) => caught);
			expect((error as ApiError).message).toBe(
				`Outreach 404: resourceNotFound: ${detail}`,
			);
		},
	);

	it('keeps the whole reason when a person name is sent as a space or a dash', async () => {
		answer(
			422,
			JSON.stringify({
				errors: [
					{
						id: 'validationError',
						title: 'Validation Error',
						detail: "First name can't be blank - give a name, or leave it out.",
						source: { pointer: '/data/attributes/firstName' },
					},
				],
			}),
		);
		const error = await createOutreachOperation('prospects.create')(context(), {
			attributes: { firstName: ' ', lastName: '-', nickname: ',' },
		}).catch((caught: unknown) => caught);
		expect((error as ApiError).message).toBe(
			"Outreach 422: validationError: /data/attributes/firstName: First name can't be blank - give a name, or leave it out.",
		);
	});
});

describe('custom object scopes (CodeRabbit, plugin-docs.yaml:10)', () => {
	it('asks for the scopes named in extraScopes beside its own, once each', () => {
		// Outreach puts on a token only the scopes the sign-in asked for, and each custom object
		// has its own scope, named on the app's API access tab.
		const scopes = outreach({
			extraScopes: ['customObject1.all', 'customObject1.all', 'prospects.all'],
		}).oauthConfig?.scopes;
		expect(scopes).toEqual([...OUTREACH_OAUTH_SCOPES, 'customObject1.all']);
	});

	it('asks for its own scopes only by default', () => {
		expect(outreach().oauthConfig?.scopes).toEqual([...OUTREACH_OAUTH_SCOPES]);
	});
});
