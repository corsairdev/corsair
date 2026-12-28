import { createHmac, timingSafeEqual } from 'node:crypto';
import type {
	BeforeHookResult,
	CorsairWebhook,
	PluginWebhookContract,
	RawWebhookRequest,
	WebhookRequest,
	WebhookResponse,
} from 'corsair/core';
import { z } from 'zod';
import type { SeamContext } from '../index';
import { subscriber } from './subscribe';

/** The name the plugin gives each event, by the name Seam sends. */
const events = {
	'access_code.created': 'accessCode.created',
	'access_code.issued': 'accessCode.issued',
	'access_code.delay_in_issuing': 'accessCode.issuingDelayed',
	'access_code.failed_to_issue': 'accessCode.issuingFailed',
	'access_code.code_changed': 'accessCode.codeChanged',
	'access_code.time_frame_changed': 'accessCode.timesChanged',
	'access_code.failed_to_update': 'accessCode.updateFailed',
	'access_code.failed_to_revert_external_modifications':
		'accessCode.revertFailed',
	'access_code.failed_to_delete': 'accessCode.deleteFailed',
	'access_code.deleted': 'accessCode.deleted',
	'access_code.unmanaged.created': 'accessCode.createdOutsideSeam',
	'access_grant.created': 'accessGrant.created',
	'access_grant.deleted': 'accessGrant.deleted',
	'access_grant.access_granted_to_all_doors': 'accessGrant.ready',
	'access_grant.access_to_door_lost': 'accessGrant.doorLost',
	'access_grant.access_times_changed': 'accessGrant.timesChanged',
	'access_grant.could_not_create_requested_access_methods':
		'accessGrant.failed',
	'access_method.issued': 'accessMethod.issued',
	'access_method.reissued': 'accessMethod.reissued',
	'access_method.delay_in_issuing': 'accessMethod.issuingDelayed',
	'access_method.failed_to_delete': 'accessMethod.deleteFailed',
	'access_method.revoked': 'accessMethod.revoked',
	'access_method.card_encoding_required': 'accessMethod.cardNeeded',
	'access_method.deleted': 'accessMethod.deleted',
	'access_method.failed_to_issue': 'accessMethod.failed',
	'acs_system.connected': 'system.connected',
	'acs_system.disconnected': 'system.disconnected',
	'acs_credential.issued': 'credential.issued',
	'acs_credential.deleted': 'credential.deleted',
	'acs_user.created': 'systemUser.created',
	'acs_user.deleted': 'systemUser.deleted',
	'acs_entrance.added': 'entrance.added',
	'acs_entrance.removed': 'entrance.removed',
	'connected_account.connected': 'connectedAccount.connected',
	'connected_account.disconnected': 'connectedAccount.disconnected',
	'connected_account.completed_first_sync': 'connectedAccount.synced',
	'connected_account.deleted': 'connectedAccount.deleted',
	'connected_account.reauthorization_requested':
		'connectedAccount.signInNeeded',
	'connect_webview.login_succeeded': 'connectWebview.succeeded',
	'connect_webview.login_failed': 'connectWebview.failed',
	'action_attempt.lock_door.succeeded': 'action.lockSucceeded',
	'action_attempt.lock_door.failed': 'action.lockFailed',
	'action_attempt.unlock_door.succeeded': 'action.unlockSucceeded',
	'action_attempt.unlock_door.failed': 'action.unlockFailed',
	'device.connected': 'device.connected',
	'device.disconnected': 'device.disconnected',
	'device.added': 'device.added',
	'device.removed': 'device.removed',
	'device.deleted': 'device.deleted',
	'device.converted_to_unmanaged': 'device.unmanaged',
	'device.unmanaged.converted_to_managed': 'device.managed',
	'device.tampered': 'device.tampered',
	'device.low_battery': 'device.batteryLow',
	'device.doorbell_rang': 'device.doorbellRang',
	'sensor.smoking_detected': 'device.smokingDetected',
	'noise_sensor.noise_threshold_triggered': 'noise.thresholdPassed',
	'lock.locked': 'lock.locked',
	'lock.unlocked': 'lock.unlocked',
	'lock.access_denied': 'lock.accessDenied',
	'lock.jammed': 'lock.jammed',
	'lock.door_opened': 'lock.doorOpened',
	'lock.door_closed': 'lock.doorClosed',
	'thermostat.manually_adjusted': 'thermostat.adjusted',
	'thermostat.climate_preset_activated': 'thermostat.presetActivated',
	'thermostat.temperature_threshold_exceeded': 'thermostat.outsideRange',
	'thermostat.temperature_threshold_no_longer_exceeded':
		'thermostat.backInRange',
	'thermostat_schedule.climate_preset_activation_may_fail':
		'thermostat.presetMayFail',
	'pool.temperature_reached_set_point': 'pool.temperatureReached',
	'camera.activated': 'camera.activated',
	'phone.deactivated': 'phone.deactivated',
	'space.device_membership_changed': 'space.devicesChanged',
} as const;
type Event = keyof typeof events;

