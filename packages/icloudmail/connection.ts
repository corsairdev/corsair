// The two connections iCloud Mail has: IMAP to read and file messages, SMTP to
// send them. Each operation opens its own, does its work and closes it, because
// the host may freeze between calls and one process serves many people.
import type { Socket } from 'node:net';
import { Readable } from 'node:stream';
import { ApiError } from 'corsair/http';
import type { ImapFlow, ImapFlowError } from 'imapflow';

/** Apple's servers (support.apple.com/102525). The tests point these at a fake one. */
export const servers = {
	imap: { host: 'imap.mail.me.com', port: 993, secure: true },
	smtp: { host: 'smtp.mail.me.com', port: 587, requireTLS: true },
};

const CONNECT_MS = 10_000;
const SILENCE_MS = 12_000;
/** Corsair stops a call after 25 seconds, so one works to finish before that. */
const CALL_MS = 23_000;
/** Later than this no message is handed over: its sender may not hear how it went. */
const LAST_SEND_MS = 13_000;
const MAX_WAIT_MS = 10_000;
/**
 * Connections one mailbox gets at a time from this process; more calls wait
 * their turn. iCloud took 50 at once, but several processes can serve one mailbox.
 */
const MAX_CONNECTIONS = 5;

/**
 * What each refusal answers with. Core reads a 4xx as "nothing was changed" and
 * gives the owner's approval back; after a 5xx the call may have run.
 */
const REFUSALS = {
	invalid: [400, 'Bad Request'],
	built_in: [400, 'Bad Request'],
	unsafe: [400, 'Bad Request'],
	no_mailbox: [404, 'Not Found'],
	no_attachment: [404, 'Not Found'],
	stale: [404, 'Not Found'],
	exists: [409, 'Conflict'],
	not_a_draft: [409, 'Conflict'],
	sent_before: [409, 'Conflict'],
	marked: [409, 'Conflict'],
	too_large: [413, 'Too Large'],
	busy: [429, 'Try Again Later'],
	not_sent: [429, 'Try Again Later'],
	internal: [500, 'Plugin Error'],
	refused: [502, 'Bad Gateway'],
	unconfirmed: [502, 'Bad Gateway'],
	network: [504, 'No Answer'],
} as const satisfies Record<string, readonly [number, string]>;

/**
 * A request the plugin refuses itself, or a server it could not reach. It is an
 * ApiError because core and Hub hide the words of any other error, and these say
 * whether a message went out.
 */
