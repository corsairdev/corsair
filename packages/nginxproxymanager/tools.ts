import { ApiError } from 'corsair/http';
import type { routes as Routes } from './endpoints/routes';
import { routes } from './endpoints/routes';
import type { Group, Loose } from './shapes';
import { given, KINDS, list, record, strings, why } from './shapes';
import type { Raw, Route } from './transport';
import { fault, NginxProxyManagerAPIError } from './transport';

export type Id = keyof typeof Routes;

export const wait = (ms: number) =>
	new Promise((resolve) => setTimeout(resolve, ms));

/** A name in one form. The dot that may end it changes nothing. */
export const bare = (name: string) => name.toLowerCase().replace(/\.$/, '');

/** How well a name of a host fits an address, in the order in which nginx chooses. */
export function fit(name: string, hostname: string): number {
	const [one, other] = [bare(name), bare(hostname)];
	if (one === other) return 3000;
	if (one.startsWith('*.') && other.endsWith(one.slice(1)))
		return 2000 + one.length;
	if (one.endsWith('.*') && other.startsWith(one.slice(0, -1)))
		return 1000 + one.length;
	return 0;
}
const best = (names: string[], hostname: string) =>
	Math.max(0, ...names.map((name) => fit(name, hostname)));

export const BROWSER =
	'Corsair itself comes through it, so this could cut the connection. Change it on the page of Nginx Proxy Manager';

/** Calls of one operation, and the checks that several of them need. */
export class Tools {
	/** Whether something was changed already. From then on, no error may look as if nothing was. */
	private changed = false;
	/** The values that a change replaces, for whoever has to put them back by hand. */
	before = '';
	constructor(
		readonly id: Id,
		/** The address through which Corsair comes. */
		readonly address: URL,
		private readonly send: (sent: Loose, route: Partial<Route>) => Promise<Raw>,
	) {}

	/** Sends the operation itself, or another request for it. The reply is checked by the output schema after `send`. */
	async call(sent: Loose, route: Partial<Route> = {}) {
		const reads = (route.riskLevel ?? routes[this.id].riskLevel) === 'read';
		try {
			const reply = await this.send(sent, route);
			if (!reads) this.changed = true;
			return reply;
		} catch (error) {
			// The server saves a change before it fails with 500, and nobody knows what a lost one did.
			if (!reads && !(error instanceof ApiError && Number(error.status) < 500))
				this.changed = true;
			throw error;
		}
	}

	/** What comes out of the operation when it fails: a status only while nothing was changed. */
	// Anything can be thrown, so no narrower type would be true.
	told(error: unknown) {
		if (!this.changed) return error;
		const words =
			error instanceof ApiError
				? `this was accepted, but the new values could not be read: ${this.why(error)}. Check the outcome before retrying.`
				: error instanceof NginxProxyManagerAPIError
					? error.body.message
					: undefined;
		return words === undefined
			? error
			: new NginxProxyManagerAPIError(
					this.id,
					`${words}${this.before && ` Before: ${this.before}.`}`,
				);
	}

	/** The words of an error, to go on with. */
	// It comes out of a catch, where anything can have been thrown.
	why(error: unknown) {
		return String(record(record(error).body).message).replace(
			/\.( (Nothing was changed|Check the outcome before retrying)\.)*$/,
			'',
		);
	}

	/** Refuses, or says what is wrong when a change went out already. */
	stop(reason: string): never {
		if (this.changed) this.unsure(reason);
		const { method, riskLevel } = routes[this.id];
		throw fault(
			this.id,
			method,
			400,
			`${reason}.${riskLevel === 'read' ? '' : ' Nothing was changed.'}`,
		);
	}

	/** Whoever approves a change sees only what was sent, and there an id is a bare number. So a name goes along, and has to fit. It can be that of a person, so the error repeats none. */
	named(what: 'name' | 'port' | 'email', given: Raw, ...has: Raw[]) {
		if (!has.some((one) => bare(String(one)) === bare(String(given))))
			this.stop(
				`the record with this id has another ${what} than the one given. ${groupOf(this.id)}.get shows it`,
			);
	}

	/** For a change that was made and taken back. */
	undone(reason: string, how: string): never {
		this.before = '';
		throw new NginxProxyManagerAPIError(this.id, `${reason}. ${how}.`);
	}

	/** The change went out, and nobody knows how it ended, or it does not do what it should. */
	unsure(reason: string): never {
		throw new NginxProxyManagerAPIError(
			this.id,
			`this was accepted, but ${reason}. Check the outcome before retrying.`,
		);
	}

	/** Reads something that a change depends on, or that the reply needs. */
	async read(path: string, query: Loose = {}) {
		const sent = given(query);
		const start = Date.now();
		for (let left = 3; ; left--) {
			try {
				return await this.call(sent, {
					method: 'GET',
					path: `/api${path}`,
					body: undefined,
					files: undefined,
					query: Object.keys(sent),
					reply: 'json',
					riskLevel: 'read',
				});
			} catch (error) {
				// While nginx takes a change, it can cut the connection through which Corsair comes.
				if (
					!left ||
					!(error instanceof ApiError) ||
					error.status !== 504 ||
					Date.now() - start > 3000
				)
					throw error;
				await wait(300);
			}
		}
	}