const descriptions: Record<(typeof events)[Event], string> = {
	'accessCode.created': 'A door code was made in Seam.',
	'accessCode.issued':
		'A door code is ready: it works between its start and its end.',
	'accessCode.issuingDelayed':
		'The start of a door code comes near and it is not on its lock yet.',
	'accessCode.issuingFailed':
		'A door code was not on its lock at its start, so it may not open the door.',
	'accessCode.codeChanged':
		'The code itself of a door code was changed on its lock.',
	'accessCode.timesChanged':
		'The times of a door code were changed on its lock.',
	'accessCode.updateFailed':
		'A change of a door code did not reach its lock, so the old code or times still count.',
	'accessCode.revertFailed':
		'Someone changed a door code outside Seam, and Seam could not set it back.',
	'accessCode.deleteFailed':
		'A door code that was deleted or has ended is still on its lock, so it may still open the door.',
	'accessCode.deleted':
		'A door code was deleted. When its device or account was deleted, the code can still be on the lock and keep working.',
	'accessCode.createdOutsideSeam': 'Someone set a door code outside Seam.',
	'accessGrant.created': 'Someone was given access.',
	'accessGrant.deleted': 'An access grant was deleted.',
	'accessGrant.ready': 'An access grant works on all of its doors.',
	'accessGrant.doorLost': 'An access grant stopped working on a door.',
	'accessGrant.timesChanged': 'The times of an access grant changed.',
	'accessGrant.failed':
		'A code, card or key of an access grant could not be made.',
	'accessMethod.issued': 'A code, card or mobile key is ready.',
	'accessMethod.reissued': 'A code, card or mobile key was made again.',
	'accessMethod.issuingDelayed':
		'The start of an access grant comes near and its code, card or key is not ready yet.',
	'accessMethod.deleteFailed':
		'A code, card or key that was deleted or has ended is not removed everywhere, so it may still open doors.',
	'accessMethod.revoked': 'A code, card or mobile key was revoked.',
	'accessMethod.cardNeeded': 'A key card has to be written on an encoder.',
	'accessMethod.deleted':
		'A code, card or mobile key was deleted. failedToDeleteAccessCodeIds names door codes that are still on a lock.',
	'accessMethod.failed': 'A code, card or mobile key could not be made.',
	'system.connected': 'An access system is connected.',
	'system.disconnected': 'An access system lost its connection.',
	'credential.issued': 'A credential was issued.',
	'credential.deleted': 'A credential was deleted.',
	'systemUser.created': 'An access system user was added.',
	'systemUser.deleted': 'An access system user was deleted.',
	'entrance.added': 'An entrance was added.',
	'entrance.removed': 'An entrance was removed.',
	'connectedAccount.connected': 'An account was connected.',
	'connectedAccount.disconnected':
		'An account lost its connection. Someone has to sign in again.',
	'connectedAccount.synced': 'The devices of a new account are in Seam.',
	'connectedAccount.deleted': 'A connected account was deleted.',
	'connectedAccount.signInNeeded': 'Someone has to allow an account again.',
	'connectWebview.succeeded': 'Someone signed in to connect an account.',
	'connectWebview.failed': 'A sign-in to connect an account failed.',
	'action.lockSucceeded': 'A door was locked through Seam.',
	'action.lockFailed': 'A door could not be locked through Seam.',
	'action.unlockSucceeded': 'A door was unlocked through Seam.',
	'action.unlockFailed': 'A door could not be unlocked through Seam.',
	'device.connected': 'A device came online.',
	'device.disconnected': 'A device went offline.',
	'device.added': 'A device was added, or came back.',
	'device.removed': 'A device was removed at its maker.',
	'device.deleted': 'A device was deleted from Seam.',
	'device.unmanaged': 'Seam stopped managing a device.',
	'device.managed': 'Seam started managing a device.',
	'device.tampered': 'A device was tampered with.',
	'device.batteryLow': 'The battery of a device is low.',
	'device.doorbellRang': 'A doorbell rang.',
	'device.smokingDetected': 'A sensor noticed smoking.',
	'noise.thresholdPassed': 'It was louder than a noise threshold.',
	'lock.locked': 'A door was locked.',
	'lock.unlocked': 'A door was unlocked.',
	'lock.accessDenied': 'Someone was refused at a door.',
	'lock.jammed': 'A lock is jammed.',
	'lock.doorOpened': 'A door was opened.',
	'lock.doorClosed': 'A door was closed.',
	'thermostat.adjusted': 'Someone changed a thermostat by hand.',
	'thermostat.presetActivated': 'A climate preset was activated.',
	'thermostat.outsideRange': 'The temperature left the range you set.',
	'thermostat.backInRange': 'The temperature is back in the range you set.',
	'thermostat.presetMayFail':
		'A scheduled climate preset may not be activated.',
	'pool.temperatureReached': 'A pool or spa reached its temperature.',
	'camera.activated': 'A camera saw something.',
	'phone.deactivated': 'A phone was deactivated.',
	'space.devicesChanged': 'The devices of a space changed.',
};

