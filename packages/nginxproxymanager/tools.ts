import { ApiError } from 'corsair/http';
import type { routes as Routes } from './endpoints/routes';
import { routes } from './endpoints/routes';
import type { Group, Loose } from './shapes';
import { given, KINDS, list, record, strings, why } from './shapes';
import type { Raw, Route } from './transport';
import { fault } from './transport';

export type Id = keyof typeof Routes;

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

/** How well a name of a host fits an address, in the order in which nginx chooses. */
export function fit(name: string, hostname: string): number {
	const [one, other] = [name.toLowerCase(), hostname.toLowerCase()];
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
	constructor(
		readonly id: Id,
		/** The address through which Corsair comes. */
		readonly address: URL,
		/** Sends the operation itself, or another request for it. The reply is checked by the output schema after `send`. */
		readonly call: (sent: Loose, route?: Partial<Route>) => Promise<Raw>,
	) {}

	stop(reason: string): never {
		const { method, riskLevel } = routes[this.id];
		throw fault(
			this.id,
			method,
			400,
			`${reason}.${riskLevel === 'read' ? '' : ' Nothing was changed.'}`,
		);
	}

	/** For a change that was made and taken back. */
	undone(reason: string, how: string): never {
		throw fault(this.id, routes[this.id].method, 400, `${reason}. ${how}.`);
	}

	/** The kind of an error that came after the change can stay, but nobody may send the change again because of it. */
	unsure(reason: string, status = 409): never {
		throw fault(
			this.id,
			routes[this.id].method,
			status,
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
		if (!Array.isArray(found)) this.stop('the list could not be read');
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
		const after = await this.again(look);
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

	async again<T>(look: () => Promise<T>) {
		try {
			return await look();
		} catch (error) {
			const { status } = error instanceof ApiError ? error : {};
			return this.unsure(
				'the new values could not be read',
				[401, 403, 404, 429].includes(Number(status)) ? status : 409,
			);
		}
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
