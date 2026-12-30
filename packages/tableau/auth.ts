import { createHash } from 'node:crypto';
import { setTimeout as delay } from 'node:timers/promises';
import { AuthMissingError } from 'corsair/core';
import type { CorsairDatabase } from 'corsair/db';
import { sql } from 'corsair/db';
import { z } from 'zod';
import { tryGetStoredKey } from './client';

export const tableauAccountFields = [
	'instance_url',
	'token_name',
	'site_content_url',
	'api_version',
] as const;

type StoredField = (typeof tableauAccountFields)[number];
export type TableauStoredKeys = Partial<
	Record<`get_${StoredField}`, () => Promise<string | null | undefined>>
>;

export type TableauAuthOptions = {
	/** HTTPS origin of the Cloud pod or Tableau Server. */
	instanceUrl?: string;
	/** Name of the personal access token. Pass its secret as `key`. */
	tokenName?: string;
	/** The site's content URL. Pass the empty string for the Server Default site. */
	siteContentUrl?: string;
	/** Classic REST API version supported by the instance. Defaults to 3.30. */
	apiVersion?: string;
};

export type TableauConnection = {
	base: string;
	version: string;
	tokenName: string;
	siteContentUrl: string;
};

const defaultVersion = '3.30';

function origin(value: string): string {
	const parsed = URL.parse(value);
	if (
		!parsed ||
		parsed.protocol !== 'https:' ||
		parsed.username ||
		parsed.password ||
		parsed.search ||
		parsed.hash ||
		parsed.pathname !== '/'
	) {
		throw new Error('Tableau instance URL must be an HTTPS origin');
	}
	return parsed.origin;
}

async function stored(keys: TableauStoredKeys | undefined, name: StoredField) {
	const getter = keys?.[`get_${name}`];
	return getter ? tryGetStoredKey(getter) : undefined;
}

export async function resolveTableauConnection(ctx: {
	options: TableauAuthOptions;
	keys?: TableauStoredKeys;
	tenantId?: string;
}): Promise<TableauConnection> {
	const { keys } = ctx;
	const options = tableauTenantOptions(ctx);
	const instance = options.instanceUrl ?? (await stored(keys, 'instance_url'));
	const tokenName = options.tokenName ?? (await stored(keys, 'token_name'));
	const siteContentUrl =
		options.siteContentUrl ?? (await stored(keys, 'site_content_url')) ?? '';
	const version =
		options.apiVersion ?? (await stored(keys, 'api_version')) ?? defaultVersion;
	if (!instance?.trim() || !tokenName?.trim()) {
		throw new AuthMissingError(
			'tableau',
			'api_key',
			'Set your Tableau instance URL and personal access token name',
		);
	}
	if (!/^\d{1,2}\.\d{1,3}$/.test(version)) {
		throw new Error('Tableau API version must have major.minor form');
	}
	return {
		base: origin(instance.trim()),
		tokenName: tokenName.trim(),
		siteContentUrl,
		version,
	};
}

export async function checkTableauStoredPairing(
	options: TableauAuthOptions,
	keys?: TableauStoredKeys,
): Promise<void> {
	if (
		options.instanceUrl === undefined &&
		options.tokenName === undefined &&
		options.siteContentUrl === undefined
	)
		return;
	const actual = await resolveTableauConnection({ options, keys });
	const recorded = await resolveTableauConnection({ options: {}, keys });
	if (
		actual.base !== recorded.base ||
		actual.tokenName !== recorded.tokenName ||
		actual.siteContentUrl !== recorded.siteContentUrl
	) {
		throw new AuthMissingError(
			'tableau',
			'api_key',
			'The stored Tableau token belongs to a different instance, token name, or site',
		);
	}
}

export function tableauTenantOptions(ctx: {
	options: TableauAuthOptions;
	tenantId?: string;
}) {
	return ctx.tenantId === undefined || ctx.tenantId === 'default'
		? ctx.options
		: {};
}

const operationsByPat = new Map<string, Promise<void>>();