const id = z.string().min(1);
const maybe = id.nullish().catch(undefined);
const incoming = z.looseObject({
	event_id: id,
	event_type: z.enum(Object.keys(events) as [Event, ...Event[]]),
	occurred_at: z.string(),
	workspace_id: id,
	device_id: maybe,
	connected_account_id: maybe,
	access_code_id: maybe,
	access_grant_id: maybe,
	access_method_id: maybe,
	acs_system_id: maybe,
	acs_user_id: maybe,
	acs_credential_id: maybe,
	acs_entrance_id: maybe,
	action_attempt_id: maybe,
	user_identity_id: maybe,
	connect_webview_id: maybe,
	space_id: maybe,
	noise_threshold_id: maybe,
	customer_key: maybe,
	access_grant_ids: z.array(z.string()).nullish().catch(undefined),
	failed_to_delete_access_code_ids: z
		.array(z.string())
		.nullish()
		.catch(undefined),
	status: maybe,
	error_code: maybe,
	method: maybe,
});
const normalized = z.object({
	event: z.enum(Object.keys(events) as [Event, ...Event[]]),
	/** The same when Seam sends the event again. */
	eventId: id,
	occurredAt: z.string(),
	workspaceId: id,
	deviceId: id.optional(),
	connectedAccountId: id.optional(),
	accessCodeId: id.optional(),
	accessGrantId: id.optional(),
	accessMethodId: id.optional(),
	acsSystemId: id.optional(),
	acsUserId: id.optional(),
	acsCredentialId: id.optional(),
	acsEntranceId: id.optional(),
	actionAttemptId: id.optional(),
	userIdentityId: id.optional(),
	connectWebviewId: id.optional(),
	spaceId: id.optional(),
	noiseThresholdId: id.optional(),
	customerKey: id.optional(),
	accessGrantIds: z.array(z.string()).optional(),
	/** Door codes that are still on a lock, although their access method was deleted. */
	failedToDeleteAccessCodeIds: z.array(z.string()).optional(),
	/** Success or error, for an action. */
	status: z.string().optional(),
	/** Why an action failed. */
	errorCode: z.string().optional(),
	/** How a door was locked or unlocked, such as keycode. */
	method: z.string().optional(),
});

