import { ApiError } from 'corsair/http';
import type { routes as Routes } from './endpoints/routes';
import { routes } from './endpoints/routes';
import type { Kind, Loose } from './shapes';
import {
	backupOf,
	given,
	list,
	record,
	said,
	task,
	tidy,
	waits,
	whole,
	yes,
} from './shapes';
import type { Raw, Route } from './transport';
import { fault, ProxmoxAPIError } from './transport';

export type Id = keyof typeof Routes;

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));
export const NOTHING = ' Nothing was changed.';
/** How long a change waits for its task. One that takes longer goes on by itself. */
const PATIENCE = 15_000;

export type Guest = {
	vmid: number;
	kind: Kind;
	node: string;
	name: string;
	path: string;
	ha: boolean;
};
export type Task = { done: boolean; task_id: string; warnings?: string };
type Change = { method: Route['method']; path: string; body: Loose };
/** What the server says when somebody else changed something in the meantime. It does nothing then. */
export const OLD = /detected modified configuration/i;

/** A name in a path that the server gave. */
export const place = (name: Raw) => {
	const text = String(name ?? '');
	if (!text || /^\.{1,2}$/.test(text))
		throw new Error('Invalid name in a path');
	return encodeURIComponent(text);
};

/** The name of a guest. The list of the server shows one without a name as "VM 101" or "CT101". */
export const called = ({ name, hostname }: Loose, kind: Kind, vmid: number) =>
	String(name ?? hostname ?? (kind === 'vm' ? `VM ${vmid}` : `CT${vmid}`));

/** The entries of a list. One that is no record means that the list cannot be trusted. */
export const entries = (found: Raw) =>
	Array.isArray(found) &&
	found.every((one) => one && typeof one === 'object' && !Array.isArray(one))
		? list(found)
		: undefined;

/** Calls of one operation, and the checks that several of them need. */
export class Tools {
	private readonly start = Date.now();
	/** Whether something was changed, or may have been. From then on, no error may look as if nothing was. */
	private changed = false;
	/** Whether the guest was seen to be the one that is meant. */
	private sure = false;
	constructor(
		readonly id: Id,
		private readonly args: Loose,
		/** Sends one request of this operation. Its reply is checked by the output schema later. */
		readonly call: (sent: Loose, route: Partial<Route>) => Promise<Raw>,
	) {}

	/** What comes out of the operation when it fails: a status only while nothing was changed. */
	told(error: unknown) {
		if (!this.changed || !(error instanceof ApiError)) return error;
		const words = String(record(error.body).message ?? 'the server refused it')
			.replace(NOTHING, '')
			.replace(/\.$/, '');
		return new ProxmoxAPIError(
			this.id,
			`a part of it was done, but then: ${words}. Check the outcome before retrying.`,
		);
	}

	/** Refuses, or says what is wrong when a change went out already. */
	stop(reason: string, status = 400): never {
		if (this.changed) this.unsure(reason);
		const { method, riskLevel } = routes[this.id];
		throw fault(
			this.id,
			method,
			status,
			`${reason}.${riskLevel === 'read' ? '' : NOTHING}`,
		);
	}

	/** The server said no, and everything is as it was. A task that was taken on still leaves no status. */
	kept(reason: string): never {
		if (!this.changed) this.stop(reason);
		throw new ProxmoxAPIError(
			this.id,
			`the server said no: ${reason}. Nothing of this change is left.`,
		);
	}

	/** The change went out, and it is not clear how it ended. */
	unsure(reason: string): never {
		throw new ProxmoxAPIError(
			this.id,
			`the change was sent, but ${reason}. Check the outcome before retrying.`,
		);
	}

	/** How long a look may take while a change waits for something. */
	get rest() {
		return Math.max(1000, PATIENCE - (Date.now() - this.start));
	}

	/** Reads something, with what stands beside the data. */
	async page(path: string, query: Loose = {}, timeout?: number) {
		const sent = given(query);
		return record(
			await this.call(sent, {
				method: 'GET',
				path: `/api2/json${path}`,
				body: undefined,
				query: Object.keys(sent),
				riskLevel: 'read',
				timeout,
			}),
		);
	}

	async read(path: string, query: Loose = {}, timeout?: number) {
		return (await this.page(path, query, timeout)).data;
	}

