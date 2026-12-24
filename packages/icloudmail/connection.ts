// The two connections iCloud Mail has: IMAP to read and file messages, SMTP to
// send them. Each operation opens its own, does its work and closes it, because
// the host may freeze between calls and one process serves many people.
import { Readable } from 'node:stream';
import { ApiError } from 'corsair/http';
import type { ImapFlow, ImapFlowError } from 'imapflow';

/** Apple's servers (support.apple.com/102525). The tests point these at a fake one. */
export const servers = {
	imap: { host: 'imap.mail.me.com', port: 993, secure: true },
	smtp: { host: 'smtp.mail.me.com', port: 587, requireTLS: true },
};

const CONNECT_MS = 10_000;
const SILENCE_MS = 20_000;
/** Connections one mailbox gets at a time from this process; more calls wait their turn. */
const MAX_CONNECTIONS = 3;

/** A request the plugin refuses itself, or a server it could not reach. */
export class ICloudMailError extends Error {
	constructor(
		message: string,
		public readonly code: string,
	) {
		super(message);
		this.name = 'ICloudMailError';
	}
}

// ── Login ───────────────────────────────────────────────────────────────────

export type Login = { email: string; password: string };

/** The iCloud Mail address as typed, or null when it isn't one. "ana" is taken as ana@icloud.com. */
export function mailAddress(typed: string | null | undefined): string | null {
	const value = typed?.trim().toLowerCase() ?? '';
	if (!value || value.length > 320) return null;
	const address = value.includes('@') ? value : `${value}@icloud.com`;
	return /^[!-9;-?A-~]+@[!-9;-?A-~]+$/.test(address) ? address : null;
}

/** Core hands an operation one string as its key, so the login travels as one. */
export const packLogin = ({ email, password }: Login) =>
	Buffer.from(`${email}:${password}`).toString('base64');

export function readLogin(key: string): Login {
	const login = Buffer.from(key, 'base64').toString();
	const at = login.indexOf(':');
	return { email: login.slice(0, at), password: login.slice(at + 1) };
}

// ── Errors ──────────────────────────────────────────────────────────────────

const CHECK_FIRST = ' It may have gone through: check before trying again.';
const NOT_SENT = ' Nothing was sent.';

/** What went wrong, as the ApiError core and Hub read. Under 200 characters: Hub shows no more. */
function apiError(
	op: string,
	status: number,
	statusText: string,
	message: string,
): ApiError {
	return new ApiError(
		{ method: 'POST', url: op },
		{ url: op, ok: false, status, statusText, body: { error: { message } } },
		message,
	);
}

const refusedLogin = (op: string) =>
	apiError(
		op,
		401,
		'Unauthorized',
		'iCloud Mail refused the sign-in. Use your iCloud Mail address and an app-specific password from account.apple.com. Changing your Apple password cancels it.',
	);

/** IMAP's own response codes (RFC 5530 and RFC 9051), in words. */
const IMAP_CODES: Record<string, [number, string, string]> = {
	NONEXISTENT: [404, 'Not Found', 'iCloud Mail has no mailbox by that name.'],
	TRYCREATE: [404, 'Not Found', 'iCloud Mail has no mailbox by that name.'],
	ALREADYEXISTS: [
		409,
		'Conflict',
		'iCloud Mail already has a mailbox by that name.',
	],
	OVERQUOTA: [
		507,
		'Insufficient Storage',
		"The account's iCloud storage is full, so iCloud Mail did not save this.",
	],
	LIMIT: [429, 'Too Many Requests', 'iCloud Mail is limiting this account.'],
	CANNOT: [403, 'Forbidden', 'iCloud Mail does not allow this.'],
	NOPERM: [403, 'Forbidden', 'iCloud Mail does not allow this.'],
	UNAVAILABLE: [
		503,
		'Service Unavailable',
		'iCloud Mail is not available right now.',
	],
	INUSE: [503, 'Service Unavailable', 'That mailbox is busy right now.'],
};

type MailFailure = Partial<
	Pick<
		ImapFlowError,
		| 'authenticationFailed'
		| 'serverResponseCode'
		| 'responseStatus'
		| 'mailboxMissing'
		| 'code'
	>
> & { responseCode?: number; response?: unknown };

/** Whatever an IMAP call threw, as an error that says what to do. */
// unknown: a catch clause can hold anything; the fields read here are all optional.
export function imapFailure(
	op: string,
	error: unknown,
	write: boolean,
): unknown {
	if (error instanceof ICloudMailError || error instanceof ApiError)
		return error;
	const failure: MailFailure =
		typeof error === 'object' && error !== null ? error : {};
	if (
		failure.authenticationFailed ||
		failure.serverResponseCode === 'AUTHENTICATIONFAILED'
	)
		return refusedLogin(op);
	const known = failure.mailboxMissing
		? IMAP_CODES.NONEXISTENT
		: IMAP_CODES[failure.serverResponseCode?.toUpperCase() ?? ''];
	if (known) return apiError(op, ...known);
	// The server answered NO or BAD. Its words can hold a mailbox's name, so they stay out.
	if (failure.responseStatus)
		return apiError(op, 502, 'Bad Gateway', `iCloud Mail refused ${op}.`);
	if (!failure.code) return error;
	return new ICloudMailError(
		`Lost the connection to iCloud Mail during ${op}.${write ? CHECK_FIRST : ' Try again.'}`,
		'network',
	);
}