function read(value: z.output<typeof incoming>): Payload {
	const found = {
		deviceId: value.device_id,
		connectedAccountId: value.connected_account_id,
		accessCodeId: value.access_code_id,
		accessGrantId: value.access_grant_id,
		accessMethodId: value.access_method_id,
		acsSystemId: value.acs_system_id,
		acsUserId: value.acs_user_id,
		acsCredentialId: value.acs_credential_id,
		acsEntranceId: value.acs_entrance_id,
		actionAttemptId: value.action_attempt_id,
		userIdentityId: value.user_identity_id,
		connectWebviewId: value.connect_webview_id,
		spaceId: value.space_id,
		noiseThresholdId: value.noise_threshold_id,
		customerKey: value.customer_key,
		accessGrantIds: value.access_grant_ids,
		failedToDeleteAccessCodeIds: value.failed_to_delete_access_code_ids,
		status: value.status,
		errorCode: value.error_code,
		method: value.method,
	};
	return {
		event: value.event_type,
		eventId: value.event_id,
		occurredAt: value.occurred_at,
		workspaceId: value.workspace_id,
		...Object.fromEntries(
			Object.entries(found).filter(([, part]) => part != null),
		),
	};
}
type Incoming = z.input<typeof incoming>;
type Payload = z.output<typeof normalized>;

function header(headers: RawWebhookRequest['headers'], name: string) {
	const found = Object.entries(headers).filter(
		([key]) => key.toLowerCase() === name,
	);
	// A header sent twice could show one value to the check and another to the reader.
	const value = found.length === 1 ? found[0]![1] : undefined;
	return typeof value === 'string' ? value : undefined;
}

// A delivery is untrusted until its signature and shape have been checked.
function parse(body: unknown): Payload | undefined {
	try {
		const value = incoming.safeParse(
			typeof body === 'string' ? JSON.parse(body) : body,
		);
		return value.success ? read(value.data) : undefined;
	} catch {
		return undefined;
	}
}

type Delivery = { headers: RawWebhookRequest['headers']; rawBody?: string };

const marked = (headers: RawWebhookRequest['headers']) =>
	Boolean(header(headers, 'svix-id') && header(headers, 'svix-signature'));

/** Seam delivers through Svix, which signs the id, the time and the raw body: https://docs.svix.com/receiving/verifying-payloads/how-manual. An old delivery is refused, so nobody can send it again. */
function verify({ headers, rawBody }: Delivery, secret: string) {
	const id = header(headers, 'svix-id');
	const time = header(headers, 'svix-timestamp') ?? '';
	const key = Buffer.from(secret.trim().replace(/^whsec_/, ''), 'base64');
	if (!rawBody || !id || !key.length || !/^\d{1,12}$/.test(time)) return false;
	if (Math.abs(Date.now() / 1000 - Number(time)) > 300) return false;
	const digest = createHmac('sha256', key)
		.update(`${id}.${time}.${rawBody}`)
		.digest();
	// While a secret is replaced, a delivery carries a signature for each.
	return (header(headers, 'svix-signature') ?? '').split(' ').some((part) => {
		const [version, text = ''] = part.split(',');
		const given = Buffer.from(text, 'base64');
		return (
			version === 'v1' &&
			given.length === digest.length &&
			timingSafeEqual(given, digest)
		);
	});
}

