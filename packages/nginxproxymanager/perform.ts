import { certificates } from './certificates';
import { hosts } from './hosts';
import { everybody, lets } from './rules';
import type { Loose } from './shapes';
import {
	accessList,
	change,
	given,
	holds,
	isAdmin,
	KINDS,
	line,
	list,
	log,
	part,
	permissions,
	record,
	strings,
	user,
} from './shapes';
import type { Id, Tools } from './tools';
import { BROWSER, groupOf } from './tools';
import type { Raw } from './transport';

const LISTS = '/nginx/access-lists';

const readList = async (list_id: Raw, tools: Tools) => {
	const found = await tools.one(`${LISTS}/${list_id}`, {
		expand: 'owner,items,clients',
	});
	if (!Array.isArray(found.items) || !Array.isArray(found.clients))
		tools.stop('the users and rules of the access list could not be read');
	return found;
};

/** The proxy hosts that use a list, for all or for one of their paths. */
const usedBy = ({ id }: Loose, all: Loose[]) =>
	all.filter(
		(one) =>
			one.access_list_id === id ||
			list(one.locations).some((path) => Number(path.access_list_id) === id),
	);

/** Refuses what would open a list to everybody, or shut everybody out. */
function sound(
	{
		users,
		rules,
		satisfy_any,
	}: { users: number; rules: Loose[]; satisfy_any: Raw },
	tools: Tools,
	opens = true,
) {
	if (!users && !rules.length)
		tools.stop(
			'without a user and without a rule, the access list lets everybody in. Add another one first, or take the list away from its hosts',
		);
	if (opens && everybody(rules))
		tools.stop(
			'these rules together let every address in. Leave them out, and give users a password',
		);
	if (rules.length && !lets(rules) && !(satisfy_any && users))
		tools.stop(
			'these rules let nobody in, so nobody could get in. Who fits no rule is refused, and an allow does nothing after a deny for the same addresses',
		);
}

