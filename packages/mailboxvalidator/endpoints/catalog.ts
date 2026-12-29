// Generated with endpoints/operation-types.ts from Mailboxvalidator's OpenAPI spec:
// one entry per operation in mailboxvalidator-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { mailboxvalidatorSchemaEntry } from './openapi-schema';
import { createMailboxvalidatorOperation as op } from './operations';

export const mailboxvalidatorEndpointsNested = {
	emails: {
		checkDisposable: op('emails.checkDisposable'),
		checkFree: op('emails.checkFree'),
		validate: op('emails.validate'),
	},
} as const;

export const mailboxvalidatorEndpointSchemas = {
	'emails.checkDisposable': mailboxvalidatorSchemaEntry(
		'emails.checkDisposable',
	),
	'emails.checkFree': mailboxvalidatorSchemaEntry('emails.checkFree'),
	'emails.validate': mailboxvalidatorSchemaEntry('emails.validate'),
} satisfies RequiredPluginEndpointSchemas<
	typeof mailboxvalidatorEndpointsNested
>;

export const mailboxvalidatorEndpointMeta = {
	'emails.checkDisposable': {
		riskLevel: 'read',
		description: 'Check whether an address uses a disposable email provider.',
	},
	'emails.checkFree': {
		riskLevel: 'read',
		description: 'Check whether an address uses a free email provider.',
	},
	'emails.validate': {
		riskLevel: 'read',
		description: 'Validate the syntax, service, and risk of an email address.',
	},
} as const satisfies RequiredPluginEndpointMeta<
	typeof mailboxvalidatorEndpointsNested
>;