export const match = (request: RawWebhookRequest) =>
	marked(request.headers) && parse(request.body) !== undefined;

// What a caller's own hook made of a delivery, kept beside the request it belongs to.
const changed = new WeakMap<WebhookRequest, Payload>();

function receive(event: Event): CorsairWebhook<SeamContext, Incoming, Payload> {
	return {
		match: (request) => match(request) && parse(request.body)?.event === event,
		handler: async (ctx, request) => {
			if (request.hubVerified !== true && !(await verify(request, ctx.key)))
				return {
					success: false,
					statusCode: 401,
					error: 'Invalid Seam signature',
				};
			const data =
				changed.get(request) ?? parse(request.rawBody ?? request.payload);
			if (data?.event !== event)
				return {
					success: false,
					statusCode: 400,
					error: 'Invalid Seam event',
				};
			return { success: true, data };
		},
	};
}

export const webhooks = {
	accessCode: {
		created: receive('access_code.created'),
		issued: receive('access_code.issued'),
		issuingDelayed: receive('access_code.delay_in_issuing'),
		issuingFailed: receive('access_code.failed_to_issue'),
		codeChanged: receive('access_code.code_changed'),
		timesChanged: receive('access_code.time_frame_changed'),
		updateFailed: receive('access_code.failed_to_update'),
		revertFailed: receive(
			'access_code.failed_to_revert_external_modifications',
		),
		deleteFailed: receive('access_code.failed_to_delete'),
		deleted: receive('access_code.deleted'),
		createdOutsideSeam: receive('access_code.unmanaged.created'),
	},
	accessGrant: {
		created: receive('access_grant.created'),
		deleted: receive('access_grant.deleted'),
		ready: receive('access_grant.access_granted_to_all_doors'),
		doorLost: receive('access_grant.access_to_door_lost'),
		timesChanged: receive('access_grant.access_times_changed'),
		failed: receive('access_grant.could_not_create_requested_access_methods'),
	},
	accessMethod: {
		issued: receive('access_method.issued'),
		reissued: receive('access_method.reissued'),
		issuingDelayed: receive('access_method.delay_in_issuing'),
		deleteFailed: receive('access_method.failed_to_delete'),
		revoked: receive('access_method.revoked'),
		cardNeeded: receive('access_method.card_encoding_required'),
		deleted: receive('access_method.deleted'),
		failed: receive('access_method.failed_to_issue'),
	},
	system: {
		connected: receive('acs_system.connected'),
		disconnected: receive('acs_system.disconnected'),
	},
	credential: {
		issued: receive('acs_credential.issued'),
		deleted: receive('acs_credential.deleted'),
	},
	systemUser: {
		created: receive('acs_user.created'),
		deleted: receive('acs_user.deleted'),
	},
	entrance: {
		added: receive('acs_entrance.added'),
		removed: receive('acs_entrance.removed'),
	},
	connectedAccount: {
		connected: receive('connected_account.connected'),
		disconnected: receive('connected_account.disconnected'),
		synced: receive('connected_account.completed_first_sync'),
		deleted: receive('connected_account.deleted'),
		signInNeeded: receive('connected_account.reauthorization_requested'),
	},
	connectWebview: {
		succeeded: receive('connect_webview.login_succeeded'),
		failed: receive('connect_webview.login_failed'),
	},
	action: {
		lockSucceeded: receive('action_attempt.lock_door.succeeded'),
		lockFailed: receive('action_attempt.lock_door.failed'),
		unlockSucceeded: receive('action_attempt.unlock_door.succeeded'),
		unlockFailed: receive('action_attempt.unlock_door.failed'),
	},
	device: {
		connected: receive('device.connected'),
		disconnected: receive('device.disconnected'),
		added: receive('device.added'),
		removed: receive('device.removed'),
		deleted: receive('device.deleted'),
		unmanaged: receive('device.converted_to_unmanaged'),
		managed: receive('device.unmanaged.converted_to_managed'),
		tampered: receive('device.tampered'),
		batteryLow: receive('device.low_battery'),
		doorbellRang: receive('device.doorbell_rang'),
		smokingDetected: receive('sensor.smoking_detected'),
	},
	noise: { thresholdPassed: receive('noise_sensor.noise_threshold_triggered') },
	lock: {
		locked: receive('lock.locked'),
		unlocked: receive('lock.unlocked'),
		accessDenied: receive('lock.access_denied'),
		jammed: receive('lock.jammed'),
		doorOpened: receive('lock.door_opened'),
		doorClosed: receive('lock.door_closed'),
	},
	thermostat: {
		adjusted: receive('thermostat.manually_adjusted'),
		presetActivated: receive('thermostat.climate_preset_activated'),
		outsideRange: receive('thermostat.temperature_threshold_exceeded'),
		backInRange: receive('thermostat.temperature_threshold_no_longer_exceeded'),
		presetMayFail: receive(
			'thermostat_schedule.climate_preset_activation_may_fail',
		),
	},
	pool: { temperatureReached: receive('pool.temperature_reached_set_point') },
	camera: { activated: receive('camera.activated') },
	phone: { deactivated: receive('phone.deactivated') },
	space: { devicesChanged: receive('space.device_membership_changed') },
};
export const webhookSchemas = Object.fromEntries(
	Object.entries(events).map(([event, path]) => [
		path,
		{
			// What a before hook gets. `incoming` is what Seam sends.
			payload: normalized.extend({ event: z.literal(event as Event) }),
			response: normalized,
			description: descriptions[path],
		},
	]),
);