/** An SMTP refusal in the server's words, without the addresses in it. */
function refusal(response: unknown): string {
	if (typeof response !== 'string') return '';
	const text = response
		.replace(/[^\s<>]+@[^\s<>]+/g, 'an address')
		.replace(/https?:\S+/g, '')
		.replace(/\s+/g, ' ')
		.trim()
		.slice(0, 110);
	return text ? ` It said: ${text}` : '';
}

// unknown: as in imapFailure.
export function smtpFailure(
	op: string,
	error: unknown,
	handedOver: boolean,
): unknown {
	const failure: MailFailure =
		typeof error === 'object' && error !== null ? error : {};
	const { code, responseCode } = failure;
	if (code === 'EAUTH' || responseCode === 535 || responseCode === 534)
		return refusedLogin(op);
	if (responseCode && responseCode >= 500)
		return apiError(
			op,
			400,
			'Bad Request',
			`iCloud Mail would not send this.${refusal(failure.response)}`,
		);
	if (responseCode && responseCode >= 400)
		return apiError(
			op,
			503,
			'Service Unavailable',
			`iCloud Mail is not taking messages right now.${NOT_SENT} Wait a few minutes.`,
		);
	if (!code) return error;
	return new ICloudMailError(
		`Lost the connection to iCloud Mail during ${op}.${handedOver ? ' It may have been sent: check the Sent mailbox before trying again.' : NOT_SENT}`,
		'network',
	);
}

// ── Connections ─────────────────────────────────────────────────────────────

const lanes = new Map<string, { open: number; waiting: (() => void)[] }>();

/** Waits for one of the mailbox's connections and gives it back when `work` ends. */
async function inLane<T>(key: string, work: () => Promise<T>): Promise<T> {
	const lane = lanes.get(key) ?? { open: 0, waiting: [] };
	lanes.set(key, lane);
	if (lane.open >= MAX_CONNECTIONS)
		await new Promise<void>((ready) => lane.waiting.push(ready));
	else lane.open += 1;
	try {
		return await work();
	} finally {
		const next = lane.waiting.shift();
		if (next) next();
		else if (--lane.open === 0) lanes.delete(key);
	}
}

/** Signs in to the mailbox, runs `work` and signs out. `write`: it changes something. */
export function withImap<T>(
	key: string,
	op: string,
	work: (client: ImapFlow) => Promise<T>,
	{ write = false } = {},
): Promise<T> {
	return inLane(key, async () => {
		const { email, password } = readLogin(key);
		// Loaded with the first call: a host imports every plugin it has, used or not.
		const { ImapFlow } = await import('imapflow');
		const client = new ImapFlow({
			...servers.imap,
			auth: { user: email, pass: password },
			logger: false,
			disableAutoIdle: true,
			connectionTimeout: CONNECT_MS,
			greetingTimeout: CONNECT_MS,
			socketTimeout: SILENCE_MS,
		});
		// A dropped connection is also emitted here; without a listener it would end the process.
		client.on('error', () => {});
		let connected = false;
		try {
			await client.connect();
			connected = true;
			return await work(client);
		} catch (error) {
			throw imapFailure(op, error, write && connected);
		} finally {
			if (connected) await client.logout().catch(() => {});
			client.close();
		}
	});
}

export type Sent = { rejected: string[] };

/** Hands a finished message to iCloud for delivery. */
export async function sendRaw(
	key: string,
	op: string,
	envelope: { from: string; to: string[] },
	raw: Buffer,
): Promise<Sent> {
	const { email, password } = readLogin(key);
	const { default: SMTPConnection } = await import(
		'nodemailer/lib/smtp-connection'
	);
	const connection = new SMTPConnection({
		...servers.smtp,
		connectionTimeout: CONNECT_MS,
		greetingTimeout: CONNECT_MS,
		socketTimeout: SILENCE_MS,
	});
	// The library reports a dropped line the same way at every step, so this notes
	// the one that matters: it reads the message only once iCloud has said go on.
	let handedOver = false;
	const message = new Readable({
		read() {
			handedOver = true;
			this.push(raw);
			this.push(null);
		},
	});
	try {
		return await new Promise<Sent>((resolve, reject) => {
			connection.once('error', reject);
			connection.once('end', () =>
				reject(Object.assign(new Error('closed'), { code: 'ECONNECTION' })),
			);
			const step = (next: () => void) => (error?: Error | null) =>
				error ? reject(error) : next();
			connection.connect(
				step(() =>
					connection.login(
						{ user: email, pass: password },
						step(() =>
							connection.send(envelope, message, (error, info) =>
								error || !info
									? reject(error ?? new Error('no answer'))
									: resolve({ rejected: info.rejected.map(String) }),
							),
						),
					),
				),
			);
		});
	} catch (error) {
		throw smtpFailure(op, error, handedOver);
	} finally {
		// Says goodbye; close() would cut the line at once.
		connection.quit();
	}
}
