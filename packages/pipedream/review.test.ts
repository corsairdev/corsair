import type { ApiError } from 'corsair/http';
import { clearPipedreamTokens } from './auth';
import type { PipedreamContext } from './index';
import { createPipedreamOperation } from './index';

// The batch review rules, each through a real operation: the error scrub
// (Y81, Y91, Y97, Y98, Y106, Y114, Y117) and writes that landed (Y90, Y110).
// Pipedream's errors arrive as `{ error }` or `{ message }`.

const PROJECT = 'proj_BgsRyvp';
const USER = 'user-abc-123';

const ctx = () =>
	({
		key: JSON.stringify({
			clientId: 'pd-client-4f2a9c',
			clientSecret: 'pd-secret-5b1e7a9c',
			environment: 'production',
		}),
		options: {},
		$getAccountId: async () => 'test-account',
	}) as unknown as PipedreamContext;

function answer(
	status: number,
	body?: unknown,
	contentType = 'application/json',
) {
	return new Response(
		body === undefined
			? null
			: typeof body === 'string'
				? body
				: JSON.stringify(body),
		{
			status,
			headers: body === undefined ? {} : { 'content-type': contentType },
		},
	);
}

/** The token answer, then the API's. */
function replies(...responses: Response[]) {
	const fetch = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		answer(200, {
			access_token: 'pd-at-1',
			token_type: 'Bearer',
			expires_in: 3600,
		}),
	);
	for (const response of responses) fetch.mockResolvedValueOnce(response);
	return fetch;
}

const messageOf = (error: unknown) => (error as ApiError).message;

beforeEach(() => {
	clearPipedreamTokens();
});

afterEach(() => {
	jest.restoreAllMocks();
});

