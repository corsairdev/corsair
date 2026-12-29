// Generated with endpoints/operation-types.ts from Botpenguin's OpenAPI spec:
// one entry per operation in botpenguin-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { botpenguinSchemaEntry } from './openapi-schema';
import { createBotpenguinOperation as op } from './operations';

export const botpenguinEndpointsNested = {
	chats: {
		list: op('chats.list'),
		updateLead: op('chats.updateLead'),
	},
	contacts: {
		delete: op('contacts.delete'),
		importWhatsApp: op('contacts.importWhatsApp'),
		list: op('contacts.list'),
	},
	segments: {
		list: op('segments.list'),
	},
	whatsapp: {
		listTemplates: op('whatsapp.listTemplates'),
		sendMessage: op('whatsapp.sendMessage'),
		sendTemplate: op('whatsapp.sendTemplate'),
	},
} as const;

export const botpenguinEndpointSchemas = {
	'chats.list': botpenguinSchemaEntry('chats.list'),
	'chats.updateLead': botpenguinSchemaEntry('chats.updateLead'),
	'contacts.delete': botpenguinSchemaEntry('contacts.delete'),
	'contacts.importWhatsApp': botpenguinSchemaEntry('contacts.importWhatsApp'),
	'contacts.list': botpenguinSchemaEntry('contacts.list'),
	'segments.list': botpenguinSchemaEntry('segments.list'),
	'whatsapp.listTemplates': botpenguinSchemaEntry('whatsapp.listTemplates'),
	'whatsapp.sendMessage': botpenguinSchemaEntry('whatsapp.sendMessage'),
	'whatsapp.sendTemplate': botpenguinSchemaEntry('whatsapp.sendTemplate'),
} satisfies RequiredPluginEndpointSchemas<typeof botpenguinEndpointsNested>;

export const botpenguinEndpointMeta = {
	'chats.list': {
		riskLevel: 'read',
		description:
			'Retrieve one page of either leads or non-lead chats for a specific customer and bot.',
	},
	'chats.updateLead': {
		riskLevel: 'write',
		description:
			'Create or update a lead profile for an existing bot session, using its UUID.',
	},
	'contacts.delete': {
		riskLevel: 'destructive',
		description: 'Mark one or more BotPenguin inbox user IDs as deleted.',
	},
	'contacts.importWhatsApp': {
		riskLevel: 'write',
		description:
			'Create or update one or more WhatsApp contacts with profile details and tags.',
	},
	'contacts.list': {
		riskLevel: 'read',
		description:
			'Retrieve a page of contacts and conversation metadata, optionally filtered by bot, agent, dates and tags.',
	},
	'segments.list': {
		riskLevel: 'read',
		description:
			'Retrieve the groups configured for this account and their saved inbox filters.',
	},
	'whatsapp.listTemplates': {
		riskLevel: 'read',
		description:
			'Retrieve the WhatsApp templates for the bot associated with the supplied WhatsApp API key.',
	},
	'whatsapp.sendMessage': {
		riskLevel: 'destructive',
		description:
			'Send a plain text or image message to a WhatsApp number with a country code.',
	},
	'whatsapp.sendTemplate': {
		riskLevel: 'destructive',
		description:
			'Send a Meta-approved WhatsApp template, with optional variables for its components.',
	},
} as const satisfies RequiredPluginEndpointMeta<
	typeof botpenguinEndpointsNested
>;
