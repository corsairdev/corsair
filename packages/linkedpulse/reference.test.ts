import { performance } from 'node:perf_hooks';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { linkedpulse } from './index';
import { errorRedactor } from './privacy';

const profile = 'https://www.linkedin.com/in/example';
const key = 'unit-linkedpulse-key';
const api = (credential = key) =>
	createCorsair({ plugins: [linkedpulse({ key: credential })] }).linkedpulse
		.api;
const mockFetch = () => jest.mocked(fetch);
const checkResponse = {
	request_id: 'req_example',
	cost_cents: 2,
	balance_cents_remaining: 1998,
	result: {
		activity_status: 'active',
		activity_level: 'high',
		activity_confidence: 'high',
		active_7d: true,
		active_30d: true,
		active_90d: true,
		recent_activity_evidence_at: '2026-09-20T14:30:00Z',
		most_recent_observed_authored_post_at: '2026-09-18T10:00:00Z',
		most_recent_observed_authored_comment_at: '2026-09-20T14:30:00Z',
		reaction_evidence_sample_size: 25,
		recent_reaction_evidence_count_7d: 4,
		recent_reaction_evidence_count_30d: 12,
		recent_reaction_evidence_count_90d: 22,
		linkedin_outreach_ready: true,
		data_quality_warning: false,
		linkedin_url: profile,
		username: 'example',
		status_code: 200,
	},
};

it('checks the documented profile route, JSON, and bearer header', async () => {
	mockFetch().mockResolvedValueOnce(Response.json(checkResponse));
	await expect(
		api().activity.check({ linkedin_url: `${profile}?tracking=example#top` }),
	).resolves.toEqual(checkResponse);
	const [url, request] = mockFetch().mock.lastCall!;
	expect(String(url)).toBe('https://api.linkedpulse.ai/v1/activity-check');
	expect(request?.method).toBe('POST');
	expect(request?.redirect).toBe('manual');
	expect(new Headers(request?.headers).get('Authorization')).toBe(
		`Bearer ${key}`,
	);
	expect(request?.body).toBe(JSON.stringify({ linkedin_url: profile }));
});

it('returns engagement intelligence and integer cents from its own route', async () => {
	const response = {
		...checkResponse,
		cost_cents: 5,
		balance_cents_remaining: 1995,
		result: {
			...checkResponse.result,
			engagement_topics: ['Industry news'],
			engagement_summary: 'Recently discussing calendars.',
			outreach_signals: ['Shares scheduling advice'],
		},
	};
	mockFetch().mockResolvedValueOnce(Response.json(response));
	await expect(
		api().activity.intelligence({ linkedin_url: profile }),
	).resolves.toEqual(response);
	const [url, request] = mockFetch().mock.lastCall!;
	expect(String(url)).toBe(
		'https://api.linkedpulse.ai/v1/activity-intelligence',
	);
	expect(new Headers(request?.headers).get('Authorization')).toBe(
		`Bearer ${key}`,
	);
	expect(request?.body).toBe(JSON.stringify({ linkedin_url: profile }));
});

it.each(['2', '!!??'])(
	'scrubs a credential even when it contains only digits or punctuation',
	async (credential) => {
		mockFetch().mockResolvedValueOnce(
			Response.json(
				{
					error: {
						code: 'INVALID_API_KEY',
						message: `Key ${credential} is invalid`,
					},
				},
				{ status: 401 },
			),
		);
		await expect(
			api(credential).activity.check({ linkedin_url: profile }),
		).rejects.toThrow('Key [REDACTED] is invalid');
	},
);

it('preserves monetary counts equal to the configured key', async () => {
	mockFetch().mockResolvedValueOnce(Response.json(checkResponse));
	await expect(
		api('2').activity.check({ linkedin_url: profile }),
	).resolves.toEqual(checkResponse);
});

