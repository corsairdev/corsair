import type { Route } from '../transport';

// https://nginxproxymanager.com/guide/
export const routes = {
	'auditLog.list': {
		method: 'GET',
		path: '/api/audit-log',
		query: ['action', 'object_type', 'user_id', 'limit'],
		riskLevel: 'read',
		description:
			'Lists who changed what, newest first. The server gives the last 100 changes only.',
	},
	'auditLog.get': {
		method: 'GET',
		path: '/api/audit-log/{entry_id}',
		riskLevel: 'read',
		description:
			'Reads one change with the values that were saved. Passwords, keys and logins are left out.',
	},
	'logs.listSources': {
		method: 'GET',
		path: '/api/logs/sources',
		riskLevel: 'read',
		description: 'Lists the hosts that have a log.',
	},
	'logs.read': {
		method: 'GET',
		path: '/api/logs/tail',
		query: ['source', 'host_id', 'channel', 'lines', 'contains', 'level'],
		riskLevel: 'read',
		description:
			'Reads the last lines of a log: of the server, of the requests for certificates, or of one host. Those of a host show who visited which page, so treat them as personal data. Logins, tokens, email addresses and the values after a ? are shown as [hidden], but not a secret in a path.',
	},
	'accessLists.list': {
		method: 'GET',
		path: '/api/nginx/access-lists',
		query: ['contains', 'limit', 'offset'],
		riskLevel: 'read',
		description:
			'Lists the access lists, by name, with how many proxy hosts use each.',
	},
	'accessLists.create': {
		method: 'POST',
		path: '/api/nginx/access-lists',
		body: 'json',
		riskLevel: 'write',
		description:
			'Makes an access list, which lets only some people or addresses in. It protects nothing until a proxy host uses it.',
	},
	'accessLists.get': {
		method: 'GET',
		path: '/api/nginx/access-lists/{list_id}',
		riskLevel: 'read',
		description:
			'Reads one access list: its rules in their order, the names of its users, and the proxy hosts that use it. Passwords are never shown.',
	},
	'accessLists.update': {
		method: 'PUT',
		path: '/api/nginx/access-lists/{list_id}',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Changes the name of an access list, or how its users and rules work together. All proxy hosts that use it follow at once.',
	},
	'accessLists.setRules': {
		method: 'PUT',
		path: '/api/nginx/access-lists/{list_id}',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Replaces the address rules of an access list. All proxy hosts that use it follow at once. Without rules and with users, a password alone lets in from everywhere.',
	},
	'accessLists.saveUser': {
		method: 'PUT',
		path: '/api/nginx/access-lists/{list_id}',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Adds a user to an access list, or gives one a new password. The others stay.',
	},
	'accessLists.removeUser': {
		method: 'PUT',
		path: '/api/nginx/access-lists/{list_id}',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Removes a user from an access list. When that was the last one, the address rules alone decide, and NO PASSWORD IS ASKED any more.',
	},
	'accessLists.delete': {
		method: 'DELETE',
		path: '/api/nginx/access-lists/{list_id}',
		query: ['name'],
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes an access list. It is refused while a proxy host uses it, because that host would then be open to everybody.',
	},
	'certificates.list': {
		method: 'GET',
		path: '/api/nginx/certificates',
		query: ['contains', 'expires_within_days', 'limit', 'offset'],
		riskLevel: 'read',
		description:
			'Lists the certificates, by name, with their names, end and the hosts that use them. Keys and logins of DNS providers are never shown.',
	},
	'certificates.request': {
		method: 'POST',
		path: '/api/nginx/certificates',
		body: 'json',
		riskLevel: 'destructive',
		description:
			"Gets a certificate from Let's Encrypt for one or more names, which accepts its terms and gives it the email of the connected user. It takes seconds to minutes, and with dns as long as propagation_seconds says, up to an hour. Hosts with these names are OFFLINE meanwhile. The names become public. Let's Encrypt limits how many you get in a week.",
	},
	'certificates.addCustom': {
		method: 'POST',
		path: '/api/nginx/certificates',
		body: 'json',
		riskLevel: 'write',
		description:
			'Saves a certificate of your own with its key. No host uses it until you choose it there.',
	},
	'certificates.listDnsProviders': {
		method: 'GET',
		path: '/api/nginx/certificates/dns-providers',
		query: ['contains'],
		riskLevel: 'read',
		description:
			'Lists the DNS providers that a certificate can be proven with, and what login each needs.',
	},
	'certificates.get': {
		method: 'GET',
		path: '/api/nginx/certificates/{certificate_id}',
		riskLevel: 'read',
		description: 'Reads one certificate, with the hosts that use it.',
	},
	'certificates.delete': {
		method: 'DELETE',
		path: '/api/nginx/certificates/{certificate_id}',
		query: ['name'],
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Deletes a certificate, and REVOKES it if it is from Let's Encrypt. It is refused while a host uses it.",
	},
	'certificates.renew': {
		method: 'POST',
		path: '/api/nginx/certificates/{certificate_id}/renew',
		riskLevel: 'write',
		description:
			"Renews a certificate of Let's Encrypt now. Nginx Proxy Manager does it by itself in the last 30 days, so this is for when that failed. Each one counts for the weekly limit.",
	},
	'certificates.replaceCustom': {
		method: 'POST',
		path: '/api/nginx/certificates/{certificate_id}/upload',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Puts a new certificate and key in the place of the present ones, for all hosts that use it. The old ones are gone.',
	},
	'proxyHosts.list': {
		method: 'GET',
		path: '/api/nginx/proxy-hosts',
		query: ['contains', 'online', 'limit', 'offset'],
		riskLevel: 'read',
		description:
			'Lists the proxy hosts, by name: which names lead to which server, with their certificate, access list and settings, and whether they are online.',
	},
	'proxyHosts.create': {
		method: 'POST',
		path: '/api/nginx/proxy-hosts',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Makes a server in your network reachable under a name, at once. Without an access list, EVERYBODY WHO REACHES THIS SERVER GETS TO IT. The DNS record of the name is not made here.',
	},
	'proxyHosts.get': {
		method: 'GET',
		path: '/api/nginx/proxy-hosts/{host_id}',
		riskLevel: 'read',
		description:
			'Reads one proxy host with its locations and its own nginx directives. Secrets in these are shown as [hidden].',
	},
	'proxyHosts.update': {
		method: 'PUT',
		path: '/api/nginx/proxy-hosts/{host_id}',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Changes a proxy host. Fields left out stay, a list replaces the present one. When nginx refuses the new values, the old ones are put back.',
	},
	'proxyHosts.saveLocation': {
		method: 'PUT',
		path: '/api/nginx/proxy-hosts/{host_id}',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Sends one path of a proxy host to another server, or changes where it goes. Other paths stay. When neither the path nor the host has an access list, EVERYBODY WHO REACHES THIS SERVER GETS THERE, which needs access_list_id null. When nginx refuses it, such as for a server name that it cannot find, the old values are put back.',
	},
	'proxyHosts.deleteLocation': {
		method: 'PUT',
		path: '/api/nginx/proxy-hosts/{host_id}',
		query: ['everybody'],
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Takes the special rule for one path away, with its own access list and directives. The path then goes where the rest of the host goes, and EVERYBODY gets to it when that has no access list.',
	},
	'proxyHosts.delete': {
		method: 'DELETE',
		path: '/api/nginx/proxy-hosts/{host_id}',
		query: ['domain_name'],
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a proxy host with all its settings, so its names stop working. proxyHosts.disable only takes it offline.',
	},
	'proxyHosts.enable': {
		method: 'POST',
		path: '/api/nginx/proxy-hosts/{host_id}/enable',
		query: ['domain_name', 'everybody'],
		riskLevel: 'destructive',
		description:
			'Puts a proxy host that was switched off online again. Without an access list, EVERYBODY WHO REACHES THIS SERVER GETS TO IT, which needs everybody true.',
	},
	'proxyHosts.disable': {
		method: 'POST',
		path: '/api/nginx/proxy-hosts/{host_id}/disable',
		query: ['domain_name'],
		riskLevel: 'destructive',
		description:
			'Takes a proxy host offline and keeps its settings. Its names then lead to the default page.',
	},
	'redirectionHosts.list': {
		method: 'GET',
		path: '/api/nginx/redirection-hosts',
		query: ['contains', 'limit', 'offset'],
		riskLevel: 'read',
		description:
			'Lists the redirections, by name: which names send visitors where.',
	},
	'redirectionHosts.create': {
		method: 'POST',
		path: '/api/nginx/redirection-hosts',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Sends visitors of one or more names to another site, at once.',
	},
	'redirectionHosts.get': {
		method: 'GET',
		path: '/api/nginx/redirection-hosts/{host_id}',
		riskLevel: 'read',
		description: 'Reads one redirection.',
	},
	'redirectionHosts.update': {
		method: 'PUT',
		path: '/api/nginx/redirection-hosts/{host_id}',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Changes a redirection. Fields left out stay, a list replaces the present one. When nginx refuses the new values, the old ones are put back.',
	},
	'redirectionHosts.delete': {
		method: 'DELETE',
		path: '/api/nginx/redirection-hosts/{host_id}',
		query: ['domain_name'],
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a redirection. redirectionHosts.disable only switches it off.',
	},
	'redirectionHosts.enable': {
		method: 'POST',
		path: '/api/nginx/redirection-hosts/{host_id}/enable',
		query: ['domain_name'],
		riskLevel: 'destructive',
		description: 'Switches a redirection on again.',
	},
	'redirectionHosts.disable': {
		method: 'POST',
		path: '/api/nginx/redirection-hosts/{host_id}/disable',
		query: ['domain_name'],
		riskLevel: 'destructive',
		description: 'Switches a redirection off and keeps its settings.',
	},
	'notFoundHosts.list': {
		method: 'GET',
		path: '/api/nginx/dead-hosts',
		query: ['contains', 'limit', 'offset'],
		riskLevel: 'read',
		description:
			'Lists the 404 hosts, by name. These are names that only show a page saying that nothing is there.',
	},
	'notFoundHosts.create': {
		method: 'POST',
		path: '/api/nginx/dead-hosts',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Makes one or more names show a page saying that nothing is there.',
	},
	'notFoundHosts.get': {
		method: 'GET',
		path: '/api/nginx/dead-hosts/{host_id}',
		riskLevel: 'read',
		description: 'Reads one 404 host.',
	},
	'notFoundHosts.update': {
		method: 'PUT',
		path: '/api/nginx/dead-hosts/{host_id}',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Changes a 404 host. Fields left out stay, a list replaces the present one. When nginx refuses the new values, the old ones are put back.',
	},
	'notFoundHosts.delete': {
		method: 'DELETE',
		path: '/api/nginx/dead-hosts/{host_id}',
		query: ['domain_name'],
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a 404 host. notFoundHosts.disable only switches it off.',
	},
	'notFoundHosts.enable': {
		method: 'POST',
		path: '/api/nginx/dead-hosts/{host_id}/enable',
		query: ['domain_name'],
		riskLevel: 'destructive',
		description: 'Switches a 404 host on again.',
	},
	'notFoundHosts.disable': {
		method: 'POST',
		path: '/api/nginx/dead-hosts/{host_id}/disable',
		query: ['domain_name'],
		riskLevel: 'destructive',
		description:
			'Switches a 404 host off and keeps its settings. Its names then lead to the default page.',
	},
	'streams.list': {
		method: 'GET',
		path: '/api/nginx/streams',
		query: ['contains', 'limit', 'offset'],
		riskLevel: 'read',
		description:
			'Lists the streams, by port: which TCP or UDP ports lead to which server.',
	},
	'streams.create': {
		method: 'POST',
		path: '/api/nginx/streams',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Opens a port and sends all that comes in to a server in your network, at once and WITHOUT A PASSWORD. With Docker, the container also has to publish the port. online says that nginx accepts it, not that the port was free.',
	},
	'streams.get': {
		method: 'GET',
		path: '/api/nginx/streams/{stream_id}',
		riskLevel: 'read',
		description: 'Reads one stream.',
	},
	'streams.update': {
		method: 'PUT',
		path: '/api/nginx/streams/{stream_id}',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Changes a stream. Fields left out stay. When nginx refuses the new values, the old ones are put back.',
	},
	'streams.delete': {
		method: 'DELETE',
		path: '/api/nginx/streams/{stream_id}',
		query: ['incoming_port'],
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a stream, so its port closes. streams.disable only closes it.',
	},
	'streams.enable': {
		method: 'POST',
		path: '/api/nginx/streams/{stream_id}/enable',
		query: ['incoming_port'],
		riskLevel: 'destructive',
		description:
			'Opens the port of a stream again, for everybody who reaches this server and WITHOUT A PASSWORD.',
	},
	'streams.disable': {
		method: 'POST',
		path: '/api/nginx/streams/{stream_id}/disable',
		query: ['incoming_port'],
		riskLevel: 'destructive',
		description: 'Closes the port of a stream and keeps its settings.',
	},
	'server.getCounts': {
		method: 'GET',
		path: '/api/reports/hosts',
		riskLevel: 'read',
		description: 'Counts the proxy hosts, redirections, streams and 404 hosts.',
	},
	'server.getVersion': {
		method: 'GET',
		path: '/api/version/check',
		riskLevel: 'read',
		description:
			'Reads the version of Nginx Proxy Manager, and whether there is a newer one. The server asks GitHub for that.',
	},
	'users.list': {
		method: 'GET',
		path: '/api/users',
		query: ['contains', 'limit', 'offset'],
		riskLevel: 'read',
		description:
			'Lists the users of Nginx Proxy Manager, by name, with their role and permissions.',
	},
	'users.get': {
		method: 'GET',
		path: '/api/users/{user_id}',
		riskLevel: 'read',
		description:
			'Reads one user, and whether the sign-in asks for a second factor.',
	},
	'users.update': {
		method: 'PUT',
		path: '/api/users/{user_id}',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Changes the name, email or role of a user, or shuts the user out. Fields left out stay. An admin can do everything. A user who is switched off is out at once.',
	},
	'users.delete': {
		method: 'DELETE',
		path: '/api/users/{user_id}',
		query: ['email'],
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a user, who is out at once. The last admin besides the user of Corsair stays. The hosts and certificates of this user stay and go on working.',
	},
	'users.setPermissions': {
		method: 'PUT',
		path: '/api/users/{user_id}/permissions',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Changes what a user may see and change. Fields left out stay. It only counts for users who are not admins.',
	},
	'defaultSite.get': {
		method: 'GET',
		path: '/api/settings/default-site',
		riskLevel: 'read',
		description: 'Reads what visitors see at a name that no host has.',
	},
	'defaultSite.set': {
		method: 'PUT',
		path: '/api/settings/default-site',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Changes what visitors see at a name that no host has: a page, an error, a redirection or HTML of your own.',
	},
	'account.get': {
		method: 'GET',
		path: '/api/users/me',
		riskLevel: 'read',
		description:
			'Reads which user is connected and what this user may do. Start here when something is refused.',
	},
} as const satisfies Record<string, Route>;