	/** Reads a list. */
	async rows(path: string, query: Loose = {}, timeout?: number) {
		return (
			entries(await this.read(path, query, timeout)) ??
			this.stop('the list could not be read')
		);
	}

	/** Reads one record. */
	async one(path: string, query: Loose = {}, timeout?: number) {
		const found = await this.read(path, query, timeout);
		if (!found || typeof found !== 'object' || Array.isArray(found))
			this.stop('the record could not be read');
		return record(found);
	}

	/** Reads something that this token may not be allowed to see. */
	async maybe<T>(look: () => Promise<T>) {
		try {
			return await look();
		} catch (error) {
			if (
				error instanceof ApiError &&
				[400, 403, 404].includes(Number(error.status))
			)
				return undefined;
			throw error;
		}
	}

	/** Reads something again after a change. */
	async again<T>(
		look: () => Promise<T>,
		what = 'the new state could not be read',
	) {
		try {
			return await look();
		} catch {
			return this.unsure(what);
		}
	}

	/** All virtual machines and containers that this token may see. */
	guests() {
		return this.rows('/cluster/resources', { type: 'vm' });
	}

	/** Finds a guest by its id alone. The server wants to know where it is and what it is. */
	async guest(vmid: Raw, only?: Kind): Promise<Guest> {
		const one = (await this.guests()).find(
			(row) => Number(row.vmid) === Number(vmid),
		);
		if (!one)
			return this.stop(
				`there is no virtual machine or container ${vmid} that this token may see. guests.list shows them`,
				404,
			);
		const kind = one.type === 'lxc' ? 'container' : 'vm';
		if (only && kind !== only)
			this.stop(
				only === 'vm'
					? `${vmid} is a container, and this is for virtual machines only`
					: `${vmid} is a virtual machine, and this is for containers only`,
			);
		const guest = {
			vmid: Number(vmid),
			kind,
			node: String(one.node),
			name: String(one.name ?? ''),
			path: `/nodes/${place(one.node)}/${kind === 'vm' ? 'qemu' : 'lxc'}/${vmid}`,
			ha: Boolean(one.hastate),
		} as const;
		const { vmid: asked, guest_name } = this.args;
		if (this.sure || guest_name === undefined || Number(asked) !== guest.vmid)
			return guest;
		await this.same(guest);
		this.sure = true;
		return guest;
	}

	/** Whoever approves a change sees only what was sent, so the name stands beside the number. The list can be 10 seconds old. */
	async same(guest: Guest) {
		if (
			called(await this.config(guest), guest.kind, guest.vmid) !==
			this.args.guest_name
		)
			this.stop(
				`${guest.vmid} has another name than guest_name. guests.list shows it`,
			);
	}

	/** Whether a guest runs. A virtual machine can also be paused. */
	async state(guest: Guest, timeout?: number) {
		const now = await this.one(`${guest.path}/status/current`, {}, timeout);
		const { status, qmpstatus, ha } = now;
		const paused =
			status === 'running' &&
			typeof qmpstatus === 'string' &&
			/^(?:paused|suspended|prelaunch)$/.test(qmpstatus);
		return {
			status: paused
				? 'paused'
				: status === 'stopped' && now.lock === 'suspended'
					? 'hibernated'
					: String(status),
			template: Number(now.template) === 1,
			managed: guest.ha || Number(record(ha).managed) === 1,
		};
	}

	config(guest: Guest) {
		return this.one(`${guest.path}/config`);
	}

	/** What waits for the next start of a guest, as the server sends it. */
	async pending(guest: Guest) {
		return waits(await this.rows(`${guest.path}/pending`));
	}

	/**
	 * Sends a change. The server checks a request before it starts a task, and says no with a message.
	 * So a refusal means that nothing was done, unless the change is made within the request itself.
	 */
	private async send(
		method: Route['method'],
		path: string,
		body: Loose,
		direct: boolean,
	) {
		const sent = given(body);
		const query = method === 'DELETE' ? Object.keys(sent) : [];
		try {
			const reply = await this.call(sent, {
				method,
				path: `/api2/json${path}`,
				body: method === 'DELETE' ? undefined : 'json',
				query,
				riskLevel: direct ? 'write' : 'destructive',
				empty: false,
			});
			this.changed = true;
			return record(reply).data;
		} catch (error) {
			// Only a refusal is sure to have changed nothing.
			if (!(error instanceof ApiError)) this.changed = true;
			throw error;
		}
	}