	/** Reads a list. */
	async rows(path: string, query: Loose = {}) {
		const found = await this.read(path, query);
		if (
			!Array.isArray(found) ||
			found.some((one) => !one || typeof one !== 'object')
		)
			this.stop('the list could not be read');
		return list(found);
	}

	/** Reads one record. */
	async one(path: string, query: Loose = {}) {
		const found = record(await this.read(path, query));
		if (found.id === undefined) this.stop('the record could not be read');
		return found;
	}

	/** Reads something that may not be there. */
	async find(path: string, query: Loose = {}) {
		try {
			return await this.one(path, query);
		} catch (error) {
			if (error instanceof ApiError && error.status === 404) return undefined;
			throw error;
		}
	}

	/**
	 * Sends a change. After saving it, the server tests the whole configuration of nginx, and answers 500 when
	 * that fails because of something else. So stuck says that the change can be saved and still not work.
	 */
	async change(
		method: Route['method'],
		path: string,
		body?: Loose,
		route: Partial<Route> = {},
	): Promise<{ reply: Raw; stuck: boolean }> {
		try {
			const reply = await this.call(body ? { body } : {}, {
				method,
				path: `/api${path}`,
				body: body && 'json',
				whole: true,
				files: undefined,
				query: [],
				empty: true,
				...route,
			});
			return { reply, stuck: false };
		} catch (error) {
			if (error instanceof ApiError && error.status === 500)
				return { reply: undefined, stuck: true };
			throw error;
		}
	}

	/** Looks first, sends a change only when it is needed, and looks again. */
	async settle<T extends Loose>(
		look: () => Promise<T>,
		isSo: (now: T) => boolean,
		send: (now: T) => Promise<{ stuck: boolean }>,
	): Promise<T & { changed: boolean }> {
		const now = await look();
		if (isSo(now)) return { ...now, changed: false };
		const { stuck } = await send(now);
		const after = await look();
		if (stuck)
			this.unsure(
				isSo(after)
					? `${await this.stuck()}, so the hosts can still go by the old values until that is repaired`
					: 'the server had a fault',
			);
		return isSo(after)
			? { ...after, changed: true }
			: this.unsure('it shows other values than those sent');
	}

	/** Looks again until the server is back. It starts anew after some faults, which takes a few seconds. */
	async back<T>(look: () => Promise<T>, first = 0) {
		await wait(first);
		for (let left = 15; left; left--) {
			try {
				return await look();
			} catch (error) {
				if (!(error instanceof ApiError) || Number(error.status) < 500)
					throw error;
				await wait(1000);
			}
		}
		return this.unsure('the server does not answer any more');
	}

	/** Why nginx takes no change. Only an admin can read the log that says it. */
	async stuck() {
		const START =
			'nginx takes no change at the moment, because something else in its configuration is broken';
		const lines = await this.read('/logs/tail', {
			type: 'system',
			lines: 40,
		}).then(
			(found) => strings(record(found).lines),
			() => [],
		);
		const last = lines.filter((one) => one.includes('[emerg]')).at(-1);
		if (!last)
			return `${START}. An admin sees it in logs.read with source system`;
		const [, kind, id] =
			/\/data\/nginx\/(proxy_host|redirection_host|dead_host|stream)\/(\d+)\.conf/.exec(
				last,
			) ?? [];
		const what = {
			proxy_host: 'proxy host',
			redirection_host: 'redirection',
			dead_host: '404 host',
			stream: 'stream',
		}[kind ?? ''];
		return `${START}: ${why(last)}${what ? `, in ${what} ${id}` : ''}`;
	}

	/** A proxy host of the server that shows the page of Nginx Proxy Manager can be the way in. */
	async mine(hosts?: Loose[]) {
		const all = hosts ?? (await this.seen());
		const { hostname } = this.address;
		const [first] = (all ?? [])
			.filter((one) => one.enabled)
			.map((one) => ({ one, rank: best(strings(one.domain_names), hostname) }))
			.filter(({ rank }) => rank > 0)
			.sort((a, b) => b.rank - a.rank);
		return { host: first?.one, rank: first?.rank ?? 0, all };
	}

	/** The proxy hosts that this user may see, or undefined when the user may see none at all. */
	async seen() {
		try {
			return await this.rows(KINDS.proxyHosts.path);
		} catch (error) {
			if (error instanceof ApiError && error.status === 403) return undefined;
			throw error;
		}
	}

	/** Refuses names that would lead Corsair somewhere else. */
	keepWay(names: string[], rank: number) {
		const mine = best(names, this.address.hostname);
		if (mine && mine >= rank)
			this.stop(
				`one of these names is the address that Corsair uses. ${BROWSER}`,
			);
	}
}

/** The explicit port of the address, which can be that of a stream. */
export const ownPort = ({ port }: URL) => (port ? Number(port) : undefined);

export const groupOf = (id: Id) => id.split('.')[0] as Group;
