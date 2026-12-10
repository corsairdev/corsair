import { ReconnectRequiredError } from 'corsair/core';
import type { ApiRequestOptions, OpenAPIConfig } from 'corsair/http';
import { ApiError, request } from 'corsair/http';
import type { HubConfig } from 'corsair/hub';
import { z } from 'zod';

export class TwilioAPIError extends Error {
	constructor(
		message: string,
		public readonly code?: number,
		public readonly status?: number,
	) {
		super(message);
		this.name = 'TwilioAPIError';
	}
}

const TWILIO_API_BASE = 'https://api.twilio.com/2010-04-01';

/**
 * Extracts the auth token from a stored key, which is either a bare token or
 * `accountSid:authToken`. Splits on the first colon only, so tokens that
 * themselves contain colons are preserved.
 */
export function getTwilioAuthToken(key: string): string {
	const separator = key.indexOf(':');
	return separator === -1 ? key : key.slice(separator + 1);
}

export async function makeTwilioRequest<T>(
	endpoint: string,
	accountSid: string,
	authToken: string,
	options: {
		method?: 'GET' | 'POST' | 'PUT' | 'DELETE';
		body?: Record<string, unknown>;
		query?: Record<string, string | number | boolean | undefined>;
	} = {},
): Promise<T> {
	const { method = 'GET', body, query } = options;

	const basicAuth = Buffer.from(`${accountSid}:${authToken}`).toString(
		'base64',
	);

	const config: OpenAPIConfig = {
		BASE: TWILIO_API_BASE,
		VERSION: '2010-04-01',
		WITH_CREDENTIALS: false,
		CREDENTIALS: 'omit',
		TOKEN: undefined,
		HEADERS: {
			Authorization: `Basic ${basicAuth}`,
			'Content-Type': 'application/x-www-form-urlencoded',
		},
	};

	const requestOptions: ApiRequestOptions = {
		method,
		url: endpoint,
		body: method === 'POST' || method === 'PUT' ? body : undefined,
		mediaType: 'application/x-www-form-urlencoded',
		query: method === 'GET' ? query : undefined,
	};

	try {
		return await request<T>(config, requestOptions);
	} catch (error) {
		if (error instanceof ApiError) {
			throw error;
		}
		if (error instanceof Error) {
			throw new TwilioAPIError(error.message);
		}
		throw new TwilioAPIError('Unknown error');
	}
}

export type TwilioRequestOptions = {
	method?: 'GET' | 'POST';
	body?: Record<string, unknown>;
	query?: Record<string, string | number | boolean | undefined>;
};

// ── Managed: Twilio Connect through Corsair Hub ───────────────────────────────
//
// Corsair's Twilio Connect App reaches every account that approved it with one
// Auth Token, so the token stays on Hub. The plugin POSTs each call to Hub's
// managed route and Hub makes it on the tenant's connected account: reads in
// the account the person approved from, sends from Corsair's subaccount in it.

/** Hub route that runs a Twilio call as Corsair's Twilio Connect App. */
export const TWILIO_MANAGED_REQUEST_PATH = '/managed/twilio/request';

export const TwilioManagedCredentialsSchema = z.object({
	kind: z.literal('twilio_managed'),
	tenantId: z.string().min(1),
	/**
	 * The connected Twilio account the call is for (Corsair's subaccount SID,
	 * which Hub delivers as the connection's access token). Hub refuses one
	 * the tenant didn't connect.
	 */
	account: z
		.string()
		.regex(/^AC[0-9a-f]{32}$/)
		.optional(),
	hub: z.object({
		apiUrl: z.string().min(1),
		projectApiKey: z.string().min(1),
		instanceKey: z.string().min(1).optional(),
		multiAccount: z.boolean().optional(),
	}),
});
export type TwilioManagedCredentials = z.infer<
	typeof TwilioManagedCredentialsSchema
>;