	/** Starts a program in a virtual machine, and gives its number. */
	async command(path: string, body: Loose) {
		let answer: Raw;
		try {
			answer = await this.send('POST', path, body, false);
		} catch (error) {
			if (error instanceof ProxmoxAPIError)
				this.unsure(
					/time(?:d )?-?out|closed connection/i.test(error.message)
						? 'the agent in the virtual machine did not answer in time. THE PROGRAM MAY STILL RUN, now or later'
						: 'the server gave no clear answer. That also happens when there is no such program in the virtual machine',
				);
			throw error;
		}
		const pid = whole(record(answer).pid);
		return pid ?? this.unsure('the server gave no number for the program');
	}

	/** Starts a task, and waits for it for a while. failed looks after what a failed one left behind. */
	async run(
		method: Route['method'],
		path: string,
		body: Loose = {},
		failed?: (reason: string) => Promise<void>,
	): Promise<Task> {
		const id = await this.send(method, path, body, false);
		if (typeof id !== 'string' || !id.startsWith('UPID:'))
			return this.unsure('the server named no task');
		return this.follow(id, failed);
	}

	/** Makes a change that the server makes within the request. */
	async direct(
		method: Route['method'],
		path: string,
		body: Loose,
		failed: (reason: string) => Promise<never>,
	) {
		try {
			await this.send(method, path, body, true);
		} catch (error) {
			if (!(error instanceof ApiError) || Number(error.status) !== 400)
				throw error;
			await failed(
				said(String(record(error.body).message).replace(NOTHING, '')) ??
					'the server refused it',
			);
		}
	}

	private async follow(
		id: string,
		failed?: (reason: string) => Promise<void>,
	): Promise<Task> {
		for (let pause = 300; ; pause = Math.min(pause * 1.5, 1500)) {
			let now: Loose | undefined;
			try {
				now = await this.taskOf(id, this.rest);
			} catch {
				// The task goes on, whether it can be watched or not.
			}
			if (now?.state === 'failed')
				await failed?.(String(now.reason ?? 'no reason given'));
			if (now?.state === 'failed')
				throw new ProxmoxAPIError(
					this.id,
					`the task failed: ${now.reason ?? 'no reason given'}. tasks.readLog shows more for task ${id}.`,
				);
			if (now?.state === 'unknown')
				return this.unsure(
					`the server does not say how task ${id} ended. tasks.readLog shows more`,
				);
			if (now && now.state !== 'running')
				return {
					done: true,
					task_id: id,
					warnings:
						now.state === 'ok'
							? undefined
							: 'The task ended with warnings. tasks.readLog shows them',
				};
			if (Date.now() - this.start + pause > PATIENCE)
				return { done: false, task_id: id };
			await wait(pause);
		}
	}

	/** The newest task of a kind for a guest. */
	async last(guest: Guest, typefilter: string) {
		return (
			await this.rows(
				`/nodes/${place(guest.node)}/tasks`,
				{ vmid: guest.vmid, source: 'all', typefilter, limit: 1 },
				this.rest,
			)
		)[0];
	}

	/** A change whose task the server does not name. */
	async hidden(guest: Guest, path: string, kind: string): Promise<Task> {
		const before = (await this.last(guest, kind))?.upid;
		await this.direct('POST', path, {}, (reason) =>
			Promise.resolve(this.stop(reason)),
		);
		for (;;) {
			const id = (await this.again(() => this.last(guest, kind)))?.upid;
			if (id !== before) return this.follow(String(id));
			if (Date.now() - this.start > PATIENCE)
				return this.unsure('its task cannot be found');
			await wait(500);
		}
	}

