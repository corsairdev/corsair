import { createHmac, randomBytes } from 'node:crypto';
import { ApiError } from 'corsair/http';

export type JobDivaConnection = {
	clientId: number;
	userName: string;
};

type Session = { authorization: string; expiresAt: number };
type Entry = { session?: Session; pending?: Promise<Session> };
const sessions = new Map<string, Entry>();
// Cache entries and this key only exist in this process. The keyed digest
// lets credential changes miss the cache without retaining the password.
const cacheKey = randomBytes(32);
const LOGIN = 'https://api.jobdiva.com/apiv2/v2/login';

export function sessionKey(
	tenantId: string | undefined,
	connection: JobDivaConnection,
	password: string,
) {
	return createHmac('sha256', cacheKey)
		.update(
			JSON.stringify([
				tenantId,
				connection.clientId,
				connection.userName,
				password,
			]),
		)
		.digest('hex');
}

function tokenExpiry(authorization: string) {
	try {
		const encoded = authorization.split('.')[1];
		const claims = encoded
			? JSON.parse(Buffer.from(encoded, 'base64url').toString())
			: undefined;
		if (typeof claims?.exp === 'number' && Number.isFinite(claims.exp))
			return claims.exp * 1000;
	} catch {
		// A provider may send an opaque credential rather than a readable JWT.
	}
	return Date.now() + 5 * 60_000;
}

async function signIn(
	connection: JobDivaConnection,
	password: string,
): Promise<Session> {
	let response: Response;
	try {
		response = await fetch(LOGIN, {
			method: 'POST',
			headers: {
				Accept: 'application/json',
				'Content-Type': 'application/json',
			},
			body: JSON.stringify({ ...connection, password }),
			redirect: 'error',
			signal: AbortSignal.timeout(20_000),
		});
	} catch {
		throw new Error('Could not reach the JobDiva login endpoint.');
	}
	if (!response.ok) {
		throw new ApiError(
			{ method: 'POST', url: '/apiv2/v2/login' },
			{
				url: LOGIN,
				status: response.status,
				ok: false,
				statusText: '',
				body: undefined,
			},
			`JobDiva login failed (HTTP ${response.status}).`,
		);
	}
	const payload: unknown = await response.json().catch(() => undefined);
	const token =
		payload && typeof payload === 'object' && 'token' in payload
			? payload.token
			: undefined;
	if (
		typeof token !== 'string' ||
		token.trim().length === 0 ||
		/[\r\n]/.test(token)
	) {
		throw new Error('JobDiva login did not return a usable token.');
	}
	const expiresAt = tokenExpiry(token);
	if (expiresAt <= Date.now())
		throw new Error('JobDiva returned an expired token.');
	return { authorization: token, expiresAt };
}

export async function getJobDivaSession(
	id: string,
	connection: JobDivaConnection,
	password: string,
) {
	let entry = sessions.get(id);
	if (!entry) {
		entry = {};
		sessions.set(id, entry);
		if (sessions.size > 128) {
			const oldest = sessions.keys().next().value;
			if (oldest !== undefined) sessions.delete(oldest);
		}
	}
	if (entry.session && entry.session.expiresAt - Date.now() > 30_000)
		return entry.session;
	if (entry.pending) return entry.pending;
	const pending = signIn(connection, password);
	entry.pending = pending;
	try {
		const session = await pending;
		entry.session = session;
		return session;
	} finally {
		entry.pending = undefined;
	}
}

export function invalidateJobDivaSession(id: string, session: Session) {
	if (sessions.get(id)?.session === session) sessions.delete(id);
}
