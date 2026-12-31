import type { Route } from '../transport';

// https://docs.vast.ai/api-reference/introduction
export const routes = {
	'instances.listSshKeys': {
		method: 'GET',
		path: 'https://console.vast.ai/api/v0/instances/{id}/ssh/',
		riskLevel: 'read',
		description: 'List the SSH keys that can sign in to an instance.',
	},
	'instances.addSshKey': {
		method: 'POST',
		path: 'https://console.vast.ai/api/v0/instances/{id}/ssh/',
		body: 'json',
		riskLevel: 'destructive',
		description: 'Let a public SSH key sign in to an instance.',
	},
	'files.copy': {
		method: 'PUT',
		path: 'https://console.vast.ai/api/v0/commands/copy_direct/',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Copy a folder from one instance to another. Files with the same name at the target can be replaced.',
	},
	'files.cancelCopy': {
		method: 'DELETE',
		path: 'https://console.vast.ai/api/v0/commands/copy_direct/',
		body: 'json',
		riskLevel: 'destructive',
		description: 'Stop a copy to an instance. The files can be half there.',
	},
	'machines.cancelMaintenance': {
		method: 'PUT',
		path: 'https://console.vast.ai/api/v0/machines/{machine_id}/cancel_maint/',
		riskLevel: 'destructive',
		description: 'For hosts: cancel the planned maintenance of a machine.',
	},
	'files.copyCloud': {
		method: 'POST',
		path: 'https://console.vast.ai/api/v0/commands/rclone/',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Copy files between an instance and your cloud storage. Files with the same name at the target can be replaced, and traffic can cost money.',
	},
	'files.cancelCloudCopy': {
		method: 'DELETE',
		path: 'https://console.vast.ai/api/v0/commands/rclone/',
		body: 'json',
		riskLevel: 'destructive',
		description:
			"Stop a copy with cloud storage. It can't go on later, only start again.",
	},
	'instances.changeBid': {
		method: 'PUT',
		path: 'https://console.vast.ai/api/v0/instances/bid_price/{id}/',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Change what you bid for an interruptible instance, in dollars an hour. A higher bid costs more. With a lower one the instance can be paused.',
	},
	'machines.cleanUp': {
		method: 'PUT',
		path: 'https://console.vast.ai/api/v0/machines/{machine_id}/cleanup/',
		body: 'json',
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"For hosts: remove the expired rentals of a machine to free its disk. This can't be undone.",
	},
	'apiKeys.list': {
		method: 'GET',
		path: 'https://console.vast.ai/api/v0/auth/apikeys/',
		riskLevel: 'read',
		description:
			'List the API keys of the account. The keys themselves are not in the answer.',
	},
	'workergroups.list': {
		method: 'GET',
		path: 'https://console.vast.ai/api/v0/workergroups/',
		riskLevel: 'read',
		description: 'List the workergroups of the endpoints.',
	},
	'workergroups.create': {
		method: 'POST',
		path: 'https://console.vast.ai/api/v0/workergroups/',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Add a workergroup to an endpoint. Vast.ai then rents workers for it, and they cost money. Make the endpoint first with endpoints.create, which sets the limits on workers.',
	},
	'endpoints.list': {
		method: 'GET',
		path: 'https://console.vast.ai/api/v0/endptjobs/',
		riskLevel: 'read',
		description: 'List the serverless endpoints with their scaling settings.',
	},
	'endpoints.create': {
		method: 'POST',
		path: 'https://console.vast.ai/api/v0/endptjobs/',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Create a serverless endpoint. Once it has a workergroup, Vast.ai rents workers for it, and they cost money. Left out, cold_mult is 3, so Vast.ai keeps about three times the capacity the load needs, or more with min_cold_load. Only max_workers limits the number.',
	},
	'envVars.list': {
		method: 'GET',
		path: 'https://console.vast.ai/api/v0/secrets/',
		riskLevel: 'read',
		description:
			"List the names of the account's environment variables. The values are not shown.",
	},
	'envVars.create': {
		method: 'POST',
		path: 'https://console.vast.ai/api/v0/secrets/',
		body: 'json',
		riskLevel: 'write',
		description:
			'Save an environment variable for the account. Vast.ai turns the name into upper case and encrypts the value, and puts it into every container you launch from then on, also on machines of other hosts.',
	},
	'envVars.update': {
		method: 'PUT',
		path: 'https://console.vast.ai/api/v0/secrets/',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Replace the value of an environment variable. The old value is gone. Containers you launch from then on get the new one.',
	},
	'envVars.delete': {
		method: 'DELETE',
		path: 'https://console.vast.ai/api/v0/secrets/',
		body: 'json',
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete an environment variable of the account.',
	},
	'instances.create': {
		method: 'PUT',
		path: 'https://console.vast.ai/api/v0/asks/{id}/',
		body: 'json',
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Rent a machine from offers.search. This costs money every hour until instances.destroy, and a stopped instance still pays for its disk. Vast.ai takes no price limit and the reply has no price, so read dph_total of the offer just before, and instances.get after. The price counts the disk, 10 GB here and in offers.search if you give no size, so when you give disk here, give the same number as allocated_storage there. The rental ends on the end date of the offer, and the instance can be deleted 48 hours later. Give image or template_hash_id.',
	},
	'sshKeys.list': {
		method: 'GET',
		path: 'https://console.vast.ai/api/v0/ssh/',
		riskLevel: 'read',
		description: 'List the public SSH keys of the account.',
	},
	'sshKeys.create': {
		method: 'POST',
		path: 'https://console.vast.ai/api/v0/ssh/',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Add a public SSH key to the account. Vast.ai also adds it to all current instances, so its owner can sign in to them.',
	},
	'account.update': {
		method: 'PUT',
		path: 'https://console.vast.ai/api/v0/users/',
		body: 'json',
		riskLevel: 'destructive',
		description: 'Change the username or the full name of the account.',
	},
	'team.create': {
		method: 'POST',
		path: 'https://console.vast.ai/api/v0/team/',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Create a team. The API key that makes this call becomes the key of the team. transfer_credit moves credit from your account to it.',
	},
	'team.delete': {
		method: 'DELETE',
		path: 'https://console.vast.ai/api/v0/team/',
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete the team with its API keys, roles, invitations and members.',
	},
	'teamRoles.create': {
		method: 'POST',
		path: 'https://console.vast.ai/api/v0/team/roles/',
		body: 'json',
		riskLevel: 'write',
		description: 'Create a role. Nobody has it until it is given to a member.',
	},
	'templates.search': {
		method: 'GET',
		path: 'https://console.vast.ai/api/v0/template/',
		query: ['select_filters', 'select_cols', 'order_by'],
		riskLevel: 'read',
		description:
			'Search templates, your own and the public ones. A template is an image with its settings.',
	},
	'templates.create': {
		method: 'POST',
		path: 'https://console.vast.ai/api/v0/template/',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Create a template. With private false everyone can find it, with its env and start commands.',
	},
	'templates.delete': {
		method: 'DELETE',
		path: 'https://console.vast.ai/api/v0/template/',
		body: 'json',
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a template.',
	},
	'apiKeys.delete': {
		method: 'DELETE',
		path: 'https://console.vast.ai/api/v0/auth/apikeys/{id}/',
		reply: 'text',
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete an API key. Everything that signs in with it stops, and that can be this connection.',
	},
	'workergroups.update': {
		method: 'PUT',
		path: 'https://console.vast.ai/api/v0/workergroups/{id}/',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Change which machines or template the workers of a workergroup use.',
	},
	'workergroups.delete': {
		method: 'DELETE',
		path: 'https://console.vast.ai/api/v0/workergroups/{id}/',
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a workergroup with its workers. Look at failed_workers: those are still there.',
	},
	'endpoints.update': {
		method: 'PUT',
		path: 'https://console.vast.ai/api/v0/endptjobs/{id}/',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Change the scaling of an endpoint, or pause it. More workers cost more, fewer can slow a live service.',
	},
	'endpoints.delete': {
		method: 'DELETE',
		path: 'https://console.vast.ai/api/v0/endptjobs/{id}/',
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete an endpoint with its workergroups and workers. Look at failed_workers: those are still there.',
	},
	'sshKeys.update': {
		method: 'PUT',
		path: 'https://console.vast.ai/api/v0/ssh/{id}/',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Replace a public SSH key of the account. Instances that exist already keep the old key: take it off each one with instances.removeSshKey.',
	},
	'sshKeys.delete': {
		method: 'DELETE',
		path: 'https://console.vast.ai/api/v0/ssh/{id}/',
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete an SSH key from the account. Instances that exist already keep it: take it off each one with instances.removeSshKey.',
	},
	'volumes.list': {
		method: 'GET',
		path: 'https://console.vast.ai/api/v0/volumes/',
		riskLevel: 'read',
		description: 'List the volumes you rent.',
	},
	'volumes.create': {
		method: 'PUT',
		path: 'https://console.vast.ai/api/v0/volumes/',
		body: 'json',
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Rent a volume from volumes.searchOffers. This costs money until volumes.delete.',
	},
	'volumes.delete': {
		method: 'DELETE',
		path: 'https://console.vast.ai/api/v0/volumes/',
		body: 'json',
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a volume with all its data.',
	},
	'instances.get': {
		method: 'GET',
		path: 'https://console.vast.ai/api/v0/instances/{id}/',
		riskLevel: 'read',
		description:
			'Get one instance: status, SSH address, use of GPU and disk, and price per hour. instances is null when it is gone. onstart, args and image_args come back as they were saved and can hold tokens; envVars.create is the place for those.',
	},
	'instances.setState': {
		method: 'PUT',
		path: 'https://console.vast.ai/api/v0/instances/{id}/',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Start or stop an instance. A running one costs money every hour. A stopped one still pays for its disk, and its GPU can go to someone else.',
	},
	'instances.setLabel': {
		method: 'PUT',
		path: 'https://console.vast.ai/api/v0/instances/{id}/',
		body: 'json',
		riskLevel: 'write',
		description: 'Give an instance a name.',
	},
	'instances.destroy': {
		method: 'DELETE',
		path: 'https://console.vast.ai/api/v0/instances/{id}/',
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"End the rental and delete the instance with all its data. This can't be undone. A volume that was rented with it stays and goes on costing money until volumes.delete.",
	},
	'instances.removeSshKey': {
		method: 'DELETE',
		path: 'https://console.vast.ai/api/v0/instances/{id}/ssh/{ssh_key_id}/',
		riskLevel: 'destructive',
		description:
			"Take an SSH key off an instance. Its owner can't sign in any more.",
	},
	'templates.update': {
		method: 'PUT',
		path: 'https://console.vast.ai/api/v1/template/',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Save a new version of a template. What you leave out is not in the new version, so give everything, the values in env too. The old version stays, and id and hash_id change.',
	},
	'instances.runCommand': {
		method: 'PUT',
		path: 'https://console.vast.ai/api/v0/instances/command/{id}/',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Run ls, du or rm in an instance. rm deletes files for good. The output is at result_url a few seconds later.',
	},
	'workergroups.getLogs': {
		method: 'POST',
		path: 'https://run.vast.ai/get_workergroup_logs/',
		body: 'json',
		riskLevel: 'read',
		description: 'Read the end of the logs of a workergroup.',
	},
	'workergroups.listWorkers': {
		method: 'POST',
		path: 'https://run.vast.ai/get_workergroup_workers/',
		body: 'json',
		riskLevel: 'read',
		description: 'List the workers of a workergroup with status and load.',
	},
	'endpoints.getLogs': {
		method: 'POST',
		path: 'https://run.vast.ai/get_endpoint_logs/',
		body: 'json',
		riskLevel: 'read',
		description:
			'Read the end of the logs of an endpoint. Give id or endpoint.',
	},
	'endpoints.listWorkers': {
		method: 'POST',
		path: 'https://run.vast.ai/get_endpoint_workers/',
		body: 'json',
		riskLevel: 'read',
		description: 'List the workers of an endpoint with status and load.',
	},
	'team.inviteMember': {
		method: 'POST',
		path: 'https://console.vast.ai/api/v0/team/invite/',
		body: 'json',
		riskLevel: 'destructive',
		description: 'Email someone an invitation to the team, with a role.',
	},
	'machines.offer': {
		method: 'PUT',
		path: 'https://console.vast.ai/api/v0/machines/create_asks/',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'For hosts: put a machine up for rent, or change its offer. Renters see the prices at once. A later end_date also extends current rentals.',
	},
	'notifications.listTypes': {
		method: 'GET',
		path: 'https://console.vast.ai/api/v0/notification-types/',
		riskLevel: 'read',
		description: 'List the events that Vast.ai can report, with their keys.',
	},
	'notifications.getPreferences': {
		method: 'GET',
		path: 'https://console.vast.ai/api/v0/users/{user_id}/notification-prefs/',
		riskLevel: 'read',
		description: 'See which events reach the account by email or webhook.',
	},
	'notifications.updatePreferences': {
		method: 'PUT',
		path: 'https://console.vast.ai/api/v0/users/{user_id}/notification-prefs/',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Replace the notification settings of the account. Read them first and give everything back with your change: an event that is missing can stop, and webhooks false also stops the events of this plugin.',
	},
	'webhooks.list': {
		method: 'GET',
		path: 'https://console.vast.ai/api/v0/webhooks/',
		riskLevel: 'read',
		description:
			'List the notification webhooks. Of each address only the host is shown.',
	},
	'webhooks.update': {
		method: 'PUT',
		path: 'https://console.vast.ai/api/v0/webhooks/{id}/',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Change the name, address or events of a notification webhook. event_types replaces the old list.',
	},
	'webhooks.delete': {
		method: 'DELETE',
		path: 'https://console.vast.ai/api/v0/webhooks/{id}/',
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a notification webhook. Its receiver gets no more events, and that can be this plugin.',
	},
	'webhooks.sendTest': {
		method: 'POST',
		path: 'https://console.vast.ai/api/v0/webhooks/{id}/test/',
		riskLevel: 'destructive',
		description: 'Send a test event to the address of a webhook.',
	},
	'instances.prepay': {
		method: 'PUT',
		path: 'https://console.vast.ai/api/v0/instances/prepay/{id}/',
		body: 'json',
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Move credit into a reserved instance for a discount on its use. This spends the credit of the account. Whoever ends the rental early pays back the discount used so far, plus a fee of 5%.',
	},
	'instances.reboot': {
		method: 'PUT',
		path: 'https://console.vast.ai/api/v0/instances/reboot/{id}/',
		riskLevel: 'destructive',
		description:
			'Stop and start the container of an instance. What runs in it is cut off.',
	},
	'instances.recycle': {
		method: 'PUT',
		path: 'https://console.vast.ai/api/v0/instances/recycle/{id}/',
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Destroy the container of an instance and make a new one from a fresh image. Files inside the container are gone.',
	},
	'machines.removeDefaultJob': {
		method: 'DELETE',
		path: 'https://console.vast.ai/api/v0/machines/{machine_id}/defjob/',
		riskLevel: 'destructive',
		description: 'For hosts: remove the background job of a machine.',
	},
	'machines.listReports': {
		method: 'GET',
		path: 'https://console.vast.ai/api/v0/machines/{machine_id}/reports/',
		riskLevel: 'read',
		description: 'For hosts: list the problems renters reported for a machine.',
	},
	'benchmarks.search': {
		method: 'GET',
		path: 'https://console.vast.ai/api/v0/benchmarks/',
		query: ['select_filters', 'select_cols'],
		riskLevel: 'read',
		description: 'Search benchmark results of machines for AI models.',
	},
	'offers.search': {
		method: 'POST',
		path: 'https://console.vast.ai/api/v0/bundles/',
		body: 'json',
		riskLevel: 'read',
		description:
			'Search GPU machines for rent, with prices. Each filter is an object, such as {"gte": 4}. GPU names have a space: RTX 4090. Without verified, unverified machines are in the list too. 64 offers if you give no limit; truncated says that there are more.',
	},
	'volumes.searchOffers': {
		method: 'POST',
		path: 'https://console.vast.ai/api/v0/volumes/search/',
		body: 'json',
		riskLevel: 'read',
		description:
			'Search disk space for rent, with prices. 64 offers if you give no limit.',
	},
	'machines.setDefaultJob': {
		method: 'PUT',
		path: 'https://console.vast.ai/api/v0/machines/create_bids/',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'For hosts: run your own container on a machine while nobody rents it.',
	},
	'machines.setMinimumBid': {
		method: 'PUT',
		path: 'https://console.vast.ai/api/v0/machines/{machine_id}/minbid/',
		body: 'json',
		riskLevel: 'destructive',
		description: 'For hosts: set the lowest bid for a machine.',
	},
	'billing.listCharges': {
		method: 'GET',
		path: 'https://console.vast.ai/api/v0/charges/',
		query: ['select_filters', 'format', 'latest_first', 'limit', 'after_token'],
		riskLevel: 'read',
		description:
			'List what each instance, volume or endpoint cost in a period.',
	},
	'cloudConnections.list': {
		method: 'GET',
		path: 'https://console.vast.ai/api/v0/users/cloud_integrations/',
		riskLevel: 'read',
		description:
			'List the cloud storage connections of the account. files.copyCloud needs their ID.',
	},
	'deployments.get': {
		method: 'GET',
		path: 'https://console.vast.ai/api/v0/deployment/{id}/',
		riskLevel: 'read',
		description: 'Get one deployment with the state of its endpoint.',
	},
	'deployments.list': {
		method: 'GET',
		path: 'https://console.vast.ai/api/v0/deployments/',
		riskLevel: 'read',
		description: 'List the deployments of the account.',
	},
	'instances.getDeposit': {
		method: 'GET',
		path: 'https://console.vast.ai/api/v0/instances/balance/{id}/',
		riskLevel: 'read',
		description: 'See the deposit and discount of a reserved instance.',
	},
	'instances.list': {
		method: 'GET',
		path: 'https://console.vast.ai/api/v1/instances/',
		query: [
			'limit',
			'after_token',
			'order_by',
			'select_cols',
			'select_filters',
		],
		riskLevel: 'read',
		description:
			'List your instances, 25 on a page at most, with status, SSH address and price. onstart, args and image_args come back as they were saved and can hold tokens; envVars.create is the place for those.',
	},
	'billing.listInvoices': {
		method: 'GET',
		path: 'https://console.vast.ai/api/v1/invoices/',
		query: [
			'select_filters',
			'order_by',
			'latest_first',
			'limit',
			'after_token',
		],
		riskLevel: 'read',
		description: 'List payments, transfers, refunds and payouts of a period.',
	},
	'machines.list': {
		method: 'GET',
		path: 'https://console.vast.ai/api/v0/machines/',
		riskLevel: 'read',
		description: 'For hosts: list the machines you offer.',
	},
	'subaccounts.list': {
		method: 'GET',
		path: 'https://console.vast.ai/api/v0/subaccounts/',
		riskLevel: 'read',
		description:
			'List the subaccounts with their credit, what they owe and what they spent.',
	},
	'teamMembers.list': {
		method: 'GET',
		path: 'https://console.vast.ai/api/v0/team/members/',
		riskLevel: 'read',
		description: 'List the people in the team with their roles.',
	},
	'teamRoles.update': {
		method: 'PUT',
		path: 'https://console.vast.ai/api/v0/team/roles/{id}/',
		body: 'json',
		reply: 'text',
		riskLevel: 'destructive',
		description:
			'Change the name and all permissions of a role. This changes what its members can do.',
	},
	'teamRoles.list': {
		method: 'GET',
		path: 'https://console.vast.ai/api/v0/team/roles-full/',
		riskLevel: 'read',
		description: 'List the roles of the team, without the owner role.',
	},
	'account.get': {
		method: 'GET',
		path: 'https://console.vast.ai/api/v0/users/current/',
		riskLevel: 'read',
		description: 'Get the account of this API key: email, credit and SSH key.',
	},
	'deployments.start': {
		method: 'POST',
		path: 'https://console.vast.ai/api/v0/deployment/{id}/start/',
		riskLevel: 'destructive',
		description:
			'Start the endpoint of a deployment. Vast.ai rents workers for it, and they cost money.',
	},
	'deployments.stop': {
		method: 'POST',
		path: 'https://console.vast.ai/api/v0/deployment/{id}/stop/',
		riskLevel: 'destructive',
		description: 'Stop the endpoint of a deployment. It no longer answers.',
	},
	'billing.transferCredit': {
		method: 'PUT',
		path: 'https://console.vast.ai/api/v0/commands/transfer_credit/',
		body: 'json',
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Send credit of this account to another user. Nothing here brings it back, except from your own subaccount.',
	},
	'machines.unlist': {
		method: 'DELETE',
		path: 'https://console.vast.ai/api/v0/machines/{machine_id}/asks/',
		riskLevel: 'destructive',
		description: 'For hosts: take the offers of a machine off the market.',
	},
	'volumes.unlist': {
		method: 'POST',
		path: 'https://console.vast.ai/api/v0/volumes/unlist/',
		body: 'json',
		riskLevel: 'destructive',
		description: 'For hosts: take a volume offer off the market.',
	},
	'account.listIpAddresses': {
		method: 'GET',
		path: 'https://console.vast.ai/api/v0/users/me/ipaddrs/',
		riskLevel: 'read',
		description: 'List the IP addresses that used this account.',
	},
	'billing.getEarnings': {
		method: 'GET',
		path: 'https://console.vast.ai/api/v0/users/me/machine-earnings/',
		query: ['sday', 'eday', 'machid', 'last_days'],
		riskLevel: 'read',
		description:
			'For hosts: see what your machines earned, by day and by machine.',
	},
	'instances.getLogs': {
		method: 'PUT',
		path: 'https://console.vast.ai/api/v0/instances/request_logs/{id}/',
		body: 'json',
		riskLevel: 'read',
		description:
			'Ask for the log of an instance. It is at result_url a few seconds later.',
	},
	'teamMembers.remove': {
		method: 'DELETE',
		path: 'https://console.vast.ai/api/v0/team/members/{id}/',
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Remove someone from the team. Their team API keys stop working.',
	},
	'machines.scheduleMaintenance': {
		method: 'PUT',
		path: 'https://console.vast.ai/api/v0/machines/{machine_id}/dnotify/',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'For hosts: plan maintenance of a machine. Vast.ai notifies everyone who rents it.',
	},
	'teamRoles.get': {
		method: 'GET',
		path: 'https://console.vast.ai/api/v0/team/roles/{name}/',
		riskLevel: 'read',
		description: 'Get one role of the team by its name.',
	},
	'teamRoles.delete': {
		method: 'DELETE',
		path: 'https://console.vast.ai/api/v0/team/roles/{name}/',
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a role of the team.',
	},
} as const satisfies Record<string, Route>;