it('retains the provider reason for an empty detail and checks the empty key branch', async () => {
	mockFetch().mockResolvedValueOnce(
		Response.json(
			{
				code: 'INSUFFICIENT_CREDIT',
				message: 'Add prepaid credit',
				reason: '',
			},
			{ status: 402 },
		),
	);
	await expect(api().activity.check({ linkedin_url: profile })).rejects.toThrow(
		'INSUFFICIENT_CREDIT. Add prepaid credit',
	);
	expect(
		errorRedactor([''], { linkedin_url: '', token: '' })('Add prepaid credit'),
	).toBe('Add prepaid credit');
});

it('reports ambiguous, empty, and malformed analysis responses without replaying them', async () => {
	const unreadable = new Response(null, { status: 503 });
	jest
		.spyOn(unreadable, 'text')
		.mockRejectedValueOnce(new Error('Connection closed'));
	mockFetch()
		.mockResolvedValueOnce(new Response(null, { status: 504 }))
		.mockResolvedValueOnce(new Response(null, { status: 200 }))
		.mockResolvedValueOnce(Response.json({ ok: true }))
		.mockRejectedValueOnce(new Error('Socket closed'))
		.mockResolvedValueOnce(unreadable);
	const run = () => api().activity.intelligence({ linkedin_url: profile });
	await expect(run()).rejects.toThrow('completed or billed');
	await expect(run()).rejects.toThrow('empty response');
	await expect(run()).rejects.toThrow('invalid result');
	await expect(run()).rejects.toThrow('completed or billed');
	await expect(run()).rejects.toThrow(/HTTP 503.*completed or billed/);
	expect(fetch).toHaveBeenCalledTimes(5);
});

it('rejects an unrelated host before submitting a paid analysis', async () => {
	await expect(
		api().activity.check({
			linkedin_url: 'https://linkedin.com.example.test/in/example',
		}),
	).rejects.toThrow('public LinkedIn profile');
	await expect(
		api().activity.check({ linkedin_url: 'not-a-url' }),
	).rejects.toThrow('public LinkedIn profile');
	expect(fetch).not.toHaveBeenCalled();
});

it('scans 80,000 characters without an email separator within budget', () => {
	const long = 'a'.repeat(80_000);
	const start = performance.now();
	expect(errorRedactor([], {})(long)).toBe(long);
	expect(performance.now() - start).toBeLessThan(1_000);
});

it('falls back to the default option and prefers the stored key after setup', async () => {
	const { db, cleanup } = createTestDatabase();
	try {
		await createIntegrationAndAccount(db, 'linkedpulse', 'default');
		const app = createCorsair({
			plugins: [linkedpulse({ key })],
			database: db,
			kek: Buffer.alloc(32, 6).toString('base64'),
		});
		await app.keys.linkedpulse.issue_new_dek();
		mockFetch().mockImplementation(async () => Response.json(checkResponse));
		await app.linkedpulse.api.activity.check({ linkedin_url: profile });
		expect(
			new Headers(mockFetch().mock.lastCall?.[1]?.headers).get('Authorization'),
		).toBe(`Bearer ${key}`);
		await app.linkedpulse.keys.issue_new_dek();
		await app.linkedpulse.keys.set_api_key('unit-stored-key');
		await app.linkedpulse.api.activity.check({ linkedin_url: profile });
		expect(
			new Headers(mockFetch().mock.lastCall?.[1]?.headers).get('Authorization'),
		).toBe('Bearer unit-stored-key');
	} finally {
		cleanup();
	}
});

it('redacts a complete credential before truncating the vendor error text', async () => {
	const credential = 'unit-redaction-boundary-key-1234567890';
	const message = 'a'.repeat(4_065) + ' ' + credential;
	mockFetch().mockResolvedValueOnce(
		Response.json({ message }, { status: 400 }),
	);
	await expect(
		api(credential).activity.check({ linkedin_url: profile }),
	).rejects.toThrow('[REDACTED]');
});