async function accessLists(id: Id, args: Loose, tools: Tools): Promise<Raw> {
	const { list_id, contains } = args;
	if (id === 'accessLists.list') {
		const found = (
			await tools.rows(LISTS, { expand: 'owner,items,clients' })
		).filter(({ name }) => holds(contains, name));
		return part(
			'access_lists',
			found.map((one) => {
				const { users, rules, ...rest } = accessList(one);
				return {
					...rest,
					users: users.length,
					rules: rules.length,
					proxy_hosts: Number(one.proxy_host_count) || 0,
				};
			}),
			args,
		);
	}
	if (id === 'accessLists.create') {
		const { name, satisfy_any, pass_auth = false } = args;
		const [users, rules] = [list(args.users), list(args.rules)];
		if (new Set(users.map(({ username }) => username)).size < users.length)
			tools.stop('a username is there twice');
		sound({ users: users.length, rules, satisfy_any }, tools);
		const { reply, stuck } = await tools.change('POST', LISTS, {
			name,
			satisfy_any,
			pass_auth,
			items: users,
			clients: rules,
		});
		if (stuck)
			return tools.unsure(
				'the server had a fault. accessLists.list shows whether the list is there',
			);
		const made = record(reply).id;
		if (made === undefined) return tools.unsure('it gave no id');
		const now = await readList(made, tools);
		return list(now.items).length === users.length &&
			list(now.clients).length === rules.length
			? accessList(now)
			: tools.unsure('it shows other values than those sent');
	}
	const now = await readList(list_id, tools);
	if (id === 'accessLists.delete') tools.named(args.name, now.name);
	const { host, all } = await tools.mine();
	const uses = usedBy(now, all ?? []);
	const hidden =
		(Number(now.proxy_host_count) || 0) -
		uses.filter((one) => one.access_list_id === now.id).length;
	if (id === 'accessLists.get')
		return {
			...accessList(now),
			proxy_hosts: uses.map((one) => ({
				host_id: one.id,
				domain_names: strings(one.domain_names),
			})),
			hidden_proxy_hosts: hidden > 0 ? hidden : undefined,
		};
	if (host && uses.includes(host)) tools.stop(BROWSER);
	if (hidden > 0)
		tools.stop(
			'proxy hosts that this user may not see use this access list, and Corsair could come through one of them. Use an admin, or change it on the page of Nginx Proxy Manager',
		);
	if (id === 'accessLists.delete') {
		// The server counts the hosts that use a list for all, and not those that use it for a path.
		const me = await tools.one('/users/me', { expand: 'permissions' });
		if (!isAdmin(me) && record(me.permissions).visibility !== 'all')
			tools.stop(
				'this user does not see the proxy hosts of others, and one of their paths could use this access list and would be open then. Use an admin, or delete it on the page of Nginx Proxy Manager',
			);
		if (uses.length)
			tools.stop(
				`proxy host ${uses[0]!.id} uses this access list and would be open to everybody. Give it another one first, or null`,
			);
		const { stuck } = await tools.change('DELETE', `${LISTS}/${list_id}`);
		if ((await tools.rows(LISTS)).some((one) => one.id === now.id))
			return tools.unsure(stuck ? await tools.stuck() : 'it is still there');
		return null;
	}
	const look = async () => accessList(await readList(list_id, tools));
	const put = (body: Loose) => tools.change('PUT', `${LISTS}/${list_id}`, body);
	const { users, rules, satisfy_any } = accessList(now);
	if (id === 'accessLists.update') {
		const { list_id: _, ...rest } = args;
		sound(
			{
				users: users.length,
				rules,
				satisfy_any: args.satisfy_any ?? satisfy_any,
			},
			tools,
			args.satisfy_any === true,
		);
		// Without a name, the server leaves out the rest.
		return tools.settle<Loose>(
			look,
			(one) =>
				Object.entries(rest).every(
					([name, value]) => value === undefined || one[name] === value,
				),
			(one) => put({ name: one.name, ...given(rest) }),
		);
	}
	if (id === 'accessLists.setRules') {
		const wanted = list(args.rules).map(({ directive, address }) => ({
			directive,
			address,
		}));
		sound({ users: users.length, rules: wanted, satisfy_any }, tools);
		return tools.settle<Loose>(
			look,
			(one) => JSON.stringify(one.rules) === JSON.stringify(wanted),
			() => put({ clients: wanted }),
		);
	}
	// A user without a password stays as it is, and one that is not there goes.
	const others = list(now.items)
		.filter(({ username }) => username !== args.username)
		.map(({ username }) => ({ username, password: '' }));
	if (id === 'accessLists.removeUser') {
		if (others.length === users.length)
			tools.stop(
				'there is no such user in this access list. accessLists.get shows them',
			);
		sound({ users: others.length, rules, satisfy_any }, tools, !others.length);
		return tools.settle<Loose>(
			look,
			(one) => !strings(one.users).includes(String(args.username)),
			() => put({ items: others }),
		);
	}
	const { stuck } = await put({
		items: [...others, { username: args.username, password: args.password }],
	});
	const after = await look();
	// It takes a password without looking at nginx again.
	if (
		after.users.length !== others.length + 1 ||
		!strings(after.users).includes(String(args.username))
	)
		return tools.unsure('the user does not show up');
	if (stuck) return tools.unsure(await tools.stuck());
	return {
		list_id,
		username: args.username,
		added: others.length === users.length,
	};
}

async function defaultSite(id: Id, args: Loose, tools: Tools): Promise<Raw> {
	const look = async () => {
		const { value, meta } = await tools.one('/settings/default-site');
		const { redirect, html } = record(meta);
		return {
			page: value,
			redirect_url: value === 'redirect' ? redirect : undefined,
			html: value === 'html' ? html : undefined,
			meta: record(meta),
		};
	};
	const { meta, ...now } = await look();
	if (id === 'defaultSite.get')
		return {
			...now,
			redirect_url:
				typeof now.redirect_url === 'string'
					? line(now.redirect_url)
					: undefined,
		};
	const { page, redirect_url, html } = args;
	const isSo = (one: Loose) =>
		one.page === page && one.redirect_url === redirect_url && one.html === html;
	if (isSo(now)) return { page, changed: false };
	const { reply, stuck } = await tools.change('PUT', '/settings/default-site', {
		value: page,
		meta: { ...meta, ...given({ redirect: redirect_url, html }) },
	});
	const refused = stuck || record(reply).id === undefined;
	// When nginx cannot take it, the server answers with nothing, and starts anew a moment later.
	const after = await tools.back(look, refused ? 1500 : 0);
	if (refused)
		return tools.unsure(
			`${await tools.stuck()}. So visitors see the usual page of Nginx Proxy Manager until that is repaired`,
		);
	return isSo(after)
		? { page, changed: true }
		: tools.unsure('it shows other values than those sent');
}