export function packTwilioManagedCredentials(input: {
	hub: Pick<HubConfig, 'apiUrl' | 'projectApiKey'> &
		Partial<Pick<HubConfig, 'instanceKey' | 'multiAccount'>>;
	tenantId: string;
	account?: string | null;
}): string {
	const instanceKey = input.hub.instanceKey?.trim();
	const account = input.account?.trim();
	const credentials: TwilioManagedCredentials = {
		kind: 'twilio_managed',
		tenantId: input.tenantId,
		...(account && /^AC[0-9a-f]{32}$/.test(account) ? { account } : {}),
		hub: {
			apiUrl: input.hub.apiUrl,
			projectApiKey: input.hub.projectApiKey,
			...(instanceKey ? { instanceKey } : {}),
			...(input.hub.multiAccount ? { multiAccount: true } : {}),
		},
	};
	return JSON.stringify(credentials);
}

/**
 * Managed credentials, or null for a key. A Twilio key (`AC…:token` or a bare
 * token) never starts with `{`; text that does but doesn't parse stops here
 * rather than going to Twilio as a password.
 */
export function unpackTwilioManagedCredentials(
	key: string,
): TwilioManagedCredentials | null {
	const trimmed = key.trim();
	if (!trimmed.startsWith('{')) return null;
	// unknown: the key is text from storage; it becomes typed only after the
	// schema below accepts it.
	let parsed: unknown;
	try {
		parsed = JSON.parse(trimmed);
	} catch {
		parsed = undefined;
	}
	const result = TwilioManagedCredentialsSchema.safeParse(parsed);
	if (!result.success) {
		throw new TwilioAPIError(
			'The Twilio connection holds credentials this plugin cannot read. Reconnect Twilio.',
		);
	}
	return result.data;
}

/** What the plugin POSTs to Hub's managed Twilio route. */
export type TwilioManagedProxyRequest = {
	tenantId: string;
	method: 'GET' | 'POST';
	/** Relative to the account (Accounts/<sid>/), no leading slash. */
	path: string;
	/** Which connected account, when the call picked one. */
	account?: string;
	query?: Record<string, string | number | boolean>;
	form?: Record<
		string,
		string | number | boolean | Array<string | number | boolean>
	>;
};

const TwilioManagedProxyResponseSchema = z.object({
	status: z.number().int().min(100).max(599),
	body: z.unknown().optional(),
});

/** How long a managed call may take, Hub's answer included. */
export const TWILIO_MANAGED_TIMEOUT_MS = 30_000;

function compact<V>(
	values: Record<string, V | undefined> | undefined,
): Record<string, V> | undefined {
	if (!values) return undefined;
	const out: Record<string, V> = {};
	for (const [name, value] of Object.entries(values)) {
		if (value === undefined || value === null) continue;
		if (Array.isArray(value) && value.length === 0) continue;
		out[name] = value;
	}
	return Object.keys(out).length > 0 ? out : undefined;
}

function throwHubRefusal(payload: unknown, status: number): never {
	const body =
		typeof payload === 'object' && payload !== null
			? (payload as Record<string, unknown>)
			: {};
	const text = (value: unknown) =>
		typeof value === 'string' && value.length > 0 ? value : null;
	if (body.errorType === 'reconnect_required') {
		throw new ReconnectRequiredError({
			message: text(body.error) ?? undefined,
			connectUrl: text(body.connectUrl),
			plugin: text(body.plugin),
			tenantId: text(body.tenantId),
			reason: text(body.reason) ?? undefined,
		});
	}
	const headline =
		text(body.error) ?? text(body.message) ?? `HTTP ${status} from Hub`;
	throw new TwilioAPIError(
		`Corsair Hub refused the Twilio call (HTTP ${status}): ${headline}`,
		undefined,
		status,
	);
}

