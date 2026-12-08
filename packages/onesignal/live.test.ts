import { onesignal } from './index';

const key = process.env.ONESIGNAL_API_KEY;
const appId = process.env.ONESIGNAL_APP_ID;
if (!key || !appId) {
	console.warn(
		'ONESIGNAL_API_KEY or ONESIGNAL_APP_ID is unset. Live calls are skipped.',
	);
}

(key && appId ? describe : describe.skip)('onesignal live', () => {
	it('reads the app', async () => {
		if (!key || !appId) throw new Error('missing OneSignal credentials');
		const plugin = onesignal({ authType: 'api_key', key });
		const getApp = plugin.endpoints?.apps.get;
		if (!getApp) throw new Error('missing apps.get');
		const result = await getApp({ key } as never, { app_id: appId });
		expect(result.id === undefined || typeof result.id === 'string').toBe(true);
	});
});
