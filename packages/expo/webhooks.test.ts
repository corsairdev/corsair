import { createHmac, randomBytes } from 'node:crypto';
import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { expo } from './index';
import { events, webhookSchemas } from './webhooks';

const secret = randomBytes(32).toString('hex');
const plugin = expo({ webhookSecret: secret });
const client = createCorsair({ plugins: [plugin] });
const contract = plugin.webhookContract!;
const deliveries = {
	build: {
		id: '147a3212-49fd-446f-b4e3-a6519acf264a',
		platform: 'android',
		status: 'finished',
		buildDetailsPageUrl: 'https://expo.dev/accounts/example/projects/app',
	},
	submit: {
		id: '147a3212-49fd-446f-b4e3-a6519acf264a',
		platform: 'android',
		status: 'finished',
		submissionDetailsPageUrl: 'https://expo.dev/accounts/example/projects/app',
	},
} as const;
function delivery(event: keyof typeof deliveries) {
	const rawBody = JSON.stringify({
		...deliveries[event],
		privateField: 'private@example.org',
	});
	const headers = {
		'expo-signature':
			'sha1=' + createHmac('sha1', secret).update(rawBody).digest('hex'),
	};
	return { rawBody, headers, query: {}, url: 'https://example.org/callback' };
}
it.each(Object.entries(events))(
	'accepts a signed %s and routes it to %s',
	async (event, action) => {
		const req = delivery(event as keyof typeof deliveries);
		expect(await contract.verify(req, secret)).toBe(true);
		expect(contract.eventName(req)).toBe(action);
		const incoming = webhookSchemas[action]!.payload.parse(
			JSON.parse(req.rawBody),
		);
		expect(incoming).not.toHaveProperty('kind');
		const result = await processWebhook(client, req.headers, req.rawBody);
		expect(result).toMatchObject({
			plugin: 'expo',
			action,
			response: { success: true },
		});
		expect(JSON.stringify(result.response)).not.toContain(
			'private@example.org',
		);
	},
);
it('rejects forgeries, malformed JSON, duplicate and missing signature headers', async () => {
	const req = delivery('build');
	expect(
		await contract.verify({ ...req, rawBody: req.rawBody + ' ' }, secret),
	).toBe(false);
	expect(await contract.verify(req, secret + 'x')).toBe(false);
	expect(await contract.verify(req, '')).toBe(false);
	expect(await contract.verify({ ...req, headers: {} }, secret)).toBe(false);
	expect(
		await contract.verify(
			{ ...req, headers: { ...req.headers, 'EXPO-SIGNATURE': 'other' } },
			secret,
		),
	).toBe(false);
	expect(contract.eventName({ ...req, rawBody: '{}' })).toBeNull();
	expect(await contract.verify({ ...req, rawBody: '{' }, secret)).toBe(false);
});
it('invokes the configured event callback through core', async () => {
	const after = jest.fn();
	const app = createCorsair({
		plugins: [
			expo({
				webhookSecret: secret,
				webhookHooks: { build: { completed: { after } } },
			}),
		],
	});
	const req = delivery('build');
	await processWebhook(app, req.headers, req.rawBody);
	expect(after).toHaveBeenCalledTimes(1);
});
it('rejects forged deliveries before a caller can skip the handler', async () => {
	const before = jest.fn((ctx, args) => ({
		ctx,
		args,
		continue: false as const,
	}));
	const hooked = createCorsair({
		plugins: [
			expo({
				webhookSecret: secret,
				webhookHooks: { build: { completed: { before } } },
			}),
		],
	});
	const req = delivery('build');
	await processWebhook(hooked, req.headers, req.rawBody + ' ');
	expect(before).not.toHaveBeenCalled();
	await processWebhook(hooked, req.headers, req.rawBody);
	expect(before).toHaveBeenCalledTimes(1);
});

it.each(['build', 'submit'] as const)(
	'reads optional details on signed %s deliveries',
	async (event) => {
		const after = jest.fn();
		const app = createCorsair({
			plugins: [
				expo({
					webhookSecret: secret,
					webhookHooks: {
						build: { completed: { after } },
						submission: { completed: { after } },
					},
				}),
			],
		});
		const error = {
			message: 'Version code already used',
			errorCode: 'SUBMISSION_SERVICE_ANDROID_OLD_VERSION_CODE_ERROR',
		};
		const details =
			event === 'build'
				? { metadata: { appVersion: '1.0.2', buildProfile: 'production' } }
				: { submissionInfo: { error }, metadata: { appVersion: 99 } };
		const raw = JSON.stringify({ ...deliveries[event], ...details });
		await processWebhook(
			app,
			{
				'expo-signature':
					'sha1=' + createHmac('sha1', secret).update(raw).digest('hex'),
			},
			raw,
		);
		expect(after.mock.calls[0]![1].data).toMatchObject(
			event === 'build' ? details.metadata : { error },
		);
	},
);