describe('error scrub', () => {
	it('scrubs path, query and body values the call sent (Y81)', async () => {
		replies(
			answer(404, {
				error: `No external user finance-ops-7f3e in project ${PROJECT}`,
			}),
		);
		const error = await createPipedreamOperation('deployedTriggers.list')(
			ctx(),
			{
				project_id: PROJECT,
				external_user_id: 'finance-ops-7f3e',
			},
		).catch((e: unknown) => e);
		expect(messageOf(error)).toBe(
			'Pipedream 404: No external user [REDACTED] in project [REDACTED]',
		);
		expect((error as ApiError).url).toBe(
			'https://api.pipedream.com/v1/connect/{project_id}/deployed-triggers?[REDACTED]',
		);
	});

	it('keeps a Connect token out of the message and the URL (Y114)', async () => {
		replies(
			answer(404, {
				error: 'Token ctok_b83d9e7f2c4a1d6e5f8a0b3c9d2e7f1a expired at 10:42',
			}),
		);
		const error = await createPipedreamOperation('tokens.validate')(ctx(), {
			ctok: 'ctok_b83d9e7f2c4a1d6e5f8a0b3c9d2e7f1a',
		}).catch((e: unknown) => e);
		expect(messageOf(error)).toBe(
			'Pipedream 404: Token [REDACTED] expired at 10:42',
		);
		expect(JSON.stringify(error)).not.toContain('b83d9e7f');
		expect((error as ApiError).url).toBe(
			'https://api.pipedream.com/v1/connect/tokens/{ctok}/validate',
		);
	});

	it('keeps a count the call sent (Y98)', async () => {
		replies(
			answer(400, {
				error:
					'expires_in 90000 is above the 14400 second limit for user-abc-123',
			}),
		);
		const error = await createPipedreamOperation('tokens.create')(ctx(), {
			project_id: PROJECT,
			external_user_id: USER,
			expires_in: 90000,
		}).catch((e: unknown) => e);
		expect(messageOf(error)).toBe(
			'Pipedream 400: expires_in 90000 is above the 14400 second limit for [REDACTED]',
		);
	});

	it("keeps Pipedream's own support address when the call sent its name (Y97)", async () => {
		replies(
			answer(409, {
				error: 'Project support already exists; contact support@pipedream.com',
			}),
		);
		const error = await createPipedreamOperation('projects.create')(ctx(), {
			name: 'support',
		}).catch((e: unknown) => e);
		expect(messageOf(error)).toBe(
			'Pipedream 409: Project [REDACTED] already exists; contact support@pipedream.com',
		);
	});

	it("keeps only Pipedream's exact address and hosts (Y117)", async () => {
		replies(
			answer(400, {
				error:
					'Webhook for bob@notpipedream.com failed; https://pipedream.com.evil.net/hook is not https://api.pipedream.com; write to support@pipedream.com',
			}),
		);
		const error = await createPipedreamOperation(
			'projectEnvironment.updateWebhook',
		)(ctx(), {
			project_id: PROJECT,
			url: 'https://pipedream.com.evil.net/hook',
		}).catch((e: unknown) => e);
		expect(messageOf(error)).toBe(
			'Pipedream 400: Webhook for [email] failed; [REDACTED] is not https://api.pipedream.com; write to support@pipedream.com',
		);
	});

	// Y91: indexOf('') never moves on, so an empty value must not reach the scrub.
	it('returns with an empty value under a secret-named field and a normal one (Y91)', async () => {
		replies(answer(400, { error: 'cfmap: a field value may not be blank' }));
		const error = await createPipedreamOperation('appOverrides.create')(ctx(), {
			project_id: PROJECT,
			app: 'zendesk',
			name: '',
			cfmap: { api_key: '', password: '' },
		}).catch((e: unknown) => e);
		expect(messageOf(error)).toBe(
			'Pipedream 400: cfmap: a field value may not be blank',
		);
	});

	it('keeps the reason whole when sent values have no letter or digit (Y106)', async () => {
		// A ' - ' name and account id, and a ' ' Connect token (a secret field):
		// without the guard the dash and every space left the message.
		replies(
			answer(400, {
				error:
					"Account name ' - ' needs a letter; account ' - ' was not found; the token is blank",
			}),
		);
		const error = await createPipedreamOperation('accounts.create')(ctx(), {
			project_id: PROJECT,
			external_user_id: USER,
			app_slug: 'google_sheets',
			cfmap_json: '{"sheet":"finance"}',
			connect_token: ' ',
			name: ' - ',
			account_id: ' - ',
		}).catch((e: unknown) => e);
		expect(messageOf(error)).toBe(
			"Pipedream 400: Account name ' - ' needs a letter; account ' - ' was not found; the token is blank",
		);
	});
});

// Y90 + Y110: a write that got a 2xx returns what Pipedream sent, through the
// same masks as any answer, never as an error.
describe('a write that landed (Y90, Y110)', () => {
	it('masks a signing key and a secret prop in an answer of an unexpected shape', async () => {
		replies(
			answer(200, [
				{
					id: 'dc_Wr8Gm3',
					webhook_signing_key: 'leak-signing-key-c3',
					configurable_props: [
						{ name: 'apiKey', type: 'string', secret: true },
					],
					configured_props: { apiKey: 'leak-api-key-77' },
				},
			]),
		);
		const result = await createPipedreamOperation('deployedTriggers.update')(
			ctx(),
			{
				project_id: PROJECT,
				trigger_id: 'dc_Wr8Gm3',
				external_user_id: USER,
				active: false,
			},
		);
		expect(result).toMatchObject({
			landed: true,
			status: '2xx',
			answer: [{ id: 'dc_Wr8Gm3' }],
		});
		expect(JSON.stringify(result)).not.toContain('leak');
	});

	it('returns an HTML answer to a project update as landed, with a note', async () => {
		replies(answer(200, '<html><body>Saved</body></html>', 'text/html'));
		const result = await createPipedreamOperation('projects.update')(ctx(), {
			project_id: PROJECT,
			name: 'Acme assistant (EU)',
		});
		expect(result).toMatchObject({ landed: true, status: '2xx' });
		expect(String((result as { note?: unknown }).note)).toMatch(
			/an HTML page, not JSON/,
		);
	});
});
