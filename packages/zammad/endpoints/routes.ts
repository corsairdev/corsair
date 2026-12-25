import type { Route } from '../transport';

// https://docs.zammad.org/en/latest/api/intro.html
export const routes = {
	'tickets.list': {
		method: 'GET',
		path: '/tickets?expand=true',
		query: ['page', 'per_page'],
		riskLevel: 'read',
		description:
			'List the tickets this user can see, oldest first. tickets.search is better for finding some of them.',
	},
	'tickets.create': {
		method: 'POST',
		path: '/tickets?expand=true',
		body: 'json',
		riskLevel: 'write',
		description:
			"Create a ticket with a first entry that only agents see. The customer can see the ticket itself. A customer_email that no user has yet adds a new user. When the user of the token may not change tickets of that group, or is a customer, Zammad makes it an entry of the customer that they can read. The account's automations may message the customer.",
	},
	'tickets.createPublic': {
		method: 'POST',
		path: '/tickets?expand=true',
		body: 'json',
		riskLevel: 'destructive',
		description:
			"Create a ticket whose first entry the customer can read, also one in the name of the customer. With sender Customer and type phone or web, the standard trigger of Zammad emails them that the request was received. A customer_email that no user has yet adds a new user. The account's automations may message the customer.",
	},
	'tickets.createWithEmail': {
		method: 'POST',
		path: '/tickets?expand=true',
		body: 'json',
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Create a ticket and email its first message to the customer at once. The group needs an email address. An address that no user has yet adds a new user. The account's automations may message the customer.",
	},
	'tickets.search': {
		method: 'GET',
		path: '/tickets/search?expand=true&with_total_count=true',
		query: ['query', 'page', 'per_page', 'sort_by', 'order_by'],
		riskLevel: 'read',
		description: 'Find tickets by text or fields, with the number of matches.',
	},
	'tickets.filter': {
		method: 'POST',
		path: '/tickets/search?expand=true&with_total_count=true',
		body: 'json',
		riskLevel: 'read',
		description:
			'Find tickets by exact conditions, as in overviews and triggers. Works without Elasticsearch.',
	},
	'tickets.get': {
		method: 'GET',
		path: '/tickets/{id}?expand=true',
		riskLevel: 'read',
		description:
			'Get one ticket by its id, which is not its number. articles.listByTicket has the messages.',
	},
	'tickets.update': {
		method: 'PUT',
		path: '/tickets/{id}?expand=true',
		body: 'json',
		riskLevel: 'write',
		description:
			"Change the title, state, priority, owner, pending time or own fields of a ticket. Fields you leave out keep their value. The account's automations may message the customer.",
	},
	'tickets.moveToGroup': {
		method: 'PUT',
		path: '/tickets/{id}?expand=true',
		body: 'json',
		riskLevel: 'destructive',
		description:
			"Move a ticket to another group. The agents of that group see it, and the others lose sight of it. The account's automations may message the customer.",
	},
	'tickets.setCustomer': {
		method: 'PUT',
		path: '/tickets/{id}?expand=true',
		body: 'json',
		riskLevel: 'destructive',
		description:
			"Give a ticket to another customer, who can then read it and gets its emails. The account's automations may message the customer.",
	},
	'tickets.delete': {
		method: 'DELETE',
		path: '/tickets/{id}',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a ticket with all its messages, for good. Needs an administrator.',
	},
	'tickets.getHistory': {
		method: 'GET',
		path: '/ticket_history/{id}',
		riskLevel: 'read',
		description: 'Get every change of a ticket with who made it and when.',
	},
	'tickets.listByCustomer': {
		method: 'GET',
		path: '/ticket_customer',
		query: ['customer_id'],
		riskLevel: 'read',
		description:
			'Get the ids of the newest open and closed tickets of a customer, up to 15 of each.',
	},
	'tickets.getStats': {
		method: 'GET',
		path: '/ticket_stats',
		query: ['user_id', 'organization_id'],
		riskLevel: 'read',
		description:
			'Get how many tickets a customer or an organization had, by month, with their newest ones.',
	},
	'tickets.updateMany': {
		method: 'POST',
		path: '/tickets/mass_update',
		body: 'json',
		riskLevel: 'destructive',
		description:
			"Change the state, priority, owner or pending time of up to 100 tickets. When one fails, none is changed. The account's automations may message the customer.",
	},
	'tickets.applyMacro': {
		method: 'POST',
		path: '/tickets/mass_macro',
		body: 'json',
		riskLevel: 'destructive',
		description:
			"Run a macro on up to 100 tickets. It does what macros.get shows, which can be an email to each customer. When one fails, none is changed. The account's automations may message the customer.",
	},
	'tickets.merge': {
		method: 'PUT',
		path: '/ticket_merge/{source_ticket_id}/{target_ticket_number}',
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Merge a ticket into another one. Its messages move to the target and it closes as merged. This cannot be undone.',
	},
	'tickets.summarize': {
		method: 'POST',
		path: '/tickets/{id}/summarize',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Get the AI summary of a ticket. Without one, this sends the text of the ticket to the AI provider of the account, which can cost money, and result is null: ask again after 30 seconds.',
	},
	'articles.listByTicket': {
		method: 'GET',
		path: '/ticket_articles/by_ticket/{id}?expand=true',
		riskLevel: 'read',
		description:
			'List the messages and notes of a ticket with their attachments, oldest first.',
	},
	'articles.get': {
		method: 'GET',
		path: '/ticket_articles/{id}?expand=true',
		riskLevel: 'read',
		description: 'Get one message or note.',
	},
	'articles.setVisibility': {
		method: 'PUT',
		path: '/ticket_articles/{id}?expand=true',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Show a message or note to the customer, or hide it from them.',
	},
	'articles.delete': {
		method: 'DELETE',
		path: '/ticket_articles/{id}',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a note. Zammad only allows this for a short time, for your own notes that were not sent.',
	},
	'articles.addNote': {
		method: 'POST',
		path: '/ticket_articles?expand=true',
		body: 'json',
		riskLevel: 'write',
		description:
			"Add an internal note, or the record of a phone call, that only agents see. When the user of the token may not change tickets of that group, or is a customer, Zammad makes it an entry of the customer that they can read. The account's automations may message the customer.",
	},
	'articles.addPublic': {
		method: 'POST',
		path: '/ticket_articles?expand=true',
		body: 'json',
		riskLevel: 'destructive',
		description:
			"Add an entry the customer can read in the customer portal. It is not emailed by itself: articles.sendEmail does that. The account's automations may message the customer.",
	},
	'articles.sendEmail': {
		method: 'POST',
		path: '/ticket_articles?expand=true',
		body: 'json',
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Send an email from a ticket at once, such as a reply to the customer. The account's automations may message the customer.",
	},
	'articles.sendMessage': {
		method: 'POST',
		path: '/ticket_articles?expand=true',
		body: 'json',
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Send an SMS, or a WhatsApp or Telegram message, in a ticket that came in that way. In any other ticket the entry is saved, but nothing is sent. An SMS has 160 characters at most, because Zammad cuts off the rest. The account's automations may message the customer.",
	},
	'articles.getAttachment': {
		method: 'GET',
		path: '/ticket_attachment/{ticket_id}/{article_id}/{id}',
		reply: 'file',
		accept: '*/*',
		riskLevel: 'read',
		description: 'Download a file from a message.',
	},
	'articles.getRawEmail': {
		method: 'GET',
		path: '/ticket_article_plain/{id}',
		reply: 'file',
		accept: '*/*',
		riskLevel: 'read',
		description: 'Download the original email of a message, with its headers.',
	},
	'tags.list': {
		method: 'GET',
		path: '/tags',
		query: ['object', 'o_id'],
		riskLevel: 'read',
		description: 'List the tags of a ticket or a knowledge base answer.',
	},
	'tags.add': {
		method: 'POST',
		path: '/tags/add',
		body: 'json',
		empty: true,
		riskLevel: 'write',
		description:
			"Add a tag to a ticket or an answer. A tag that is new to the account is created when that is allowed. The account's automations may message the customer.",
	},
	'tags.remove': {
		method: 'DELETE',
		path: '/tags/remove',
		body: 'json',
		empty: true,
		riskLevel: 'write',
		description:
			"Take a tag off a ticket or an answer. The same reply comes back when it was not there. The account's automations may message the customer.",
	},
	'tags.search': {
		method: 'GET',
		path: '/tag_search',
		query: ['term'],
		riskLevel: 'read',
		description: 'Find tags that contain a text.',
	},
	'tags.listAll': {
		method: 'GET',
		path: '/tag_list',
		riskLevel: 'read',
		description: 'List every tag of the account and how often it is used.',
	},
	'tags.create': {
		method: 'POST',
		path: '/tag_list',
		body: 'json',
		empty: true,
		riskLevel: 'write',
		description: 'Add a tag to the account without using it yet.',
	},
	'tags.rename': {
		method: 'PUT',
		path: '/tag_list/{id}',
		body: 'json',
		empty: true,
		riskLevel: 'destructive',
		description:
			'Rename a tag everywhere. When the new name exists already, the two become one.',
	},
	'tags.delete': {
		method: 'DELETE',
		path: '/tag_list/{id}',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a tag from the account and from everything that has it.',
	},
	'links.list': {
		method: 'GET',
		path: '/links',
		query: ['link_object', 'link_object_value'],
		riskLevel: 'read',
		description: 'List what a ticket or an answer is linked to.',
	},
	'links.add': {
		method: 'POST',
		path: '/links/add',
		body: 'json',
		riskLevel: 'write',
		description: 'Link two tickets, or a ticket and an answer.',
	},
	'links.remove': {
		method: 'DELETE',
		path: '/links/remove',
		body: 'json',
		riskLevel: 'write',
		description:
			'Remove a link. The reply lists what was removed and is empty when nothing matched.',
	},
	'mentions.list': {
		method: 'GET',
		path: '/mentions',
		query: ['mentionable_type', 'mentionable_id'],
		riskLevel: 'read',
		description: 'List the agents who follow a ticket.',
	},
	'mentions.follow': {
		method: 'POST',
		path: '/mentions',
		body: 'json',
		empty: true,
		riskLevel: 'write',
		description:
			'Follow a ticket as the user of this token, to be told about its changes.',
	},
	'mentions.unfollow': {
		method: 'DELETE',
		path: '/mentions/{id}',
		empty: true,
		riskLevel: 'write',
		description:
			'Stop following a ticket as the user of this token. The id comes from mentions.list, and the same reply comes back when it is not yours.',
	},
	'timeEntries.list': {
		method: 'GET',
		path: '/tickets/{ticket_id}/time_accountings',
		query: ['page', 'per_page'],
		riskLevel: 'read',
		description: 'List the time spent on a ticket.',
	},
	'timeEntries.create': {
		method: 'POST',
		path: '/tickets/{ticket_id}/time_accountings',
		body: 'json',
		riskLevel: 'write',
		description: 'Record time spent on a ticket.',
	},
	'timeEntries.get': {
		method: 'GET',
		path: '/tickets/{ticket_id}/time_accountings/{id}',
		riskLevel: 'read',
		description: 'Get one time entry of a ticket.',
	},
	'timeEntries.update': {
		method: 'PUT',
		path: '/tickets/{ticket_id}/time_accountings/{id}',
		body: 'json',
		riskLevel: 'write',
		description: 'Change a time entry. Fields you leave out keep their value.',
	},
	'timeEntries.delete': {
		method: 'DELETE',
		path: '/tickets/{ticket_id}/time_accountings/{id}',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a time entry.',
	},
	'timeReports.byActivity': {
		method: 'GET',
		path: '/time_accounting/log/by_activity/{year}/{month}',
		query: ['limit'],
		riskLevel: 'read',
		description: 'Report every time entry in one month.',
	},
	'timeReports.byTicket': {
		method: 'GET',
		path: '/time_accounting/log/by_ticket/{year}/{month}',
		query: ['limit'],
		riskLevel: 'read',
		description: 'Report the time per ticket in one month.',
	},
	'timeReports.byCustomer': {
		method: 'GET',
		path: '/time_accounting/log/by_customer/{year}/{month}',
		query: ['limit'],
		riskLevel: 'read',
		description: 'Report the time per customer in one month.',
	},
	'timeReports.byOrganization': {
		method: 'GET',
		path: '/time_accounting/log/by_organization/{year}/{month}',
		query: ['limit'],
		riskLevel: 'read',
		description: 'Report the time per organization in one month.',
	},
	'timeTypes.list': {
		method: 'GET',
		path: '/time_accounting/types',
		query: ['page', 'per_page', 'sort_by', 'order_by'],
		riskLevel: 'read',
		description: 'List activity types for time entries.',
	},
	'timeTypes.create': {
		method: 'POST',
		path: '/time_accounting/types',
		body: 'json',
		riskLevel: 'write',
		description: 'Add an activity type.',
	},
	'timeTypes.update': {
		method: 'PUT',
		path: '/time_accounting/types/{id}',
		body: 'json',
		riskLevel: 'write',
		description:
			'Change an activity type. Fields you leave out keep their value.',
	},
	'users.getMe': {
		method: 'GET',
		path: '/users/me?expand=true',
		riskLevel: 'read',
		description: 'Get the user this connection acts as.',
	},
	'users.list': {
		method: 'GET',
		path: '/users?expand=true',
		query: ['page', 'per_page'],
		riskLevel: 'read',
		description: 'List users: agents and customers.',
	},
	'users.create': {
		method: 'POST',
		path: '/users?expand=true',
		body: 'json',
		riskLevel: 'write',
		description:
			'Add a customer. This sends no invitation and sets no password. They get the default role of new users.',
	},
	'users.invite': {
		method: 'POST',
		path: '/users?expand=true',
		body: 'json',
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Add a customer and email them an invitation to set a password.',
	},
	'users.search': {
		method: 'GET',
		path: '/users/search?expand=true&with_total_count=true',
		query: ['query', 'role_ids[]', 'page', 'per_page', 'sort_by', 'order_by'],
		riskLevel: 'read',
		description: 'Find users by name, email or phone number.',
	},
	'users.get': {
		method: 'GET',
		path: '/users/{id}?expand=true',
		riskLevel: 'read',
		description: 'Get one user.',
	},
	'users.update': {
		method: 'PUT',
		path: '/users/{id}?expand=true',
		body: 'json',
		riskLevel: 'write',
		description:
			'Change the name, phone number, address or other details of a user. Fields you leave out keep their value.',
	},
	'users.setLogin': {
		method: 'PUT',
		path: '/users/{id}?expand=true',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Change the email address or login of a user. Password resets and ticket emails go to the new address.',
	},
	'users.setActive': {
		method: 'PUT',
		path: '/users/{id}?expand=true',
		body: 'json',
		riskLevel: 'destructive',
		description: 'Turn a user on or off. Someone who is off cannot sign in.',
	},
	'users.setRoles': {
		method: 'PUT',
		path: '/users/{id}?expand=true',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Set all roles of a user, which decide what they may do. Roles you leave out are taken away.',
	},
	'users.setGroups': {
		method: 'PUT',
		path: '/users/{id}?expand=true',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Set all groups of an agent and what they may do in each. This replaces the groups set on the user, and an empty group_ids takes them all away. Groups that a role gives stay.',
	},
	'users.setOrganizations': {
		method: 'PUT',
		path: '/users/{id}?expand=true',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Set the organization of a user, and the further ones they belong to. In an organization that shares tickets they see the tickets of the others.',
	},
	'users.delete': {
		method: 'DELETE',
		path: '/users/{id}',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a user. Zammad refuses this for someone with tickets: privacyTasks.create deletes those too.',
	},
	'users.getHistory': {
		method: 'GET',
		path: '/users/history/{id}',
		riskLevel: 'read',
		description: 'Get every change of a user with who made it and when.',
	},
	'organizations.list': {
		method: 'GET',
		path: '/organizations?expand=true',
		query: ['page', 'per_page', 'sort_by', 'order_by'],
		riskLevel: 'read',
		description: 'List organizations.',
	},
	'organizations.create': {
		method: 'POST',
		path: '/organizations?expand=true',
		body: 'json',
		riskLevel: 'write',
		description:
			'Add an organization. Its members do not see the tickets of each other until organizations.setSharing turns that on.',
	},
	'organizations.search': {
		method: 'GET',
		path: '/organizations/search?expand=true&with_total_count=true',
		query: ['query', 'page', 'per_page', 'sort_by', 'order_by'],
		riskLevel: 'read',
		description: 'Find organizations by name or domain.',
	},
	'organizations.get': {
		method: 'GET',
		path: '/organizations/{id}?expand=true',
		riskLevel: 'read',
		description: 'Get one organization with its members.',
	},
	'organizations.update': {
		method: 'PUT',
		path: '/organizations/{id}?expand=true',
		body: 'json',
		riskLevel: 'write',
		description:
			'Change an organization. Fields you leave out keep their value.',
	},
	'organizations.setSharing': {
		method: 'PUT',
		path: '/organizations/{id}?expand=true',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Decide whether the members see the tickets of each other, and which new users join by themselves: with domain_assignment on, everyone with an address at domain does, and sees shared tickets.',
	},
	'organizations.setMembers': {
		method: 'PUT',
		path: '/organizations/{id}?expand=true',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Set all members of an organization. People you leave out are taken out of it, and an empty list takes out everyone.',
	},
	'organizations.setActive': {
		method: 'PUT',
		path: '/organizations/{id}?expand=true',
		body: 'json',
		riskLevel: 'destructive',
		description: 'Turn an organization on or off.',
	},
	'organizations.delete': {
		method: 'DELETE',
		path: '/organizations/{id}',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete an organization. Zammad refuses this while it has members or tickets.',
	},
	'organizations.getHistory': {
		method: 'GET',
		path: '/organizations/history/{id}',
		riskLevel: 'read',
		description:
			'Get every change of an organization with who made it and when.',
	},
	'groups.list': {
		method: 'GET',
		path: '/groups?expand=true',
		query: ['page', 'per_page', 'sort_by', 'order_by'],
		riskLevel: 'read',
		description: 'List groups, the teams that work on tickets.',
	},
	'groups.create': {
		method: 'POST',
		path: '/groups?expand=true',
		body: 'json',
		riskLevel: 'write',
		description:
			'Add a group. Nobody sees its tickets until users.setGroups or a role gives someone rights.',
	},
	'groups.search': {
		method: 'GET',
		path: '/groups/search?expand=true&with_total_count=true',
		query: ['query', 'page', 'per_page', 'sort_by', 'order_by'],
		riskLevel: 'read',
		description: 'Find groups by text, the teams that work on tickets.',
	},
	'groups.get': {
		method: 'GET',
		path: '/groups/{id}?expand=true',
		riskLevel: 'read',
		description: 'Get one group.',
	},
	'groups.update': {
		method: 'PUT',
		path: '/groups/{id}?expand=true',
		body: 'json',
		riskLevel: 'destructive',
		description: 'Change a group. Fields you leave out keep their value.',
	},
	'groups.delete': {
		method: 'DELETE',
		path: '/groups/{id}',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a group. Zammad refuses this while something uses it.',
	},
	'roles.list': {
		method: 'GET',
		path: '/roles?expand=true',
		query: ['page', 'per_page', 'sort_by', 'order_by'],
		riskLevel: 'read',
		description: 'List roles with the rights they give.',
	},
	'roles.create': {
		method: 'POST',
		path: '/roles?expand=true',
		body: 'json',
		riskLevel: 'destructive',
		description: 'Add a role.',
	},
	'roles.search': {
		method: 'GET',
		path: '/roles/search?expand=true&with_total_count=true',
		query: ['query', 'page', 'per_page', 'sort_by', 'order_by'],
		riskLevel: 'read',
		description: 'Find roles by text with the rights they give.',
	},
	'roles.get': {
		method: 'GET',
		path: '/roles/{id}?expand=true',
		riskLevel: 'read',
		description: 'Get one role.',
	},
	'roles.update': {
		method: 'PUT',
		path: '/roles/{id}?expand=true',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Change a role. Fields you leave out keep their value. permission_ids and group_ids replace the whole list, for everyone who has the role.',
	},
	'states.list': {
		method: 'GET',
		path: '/ticket_states?expand=true',
		query: ['page', 'per_page', 'sort_by', 'order_by'],
		riskLevel: 'read',
		description: 'List ticket states.',
	},
	'states.create': {
		method: 'POST',
		path: '/ticket_states?expand=true',
		body: 'json',
		riskLevel: 'write',
		description: 'Add a ticket state.',
	},
	'states.get': {
		method: 'GET',
		path: '/ticket_states/{id}?expand=true',
		riskLevel: 'read',
		description: 'Get one ticket state.',
	},
	'states.update': {
		method: 'PUT',
		path: '/ticket_states/{id}?expand=true',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Change a ticket state. Fields you leave out keep their value.',
	},
	'states.delete': {
		method: 'DELETE',
		path: '/ticket_states/{id}',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a ticket state. Zammad refuses this while tickets use it.',
	},
	'priorities.list': {
		method: 'GET',
		path: '/ticket_priorities?expand=true',
		query: ['page', 'per_page', 'sort_by', 'order_by'],
		riskLevel: 'read',
		description: 'List ticket priorities.',
	},
	'priorities.create': {
		method: 'POST',
		path: '/ticket_priorities?expand=true',
		body: 'json',
		riskLevel: 'write',
		description: 'Add a ticket priority.',
	},
	'priorities.get': {
		method: 'GET',
		path: '/ticket_priorities/{id}?expand=true',
		riskLevel: 'read',
		description: 'Get one ticket priority.',
	},
	'priorities.update': {
		method: 'PUT',
		path: '/ticket_priorities/{id}?expand=true',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Change a ticket priority. Fields you leave out keep their value.',
	},
	'priorities.delete': {
		method: 'DELETE',
		path: '/ticket_priorities/{id}',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a ticket priority. Zammad refuses this while tickets use it.',
	},
	'overviews.listMine': {
		method: 'GET',
		path: '/ticket_overviews',
		riskLevel: 'read',
		description:
			'List the overviews of the user of this token with the number of tickets in each.',
	},
	'overviews.getTickets': {
		method: 'GET',
		path: '/ticket_overviews',
		query: ['view'],
		riskLevel: 'read',
		description: 'Get the tickets in one overview of the user of this token.',
	},
	'overviews.list': {
		method: 'GET',
		path: '/overviews?expand=true',
		query: ['page', 'per_page', 'sort_by', 'order_by'],
		riskLevel: 'read',
		description:
			'List overviews, the saved ticket lists of agents and customers.',
	},
	'overviews.create': {
		method: 'POST',
		path: '/overviews?expand=true',
		body: 'json',
		riskLevel: 'write',
		description:
			'Add an overview. It only shows people the tickets they may see.',
	},
	'overviews.search': {
		method: 'GET',
		path: '/overviews/search?expand=true&with_total_count=true',
		query: ['query', 'page', 'per_page', 'sort_by', 'order_by'],
		riskLevel: 'read',
		description:
			'Find overviews by text, the saved ticket lists of agents and customers.',
	},
	'overviews.get': {
		method: 'GET',
		path: '/overviews/{id}?expand=true',
		riskLevel: 'read',
		description: 'Get one overview.',
	},
	'overviews.update': {
		method: 'PUT',
		path: '/overviews/{id}?expand=true',
		body: 'json',
		riskLevel: 'write',
		description:
			'Change an overview. Fields you leave out keep their value. An object or list you give replaces the whole old one.',
	},
	'overviews.delete': {
		method: 'DELETE',
		path: '/overviews/{id}',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete an overview.',
	},
	'overviews.reorder': {
		method: 'POST',
		path: '/overviews_prio',
		body: 'json',
		empty: true,
		riskLevel: 'write',
		description: 'Set the order of overviews.',
	},
	'macros.list': {
		method: 'GET',
		path: '/macros?expand=true',
		query: ['page', 'per_page', 'sort_by', 'order_by'],
		riskLevel: 'read',
		description: 'List macros, the sets of changes agents run on tickets.',
	},
	'macros.create': {
		method: 'POST',
		path: '/macros?expand=true',
		body: 'json',
		riskLevel: 'write',
		description: 'Add a macro. It runs only when someone uses it.',
	},
	'macros.search': {
		method: 'GET',
		path: '/macros/search?expand=true&with_total_count=true',
		query: ['query', 'page', 'per_page', 'sort_by', 'order_by'],
		riskLevel: 'read',
		description:
			'Find macros by text, the sets of changes agents run on tickets.',
	},
	'macros.get': {
		method: 'GET',
		path: '/macros/{id}?expand=true',
		riskLevel: 'read',
		description: 'Get one macro.',
	},
	'macros.update': {
		method: 'PUT',
		path: '/macros/{id}?expand=true',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Change a macro. Fields you leave out keep their value. An object or list you give replaces the whole old one.',
	},
	'macros.delete': {
		method: 'DELETE',
		path: '/macros/{id}',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a macro.',
	},
	'triggers.list': {
		method: 'GET',
		path: '/triggers?expand=true',
		query: ['page', 'per_page', 'sort_by', 'order_by'],
		riskLevel: 'read',
		description: 'List triggers, which act on tickets by themselves.',
	},
	'triggers.create': {
		method: 'POST',
		path: '/triggers?expand=true',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Add a trigger. It is on at once unless active is false, and can email customers.',
	},
	'triggers.search': {
		method: 'GET',
		path: '/triggers/search?expand=true&with_total_count=true',
		query: ['query', 'page', 'per_page', 'sort_by', 'order_by'],
		riskLevel: 'read',
		description: 'Find triggers by text, which act on tickets by themselves.',
	},
	'triggers.get': {
		method: 'GET',
		path: '/triggers/{id}?expand=true',
		riskLevel: 'read',
		description: 'Get one trigger.',
	},
	'triggers.update': {
		method: 'PUT',
		path: '/triggers/{id}?expand=true',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Change a trigger. Fields you leave out keep their value. An object or list you give replaces the whole old one. It applies at once, and can email customers.',
	},
	'triggers.delete': {
		method: 'DELETE',
		path: '/triggers/{id}',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a trigger.',
	},
	'jobs.list': {
		method: 'GET',
		path: '/jobs?expand=true',
		query: ['page', 'per_page', 'sort_by', 'order_by'],
		riskLevel: 'read',
		description: 'List scheduler jobs, which change tickets at set times.',
	},
	'jobs.create': {
		method: 'POST',
		path: '/jobs?expand=true',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Add a scheduler job. With active it runs on its schedule on up to 2,000 records each time, and can email customers or delete tickets.',
	},
	'jobs.search': {
		method: 'GET',
		path: '/jobs/search?expand=true&with_total_count=true',
		query: ['query', 'page', 'per_page', 'sort_by', 'order_by'],
		riskLevel: 'read',
		description:
			'Find scheduler jobs by text, which change tickets at set times.',
	},
	'jobs.get': {
		method: 'GET',
		path: '/jobs/{id}?expand=true',
		riskLevel: 'read',
		description: 'Get one scheduler job.',
	},
	'jobs.update': {
		method: 'PUT',
		path: '/jobs/{id}?expand=true',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Change a scheduler job. Fields you leave out keep their value. An object or list you give replaces the whole old one. With active it runs on its schedule, and can email customers or delete tickets.',
	},
	'jobs.delete': {
		method: 'DELETE',
		path: '/jobs/{id}',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a scheduler job.',
	},
	'jobs.run': {
		method: 'POST',
		path: '/jobs/{id}/run',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Run a scheduler job now, on up to 2,000 records, also when it is off. It does what jobs.get shows, which can be emails to customers or deleting tickets.',
	},
	'slas.list': {
		method: 'GET',
		path: '/slas?expand=true',
		query: ['page', 'per_page', 'sort_by', 'order_by'],
		riskLevel: 'read',
		description: 'List SLAs with their times in minutes.',
	},
	'slas.create': {
		method: 'POST',
		path: '/slas?expand=true',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Add a SLA. Tickets that match get new deadlines, and agents are warned when one is near.',
	},
	'slas.get': {
		method: 'GET',
		path: '/slas/{id}?expand=true',
		riskLevel: 'read',
		description: 'Get one SLA.',
	},
	'slas.update': {
		method: 'PUT',
		path: '/slas/{id}?expand=true',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Change a SLA. Fields you leave out keep their value. An object or list you give replaces the whole old one. Tickets that match get new deadlines.',
	},
	'slas.delete': {
		method: 'DELETE',
		path: '/slas/{id}',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a SLA.',
	},
	'calendars.list': {
		method: 'GET',
		path: '/calendars?expand=true',
		query: ['page', 'per_page', 'sort_by', 'order_by'],
		riskLevel: 'read',
		description: 'List calendars with business hours and holidays.',
	},
	'calendars.create': {
		method: 'POST',
		path: '/calendars?expand=true',
		body: 'json',
		riskLevel: 'write',
		description: 'Add a calendar. It has no effect until an SLA uses it.',
	},
	'calendars.get': {
		method: 'GET',
		path: '/calendars/{id}?expand=true',
		riskLevel: 'read',
		description: 'Get one calendar.',
	},
	'calendars.update': {
		method: 'PUT',
		path: '/calendars/{id}?expand=true',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Change a calendar. Fields you leave out keep their value. business_hours and public_holidays replace all days. Deadlines of tickets move with it.',
	},
	'calendars.delete': {
		method: 'DELETE',
		path: '/calendars/{id}',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a calendar. Zammad refuses this while an SLA uses it.',
	},
	'textModules.list': {
		method: 'GET',
		path: '/text_modules?expand=true',
		query: ['page', 'per_page', 'sort_by', 'order_by'],
		riskLevel: 'read',
		description: 'List text modules, the ready answers of agents.',
	},
	'textModules.create': {
		method: 'POST',
		path: '/text_modules?expand=true',
		body: 'json',
		riskLevel: 'write',
		description: 'Add a text module.',
	},
	'textModules.search': {
		method: 'GET',
		path: '/text_modules/search?expand=true&with_total_count=true',
		query: ['query', 'page', 'per_page', 'sort_by', 'order_by'],
		riskLevel: 'read',
		description: 'Find text modules by text, the ready answers of agents.',
	},
	'textModules.get': {
		method: 'GET',
		path: '/text_modules/{id}?expand=true',
		riskLevel: 'read',
		description: 'Get one text module.',
	},
	'textModules.update': {
		method: 'PUT',
		path: '/text_modules/{id}?expand=true',
		body: 'json',
		riskLevel: 'write',
		description:
			'Change a text module. Fields you leave out keep their value. An object or list you give replaces the whole old one.',
	},
	'textModules.delete': {
		method: 'DELETE',
		path: '/text_modules/{id}',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a text module.',
	},
	'templates.list': {
		method: 'GET',
		path: '/templates?expand=true',
		query: ['page', 'per_page', 'sort_by', 'order_by'],
		riskLevel: 'read',
		description: 'List ticket templates.',
	},
	'templates.create': {
		method: 'POST',
		path: '/templates?expand=true',
		body: 'json',
		riskLevel: 'write',
		description: 'Add a ticket template.',
	},
	'templates.search': {
		method: 'GET',
		path: '/templates/search?expand=true&with_total_count=true',
		query: ['query', 'page', 'per_page', 'sort_by', 'order_by'],
		riskLevel: 'read',
		description: 'Find ticket templates by text.',
	},
	'templates.get': {
		method: 'GET',
		path: '/templates/{id}?expand=true',
		riskLevel: 'read',
		description: 'Get one ticket template.',
	},
	'templates.update': {
		method: 'PUT',
		path: '/templates/{id}?expand=true',
		body: 'json',
		riskLevel: 'write',
		description:
			'Change a ticket template. Fields you leave out keep their value. An object or list you give replaces the whole old one.',
	},
	'templates.delete': {
		method: 'DELETE',
		path: '/templates/{id}',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a ticket template.',
	},
	'webhooks.list': {
		method: 'GET',
		path: '/webhooks?expand=true',
		query: ['page', 'per_page', 'sort_by', 'order_by'],
		riskLevel: 'read',
		description:
			'List webhooks. Secrets are shown as **********, and only the server of an address.',
	},
	'webhooks.create': {
		method: 'POST',
		path: '/webhooks?expand=true',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Add a webhook. It sends nothing until a trigger or a scheduler job uses it.',
	},
	'webhooks.search': {
		method: 'GET',
		path: '/webhooks/search?expand=true&with_total_count=true',
		query: ['query', 'page', 'per_page', 'sort_by', 'order_by'],
		riskLevel: 'read',
		description:
			'Find webhooks by text. Secrets are shown as **********, and only the server of an address.',
	},
	'webhooks.get': {
		method: 'GET',
		path: '/webhooks/{id}?expand=true',
		riskLevel: 'read',
		description: 'Get one webhook.',
	},
	'webhooks.update': {
		method: 'PUT',
		path: '/webhooks/{id}?expand=true',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Change a webhook. Fields you leave out keep their value. Triggers that use it send ticket data to the new address.',
	},
	'webhooks.delete': {
		method: 'DELETE',
		path: '/webhooks/{id}',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a webhook. Zammad refuses this while a trigger or a scheduler job uses it.',
	},
	'webhooks.preview': {
		method: 'GET',
		path: '/webhooks/preview',
		riskLevel: 'read',
		description:
			'Show the standard data a webhook sends, with the newest ticket as the example.',
	},
	'reportProfiles.list': {
		method: 'GET',
		path: '/report_profiles?expand=true',
		query: ['page', 'per_page', 'sort_by', 'order_by'],
		riskLevel: 'read',
		description: 'List report profiles, the ticket filters for reports.',
	},
	'reportProfiles.create': {
		method: 'POST',
		path: '/report_profiles?expand=true',
		body: 'json',
		riskLevel: 'write',
		description: 'Add a report profile.',
	},
	'reportProfiles.search': {
		method: 'GET',
		path: '/report_profiles/search?expand=true&with_total_count=true',
		query: ['query', 'page', 'per_page', 'sort_by', 'order_by'],
		riskLevel: 'read',
		description:
			'Find report profiles by text, the ticket filters for reports.',
	},
	'reportProfiles.get': {
		method: 'GET',
		path: '/report_profiles/{id}?expand=true',
		riskLevel: 'read',
		description: 'Get one report profile.',
	},
	'reportProfiles.update': {
		method: 'PUT',
		path: '/report_profiles/{id}?expand=true',
		body: 'json',
		riskLevel: 'write',
		description:
			'Change a report profile. Fields you leave out keep their value. An object or list you give replaces the whole old one.',
	},
	'reportProfiles.delete': {
		method: 'DELETE',
		path: '/report_profiles/{id}',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a report profile.',
	},
	'workflows.list': {
		method: 'GET',
		path: '/core_workflows?expand=true',
		query: ['page', 'per_page', 'sort_by', 'order_by'],
		riskLevel: 'read',
		description: 'List core workflows, the rules for fields in forms.',
	},
	'workflows.create': {
		method: 'POST',
		path: '/core_workflows?expand=true',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Add a core workflow. It is on at once unless active is false, and can stop people and connections from saving a form.',
	},
	'workflows.search': {
		method: 'GET',
		path: '/core_workflows/search?expand=true&with_total_count=true',
		query: ['query', 'page', 'per_page', 'sort_by', 'order_by'],
		riskLevel: 'read',
		description: 'Find core workflows by text, the rules for fields in forms.',
	},
	'workflows.get': {
		method: 'GET',
		path: '/core_workflows/{id}?expand=true',
		riskLevel: 'read',
		description: 'Get one core workflow.',
	},
	'workflows.update': {
		method: 'PUT',
		path: '/core_workflows/{id}?expand=true',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Change a core workflow. Fields you leave out keep their value. An object or list you give replaces the whole old one. It applies at once.',
	},
	'workflows.delete': {
		method: 'DELETE',
		path: '/core_workflows/{id}',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a core workflow.',
	},
	'signatures.list': {
		method: 'GET',
		path: '/signatures?expand=true',
		query: ['page', 'per_page', 'sort_by', 'order_by'],
		riskLevel: 'read',
		description: 'List email signatures.',
	},
	'signatures.create': {
		method: 'POST',
		path: '/signatures?expand=true',
		body: 'json',
		riskLevel: 'write',
		description: 'Add a signature. It is used once a group has it.',
	},
	'signatures.get': {
		method: 'GET',
		path: '/signatures/{id}?expand=true',
		riskLevel: 'read',
		description: 'Get one signature.',
	},
	'signatures.update': {
		method: 'PUT',
		path: '/signatures/{id}?expand=true',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Change a signature. Fields you leave out keep their value. Emails of its groups end with it from now on.',
	},
	'emailAddresses.list': {
		method: 'GET',
		path: '/email_addresses?expand=true',
		query: ['page', 'per_page', 'sort_by', 'order_by'],
		riskLevel: 'read',
		description: 'List the email addresses the account sends from.',
	},
	'emailAddresses.create': {
		method: 'POST',
		path: '/email_addresses?expand=true',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Add an email address. Mail to the account at this address can become tickets.',
	},
	'emailAddresses.get': {
		method: 'GET',
		path: '/email_addresses/{id}?expand=true',
		riskLevel: 'read',
		description: 'Get one email address.',
	},
	'emailAddresses.update': {
		method: 'PUT',
		path: '/email_addresses/{id}?expand=true',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Change an email address. Fields you leave out keep their value. Emails of its groups come from it.',
	},
	'emailAddresses.delete': {
		method: 'DELETE',
		path: '/email_addresses/{id}',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete an email address. Groups that send from it can no longer send.',
	},
	'objects.list': {
		method: 'GET',
		path: '/object_manager_attributes',
		riskLevel: 'read',
		description:
			'List all fields of tickets, users, organizations and groups, your own ones too.',
	},
	'objects.create': {
		method: 'POST',
		path: '/object_manager_attributes',
		body: 'json',
		riskLevel: 'write',
		description:
			'Prepare a new field. It appears once objects.applyChanges runs.',
	},
	'objects.get': {
		method: 'GET',
		path: '/object_manager_attributes/{id}',
		riskLevel: 'read',
		description: 'Get one field.',
	},
	'objects.update': {
		method: 'PUT',
		path: '/object_manager_attributes/{id}',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Change a field of the forms. Label, screens, position and active change at once for everyone. Only data_option waits for objects.applyChanges. Zammad finds the field by object and name, and replaces its options and screens. A secret in data_option is shown as ********** and has to be given again.',
	},
	'objects.delete': {
		method: 'DELETE',
		path: '/object_manager_attributes/{id}',
		empty: true,
		riskLevel: 'destructive',
		description:
			'Mark a field for deletion. objects.applyChanges then deletes it with its values in every record.',
	},
	'objects.applyChanges': {
		method: 'POST',
		path: '/object_manager_attributes_execute_migrations',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Apply all prepared changes of fields to the database, also those of other people. Fields marked for deletion lose their values for good, and Zammad may need a restart.',
	},
	'objects.discardChanges': {
		method: 'POST',
		path: '/object_manager_attributes_discard_changes',
		empty: true,
		riskLevel: 'destructive',
		description:
			'Throw away all prepared changes of fields, also those of other people. The label, screens, position and active of objects.update were saved at once and stay as they are.',
	},
	'notifications.list': {
		method: 'GET',
		path: '/online_notifications?expand=true',
		riskLevel: 'read',
		description: 'List the notifications of the user of this token.',
	},
	'notifications.get': {
		method: 'GET',
		path: '/online_notifications/{id}?expand=true',
		riskLevel: 'read',
		description: 'Get one notification.',
	},
	'notifications.setSeen': {
		method: 'PUT',
		path: '/online_notifications/{id}?expand=true',
		body: 'json',
		riskLevel: 'write',
		description: 'Mark a notification as read or unread.',
	},
	'notifications.delete': {
		method: 'DELETE',
		path: '/online_notifications/{id}',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a notification.',
	},
	'notifications.markAllRead': {
		method: 'POST',
		path: '/online_notifications/mark_all_as_read',
		empty: true,
		riskLevel: 'write',
		description: 'Mark all notifications of the user of this token as read.',
	},
	'notifications.deleteAll': {
		method: 'DELETE',
		path: '/online_notifications/clear_all',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete all notifications of the user of this token.',
	},
	'checklists.get': {
		method: 'GET',
		path: '/checklists/{id}',
		riskLevel: 'read',
		description:
			'Get the checklist of a ticket. tickets.get shows its id as checklist_id.',
	},
	'checklists.update': {
		method: 'PATCH',
		path: '/checklists/{id}',
		body: 'json',
		riskLevel: 'write',
		description:
			'Rename a checklist or change the order of its items. Fields you leave out keep their value.',
	},
	'checklists.delete': {
		method: 'DELETE',
		path: '/checklists/{id}',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a checklist with its items.',
	},
	'checklists.create': {
		method: 'POST',
		path: '/checklists',
		body: 'json',
		riskLevel: 'write',
		description:
			'Add a checklist to a ticket, empty or from a template. A ticket has one at most.',
	},
	'checklistItems.get': {
		method: 'GET',
		path: '/checklist_items/{id}',
		riskLevel: 'read',
		description: 'Get one item of a checklist.',
	},
	'checklistItems.update': {
		method: 'PATCH',
		path: '/checklist_items/{id}',
		body: 'json',
		riskLevel: 'write',
		description:
			'Tick an item or change its text. Fields you leave out keep their value.',
	},
	'checklistItems.delete': {
		method: 'DELETE',
		path: '/checklist_items/{id}',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete an item of a checklist.',
	},
	'checklistItems.create': {
		method: 'POST',
		path: '/checklist_items',
		body: 'json',
		riskLevel: 'write',
		description:
			'Add an item to a checklist. With ticket_id, the ticket gets a checklist if it has none.',
	},
	'checklistItems.createMany': {
		method: 'POST',
		path: '/checklist_items/create_bulk',
		body: 'json',
		riskLevel: 'write',
		description: 'Add several items to a checklist.',
	},
	'checklistTemplates.list': {
		method: 'GET',
		path: '/checklist_templates',
		query: ['page', 'per_page'],
		riskLevel: 'read',
		description: 'List checklist templates.',
	},
	'checklistTemplates.create': {
		method: 'POST',
		path: '/checklist_templates',
		body: 'json',
		riskLevel: 'write',
		description: 'Add a checklist template.',
	},
	'checklistTemplates.get': {
		method: 'GET',
		path: '/checklist_templates/{id}',
		riskLevel: 'read',
		description: 'Get one checklist template.',
	},
	'checklistTemplates.update': {
		method: 'PATCH',
		path: '/checklist_templates/{id}',
		body: 'json',
		riskLevel: 'write',
		description:
			'Change a checklist template. items replaces all items it has; fields you leave out keep their value. Checklists made before stay as they are.',
	},
	'checklistTemplates.delete': {
		method: 'DELETE',
		path: '/checklist_templates/{id}',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a checklist template.',
	},
	'sharedDrafts.get': {
		method: 'GET',
		path: '/tickets/{ticket_id}/shared_draft',
		riskLevel: 'read',
		description:
			'Get the draft answer agents share on a ticket. shared_draft_id is null without one.',
	},
	'sharedDrafts.set': {
		method: 'PUT',
		path: '/tickets/{ticket_id}/shared_draft',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Save the draft answer of a ticket for all its agents. It is not sent. A draft that is there already, also of someone else, is replaced for good.',
	},
	'sharedDrafts.delete': {
		method: 'DELETE',
		path: '/tickets/{ticket_id}/shared_draft',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete the draft answer of a ticket.',
	},
	'knowledgeBase.load': {
		method: 'POST',
		path: '/knowledge_bases/init',
		riskLevel: 'read',
		description:
			'Get all knowledge bases with their languages, categories and answers, without the texts. Start here to find ids.',
	},
	'knowledgeBase.get': {
		method: 'GET',
		path: '/knowledge_bases/{kb}',
		riskLevel: 'read',
		description: 'Get the settings of a knowledge base.',
	},
	'knowledgeBase.search': {
		method: 'POST',
		path: '/knowledge_bases/search',
		body: 'json',
		riskLevel: 'read',
		description:
			'Search answers and categories. The id of a hit is that of its translation.',
	},
	'knowledgeBase.update': {
		method: 'PATCH',
		path: '/knowledge_bases/manage/{kb}',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Change the look or address of a knowledge base. Visitors see it at once. Fields you leave out keep their value.',
	},
	'knowledgeBase.getPermissions': {
		method: 'GET',
		path: '/knowledge_bases/{kb}/permissions',
		riskLevel: 'read',
		description: 'Get which roles can read or edit a knowledge base.',
	},
	'knowledgeBase.setPermissions': {
		method: 'PUT',
		path: '/knowledge_bases/{kb}/permissions',
		body: 'json',
		riskLevel: 'destructive',
		description: 'Set which roles can read or edit a knowledge base.',
	},
	'kbCategories.get': {
		method: 'GET',
		path: '/knowledge_bases/{kb}/categories/{id}',
		riskLevel: 'read',
		description: 'Get one category with its answers.',
	},
	'kbCategories.update': {
		method: 'PATCH',
		path: '/knowledge_bases/{kb}/categories/{id}',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Change the title, icon or place of a category. Visitors see it at once. Fields you leave out keep their value.',
	},
	'kbCategories.delete': {
		method: 'DELETE',
		path: '/knowledge_bases/{kb}/categories/{id}',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a category. Zammad refuses this while it has answers or categories in it.',
	},
	'kbCategories.create': {
		method: 'POST',
		path: '/knowledge_bases/{kb}/categories',
		body: 'json',
		riskLevel: 'write',
		description:
			'Add a category. Visitors see it once it has a published answer.',
	},
	'kbCategories.getPermissions': {
		method: 'GET',
		path: '/knowledge_bases/{kb}/categories/{id}/permissions',
		riskLevel: 'read',
		description: 'Get which roles can read or edit a category.',
	},
	'kbCategories.setPermissions': {
		method: 'PUT',
		path: '/knowledge_bases/{kb}/categories/{id}/permissions',
		body: 'json',
		riskLevel: 'destructive',
		description: 'Set which roles can read or edit a category.',
	},
	'kbCategories.reorderRoot': {
		method: 'PATCH',
		path: '/knowledge_bases/{kb}/categories/reorder_root_categories',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Set the order of the top categories, and turn on manual sorting for them. Visitors see it at once.',
	},
	'kbCategories.reorderChildren': {
		method: 'PATCH',
		path: '/knowledge_bases/{kb}/categories/{id}/reorder_categories',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Set the order of the categories inside a category, and turn on manual sorting for them. Visitors see it at once.',
	},
	'kbCategories.reorderAnswers': {
		method: 'PATCH',
		path: '/knowledge_bases/{kb}/categories/{id}/reorder_answers',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Set the order of the answers in a category, and turn on manual sorting for them. Visitors see it at once.',
	},
	'kbAnswers.get': {
		method: 'GET',
		path: '/knowledge_bases/{kb}/answers/{id}',
		query: ['include_contents'],
		comma: ['include_contents'],
		riskLevel: 'read',
		description:
			'Get one answer. For its text, give the ids of its contents, which are in content_id of its translations.',
	},
	'kbAnswers.update': {
		method: 'PATCH',
		path: '/knowledge_bases/{kb}/answers/{id}',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Change an answer. When it is published, visitors see the change at once. Fields you leave out keep their value.',
	},
	'kbAnswers.delete': {
		method: 'DELETE',
		path: '/knowledge_bases/{kb}/answers/{id}',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete an answer in every language.',
	},
	'kbAnswers.create': {
		method: 'POST',
		path: '/knowledge_bases/{kb}/answers',
		body: 'json',
		riskLevel: 'write',
		description: 'Add an answer as a draft, which only editors see.',
	},
	'kbAnswers.publish': {
		method: 'POST',
		path: '/knowledge_bases/{kb}/answers/{id}/publish',
		empty: true,
		riskLevel: 'destructive',
		description: 'Publish an answer for all visitors of the help pages.',
	},
	'kbAnswers.makeInternal': {
		method: 'POST',
		path: '/knowledge_bases/{kb}/answers/{id}/internal',
		empty: true,
		riskLevel: 'destructive',
		description:
			'Show a draft answer to the people with a reader role, not to visitors.',
	},
	'kbAnswers.archive': {
		method: 'POST',
		path: '/knowledge_bases/{kb}/answers/{id}/archive',
		empty: true,
		riskLevel: 'destructive',
		description:
			'Take an answer off the help pages. kbAnswers.unarchive brings it back.',
	},
	'kbAnswers.unarchive': {
		method: 'POST',
		path: '/knowledge_bases/{kb}/answers/{id}/unarchive',
		empty: true,
		riskLevel: 'destructive',
		description:
			'Bring an archived answer back. One that was published is public again.',
	},
	'kbAnswers.addAttachment': {
		method: 'POST',
		path: '/knowledge_bases/{kb}/answers/{answer}/attachments',
		body: 'multipart',
		files: ['file'],
		empty: true,
		riskLevel: 'destructive',
		description:
			'Attach a file to an answer. When the answer is published, visitors can download it.',
	},
	'kbAnswers.deleteAttachment': {
		method: 'DELETE',
		path: '/knowledge_bases/{kb}/answers/{answer}/attachments/{id}',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a file of an answer.',
	},
	'search.all': {
		method: 'GET',
		path: '/search',
		query: ['query', 'limit'],
		riskLevel: 'read',
		description:
			'Search tickets, users, organizations and answers at once. The records are in assets, by kind and id.',
	},
	'auditLogs.list': {
		method: 'GET',
		path: '/audit_logs?expand=true',
		query: ['page', 'per_page', 'sort_by', 'order_by'],
		riskLevel: 'read',
		description:
			'List changes of the settings of the account, with who made them. Needs Zammad 7.3.',
	},
	'auditLogs.search': {
		method: 'GET',
		path: '/audit_logs/search?expand=true&with_total_count=true',
		query: ['query', 'page', 'per_page', 'sort_by', 'order_by'],
		riskLevel: 'read',
		description: 'Find changes of the settings of the account.',
	},
	'auditLogs.get': {
		method: 'GET',
		path: '/audit_logs/{id}?expand=true',
		riskLevel: 'read',
		description: 'Get one change with the values before and after.',
	},
	'privacyTasks.list': {
		method: 'GET',
		path: '/data_privacy_tasks?expand=true',
		query: ['page', 'per_page', 'sort_by', 'order_by'],
		riskLevel: 'read',
		description: 'List the deletions of people and tickets, with their state.',
	},
	'privacyTasks.create': {
		method: 'POST',
		path: '/data_privacy_tasks?expand=true',
		body: 'json',
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a user with all tickets they are the customer of, or one ticket, for good. It runs in the background within minutes and cannot be undone.',
	},
	'privacyTasks.get': {
		method: 'GET',
		path: '/data_privacy_tasks/{id}?expand=true',
		riskLevel: 'read',
		description: 'See how far a deletion is.',
	},
} as const satisfies Record<string, Route>;