export const webhookContract: PluginWebhookContract = {
	verify,
	eventName(request) {
		const data = parse(request.rawBody);
		return data ? events[data.event] : null;
	},
	...subscriber(Object.keys(events)),
};

type Result = BeforeHookResult<SeamContext, WebhookRequest<Payload>>;
type Hook = {
	before?: (
		ctx: SeamContext,
		request: WebhookRequest<Payload>,
	) => Result | Promise<Result>;
	after?: (
		ctx: SeamContext,
		response: WebhookResponse<Payload>,
		passToAfter?: string,
	) => void | Promise<void>;
};
export type SafeHooks = {
	[G in keyof typeof webhooks]?: {
		[K in keyof (typeof webhooks)[G]]?: Hook;
	};
};
type HookMap = Record<string, Record<string, Hook | undefined> | undefined>;

/** Runs a caller's `before` hook only on a delivery whose signature holds, and only with its normalized fields. */
export function protectHooks(hooks: SafeHooks | undefined) {
	const guard = (path: string, hook: Hook | undefined) => {
		const before = hook?.before;
		if (!before) return hook;
		return {
			...hook,
			async before(ctx: SeamContext, request: WebhookRequest<Incoming>) {
				const payload =
					request.hubVerified === true || (await verify(request, ctx.key))
						? parse(request.rawBody ?? request.payload)
						: undefined;
				if (!payload || events[payload.event] !== path)
					return { ctx, args: request, continue: true };
				const next = await before(ctx, {
					headers: { ...request.headers },
					query: request.query,
					payload,
				});
				const args = { ...request };
				changed.set(args, normalized.parse(next.args.payload));
				return { ...next, args };
			},
		};
	};
	return (
		hooks &&
		Object.fromEntries(
			Object.entries(hooks as HookMap).map(([group, actions]) => [
				group,
				Object.fromEntries(
					Object.entries(actions ?? {}).map(([name, hook]) => [
						name,
						guard(`${group}.${name}`, hook),
					]),
				),
			]),
		)
	);
}