async function users(id: Id, args: Loose, tools: Tools): Promise<Raw> {
	const { user_id } = args;
	const look = async () =>
		tools.one(`/users/${user_id}`, { expand: 'permissions' });
	if (id === 'users.list') {
		const found = (
			await tools.rows('/users', { expand: 'permissions' })
		).filter(({ name, email }) => holds(args.contains, name, email));
		return part('users', found.map(user), args);
	}
	const now = await look();
	if (id === 'users.get') {
		const { enabled } = record(await tools.read(`/users/${user_id}/2fa`));
		return {
			...user(now),
			two_factor: typeof enabled === 'boolean' ? enabled : undefined,
		};
	}
	if (id === 'users.delete') tools.named(args.email, now.email);
	const me = (await tools.one('/users/me')).id;
	const own = me === now.id;
	const OWN =
		'this is the user that Corsair signs in with, so it could be shut out. Change it on the page of Nginx Proxy Manager';
	const keepAdmin = async () => {
		if (
			isAdmin(now) &&
			!now.is_disabled &&
			!(await tools.rows('/users')).some(
				(one) =>
					one.id !== now.id &&
					one.id !== me &&
					isAdmin(one) &&
					!one.is_disabled,
			)
		)
			tools.stop(
				'the user that Corsair signs in with would be the only admin left. Make another user an admin first, or do this on the page of Nginx Proxy Manager',
			);
	};
	if (id === 'users.delete') {
		if (own) tools.stop(OWN);
		await keepAdmin();
		await tools.change('DELETE', `/users/${user_id}`);
		if ((await tools.rows('/users')).some((one) => one.id === now.id))
			return tools.unsure('the user is still there');
		return null;
	}
	const shown = async () => user(await look());
	if (id === 'users.setPermissions') {
		if (own) tools.stop(OWN);
		if (isAdmin(now))
			tools.stop(
				'this user is an admin and can do everything, whatever the permissions say. Set admin to false with users.update first',
			);
		const { user_id: _, proxy_host_ids, ...rest } = args;
		if (proxy_host_ids !== undefined) {
			const all = (await tools.rows(KINDS.proxyHosts.path)).map((one) =>
				Number(one.id),
			);
			const missing = (proxy_host_ids as Raw[]).find(
				(one) => !all.includes(Number(one)),
			);
			if (missing !== undefined)
				tools.stop(
					`there is no proxy host ${missing}. proxyHosts.list shows them`,
				);
		}
		const wanted: Loose = {
			...given(rest),
			...(proxy_host_ids === undefined
				? {}
				: { proxy_host_ids: [...new Set(proxy_host_ids as Raw[])] }),
		};
		const flat = (value: Raw) =>
			Array.isArray(value)
				? value
						.map(Number)
						.sort((a, b) => a - b)
						.join()
				: value;
		const isSo = (one: Loose) => {
			const has: Loose = permissions(record(one).permissions) ?? {};
			return Object.entries(wanted).every(
				([name, value]) => (flat(has[name]) ?? '') === flat(value),
			);
		};
		const { proxy_host_ids: ids, ...levels } = wanted;
		const { meta } = record(now.permissions);
		const done = await tools.settle(look, isSo, () =>
			tools.change('PUT', `/users/${user_id}/permissions`, {
				...levels,
				...(ids ? { meta: { ...record(meta), proxy_host_ids: ids } } : {}),
			}),
		);
		return { ...user(done), changed: done.changed };
	}
	const { user_id: _, admin, ...rest } = args;
	if (
		own &&
		(admin !== undefined ||
			rest.email !== undefined ||
			rest.is_disabled !== undefined)
	)
		tools.stop(OWN);
	if (admin === false || rest.is_disabled === true) await keepAdmin();
	// The server cannot find a user with a capital letter in the email.
	const wanted = given({
		...rest,
		email:
			rest.email === undefined ? undefined : String(rest.email).toLowerCase(),
		admin,
	});
	const { admin: role, ...values } = wanted;
	return tools.settle<Loose>(
		shown,
		(one) =>
			Object.entries(wanted).every(([name, value]) => one[name] === value),
		() =>
			tools.change('PUT', `/users/${user_id}`, {
				...values,
				...(role === undefined ? {} : { roles: role ? ['admin'] : [] }),
			}),
	);
}