export class ICloudMailError extends ApiError {
	constructor(
		message: string,
		public readonly code: keyof typeof REFUSALS,
	) {
		const [status, statusText] = REFUSALS[code];
		super(
			{ method: 'POST', url: 'icloudmail' },
			{
				url: 'icloudmail',
				ok: false,
				status,
				statusText,
				body: { error: { code, message } },
			},
			message,
		);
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
/** Sent holds only what this plugin puts there afterwards, so looking there proves nothing. */
const MAYBE_SENT =
	' The message may be on its way, and the Sent mailbox will not show it. Ask the owner before sending it again.';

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
	// Not 403: Hub reads that as a permission the owner could grant.
	CANNOT: [400, 'Bad Request', 'iCloud Mail does not allow this.'],
	NOPERM: [400, 'Bad Request', 'iCloud Mail does not allow this.'],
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
	if (error instanceof ApiError) return error;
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
	// The library calls every failed sign-in EAUTH, a server that is only busy included.
	if (responseCode === 535 || responseCode === 534) return refusedLogin(op);
	if (responseCode && responseCode >= 500)
		return apiError(
			op,
			400,
			'Bad Request',
			`iCloud Mail would not send this.${refusal(failure.response)}`,
		);
	if (responseCode && responseCode >= 400)
		return new ICloudMailError(
			`iCloud Mail is not taking messages right now.${NOT_SENT} Wait a few minutes.`,
			'not_sent',
		);
	if (!code) return error;
	return new ICloudMailError(
		`Lost the connection to iCloud Mail during ${op}.${handedOver ? MAYBE_SENT : NOT_SENT}`,
		handedOver ? 'network' : 'not_sent',
	);
}

// ── Connections ─────────────────────────────────────────────────────────────

const lanes = new Map<string, { open: number; waiting: (() => void)[] }>();

/** Waits for one of the mailbox's connections and gives it back when `work` ends. */
async function inLane<T>(
	key: string,
	op: string,
	work: () => Promise<T>,
): Promise<T> {
	const lane = lanes.get(key) ?? { open: 0, waiting: [] };
	lanes.set(key, lane);
	if (lane.open < MAX_CONNECTIONS) lane.open += 1;
	else
		await new Promise<void>((ready, reject) => {
			const turn = () => {
				clearTimeout(timer);
				ready();
			};
			// A call that waited too long must not run after its caller has left.
			const timer = setTimeout(() => {
				lane.waiting.splice(lane.waiting.indexOf(turn), 1);
				reject(
					new ICloudMailError(
						`Too many calls to this mailbox at once, so ${op} did not run. Try again with fewer at a time.`,
						'busy',
					),
				);
			}, MAX_WAIT_MS);
			lane.waiting.push(turn);
		});
	try {
		return await work();
	} finally {
		const next = lane.waiting.shift();
		if (next) next();
		else if (--lane.open === 0) lanes.delete(key);
	}
}

/** `work`, or undefined once `ms` have passed. For what is worth doing but not worth waiting for. */
export async function within<T>(
	ms: number,
	work: Promise<T>,
): Promise<T | undefined> {
	let timer: NodeJS.Timeout | undefined;
	const late = new Promise<undefined>((done) => {
		timer = setTimeout(() => done(undefined), Math.max(0, ms));
	});
	// It may still fail after nobody listens any more.
	work.catch(() => {});
	return Promise.race([work, late]).finally(() => clearTimeout(timer));
}

/** What is known of the call a connection belongs to. */
const calls = new WeakMap<ImapFlow, { started: number; changing: boolean }>();

/** Milliseconds left of the call's time. */
export const timeLeft = (client: ImapFlow) =>
	CALL_MS - (Date.now() - (calls.get(client)?.started ?? Date.now()));

/** Said right before the first command that changes something, for the error if it fails. */
export function changing(client: ImapFlow) {
	const call = calls.get(client);
	if (call) call.changing = true;
}

/** For a command the library answered with false: the server's refusal, or a line that dropped. */
export const unanswered = (client: ImapFlow, op: string) =>
	client.usable
		? new ICloudMailError(
				`iCloud Mail did not carry out ${op}. List the messages again to see where they are.`,
				'refused',
			)
		: Object.assign(new Error('closed'), { code: 'NoConnection' });

/** Signs in to the mailbox, runs `work` and signs out. */
export function withImap<T>(
	key: string,
	op: string,
	work: (client: ImapFlow) => Promise<T>,
): Promise<T> {
	const started = Date.now();
	return inLane(key, op, async () => {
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
		const call = { started, changing: false };
		calls.set(client, call);
		// A dropped connection is also emitted here; without a listener it would end the process.
		client.on('error', () => {});
		let connected = false;
		try {
			await client.connect();
			connected = true;
			return await work(client);
		} catch (error) {
			throw imapFailure(op, error, call.changing);
		} finally {
			if (connected)
				await within(
					1_000,
					client.logout().catch(() => {}),
				);
			client.close();
		}
	});
}

/** Opens a plain connection to a server, by whatever way the host likes. */
export type OpenConnection = (server: {
	host: string;
	port: number;
}) => Promise<Socket>;

let openSmtp: OpenConnection | null = null;

/**
 * Has this process reach iCloud's outgoing server through a connection of the
 * host's own, such as a proxy's. Apple takes mail from a cloud provider's
 * addresses and then returns most of it as refused (550 HM108), so a host that
 * runs there needs another address to send from. The plugin starts TLS inside
 * the connection and checks Apple's certificate, so whoever carries it sees
 * neither the login nor the mail. `null` goes back to connecting directly.
 */
export function sendMailThrough(open: OpenConnection | null) {
	openSmtp = open;
}

/** The host's own connection to the SMTP server, or undefined to connect directly. */
async function carried(op: string, ms: number): Promise<Socket | undefined> {
	if (!openSmtp) return undefined;
	const open = openSmtp;
	const { host, port } = servers.smtp;
	// Within a promise, so that a function that throws outright has only failed to open.
	const opening = (async () => open({ host, port }))();
	const socket = await within(Math.min(CONNECT_MS, ms), opening).catch(
		() => undefined,
	);
	if (socket) return socket;
	// One that opens after all has nobody left to use it.
	opening.then(
		(late) => late.destroy(),
		() => {},
	);
	throw new ICloudMailError(
		`Could not reach iCloud Mail during ${op}.${NOT_SENT} Try again.`,
		'not_sent',
	);
}

export type Sent = { rejected: string[] };

/** Hands a finished message to iCloud for delivery. */
export async function sendRaw(
	key: string,
	op: string,
	envelope: { from: string; to: string[] },
	raw: Buffer,
	/** Time left of the call. */
	left = CALL_MS,
): Promise<Sent> {
	const { email, password } = readLogin(key);
	const { default: SMTPConnection } = await import(
		'nodemailer/lib/smtp-connection'
	);
	const spare = left - (CALL_MS - LAST_SEND_MS);
	const asked = Date.now();
	const socket = spare < 0 ? undefined : await carried(op, spare);
	const took = Date.now() - asked;
	if (took > spare) {
		socket?.destroy();
		throw new ICloudMailError(
			`iCloud Mail was too slow for ${op}.${NOT_SENT} Try again.`,
			'not_sent',
		);
	}
	left -= took;
	const connection = new SMTPConnection({
		...servers.smtp,
		...(socket
			? { connection: socket, tls: { servername: servers.smtp.host } }
			: {}),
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
	let timer: NodeJS.Timeout | undefined;
	let settled = false;
	try {
		const sent = await new Promise<Sent>((resolve, reject) => {
			// Two seconds are kept for the copy in Sent.
			timer = setTimeout(
				() => reject(Object.assign(new Error('late'), { code: 'ETIMEDOUT' })),
				left - 2_000,
			);
			// For good: an error after the first would otherwise have no listener.
			connection.on('error', reject);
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
		settled = true;
		return sent;
	} catch (error) {
		throw smtpFailure(op, error, handedOver);
	} finally {
		clearTimeout(timer);
		// Goodbye after an answer; otherwise the line is cut, so that nothing more goes out.
		if (settled) connection.quit();
		else connection.close();
	}
}
