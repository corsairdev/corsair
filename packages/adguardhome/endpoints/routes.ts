import type { Route } from '../transport';

// https://github.com/AdguardTeam/AdGuardHome/tree/master/openapi
export const routes = {
	'server.getStatus': {
		method: 'GET',
		path: '/control/status',
		riskLevel: 'read',
		description:
			'Reads whether AdGuard Home is running and protecting, how long a pause still lasts, its version, addresses and ports.',
	},
	'dns.getSettings': {
		method: 'GET',
		path: '/control/dns_info',
		riskLevel: 'read',
		description:
			'Reads the DNS settings: upstream servers, blocking mode, cache, rate limit, DNSSEC and more. Logins, paths and secrets in the address of an upstream are hidden.',
	},
	'dns.updateSettings': {
		method: 'POST',
		path: '/control/dns_config',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Changes the DNS settings for the whole network. Fields left out stay, a list replaces the present one. New upstream servers are tried first, and one that does not answer is refused. So is AdGuard Home itself, and a server that asks it, such as a router that uses it: names would go round in a circle and NOBODY COULD OPEN ANYTHING. The new ones are tried again afterwards. When they do not answer, the plugin tries to put the settings from before back, and says whether that worked.',
	},
	'protection.enable': {
		method: 'POST',
		path: '/control/protection',
		riskLevel: 'destructive',
		description:
			'Switches protection on for the whole network and ends a pause.',
	},
	'protection.disable': {
		method: 'POST',
		path: '/control/protection',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Switches protection off for the whole network, for a number of seconds or until it is switched on again. Meanwhile no list, rule, blocked service, safe browsing or parental control works.',
	},
	'dns.clearCache': {
		method: 'POST',
		path: '/control/cache_clear',
		empty: true,
		riskLevel: 'write',
		description:
			'Empties the DNS cache, so that every name is asked again upstream.',
	},
	'dns.testUpstreams': {
		method: 'POST',
		path: '/control/test_upstream_dns',
		body: 'json',
		riskLevel: 'write',
		description:
			'Sends a test query from the server to upstream DNS servers and tells which answer. It changes no setting. One that is silent takes up to the timeout of the settings, and other calls wait meanwhile.',
	},
	'server.checkForUpdate': {
		method: 'POST',
		path: '/control/version.json',
		riskLevel: 'read',
		description:
			'Asks AdGuard whether there is a newer version. Where updates are done from outside, as in Docker, it only says so.',
	},
	'queries.list': {
		method: 'GET',
		path: '/control/querylog',
		query: ['search', 'reason', 'older_than', 'limit'],
		riskLevel: 'read',
		description:
			'Lists DNS queries, newest first: who asked for which name, when, and what was done with it. It shows which sites each person on the network visits, so treat it as personal data.',
	},
	'queries.deleteAll': {
		method: 'POST',
		path: '/control/querylog_clear',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes the whole query log.',
	},
	'queries.getSettings': {
		method: 'GET',
		path: '/control/querylog/config',
		riskLevel: 'read',
		description:
			'Reads whether queries are logged, for how long, and which names are left out.',
	},
	'queries.updateSettings': {
		method: 'PUT',
		path: '/control/querylog/config/update',
		body: 'json',
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Changes whether queries are logged, for how long, and which names are left out. Fields left out stay. A SHORTER TIME DELETES older queries.',
	},
	'stats.get': {
		method: 'GET',
		path: '/control/stats',
		query: ['recent_hours', 'top'],
		riskLevel: 'read',
		description:
			'Counts queries and blocked queries, and ranks the names, clients and upstream servers with the most. It shows what the network does, so treat it as personal data.',
	},
	'stats.deleteAll': {
		method: 'POST',
		path: '/control/stats_reset',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes all statistics.',
	},
	'stats.getSettings': {
		method: 'GET',
		path: '/control/stats/config',
		riskLevel: 'read',
		description:
			'Reads whether statistics are kept, for how long, and which names are left out.',
	},
	'stats.updateSettings': {
		method: 'PUT',
		path: '/control/stats/config/update',
		body: 'json',
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Changes whether statistics are kept, for how long, and which names are left out. Fields left out stay. A SHORTER TIME DELETES older statistics.',
	},
	'encryption.getStatus': {
		method: 'GET',
		path: '/control/tls/status',
		riskLevel: 'read',
		description:
			'Reads whether encrypted DNS and HTTPS are on, their ports, and whether the certificate is good and until when. The key stays on the server.',
	},
	'dhcp.getStatus': {
		method: 'GET',
		path: '/control/dhcp/status',
		riskLevel: 'read',
		description:
			'Reads the settings of the DHCP server, the addresses it has given out and the fixed ones.',
	},
	'dhcp.listInterfaces': {
		method: 'GET',
		path: '/control/dhcp/interfaces',
		riskLevel: 'read',
		description:
			'Lists the network interfaces of the server with their addresses.',
	},
	'dhcp.updateSettings': {
		method: 'POST',
		path: '/control/dhcp/set_config',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Switches the DHCP server on or off, or changes its interface, range or lease time. Fields left out stay, but fixed addresses that are not in a new network are LOST FOR GOOD, which needs drop_static_leases true. When the server cannot start, the plugin tries to put the settings from before back, and says whether that worked. Switched off, devices lose their network when no other DHCP server runs.',
	},
	'dhcp.findServers': {
		method: 'POST',
		path: '/control/dhcp/find_active_dhcp',
		body: 'json',
		riskLevel: 'write',
		description:
			'Searches the network of an interface for another DHCP server, by asking for an address. It takes some seconds and changes no setting.',
	},
	'dhcp.addStaticLease': {
		method: 'POST',
		path: '/control/dhcp/add_static_lease',
		body: 'json',
		riskLevel: 'destructive',
		description: 'Ties a MAC address to a fixed IP address.',
	},
	'dhcp.removeStaticLease': {
		method: 'POST',
		path: '/control/dhcp/remove_static_lease',
		body: 'json',
		empty: true,
		riskLevel: 'destructive',
		description:
			'Removes a fixed address. The device gets one from the range at its next lease.',
	},
	'dhcp.updateStaticLease': {
		method: 'POST',
		path: '/control/dhcp/update_static_lease',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Changes the IP address or the name of a fixed address. Fields left out stay.',
	},
	'dhcp.deleteAllLeases': {
		method: 'POST',
		path: '/control/dhcp/reset_leases',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Forgets every address that was given out, and ALL FIXED ONES too. Devices keep theirs until they ask again, so two can end up with the same one.',
	},
	'filtering.getSettings': {
		method: 'GET',
		path: '/control/filtering/status',
		riskLevel: 'read',
		description:
			'Reads whether filtering by lists and rules is on, how often lists are updated, and how many lists and rules there are.',
	},
	'lists.list': {
		method: 'GET',
		path: '/control/filtering/status',
		query: ['type'],
		riskLevel: 'read',
		description:
			'Lists the subscribed blocklists and allowlists, with how many rules each has and when it was last updated. Logins and secrets in an address are hidden, but not a secret in its path.',
	},
	'rules.list': {
		method: 'GET',
		path: '/control/filtering/status',
		query: ['contains', 'offset', 'limit'],
		riskLevel: 'read',
		description: 'Lists your own filter rules, in their order.',
	},
	'filtering.updateSettings': {
		method: 'POST',
		path: '/control/filtering/config',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Switches filtering by lists and rules on or off for the whole network, or changes how often lists are updated. Fields left out stay.',
	},
	'lists.add': {
		method: 'POST',
		path: '/control/filtering/add_url',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Subscribes to a blocklist or an allowlist. The server reads it at once, and it works for the whole network from then on.',
	},
	'lists.delete': {
		method: 'POST',
		path: '/control/filtering/remove_url',
		body: 'json',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Unsubscribes from a list. Its rules stop working at once. lists.update with enabled false only switches it off.',
	},
	'lists.update': {
		method: 'POST',
		path: '/control/filtering/set_url',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Switches a list on or off, renames it or gives it another address. Fields left out stay.',
	},
	'lists.refresh': {
		method: 'POST',
		path: '/control/filtering/refresh',
		body: 'json',
		riskLevel: 'write',
		description:
			'Reads all lists of one kind that are on again, without waiting for their time. Many big lists can take minutes.',
	},
	'rules.add': {
		method: 'POST',
		path: '/control/filtering/set_rules',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Adds filter rules of your own, to block or allow domains. They work within a second for the whole network, or for the clients they name.',
	},
	'rules.remove': {
		method: 'POST',
		path: '/control/filtering/set_rules',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Removes filter rules of your own. They stop working within a second.',
	},
	'filtering.checkDomain': {
		method: 'GET',
		path: '/control/filtering/check_host',
		query: ['name', 'client', 'qtype'],
		riskLevel: 'read',
		description:
			'Tells what AdGuard Home would do with a domain, for the whole network or for one client, and which rule, list or service decides it. It answers as if protection and filtering were on.',
	},
	'safeBrowsing.setEnabled': {
		method: 'PUT',
		path: '/control/safebrowsing',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Switches the block of known malware and phishing sites on or off for the whole network.',
	},
	'safeBrowsing.getStatus': {
		method: 'GET',
		path: '/control/safebrowsing/status',
		riskLevel: 'read',
		description: 'Reads whether known malware and phishing sites are blocked.',
	},
	'parental.setEnabled': {
		method: 'PUT',
		path: '/control/parental',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Switches the block of adult sites on or off for the whole network.',
	},
	'parental.getStatus': {
		method: 'GET',
		path: '/control/parental/status',
		riskLevel: 'read',
		description: 'Reads whether adult sites are blocked.',
	},
	'safeSearch.updateSettings': {
		method: 'PUT',
		path: '/control/safesearch/settings',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Switches safe search on or off for the whole network, or for single search engines. Fields left out stay.',
	},
	'safeSearch.getSettings': {
		method: 'GET',
		path: '/control/safesearch/status',
		riskLevel: 'read',
		description: 'Reads for which search engines safe search is enforced.',
	},
	'clients.list': {
		method: 'GET',
		path: '/control/clients',
		query: ['contains', 'offset', 'limit'],
		riskLevel: 'read',
		description:
			'Lists the clients that have a name and settings of their own.',
	},
	'clients.listSeen': {
		method: 'GET',
		path: '/control/clients',
		query: ['contains', 'offset', 'limit'],
		riskLevel: 'read',
		description:
			'Lists other devices that AdGuard Home knows from their queries, from DHCP or from the network, without settings of their own. They are personal data.',
	},
	'clients.add': {
		method: 'POST',
		path: '/control/clients/add',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Gives a device a name, and settings of its own if you want: filtering, safe search, blocked services or upstream servers.',
	},
	'clients.delete': {
		method: 'POST',
		path: '/control/clients/delete',
		body: 'json',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Forgets a client with its name and settings. The settings of the whole network then hold for it.',
	},
	'clients.update': {
		method: 'POST',
		path: '/control/clients/update',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Changes the name, addresses, tags or settings of a client. Fields left out stay.',
	},
	'clients.find': {
		method: 'POST',
		path: '/control/clients/search',
		body: 'json',
		riskLevel: 'read',
		description:
			'Looks up clients by IP address, subnet, MAC address or ClientID, with their settings and whether they are shut out.',
	},
	'access.getSettings': {
		method: 'GET',
		path: '/control/access/list',
		riskLevel: 'read',
		description:
			'Reads which clients may use the DNS server, which may not, and which names nobody may ask for.',
	},
	'access.updateSettings': {
		method: 'POST',
		path: '/control/access/set',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Changes which clients may use the DNS server and which names nobody may ask for. As soon as allowed_clients holds one, ALL OTHERS ARE SHUT OUT. Emptied, EVERYBODY who reaches the server may use it, except disallowed_clients. A list replaces the present one, and fields left out stay.',
	},
	'services.list': {
		method: 'GET',
		path: '/control/blocked_services/all',
		query: ['contains', 'blocked'],
		riskLevel: 'read',
		description:
			'Lists the services that can be blocked with one switch, such as TikTok, YouTube or Steam, and whether each is blocked now.',
	},
	'services.getBlocked': {
		method: 'GET',
		path: '/control/blocked_services/get',
		riskLevel: 'read',
		description:
			'Reads which services are blocked for the whole network, and the times at which they are open.',
	},
	'services.block': {
		method: 'PUT',
		path: '/control/blocked_services/update',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Blocks services for the whole network, next to those that are blocked already.',
	},
	'services.unblock': {
		method: 'PUT',
		path: '/control/blocked_services/update',
		body: 'json',
		riskLevel: 'destructive',
		description: 'Opens blocked services again for the whole network.',
	},
	'services.setSchedule': {
		method: 'PUT',
		path: '/control/blocked_services/update',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Sets the times at which blocked services are open, in the place of the present ones. Outside of these times they stay blocked.',
	},
	'rewrites.list': {
		method: 'GET',
		path: '/control/rewrite/list',
		query: ['contains', 'offset', 'limit'],
		riskLevel: 'read',
		description:
			'Lists the DNS rewrites, which are your own answers for names in your network, and whether they are on.',
	},
	'rewrites.add': {
		method: 'POST',
		path: '/control/rewrite/add',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Adds a DNS rewrite, so that a name leads to an address or follows another name, for the whole network.',
	},
	'rewrites.delete': {
		method: 'POST',
		path: '/control/rewrite/delete',
		body: 'json',
		empty: true,
		riskLevel: 'destructive',
		description:
			'Deletes a DNS rewrite. rewrites.update with enabled false only switches it off.',
	},
	'rewrites.setEnabled': {
		method: 'PUT',
		path: '/control/rewrite/settings/update',
		body: 'json',
		riskLevel: 'destructive',
		description: 'Switches all DNS rewrites on or off at once.',
	},
	'rewrites.update': {
		method: 'PUT',
		path: '/control/rewrite/update',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Changes the name or the answer of a DNS rewrite, or switches it on or off. Fields left out stay.',
	},
	'encryption.getAppleProfile': {
		method: 'GET',
		path: '/apple/{type}.mobileconfig',
		query: ['host', 'client_id'],
		reply: 'file',
		accept: '*/*',
		riskLevel: 'read',
		description:
			'Gives a profile that makes an iPhone, iPad or Mac use this DNS server encrypted wherever it is. Open the file on the device to install it.',
	},
} as const satisfies Record<string, Route>;
