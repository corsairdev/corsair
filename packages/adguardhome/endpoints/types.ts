import { FileOutputSchema } from 'corsair/http';
import { z } from 'zod';

/** Ids are accepted as text or as a number, so one read from a reply works as it is. */
const id = z.union([z.string().min(1), z.number()]);
// Replies: a number or text is accepted where the API documents either, so a loose field never hides a result.
const text = z.union([z.string(), z.number()]);
const count = z.union([z.number(), z.string()]);
const flag = z.union([z.boolean(), z.number(), z.string()]);
// Values the API reference leaves open: custom fields and settings that differ per account.
const open = z.json();
// Named values that differ per account.
const map = z.record(z.string(), z.json());

/** One line, as AdGuard Home keeps it. */
const line = z
	.string()
	.max(2048)
	.regex(/^\S([^\n\r]*\S)?$/, 'Give one line, without spaces around it');
/** AdGuard Home would take a hidden part of an address for real, and then ask for the wrong list. */
const listUrl = z
	.url({ protocol: /^https?$/ })
	.max(2048)
	.refine(
		(value) => !/\[hidden\]|%(25)*5bhidden/i.test(value),
		'Give the whole address, without [hidden]',
	);
const ip = z.union([z.ipv4(), z.ipv6()]);
const domain = z
	.string()
	.max(253)
	.regex(
		/^(\*\.)?[^\s*/:|^$@]+$/,
		'Give a name such as nas.home.example, or *.home.example for all names below one',
	);
const answer = z
	.string()
	.max(253)
	.regex(/^[^\s*/|^$@]+$/, 'Give an IP address, a name, A or AAAA');
const mac = z
	.string()
	.regex(
		/^([0-9A-Fa-f]{2}[:-]){5}([0-9A-Fa-f]{2}[:-]){0,2}[0-9A-Fa-f]{2}$/,
		'Give a MAC address such as 00:20:e0:3b:13:af',
	);
const clock = z
	.string()
	.regex(/^([01]\d|2[0-3]):[0-5]\d$|^24:00$/, 'Give a time such as 18:30');
/** The times at which blocked services are open. */
const schedule = z
	.object({
		time_zone: z
			.string()
			.min(1)
			.max(100)
			.describe(
				'Time zone, such as Europe/Berlin. Local is the one of the server',
			),
		open: z
			.array(
				z
					.object({
						day: z.enum(['mon', 'tue', 'wed', 'thu', 'fri', 'sat', 'sun']),
						start: clock.describe('From then on they are open, such as 18:00'),
						end: clock.describe(
							'Until then, such as 20:00. 24:00 is the end of the day',
						),
					})
					.strict()
					.refine(({ start, end }) => start < end, 'end is not after start'),
			)
			.max(7)
			.refine(
				(days) => new Set(days.map(({ day }) => day)).size === days.length,
				'AdGuard Home takes one time for each day',
			),
	})
	.strict();
const engine = z.boolean().optional();
const safeSearch = z
	.object({
		enabled: engine,
		bing: engine,
		duckduckgo: engine,
		ecosia: engine,
		google: engine,
		pixabay: engine,
		yandex: engine,
		youtube: engine,
	})
	.strict();
const v4 = z
	.object({
		gateway_ip: z.ipv4().optional().describe('Address of the router'),
		subnet_mask: z
			.ipv4()
			.optional()
			.describe('Mask of the network, such as 255.255.255.0'),
		range_start: z.ipv4().optional().describe('First address to give out'),
		range_end: z.ipv4().optional().describe('Last address to give out'),
		lease_duration: z
			.number()
			.int()
			.min(60)
			.max(31536000)
			.optional()
			.describe('Seconds that an address stays given out. 0 is not taken'),
	})
	.strict();
const v6 = z
	.object({
		range_start: z.ipv6().optional().describe('First address to give out'),
		lease_duration: z
			.number()
			.int()
			.min(60)
			.max(31536000)
			.optional()
			.describe('Seconds that an address stays given out'),
	})
	.strict();

