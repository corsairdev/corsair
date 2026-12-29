import { parseConnectSessionResponse } from '../hub/contracts/connect-api';

const base = {
	connectUrl: 'https://hub.example/connect/tok',
	token: 'tok',
	projectId: 'p1',
	environmentId: 'env_1',
	expiresAt: '2026-12-14T10:00:00.000Z',
};

describe('parseConnectSessionResponse setup', () => {
	it('keeps the apps a link opens on setup and their redirect URI', () => {
		const parsed = parseConnectSessionResponse({
			...base,
			setup: {
				plugins: ['googleappsscript'],
				redirectUri: 'https://auth.example/oauth/callback',
			},
		});
		expect(parsed.setup).toEqual({
			plugins: ['googleappsscript'],
			redirectUri: 'https://auth.example/oauth/callback',
		});
	});

	it('leaves setup out for a Hub that sends none', () => {
		expect(parseConnectSessionResponse(base)).not.toHaveProperty('setup');
	});

	it('drops a setup with no apps, and a redirect URI that is not a string', () => {
		expect(
			parseConnectSessionResponse({ ...base, setup: { plugins: [] } }),
		).not.toHaveProperty('setup');
		expect(
			parseConnectSessionResponse({
				...base,
				setup: { plugins: ['whoop', 7], redirectUri: 7 },
			}).setup,
		).toEqual({ plugins: ['whoop'], redirectUri: null });
	});
});