	/**
	 * How a guest is after it was made. The server starts it in a task of its own, which it does not name.
	 * A start that failed does not count as a failure there.
	 */
	async born(
		guest: Guest,
		made: string,
		start: Raw,
	): Promise<{ status: Raw; note?: string }> {
		const since = Number.parseInt(made.split(':')[4] ?? '', 16);
		let begun: Loose | undefined;
		for (
			const from = Date.now();
			start && !begun?.endtime && Date.now() - this.start < PATIENCE;
			await wait(700)
		) {
			const last = await this.maybe(() =>
				this.last(guest, guest.kind === 'vm' ? 'qmstart' : 'vzstart'),
			).catch(() => undefined);
			if (Number(last?.starttime) >= since) begun = last;
			if (!begun && Date.now() - from > 3000) break;
		}
		const status = (
			await this.maybe(() => this.state(guest, this.rest)).catch(
				() => undefined,
			)
		)?.status;
		if (!start) return { status };
		const { state, reason } = begun?.endtime
			? task(begun)
			: { state: undefined, reason: undefined };
		if (state === 'failed')
			return {
				status,
				note: `It was made, but it did not start${reason ? `: ${reason}` : ''}. tasks.list with this vmid shows more`,
			};
		if (state && status === 'running') return { status };
		if (state === 'unknown')
			return {
				status,
				note: 'It was made, but the server does not say how its start ended. tasks.list with this vmid shows more',
			};
		if (state && status === undefined)
			return { status, note: 'It started. guests.get shows whether it runs' };
		if (state)
			return {
				status,
				note: 'It started, and does not run any more. tasks.list with this vmid shows more',
			};
		if (!begun && status === 'stopped')
			return {
				status,
				note: 'It was made, but it did not start. tasks.list with this vmid shows more',
			};
		return { status, note: 'It is starting. guests.get shows when it runs' };
	}

	/** Looks for a while until something is as expected, and gives what it saw last. */
	async until<T>(look: () => Promise<T>, wanted: T): Promise<T> {
		for (;;) {
			const now = await look();
			if (now === wanted || Date.now() - this.start > PATIENCE) return now;
			await wait(700);
		}
	}

	async taskOf(id: string, timeout?: number) {
		const node = id.split(':')[1];
		return task(
			await this.one(
				`/nodes/${place(node)}/tasks/${place(id)}/status`,
				{},
				timeout,
			),
		);
	}

	/** Looks first, and makes a change only when it is needed. */
	async settle<T>(
		look: () => Promise<T>,
		isSo: (now: T) => boolean,
		send: (now: T) => Change,
	): Promise<{ now: T; changed: boolean }> {
		const before = await look();
		return isSo(before)
			? { now: before, changed: false }
			: {
					now: await this.make(look, before, isSo, send(before)),
					changed: true,
				};
	}

	/**
	 * Makes a change that the server makes within the request. It can say no after some of it was done, so
	 * a refusal only counts when all is as before.
	 */
	async make<T>(
		look: () => Promise<T>,
		before: T,
		isSo: (now: T) => boolean,
		{ method, path, body }: Change,
	): Promise<T> {
		await this.direct(method, path, body, async (reason) => {
			const after = await this.again(look);
			return OLD.test(reason) ||
				JSON.stringify(after) === JSON.stringify(before)
				? this.kept(reason)
				: this.unsure(
						`a part of it was done before the server said no: ${reason}`,
					);
		});
		const after = await this.again(look);
		return isSo(after)
			? after
			: this.unsure('the server shows other values than those sent');
	}

	/** A guest that waits for the next start takes any name, and then does not start. */
	async bridge(name: Raw, node: string) {
		if (name === undefined) return;
		const all = await this.maybe(() =>
			this.rows(`/nodes/${place(node)}/network`, { type: 'any_bridge' }),
		);
		if (all && !all.some(({ iface, vnet }) => (iface ?? vnet) === name))
			this.stop(
				'there is no bridge of this name on this node that this token may use. nodes.listNetworks shows them',
			);
	}

	/** The storages that take backups, for each node that has them. */
	async backupPlaces() {
		return (await this.rows('/cluster/resources', { type: 'storage' })).filter(
			(one) => String(one.content).split(',').includes('backup'),
		);
	}

	/** The backups in these storages, and the storages that could not be read. */
	async backups(places: Loose[], vmid?: Raw, timeout?: number) {
		const seen = new Set<string>();
		const unread: Loose[] = [];
		const found: { one: Loose; storage: Raw; node: Raw }[] = [];
		let problem: unknown;
		for (const { storage, node, shared, status } of places) {
			const once = yes(shared) ? String(storage) : `${node}/${storage}`;
			if (seen.has(once)) continue;
			try {
				if (status !== 'available')
					throw new Error('The storage is not available');
				const rows = await this.rows(
					`/nodes/${place(node)}/storage/${place(storage)}/content`,
					{ content: 'backup', vmid },
					timeout && this.rest,
				);
				found.push(...rows.map((one) => ({ one, storage, node })));
				seen.add(once);
			} catch (error) {
				problem = error;
				unread.push({ storage, node });
			}
		}
		return {
			found,
			unread: unread.filter(({ storage }) => !seen.has(String(storage))),
			problem,
		};
	}

