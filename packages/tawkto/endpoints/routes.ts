import type { Route } from '../client';

// https://docs.tawk.to/
export const routes = {
	'properties.createSite': {
		method: 'POST',
		path: '/v1/property.create-site',
		description:
			'Create a new property of type site. Does not email the widget install instructions.',
		riskLevel: 'write',
		type: 'application/json',
		fixed: { sendInstallInstructions: false },
	},
	'properties.get': {
		method: 'POST',
		path: '/v1/property.info',
		description:
			'Read a property. Set fields to also get its settings, agents, widgets, assets or creation time.',
		riskLevel: 'read',
		type: 'application/json',
	},
	'properties.list': {
		method: 'POST',
		path: '/v1/property.list',
		description:
			'List the properties (sites) this account can open. Their propertyId is needed by almost every other operation.',
		riskLevel: 'read',
		type: 'application/json',
	},
	'widgets.create': {
		method: 'POST',
		path: '/v1/widgets.add',
		description: 'Add a chat widget to a property.',
		riskLevel: 'write',
		type: 'application/json',
	},
	'widgets.addCard': {
		method: 'POST',
		path: '/v1/widgets.cards.add',
		description:
			'Add a card to a widget. Visitors see it when the widget is live.',
		riskLevel: 'destructive',
		type: 'application/json',
	},
	'widgets.removeCard': {
		method: 'POST',
		path: '/v1/widgets.cards.remove',
		description: 'Remove a card from a widget.',
		riskLevel: 'destructive',
		type: 'application/json',
	},
	'widgets.updateCard': {
		method: 'POST',
		path: '/v1/widgets.cards.update',
		description:
			'Change a card in a widget. Visitors see it when the widget is live.',
		riskLevel: 'destructive',
		type: 'application/json',
	},
	'widgets.get': {
		method: 'POST',
		path: '/v1/widgets.get',
		description:
			'Read the settings of one widget. Name the settings to return in fields.',
		riskLevel: 'read',
		type: 'application/json',
	},
	'widgets.getGlobalSettings': {
		method: 'POST',
		path: '/v1/widgets.global-settings.get',
		description: 'Read the widget settings that apply to a whole property.',
		riskLevel: 'read',
		type: 'application/json',
	},
	'widgets.updateGlobalSettings': {
		method: 'POST',
		path: '/v1/widgets.global-settings.update',
		description:
			'Change the widget settings of a whole property. secureJsAPI decides whether the site must sign visitor details, so changing it can break a live site.',
		riskLevel: 'destructive',
		type: 'application/json',
	},
	'widgets.remove': {
		method: 'POST',
		path: '/v1/widgets.remove',
		description:
			'Remove a widget from a property. It stops working on the site.',
		riskLevel: 'destructive',
		type: 'application/json',
	},
	'widgets.update': {
		method: 'POST',
		path: '/v1/widgets.update',
		description:
			'Change the settings of a live widget: whether it is on, its look, consent form, schedule, countries and features. Only the settings given are sent.',
		riskLevel: 'destructive',
		type: 'application/json',
	},
	'agents.get': {
		method: 'POST',
		path: '/v1/agent.info',
		description: 'Read basic details of an agent by ID.',
		riskLevel: 'read',
		type: 'application/json',
	},
	'agents.me': {
		method: 'POST',
		path: '/v1/agent.me',
		description: 'Read basic details of the agent who owns this connection.',
		riskLevel: 'read',
		type: 'application/json',
	},
	'members.list': {
		method: 'POST',
		path: '/v1/members.list',
		description: 'List the members of a property with their role.',
		riskLevel: 'read',
		type: 'application/json',
	},
	'members.listInvites': {
		method: 'POST',
		path: '/v1/members.list-invites',
		description: 'List the invites to a property that nobody has accepted yet.',
		riskLevel: 'read',
		type: 'application/json',
	},
	'members.invite': {
		method: 'POST',
		path: '/v1/members.invite',
		description:
			'Invite someone to a property by email. tawk.to sends the invitation. Read warnings in the reply: the invite can exist already or its email can fail.',
		riskLevel: 'destructive',
		type: 'application/json',
	},
	'members.updateInvite': {
		method: 'POST',
		path: '/v1/members.edit-invite',
		description: 'Change the role someone gets once they accept an invite.',
		riskLevel: 'destructive',
		type: 'application/json',
	},
	'members.revokeInvite': {
		method: 'POST',
		path: '/v1/members.remove-invite',
		description: 'Revoke an invite to a property.',
		riskLevel: 'destructive',
		type: 'application/json',
	},
	'members.enable': {
		method: 'POST',
		path: '/v1/members.enable',
		description:
			"Turn on a member's access to a property. You cannot change your own access.",
		riskLevel: 'destructive',
		type: 'application/json',
	},
	'members.disable': {
		method: 'POST',
		path: '/v1/members.disable',
		description:
			"Turn off a member's access to a property. You cannot change your own access, or that of a member with an active subscription. Set successor to hand over their work.",
		riskLevel: 'destructive',
		type: 'application/json',
	},
	'members.updateRole': {
		method: 'POST',
		path: '/v1/members.update-permissions',
		description:
			"Change a member's role in a property. You cannot change your own role.",
		riskLevel: 'destructive',
		type: 'application/json',
	},
	'members.remove': {
		method: 'POST',
		path: '/v1/members.remove',
		description:
			'Remove a member from a property and hand their work to a successor. Fails for a member with an active subscription.',
		riskLevel: 'destructive',
		type: 'application/json',
	},
	'members.updateAccess': {
		method: 'POST',
		path: '/v1/members.edit-access',
		description:
			"Set a member's role and whether their access to a property is on. You cannot change your own access.",
		riskLevel: 'destructive',
		type: 'application/json',
	},
	'people.create': {
		method: 'POST',
		path: '/v1/contact.person.create',
		description:
			'Create a person (contact) in a property. The API has no call that deletes a person.',
		riskLevel: 'write',
		type: 'application/json',
	},
	'people.get': {
		method: 'POST',
		path: '/v1/contact.person.get',
		description: 'Read the chosen fields of a person.',
		riskLevel: 'read',
		type: 'application/json',
	},
	'people.list': {
		method: 'POST',
		path: '/v1/contact.person.list',
		description:
			'List people with sorting, filters and cursor paging. Costs 2 rate-limit points.',
		riskLevel: 'read',
		type: 'application/json',
	},
	'people.search': {
		method: 'POST',
		path: '/v1/contact.person.search',
		description:
			'Search people, with cursor paging. Costs 3 rate-limit points.',
		riskLevel: 'read',
		type: 'application/json',
	},
	'people.update': {
		method: 'POST',
		path: '/v1/contact.person.update',
		description:
			'Change a person. Only the fields given change, and person needs at least one. A null custom attribute is cleared. To change the user ID from your own system use people.changeExternalUser.',
		riskLevel: 'write',
		type: 'application/json',
	},
	'people.changeExternalUser': {
		method: 'POST',
		path: '/v1/contact.person.update',
		description:
			'Replace or remove the user ID from your own system that a person is linked to. The old link is lost.',
		riskLevel: 'destructive',
		type: 'application/json',
	},
	'people.setExternalUser': {
		method: 'POST',
		path: '/v1/contact.person.set-external-user',
		description:
			'Link a person to a user ID from your own system. Works only while the person has none. Use people.changeExternalUser to replace it.',
		riskLevel: 'destructive',
		type: 'application/json',
	},
	'people.addEmail': {
		method: 'POST',
		path: '/v1/contact.person.email.add',
		description:
			"Adds a value to a person's email collection, optionally setting it as primary.",
		riskLevel: 'write',
		type: 'application/json',
	},
	'people.updateEmail': {
		method: 'POST',
		path: '/v1/contact.person.email.update',
		description:
			"Updates an existing email in a person's email collection. The new email can optionally be set as the primary value.",
		riskLevel: 'write',
		type: 'application/json',
	},
	'people.setPrimaryEmail': {
		method: 'POST',
		path: '/v1/contact.person.email.set-primary',
		description:
			"Sets a value in a person's email collection as the primary email.",
		riskLevel: 'write',
		type: 'application/json',
	},
	'people.removeEmail': {
		method: 'POST',
		path: '/v1/contact.person.email.remove',
		description: "Removes a value from a person's email collection.",
		riskLevel: 'destructive',
		type: 'application/json',
	},
	'people.addPhone': {
		method: 'POST',
		path: '/v1/contact.person.phone.add',
		description:
			"Adds a value to a person's phone collection, optionally setting it as primary.",
		riskLevel: 'write',
		type: 'application/json',
	},
	'people.updatePhone': {
		method: 'POST',
		path: '/v1/contact.person.phone.update',
		description:
			"Updates an existing phone in a person's phone collection. The new phone can optionally be set as the primary value.",
		riskLevel: 'write',
		type: 'application/json',
	},
	'people.setPrimaryPhone': {
		method: 'POST',
		path: '/v1/contact.person.phone.set-primary',
		description:
			"Sets a value in a person's phone collection as the primary phone.",
		riskLevel: 'write',
		type: 'application/json',
	},
	'people.removePhone': {
		method: 'POST',
		path: '/v1/contact.person.phone.remove',
		description: "Removes a value from a person's phone collection.",
		riskLevel: 'destructive',
		type: 'application/json',
	},
	'people.addTag': {
		method: 'POST',
		path: '/v1/contact.person.add-tag',
		description: 'Add an existing tag to a person.',
		riskLevel: 'write',
		type: 'application/json',
	},
	'people.removeTag': {
		method: 'POST',
		path: '/v1/contact.person.remove-tag',
		description: 'Take a tag off a person.',
		riskLevel: 'write',
		type: 'application/json',
	},
	'people.linkOrganization': {
		method: 'POST',
		path: '/v1/contact.person.add-organization',
		description:
			'Link a person to an existing organization. A person belongs to one at a time, so this fails with already_associated when another is linked.',
		riskLevel: 'write',
		type: 'application/json',
	},
	'people.unlinkOrganization': {
		method: 'POST',
		path: '/v1/contact.person.remove-organization',
		description: 'Unlink a person from their current organization.',
		riskLevel: 'write',
		type: 'application/json',
	},
	'attributes.list': {
		method: 'POST',
		path: '/v1/contact.attribute.list-custom',
		description: 'List the custom attributes of people or organizations.',
		riskLevel: 'read',
		type: 'application/json',
	},
	'attributes.listInternal': {
		method: 'POST',
		path: '/v1/contact.attribute.list-internal',
		description: 'List the built-in attributes of people or organizations.',
		riskLevel: 'read',
		type: 'application/json',
	},
	'attributes.create': {
		method: 'POST',
		path: '/v1/contact.attribute.create-custom',
		description: 'Creates a custom data attribute for an object.',
		riskLevel: 'write',
		type: 'application/json',
	},
	'attributes.update': {
		method: 'POST',
		path: '/v1/contact.attribute.update-custom',
		description: 'Updates a specific custom data attribute.',
		riskLevel: 'write',
		type: 'application/json',
	},
	'attributes.remove': {
		method: 'POST',
		path: '/v1/contact.attribute.delete-custom',
		description: 'Delete a custom attribute definition from a property.',
		riskLevel: 'destructive',
		type: 'application/json',
	},
	'attributes.addOption': {
		method: 'POST',
		path: '/v1/contact.attribute.add-option',
		description:
			'Adds an option to an existing custom data attribute. Options are only available for set and enum data types.',
		riskLevel: 'write',
		type: 'application/json',
	},
	'attributes.updateOption': {
		method: 'POST',
		path: '/v1/contact.attribute.update-option',
		description:
			'Updates an option in an existing custom data attribute. Options are only available for set and enum data types.',
		riskLevel: 'write',
		type: 'application/json',
	},
	'attributes.removeOption': {
		method: 'POST',
		path: '/v1/contact.attribute.remove-option',
		description: 'Remove an option from a set or enum attribute.',
		riskLevel: 'destructive',
		type: 'application/json',
	},
	'organizations.create': {
		method: 'POST',
		path: '/v1/contact.organization.create',
		description:
			'Create an organization. Add more emails and phones afterwards. The API has no call that deletes an organization.',
		riskLevel: 'write',
		type: 'application/json',
	},
	'organizations.get': {
		method: 'POST',
		path: '/v1/contact.organization.get',
		description: 'Read the chosen fields of an organization.',
		riskLevel: 'read',
		type: 'application/json',
	},
	'organizations.list': {
		method: 'POST',
		path: '/v1/contact.organization.list',
		description:
			'List organizations with sorting, filters and cursor paging. Costs 2 rate-limit points.',
		riskLevel: 'read',
		type: 'application/json',
	},
	'organizations.update': {
		method: 'POST',
		path: '/v1/contact.organization.update',
		description:
			'Updates an organization. Only the provided fields are updated; at least one property must be present in the organization object. Emails and phones are managed through the collection endpoints.',
		riskLevel: 'write',
		type: 'application/json',
	},
	'organizations.addEmail': {
		method: 'POST',
		path: '/v1/contact.organization.email.add',
		description:
			"Adds a value to an organization's email collection, optionally setting it as primary.",
		riskLevel: 'write',
		type: 'application/json',
	},
	'organizations.updateEmail': {
		method: 'POST',
		path: '/v1/contact.organization.email.update',
		description:
			"Updates an existing email in an organization's email collection. The new email can optionally be set as the primary value.",
		riskLevel: 'write',
		type: 'application/json',
	},
	'organizations.setPrimaryEmail': {
		method: 'POST',
		path: '/v1/contact.organization.email.set-primary',
		description:
			"Sets a value in an organization's email collection as the primary email.",
		riskLevel: 'write',
		type: 'application/json',
	},
	'organizations.removeEmail': {
		method: 'POST',
		path: '/v1/contact.organization.email.remove',
		description: "Removes a value from an organization's email collection.",
		riskLevel: 'destructive',
		type: 'application/json',
	},
	'organizations.addPhone': {
		method: 'POST',
		path: '/v1/contact.organization.phone.add',
		description:
			"Adds a value to an organization's phone collection, optionally setting it as primary.",
		riskLevel: 'write',
		type: 'application/json',
	},
	'organizations.updatePhone': {
		method: 'POST',
		path: '/v1/contact.organization.phone.update',
		description:
			"Updates an existing phone in an organization's phone collection. The new phone can optionally be set as the primary value.",
		riskLevel: 'write',
		type: 'application/json',
	},
	'organizations.setPrimaryPhone': {
		method: 'POST',
		path: '/v1/contact.organization.phone.set-primary',
		description:
			"Sets a value in an organization's phone collection as the primary phone.",
		riskLevel: 'write',
		type: 'application/json',
	},
	'organizations.removePhone': {
		method: 'POST',
		path: '/v1/contact.organization.phone.remove',
		description: "Removes a value from an organization's phone collection.",
		riskLevel: 'destructive',
		type: 'application/json',
	},
	'organizations.addTag': {
		method: 'POST',
		path: '/v1/contact.organization.add-tag',
		description: 'Add an existing tag to an organization.',
		riskLevel: 'write',
		type: 'application/json',
	},
	'organizations.removeTag': {
		method: 'POST',
		path: '/v1/contact.organization.remove-tag',
		description: 'Take a tag off an organization.',
		riskLevel: 'write',
		type: 'application/json',
	},
	'contacts.uploadImage': {
		method: 'POST',
		path: '/v1/contact.upload-token',
		description:
			'Upload a photo for a person or a logo for an organization (JPEG or PNG, up to 1 MB). It shows only after you pass the returned name as avatar or logo {type: "file", link: name} to people.update or organizations.update.',
		riskLevel: 'write',
		type: 'application/json',
	},
	'notes.createForPerson': {
		method: 'POST',
		path: '/v1/contact.note.create-for-person',
		description: 'Add an internal note to a person.',
		riskLevel: 'write',
		type: 'application/json',
	},
	'notes.createForOrganization': {
		method: 'POST',
		path: '/v1/contact.note.create-for-organization',
		description: 'Add an internal note to an organization.',
		riskLevel: 'write',
		type: 'application/json',
	},
	'notes.get': {
		method: 'POST',
		path: '/v1/contact.note.get',
		description: 'Read a note on a person or an organization.',
		riskLevel: 'read',
		type: 'application/json',
	},
	'notes.listForPerson': {
		method: 'POST',
		path: '/v1/contact.note.list-for-person',
		description: 'List the notes on a person, with cursor paging.',
		riskLevel: 'read',
		type: 'application/json',
	},
	'notes.listForOrganization': {
		method: 'POST',
		path: '/v1/contact.note.list-for-organization',
		description: 'List the notes on an organization, with cursor paging.',
		riskLevel: 'read',
		type: 'application/json',
	},
	'notes.update': {
		method: 'POST',
		path: '/v1/contact.note.update',
		description: 'Replace the text of a note.',
		riskLevel: 'write',
		type: 'application/json',
	},
	'notes.remove': {
		method: 'POST',
		path: '/v1/contact.note.delete',
		description: 'Delete a note. The person or organization it was on stays.',
		riskLevel: 'destructive',
		type: 'application/json',
	},
	'timeline.list': {
		method: 'POST',
		path: '/v1/contact.timeline.list',
		description:
			"List what happened with a property's contacts: custom events, chats, chat sessions, notes and tickets. Filter by person or organization for one contact's history. New events take a moment to appear.",
		riskLevel: 'read',
		type: 'application/json',
	},
	'chats.get': {
		method: 'POST',
		path: '/v1/chat.get',
		description: 'Read one chat with its messages.',
		riskLevel: 'read',
		type: 'application/json',
	},
	'chats.list': {
		method: 'POST',
		path: '/v1/chat.list',
		description:
			"List a property's chats with their messages, filtered by date, status or tag. Move startDate or endDate to read further back. Costs 5 rate-limit points.",
		riskLevel: 'read',
		type: 'application/json',
	},
	'tickets.get': {
		method: 'POST',
		path: '/v1/ticket.get',
		description: 'Read one ticket with its events.',
		riskLevel: 'read',
		type: 'application/json',
	},
	'tickets.list': {
		method: 'POST',
		path: '/v1/ticket.list',
		description:
			"List a property's tickets, filtered by date, status or tag. Move startDate or endDate to read further back. Costs 5 rate-limit points.",
		riskLevel: 'read',
		type: 'application/json',
	},
	'tabs.create': {
		method: 'POST',
		path: '/v1/tabs.add',
		description:
			"Add a tab to the agents' chat window for a property. Agents see it, visitors don't.",
		riskLevel: 'write',
		type: 'application/json',
	},
	'tabs.listAvailable': {
		method: 'POST',
		path: '/v1/tabs.available',
		description: 'List the built-in and integration tabs a property can add.',
		riskLevel: 'read',
		type: 'application/json',
	},
	'tabs.get': {
		method: 'POST',
		path: '/v1/tabs.get',
		description: 'Read one tab by ID.',
		riskLevel: 'read',
		type: 'application/json',
	},
	'tabs.list': {
		method: 'POST',
		path: '/v1/tabs.list',
		description: 'List the tabs of a property.',
		riskLevel: 'read',
		type: 'application/json',
	},
	'tabs.remove': {
		method: 'POST',
		path: '/v1/tabs.remove',
		description: 'Remove a tab from a property.',
		riskLevel: 'destructive',
		type: 'application/json',
	},
	'tabs.update': {
		method: 'POST',
		path: '/v1/tabs.update',
		description:
			'Change a tab by ID. Give enabled every time, because tawk.to turns the tab on when it is left out.',
		riskLevel: 'write',
		type: 'application/json',
	},
	'articles.create': {
		method: 'POST',
		path: '/v1/knowledge-base.article.create',
		description:
			'Create a knowledge base article with its translation for one site. With status published and visibility public, anyone can read it at once.',
		riskLevel: 'destructive',
		type: 'application/json',
	},
	'articles.removeTranslation': {
		method: 'POST',
		path: '/v1/knowledge-base.article.delete',
		description:
			"Delete one site's translation of an article. Deletes the whole article when it is the last one.",
		riskLevel: 'destructive',
		type: 'application/json',
	},
	'articles.remove': {
		method: 'POST',
		path: '/v1/knowledge-base.article.destroy',
		description: 'Delete an article with all its translations.',
		riskLevel: 'destructive',
		type: 'application/json',
	},
	'articles.get': {
		method: 'POST',
		path: '/v1/knowledge-base.article.get',
		description: 'Read an article as written for one site.',
		riskLevel: 'read',
		type: 'application/json',
	},
	'articles.list': {
		method: 'POST',
		path: '/v1/knowledge-base.article.list',
		description:
			'List articles with details from the primary site, or from the first site that has a translation.',
		riskLevel: 'read',
		type: 'application/json',
	},
	'articles.search': {
		method: 'POST',
		path: '/v1/knowledge-base.article.search',
		description:
			'Search the titles, subtitles and text of articles on a site. Costs 3 rate-limit points.',
		riskLevel: 'read',
		type: 'application/json',
	},
	'articles.update': {
		method: 'POST',
		path: '/v1/knowledge-base.article.update',
		description:
			'Change an article and its translation for one site. article.content replaces the whole translation, including its contents, and status decides whether the public sees it.',
		riskLevel: 'destructive',
		type: 'application/json',
	},
	'categories.listArticles': {
		method: 'POST',
		path: '/v1/knowledge-base.category.list-article',
		description: 'List the articles in a category.',
		riskLevel: 'read',
		type: 'application/json',
	},
	'categories.moveArticle': {
		method: 'POST',
		path: '/v1/knowledge-base.category.order-article',
		description:
			"Change an article's place within its category. Visitors of a published knowledge base see the change.",
		riskLevel: 'destructive',
		type: 'application/json',
	},
	'categories.create': {
		method: 'POST',
		path: '/v1/knowledge-base.category.create',
		description:
			'Create an article category. Visitors of a published knowledge base can see it.',
		riskLevel: 'destructive',
		type: 'application/json',
	},
	'categories.removeTranslation': {
		method: 'POST',
		path: '/v1/knowledge-base.category.delete',
		description: "Delete one site's translation of a category.",
		riskLevel: 'destructive',
		type: 'application/json',
	},
	'categories.remove': {
		method: 'POST',
		path: '/v1/knowledge-base.category.destroy',
		description:
			'Delete a category for all sites. Its subcategories move to its parent.',
		riskLevel: 'destructive',
		type: 'application/json',
	},
	'categories.get': {
		method: 'POST',
		path: '/v1/knowledge-base.category.get',
		description: 'Read a category as written for one site.',
		riskLevel: 'read',
		type: 'application/json',
	},
	'categories.list': {
		method: 'POST',
		path: '/v1/knowledge-base.category.list',
		description: 'List categories.',
		riskLevel: 'read',
		type: 'application/json',
	},
	'categories.update': {
		method: 'POST',
		path: '/v1/knowledge-base.category.update',
		description:
			'Change a category. Visitors of a published knowledge base see the change.',
		riskLevel: 'destructive',
		type: 'application/json',
	},
	'knowledgeBase.create': {
		method: 'POST',
		path: '/v1/knowledge-base.create',
		description:
			'Create the knowledge base of a property on a public subdomain. Set published to false to keep it offline.',
		riskLevel: 'destructive',
		type: 'application/json',
	},
	'knowledgeBase.listFonts': {
		method: 'POST',
		path: '/v1/knowledge-base.fonts.list',
		description: 'List the fonts a knowledge base can use.',
		riskLevel: 'read',
		type: 'application/json',
	},
	'knowledgeBase.listLanguages': {
		method: 'POST',
		path: '/v1/knowledge-base.language.list',
		description: 'List the languages a knowledge base can use.',
		riskLevel: 'read',
		type: 'application/json',
	},
	'knowledgeBase.addDomainCandidate': {
		method: 'POST',
		path: '/v1/knowledge-base.settings.add-domain-candidate',
		description: 'Ask to use a custom domain for the knowledge base.',
		riskLevel: 'destructive',
		type: 'application/json',
	},
	'knowledgeBase.checkDomain': {
		method: 'POST',
		path: '/v1/knowledge-base.settings.check-domain',
		description: 'Check whether a custom domain is free to use.',
		riskLevel: 'read',
		type: 'application/json',
	},
	'knowledgeBase.checkSubdomain': {
		method: 'POST',
		path: '/v1/knowledge-base.settings.check-subdomain',
		description: 'Check whether a tawk.to subdomain is free to use.',
		riskLevel: 'read',
		type: 'application/json',
	},
	'knowledgeBase.getSettings': {
		method: 'POST',
		path: '/v1/knowledge-base.settings.get',
		description:
			'Read the settings of a knowledge base. Name the settings to return in fields.',
		riskLevel: 'read',
		type: 'application/json',
	},
	'knowledgeBase.removeDomainCandidate': {
		method: 'POST',
		path: '/v1/knowledge-base.settings.remove-domain-candidate',
		description: 'Drop the custom domain that is waiting for approval.',
		riskLevel: 'destructive',
		type: 'application/json',
	},
	'knowledgeBase.removeDomain': {
		method: 'POST',
		path: '/v1/knowledge-base.settings.remove-domain',
		description:
			'Remove the custom domain of a knowledge base. Links to it stop working.',
		riskLevel: 'destructive',
		type: 'application/json',
	},
	'knowledgeBase.updateSubdomain': {
		method: 'POST',
		path: '/v1/knowledge-base.settings.update-subdomain',
		description:
			'Change the public subdomain of a knowledge base. Old links stop working.',
		riskLevel: 'destructive',
		type: 'application/json',
	},
	'knowledgeBase.updateSettings': {
		method: 'POST',
		path: '/v1/knowledge-base.settings.update',
		description:
			'Change a knowledge base: whether it is published, its look, links and ticket form.',
		riskLevel: 'destructive',
		type: 'application/json',
	},
	'sites.create': {
		method: 'POST',
		path: '/v1/knowledge-base.site.create',
		description: 'Create a knowledge base site in one language.',
		riskLevel: 'destructive',
		type: 'application/json',
	},
	'sites.remove': {
		method: 'POST',
		path: '/v1/knowledge-base.site.delete',
		description: 'Delete a knowledge base site.',
		riskLevel: 'destructive',
		type: 'application/json',
	},
	'sites.get': {
		method: 'POST',
		path: '/v1/knowledge-base.site.get',
		description: 'Read one knowledge base site.',
		riskLevel: 'read',
		type: 'application/json',
	},
	'sites.addLink': {
		method: 'POST',
		path: '/v1/knowledge-base.site-link.add',
		description: "Add a link to a site's navigation.",
		riskLevel: 'destructive',
		type: 'application/json',
	},
	'sites.removeLink': {
		method: 'POST',
		path: '/v1/knowledge-base.site-link.remove',
		description: "Remove a link from a site's navigation.",
		riskLevel: 'destructive',
		type: 'application/json',
	},
	'sites.updateLink': {
		method: 'POST',
		path: '/v1/knowledge-base.site-link.update',
		description: "Change a link in a site's navigation.",
		riskLevel: 'destructive',
		type: 'application/json',
	},
	'sites.list': {
		method: 'POST',
		path: '/v1/knowledge-base.site.list',
		description: 'List the sites of a knowledge base.',
		riskLevel: 'read',
		type: 'application/json',
	},
	'sites.update': {
		method: 'POST',
		path: '/v1/knowledge-base.site.update',
		description:
			'Change a knowledge base site: its texts, ticket form, whether it is on and whether it is the primary one.',
		riskLevel: 'destructive',
		type: 'application/json',
	},
	'webhooks.create': {
		method: 'POST',
		path: '/v1/webhooks.create',
		description:
			"Send a property's events to an HTTPS address. tawk.to signs them with a secret shown in its dashboard.",
		riskLevel: 'destructive',
		type: 'application/json',
		mask: true,
	},
	'webhooks.remove': {
		method: 'POST',
		path: '/v1/webhooks.delete',
		description: 'Delete a webhook. Its address stops getting events.',
		riskLevel: 'destructive',
		type: 'application/json',
		mask: true,
	},
	'webhooks.get': {
		method: 'POST',
		path: '/v1/webhooks.get',
		description:
			'Read one webhook without its signing secret. Keys in an address show as ***.',
		riskLevel: 'read',
		type: 'application/json',
		mask: true,
		fixed: {
			fields: {
				hookId: true,
				propertyId: true,
				name: true,
				url: true,
				events: true,
				enabled: true,
				createdOn: true,
				updatedOn: true,
			},
		},
	},
	'webhooks.list': {
		method: 'POST',
		path: '/v1/webhooks.list',
		description:
			"List a property's webhooks without their signing secrets. Keys in an address show as ***.",
		riskLevel: 'read',
		type: 'application/json',
		mask: true,
		fixed: {
			fields: {
				hookId: true,
				propertyId: true,
				name: true,
				url: true,
				events: true,
				enabled: true,
				createdOn: true,
				updatedOn: true,
			},
		},
	},
	'webhooks.update': {
		method: 'POST',
		path: '/v1/webhooks.update',
		description:
			'Change where a webhook sends events, which ones, or whether it is on.',
		riskLevel: 'destructive',
		type: 'application/json',
		mask: true,
	},
	'metrics.chats': {
		method: 'POST',
		path: '/v1/metrics.chats',
		description:
			'Read chat statistics of a property for a period. Costs 5 rate-limit points.',
		riskLevel: 'read',
		type: 'application/json',
	},
	'metrics.newTickets': {
		method: 'POST',
		path: '/v1/metrics.tickets-new',
		description:
			'Read statistics of new tickets for a period. Costs 5 rate-limit points.',
		riskLevel: 'read',
		type: 'application/json',
	},
	'metrics.reopenedTickets': {
		method: 'POST',
		path: '/v1/metrics.tickets-reopened',
		description:
			'Read statistics of reopened tickets for a period. Costs 5 rate-limit points.',
		riskLevel: 'read',
		type: 'application/json',
	},
	'metrics.resolvedTickets': {
		method: 'POST',
		path: '/v1/metrics.tickets-resolved',
		description:
			'Read statistics of resolved tickets for a period. Costs 5 rate-limit points.',
		riskLevel: 'read',
		type: 'application/json',
	},
	'metrics.ticketResponses': {
		method: 'POST',
		path: '/v1/metrics.tickets-responses',
		description:
			'Read statistics of ticket responses for a period. Costs 5 rate-limit points.',
		riskLevel: 'read',
		type: 'application/json',
	},
} as const satisfies Record<string, Route>;
