import { ApiError } from 'corsair/http';
import type { routes as Routes } from './endpoints/routes';
import { routes } from './endpoints/routes';
import type { Kind, Loose } from './shapes';
import {
	given,
	list,
	record,
	said,
	task,
	tidy,
	waiting,
	whole,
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

/** A name in a path that the server gave. */
export const place = (name: Raw) => {
	const text = String(name ?? '');
	if (!text || /^\.{1,2}$/.test(text))
		throw new Error('Invalid name in a path');
	return encodeURIComponent(text);
};

/** Calls of one operation, and the checks that several of them need. */
export class Tools {
	private readonly start = Date.now();
	constructor(
		readonly id: Id,
		/** Sends one request of this operation. Its reply is checked by the output schema later. */
		readonly call: (sent: Loose, route: Partial<Route>) => Promise<Raw>,
	) {}

	/** Refuses before anything was changed. */
	stop(reason: string, status = 400): never {
		const { method, riskLevel } = routes[this.id];
		throw fault(
			this.id,
			method,
			status,
			`${reason}.${riskLevel === 'read' ? '' : NOTHING}`,
		);
	}

	/** The change went out, and it is not clear how it ended. */
	unsure(reason: string): never {
		throw new ProxmoxAPIError(
			this.id,
			`the change was sent, but ${reason}. Check the outcome before retrying.`,
		);
	}

	/** Reads something, with what stands beside the data. */
	async page(path: string, query: Loose = {}) {
		const sent = given(query);
		return record(
			await this.call(sent, {
				method: 'GET',
				path: `/api2/json${path}`,
				body: undefined,
				query: Object.keys(sent),
				riskLevel: 'read',
			}),
		);
	}

	async read(path: string, query: Loose = {}) {
		return (await this.page(path, query)).data;
	}

	/** Reads a list. */
	async rows(path: string, query: Loose = {}) {
		const found = await this.read(path, query);
		if (!Array.isArray(found)) this.stop('the list could not be read');
		return list(found);
	}

	/** Reads one record. */
	async one(path: string, query: Loose = {}) {
		const found = await this.read(path, query);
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
		const one = (await this.guests()).find((row) => Number(row.vmid) === vmid);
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
		return {
			vmid: Number(vmid),
			kind,
			node: String(one.node),
			name: String(one.name ?? ''),
			path: `/nodes/${place(one.node)}/${kind === 'vm' ? 'qemu' : 'lxc'}/${vmid}`,
			ha: Boolean(one.hastate),
		};
	}

	/** Whether a guest runs. A virtual machine can also be paused. */
	async state(guest: Guest) {
		const now = await this.one(`${guest.path}/status/current`);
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

	async pending(guest: Guest) {
		return waiting(await this.rows(`${guest.path}/pending`));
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
		return record(
			await this.call(sent, {
				method,
				path: `/api2/json${path}`,
				body: method === 'DELETE' ? undefined : 'json',
				query,
				riskLevel: direct ? 'write' : 'destructive',
				empty: false,
			}),
		).data;
	}

	/** Starts a program in a virtual machine, and gives its number. */
	async command(path: string, body: Loose) {
		let answer: Raw;
		try {
			answer = await this.send('POST', path, body, false);
		} catch (error) {
			if (error instanceof ProxmoxAPIError)
				this.unsure(
					'the server gave no clear answer. That also happens when there is no such program in the virtual machine',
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
				now = await this.taskOf(id);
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
			await this.rows(`/nodes/${place(guest.node)}/tasks`, {
				vmid: guest.vmid,
				source: 'all',
				typefilter,
				limit: 1,
			})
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
		let ended: Raw;
		for (
			const from = Date.now();
			start && ended === undefined && Date.now() - this.start < PATIENCE;
			await wait(700)
		) {
			const last = await this.maybe(() =>
				this.last(guest, guest.kind === 'vm' ? 'qmstart' : 'vzstart'),
			).catch(() => undefined);
			const one = Number(last?.starttime) >= since ? last : undefined;
			if (!one && Date.now() - from > 3000) break;
			if (one?.endtime) ended = one.status;
		}
		const status = (
			await this.maybe(() => this.state(guest)).catch(() => undefined)
		)?.status;
		if (!start || (status === 'running' && ended !== undefined))
			return { status };
		if (ended !== undefined || status === 'stopped')
			return {
				status,
				note: `It was made, but it did not start${ended ? `: ${ended}` : ''}. tasks.list with this vmid shows more`,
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

	async taskOf(id: string) {
		const node = id.split(':')[1];
		return task(
			await this.one(`/nodes/${place(node)}/tasks/${place(id)}/status`),
		);
	}

	/**
	 * Makes a change that the server makes within the request. It can say no after some of it was done, so
	 * a refusal only counts when all is as before.
	 */
	async settle<T>(
		look: () => Promise<T>,
		isSo: (now: T) => boolean,
		send: (now: T) => { method: Route['method']; path: string; body: Loose },
	): Promise<{ now: T; changed: boolean }> {
		const before = await look();
		if (isSo(before)) return { now: before, changed: false };
		const { method, path, body } = send(before);
		await this.direct(method, path, body, async (reason) => {
			const after = await this.again(look);
			return JSON.stringify(after) === JSON.stringify(before)
				? this.stop(reason)
				: this.unsure(
						`a part of it was done before the server said no: ${reason}`,
					);
		});
		const after = await this.again(look);
		return isSo(after)
			? { now: after, changed: true }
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

	/** The next free id for a guest, or the one given when nobody has it. */
	async free(vmid: Raw) {
		if (vmid === undefined) {
			const next = whole(await this.read('/cluster/nextid'));
			return (
				next ?? this.stop('the server gave no free id. Choose one with vmid')
			);
		}
		if ((await this.guests()).some((one) => Number(one.vmid) === vmid))
			this.stop(
				`${vmid} belongs to another virtual machine or container. Choose another vmid, or leave it out`,
			);
		return Number(vmid);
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

	/** Where a storage can be reached. The same name can be another disk on each node. */
	async storage(
		name: Raw,
		node?: Raw,
		content?: string,
	): Promise<{ storage: string; node: string; shared: boolean }> {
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
		if (up.length > 1 && !shared)
			this.stop('each node has a storage of this name. Say which node');
		return { storage: String(name), node: String(first.node), shared };
	}
}

export const TASK = ({ done, task_id, warnings }: Task) =>
	tidy({ done, task_id, warnings }) as Loose;