const LOGS: Record<string, string> = {
	proxy_host: 'proxy',
	redirection_host: 'redirection',
	not_found_host: 'dead',
	stream: 'stream',
};

async function logs(id: Id, args: Loose, tools: Tools): Promise<Raw> {
	const sources = async () => {
		const hosts = record(record(await tools.read('/logs/sources')).hosts);
		return Object.entries(LOGS).flatMap(([source, name]) =>
			list(hosts[name]).map((one) => ({
				source,
				host_id: one.id,
				name: one.label,
			})),
		);
	};
	if (id === 'logs.listSources')
		return {
			sources: [
				{ source: 'system' },
				{ source: 'certificates' },
				...(await sources()),
			],
		};
	const {
		source,
		host_id,
		channel = 'access',
		lines = 100,
		contains,
		level,
	} = args;
	if (level !== undefined && source !== 'system')
		tools.stop('level is for system only');
	const type = LOGS[String(source)];
	if (!type && args.channel !== undefined)
		tools.stop('channel is for the log of a host or a stream only');
	if (
		type &&
		!(await sources()).some(
			(one) => one.source === source && String(one.host_id) === String(host_id),
		)
	)
		tools.stop('there is no such host or stream. logs.listSources shows them');
	const found = record(
		await tools.read('/logs/tail', {
			type: type ? 'host' : source === 'system' ? 'system' : 'letsencrypt',
			host_type: type,
			host_id,
			channel: type ? channel : undefined,
			lines,
			level: level === undefined ? undefined : String(level).toUpperCase(),
		}),
	);
	if (!Array.isArray(found.lines))
		return tools.stop('the log could not be read');
	// Looked for after hiding, so that nobody can guess what is hidden.
	return {
		lines: log(strings(found.lines)).filter((one) => holds(contains, one)),
		exists: found.exists !== false,
	};
}

export async function perform(id: Id, args: Loose, tools: Tools): Promise<Raw> {
	const group = groupOf(id);
	if (group in KINDS) return hosts(group, args, tools);
	switch (id.split('.')[0]) {
		case 'accessLists':
			return accessLists(id, args, tools);
		case 'certificates':
			return certificates(id, args, tools);
		case 'defaultSite':
			return defaultSite(id, args, tools);
		case 'users':
			return users(id, args, tools);
		case 'logs':
			return logs(id, args, tools);
		case 'account':
			return user(await tools.one('/users/me', { expand: 'permissions' }));
		case 'auditLog': {
			if (id === 'auditLog.get')
				return change(
					await tools.one(`/audit-log/${args.entry_id}`, { expand: 'user' }),
					true,
				);
			const found = (await tools.rows('/audit-log', { expand: 'user' })).filter(
				(one) =>
					(['action', 'object_type', 'user_id'] as const).every(
						(name) =>
							args[name] === undefined ||
							String(one[name]) === String(args[name]),
					),
			);
			return {
				changes: found
					.slice(0, Number(args.limit ?? 50))
					.map((one) => change(one, false)),
			};
		}
		default: {
			if (id === 'server.getCounts') {
				const { proxy, redirection, stream, dead } = record(
					await tools.read('/reports/hosts'),
				);
				return {
					proxy_hosts: proxy,
					redirection_hosts: redirection,
					streams: stream,
					not_found_hosts: dead,
				};
			}
			const { current, latest, update_available } = record(
				await tools.read('/version/check'),
			);
			return { version: current, latest_version: latest, update_available };
		}
	}
}
