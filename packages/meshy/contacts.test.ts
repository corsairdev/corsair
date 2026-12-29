import { ApiError } from 'corsair/http';
import { withoutRequestData } from './client';

// Contact details in a proxy's reason phrase and in error-body keys (X64), the same in every plugin of this batch.
function failed(statusText: string, body: unknown): ApiError {
	return new ApiError(
		{ method: 'GET', url: '/x' },
		{
			url: 'https://api.example.test/x',
			ok: false,
			status: 502,
			statusText,
			body,
		},
		'HTTP 502',
	);
}

describe('contact details in rebuilt errors', () => {
	it('cuts an email from a reason phrase the call did not send', () => {
		const clean = withoutRequestData(failed('Contact erin@example.org', {}));
		expect(clean.statusText).not.toContain('erin@example.org');
		expect(clean.message).not.toContain('erin@example.org');
	});

	it('renames many contact-named keys in linear time, each to its own name', () => {
		const owners: Record<string, string> = {};
		for (let i = 0; i < 20_000; i++) owners[`user${i}@example.org`] = 'owner';
		const started = Date.now();
		const clean = withoutRequestData(failed('Bad Gateway', { owners }));
		expect(Date.now() - started).toBeLessThan(process.env.CI ? 10_000 : 2000);
		const kept = (clean.body as { owners: Record<string, string> }).owners;
		expect(Object.keys(kept)).toHaveLength(20_000);
		expect(JSON.stringify(kept)).not.toContain('@example.org');
	});
});

describe('renamed error keys', () => {
	it('never reuses a name an earlier scrub pass gave out', () => {
		const clean = withoutRequestData(
			new ApiError(
				{ method: 'POST', url: '/x', body: { marker: 'client-marker' } },
				{
					url: 'https://api.example.test/x',
					ok: false,
					status: 400,
					statusText: 'Bad Request',
					body: {
						'client-marker': 'first failure',
						'erin@example.org': 'second failure',
						'[REDACTED]#1': 'third failure',
					},
				},
				'HTTP 400',
			),
		);
		const body = clean.body as Record<string, string>;
		expect(Object.values(body).sort()).toEqual([
			'first failure',
			'second failure',
			'third failure',
		]);
		expect(JSON.stringify(body)).not.toMatch(/client-marker|erin@example/);
	});
});
