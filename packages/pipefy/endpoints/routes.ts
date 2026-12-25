import type { Route } from '../transport';

// https://developers.pipefy.com/reference
export const routes = {
	'users.me': {
		method: 'POST',
		path: '/graphql',
		riskLevel: 'read',
		description:
			'Get the user or service account this connection works as, with its role in the organization.',
	},
	'users.get': {
		method: 'POST',
		path: '/graphql',
		body: 'json',
		riskLevel: 'read',
		description: 'Get one user by id.',
	},
	'users.suggest': {
		method: 'POST',
		path: '/graphql',
		body: 'json',
		riskLevel: 'read',
		description:
			'List the people of an organization that Pipefy suggests, with the pipe or organization they come from.',
	},
	'users.setFavoritePipes': {
		method: 'POST',
		path: '/graphql',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Set the favorite pipes of the connected account. The list replaces the one that is there.',
	},
	'organizations.list': {
		method: 'POST',
		path: '/graphql',
		body: 'json',
		riskLevel: 'read',
		description:
			'List the organizations this account can see, with their ids, uuids, plan and role. Start here.',
	},
	'organizations.get': {
		method: 'POST',
		path: '/graphql',
		body: 'json',
		riskLevel: 'read',
		description: 'Get one organization.',
	},
	'organizations.getSettings': {
		method: 'POST',
		path: '/graphql',
		body: 'json',
		riskLevel: 'read',
		description: 'Get the settings of an organization.',
	},
	'organizations.create': {
		method: 'POST',
		path: '/graphql',
		body: 'json',
		riskLevel: 'write',
		description: 'Create an organization.',
	},
	'organizations.update': {
		method: 'POST',
		path: '/graphql',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Rename an organization, or change who may create pipes and invite people.',
	},
	'organizations.delete': {
		method: 'POST',
		path: '/graphql',
		body: 'json',
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete an organization with everything in it.',
	},
	'organizations.updateAiSettings': {
		method: 'POST',
		path: '/graphql',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Turn the AI features of an organization on or off for everyone in it.',
	},
	'members.list': {
		method: 'POST',
		path: '/graphql',
		body: 'json',
		riskLevel: 'read',
		description: 'List the members of an organization with their roles.',
	},
	'members.listOfPipe': {
		method: 'POST',
		path: '/graphql',
		body: 'json',
		riskLevel: 'read',
		description: 'List the members of a pipe with their roles.',
	},
	'members.listOfDatabase': {
		method: 'POST',
		path: '/graphql',
		body: 'json',
		riskLevel: 'read',
		description: 'List the members of a database with their roles.',
	},
	'members.invite': {
		method: 'POST',
		path: '/graphql',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Invite people by email to an organization, pipe or database. Pass one of organization_id, pipe_id and table_id. Pipefy emails the invitation.',
	},
	'members.setRole': {
		method: 'POST',
		path: '/graphql',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Set the role of one member in an organization, pipe or database. Pass one of organization_id, pipe_id and table_id.',
	},
	'members.setRoles': {
		method: 'POST',
		path: '/graphql',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Set the roles of several members at once. Pass one of organization_id, pipe_id and table_id. Roles that were not accepted are named in errors.',
	},
	'members.removeFromOrganization': {
		method: 'POST',
		path: '/graphql',
		body: 'json',
		riskLevel: 'destructive',
		description: 'Remove a person from an organization.',
	},
	'members.removeFromPipe': {
		method: 'POST',
		path: '/graphql',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Remove people and groups from a pipe. Pass usersUuids, groupsUuids or both.',
	},
	'members.removeUserFromPipe': {
		method: 'POST',
		path: '/graphql',
		body: 'json',
		riskLevel: 'destructive',
		description: 'Remove one person from a pipe by email. Groups stay.',
	},
	'members.removeFromDatabase': {
		method: 'POST',
		path: '/graphql',
		body: 'json',
		riskLevel: 'destructive',
		description: 'Remove one person from a database by email.',
	},
	'members.export': {
		method: 'POST',
		path: '/graphql',
		body: 'json',
		riskLevel: 'write',
		description:
			'Export the members of an organization and get an address to download the file.',
	},
	'roles.listAvailable': {
		method: 'POST',
		path: '/graphql',
		body: 'json',
		riskLevel: 'read',
		description:
			'List the names of the roles this account can give in a pipe, database, interface or organization.',
	},
	'roles.listAssignable': {
		method: 'POST',
		path: '/graphql',
		body: 'json',
		riskLevel: 'read',
		description:
			'List the roles that can be given to members of an organization.',
	},
	'roles.listChoosable': {
		method: 'POST',
		path: '/graphql',
		body: 'json',
		riskLevel: 'read',
		description: 'List the roles of an organization with what each one is for.',
	},
	'roles.getPermissions': {
		method: 'POST',
		path: '/graphql',
		body: 'json',
		riskLevel: 'read',
		description:
			'List what a role allows, with the permission ids roles.setPermissions takes.',
	},
	'roles.create': {
		method: 'POST',
		path: '/graphql',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Create a custom role from the permissions of an existing one.',
	},
	'roles.setPermissions': {
		method: 'POST',
		path: '/graphql',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Set the permissions of a custom role. The list replaces what the role allows now.',
	},
	'roles.delete': {
		method: 'POST',
		path: '/graphql',
		body: 'json',
		riskLevel: 'destructive',
		description: 'Delete a custom role.',
	},
	'groups.list': {
		method: 'POST',
		path: '/graphql',
		body: 'json',
		riskLevel: 'read',
		description: 'List the user groups of an organization.',
	},
	'groups.get': {
		method: 'POST',
		path: '/graphql',
		body: 'json',
		riskLevel: 'read',
		description: 'Get one user group.',
	},
	'groups.listMembers': {
		method: 'POST',
		path: '/graphql',
		body: 'json',
		riskLevel: 'read',
		description: 'List the people in a group.',
	},
	'groups.listOwners': {
		method: 'POST',
		path: '/graphql',
		body: 'json',
		riskLevel: 'read',
		description: 'List the owners of a group.',
	},
	'groups.listPossibleOwners': {
		method: 'POST',
		path: '/graphql',
		body: 'json',
		riskLevel: 'read',
		description: 'List the people who can become an owner of a group.',
	},
	'groups.listInterfaces': {
		method: 'POST',
		path: '/graphql',
		body: 'json',
		riskLevel: 'read',
		description:
			'List the interfaces a group can be given, with the roles for each.',
	},
	'groups.create': {
		method: 'POST',
		path: '/graphql',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Create a user group, with up to 50 people in it. They gain what the group is given.',
	},
	'groups.addMembers': {
		method: 'POST',
		path: '/graphql',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Add people to a group by uuid or email. They gain the access of the group.',
	},
	'serviceAccounts.create': {
		method: 'POST',
		path: '/graphql',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Create a service account, an API identity with its own role. The client secret is in this reply and cannot be read again.',
	},
	'serviceAccounts.delete': {
		method: 'POST',
		path: '/graphql',
		body: 'json',
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a service account. Everything that signs in with it stops working.',
	},
	'pipes.search': {
		method: 'POST',
		path: '/graphql',
		body: 'json',
		riskLevel: 'read',
		description:
			'List the pipes of an organization that this account can see, or only those whose name holds a text.',
	},
	'pipes.list': {
		method: 'POST',
		path: '/graphql',
		body: 'json',
		riskLevel: 'read',
		description: 'Get several pipes by id.',
	},
	'pipes.get': {
		method: 'POST',
		path: '/graphql',
		body: 'json',
		riskLevel: 'read',
		description:
			'Get one pipe with its phases, labels, start form and the fields of every phase. The field ids here are what cards.create and cards.updateFields take.',
	},
	'pipes.create': {
		method: 'POST',
		path: '/graphql',
		body: 'json',
		riskLevel: 'write',
		description:
			'Create a pipe with its phases, start form and labels. members.invite adds people.',
	},
	'pipes.update': {
		method: 'POST',
		path: '/graphql',
		body: 'json',
		riskLevel: 'write',
		description:
			'Change the name, look, due time, views or email inbox of a pipe. pipes.setCardRules sets who may edit or delete cards.',
	},
	'pipes.setPublicForm': {
		method: 'POST',
		path: '/graphql',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Open or close the public form of a pipe, change how it looks, or make the pipe public.',
	},
	'pipes.setCardRules': {
		method: 'POST',
		path: '/graphql',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Choose who may work on the cards of a pipe: whether only admins can delete them, and whether only assignees can edit them.',
	},
	'pipes.clone': {
		method: 'POST',
		path: '/graphql',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Copy pipes, or create them from templates. A copy brings the automations of its pipe along, with new ids.',
	},
	'pipes.delete': {
		method: 'POST',
		path: '/graphql',
		body: 'json',
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a pipe with its cards.',
	},
	'pipes.listTemplates': {
		method: 'POST',
		path: '/graphql',
		riskLevel: 'read',
		description:
			'List the pipe templates Pipefy offers. pipes.clone creates a pipe from one.',
	},
	'pipes.setSummaryFields': {
		method: 'POST',
		path: '/graphql',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Choose which attributes cards show in short, in a pipe or a database. Pass pipe_id or table_id. The list replaces the one that is there.',
	},
	'pipes.setHiddenButtons': {
		method: 'POST',
		path: '/graphql',
		body: 'json',
		riskLevel: 'write',
		description:
			'Choose which buttons an open card hides and which attributes the start form hides.',
	},
	'phases.get': {
		method: 'POST',
		path: '/graphql',
		body: 'json',
		riskLevel: 'read',
		description:
			'Get one phase with its fields and the phases its cards can move to.',
	},
	'phases.create': {
		method: 'POST',
		path: '/graphql',
		body: 'json',
		riskLevel: 'write',
		description: 'Add a phase to a pipe.',
	},
	'phases.update': {
		method: 'POST',
		path: '/graphql',
		body: 'json',
		riskLevel: 'write',
		description: 'Change a phase. Pipefy wants the name every time.',
	},
	'phases.updateSettings': {
		method: 'POST',
		path: '/graphql',
		body: 'json',
		riskLevel: 'write',
		description:
			'Change the settings of a phase, with the people assigned to it.',
	},
	'phases.setMoves': {
		method: 'POST',
		path: '/graphql',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Set which phases the cards of a phase can move to. The list replaces the one that is there.',
	},
	'phases.delete': {
		method: 'POST',
		path: '/graphql',
		body: 'json',
		riskLevel: 'destructive',
		description: 'Delete a phase from a pipe.',
	},
	'phases.setPublicForm': {
		method: 'POST',
		path: '/graphql',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Open or close the public link where anyone can fill in the current phase form of a card.',
	},
	'fields.create': {
		method: 'POST',
		path: '/graphql',
		body: 'json',
		riskLevel: 'write',
		description:
			'Add a field to a phase, or to the start form with the startFormPhaseId of the pipe.',
	},
	'fields.update': {
		method: 'POST',
		path: '/graphql',
		body: 'json',
		riskLevel: 'write',
		description:
			'Change a field of a pipe. Pipefy wants the label every time. Pass uuid as well when two fields share an id.',
	},
	'fields.delete': {
		method: 'POST',
		path: '/graphql',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Delete a field from a pipe, with the values cards hold in it.',
	},
	'fields.archive': {
		method: 'POST',
		path: '/graphql',
		body: 'json',
		riskLevel: 'write',
		description:
			'Hide a field from forms and keep its values. fields.unarchive brings it back.',
	},
	'fields.unarchive': {
		method: 'POST',
		path: '/graphql',
		body: 'json',
		riskLevel: 'write',
		description: 'Bring back an archived field.',
	},
	'fields.moveUp': {
		method: 'POST',
		path: '/graphql',
		body: 'json',
		riskLevel: 'write',
		description: 'Move a field one place up in its form.',
	},
	'fields.moveDown': {
		method: 'POST',
		path: '/graphql',
		body: 'json',
		riskLevel: 'write',
		description: 'Move a field one place down in its form.',
	},
	'fields.listDependencies': {
		method: 'POST',
		path: '/graphql',
		body: 'json',
		riskLevel: 'read',
		description:
			'List the automations, conditions, connections and email templates that use a field. Check this before you delete it.',
	},
	'fieldConditions.list': {
		method: 'POST',
		path: '/graphql',
		body: 'json',
		riskLevel: 'read',
		description: 'List the rules that show or hide fields in a phase.',
	},
	'fieldConditions.get': {
		method: 'POST',
		path: '/graphql',
		body: 'json',
		riskLevel: 'read',
		description: 'Get one rule that shows or hides fields.',
	},
	'fieldConditions.create': {
		method: 'POST',
		path: '/graphql',
		body: 'json',
		riskLevel: 'write',
		description: 'Add a rule that shows or hides fields of a phase.',
	},
	'fieldConditions.update': {
		method: 'POST',
		path: '/graphql',
		body: 'json',
		riskLevel: 'write',
		description: 'Change a rule that shows or hides fields.',
	},
	'fieldConditions.setOrder': {
		method: 'POST',
		path: '/graphql',
		body: 'json',
		riskLevel: 'write',
		description: 'Set the order in which the rules of a phase run.',
	},
	'fieldConditions.delete': {
		method: 'POST',
		path: '/graphql',
		body: 'json',
		riskLevel: 'destructive',
		description: 'Delete a rule that shows or hides fields.',
	},
	'labels.create': {
		method: 'POST',
		path: '/graphql',
		body: 'json',
		riskLevel: 'write',
		description:
			'Add a label to a pipe or a database. Pass pipe_id or table_id.',
	},
	'labels.update': {
		method: 'POST',
		path: '/graphql',
		body: 'json',
		riskLevel: 'write',
		description: 'Change the name and color of a label.',
	},
	'labels.delete': {
		method: 'POST',
		path: '/graphql',
		body: 'json',
		riskLevel: 'destructive',
		description: 'Delete a label. It goes from every card that has it.',
	},
	'cards.list': {
		method: 'POST',
		path: '/graphql',
		body: 'json',
		riskLevel: 'read',
		description:
			'List the cards of a pipe with their phase, people, labels and field values. search narrows by title, assignee or label.',
	},
	'cards.listAll': {
		method: 'POST',
		path: '/graphql',
		body: 'json',
		riskLevel: 'read',
		description:
			'List the cards of a pipe by the value of a field, such as updated_at greater than a date, with AND and OR.',
	},
	'cards.listInPhase': {
		method: 'POST',
		path: '/graphql',
		body: 'json',
		riskLevel: 'read',
		description: 'List the cards of one phase.',
	},
	'cards.find': {
		method: 'POST',
		path: '/graphql',
		body: 'json',
		riskLevel: 'read',
		description:
			'Find the cards of a pipe where a field holds one exact value.',
	},
	'cards.search': {
		method: 'POST',
		path: '/graphql',
		body: 'json',
		riskLevel: 'read',
		description:
			'Search the cards of several pipes at once with a filter, in pages. When wait is true Pipefy is still preparing the result, so ask again.',
	},
	'cards.query': {
		method: 'POST',
		path: '/graphql',
		body: 'json',
		riskLevel: 'read',
		description:
			'Search the cards of a pipe, or the records of a database, by text and by conditions on attributes and fields.',
	},
	'cards.get': {
		method: 'POST',
		path: '/graphql',
		body: 'json',
		riskLevel: 'read',
		description:
			'Get one card with its field values, comments, attachments, phase history and connected cards.',
	},
	'cards.getRequest': {
		method: 'POST',
		path: '/graphql',
		body: 'json',
		riskLevel: 'read',
		description:
			'Get a card the way the person who asked for it sees it. It works for guests who cannot open the pipe.',
	},
	'cards.create': {
		method: 'POST',
		path: '/graphql',
		body: 'json',
		riskLevel: 'write',
		description:
			'Create a card in a pipe, with values for its start form fields. This starts the automations and webhooks of the pipe. The automations of the pipe may message people.',
	},
	'cards.update': {
		method: 'POST',
		path: '/graphql',
		body: 'json',
		riskLevel: 'write',
		description:
			'Change the title, due date, assignees or labels of a card. Assignees and labels replace the ones that are there. This can start the automations of the pipe, which may message people.',
	},
	'cards.updateField': {
		method: 'POST',
		path: '/graphql',
		body: 'json',
		riskLevel: 'write',
		description:
			'Set one field of a card. The new value replaces the old one. This can start the automations of the pipe, which may message people.',
	},
	'cards.updateFields': {
		method: 'POST',
		path: '/graphql',
		body: 'json',
		riskLevel: 'write',
		description:
			'Set up to 30 fields of a card or a database record, or add and remove single values. Values that were not accepted are named in userErrors. This can start automations, which may message people.',
	},
	'cards.move': {
		method: 'POST',
		path: '/graphql',
		body: 'json',
		riskLevel: 'write',
		description:
			'Move a card to another phase. The required fields of its phase must be filled in. This starts the automations and webhooks of the pipe. The automations of the pipe may message people.',
	},
	'cards.duplicate': {
		method: 'POST',
		path: '/graphql',
		body: 'json',
		riskLevel: 'write',
		description:
			'Copy a card. The copy holds the title and start form values, or all values with fullCopy. This can start the automations of the pipe, which may message people.',
	},
	'cards.delete': {
		method: 'POST',
		path: '/graphql',
		body: 'json',
		riskLevel: 'destructive',
		description: 'Delete a card. It stays in cards.listDeleted for 15 days.',
	},
	'cards.connect': {
		method: 'POST',
		path: '/graphql',
		body: 'json',
		riskLevel: 'write',
		description:
			'Connect two cards as parent and child, through a pipe relation or a connection field. This can start the automations of the pipe, which may message people.',
	},
	'cards.listActivities': {
		method: 'POST',
		path: '/graphql',
		body: 'json',
		riskLevel: 'read',
		description:
			'List what happened to a card: the phases it went through and the emails it received.',
	},
	'cards.import': {
		method: 'POST',
		path: '/graphql',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Create cards from the rows of an xlsx file. This starts the automations of the pipe for each card. Follow it with cards.listImports.',
	},
	'cards.listImports': {
		method: 'POST',
		path: '/graphql',
		body: 'json',
		riskLevel: 'read',
		description:
			'List the card imports of a pipe with their status and how many cards came in.',
	},
	'cards.listDeleted': {
		method: 'POST',
		path: '/graphql',
		body: 'json',
		riskLevel: 'read',
		description:
			'List the cards deleted from a pipe in the last 15 days. After that they are gone.',
	},
	'comments.create': {
		method: 'POST',
		path: '/graphql',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Comment on a card. People of the pipe who are mentioned with @ are notified.',
	},
	'comments.update': {
		method: 'POST',
		path: '/graphql',
		body: 'json',
		riskLevel: 'write',
		description: 'Change the text of a comment.',
	},
	'comments.delete': {
		method: 'POST',
		path: '/graphql',
		body: 'json',
		riskLevel: 'destructive',
		description: 'Delete a comment.',
	},
	'tasks.list': {
		method: 'POST',
		path: '/graphql',
		body: 'json',
		riskLevel: 'read',
		description: 'List the tasks in an organization, open or done.',
	},
	'tasks.get': {
		method: 'POST',
		path: '/graphql',
		body: 'json',
		riskLevel: 'read',
		description:
			'Get the task of a card in a phase, with who it is assigned to and the link of its form.',
	},
	'tasks.create': {
		method: 'POST',
		path: '/graphql',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Create a task for the current phase of a card and assign it to people by email, who are told about it.',
	},
	'emails.list': {
		method: 'POST',
		path: '/graphql',
		body: 'json',
		riskLevel: 'read',
		description: 'List the emails sent and received on a card.',
	},
	'emails.get': {
		method: 'POST',
		path: '/graphql',
		body: 'json',
		riskLevel: 'read',
		description: 'Get one email of a card.',
	},
	'emails.send': {
		method: 'POST',
		path: '/graphql',
		body: 'json',
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Send an email from a card. It goes out right away and stays on the card.',
	},
	'emails.createDraft': {
		method: 'POST',
		path: '/graphql',
		body: 'json',
		riskLevel: 'write',
		description:
			'Prepare an email on a card without sending it. emails.sendDraft sends it.',
	},
	'emails.sendDraft': {
		method: 'POST',
		path: '/graphql',
		body: 'json',
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Send an email made with emails.createDraft.',
	},
	'emails.delete': {
		method: 'POST',
		path: '/graphql',
		body: 'json',
		riskLevel: 'destructive',
		description: 'Delete an email from a card.',
	},
	'emails.listTemplates': {
		method: 'POST',
		path: '/graphql',
		body: 'json',
		riskLevel: 'read',
		description: 'List the email templates of a pipe or database.',
	},
	'emails.getTemplate': {
		method: 'POST',
		path: '/graphql',
		body: 'json',
		riskLevel: 'read',
		description: 'Get one email template with its placeholders.',
	},
	'emails.renderTemplate': {
		method: 'POST',
		path: '/graphql',
		body: 'json',
		riskLevel: 'read',
		description:
			'Get an email template with its placeholders filled in from a card.',
	},
	'files.createUpload': {
		method: 'POST',
		path: '/graphql',
		body: 'json',
		riskLevel: 'write',
		description:
			'Get an address to send a file to with an HTTP PUT. files.upload does both steps in one.',
	},
	'files.upload': {
		method: 'POST',
		path: '/graphql',
		body: 'json',
		riskLevel: 'write',
		description:
			'Upload a file for a card or record. Put the path it returns in an attachment field with cards.updateField, or in attachments when you create a card.',
	},
	'relations.list': {
		method: 'POST',
		path: '/graphql',
		body: 'json',
		riskLevel: 'read',
		description:
			'List the connections of a pipe to its parent and child pipes and databases.',
	},
	'relations.getMany': {
		method: 'POST',
		path: '/graphql',
		body: 'json',
		riskLevel: 'read',
		description: 'Get several pipe connections by id.',
	},
	'relations.getManyOfDatabase': {
		method: 'POST',
		path: '/graphql',
		body: 'json',
		riskLevel: 'read',
		description: 'Get several database connections by id.',
	},
	'relations.create': {
		method: 'POST',
		path: '/graphql',
		body: 'json',
		riskLevel: 'write',
		description: 'Connect a parent pipe to a child pipe or database.',
	},
	'relations.update': {
		method: 'POST',
		path: '/graphql',
		body: 'json',
		riskLevel: 'write',
		description:
			'Change a connection between pipes. Pipefy wants every rule each time, so read it first with relations.getMany.',
	},
	'relations.delete': {
		method: 'POST',
		path: '/graphql',
		body: 'json',
		riskLevel: 'destructive',
		description: 'Delete a connection between pipes.',
	},
	'databases.search': {
		method: 'POST',
		path: '/graphql',
		body: 'json',
		riskLevel: 'read',
		description:
			'List the databases of an organization that this account can see.',
	},
	'databases.list': {
		method: 'POST',
		path: '/graphql',
		body: 'json',
		riskLevel: 'read',
		description: 'Get several databases by id.',
	},
	'databases.get': {
		method: 'POST',
		path: '/graphql',
		body: 'json',
		riskLevel: 'read',
		description: 'Get one database with its fields, labels and statuses.',
	},
	'databases.create': {
		method: 'POST',
		path: '/graphql',
		body: 'json',
		riskLevel: 'write',
		description:
			'Create a database. members.invite adds people. databases.setAccess lets people of the organization in.',
	},
	'databases.update': {
		method: 'POST',
		path: '/graphql',
		body: 'json',
		riskLevel: 'write',
		description: 'Change the name, look or title field of a database.',
	},
	'databases.setPublicForm': {
		method: 'POST',
		path: '/graphql',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Open or close the public form of a database, change how it looks, or make the database public.',
	},
	'databases.setAccess': {
		method: 'POST',
		path: '/graphql',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Choose what the people of the organization may do in a database: read, or read and write.',
	},
	'databases.delete': {
		method: 'POST',
		path: '/graphql',
		body: 'json',
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a database with its records.',
	},
	'databases.createField': {
		method: 'POST',
		path: '/graphql',
		body: 'json',
		riskLevel: 'write',
		description: 'Add a field to a database.',
	},
	'databases.updateField': {
		method: 'POST',
		path: '/graphql',
		body: 'json',
		riskLevel: 'write',
		description:
			'Change a field of a database. Pipefy wants the label every time.',
	},
	'databases.setFieldOrder': {
		method: 'POST',
		path: '/graphql',
		body: 'json',
		riskLevel: 'write',
		description: 'Set the order of the fields of a database.',
	},
	'databases.deleteField': {
		method: 'POST',
		path: '/graphql',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Delete a field from a database, with the values records hold in it.',
	},
	'records.list': {
		method: 'POST',
		path: '/graphql',
		body: 'json',
		riskLevel: 'read',
		description: 'List the records of a database with their field values.',
	},
	'records.find': {
		method: 'POST',
		path: '/graphql',
		body: 'json',
		riskLevel: 'read',
		description:
			'Find the records of a database where a field holds one exact value.',
	},
	'records.listConnected': {
		method: 'POST',
		path: '/graphql',
		body: 'json',
		riskLevel: 'read',
		description: 'List the records a connection field can point to.',
	},
	'records.get': {
		method: 'POST',
		path: '/graphql',
		body: 'json',
		riskLevel: 'read',
		description: 'Get one database record with its field values.',
	},
	'records.create': {
		method: 'POST',
		path: '/graphql',
		body: 'json',
		riskLevel: 'write',
		description:
			'Create a record in a database. This can start automations, which may message people.',
	},
	'records.createConnected': {
		method: 'POST',
		path: '/graphql',
		body: 'json',
		riskLevel: 'write',
		description:
			'Create a record in a database this account cannot open, through the connection field that points to it. This can start automations, which may message people.',
	},
	'records.update': {
		method: 'POST',
		path: '/graphql',
		body: 'json',
		riskLevel: 'write',
		description:
			'Change the title, status or due date of a record. This can start automations, which may message people.',
	},
	'records.setField': {
		method: 'POST',
		path: '/graphql',
		body: 'json',
		riskLevel: 'write',
		description:
			'Set one field of a record. This can start automations, which may message people.',
	},
	'records.delete': {
		method: 'POST',
		path: '/graphql',
		body: 'json',
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a record.',
	},
	'records.import': {
		method: 'POST',
		path: '/graphql',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Create records from the rows of an xlsx file. Follow it with records.listImports.',
	},
	'records.listImports': {
		method: 'POST',
		path: '/graphql',
		body: 'json',
		riskLevel: 'read',
		description: 'List the record imports of a database with their status.',
	},
	'batches.upsert': {
		method: 'POST',
		path: '/graphql',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Create or update many cards or records from a CSV or JSON file, in the background. Upload the file with files.upload and pass its downloadUrl. Follow the job with batches.get.',
	},
	'batches.export': {
		method: 'POST',
		path: '/graphql',
		body: 'json',
		riskLevel: 'write',
		description:
			'Export the cards of a pipe or the records of a database to one file, in the background. Pass a reportId or an advancedFilter. batches.get gives the file once the job is completed.',
	},
	'batches.retry': {
		method: 'POST',
		path: '/graphql',
		body: 'json',
		riskLevel: 'destructive',
		description: 'Run the failed rows of a batches.upsert job again.',
	},
	'batches.list': {
		method: 'POST',
		path: '/graphql',
		body: 'json',
		riskLevel: 'read',
		description: 'List the background jobs of a pipe or database.',
	},
	'batches.get': {
		method: 'POST',
		path: '/graphql',
		body: 'json',
		riskLevel: 'read',
		description:
			'Get one background job with its status and the address of its result file.',
	},
	'batches.getBulkAction': {
		method: 'POST',
		path: '/graphql',
		body: 'json',
		riskLevel: 'read',
		description:
			'See how a bulk action started in Pipefy itself is going. Its id is kept for two hours.',
	},
	'reports.list': {
		method: 'POST',
		path: '/graphql',
		body: 'json',
		riskLevel: 'read',
		description: 'List the saved reports of a pipe.',
	},
	'reports.listColumns': {
		method: 'POST',
		path: '/graphql',
		body: 'json',
		riskLevel: 'read',
		description: 'List the columns a pipe report can show.',
	},
	'reports.listFilterFields': {
		method: 'POST',
		path: '/graphql',
		body: 'json',
		riskLevel: 'read',
		description: 'List the fields a pipe report can filter on, by phase.',
	},
	'reports.listOrganizationFilterFields': {
		method: 'POST',
		path: '/graphql',
		riskLevel: 'read',
		description: 'List the fields an organization report can filter on.',
	},
	'reports.listColors': {
		method: 'POST',
		path: '/graphql',
		riskLevel: 'read',
		description: 'List the colors reports, pipes and phases can take.',
	},
	'reports.create': {
		method: 'POST',
		path: '/graphql',
		body: 'json',
		riskLevel: 'write',
		description: 'Save a report on the cards of a pipe.',
	},
	'reports.update': {
		method: 'POST',
		path: '/graphql',
		body: 'json',
		riskLevel: 'write',
		description: 'Change a saved pipe report.',
	},
	'reports.duplicate': {
		method: 'POST',
		path: '/graphql',
		body: 'json',
		riskLevel: 'write',
		description: 'Copy a saved pipe report.',
	},
	'reports.delete': {
		method: 'POST',
		path: '/graphql',
		body: 'json',
		riskLevel: 'destructive',
		description: 'Delete a saved pipe report.',
	},
	'reports.export': {
		method: 'POST',
		path: '/graphql',
		body: 'json',
		riskLevel: 'write',
		description:
			'Start exporting a pipe report to a file. reports.getExport gives the file when its state is done.',
	},
	'reports.getExport': {
		method: 'POST',
		path: '/graphql',
		body: 'json',
		riskLevel: 'read',
		description: 'Get a pipe report export, with fileURL once it is done.',
	},
	'reports.listOfOrganization': {
		method: 'POST',
		path: '/graphql',
		body: 'json',
		riskLevel: 'read',
		description:
			'List the saved reports of an organization, which cover several pipes.',
	},
	'reports.getOfOrganization': {
		method: 'POST',
		path: '/graphql',
		body: 'json',
		riskLevel: 'read',
		description: 'Get one saved organization report.',
	},
	'reports.createForOrganization': {
		method: 'POST',
		path: '/graphql',
		body: 'json',
		riskLevel: 'write',
		description: 'Save a report on the cards of several pipes.',
	},
	'reports.updateOfOrganization': {
		method: 'POST',
		path: '/graphql',
		body: 'json',
		riskLevel: 'write',
		description: 'Change a saved organization report.',
	},
	'reports.deleteOfOrganization': {
		method: 'POST',
		path: '/graphql',
		body: 'json',
		riskLevel: 'destructive',
		description: 'Delete a saved organization report.',
	},
	'reports.exportOfOrganization': {
		method: 'POST',
		path: '/graphql',
		body: 'json',
		riskLevel: 'write',
		description:
			'Start exporting an organization report to a file. reports.getOrganizationExport gives the file when its state is done.',
	},
	'reports.getOrganizationExport': {
		method: 'POST',
		path: '/graphql',
		body: 'json',
		riskLevel: 'read',
		description:
			'Get an organization report export, with fileURL once it is done.',
	},
	'auditLogs.exportOfPipe': {
		method: 'POST',
		path: '/graphql',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Export what people did in a pipe, up to 30 days at a time and 6 times a day. auditLogs.getExport follows it by correlationId. The file goes out by email unless deliveryMethod says otherwise.',
	},
	'auditLogs.exportOfOrganization': {
		method: 'POST',
		path: '/graphql',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Export what people did in an organization. auditLogs.getExport follows it by correlationId. The file goes out by email unless deliveryMethod says otherwise.',
	},
	'auditLogs.getExport': {
		method: 'POST',
		path: '/graphql',
		body: 'json',
		riskLevel: 'read',
		description:
			'Get an audit log export, with the address of the file when there is one.',
	},
	'auditLogs.listOrganizationColumns': {
		method: 'POST',
		path: '/graphql',
		body: 'json',
		riskLevel: 'read',
		description: 'List the columns an organization audit log export can hold.',
	},
	'auditLogs.listPipeColumns': {
		method: 'POST',
		path: '/graphql',
		body: 'json',
		riskLevel: 'read',
		description: 'List the columns a pipe audit log export can hold.',
	},
	'automations.list': {
		method: 'POST',
		path: '/graphql',
		body: 'json',
		riskLevel: 'read',
		description:
			'List the automations of an organization, or of one pipe with repoId.',
	},
	'automations.get': {
		method: 'POST',
		path: '/graphql',
		body: 'json',
		riskLevel: 'read',
		description: 'Get one automation with its trigger, condition and action.',
	},
	'automations.listActions': {
		method: 'POST',
		path: '/graphql',
		body: 'json',
		riskLevel: 'read',
		description:
			'List the actions an automation can take in a pipe, with the parameters each accepts.',
	},
	'automations.listEvents': {
		method: 'POST',
		path: '/graphql',
		riskLevel: 'read',
		description:
			'List the events that can start an automation, with the parameters each accepts.',
	},
	'automations.create': {
		method: 'POST',
		path: '/graphql',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Create an automation. Once active it moves cards, sends emails or calls addresses by itself. Problems are named in error_details.',
	},
	'automations.update': {
		method: 'POST',
		path: '/graphql',
		body: 'json',
		riskLevel: 'destructive',
		description: 'Change an automation, or turn it on or off with active.',
	},
	'automations.delete': {
		method: 'POST',
		path: '/graphql',
		body: 'json',
		riskLevel: 'destructive',
		description: 'Delete an automation.',
	},
	'automations.simulate': {
		method: 'POST',
		path: '/graphql',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Try out an automation on a sample card. An AI action uses AI credits. automations.getSimulation gives the result.',
	},
	'automations.getSimulation': {
		method: 'POST',
		path: '/graphql',
		body: 'json',
		riskLevel: 'read',
		description: 'Get the result of automations.simulate.',
	},
	'automations.listRuns': {
		method: 'POST',
		path: '/graphql',
		body: 'json',
		riskLevel: 'read',
		description:
			'List the runs of one automation, with what went wrong in the failed ones.',
	},
	'automations.listRunsOfPipe': {
		method: 'POST',
		path: '/graphql',
		body: 'json',
		riskLevel: 'read',
		description:
			'List the automation runs of a pipe, with what went wrong in the failed ones.',
	},
	'automations.exportJobs': {
		method: 'POST',
		path: '/graphql',
		body: 'json',
		riskLevel: 'write',
		description:
			'Start exporting the automation runs of an organization. automations.getJobsExport gives the file.',
	},
	'automations.getJobsExport': {
		method: 'POST',
		path: '/graphql',
		body: 'json',
		riskLevel: 'read',
		description:
			'Get an export of automation runs, with fileUrl once it is ready.',
	},
	'automations.getUsage': {
		method: 'POST',
		path: '/graphql',
		body: 'json',
		riskLevel: 'read',
		description:
			'See how many automation runs an organization used in a period of up to 3 months, by automation.',
	},
	'aiAgents.list': {
		method: 'POST',
		path: '/graphql',
		body: 'json',
		riskLevel: 'read',
		description: 'List the AI agents of a pipe or database.',
	},
	'aiAgents.get': {
		method: 'POST',
		path: '/graphql',
		body: 'json',
		riskLevel: 'read',
		description: 'Get one AI agent with its instruction and what it does.',
	},
	'aiAgents.create': {
		method: 'POST',
		path: '/graphql',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Create an AI agent in a pipe. Once active it acts on cards by itself and uses AI credits.',
	},
	'aiAgents.update': {
		method: 'POST',
		path: '/graphql',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Change an AI agent. Behaviors that are left out are removed, so read it first with aiAgents.get.',
	},
	'aiAgents.setActive': {
		method: 'POST',
		path: '/graphql',
		body: 'json',
		riskLevel: 'destructive',
		description: 'Turn an AI agent on or off.',
	},
	'aiAgents.duplicate': {
		method: 'POST',
		path: '/graphql',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Copy an AI agent. The copy can start working on cards by itself.',
	},
	'aiAgents.delete': {
		method: 'POST',
		path: '/graphql',
		body: 'json',
		riskLevel: 'destructive',
		description: 'Delete an AI agent.',
	},
	'aiAgents.listRuns': {
		method: 'POST',
		path: '/graphql',
		body: 'json',
		riskLevel: 'read',
		description: 'List the runs of the AI agents in a pipe.',
	},
	'aiAgents.getRun': {
		method: 'POST',
		path: '/graphql',
		body: 'json',
		riskLevel: 'read',
		description: 'Get one AI agent run with its steps.',
	},
	'aiAgents.getUsage': {
		method: 'POST',
		path: '/graphql',
		body: 'json',
		riskLevel: 'read',
		description:
			'See how much the AI agents of an organization ran in a period of up to 3 months, by agent.',
	},
	'aiAgents.getCreditUsage': {
		method: 'POST',
		path: '/graphql',
		body: 'json',
		riskLevel: 'read',
		description:
			'See the AI credits an organization used and has left in a period.',
	},
	'knowledge.list': {
		method: 'POST',
		path: '/graphql',
		body: 'json',
		riskLevel: 'read',
		description:
			'List the knowledge the AI agents of a pipe can use: documents, texts and data lookups.',
	},
	'knowledge.getText': {
		method: 'POST',
		path: '/graphql',
		body: 'json',
		riskLevel: 'read',
		description: 'Get a knowledge text.',
	},
	'knowledge.createText': {
		method: 'POST',
		path: '/graphql',
		body: 'json',
		riskLevel: 'write',
		description: 'Add a text to the knowledge of the AI agents in a pipe.',
	},
	'knowledge.updateText': {
		method: 'POST',
		path: '/graphql',
		body: 'json',
		riskLevel: 'write',
		description: 'Change a knowledge text.',
	},
	'knowledge.deleteText': {
		method: 'POST',
		path: '/graphql',
		body: 'json',
		riskLevel: 'destructive',
		description: 'Delete a knowledge text.',
	},
	'knowledge.getDocument': {
		method: 'POST',
		path: '/graphql',
		body: 'json',
		riskLevel: 'read',
		description: 'Get a knowledge document with its text.',
	},
	'knowledge.createDocument': {
		method: 'POST',
		path: '/graphql',
		body: 'json',
		riskLevel: 'write',
		description:
			'Add a document to the knowledge of the AI agents in a pipe. Send it with files.upload first and pass its downloadUrl.',
	},
	'knowledge.updateDocument': {
		method: 'POST',
		path: '/graphql',
		body: 'json',
		riskLevel: 'write',
		description: 'Change a knowledge document.',
	},
	'knowledge.deleteDocument': {
		method: 'POST',
		path: '/graphql',
		body: 'json',
		riskLevel: 'destructive',
		description: 'Delete a knowledge document.',
	},
	'knowledge.getLookup': {
		method: 'POST',
		path: '/graphql',
		body: 'json',
		riskLevel: 'read',
		description:
			'Get a data lookup, which lets an AI agent read cards of a pipe or records of a database.',
	},
	'knowledge.createLookup': {
		method: 'POST',
		path: '/graphql',
		body: 'json',
		riskLevel: 'write',
		description:
			'Let the AI agents of a pipe look up cards or records elsewhere.',
	},
	'knowledge.updateLookup': {
		method: 'POST',
		path: '/graphql',
		body: 'json',
		riskLevel: 'write',
		description: 'Change a data lookup.',
	},
	'knowledge.deleteLookup': {
		method: 'POST',
		path: '/graphql',
		body: 'json',
		riskLevel: 'destructive',
		description: 'Delete a data lookup.',
	},
	'tags.list': {
		method: 'POST',
		path: '/graphql',
		body: 'json',
		riskLevel: 'read',
		description: 'List the tags of an organization by category.',
	},
	'tags.listCategories': {
		method: 'POST',
		path: '/graphql',
		body: 'json',
		riskLevel: 'read',
		description: 'List the tag categories of an organization.',
	},
	'tags.listOnResource': {
		method: 'POST',
		path: '/graphql',
		body: 'json',
		riskLevel: 'read',
		description:
			'List the tags of an organization and mark the ones a pipe or database has.',
	},
	'tags.get': {
		method: 'POST',
		path: '/graphql',
		body: 'json',
		riskLevel: 'read',
		description: 'Get one tag.',
	},
	'tags.create': {
		method: 'POST',
		path: '/graphql',
		body: 'json',
		riskLevel: 'write',
		description: 'Create a tag.',
	},
	'tags.createMany': {
		method: 'POST',
		path: '/graphql',
		body: 'json',
		riskLevel: 'write',
		description: 'Create several tags in one category.',
	},
	'tags.update': {
		method: 'POST',
		path: '/graphql',
		body: 'json',
		riskLevel: 'write',
		description: 'Change a tag.',
	},
	'tags.delete': {
		method: 'POST',
		path: '/graphql',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Delete a tag. It goes from every pipe and database that has it.',
	},
	'tags.addToResource': {
		method: 'POST',
		path: '/graphql',
		body: 'json',
		riskLevel: 'write',
		description: 'Add tags to a pipe or database.',
	},
	'tags.removeFromResource': {
		method: 'POST',
		path: '/graphql',
		body: 'json',
		riskLevel: 'write',
		description: 'Take tags off a pipe or database.',
	},
	'tags.createCategory': {
		method: 'POST',
		path: '/graphql',
		body: 'json',
		riskLevel: 'write',
		description: 'Create a tag category.',
	},
	'tags.updateCategory': {
		method: 'POST',
		path: '/graphql',
		body: 'json',
		riskLevel: 'write',
		description: 'Rename a tag category.',
	},
	'tags.setCategoryVisibility': {
		method: 'POST',
		path: '/graphql',
		body: 'json',
		riskLevel: 'destructive',
		description: 'Show the tags of a category to members, or hide them.',
	},
	'tags.setVisibility': {
		method: 'POST',
		path: '/graphql',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Show one tag to members, or hide it. Pipefy wants the name every time.',
	},
	'tags.deleteCategory': {
		method: 'POST',
		path: '/graphql',
		body: 'json',
		riskLevel: 'destructive',
		description: 'Delete a tag category.',
	},
	'webhooks.list': {
		method: 'POST',
		path: '/graphql',
		body: 'json',
		riskLevel: 'read',
		description: 'List the webhooks of a pipe.',
	},
	'webhooks.listOfDatabase': {
		method: 'POST',
		path: '/graphql',
		body: 'json',
		riskLevel: 'read',
		description: 'List the webhooks of a database.',
	},
	'webhooks.listOfOrganization': {
		method: 'POST',
		path: '/graphql',
		body: 'json',
		riskLevel: 'read',
		description:
			'List every webhook in an organization, those of its pipes and databases included. repoIds narrows it to some of them.',
	},
	'webhooks.create': {
		method: 'POST',
		path: '/graphql',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Add a webhook to a pipe or a database: Pipefy sends card events to this address from now on. Pass pipe_id or table_id. Pipefy does not sign them, so set a secret header.',
	},
	'webhooks.update': {
		method: 'POST',
		path: '/graphql',
		body: 'json',
		riskLevel: 'destructive',
		description: 'Change a webhook, such as the address it sends to.',
	},
	'webhooks.delete': {
		method: 'POST',
		path: '/graphql',
		body: 'json',
		riskLevel: 'destructive',
		description: 'Delete a webhook.',
	},
	'webhooks.createForOrganization': {
		method: 'POST',
		path: '/graphql',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Add a webhook to an organization: Pipefy sends member and role events to this address from now on.',
	},
	'webhooks.updateOfOrganization': {
		method: 'POST',
		path: '/graphql',
		body: 'json',
		riskLevel: 'destructive',
		description: 'Change a webhook of an organization.',
	},
	'webhooks.deleteOfOrganization': {
		method: 'POST',
		path: '/graphql',
		body: 'json',
		riskLevel: 'destructive',
		description: 'Delete a webhook of an organization.',
	},
	'notifications.list': {
		method: 'POST',
		path: '/graphql',
		riskLevel: 'read',
		description: 'List the newest notifications of the connected account.',
	},
	'channels.list': {
		method: 'POST',
		path: '/graphql',
		body: 'json',
		riskLevel: 'read',
		description:
			'List the message channels, such as WhatsApp numbers, that an organization connected.',
	},
	'snapshots.list': {
		method: 'POST',
		path: '/graphql',
		body: 'json',
		riskLevel: 'read',
		description: 'List the saved versions of how a pipe is built.',
	},
	'snapshots.get': {
		method: 'POST',
		path: '/graphql',
		body: 'json',
		riskLevel: 'read',
		description:
			'Get one saved version of a pipe with an address to download it, or the newest one when versionId is left out.',
	},
	'snapshots.create': {
		method: 'POST',
		path: '/graphql',
		body: 'json',
		riskLevel: 'write',
		description: 'Save a version of how a pipe is built now.',
	},
	'snapshots.rename': {
		method: 'POST',
		path: '/graphql',
		body: 'json',
		riskLevel: 'write',
		description: 'Give a saved version of a pipe a name.',
	},
	'snapshots.restore': {
		method: 'POST',
		path: '/graphql',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Put a live pipe back to a saved version. Phases, fields and automations made since then can go.',
	},
} as const satisfies Record<string, Route>;
