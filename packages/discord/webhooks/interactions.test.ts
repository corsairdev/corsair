import { generateKeyPairSync, sign } from 'crypto';
import {
	applicationCommand,
	messageComponent,
	modalSubmit,
	ping,
} from './interactions';
import { createDiscordInteractionMatch, DiscordInteractionType } from './types';

// The event log is core's; these tests only check the plugin's own checks.
jest.mock('corsair/core', () => ({
	...jest.requireActual('corsair/core'),
	logEventFromContext: jest.fn(async () => null),
}));

const { privateKey, publicKey } = generateKeyPairSync('ed25519');
const PUBLIC_HEX = (publicKey.export({ format: 'der', type: 'spki' }) as Buffer)
	.subarray(-32)
	.toString('hex');

const user = {
	id: '80351110224678912',
	username: 'Nelly',
	discriminator: '0',
	global_name: null,
	avatar: null,
};

const command = {
	id: '999999999999999999',
	application_id: '1578514581901283408',
	token: 'aW50ZXJhY3Rpb246dG9rZW4',
	version: 1 as const,
	type: 2 as const,
	guild_id: '111111111111111111',
	channel_id: '222222222222222222',
	user,
	data: { id: '1', name: 'hello', type: 1 },
};

function request(
	body: object,
	opts: { hubVerified?: boolean; signed?: boolean } = {},
) {
	const rawBody = JSON.stringify(body);
	const timestamp = String(Math.floor(Date.now() / 1000));
	const signature =
		opts.signed === false
			? '00'.repeat(64)
			: sign(null, Buffer.from(timestamp + rawBody), privateKey).toString(
					'hex',
				);
	return {
		payload: body,
		rawBody,
		headers: {
			'x-signature-ed25519': signature,
			'x-signature-timestamp': timestamp,
		},
		...(opts.hubVerified ? { hubVerified: true } : {}),
	};
}

const ctx = (key: string | undefined) => ({ key }) as never;

describe('interaction webhooks', () => {
	it('take an interaction Corsair Hub verified, with no public key (managed)', async () => {
		// Core passes no key when Hub delivers: only Hub holds the shared app's key.
		const res = await applicationCommand.handler(
			ctx(undefined),
			request(command, { hubVerified: true, signed: false }) as never,
		);
		expect(res).toMatchObject({ success: true, data: command });
		const component = {
			...command,
			type: 3 as const,
			data: { custom_id: 'b', component_type: 2 },
			message: {},
		};
		expect(
			await messageComponent.handler(
				ctx(undefined),
				request(component, { hubVerified: true }) as never,
			),
		).toMatchObject({ success: true });
		const modal = {
			...command,
			type: 5 as const,
			data: { custom_id: 'm', components: [] },
		};
		expect(
			await modalSubmit.handler(
				ctx(undefined),
				request(modal, { hubVerified: true }) as never,
			),
		).toMatchObject({ success: true });
	});

	it('still check the signature themselves when Hub did not (own bot)', async () => {
		expect(
			await applicationCommand.handler(
				ctx(PUBLIC_HEX),
				request(command) as never,
			),
		).toMatchObject({ success: true });
		expect(
			await applicationCommand.handler(
				ctx(PUBLIC_HEX),
				request(command, { signed: false }) as never,
			),
		).toMatchObject({ success: false, statusCode: 401 });
		expect(
			await applicationCommand.handler(
				ctx(undefined),
				request(command) as never,
			),
		).toMatchObject({ success: false, statusCode: 401 });
		expect(
			await ping.handler(
				ctx(PUBLIC_HEX),
				request({ ...command, type: 1 }, { signed: false }) as never,
			),
		).toMatchObject({ success: false, statusCode: 401 });
	});

	it('match a Hub delivery, which keeps Discord headers', () => {
		const match = createDiscordInteractionMatch(
			DiscordInteractionType.APPLICATION_COMMAND,
		);
		const req = request(command, { hubVerified: true });
		expect(match({ headers: req.headers, body: req.rawBody } as never)).toBe(
			true,
		);
	});
});
