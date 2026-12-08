import { createCorsair } from 'corsair/core';
import { microsoftadvertising } from './index';

const key = process.env.MICROSOFT_ADVERTISING_ACCESS_TOKEN;
// The sandbox takes Microsoft's universal developer token, so a sandbox run needs only the access token.
const sandbox = process.env.MICROSOFT_ADVERTISING_SANDBOX === 'true';
const developerToken = process.env.MICROSOFT_ADVERTISING_DEVELOPER_TOKEN;
// Production needs a developer token; the sandbox falls back to the universal one.
const ready = Boolean(key && (sandbox || developerToken));
if (!ready) {
	process.stderr.write(
		'Skipping Microsoft Advertising live tests. Set MICROSOFT_ADVERTISING_ACCESS_TOKEN, and MICROSOFT_ADVERTISING_DEVELOPER_TOKEN or MICROSOFT_ADVERTISING_SANDBOX=true, to run them.\n',
	);
}

(ready ? describe : describe.skip)('Microsoft Advertising live', () => {
	it('reads the signed-in user', async () => {
		const api = createCorsair({
			plugins: [microsoftadvertising({ key, developerToken, sandbox })],
		}).microsoftadvertising.api;
		const result = await api.customerManagement.getUser({});
		// The signed-in user's id, without printing the user record.
		const userId = result.User?.Id;
		expect(typeof userId).toBe('string');
		expect(userId?.length).toBeGreaterThan(0);
	});
});
