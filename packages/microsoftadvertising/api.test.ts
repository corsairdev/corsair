import { createCorsair } from 'corsair/core';
import { microsoftadvertising } from './index';

const key = process.env.MICROSOFT_ADVERTISING_ACCESS_TOKEN;
// The sandbox takes Microsoft's universal developer token, so a sandbox run needs only the access token.
const sandbox = process.env.MICROSOFT_ADVERTISING_SANDBOX === 'true';
const developerToken = process.env.MICROSOFT_ADVERTISING_DEVELOPER_TOKEN;
if (!key) {
	process.stderr.write(
		'Skipping Microsoft Advertising live tests. Set MICROSOFT_ADVERTISING_ACCESS_TOKEN to run them.\n',
	);
}

(key ? describe : describe.skip)('Microsoft Advertising live', () => {
	it('reads the signed-in user', async () => {
		const api = createCorsair({
			plugins: [microsoftadvertising({ key, developerToken, sandbox })],
		}).microsoftadvertising.api;
		const result = await api.customerManagement.getUser({});
		expect(result).toBeDefined();
	});
});