export async function withTableauPat<T>(
	connection: TableauConnection,
	key: string,
	database: CorsairDatabase | undefined,
	operation: () => Promise<T>,
): Promise<T> {
	const digest = createHash('sha256')
		.update(JSON.stringify([connection.base, connection.tokenName, key]))
		.digest();
	const id = digest.toString('hex');
	const previous = operationsByPat.get(id) ?? Promise.resolve();
	const pending = previous.then(() => {
		if (!database || database.isPg === false) return operation();
		return withPostgresPatLock(
			database,
			digest.readBigInt64BE().toString(),
			operation,
		);
	});
	const settled = pending.then(
		() => {},
		() => {},
	);
	operationsByPat.set(id, settled);
	try {
		return await pending;
	} finally {
		if (operationsByPat.get(id) === settled) operationsByPat.delete(id);
	}
}

async function withPostgresPatLock<T>(
	database: CorsairDatabase,
	patId: string,
	operation: () => Promise<T>,
): Promise<T> {
	const deadline = Date.now() + 30_000;
	while (Date.now() < deadline) {
		const call: { outcome?: PromiseSettledResult<T> } = {};
		try {
			await database.db.transaction().execute(async (trx) => {
				const lock = await sql<{
					acquired: boolean;
				}>`select pg_try_advisory_xact_lock(${patId}::bigint) as acquired`.execute(
					trx,
				);
				if (!lock.rows[0]?.acquired) return;
				try {
					call.outcome = { status: 'fulfilled', value: await operation() };
				} catch (reason) {
					call.outcome = { status: 'rejected', reason };
				}
			});
		} catch (error) {
			// PostgreSQL only protects the lock. A COMMIT failure cannot reverse the Tableau result.
			if (!call.outcome) throw error;
		}
		if (call.outcome?.status === 'fulfilled') return call.outcome.value;
		if (call.outcome?.status === 'rejected') throw call.outcome.reason;
		await delay(100);
	}
	throw new Error('Timed out waiting for the Tableau PAT session');
}

const SignInSchema = z.object({
	credentials: z.object({
		token: z.string().min(1),
		site: z.object({ id: z.string().min(1) }),
	}),
});

type TableauSession = { token: string; siteId: string };
type Entry = { pending: Promise<TableauSession>; expires: number };
const sessions = new Map<string, Entry>();
const maximumSessions = 256;
const reuseMs = 60 * 60 * 1000;

/** One sign-in per credential and site, even when several requests arrive together. */
export function tableauSession(
	connection: TableauConnection,
	key: string,
	exchange: () => Promise<unknown>,
	invalidToken?: string,
): Promise<TableauSession> {
	const fingerprint = createHash('sha256')
		.update(
			JSON.stringify([
				connection.base,
				connection.siteContentUrl,
				connection.tokenName,
				key,
			]),
		)
		.digest('hex');
	const cached = sessions.get(fingerprint);
	if (cached && cached.expires > Date.now()) {
		if (invalidToken === undefined) return cached.pending;
		return cached.pending.then((session) => {
			if (session.token !== invalidToken) return session;
			if (sessions.get(fingerprint) === cached) sessions.delete(fingerprint);
			return tableauSession(connection, key, exchange);
		});
	}
	const entry: Entry = {
		expires: Date.now() + reuseMs,
		pending: exchange().then((answer) => {
			const parsed = SignInSchema.safeParse(answer);
			if (!parsed.success) {
				const fields = parsed.error.issues
					.map((issue) => issue.path.join('.'))
					.join(', ');
				throw new Error(
					`Tableau sign-in response is missing valid fields: ${fields}`,
				);
			}
			return {
				token: parsed.data.credentials.token,
				siteId: parsed.data.credentials.site.id,
			};
		}),
	};
	for (const [id, value] of sessions) {
		if (value.expires <= Date.now()) sessions.delete(id);
	}
	if (sessions.size >= maximumSessions) {
		const oldest = sessions.keys().next().value;
		if (oldest !== undefined) sessions.delete(oldest);
	}
	sessions.set(fingerprint, entry);
	void entry.pending.catch(() => {
		if (sessions.get(fingerprint) === entry) sessions.delete(fingerprint);
	});
	return entry.pending;
}