	/**
	 * The next free id for a guest, or the one given when nobody has it. The server knows backups only by the kind and
	 * the id of their guest. So those of an earlier guest would count as the new one's, and be deleted in their turn.
	 */
	async free(
		vmid: Raw,
		kind: Kind,
		own?: number,
	): Promise<{ vmid: number; unread_storages?: Loose[] }> {
		const taken = 'Choose another vmid, or leave it out';
		if (
			vmid !== undefined &&
			(await this.guests()).some((one) => Number(one.vmid) === Number(vmid))
		)
			this.stop(
				`${vmid} belongs to another virtual machine or container. ${taken}`,
			);
		const { found, unread } = await this.backups(
			await this.backupPlaces(),
			vmid,
			PATIENCE,
		);
		const old = new Map(
			found
				.map(({ one, storage }) => [backupOf(one.volid), storage] as const)
				.flatMap(([of, storage]) =>
					of?.kind === kind ? [[of.vmid, storage]] : [],
				),
		);
		const unread_storages = unread.length ? unread : undefined;
		if (vmid !== undefined) {
			// A guest that comes back from its own backup may have its old id.
			if (Number(vmid) !== own && old.has(Number(vmid)))
				this.stop(
					`${old.get(Number(vmid))} still has backups of an earlier guest ${vmid}. They would count as those of the new one, and backup jobs would delete them in their turn. ${taken}`,
				);
			return { vmid: Number(vmid), unread_storages };
		}
		const next =
			whole(await this.read('/cluster/nextid')) ??
			this.stop('the server gave no free id. Choose one with vmid');
		for (let one = next; one < next + 1000; one += 1) {
			// The server also knows guests that this token may not see.
			if (
				!old.has(one) &&
				(one === next ||
					(await this.maybe(() =>
						this.read('/cluster/nextid', { vmid: one }),
					)) !== undefined)
			)
				return { vmid: one, unread_storages };
		}
		return this.stop(
			'all the next ids have backups of earlier guests. Choose one with vmid',
		);
	}

	/** The nodes that answer. */
	async nodes() {
		return (await this.rows('/nodes'))
			.filter(({ status }) => status === 'online')
			.map(({ node }) => String(node));
	}

	async node(name: Raw) {
		const all = await this.nodes();
		if (name !== undefined)
			return all.includes(String(name))
				? String(name)
				: this.stop(
						'there is no node of this name that is online. nodes.list shows them',
					);
		return all.length === 1
			? all[0]!
			: this.stop(
					'there are several nodes. Say which one with node. nodes.list shows them',
				);
	}

	/** The nodes that have a storage of this name, as far as this token may see. */
	async places(name: Raw) {
		return (await this.rows('/cluster/resources', { type: 'storage' }))
			.filter((one) => one.storage === name)
			.map(({ node }) => node);
	}

	/** Where a storage can be reached. The same name can be another disk on each node, which only a job for all nodes wants. */
	async storage(
		name: Raw,
		node?: Raw,
		content?: string,
		everywhere = false,
	): Promise<{ storage: string; node: string; shared: boolean; nodes: Raw[] }> {
		const all = (
			await this.rows('/cluster/resources', { type: 'storage' })
		).filter(
			(one) =>
				one.storage === name && (node === undefined || one.node === node),
		);
		if (!all.length)
			this.stop(
				`there is no storage of this name${node === undefined ? '' : ' on this node'} that this token may see. storages.list shows them`,
			);
		const up = all.filter((one) => one.status === 'available');
		const [first] = up;
		if (!first) return this.stop('this storage is not available at the moment');
		if (content && !String(first.content).split(',').includes(content))
			this.stop(
				`this storage does not take ${{ iso: 'ISO images', vztmpl: 'templates', import: 'disk images', backup: 'backups' }[content] ?? content}. storages.list shows what each one takes`,
			);
		const shared = Number(first.shared) === 1;
		if (up.length > 1 && !shared && !everywhere)
			this.stop('each node has a storage of this name. Say which node');
		return {
			storage: String(name),
			node: String(first.node),
			shared,
			nodes: all.map((one) => one.node),
		};
	}
}

export const TASK = ({ done, task_id, warnings }: Task) =>
	tidy({ done, task_id, warnings }) as Loose;