export async function sendThroughHub<T>(
	managed: TwilioManagedCredentials,
	path: string,
	options: TwilioRequestOptions,
): Promise<T> {
	const method = options.method ?? 'GET';
	const query = compact(options.query);
	const form =
		method === 'POST'
			? (compact(options.body) as TwilioManagedProxyRequest['form'])
			: undefined;
	const proxyRequest: TwilioManagedProxyRequest = {
		tenantId: managed.tenantId,
		method,
		path,
		...(managed.account ? { account: managed.account } : {}),
		...(query ? { query } : {}),
		...(form ? { form } : {}),
	};

	const controller = new AbortController();
	const timer = setTimeout(() => controller.abort(), TWILIO_MANAGED_TIMEOUT_MS);
	let response: Response;
	// unknown: Hub's answer is untyped JSON until the envelope schema below
	// reads it.
	let payload: unknown;
	try {
		response = await fetch(
			`${managed.hub.apiUrl.replace(/\/+$/, '')}${TWILIO_MANAGED_REQUEST_PATH}`,
			{
				method: 'POST',
				headers: {
					'content-type': 'application/json',
					authorization: `Bearer ${managed.hub.projectApiKey}`,
					...(managed.hub.instanceKey
						? { 'x-corsair-instance-key': managed.hub.instanceKey }
						: {}),
					...(managed.hub.multiAccount
						? { 'x-corsair-capabilities': 'multi-account' }
						: {}),
				},
				body: JSON.stringify(proxyRequest),
				signal: controller.signal,
			},
		);
		const text = await response.text();
		try {
			payload = text ? (JSON.parse(text) as unknown) : null;
		} catch {
			throw new TwilioAPIError(
				`Corsair Hub answered the Twilio call with something other than JSON (HTTP ${response.status}). Check the Hub API URL.`,
				undefined,
				response.status,
			);
		}
	} catch (error) {
		if (controller.signal.aborted) {
			const seconds = Math.round(TWILIO_MANAGED_TIMEOUT_MS / 1000);
			throw new TwilioAPIError(
				method === 'GET'
					? `Corsair Hub did not answer the Twilio call within ${seconds} seconds. Try again.`
					: `Corsair Hub did not answer the Twilio call within ${seconds} seconds. It may still have reached Twilio, so check before sending it again.`,
			);
		}
		throw error;
	} finally {
		clearTimeout(timer);
	}

	if (response.status !== 200) throwHubRefusal(payload, response.status);
	const envelope = TwilioManagedProxyResponseSchema.safeParse(payload);
	if (!envelope.success) {
		throw new TwilioAPIError(
			'Corsair Hub answered the Twilio call in an unexpected shape.',
			undefined,
			response.status,
		);
	}
	const { status, body } = envelope.data;
	if (status >= 400) {
		const url = `${TWILIO_API_BASE}/Accounts/<connected account>/${path}`;
		const reason =
			typeof body === 'object' && body !== null
				? (body as { message?: unknown }).message
				: undefined;
		// Twilio's messages can quote the To or From number; keep numbers out
		// of the error, which may end up in logs.
		const safeReason =
			typeof reason === 'string' && reason.trim()
				? redactPhoneNumbers(reason.trim()).slice(0, 300)
				: '';
		// The error keeps its request and body (logs, provider_error answers),
		// so both carry only Twilio's error fields with numbers redacted.
		const fields =
			typeof body === 'object' && body !== null
				? (body as { code?: unknown; more_info?: unknown })
				: {};
		const safeBody = {
			status,
			...(typeof fields.code === 'number' ? { code: fields.code } : {}),
			...(safeReason ? { message: safeReason } : {}),
			...(typeof fields.more_info === 'string'
				? { more_info: fields.more_info }
				: {}),
		};
		const safeQuery = query
			? Object.fromEntries(
					Object.entries(query).map(([name, value]) => [
						name,
						PHONE_PARAMS.has(name)
							? '[number]'
							: typeof value === 'string'
								? redactPhoneNumbers(value)
								: value,
					]),
				)
			: undefined;
		throw new ApiError(
			{ method, url, query: safeQuery },
			{ url, ok: false, status, statusText: '', body: safeBody },
			safeReason
				? `Twilio returned HTTP ${status}: ${safeReason}`
				: `Twilio returned HTTP ${status}`,
		);
	}
	return (body ?? undefined) as T;
}

/** Query fields that hold a phone number whatever their length. */
const PHONE_PARAMS = new Set(['To', 'From']);

/** Replaces anything shaped like a phone number with "[number]". */
export function redactPhoneNumbers(text: string): string {
	return text.replace(/\+?\d[\d\s().-]{5,}\d/g, '[number]');
}