export const adguardhomeEndpointInputSchemas = {
	'server.getStatus': z.strictObject({}),
	'dns.getSettings': z.strictObject({}),
	'dns.updateSettings': z
		.strictObject({
			upstream_dns: z
				.array(line)
				.min(1)
				.max(100)
				.optional()
				.describe(
					'Servers that resolve names, such as 9.9.9.9, tls://dns.quad9.net or https://dns.quad9.net/dns-query. [/lan/]192.168.1.1 asks a server only for names below lan. AdGuard Home itself, or a router that asks it, makes a circle and is refused. It is known by its addresses and by server_name of encryption.getStatus, not by other names or in an sdns:// stamp, and a server only for some domains is not asked whether it makes a circle. They replace the present ones',
				),
			fallback_dns: z
				.array(line)
				.min(0)
				.max(100)
				.optional()
				.describe(
					'Servers to ask when none of the others answers. They replace the present ones',
				),
			bootstrap_dns: z
				.array(line)
				.min(1)
				.max(100)
				.optional()
				.describe(
					'Servers, by IP address, that find the address of upstream servers with a name. They replace the present ones',
				),
			upstream_mode: z
				.enum(['load_balance', 'parallel', 'fastest_addr'])
				.optional()
				.describe(
					'load_balance prefers the fastest server, parallel asks all at once, fastest_addr tries all addresses of a name and gives the fastest',
				),
			upstream_timeout: z
				.number()
				.int()
				.min(1)
				.max(120)
				.optional()
				.describe('Seconds to wait for an upstream server'),
			blocking_mode: z
				.enum(['default', 'null_ip', 'nxdomain', 'refused', 'custom_ip'])
				.optional()
				.describe(
					'What a blocked query gets: default is 0.0.0.0 and ::, or the address in a hosts rule, null_ip always 0.0.0.0 and ::, nxdomain says that there is no such name, refused refuses, custom_ip gives your own addresses',
				),
			blocking_ipv4: z
				.ipv4()
				.optional()
				.describe('Address for blocked names with custom_ip'),
			blocking_ipv6: z
				.ipv6()
				.optional()
				.describe('IPv6 address for blocked names with custom_ip'),
			blocked_response_ttl: z
				.number()
				.int()
				.min(0)
				.max(604800)
				.optional()
				.describe('Seconds that devices keep the answer to a blocked query'),
			ratelimit: z
				.number()
				.int()
				.max(100_000)
				.refine(
					(value) => value === 0 || value >= 20,
					'Give 0 for no limit, or 20 at least',
				)
				.optional()
				.describe(
					'Queries a second before more are dropped, 20 at least. All clients in the same subnet of ratelimit_subnet_len_ipv4 SHARE it, usually the whole home, so a low number breaks web pages for everyone. 0 is no limit',
				),
			ratelimit_subnet_len_ipv4: z
				.number()
				.int()
				.min(1)
				.max(32)
				.optional()
				.describe(
					'Clients in the same subnet of this length share the limit. 32 counts each address alone',
				),
			ratelimit_subnet_len_ipv6: z
				.number()
				.int()
				.min(1)
				.max(128)
				.optional()
				.describe('The same for IPv6'),
			ratelimit_whitelist: z
				.array(ip)
				.min(0)
				.max(1000)
				.optional()
				.describe('Addresses without a limit. They replace the present ones'),
			edns_cs_enabled: z
				.boolean()
				.optional()
				.describe(
					'true tells upstream servers the network of the client, for closer answers and with less privacy',
				),
			edns_cs_use_custom: z
				.boolean()
				.optional()
				.describe(
					'true sends edns_cs_custom_ip in the place of the real network',
				),
			edns_cs_custom_ip: ip
				.optional()
				.describe('Address to send for all clients'),
			disable_ipv6: z
				.boolean()
				.optional()
				.describe('true drops all answers with IPv6 addresses'),
			dnssec_enabled: z
				.boolean()
				.optional()
				.describe('true asks upstream servers to check signatures'),
			cache_enabled: z
				.boolean()
				.optional()
				.describe('false switches the cache off'),
			cache_size: z
				.number()
				.int()
				.min(1)
				.max(4294967295)
				.optional()
				.describe('Size of the cache in bytes'),
			cache_ttl_min: z
				.number()
				.int()
				.min(0)
				.max(86400)
				.optional()
				.describe(
					'Seconds that an answer stays in the cache at least. 0 takes what the answer says',
				),
			cache_ttl_max: z
				.number()
				.int()
				.min(0)
				.max(4294967295)
				.optional()
				.describe(
					'Seconds that an answer stays in the cache at most. 0 takes what the answer says',
				),
			cache_optimistic: z
				.boolean()
				.optional()
				.describe('true gives old answers at once and renews them after that'),
			use_private_ptr_resolvers: z
				.boolean()
				.optional()
				.describe(
					'true finds the names of devices in your network with local_ptr_upstreams, or with the resolver of the server',
				),
			local_ptr_upstreams: z
				.array(line)
				.min(0)
				.max(100)
				.optional()
				.describe(
					'Servers that know the names of devices in your network, often the router. They replace the present ones',
				),
			resolve_clients: z
				.boolean()
				.optional()
				.describe('true looks up the names of clients'),
		})
		.refine(
			({ ...rest }) => Object.values(rest).some((value) => value !== undefined),
			'Give at least one value to change',
		),
	'protection.enable': z.strictObject({}),
	'protection.disable': z.strictObject({
		seconds: z
			.number()
			.int()
			.min(10)
			.max(31536000)
			.nullable()
			.describe(
				'How long. Protection then comes back by itself. null switches it off until protection.enable',
			),
	}),
	'dns.clearCache': z.strictObject({}),
	'dns.testUpstreams': z.strictObject({
		upstream_dns: z
			.array(line)
			.min(1)
			.max(100)
			.describe(
				'Servers to try, such as 9.9.9.9, tls://dns.quad9.net or https://dns.quad9.net/dns-query',
			),
		bootstrap_dns: z
			.array(line)
			.min(1)
			.max(100)
			.optional()
			.describe(
				'Servers, by IP address, that find the ones with a name. The saved ones if left out',
			),
	}),
	'server.checkForUpdate': z.strictObject({}),
	'queries.list': z.strictObject({
		search: z
			.string()
			.min(1)
			.optional()
			.describe(
				'Only queries with this text in the name, or in the address, name or ClientID of the client. In "double quotes" it has to be the whole of it',
			),
		reason: z
			.array(
				z.enum([
					'NotFilteredNotFound',
					'NotFilteredWhiteList',
					'NotFilteredError',
					'FilteredBlackList',
					'FilteredSafeBrowsing',
					'FilteredParental',
					'FilteredInvalid',
					'FilteredSafeSearch',
					'FilteredBlockedService',
					'Rewrite',
					'RewriteEtcHosts',
					'RewriteRule',
				]),
			)
			.min(1)
			.max(12)
			.optional()
			.describe(
				'Only queries that ended this way: FilteredBlackList is blocked by a list or a rule, FilteredBlockedService a blocked service, NotFilteredWhiteList allowed by a rule, NotFilteredNotFound let through',
			),
		older_than: z.iso
			.datetime({ offset: true })
			.optional()
			.describe(
				'Only queries before that. For the next page, the older_than of the reply',
			),
		limit: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('Most queries to give, 50 if left out'),
	}),
	'queries.deleteAll': z.strictObject({}),
	'queries.getSettings': z.strictObject({}),
	'queries.updateSettings': z
		.strictObject({
			enabled: z
				.boolean()
				.optional()
				.describe('false stops logging and keeps what is there'),
			interval_hours: z
				.number()
				.int()
				.min(1)
				.max(8760)
				.optional()
				.describe(
					'Hours to keep them, such as 24, 720 or 2160. Queries older than that are DELETED',
				),
			anonymize_client_ip: z
				.boolean()
				.optional()
				.describe(
					'true hides the last part of the address of each client in the log and in the statistics',
				),
			ignored: z
				.array(line)
				.min(0)
				.max(1000)
				.optional()
				.describe(
					'Names that are not logged, as a rule: example.org is this name alone, .example.org all below it. They replace the present ones, and only count with ignored_enabled true',
				),
			ignored_enabled: z
				.boolean()
				.optional()
				.describe('Whether ignored counts'),
		})
		.refine(
			({ ...rest }) => Object.values(rest).some((value) => value !== undefined),
			'Give at least one value to change',
		),
	'stats.get': z.strictObject({
		recent_hours: z
			.number()
			.int()
			.min(1)
			.max(8760)
			.optional()
			.describe(
				'Only the last hours, at most as many as are kept (24 unless it was changed). All of them if left out',
			),
		top: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('How many places of each ranking to give, 10 if left out'),
	}),
	'stats.deleteAll': z.strictObject({}),
	'stats.getSettings': z.strictObject({}),
	'stats.updateSettings': z
		.strictObject({
			enabled: z
				.boolean()
				.optional()
				.describe(
					'false stops counting. The present numbers are then no longer shown',
				),
			interval_hours: z
				.number()
				.int()
				.min(1)
				.max(8760)
				.optional()
				.describe(
					'Hours to keep them, such as 24, 720 or 2160. Numbers older than that are DELETED',
				),
			ignored: z
				.array(line)
				.min(0)
				.max(1000)
				.optional()
				.describe(
					'Names that are not counted, as a rule: example.org is this name alone, .example.org all below it. They replace the present ones, and only count with ignored_enabled true',
				),
			ignored_enabled: z
				.boolean()
				.optional()
				.describe('Whether ignored counts'),
		})
		.refine(
			({ ...rest }) => Object.values(rest).some((value) => value !== undefined),
			'Give at least one value to change',
		),
	'encryption.getStatus': z.strictObject({}),
	'dhcp.getStatus': z.strictObject({}),
	'dhcp.listInterfaces': z.strictObject({}),
	'dhcp.updateSettings': z
		.strictObject({
			enabled: z
				.boolean()
				.optional()
				.describe(
					'true makes AdGuard Home hand out addresses. Two DHCP servers in one network disturb each other, so it is refused while another one answers. Switching it on can also give the server itself a fixed address. false stops it, and devices lose their network as their addresses run out, if no other DHCP server runs',
				),
			interface_name: z
				.string()
				.min(1)
				.max(253)
				.optional()
				.describe('Interface it works on, from dhcp.listInterfaces'),
			v4: v4
				.optional()
				.describe(
					'IPv4: gateway_ip, subnet_mask, range_start, range_end and lease_duration. What is left out stays',
				),
			v6: v6
				.optional()
				.describe(
					'IPv6: range_start and lease_duration. What is left out stays',
				),
			skip_check: z
				.boolean()
				.optional()
				.describe(
					'true switches it on without looking for another DHCP server',
				),
			drop_static_leases: z
				.literal(true)
				.optional()
				.describe(
					'true lets go of the fixed addresses that are not in the new network, for good. Without it such a change is refused and names them',
				),
		})
		.refine(
			({ skip_check: _0, drop_static_leases: _1, ...rest }) =>
				Object.values(rest).some((value) => value !== undefined),
			'Give at least one value to change',
		),
	'dhcp.findServers': z.strictObject({
		interface_name: z
			.string()
			.min(1)
			.max(253)
			.describe('Name of the interface, from dhcp.listInterfaces'),
	}),
	'dhcp.addStaticLease': z.strictObject({
		mac: mac.describe('MAC address of the device'),
		ip: z
			.ipv4()
			.describe('Address it always gets, in the network of the DHCP server'),
		hostname: z
			.string()
			.max(63)
			.regex(
				/^[A-Za-z0-9]([A-Za-z0-9-]*[A-Za-z0-9])?$/,
				'Use letters, digits and -',
			)
			.optional()
			.describe('Name it gets'),
	}),
	'dhcp.removeStaticLease': z.strictObject({
		mac: mac.describe('MAC address of the device'),
	}),
	'dhcp.updateStaticLease': z
		.strictObject({
			mac: mac.describe('MAC address of the device'),
			ip: z
				.ipv4()
				.optional()
				.describe('Address it always gets, in the network of the DHCP server'),
			hostname: z
				.string()
				.max(63)
				.regex(
					/^[A-Za-z0-9]([A-Za-z0-9-]*[A-Za-z0-9])?$/,
					'Use letters, digits and -',
				)
				.optional()
				.describe('New name'),
		})
		.refine(
			({ mac: _0, ...rest }) =>
				Object.values(rest).some((value) => value !== undefined),
			'Give at least one value to change',
		),
	'dhcp.deleteAllLeases': z.strictObject({}),
	'filtering.getSettings': z.strictObject({}),
	'lists.list': z.strictObject({
		type: z
			.enum(['block', 'allow'])
			.optional()
			.describe('Only blocklists or only allowlists'),
	}),
	'rules.list': z.strictObject({
		contains: z
			.string()
			.min(1)
			.optional()
			.describe('Only those with this text in them'),
		offset: z
			.number()
			.int()
			.min(0)
			.max(1000000)
			.optional()
			.describe('How many to skip'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('Most rules to give, 100 if left out'),
	}),
	'filtering.updateSettings': z
		.strictObject({
			enabled: z
				.boolean()
				.optional()
				.describe(
					'false makes all lists and rules stop working for the whole network. protection.disable does that for a while',
				),
			interval_hours: z
				.number()
				.int()
				.min(0)
				.max(8760)
				.optional()
				.describe(
					'Hours between two updates of the lists. 0 never updates them',
				),
		})
		.refine(
			({ ...rest }) => Object.values(rest).some((value) => value !== undefined),
			'Give at least one value to change',
		),
	'lists.add': z.strictObject({
		type: z
			.enum(['block', 'allow'])
			.describe(
				'block for a blocklist. What an allowlist names is never blocked, by any list or rule',
			),
		url: listUrl.describe(
			'Address of the list. The server of AdGuard Home reads it itself',
		),
		name: line
			.max(200)
			.optional()
			.describe('Name. Left out, it is the title in the list'),
	}),
	'lists.delete': z.strictObject({
		list_id: z
			.number()
			.int()
			.min(0)
			.describe('Id of the list, from lists.list'),
	}),
	'lists.update': z
		.strictObject({
			list_id: z
				.number()
				.int()
				.min(0)
				.describe('Id of the list, from lists.list'),
			name: line.max(200).optional().describe('New name'),
			url: listUrl
				.optional()
				.describe(
					'New address. While the list is off, nobody checks whether there are rules at it',
				),
			enabled: z
				.boolean()
				.optional()
				.describe('false switches it off and keeps it'),
		})
		.refine(
			({ list_id: _0, ...rest }) =>
				Object.values(rest).some((value) => value !== undefined),
			'Give at least one value to change',
		),
	'lists.refresh': z.strictObject({
		type: z.enum(['block', 'allow']).describe('Which lists'),
	}),
	'rules.add': z.strictObject({
		rules: z
			.array(line)
			.min(1)
			.max(500)
			.describe(
				'Rules in the syntax of AdGuard. ||example.org^ blocks a name and all below it, @@||example.org^ allows it, |example.org^ is this name alone, /regex/ a regular expression, and a line that starts with ! a comment. $client=192.168.1.20 at the end keeps a rule to one device, $important lets it win over others. A wide rule can block or open everything, so show it to the person first. One that is sure to fit every name is refused, but the check does not find each of them',
			),
	}),
	'rules.remove': z.strictObject({
		rules: z
			.array(line)
			.min(1)
			.max(500)
			.describe('The rules, letter by letter as rules.list shows them'),
	}),
	'filtering.checkDomain': z.strictObject({
		name: z
			.string()
			.min(1)
			.max(253)
			.regex(/^[^\s/:]+$/, 'Give a name such as www.example.org')
			.describe('Domain to check'),
		client: z
			.string()
			.min(1)
			.max(253)
			.optional()
			.describe('Answer for this client: its name, IP address or ClientID'),
		qtype: z
			.string()
			.regex(/^[A-Z0-9]{1,10}$/, 'Give a type such as AAAA')
			.optional()
			.describe('Type of the query, A if left out'),
	}),
	'safeBrowsing.setEnabled': z.strictObject({
		enabled: z
			.boolean()
			.describe(
				'false lets known malware and phishing sites through, for the whole network',
			),
	}),
	'safeBrowsing.getStatus': z.strictObject({}),
	'parental.setEnabled': z.strictObject({
		enabled: z.boolean().describe('true blocks adult sites'),
	}),
	'parental.getStatus': z.strictObject({}),
	'safeSearch.updateSettings': z
		.strictObject({
			enabled: z
				.boolean()
				.optional()
				.describe('Whether safe search is enforced at all'),
			google: z.boolean().optional().describe('Whether it holds for Google'),
			bing: z.boolean().optional().describe('Whether it holds for Bing'),
			duckduckgo: z
				.boolean()
				.optional()
				.describe('Whether it holds for DuckDuckGo'),
			ecosia: z.boolean().optional().describe('Whether it holds for Ecosia'),
			pixabay: z.boolean().optional().describe('Whether it holds for Pixabay'),
			yandex: z.boolean().optional().describe('Whether it holds for Yandex'),
			youtube: z.boolean().optional().describe('Whether it holds for YouTube'),
		})
		.refine(
			({ ...rest }) => Object.values(rest).some((value) => value !== undefined),
			'Give at least one value to change',
		),
	'safeSearch.getSettings': z.strictObject({}),
	'clients.list': z.strictObject({
		contains: z
			.string()
			.min(1)
			.optional()
			.describe('Only those with this text in the name, an id or a tag'),
		offset: z
			.number()
			.int()
			.min(0)
			.max(1000000)
			.optional()
			.describe('How many to skip'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('Most clients to give, 100 if left out'),
	}),
	'clients.listSeen': z.strictObject({
		contains: z
			.string()
			.min(1)
			.optional()
			.describe('Only those with this text in the name, address or source'),
		offset: z
			.number()
			.int()
			.min(0)
			.max(1000000)
			.optional()
			.describe('How many to skip'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('Most clients to give, 100 if left out'),
	}),
	'clients.add': z.strictObject({
		name: line.max(200).describe('Name'),
		ids: z
			.array(
				z
					.string()
					.min(1)
					.max(128)
					.regex(/^[^\s\[\]]+$/, 'Give it without spaces'),
			)
			.min(1)
			.max(100)
			.describe(
				'How AdGuard Home knows the device: IP address, subnet such as 192.168.1.0/28, MAC address, or the ClientID it sends with encrypted DNS. A MAC address only works while the DHCP server of AdGuard Home is on',
			),
		tags: z
			.array(
				z.enum([
					'device_audio',
					'device_camera',
					'device_gameconsole',
					'device_laptop',
					'device_nas',
					'device_other',
					'device_pc',
					'device_phone',
					'device_printer',
					'device_securityalarm',
					'device_tablet',
					'device_tv',
					'os_android',
					'os_ios',
					'os_linux',
					'os_macos',
					'os_other',
					'os_windows',
					'user_admin',
					'user_child',
					'user_regular',
				]),
			)
			.min(0)
			.max(21)
			.optional()
			.describe('Kinds of device or user, for rules with $ctag='),
		use_global_settings: z
			.boolean()
			.optional()
			.describe(
				'true uses the settings of the whole network, false its own from the next four fields. true if left out',
			),
		filtering_enabled: z
			.boolean()
			.optional()
			.describe(
				'Whether lists and rules work for it. NOTHING of them does with false',
			),
		safebrowsing_enabled: z
			.boolean()
			.optional()
			.describe('Whether malware and phishing sites are blocked for it'),
		parental_enabled: z
			.boolean()
			.optional()
			.describe('Whether adult sites are blocked for it'),
		safe_search: safeSearch
			.optional()
			.describe(
				'Safe search for it: enabled, and true or false for single search engines',
			),
		use_global_blocked_services: z
			.boolean()
			.optional()
			.describe(
				'true blocks the services of the whole network, false its own from the next two fields. true if left out',
			),
		blocked_services: z
			.array(z.string().regex(/^[a-z0-9_]{1,64}$/, 'Give an id such as tiktok'))
			.min(0)
			.max(200)
			.optional()
			.describe(
				'Services that are blocked for it, from services.list. They replace the present ones',
			),
		blocked_services_schedule: schedule
			.optional()
			.describe(
				'Times at which its blocked services are open. They replace the present ones',
			),
		upstreams: z
			.array(line)
			.min(0)
			.max(100)
			.optional()
			.describe(
				'Upstream servers for it alone, in the place of the usual ones. An empty list goes back to those',
			),
		upstreams_cache_enabled: z
			.boolean()
			.optional()
			.describe('Whether answers of its own upstream servers are cached'),
		upstreams_cache_size: z
			.number()
			.int()
			.min(0)
			.max(4294967295)
			.optional()
			.describe('Size of that cache in bytes'),
		ignore_querylog: z
			.boolean()
			.optional()
			.describe('true keeps its queries out of the query log'),
		ignore_statistics: z
			.boolean()
			.optional()
			.describe('true keeps its queries out of the statistics'),
	}),
	'clients.delete': z.strictObject({
		name: line.max(200).describe('Name as clients.list shows it'),
	}),
	'clients.update': z
		.strictObject({
			name: line.max(200).describe('Name as clients.list shows it'),
			new_name: line.max(200).optional().describe('New name'),
			ids: z
				.array(
					z
						.string()
						.min(1)
						.max(128)
						.regex(/^[^\s\[\]]+$/, 'Give it without spaces'),
				)
				.min(1)
				.max(100)
				.optional()
				.describe(
					'How AdGuard Home knows the device: IP address, subnet such as 192.168.1.0/28, MAC address, or the ClientID it sends with encrypted DNS. A MAC address only works while the DHCP server of AdGuard Home is on. They replace the present ones',
				),
			tags: z
				.array(
					z.enum([
						'device_audio',
						'device_camera',
						'device_gameconsole',
						'device_laptop',
						'device_nas',
						'device_other',
						'device_pc',
						'device_phone',
						'device_printer',
						'device_securityalarm',
						'device_tablet',
						'device_tv',
						'os_android',
						'os_ios',
						'os_linux',
						'os_macos',
						'os_other',
						'os_windows',
						'user_admin',
						'user_child',
						'user_regular',
					]),
				)
				.min(0)
				.max(21)
				.optional()
				.describe(
					'Kinds of device or user, for rules with $ctag=. They replace the present ones',
				),
			use_global_settings: z
				.boolean()
				.optional()
				.describe(
					'true uses the settings of the whole network, false its own from the next four fields',
				),
			filtering_enabled: z
				.boolean()
				.optional()
				.describe(
					'Whether lists and rules work for it. NOTHING of them does with false',
				),
			safebrowsing_enabled: z
				.boolean()
				.optional()
				.describe('Whether malware and phishing sites are blocked for it'),
			parental_enabled: z
				.boolean()
				.optional()
				.describe('Whether adult sites are blocked for it'),
			safe_search: safeSearch
				.optional()
				.describe(
					'Safe search for it: enabled, and true or false for single search engines',
				),
			use_global_blocked_services: z
				.boolean()
				.optional()
				.describe(
					'true blocks the services of the whole network, false its own from the next two fields',
				),
			blocked_services: z
				.array(
					z.string().regex(/^[a-z0-9_]{1,64}$/, 'Give an id such as tiktok'),
				)
				.min(0)
				.max(200)
				.optional()
				.describe(
					'Services that are blocked for it, from services.list. They replace the present ones',
				),
			blocked_services_schedule: schedule
				.optional()
				.describe(
					'Times at which its blocked services are open. They replace the present ones',
				),
			upstreams: z
				.array(line)
				.min(0)
				.max(100)
				.optional()
				.describe(
					'Upstream servers for it alone, in the place of the usual ones. An empty list goes back to those',
				),
			upstreams_cache_enabled: z
				.boolean()
				.optional()
				.describe('Whether answers of its own upstream servers are cached'),
			upstreams_cache_size: z
				.number()
				.int()
				.min(0)
				.max(4294967295)
				.optional()
				.describe('Size of that cache in bytes'),
			ignore_querylog: z
				.boolean()
				.optional()
				.describe('true keeps its queries out of the query log'),
			ignore_statistics: z
				.boolean()
				.optional()
				.describe('true keeps its queries out of the statistics'),
		})
		.refine(
			({ name: _0, ...rest }) =>
				Object.values(rest).some((value) => value !== undefined),
			'Give at least one value to change',
		),
	'clients.find': z.strictObject({
		ids: z
			.array(
				z
					.string()
					.min(1)
					.max(128)
					.regex(/^[^\s\[\]]+$/, 'Give it without spaces'),
			)
			.min(1)
			.max(100)
			.describe('What to look up'),
	}),
	'access.getSettings': z.strictObject({}),
	'access.updateSettings': z
		.strictObject({
			allowed_clients: z
				.array(
					z
						.string()
						.min(1)
						.max(128)
						.regex(/^[^\s\[\]]+$/, 'Give it without spaces'),
				)
				.min(0)
				.max(100)
				.optional()
				.describe(
					'The only clients that may use the DNS server: IP addresses, subnets or ClientIDs. As soon as there is one, ALL OTHERS ARE SHUT OUT, so the first one needs shut_out_others. With an empty list, EVERYBODY who reaches the server may use it, except disallowed_clients',
				),
			disallowed_clients: z
				.array(
					z
						.string()
						.min(1)
						.max(128)
						.regex(/^[^\s\[\]]+$/, 'Give it without spaces'),
				)
				.min(0)
				.max(100)
				.optional()
				.describe(
					'Clients that may not use the DNS server. A subnet with the server itself, or with most of the devices it has seen, is refused. The server may not know all of your network, so look with clients.listSeen first. It does not count while allowed_clients holds any',
				),
			blocked_hosts: z
				.array(line)
				.min(0)
				.max(1000)
				.optional()
				.describe(
					'Names that nobody may ask for, as a name or a rule. Such queries get no answer and no entry in the query log',
				),
			shut_out_others: z
				.literal(true)
				.optional()
				.describe(
					'true says that all other clients may be shut out. Needed for the first entry in allowed_clients',
				),
		})
		.refine(
			({ shut_out_others: _0, ...rest }) =>
				Object.values(rest).some((value) => value !== undefined),
			'Give at least one value to change',
		),
	'services.list': z.strictObject({
		contains: z
			.string()
			.min(1)
			.optional()
			.describe('Only those with this text in the id, name or group'),
		blocked: z.boolean().optional().describe('Only blocked or only open ones'),
	}),
	'services.getBlocked': z.strictObject({}),
	'services.block': z.strictObject({
		services: z
			.array(z.string().regex(/^[a-z0-9_]{1,64}$/, 'Give an id such as tiktok'))
			.min(1)
			.max(200)
			.describe('Services to block. services.list shows the ids'),
	}),
	'services.unblock': z.strictObject({
		services: z
			.array(z.string().regex(/^[a-z0-9_]{1,64}$/, 'Give an id such as tiktok'))
			.min(1)
			.max(200)
			.describe('Services to open. services.list shows the ids'),
	}),
	'services.setSchedule': z.strictObject({
		schedule: schedule
			.nullable()
			.describe(
				'When blocked services are open: a time zone, and at most one time for each day. null takes all times away, so that they are always blocked',
			),
	}),
	'rewrites.list': z.strictObject({
		contains: z
			.string()
			.min(1)
			.optional()
			.describe('Only those with this text in the name or the answer'),
		offset: z
			.number()
			.int()
			.min(0)
			.max(1000000)
			.optional()
			.describe('How many to skip'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('Most rewrites to give, 100 if left out'),
	}),
	'rewrites.add': z.strictObject({
		domain: domain.describe(
			'Name. .home.example stands for all names below home.example',
		),
		answer: answer.describe(
			'IP address, or a name to follow. A or AAAA keeps the real addresses of that kind. The name itself makes an exception from a rewrite with',
		),
		enabled: z.boolean().optional().describe('false saves it switched off'),
	}),
	'rewrites.delete': z.strictObject({
		domain: domain.describe('Name as rewrites.list shows it'),
		answer: answer.describe('Answer as rewrites.list shows it'),
	}),
	'rewrites.setEnabled': z.strictObject({
		enabled: z
			.boolean()
			.describe('false makes all rewrites stop working and keeps them'),
	}),
	'rewrites.update': z
		.strictObject({
			domain: domain.describe('Name as rewrites.list shows it'),
			answer: answer.describe('Answer as rewrites.list shows it'),
			new_domain: domain.optional().describe('New name'),
			new_answer: answer.optional().describe('New IP address or name'),
			enabled: z
				.boolean()
				.optional()
				.describe('false switches it off and keeps it'),
		})
		.refine(
			({ domain: _0, answer: _1, ...rest }) =>
				Object.values(rest).some((value) => value !== undefined),
			'Give at least one value to change',
		),
	'encryption.getAppleProfile': z.strictObject({
		type: z
			.enum(['doh', 'dot'])
			.describe(
				'doh is DNS over HTTPS, which passes most networks. dot is DNS over TLS',
			),
		host: z
			.string()
			.max(253)
			.regex(
				/^[A-Za-z0-9]([A-Za-z0-9.-]*[A-Za-z0-9])?(:\d{1,5})?$/,
				'Give a name such as dns.example.org',
			)
			.describe(
				'Name of the server for encrypted DNS, the server_name of encryption.getStatus. It has to be reachable from where the device is, with a good certificate',
			),
		client_id: z
			.string()
			.regex(
				/^[A-Za-z0-9]([A-Za-z0-9-]{0,61}[A-Za-z0-9])?$/,
				'Use letters, digits and -',
			)
			.optional()
			.describe(
				'ClientID that the device sends, to give it settings of its own with clients.add',
			),
	}),
};

export const adguardhomeEndpointOutputSchemas = {
	'server.getStatus': z.looseObject({
		version: text.nullish(),
		dns_addresses: z.array(text).nullish(),
		dns_port: count.nullish(),
		http_port: count.nullish(),
		protection_enabled: flag.nullish(),
		dhcp_available: flag.nullish(),
		running: flag.nullish(),
		start_time: text.nullish(),
	}),
	'dns.getSettings': z.looseObject({
		upstream_dns: z.array(text).nullish(),
		bootstrap_dns: z.array(text).nullish(),
		fallback_dns: z.array(open).nullish(),
		protection_enabled: flag.nullish(),
		ratelimit: count.nullish(),
		ratelimit_subnet_len_ipv4: count.nullish(),
		ratelimit_subnet_len_ipv6: count.nullish(),
		upstream_timeout: count.nullish(),
		ratelimit_whitelist: z.array(text).nullish(),
		blocking_mode: text.nullish(),
		edns_cs_enabled: flag.nullish(),
		edns_cs_use_custom: flag.nullish(),
		dnssec_enabled: flag.nullish(),
		disable_ipv6: flag.nullish(),
		upstream_mode: text.nullish(),
		blocked_response_ttl: count.nullish(),
		cache_size: count.nullish(),
		cache_ttl_min: count.nullish(),
		cache_ttl_max: count.nullish(),
		cache_enabled: flag.nullish(),
		cache_optimistic: flag.nullish(),
		resolve_clients: flag.nullish(),
		use_private_ptr_resolvers: flag.nullish(),
		local_ptr_upstreams: z.array(open).nullish(),
		blocking_ipv4: text.nullish(),
		blocking_ipv6: text.nullish(),
		default_local_ptr_upstreams: z.array(text).nullish(),
		edns_cs_custom_ip: text.nullish(),
	}),
	'dns.updateSettings': z.looseObject({
		upstream_dns: z.array(text).nullish(),
		bootstrap_dns: z.array(text).nullish(),
		fallback_dns: z.array(text).nullish(),
		protection_enabled: flag.nullish(),
		ratelimit: count.nullish(),
		ratelimit_subnet_len_ipv4: count.nullish(),
		ratelimit_subnet_len_ipv6: count.nullish(),
		upstream_timeout: count.nullish(),
		ratelimit_whitelist: z.array(text).nullish(),
		blocking_mode: text.nullish(),
		edns_cs_enabled: flag.nullish(),
		edns_cs_use_custom: flag.nullish(),
		dnssec_enabled: flag.nullish(),
		disable_ipv6: flag.nullish(),
		upstream_mode: text.nullish(),
		blocked_response_ttl: count.nullish(),
		cache_size: count.nullish(),
		cache_ttl_min: count.nullish(),
		cache_ttl_max: count.nullish(),
		cache_enabled: flag.nullish(),
		cache_optimistic: flag.nullish(),
		resolve_clients: flag.nullish(),
		use_private_ptr_resolvers: flag.nullish(),
		local_ptr_upstreams: z.array(text).nullish(),
		default_local_ptr_upstreams: z.array(text).nullish(),
		changed: flag,
		blocking_ipv4: text.nullish(),
		blocking_ipv6: text.nullish(),
		edns_cs_custom_ip: text.nullish(),
	}),
	'protection.enable': z.looseObject({
		protection_enabled: flag.nullish(),
		changed: flag,
	}),
	'protection.disable': z.looseObject({
		protection_enabled: flag.nullish(),
		protection_returns_in_seconds: count.nullish(),
		changed: flag,
	}),
	'dns.clearCache': z.null(),
	'dns.testUpstreams': z.looseObject({
		results: z.array(
			z.looseObject({
				address: text.nullish(),
				answers: flag.nullish(),
				problem: text.nullish(),
			}),
		),
	}),
	'server.checkForUpdate': z.looseObject({ updates_from_outside: flag }),
	'queries.list': z.looseObject({
		queries: z.array(
			z.looseObject({
				answer: z
					.array(
						z.looseObject({
							type: text.nullish(),
							value: text.nullish(),
							ttl: count.nullish(),
						}),
					)
					.nullish(),
				answer_dnssec: flag.nullish(),
				cached: flag.nullish(),
				client: text.nullish(),
				reason: text.nullish(),
				status: text.nullish(),
				time: text.nullish(),
				name: text.nullish(),
				type: text.nullish(),
				elapsed_ms: count.nullish(),
				upstream: text.nullish(),
				client_name: text.nullish(),
				rules: z
					.array(
						z.looseObject({
							filter_list_id: count.nullish(),
							text: text.nullish(),
						}),
					)
					.nullish(),
				service_name: text.nullish(),
			}),
		),
		older_than: text.nullish(),
	}),
	'queries.deleteAll': z.null(),
	'queries.getSettings': z.looseObject({
		ignored: z.array(open).nullish(),
		enabled: flag.nullish(),
		ignored_enabled: flag.nullish(),
		anonymize_client_ip: flag.nullish(),
		interval_hours: count.nullish(),
	}),
	'queries.updateSettings': z.looseObject({
		ignored: z.array(text).nullish(),
		enabled: flag.nullish(),
		ignored_enabled: flag.nullish(),
		anonymize_client_ip: flag.nullish(),
		changed: flag,
		interval_hours: count.nullish(),
	}),
	'stats.get': z.looseObject({
		time_units: text.nullish(),
		top_queried_domains: z
			.array(z.looseObject({ name: text.nullish(), count: count.nullish() }))
			.nullish(),
		top_clients: z
			.array(z.looseObject({ name: text.nullish(), count: count.nullish() }))
			.nullish(),
		top_blocked_domains: z
			.array(z.looseObject({ name: text.nullish(), count: count.nullish() }))
			.nullish(),
		top_upstreams_responses: z
			.array(z.looseObject({ name: text.nullish(), count: count.nullish() }))
			.nullish(),
		dns_queries: z.array(count).nullish(),
		blocked_filtering: z.array(count).nullish(),
		replaced_safebrowsing: z.array(count).nullish(),
		replaced_parental: z.array(count).nullish(),
		num_dns_queries: count.nullish(),
		num_blocked_filtering: count.nullish(),
		num_replaced_safebrowsing: count.nullish(),
		num_replaced_safesearch: count.nullish(),
		num_replaced_parental: count.nullish(),
		avg_processing_time: count.nullish(),
		top_upstreams_avg_time: z
			.array(z.looseObject({ name: text.nullish(), seconds: count.nullish() }))
			.nullish(),
	}),
	'stats.deleteAll': z.null(),
	'stats.getSettings': z.looseObject({
		ignored: z.array(text).nullish(),
		enabled: flag.nullish(),
		ignored_enabled: flag.nullish(),
		interval_hours: count.nullish(),
	}),
	'stats.updateSettings': z.looseObject({
		ignored: z.array(text).nullish(),
		enabled: flag.nullish(),
		ignored_enabled: flag.nullish(),
		changed: flag,
		interval_hours: count.nullish(),
	}),
	'encryption.getStatus': z.looseObject({
		valid_cert: flag.nullish(),
		valid_chain: flag.nullish(),
		valid_key: flag.nullish(),
		valid_pair: flag.nullish(),
		port_dnscrypt: count.nullish(),
		port_dns_over_quic: count.nullish(),
		port_dns_over_tls: count.nullish(),
		port_https: count.nullish(),
		enabled: flag.nullish(),
		force_https: flag.nullish(),
		private_key_saved: flag.nullish(),
		serve_plain_dns: flag.nullish(),
		server_name: text.nullish(),
	}),
	'dhcp.getStatus': z.looseObject({
		interface_name: text.nullish(),
		leases: z.array(open).nullish(),
		static_leases: z
			.array(
				z.looseObject({
					mac: text.nullish(),
					ip: text.nullish(),
					hostname: text.nullish(),
				}),
			)
			.nullish(),
		enabled: flag.nullish(),
		v4: z
			.looseObject({
				gateway_ip: text.nullish(),
				range_start: text.nullish(),
				range_end: text.nullish(),
				subnet_mask: text.nullish(),
				lease_duration: count.nullish(),
			})
			.nullish(),
		v6: z.looseObject({ lease_duration: count.nullish() }).nullish(),
	}),
	'dhcp.listInterfaces': z.looseObject({
		interfaces: z.array(
			z.looseObject({
				name: text.nullish(),
				hardware_address: text.nullish(),
				flags: text.nullish(),
				gateway_ip: text.nullish(),
				ipv4_addresses: z.array(text).nullish(),
			}),
		),
	}),
	'dhcp.updateSettings': z.looseObject({
		interface_name: text.nullish(),
		leases: z.array(open).nullish(),
		static_leases: z.array(open).nullish(),
		enabled: flag.nullish(),
		v4: z
			.looseObject({
				gateway_ip: text.nullish(),
				range_start: text.nullish(),
				range_end: text.nullish(),
				subnet_mask: text.nullish(),
				lease_duration: count.nullish(),
			})
			.nullish(),
		v6: z
			.looseObject({
				lease_duration: count.nullish(),
				range_start: text.nullish(),
			})
			.nullish(),
		changed: flag,
	}),
	'dhcp.findServers': z.looseObject({
		v4: z.looseObject({
			other_server: z.looseObject({ found: text.nullish() }).nullish(),
			static_ip: z
				.looseObject({ static: text.nullish(), error: text.nullish() })
				.nullish(),
		}),
		v6: z
			.looseObject({
				other_server: z.looseObject({ found: text.nullish() }).nullish(),
			})
			.nullish(),
	}),
	'dhcp.addStaticLease': z.looseObject({
		mac: text.nullish(),
		ip: text.nullish(),
		hostname: text.nullish(),
		changed: flag,
	}),
	'dhcp.removeStaticLease': z.null(),
	'dhcp.updateStaticLease': z.looseObject({
		mac: text.nullish(),
		ip: text.nullish(),
		hostname: text.nullish(),
		changed: flag,
	}),
	'dhcp.deleteAllLeases': z.null(),
	'filtering.getSettings': z.looseObject({
		enabled: flag.nullish(),
		interval_hours: count.nullish(),
		blocklists: count.nullish(),
		allowlists: count.nullish(),
		rules: count.nullish(),
	}),
	'lists.list': z.looseObject({
		lists: z.array(
			z.looseObject({
				list_id: count.nullish(),
				type: text.nullish(),
				name: text.nullish(),
				url: text.nullish(),
				enabled: flag.nullish(),
				rules_count: count.nullish(),
				last_updated: text.nullish(),
			}),
		),
	}),
	'rules.list': z.looseObject({ total: count.nullish(), rules: z.array(text) }),
	'filtering.updateSettings': z.looseObject({
		enabled: flag.nullish(),
		interval_hours: count.nullish(),
		changed: flag,
	}),
	'lists.add': z.looseObject({
		list_id: count.nullish(),
		type: text.nullish(),
		name: text.nullish(),
		url: text.nullish(),
		enabled: flag.nullish(),
		rules_count: count.nullish(),
		last_updated: text.nullish(),
		changed: flag,
	}),
	'lists.delete': z.null(),
	'lists.update': z.looseObject({
		list_id: count.nullish(),
		type: text.nullish(),
		name: text.nullish(),
		url: text.nullish(),
		enabled: flag.nullish(),
		rules_count: count.nullish(),
		last_updated: text.nullish(),
		changed: flag,
	}),
	'lists.refresh': z.looseObject({ updated: count }),
	'rules.add': z.looseObject({
		added: z.array(text).nullish(),
		total: count.nullish(),
		changed: flag,
	}),
	'rules.remove': z.looseObject({
		removed: z.array(text).nullish(),
		total: count.nullish(),
		changed: flag,
	}),
	'filtering.checkDomain': z.looseObject({
		reason: text.nullish(),
		rules: z
			.array(
				z.looseObject({
					text: text.nullish(),
					filter_list_id: count.nullish(),
				}),
			)
			.nullish(),
		service_name: text.nullish(),
	}),
	'safeBrowsing.setEnabled': z.looseObject({
		enabled: flag.nullish(),
		changed: flag,
	}),
	'safeBrowsing.getStatus': z.looseObject({ enabled: flag }),
	'parental.setEnabled': z.looseObject({
		enabled: flag.nullish(),
		changed: flag,
	}),
	'parental.getStatus': z.looseObject({ enabled: flag }),
	'safeSearch.updateSettings': z.looseObject({
		enabled: flag.nullish(),
		bing: flag.nullish(),
		duckduckgo: flag.nullish(),
		ecosia: flag.nullish(),
		google: flag.nullish(),
		pixabay: flag.nullish(),
		yandex: flag.nullish(),
		youtube: flag.nullish(),
		changed: flag,
	}),
	'safeSearch.getSettings': z.looseObject({
		enabled: flag.nullish(),
		bing: flag.nullish(),
		duckduckgo: flag.nullish(),
		ecosia: flag.nullish(),
		google: flag.nullish(),
		pixabay: flag.nullish(),
		yandex: flag.nullish(),
		youtube: flag.nullish(),
	}),
	'clients.list': z.looseObject({
		total: count.nullish(),
		clients: z.array(
			z.looseObject({
				safe_search: z
					.looseObject({
						enabled: flag.nullish(),
						bing: flag.nullish(),
						duckduckgo: flag.nullish(),
						ecosia: flag.nullish(),
						google: flag.nullish(),
						pixabay: flag.nullish(),
						yandex: flag.nullish(),
						youtube: flag.nullish(),
					})
					.nullish(),
				name: text.nullish(),
				ids: z.array(text).nullish(),
				tags: z.array(text).nullish(),
				filtering_enabled: flag.nullish(),
				parental_enabled: flag.nullish(),
				safebrowsing_enabled: flag.nullish(),
				use_global_blocked_services: flag.nullish(),
				use_global_settings: flag.nullish(),
				ignore_querylog: flag.nullish(),
				ignore_statistics: flag.nullish(),
				upstreams_cache_size: count.nullish(),
				upstreams_cache_enabled: flag.nullish(),
				blocked_services: z.array(text).nullish(),
				blocked_services_schedule: z
					.looseObject({
						time_zone: text.nullish(),
						open: z
							.array(
								z.looseObject({
									day: text.nullish(),
									start: text.nullish(),
									end: text.nullish(),
								}),
							)
							.nullish(),
					})
					.nullish(),
				upstreams: z.array(text).nullish(),
			}),
		),
	}),
	'clients.listSeen': z.looseObject({
		total: count.nullish(),
		clients: z.array(
			z.looseObject({
				ip: text.nullish(),
				name: text.nullish(),
				source: text.nullish(),
			}),
		),
	}),
	'clients.add': z.looseObject({
		safe_search: z
			.looseObject({
				enabled: flag.nullish(),
				bing: flag.nullish(),
				duckduckgo: flag.nullish(),
				ecosia: flag.nullish(),
				google: flag.nullish(),
				pixabay: flag.nullish(),
				yandex: flag.nullish(),
				youtube: flag.nullish(),
			})
			.nullish(),
		name: text.nullish(),
		ids: z.array(text).nullish(),
		tags: z.array(text).nullish(),
		filtering_enabled: flag.nullish(),
		parental_enabled: flag.nullish(),
		safebrowsing_enabled: flag.nullish(),
		use_global_blocked_services: flag.nullish(),
		use_global_settings: flag.nullish(),
		ignore_querylog: flag.nullish(),
		ignore_statistics: flag.nullish(),
		upstreams_cache_size: count.nullish(),
		upstreams_cache_enabled: flag.nullish(),
		blocked_services: z.array(text).nullish(),
		blocked_services_schedule: z
			.looseObject({
				time_zone: text.nullish(),
				open: z
					.array(
						z.looseObject({
							day: text.nullish(),
							start: text.nullish(),
							end: text.nullish(),
						}),
					)
					.nullish(),
			})
			.nullish(),
		upstreams: z.array(text).nullish(),
		changed: flag,
	}),
	'clients.delete': z.null(),
	'clients.update': z.looseObject({
		safe_search: z
			.looseObject({
				enabled: flag.nullish(),
				bing: flag.nullish(),
				duckduckgo: flag.nullish(),
				ecosia: flag.nullish(),
				google: flag.nullish(),
				pixabay: flag.nullish(),
				yandex: flag.nullish(),
				youtube: flag.nullish(),
			})
			.nullish(),
		name: text.nullish(),
		ids: z.array(text).nullish(),
		tags: z.array(text).nullish(),
		filtering_enabled: flag.nullish(),
		parental_enabled: flag.nullish(),
		safebrowsing_enabled: flag.nullish(),
		use_global_blocked_services: flag.nullish(),
		use_global_settings: flag.nullish(),
		ignore_querylog: flag.nullish(),
		ignore_statistics: flag.nullish(),
		upstreams_cache_size: count.nullish(),
		upstreams_cache_enabled: flag.nullish(),
		blocked_services: z.array(text).nullish(),
		blocked_services_schedule: z
			.looseObject({
				time_zone: text.nullish(),
				open: z
					.array(
						z.looseObject({
							day: text.nullish(),
							start: text.nullish(),
							end: text.nullish(),
						}),
					)
					.nullish(),
			})
			.nullish(),
		upstreams: z.array(text).nullish(),
		changed: flag,
	}),
	'clients.find': z.looseObject({
		clients: z
			.array(
				z.looseObject({
					asked: text.nullish(),
					has_settings: flag.nullish(),
					disallowed: flag.nullish(),
					safe_search: z
						.looseObject({
							enabled: flag.nullish(),
							bing: flag.nullish(),
							duckduckgo: flag.nullish(),
							ecosia: flag.nullish(),
							google: flag.nullish(),
							pixabay: flag.nullish(),
							yandex: flag.nullish(),
							youtube: flag.nullish(),
						})
						.nullish(),
					name: text.nullish(),
					ids: z.array(text).nullish(),
					tags: z.array(text).nullish(),
					filtering_enabled: flag.nullish(),
					parental_enabled: flag.nullish(),
					safebrowsing_enabled: flag.nullish(),
					use_global_blocked_services: flag.nullish(),
					use_global_settings: flag.nullish(),
					ignore_querylog: flag.nullish(),
					ignore_statistics: flag.nullish(),
					upstreams_cache_size: count.nullish(),
					upstreams_cache_enabled: flag.nullish(),
					blocked_services: z.array(open).nullish(),
					blocked_services_schedule: z
						.looseObject({
							time_zone: text.nullish(),
							open: z.array(open).nullish(),
						})
						.nullish(),
					upstreams: z.array(open).nullish(),
				}),
			)
			.nullish(),
		unreadable: z.array(text).nullish(),
	}),
	'access.getSettings': z.looseObject({
		blocked_hosts: z.array(text).nullish(),
		allowed_clients: z.array(text).nullish(),
		disallowed_clients: z.array(text).nullish(),
	}),
	'access.updateSettings': z.looseObject({
		allowed_clients: z.array(text).nullish(),
		disallowed_clients: z.array(text).nullish(),
		blocked_hosts: z.array(text).nullish(),
		changed: flag,
	}),
	'services.list': z.looseObject({
		total: count.nullish(),
		services: z.array(
			z.looseObject({
				id: text.nullish(),
				name: text.nullish(),
				group: text.nullish(),
				blocked: flag.nullish(),
			}),
		),
	}),
	'services.getBlocked': z.looseObject({
		services: z.array(text).nullish(),
		schedule: z
			.looseObject({
				time_zone: text.nullish(),
				open: z
					.array(
						z.looseObject({
							day: text.nullish(),
							start: text.nullish(),
							end: text.nullish(),
						}),
					)
					.nullish(),
			})
			.nullish(),
	}),
	'services.block': z.looseObject({
		services: z.array(text).nullish(),
		schedule: z
			.looseObject({ time_zone: text.nullish(), open: z.array(open).nullish() })
			.nullish(),
		changed: flag,
	}),
	'services.unblock': z.looseObject({
		services: z.array(text).nullish(),
		schedule: z
			.looseObject({
				time_zone: text.nullish(),
				open: z
					.array(
						z.looseObject({
							day: text.nullish(),
							start: text.nullish(),
							end: text.nullish(),
						}),
					)
					.nullish(),
			})
			.nullish(),
		changed: flag,
	}),
	'services.setSchedule': z.looseObject({
		services: z.array(text).nullish(),
		schedule: z
			.looseObject({
				time_zone: text.nullish(),
				open: z
					.array(
						z.looseObject({
							day: text.nullish(),
							start: text.nullish(),
							end: text.nullish(),
						}),
					)
					.nullish(),
			})
			.nullish(),
		changed: flag,
	}),
	'rewrites.list': z.looseObject({
		enabled: flag.nullish(),
		total: count.nullish(),
		rewrites: z.array(
			z.looseObject({
				domain: text.nullish(),
				answer: text.nullish(),
				enabled: flag.nullish(),
			}),
		),
	}),
	'rewrites.add': z.looseObject({
		domain: text.nullish(),
		answer: text.nullish(),
		enabled: flag.nullish(),
		changed: flag,
	}),
	'rewrites.delete': z.null(),
	'rewrites.setEnabled': z.looseObject({
		enabled: flag.nullish(),
		changed: flag,
	}),
	'rewrites.update': z.looseObject({
		domain: text.nullish(),
		answer: text.nullish(),
		enabled: flag.nullish(),
		changed: flag,
	}),
	'encryption.getAppleProfile': FileOutputSchema,
};
