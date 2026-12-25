import type { Route } from '../transport';

// https://docs.pi-hole.net/api/
export const routes = {
	'blocking.get': {
		method: 'GET',
		path: '/dns/blocking',
		riskLevel: 'read',
		description:
			'Reads whether Pi-hole is blocking now, and the seconds until that changes by itself.',
	},
	'blocking.enable': {
		method: 'POST',
		path: '/dns/blocking',
		riskLevel: 'destructive',
		description:
			'Switches blocking on for the whole network and stops a running timer.',
	},
	'blocking.disable': {
		method: 'POST',
		path: '/dns/blocking',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Switches blocking off for the whole network, for a number of seconds or until it is switched on again. A restart of Pi-hole ends such a pause: before FTL 6.9.1 blocking then stays OFF, from 6.9.1 on it is back at once. So the operations here that restart Pi-hole are refused until the time is over.',
	},
	'domains.list': {
		method: 'GET',
		path: '/domains',
		query: ['type', 'kind', 'contains', 'offset', 'limit'],
		riskLevel: 'read',
		description:
			'Lists your own allowed and denied domains and regular expressions.',
	},
	'domains.add': {
		method: 'POST',
		path: '/domains/{type}/{kind}',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Adds domains or regular expressions to the allowed or the denied ones. It works within a second for every client in the groups.',
	},
	'domains.update': {
		method: 'PUT',
		path: '/domains/{type}/{kind}/{domain}',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Switches a domain rule on or off, or changes its comment or groups. Fields left out stay.',
	},
	'domains.move': {
		method: 'PUT',
		path: '/domains/{type}/{kind}/{domain}',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Moves a domain rule from allowed to denied, or back. Its comment and groups stay. It stays on or off as it was. One that is on and moves to allowed is open within a second for everybody in its groups.',
	},
	'domains.delete': {
		method: 'DELETE',
		path: '/domains/{type}/{kind}/{domain}',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a domain rule with its comment and groups. domains.update with enabled false only switches it off.',
	},
	'lists.list': {
		method: 'GET',
		path: '/lists',
		query: ['type'],
		riskLevel: 'read',
		description:
			'Lists the subscribed blocklists and allowlists, with how many domains each has and when it was last read. Passwords and tokens in an address are hidden, but not a secret in its path.',
	},
	'lists.add': {
		method: 'POST',
		path: '/lists',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Subscribes to blocklists or allowlists. They work after gravity.update has read them.',
	},
	'lists.update': {
		method: 'PUT',
		path: '/lists/{listId}',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Switches a list on or off, or changes its comment or groups. Fields left out stay. The address cannot be changed.',
	},
	'lists.delete': {
		method: 'DELETE',
		path: '/lists/{listId}',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Unsubscribes from a list. Within a second its domains are no longer blocked or allowed. An address that is gone has to be added again with lists.add and read by gravity.update. lists.update with enabled false only switches it off.',
	},
	'groups.list': {
		method: 'GET',
		path: '/groups',
		riskLevel: 'read',
		description: 'Lists the groups that tie clients to domain rules and lists.',
	},
	'groups.add': {
		method: 'POST',
		path: '/groups',
		body: 'json',
		riskLevel: 'write',
		description:
			'Makes a group. It does nothing until clients and rules are in it.',
	},
	'groups.update': {
		method: 'PUT',
		path: '/groups/{name}',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Renames a group, switches it on or off, or changes its comment. Fields left out stay. With the group off, nothing is blocked for a client that has no other group that is on. Default cannot be switched off here.',
	},
	'groups.delete': {
		method: 'DELETE',
		path: '/groups/{name}',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a group. Rules and lists that were in no other group then apply to nobody. Refused while a client has no other group that is on, because nothing would be blocked for it any more.',
	},
	'clients.list': {
		method: 'GET',
		path: '/clients',
		riskLevel: 'read',
		description:
			'Lists the clients that have groups of their own. All others are in the group Default.',
	},
	'clients.add': {
		method: 'POST',
		path: '/clients',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Gives clients groups of their own, by IP address, subnet, MAC address, host name or interface.',
	},
	'clients.listUnconfigured': {
		method: 'GET',
		path: '/clients/_suggestions',
		query: ['count'],
		riskLevel: 'read',
		description:
			'Lists devices that Pi-hole has seen and that have no groups of their own yet.',
	},
	'clients.update': {
		method: 'PUT',
		path: '/clients/{client}',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Changes the groups or the comment of a client. Fields left out stay.',
	},
	'clients.delete': {
		method: 'DELETE',
		path: '/clients/{client}',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Forgets a client with its comment and groups. It falls back to the group Default.',
	},
	'search.domain': {
		method: 'GET',
		path: '/search/{domain}',
		query: ['partial', 'N'],
		riskLevel: 'read',
		description:
			'Finds which domain rules and lists hold a domain, to see why it is blocked or allowed. Passwords and tokens in the address of a list are hidden, but not a secret in its path.',
	},
	'queries.list': {
		method: 'GET',
		path: '/queries',
		query: [
			'from',
			'until',
			'domain',
			'client_ip',
			'client_name',
			'upstream',
			'type',
			'status',
			'reply',
			'dnssec',
			'disk',
			'length',
			'start',
			'cursor',
		],
		riskLevel: 'read',
		description:
			'Lists DNS queries, newest first: who asked for which domain, when, and what Pi-hole did. It shows which sites each person on the network visits, so treat it as personal data.',
	},
	'queries.listSuggestions': {
		method: 'GET',
		path: '/queries/suggestions',
		riskLevel: 'read',
		description:
			'Lists the domains, clients, upstreams, types and statuses to filter queries by.',
	},
	'stats.summary': {
		method: 'GET',
		path: '/stats/summary',
		query: ['from', 'until'],
		riskLevel: 'read',
		description:
			'Counts the queries, blocked queries, domains and clients of the last 24 hours or of a period.',
	},
	'stats.topDomains': {
		method: 'GET',
		path: '/stats/top_domains',
		query: ['blocked', 'count', 'from', 'until'],
		riskLevel: 'read',
		description: 'Ranks the domains asked for most, allowed or blocked.',
	},
	'stats.topClients': {
		method: 'GET',
		path: '/stats/top_clients',
		query: ['blocked', 'count', 'from', 'until'],
		riskLevel: 'read',
		description:
			'Ranks the clients that asked most, or were blocked most. It shows how much each device on the network does, so treat it as personal data.',
	},
	'stats.upstreams': {
		method: 'GET',
		path: '/stats/upstreams',
		query: ['from', 'until'],
		riskLevel: 'read',
		description:
			'Counts the queries answered by each upstream server, by the cache and by the blocklist.',
	},
	'stats.queryTypes': {
		method: 'GET',
		path: '/stats/query_types',
		query: ['from', 'until'],
		riskLevel: 'read',
		description: 'Counts the queries by type, such as A, AAAA and HTTPS.',
	},
	'stats.recentlyBlocked': {
		method: 'GET',
		path: '/stats/recent_blocked',
		query: ['count'],
		riskLevel: 'read',
		description: 'Lists the domains blocked last, the newest first.',
	},
	'history.get': {
		method: 'GET',
		path: '/history',
		query: ['from', 'until'],
		riskLevel: 'read',
		description:
			'Follows the number of queries over time, in slots of ten minutes: all, cached, blocked and forwarded.',
	},
	'history.byClient': {
		method: 'GET',
		path: '/history/clients',
		query: ['from', 'until', 'N'],
		riskLevel: 'read',
		description:
			'Follows the number of queries of each client over time, in slots of ten minutes. It shows when each device on the network is in use, so treat it as personal data.',
	},
	'dhcp.listLeases': {
		method: 'GET',
		path: '/dhcp/leases',
		riskLevel: 'read',
		description:
			'Lists the addresses that the DHCP server of Pi-hole has given out now.',
	},
	'dhcp.deleteLease': {
		method: 'DELETE',
		path: '/dhcp/leases/{ip}',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Takes back the lease of an address. The device keeps using it until it asks again.',
	},
	'dhcp.updateSettings': {
		method: 'PATCH',
		path: '/config',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Switches the DHCP server on or off, or changes its range, router or lease time. Fields left out stay. Switched off, devices lose their network when no other DHCP server runs.',
	},
	'dns.updateSettings': {
		method: 'PATCH',
		path: '/config',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Changes how Pi-hole answers DNS queries: query log, DNSSEC, blocking mode, rate limit, cache and more. Fields left out stay.',
	},
	'settings.setPrivacyLevel': {
		method: 'PATCH',
		path: '/config',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Sets how much the query log and the statistics keep: everything, no domains, no clients either, or nothing. A lower level than now starts recording what people visit.',
	},
	'dhcp.addStaticLease': {
		method: 'PUT',
		path: '/config/dhcp/hosts',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Ties a MAC address to a fixed IP address, a host name or both.',
	},
	'dhcp.removeStaticLease': {
		method: 'DELETE',
		path: '/config/dhcp/hosts/{entry}',
		empty: true,
		riskLevel: 'destructive',
		description:
			'Removes a fixed address. The device gets one from the range at its next lease.',
	},
	'dns.addRecord': {
		method: 'PUT',
		path: '/config/dns/hosts',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Adds a local DNS record, so that a name leads to an address in your network.',
	},
	'dns.removeRecord': {
		method: 'DELETE',
		path: '/config/dns/hosts/{entry}',
		empty: true,
		riskLevel: 'destructive',
		description: 'Removes a local DNS record.',
	},
	'dns.addCname': {
		method: 'PUT',
		path: '/config/dns/cnameRecords',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Adds a local CNAME record, so that a name follows another name that Pi-hole knows itself.',
	},
	'dns.removeCname': {
		method: 'DELETE',
		path: '/config/dns/cnameRecords/{entry}',
		empty: true,
		riskLevel: 'destructive',
		description: 'Removes a local CNAME record.',
	},
	'dns.addUpstream': {
		method: 'PUT',
		path: '/config/dns/upstreams',
		body: 'json',
		riskLevel: 'destructive',
		description: 'Adds an upstream DNS server that Pi-hole asks.',
	},
	'dns.removeUpstream': {
		method: 'DELETE',
		path: '/config/dns/upstreams/{entry}',
		empty: true,
		riskLevel: 'destructive',
		description: 'Removes an upstream DNS server. The last one stays.',
	},
	'dns.restart': {
		method: 'POST',
		path: '/action/restartdns',
		riskLevel: 'destructive',
		description:
			'Restarts the DNS server. Names are not resolved for a second or two.',
	},
	'gravity.update': {
		method: 'POST',
		path: '/action/gravity',
		reply: 'text',
		accept: 'text/plain',
		riskLevel: 'destructive',
		description:
			'Reads all subscribed lists again and rebuilds the blocking database. Big lists can take minutes.',
	},
	'network.listDevices': {
		method: 'GET',
		path: '/network/devices',
		query: ['max_devices', 'max_addresses'],
		riskLevel: 'read',
		description:
			'Lists devices seen on the network, with their addresses, names, vendor and last query.',
	},
	'network.deleteDevice': {
		method: 'DELETE',
		path: '/network/devices/{deviceId}',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Forgets a device with its known addresses. It comes back when it is seen again.',
	},
	'network.forgetAll': {
		method: 'POST',
		path: '/action/flush/network',
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Forgets every device in the network table, with first and last sight.',
	},
	'network.getGateway': {
		method: 'GET',
		path: '/network/gateway',
		riskLevel: 'read',
		description: 'Reads the gateway that the server of Pi-hole uses.',
	},
	'network.listInterfaces': {
		method: 'GET',
		path: '/network/interfaces',
		riskLevel: 'read',
		description:
			'Lists the network interfaces of the server with their addresses and traffic.',
	},
	'network.listRoutes': {
		method: 'GET',
		path: '/network/routes',
		riskLevel: 'read',
		description: 'Lists the routing table of the server.',
	},
	'logs.read': {
		method: 'GET',
		path: '/logs/{log}',
		query: ['nextID'],
		riskLevel: 'read',
		description:
			'Reads the newest lines of a log: the DNS server, FTL or the web server. The log of the DNS server holds every query with the device that asked, so treat it as personal data.',
	},
	'logs.flush': {
		method: 'POST',
		path: '/action/flush/logs',
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Empties the DNS log and deletes the queries of the last 24 hours, also from the long-term database. Before FTL 6.8 it deletes every stored query.',
	},
	'messages.list': {
		method: 'GET',
		path: '/info/messages',
		riskLevel: 'read',
		description:
			'Lists the warnings of Pi-hole, such as a list that cannot be read or a full disk.',
	},
	'messages.count': {
		method: 'GET',
		path: '/info/messages/count',
		riskLevel: 'read',
		description: 'Counts the warnings of Pi-hole.',
	},
	'messages.delete': {
		method: 'DELETE',
		path: '/info/messages/{messageId}',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes a warning. Its cause stays, so it can come back.',
	},
	'system.getVersion': {
		method: 'GET',
		path: '/info/version',
		riskLevel: 'read',
		description: 'Reads the installed versions of Pi-hole and the newest ones.',
	},
	'system.getLoad': {
		method: 'GET',
		path: '/info/system',
		riskLevel: 'read',
		description:
			'Reads uptime, memory, processor load and processes of the server.',
	},
	'system.getHost': {
		method: 'GET',
		path: '/info/host',
		riskLevel: 'read',
		description: 'Reads the name, model and operating system of the server.',
	},
	'system.getTemperature': {
		method: 'GET',
		path: '/info/sensors',
		riskLevel: 'read',
		description: 'Reads the temperature sensors of the server.',
	},
	'system.getStatus': {
		method: 'GET',
		path: '/info/ftl',
		riskLevel: 'read',
		description:
			'Reads the state of the Pi-hole engine: lists, groups, privacy level, uptime and load.',
	},
	'system.getDatabase': {
		method: 'GET',
		path: '/info/database',
		riskLevel: 'read',
		description:
			'Reads the size of the long-term query database and how far back it goes.',
	},
	'system.getMetrics': {
		method: 'GET',
		path: '/info/metrics',
		riskLevel: 'read',
		description:
			'Reads counters of the DNS cache, of the replies and of the DHCP server.',
	},
	'settings.get': {
		method: 'GET',
		path: '/config/{section}',
		riskLevel: 'read',
		description:
			'Reads the settings of one section, such as dns with the upstreams and local records, or dhcp with the fixed addresses.',
	},
} as const satisfies Record<string, Route>;
