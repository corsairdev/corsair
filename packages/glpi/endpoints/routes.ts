import type { Route } from '../transport';

// https://help.glpi-project.org/documentation/modules/configuration/general/api
export const routes = {
	'session.get': {
		method: 'GET',
		path: '/session',
		riskLevel: 'read',
		description:
			'Gives the account Corsair acts as, its entities and profiles, and the time on the server. Other operations reach only what is in active_entities.',
	},
	'entities.list': {
		method: 'GET',
		path: '/Administration/Entity',
		query: ['filter', 'sort', 'order', 'start', 'limit'],
		list: true,
		riskLevel: 'read',
		description:
			'Lists the entities, which are the companies or departments GLPI is divided into. Gives 100 at a time unless limit says otherwise.',
	},
	'entities.get': {
		method: 'GET',
		path: '/Administration/Entity/{id}',
		riskLevel: 'read',
		description: 'Gives one entity.',
	},
	'tickets.list': {
		method: 'GET',
		path: '/Assistance/Ticket',
		query: ['filter', 'sort', 'order', 'start', 'limit'],
		list: true,
		bin: true,
		riskLevel: 'read',
		description:
			'Lists tickets. The team in the reply shows who asked and who works on it. A filter on the team is not possible. Gives 100 at a time unless limit says otherwise.',
	},
	'tickets.create': {
		method: 'POST',
		path: '/Assistance/Ticket',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Adds a ticket. Add the person who asked and the technicians with team.add. Your GLPI can email the people on it.',
	},
	'tickets.get': {
		method: 'GET',
		path: '/Assistance/Ticket/{id}',
		riskLevel: 'read',
		description: 'Gives one ticket.',
	},
	'tickets.update': {
		method: 'PATCH',
		path: '/Assistance/Ticket/{id}',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Changes a ticket. Fields left out stay. Status 5 or 6 also solves the open tickets linked to it as duplicates. Your GLPI can email the people on it.',
	},
	'tickets.delete': {
		method: 'DELETE',
		path: '/Assistance/Ticket/{id}',
		empty: true,
		riskLevel: 'destructive',
		description:
			'Moves a ticket to the trash. trash.restore brings it back. Your GLPI can email the people on it.',
	},
	'changes.list': {
		method: 'GET',
		path: '/Assistance/Change',
		query: ['filter', 'sort', 'order', 'start', 'limit'],
		list: true,
		bin: true,
		riskLevel: 'read',
		description:
			'Lists changes. The team in the reply shows who asked and who works on it. A filter on the team is not possible. Gives 100 at a time unless limit says otherwise.',
	},
	'changes.create': {
		method: 'POST',
		path: '/Assistance/Change',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Adds a change. Add the person who asked and the technicians with team.add. Your GLPI can email the people on it.',
	},
	'changes.get': {
		method: 'GET',
		path: '/Assistance/Change/{id}',
		riskLevel: 'read',
		description: 'Gives one change.',
	},
	'changes.update': {
		method: 'PATCH',
		path: '/Assistance/Change/{id}',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Changes a change. Fields left out stay. Your GLPI can email the people on it.',
	},
	'changes.delete': {
		method: 'DELETE',
		path: '/Assistance/Change/{id}',
		empty: true,
		riskLevel: 'destructive',
		description:
			'Moves a change to the trash. trash.restore brings it back. Your GLPI can email the people on it.',
	},
	'problems.list': {
		method: 'GET',
		path: '/Assistance/Problem',
		query: ['filter', 'sort', 'order', 'start', 'limit'],
		list: true,
		bin: true,
		riskLevel: 'read',
		description:
			'Lists problems. The team in the reply shows who asked and who works on it. A filter on the team is not possible. Gives 100 at a time unless limit says otherwise.',
	},
	'problems.create': {
		method: 'POST',
		path: '/Assistance/Problem',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Adds a problem. Add the person who asked and the technicians with team.add. Your GLPI can email the people on it.',
	},
	'problems.get': {
		method: 'GET',
		path: '/Assistance/Problem/{id}',
		riskLevel: 'read',
		description: 'Gives one problem.',
	},
	'problems.update': {
		method: 'PATCH',
		path: '/Assistance/Problem/{id}',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Changes a problem. Fields left out stay. Your GLPI can email the people on it.',
	},
	'problems.delete': {
		method: 'DELETE',
		path: '/Assistance/Problem/{id}',
		empty: true,
		riskLevel: 'destructive',
		description:
			'Moves a problem to the trash. trash.restore brings it back. Your GLPI can email the people on it.',
	},
	'timeline.list': {
		method: 'GET',
		path: '/Assistance/{itemtype}/{items_id}/Timeline',
		list: true,
		riskLevel: 'read',
		description:
			'Gives what happened on a ticket, change or problem: followups, tasks, approvals, solutions and documents, up to 1000 of each kind. unread names the kinds GLPI could not read for this account.',
	},
	'followups.list': {
		method: 'GET',
		path: '/Assistance/{itemtype}/{items_id}/Timeline/Followup',
		list: true,
		riskLevel: 'read',
		description:
			'Lists the followups of a ticket, change or problem, up to 1000.',
	},
	'followups.create': {
		method: 'POST',
		path: '/Assistance/{itemtype}/{items_id}/Timeline/Followup',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Adds a followup to a ticket, change or problem. With is_private false the person who asked can read it. On a ticket that was merged into another one, it is copied to that one. When this account asked for the ticket and does not work on it, a solved, closed or waiting ticket opens again. Your GLPI can email the people on it.',
	},
	'followups.get': {
		method: 'GET',
		path: '/Assistance/{itemtype}/{items_id}/Timeline/Followup/{id}',
		riskLevel: 'read',
		description: 'Gives one followup.',
	},
	'followups.update': {
		method: 'PATCH',
		path: '/Assistance/{itemtype}/{items_id}/Timeline/Followup/{id}',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Changes a followup. Fields left out stay. Your GLPI can email the people on it.',
	},
	'followups.delete': {
		method: 'DELETE',
		path: '/Assistance/{itemtype}/{items_id}/Timeline/Followup/{id}',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes a followup of a ticket, change or problem for good.',
	},
	'ticketTasks.list': {
		method: 'GET',
		path: '/Assistance/{itemtype}/{items_id}/Timeline/Task',
		list: true,
		riskLevel: 'read',
		description: 'Lists the tasks of a ticket, change or problem, up to 1000.',
	},
	'ticketTasks.create': {
		method: 'POST',
		path: '/Assistance/{itemtype}/{items_id}/Timeline/Task',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Adds a task to a ticket, change or problem. Your GLPI can email the people on it.',
	},
	'ticketTasks.get': {
		method: 'GET',
		path: '/Assistance/{itemtype}/{items_id}/Timeline/Task/{id}',
		riskLevel: 'read',
		description: 'Gives one task.',
	},
	'ticketTasks.update': {
		method: 'PATCH',
		path: '/Assistance/{itemtype}/{items_id}/Timeline/Task/{id}',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Changes a task. Fields left out stay. Your GLPI can email the people on it.',
	},
	'ticketTasks.delete': {
		method: 'DELETE',
		path: '/Assistance/{itemtype}/{items_id}/Timeline/Task/{id}',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes a task of a ticket, change or problem for good.',
	},
	'solutions.list': {
		method: 'GET',
		path: '/Assistance/{itemtype}/{items_id}/Timeline/Solution',
		list: true,
		riskLevel: 'read',
		description:
			'Lists the solutions of a ticket, change or problem, up to 1000.',
	},
	'solutions.create': {
		method: 'POST',
		path: '/Assistance/{itemtype}/{items_id}/Timeline/Solution',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Adds a solution to a ticket, change or problem. The ticket, change or problem is solved with it, and a ticket is closed at once where the entity is set up that way. The open tickets linked to it as duplicates get the same solution and are solved too. Your GLPI can email the people on it.',
	},
	'solutions.get': {
		method: 'GET',
		path: '/Assistance/{itemtype}/{items_id}/Timeline/Solution/{id}',
		riskLevel: 'read',
		description: 'Gives one solution.',
	},
	'solutions.update': {
		method: 'PATCH',
		path: '/Assistance/{itemtype}/{items_id}/Timeline/Solution/{id}',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Changes a solution. Fields left out stay. Your GLPI can email the people on it.',
	},
	'solutions.delete': {
		method: 'DELETE',
		path: '/Assistance/{itemtype}/{items_id}/Timeline/Solution/{id}',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes a solution of a ticket, change or problem for good.',
	},
	'approvals.list': {
		method: 'GET',
		path: '/Assistance/{itemtype}/{items_id}/Timeline/Validation',
		list: true,
		riskLevel: 'read',
		description:
			'Lists the approvals of a ticket or change, up to 1000. Status 2 waits, 3 is accepted, 4 is refused.',
	},
	'approvals.request': {
		method: 'POST',
		path: '/Assistance/{itemtype}/{items_id}/Timeline/Validation',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Asks a person or a group to approve a ticket or change. Your GLPI can email the people on it.',
	},
	'approvals.get': {
		method: 'GET',
		path: '/Assistance/{itemtype}/{items_id}/Timeline/Validation/{id}',
		riskLevel: 'read',
		description: 'Gives one approval.',
	},
	'approvals.answer': {
		method: 'PATCH',
		path: '/Assistance/{itemtype}/{items_id}/Timeline/Validation/{id}',
		body: 'json',
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Accepts or refuses an approval you were asked for. The answer cannot be changed later. Your GLPI can email the people on it.',
	},
	'approvals.delete': {
		method: 'DELETE',
		path: '/Assistance/{itemtype}/{items_id}/Timeline/Validation/{id}',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes an approval for good, with its answer. The approval state of the ticket or change is worked out again from the others, so removing one that waits or was refused can make it approved.',
	},
	'attachments.list': {
		method: 'GET',
		path: '/Assistance/{itemtype}/{items_id}/Timeline/Document',
		list: true,
		riskLevel: 'read',
		description:
			'Lists the documents on a ticket, change or problem, up to 1000. documents.download gives the file.',
	},
	'team.list': {
		method: 'GET',
		path: '/Assistance/{itemtype}/{items_id}/TeamMember',
		list: true,
		riskLevel: 'read',
		description:
			'Lists who asked for a ticket, change or problem, who works on it and who follows it.',
	},
	'team.add': {
		method: 'POST',
		path: '/Assistance/{itemtype}/{items_id}/TeamMember',
		body: 'json',
		empty: true,
		riskLevel: 'destructive',
		description:
			'Adds a person, group or supplier to a ticket, change or problem. A new ticket counts as assigned once someone works on it. Your GLPI can email the people on it.',
	},
	'team.remove': {
		method: 'DELETE',
		path: '/Assistance/{itemtype}/{items_id}/TeamMember',
		body: 'json',
		empty: true,
		riskLevel: 'destructive',
		description:
			'Takes a person, group or supplier off a ticket, change or problem. Your GLPI can email the people on it.',
	},
	'costs.list': {
		method: 'GET',
		path: '/Assistance/{itemtype}/{items_id}/Cost',
		query: ['start', 'limit'],
		list: true,
		riskLevel: 'read',
		description:
			'Lists the costs of a ticket, change or problem. Gives 100 at a time unless limit says otherwise.',
	},
	'costs.create': {
		method: 'POST',
		path: '/Assistance/{itemtype}/{items_id}/Cost',
		body: 'json',
		riskLevel: 'write',
		description: 'Adds a cost to a ticket, change or problem.',
	},
	'costs.get': {
		method: 'GET',
		path: '/Assistance/{itemtype}/{items_id}/Cost/{id}',
		riskLevel: 'read',
		description: 'Gives one cost.',
	},
	'costs.update': {
		method: 'PATCH',
		path: '/Assistance/{itemtype}/{items_id}/Cost/{id}',
		body: 'json',
		riskLevel: 'write',
		description: 'Changes a cost. Fields left out stay.',
	},
	'costs.delete': {
		method: 'DELETE',
		path: '/Assistance/{itemtype}/{items_id}/Cost/{id}',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes a cost of a ticket, change or problem for good.',
	},
	'linkedArticles.list': {
		method: 'GET',
		path: '/Assistance/{itemtype}/{items_id}/KBArticle',
		query: ['start', 'limit'],
		list: true,
		riskLevel: 'read',
		description:
			'Lists the knowledge articles linked to a ticket, change or problem. Gives 100 at a time unless limit says otherwise.',
	},
	'linkedArticles.link': {
		method: 'POST',
		path: '/Assistance/{itemtype}/{items_id}/KBArticle',
		body: 'json',
		riskLevel: 'write',
		description: 'Links a knowledge article to a ticket, change or problem.',
	},
	'linkedArticles.unlink': {
		method: 'DELETE',
		path: '/Assistance/{itemtype}/{items_id}/KBArticle/{id}',
		empty: true,
		riskLevel: 'destructive',
		description: 'Removes the link to a knowledge article. The article stays.',
	},
	'pendingReasons.get': {
		method: 'GET',
		path: '/Assistance/{itemtype}/{items_id}/PendingReason',
		riskLevel: 'read',
		description:
			'Gives why a ticket, change or problem is pending, with its automatic reminders. One without a pending reason answers that there is no such record.',
	},
	'stats.listReports': {
		method: 'GET',
		path: '/Assistance/Stat',
		list: true,
		riskLevel: 'read',
		description:
			'Lists the statistics there are, with the fields each one can be grouped by.',
	},
	'stats.getOverTime': {
		method: 'GET',
		path: '/Assistance/Stat/{itemtype}/Global',
		query: ['date_start', 'date_end'],
		riskLevel: 'read',
		description:
			'Counts opened, solved, late and closed tickets, changes or problems per month, with average times in seconds.',
	},
	'stats.groupByField': {
		method: 'GET',
		path: '/Assistance/Stat/{itemtype}/Characteristics',
		query: ['date_start', 'date_end', 'field'],
		list: true,
		riskLevel: 'read',
		description:
			'Counts tickets, changes or problems for each technician, requester, category, priority and more.',
	},
	'stats.groupByAsset': {
		method: 'GET',
		path: '/Assistance/Stat/{itemtype}/Asset',
		query: ['date_start', 'date_end'],
		list: true,
		riskLevel: 'read',
		description:
			'Counts tickets, changes or problems for each asset they are about.',
	},
	'stats.groupByAssetField': {
		method: 'GET',
		path: '/Assistance/Stat/{itemtype}/AssetCharacteristics',
		query: ['date_start', 'date_end', 'field'],
		list: true,
		riskLevel: 'read',
		description:
			'Counts tickets, changes or problems by the type, model, system, place or parts of the assets they are about.',
	},
	'users.list': {
		method: 'GET',
		path: '/Administration/User',
		query: ['filter', 'sort', 'order', 'start', 'limit'],
		list: true,
		bin: true,
		riskLevel: 'read',
		description:
			'Lists the people with an account. Gives 100 at a time unless limit says otherwise.',
	},
	'users.create': {
		method: 'POST',
		path: '/Administration/User',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Adds a person. The person gets the default profile of GLPI with its rights at once. The account has no password and no email address yet, which an administrator sets in GLPI.',
	},
	'users.get': {
		method: 'GET',
		path: '/Administration/User/{id}',
		riskLevel: 'read',
		description: 'Gives one person.',
	},
	'users.update': {
		method: 'PATCH',
		path: '/Administration/User/{id}',
		body: 'json',
		riskLevel: 'write',
		description: 'Changes a person. Fields left out stay.',
	},
	'users.setActive': {
		method: 'PATCH',
		path: '/Administration/User/{id}',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Locks or opens an account. The account Corsair uses is refused.',
	},
	'users.delete': {
		method: 'DELETE',
		path: '/Administration/User/{id}',
		empty: true,
		riskLevel: 'destructive',
		description:
			'Moves an account to the trash, which locks it. trash.restore brings it back. A person who also has rights in entities outside those of this account is refused, and so is the account Corsair uses.',
	},
	'users.listUsedItems': {
		method: 'GET',
		path: '/Administration/User/{id}/UsedItem',
		query: ['start', 'limit'],
		list: true,
		riskLevel: 'read',
		description:
			'Lists the assets a person uses, as type and id. Gives 100 at a time unless limit says otherwise.',
	},
	'users.listManagedItems': {
		method: 'GET',
		path: '/Administration/User/{id}/ManagedItem',
		query: ['start', 'limit'],
		list: true,
		riskLevel: 'read',
		description:
			'Lists the assets a technician is in charge of, as type and id. Gives 100 at a time unless limit says otherwise.',
	},
	'groups.list': {
		method: 'GET',
		path: '/Administration/Group',
		query: ['filter', 'sort', 'order', 'start', 'limit'],
		list: true,
		riskLevel: 'read',
		description:
			'Lists the groups. Their members are not part of the API. Gives 100 at a time unless limit says otherwise.',
	},
	'groups.get': {
		method: 'GET',
		path: '/Administration/Group/{id}',
		riskLevel: 'read',
		description: 'Gives one group.',
	},
	'profiles.list': {
		method: 'GET',
		path: '/Administration/Profile',
		query: ['filter', 'sort', 'order', 'start', 'limit'],
		list: true,
		riskLevel: 'read',
		description:
			'Lists the profiles, which hold the rights of people. Gives 100 at a time unless limit says otherwise.',
	},
	'assets.search': {
		method: 'GET',
		path: '/Assets/Global',
		query: ['filter', 'start', 'limit'],
		list: true,
		bin: true,
		riskLevel: 'read',
		description:
			'Finds assets of every type at once, such as by serial number or by the person who uses them. Gives 100 at a time unless limit says otherwise.',
	},
	'assets.list': {
		method: 'GET',
		path: '/Assets/{itemtype}',
		query: ['filter', 'sort', 'order', 'start', 'limit'],
		list: true,
		bin: true,
		templates: true,
		riskLevel: 'read',
		description:
			'Lists the computers, monitors, network devices, peripherals, phones, printers or appliances. Gives 100 at a time unless limit says otherwise.',
	},
	'assets.create': {
		method: 'POST',
		path: '/Assets/{itemtype}',
		body: 'json',
		riskLevel: 'write',
		description: 'Adds an asset.',
	},
	'assets.get': {
		method: 'GET',
		path: '/Assets/{itemtype}/{id}',
		riskLevel: 'read',
		description: 'Gives one asset.',
	},
	'assets.update': {
		method: 'PATCH',
		path: '/Assets/{itemtype}/{id}',
		body: 'json',
		riskLevel: 'write',
		description:
			'Changes an asset. Fields left out stay. On a device the inventory agent of GLPI reports, the agent no longer updates a field that was changed here.',
	},
	'assets.delete': {
		method: 'DELETE',
		path: '/Assets/{itemtype}/{id}',
		empty: true,
		riskLevel: 'destructive',
		description:
			'Moves an asset to the trash. trash.restore brings it back. The inventory agent can bring back a device it still reports.',
	},
	'installations.list': {
		method: 'GET',
		path: '/Assets/{itemtype}/{items_id}/SoftwareInstallation',
		query: ['start', 'limit'],
		list: true,
		riskLevel: 'read',
		description:
			'Lists the software versions installed on an asset. Gives 100 at a time unless limit says otherwise.',
	},
	'installations.add': {
		method: 'POST',
		path: '/Assets/{itemtype}/{items_id}/SoftwareInstallation',
		body: 'json',
		riskLevel: 'write',
		description:
			'Notes that a software version is installed on an asset. Nothing is installed on the machine.',
	},
	'installations.remove': {
		method: 'DELETE',
		path: '/Assets/{itemtype}/{items_id}/SoftwareInstallation/{id}',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Removes the note that a version is installed. The machine is not touched.',
	},
	'assetDetails.listVolumes': {
		method: 'GET',
		path: '/Assets/{itemtype}/{items_id}/Volume',
		query: ['start', 'limit'],
		list: true,
		riskLevel: 'read',
		description:
			'Lists the disks and partitions of an asset with total and free space. Gives 100 at a time unless limit says otherwise.',
	},
	'assetDetails.listOperatingSystems': {
		method: 'GET',
		path: '/Assets/{itemtype}/{items_id}/OSInstallation',
		query: ['start', 'limit'],
		list: true,
		riskLevel: 'read',
		description:
			'Gives the operating system of an asset with its version. Gives 100 at a time unless limit says otherwise.',
	},
	'assetDetails.listAntivirus': {
		method: 'GET',
		path: '/Assets/{itemtype}/{items_id}/Antivirus',
		query: ['start', 'limit'],
		list: true,
		riskLevel: 'read',
		description:
			'Lists the antivirus software of an asset and whether it is up to date. Gives 100 at a time unless limit says otherwise.',
	},
	'assetDetails.listVirtualMachines': {
		method: 'GET',
		path: '/Assets/{itemtype}/{items_id}/VirtualMachine',
		query: ['start', 'limit'],
		list: true,
		riskLevel: 'read',
		description:
			'Lists the virtual machines on an asset. Gives 100 at a time unless limit says otherwise.',
	},
	'assetDetails.listComponents': {
		method: 'GET',
		path: '/Assets/{itemtype}/{items_id}/Component/{component}',
		query: ['start', 'limit'],
		list: true,
		riskLevel: 'read',
		description:
			'Lists the parts of one kind in an asset, such as its memory or processors. Gives 100 at a time unless limit says otherwise.',
	},
	'financials.get': {
		method: 'GET',
		path: '/Assets/{itemtype}/{items_id}/Infocom',
		riskLevel: 'read',
		description: 'Gives the price, dates, supplier and warranty of an asset.',
	},
	'financials.create': {
		method: 'POST',
		path: '/Assets/{itemtype}/{items_id}/Infocom',
		body: 'json',
		riskLevel: 'write',
		description:
			'Adds price, dates, supplier and warranty to an asset that has none of it yet.',
	},
	'financials.update': {
		method: 'PATCH',
		path: '/Assets/{itemtype}/{items_id}/Infocom',
		body: 'json',
		riskLevel: 'write',
		description:
			'Changes price, dates, supplier or warranty of an asset. Fields left out stay.',
	},
	'financials.delete': {
		method: 'DELETE',
		path: '/Assets/{itemtype}/{items_id}/Infocom',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes price, dates, supplier and warranty of an asset for good. The asset stays.',
	},
	'assetContracts.list': {
		method: 'GET',
		path: '/Assets/{itemtype}/{items_id}/Contract',
		query: ['start', 'limit'],
		list: true,
		riskLevel: 'read',
		description:
			'Lists the contracts that cover an asset. Gives 100 at a time unless limit says otherwise.',
	},
	'assetContracts.link': {
		method: 'POST',
		path: '/Assets/{itemtype}/{items_id}/Contract',
		body: 'json',
		riskLevel: 'write',
		description: 'Links an asset to a contract.',
	},
	'assetContracts.unlink': {
		method: 'DELETE',
		path: '/Assets/{itemtype}/{items_id}/Contract/{id}',
		empty: true,
		riskLevel: 'destructive',
		description: 'Removes the link between an asset and a contract. Both stay.',
	},
	'software.list': {
		method: 'GET',
		path: '/Assets/Software',
		query: ['filter', 'sort', 'order', 'start', 'limit'],
		list: true,
		bin: true,
		templates: true,
		riskLevel: 'read',
		description:
			'Lists the software titles. Gives 100 at a time unless limit says otherwise.',
	},
	'software.create': {
		method: 'POST',
		path: '/Assets/Software',
		body: 'json',
		riskLevel: 'write',
		description: 'Adds a software title.',
	},
	'software.get': {
		method: 'GET',
		path: '/Assets/Software/{id}',
		riskLevel: 'read',
		description: 'Gives one software title.',
	},
	'software.update': {
		method: 'PATCH',
		path: '/Assets/Software/{id}',
		body: 'json',
		riskLevel: 'write',
		description: 'Changes a software title. Fields left out stay.',
	},
	'software.delete': {
		method: 'DELETE',
		path: '/Assets/Software/{id}',
		empty: true,
		riskLevel: 'destructive',
		description:
			'Moves a software title to the trash. trash.restore brings it back.',
	},
	'softwareVersions.list': {
		method: 'GET',
		path: '/Assets/Software/{software_id}/Version',
		query: ['start', 'limit'],
		list: true,
		riskLevel: 'read',
		description:
			'Lists the versions of a software title. Gives 100 at a time unless limit says otherwise.',
	},
	'softwareVersions.create': {
		method: 'POST',
		path: '/Assets/Software/{software_id}/Version',
		body: 'json',
		riskLevel: 'write',
		description: 'Adds a version to a software title.',
	},
	'softwareVersions.update': {
		method: 'PATCH',
		path: '/Assets/Software/{software_id}/Version/{id}',
		body: 'json',
		riskLevel: 'write',
		description: 'Changes a version. Fields left out stay.',
	},
	'softwareVersions.delete': {
		method: 'DELETE',
		path: '/Assets/Software/{software_id}/Version/{id}',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a version for good, with the notes of where it is installed.',
	},
	'licenses.list': {
		method: 'GET',
		path: '/Management/License',
		query: ['filter', 'sort', 'order', 'start', 'limit'],
		list: true,
		bin: true,
		riskLevel: 'read',
		description:
			'Lists the software licenses. The API does not say which software a license is for. Gives 100 at a time unless limit says otherwise.',
	},
	'licenses.create': {
		method: 'POST',
		path: '/Management/License',
		body: 'json',
		riskLevel: 'write',
		description: 'Adds a license.',
	},
	'licenses.get': {
		method: 'GET',
		path: '/Management/License/{id}',
		riskLevel: 'read',
		description: 'Gives one license.',
	},
	'licenses.update': {
		method: 'PATCH',
		path: '/Management/License/{id}',
		body: 'json',
		riskLevel: 'write',
		description: 'Changes a license. Fields left out stay.',
	},
	'licenses.delete': {
		method: 'DELETE',
		path: '/Management/License/{id}',
		empty: true,
		riskLevel: 'destructive',
		description: 'Moves a license to the trash. trash.restore brings it back.',
	},
	'contracts.list': {
		method: 'GET',
		path: '/Management/Contract',
		query: ['filter', 'sort', 'order', 'start', 'limit'],
		list: true,
		bin: true,
		templates: true,
		riskLevel: 'read',
		description:
			'Lists the contracts. Gives 100 at a time unless limit says otherwise.',
	},
	'contracts.create': {
		method: 'POST',
		path: '/Management/Contract',
		body: 'json',
		riskLevel: 'write',
		description: 'Adds a contract.',
	},
	'contracts.get': {
		method: 'GET',
		path: '/Management/Contract/{id}',
		riskLevel: 'read',
		description: 'Gives one contract.',
	},
	'contracts.update': {
		method: 'PATCH',
		path: '/Management/Contract/{id}',
		body: 'json',
		riskLevel: 'write',
		description: 'Changes a contract. Fields left out stay.',
	},
	'contracts.delete': {
		method: 'DELETE',
		path: '/Management/Contract/{id}',
		empty: true,
		riskLevel: 'destructive',
		description: 'Moves a contract to the trash. trash.restore brings it back.',
	},
	'suppliers.list': {
		method: 'GET',
		path: '/Management/Supplier',
		query: ['filter', 'sort', 'order', 'start', 'limit'],
		list: true,
		bin: true,
		riskLevel: 'read',
		description:
			'Lists the suppliers. Gives 100 at a time unless limit says otherwise.',
	},
	'suppliers.create': {
		method: 'POST',
		path: '/Management/Supplier',
		body: 'json',
		riskLevel: 'write',
		description: 'Adds a supplier.',
	},
	'suppliers.get': {
		method: 'GET',
		path: '/Management/Supplier/{id}',
		riskLevel: 'read',
		description: 'Gives one supplier.',
	},
	'suppliers.update': {
		method: 'PATCH',
		path: '/Management/Supplier/{id}',
		body: 'json',
		riskLevel: 'write',
		description: 'Changes a supplier. Fields left out stay.',
	},
	'suppliers.delete': {
		method: 'DELETE',
		path: '/Management/Supplier/{id}',
		empty: true,
		riskLevel: 'destructive',
		description: 'Moves a supplier to the trash. trash.restore brings it back.',
	},
	'budgets.list': {
		method: 'GET',
		path: '/Management/Budget',
		query: ['filter', 'sort', 'order', 'start', 'limit'],
		list: true,
		bin: true,
		riskLevel: 'read',
		description:
			'Lists the budgets. Gives 100 at a time unless limit says otherwise.',
	},
	'budgets.create': {
		method: 'POST',
		path: '/Management/Budget',
		body: 'json',
		riskLevel: 'write',
		description: 'Adds a budget.',
	},
	'budgets.get': {
		method: 'GET',
		path: '/Management/Budget/{id}',
		riskLevel: 'read',
		description: 'Gives one budget.',
	},
	'budgets.update': {
		method: 'PATCH',
		path: '/Management/Budget/{id}',
		body: 'json',
		riskLevel: 'write',
		description: 'Changes a budget. Fields left out stay.',
	},
	'budgets.delete': {
		method: 'DELETE',
		path: '/Management/Budget/{id}',
		empty: true,
		riskLevel: 'destructive',
		description: 'Moves a budget to the trash. trash.restore brings it back.',
	},
	'domains.list': {
		method: 'GET',
		path: '/Management/Domain',
		query: ['filter', 'sort', 'order', 'start', 'limit'],
		list: true,
		bin: true,
		templates: true,
		riskLevel: 'read',
		description:
			'Lists the internet domains. Gives 100 at a time unless limit says otherwise.',
	},
	'domains.create': {
		method: 'POST',
		path: '/Management/Domain',
		body: 'json',
		riskLevel: 'write',
		description: 'Adds a domain.',
	},
	'domains.get': {
		method: 'GET',
		path: '/Management/Domain/{id}',
		riskLevel: 'read',
		description: 'Gives one domain.',
	},
	'domains.update': {
		method: 'PATCH',
		path: '/Management/Domain/{id}',
		body: 'json',
		riskLevel: 'write',
		description: 'Changes a domain. Fields left out stay.',
	},
	'domains.delete': {
		method: 'DELETE',
		path: '/Management/Domain/{id}',
		empty: true,
		riskLevel: 'destructive',
		description: 'Moves a domain to the trash. trash.restore brings it back.',
	},
	'documents.list': {
		method: 'GET',
		path: '/Management/Document',
		query: ['filter', 'sort', 'order', 'start', 'limit'],
		list: true,
		bin: true,
		riskLevel: 'read',
		description:
			'Lists the documents. Gives 100 at a time unless limit says otherwise.',
	},
	'documents.create': {
		method: 'POST',
		path: '/Management/Document',
		body: 'json',
		riskLevel: 'write',
		description:
			'Adds a document. A document added this way is a link to a web address, because the API takes no files.',
	},
	'documents.get': {
		method: 'GET',
		path: '/Management/Document/{id}',
		riskLevel: 'read',
		description: 'Gives one document.',
	},
	'documents.update': {
		method: 'PATCH',
		path: '/Management/Document/{id}',
		body: 'json',
		riskLevel: 'write',
		description: 'Changes a document. Fields left out stay.',
	},
	'documents.delete': {
		method: 'DELETE',
		path: '/Management/Document/{id}',
		empty: true,
		riskLevel: 'destructive',
		description: 'Moves a document to the trash. trash.restore brings it back.',
	},
	'certificates.list': {
		method: 'GET',
		path: '/Assets/Certificate',
		query: ['filter', 'sort', 'order', 'start', 'limit'],
		list: true,
		bin: true,
		templates: true,
		riskLevel: 'read',
		description:
			'Lists the certificates. Gives 100 at a time unless limit says otherwise.',
	},
	'certificates.create': {
		method: 'POST',
		path: '/Assets/Certificate',
		body: 'json',
		riskLevel: 'write',
		description: 'Adds a certificate.',
	},
	'certificates.get': {
		method: 'GET',
		path: '/Assets/Certificate/{id}',
		riskLevel: 'read',
		description: 'Gives one certificate.',
	},
	'certificates.update': {
		method: 'PATCH',
		path: '/Assets/Certificate/{id}',
		body: 'json',
		riskLevel: 'write',
		description: 'Changes a certificate. Fields left out stay.',
	},
	'certificates.delete': {
		method: 'DELETE',
		path: '/Assets/Certificate/{id}',
		empty: true,
		riskLevel: 'destructive',
		description:
			'Moves a certificate to the trash. trash.restore brings it back.',
	},
	'documents.download': {
		method: 'GET',
		path: '/Management/Document/{id}/Download',
		reply: 'file',
		accept: '*/*',
		riskLevel: 'read',
		description:
			'Gives the file of a document. A document that is only a link has none.',
	},
	'dropdowns.list': {
		method: 'GET',
		path: '/Dropdowns/{itemtype}',
		query: ['filter', 'sort', 'order', 'start', 'limit'],
		list: true,
		riskLevel: 'read',
		description:
			'Lists the values of one of the lists people choose from, such as statuses, manufacturers, types, models or text templates. Gives 100 at a time unless limit says otherwise.',
	},
	'dropdowns.create': {
		method: 'POST',
		path: '/Dropdowns/{itemtype}',
		body: 'json',
		riskLevel: 'write',
		description: 'Adds a value to one of these lists.',
	},
	'dropdowns.get': {
		method: 'GET',
		path: '/Dropdowns/{itemtype}/{id}',
		riskLevel: 'read',
		description: 'Gives one value.',
	},
	'dropdowns.update': {
		method: 'PATCH',
		path: '/Dropdowns/{itemtype}/{id}',
		body: 'json',
		riskLevel: 'write',
		description: 'Changes a value. Fields left out stay.',
	},
	'dropdowns.delete': {
		method: 'DELETE',
		path: '/Dropdowns/{itemtype}/{id}',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a value from one of these lists for good. Records that use it lose it. Rules of GLPI that use it can be switched off, such as one that assigns tickets.',
	},
	'locations.list': {
		method: 'GET',
		path: '/Dropdowns/Location',
		query: ['filter', 'sort', 'order', 'start', 'limit'],
		list: true,
		riskLevel: 'read',
		description:
			'Lists the locations. Gives 100 at a time unless limit says otherwise.',
	},
	'locations.create': {
		method: 'POST',
		path: '/Dropdowns/Location',
		body: 'json',
		riskLevel: 'write',
		description: 'Adds a location.',
	},
	'locations.get': {
		method: 'GET',
		path: '/Dropdowns/Location/{id}',
		riskLevel: 'read',
		description: 'Gives one location.',
	},
	'locations.update': {
		method: 'PATCH',
		path: '/Dropdowns/Location/{id}',
		body: 'json',
		riskLevel: 'write',
		description: 'Changes a location. Fields left out stay.',
	},
	'locations.delete': {
		method: 'DELETE',
		path: '/Dropdowns/Location/{id}',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a location for good. Records at this location lose it, and the locations below it move up a level. Rules of GLPI that use it can be switched off, such as one that assigns tickets.',
	},
	'itilCategories.list': {
		method: 'GET',
		path: '/Dropdowns/ITILCategory',
		query: ['filter', 'sort', 'order', 'start', 'limit'],
		list: true,
		riskLevel: 'read',
		description:
			'Lists the categories of tickets, changes and problems. Gives 100 at a time unless limit says otherwise.',
	},
	'itilCategories.create': {
		method: 'POST',
		path: '/Dropdowns/ITILCategory',
		body: 'json',
		riskLevel: 'write',
		description: 'Adds a category.',
	},
	'itilCategories.get': {
		method: 'GET',
		path: '/Dropdowns/ITILCategory/{id}',
		riskLevel: 'read',
		description: 'Gives one category.',
	},
	'itilCategories.update': {
		method: 'PATCH',
		path: '/Dropdowns/ITILCategory/{id}',
		body: 'json',
		riskLevel: 'write',
		description: 'Changes a category. Fields left out stay.',
	},
	'itilCategories.setAssignee': {
		method: 'PATCH',
		path: '/Dropdowns/ITILCategory/{id}',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Sets the technician and group that get the new tickets of a category, where the entity assigns tickets by category.',
	},
	'itilCategories.delete': {
		method: 'DELETE',
		path: '/Dropdowns/ITILCategory/{id}',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a category for good. Tickets with it lose it, and the categories below it move up a level. Rules of GLPI that use it can be switched off, such as one that assigns tickets.',
	},
	'projects.list': {
		method: 'GET',
		path: '/Project',
		query: ['filter', 'sort', 'order', 'start', 'limit'],
		list: true,
		bin: true,
		templates: true,
		riskLevel: 'read',
		description:
			'Lists the projects. Gives 100 at a time unless limit says otherwise.',
	},
	'projects.create': {
		method: 'POST',
		path: '/Project',
		body: 'json',
		riskLevel: 'destructive',
		description: 'Adds a project. Your GLPI can email the people on it.',
	},
	'projects.get': {
		method: 'GET',
		path: '/Project/{id}',
		riskLevel: 'read',
		description: 'Gives one project.',
	},
	'projects.update': {
		method: 'PATCH',
		path: '/Project/{id}',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Changes a project. Fields left out stay. Your GLPI can email the people on it.',
	},
	'projects.delete': {
		method: 'DELETE',
		path: '/Project/{id}',
		empty: true,
		riskLevel: 'destructive',
		description:
			'Moves a project to the trash. trash.restore brings it back. Your GLPI can email the people on it.',
	},
	'projectTasks.list': {
		method: 'GET',
		path: '/Project/Task',
		query: ['filter', 'sort', 'order', 'start', 'limit'],
		list: true,
		bin: true,
		riskLevel: 'read',
		description:
			'Lists the tasks of all projects. Filter on project.id for those of one project. Gives 100 at a time unless limit says otherwise.',
	},
	'projectTasks.create': {
		method: 'POST',
		path: '/Project/Task',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Adds a task to a project. Your GLPI can email the people on it.',
	},
	'projectTasks.get': {
		method: 'GET',
		path: '/Project/Task/{id}',
		riskLevel: 'read',
		description: 'Gives one task.',
	},
	'projectTasks.update': {
		method: 'PATCH',
		path: '/Project/Task/{id}',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Changes a task. Fields left out stay. Your GLPI can email the people on it.',
	},
	'projectTasks.delete': {
		method: 'DELETE',
		path: '/Project/Task/{id}',
		empty: true,
		riskLevel: 'destructive',
		description:
			'Moves a task of a project to the trash. trash.restore brings it back. Its sub-tasks go to the trash as well, and each has to be restored on its own. Your GLPI can email the people on it.',
	},
	'projectTeam.list': {
		method: 'GET',
		path: '/Project/{project_id}/TeamMember',
		query: ['start', 'limit'],
		list: true,
		riskLevel: 'read',
		description:
			'Lists the team of a project. Gives 100 at a time unless limit says otherwise.',
	},
	'projectTeam.add': {
		method: 'POST',
		path: '/Project/{project_id}/TeamMember',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Adds a person, group or supplier to the team of a project. Your GLPI can email the people on it.',
	},
	'projectTeam.remove': {
		method: 'DELETE',
		path: '/Project/{project_id}/TeamMember/{id}',
		empty: true,
		riskLevel: 'destructive',
		description:
			'Takes a member out of the team of a project. Your GLPI can email the people on it.',
	},
	'projectItems.list': {
		method: 'GET',
		path: '/Project/{project_id}/{itemtype}',
		query: ['start', 'limit'],
		list: true,
		riskLevel: 'read',
		description:
			'Lists the tickets, changes or problems linked to a project. Gives 100 at a time unless limit says otherwise.',
	},
	'projectItems.link': {
		method: 'POST',
		path: '/Project/{project_id}/{itemtype}',
		body: 'json',
		riskLevel: 'write',
		description: 'Links a ticket, change or problem to a project.',
	},
	'projectItems.unlink': {
		method: 'DELETE',
		path: '/Project/{project_id}/{itemtype}/{items_id}',
		empty: true,
		riskLevel: 'destructive',
		description:
			'Removes the link between a project and a ticket, change or problem. Both stay.',
	},
	'articles.list': {
		method: 'GET',
		path: '/Knowledgebase/Article',
		query: ['filter', 'sort', 'order', 'start', 'limit'],
		list: true,
		riskLevel: 'read',
		description:
			'Lists the articles of the knowledge base. Lists do not search in the text of an article. Gives 100 at a time unless limit says otherwise.',
	},
	'articles.create': {
		method: 'POST',
		path: '/Knowledgebase/Article',
		body: 'json',
		riskLevel: 'write',
		description:
			'Adds a knowledge article. At first only you see it. Who else can read it is set in GLPI.',
	},
	'articles.get': {
		method: 'GET',
		path: '/Knowledgebase/Article/{id}',
		riskLevel: 'read',
		description: 'Gives one knowledge article.',
	},
	'articles.update': {
		method: 'PATCH',
		path: '/Knowledgebase/Article/{id}',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Changes a knowledge article. Fields left out stay. Its readers see the change at once.',
	},
	'articles.setFaq': {
		method: 'PATCH',
		path: '/Knowledgebase/Article/{id}',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Puts an article into the FAQ or takes it out. Everyone who may read the article sees it in the FAQ, and GLPI can show the FAQ to visitors without an account.',
	},
	'articles.delete': {
		method: 'DELETE',
		path: '/Knowledgebase/Article/{id}',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a knowledge article for good, with its comments and versions. One is refused while articles below it have no other place.',
	},
	'articleComments.list': {
		method: 'GET',
		path: '/Knowledgebase/Article/{article_id}/Comment',
		query: ['start', 'limit'],
		list: true,
		riskLevel: 'read',
		description:
			'Lists the comments on an article. Gives 100 at a time unless limit says otherwise.',
	},
	'articleComments.create': {
		method: 'POST',
		path: '/Knowledgebase/Article/{article_id}/Comment',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Adds a comment to a knowledge article. Everyone who can read the article sees it.',
	},
	'articleComments.get': {
		method: 'GET',
		path: '/Knowledgebase/Article/{article_id}/Comment/{id}',
		riskLevel: 'read',
		description: 'Gives one comment.',
	},
	'articleComments.update': {
		method: 'PATCH',
		path: '/Knowledgebase/Article/{article_id}/Comment/{id}',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Changes a comment. Fields left out stay. Everyone who can read the article sees it.',
	},
	'articleComments.delete': {
		method: 'DELETE',
		path: '/Knowledgebase/Article/{article_id}/Comment/{id}',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes a comment of a knowledge article for good.',
	},
	'articleRevisions.list': {
		method: 'GET',
		path: '/Knowledgebase/Article/{article_id}/Revision',
		query: ['start', 'limit'],
		list: true,
		riskLevel: 'read',
		description:
			'Lists the earlier versions of an article. Gives 100 at a time unless limit says otherwise.',
	},
	'articleRevisions.get': {
		method: 'GET',
		path: '/Knowledgebase/Article/{article_id}/Revision/{revision}',
		riskLevel: 'read',
		description: 'Gives one earlier version of an article with its text.',
	},
	'articleCategories.list': {
		method: 'GET',
		path: '/Knowledgebase/Category',
		query: ['filter', 'sort', 'order', 'start', 'limit'],
		list: true,
		riskLevel: 'read',
		description:
			'Lists the categories of the knowledge base. Gives 100 at a time unless limit says otherwise.',
	},
	'notes.list': {
		method: 'GET',
		path: '/{itemtype}/{items_id}/Note',
		query: ['start', 'limit'],
		list: true,
		riskLevel: 'read',
		description:
			'Lists the internal notes on an asset, contract partner, project or other record. Gives 100 at a time unless limit says otherwise.',
	},
	'notes.create': {
		method: 'POST',
		path: '/{itemtype}/{items_id}/Note',
		body: 'json',
		riskLevel: 'write',
		description:
			'Adds a note to a record. Only people with the right to notes see it.',
	},
	'notes.get': {
		method: 'GET',
		path: '/{itemtype}/{items_id}/Note/{id}',
		riskLevel: 'read',
		description: 'Gives one note.',
	},
	'notes.update': {
		method: 'PATCH',
		path: '/{itemtype}/{items_id}/Note/{id}',
		body: 'json',
		riskLevel: 'write',
		description: 'Changes a note. Fields left out stay.',
	},
	'notes.delete': {
		method: 'DELETE',
		path: '/{itemtype}/{items_id}/Note/{id}',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes a note of a record for good.',
	},
	'slas.list': {
		method: 'GET',
		path: '/Setup/SLA',
		query: ['filter', 'sort', 'order', 'start', 'limit'],
		list: true,
		riskLevel: 'read',
		description:
			'Lists the service levels with their times. Type 0 is the time to resolve, 1 the time to own. Gives 100 at a time unless limit says otherwise.',
	},
	'trash.restore': {
		method: 'PATCH',
		path: '/{itemtype}/{id}',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Takes a record out of the trash. An account can sign in again. For a ticket, change, problem or project GLPI can send emails.',
	},
	'trash.purge': {
		method: 'DELETE',
		path: '/{itemtype}/{id}',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a record that is in the trash for good. What belongs to it goes too: a person disappears from every ticket and project, a project loses its tasks, a software title its versions and installations, a document its file. Rules of GLPI that use a person are switched off.',
	},
} as const satisfies Record<string, Route>;
