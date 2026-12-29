import { createHmac, timingSafeEqual } from 'node:crypto';
import type {
	CorsairWebhook,
	PluginWebhookContract,
	RawWebhookRequest,
} from 'corsair/core';
import { z } from 'zod';
import type { Unchecked } from './client';
import type { OnshapeContext, OnshapePluginOptions } from './index';

type Headers = RawWebhookRequest['headers'];
type Delivery = { headers: Headers; rawBody?: string; url?: string };

// A header given twice is ambiguous, so it counts as missing.
function header(headers: Headers, name: string) {
	const found = Object.entries(headers).filter(
		([key]) => key.toLowerCase() === name,
	);
	const value = found[0]?.[1];
	return found.length === 1 && typeof value === 'string' ? value : undefined;
}
// The body is untrusted until the signature is checked.
function json(body: Unchecked): Unchecked {
	if (typeof body !== 'string') return body;
	try {
		return JSON.parse(body);
	} catch {
		return;
	}
}

const events = {
	'models.changed': 'onshape.model.lifecycle.changed',
	'models.metadataChanged': 'onshape.model.lifecycle.metadata',
	'models.referencesChanged':
		'onshape.model.lifecycle.changed.externalreferences',
	'models.namedViewsChanged': 'onshape.model.lifecycle.changed.namedviews',
	'elements.created': 'onshape.model.lifecycle.createelement',
	'elements.deleted': 'onshape.model.lifecycle.deleteelement',
	'versions.created': 'onshape.model.lifecycle.createversion',
	'workspaces.created': 'onshape.model.lifecycle.createworkspace',
	'workspaces.deleted': 'onshape.model.lifecycle.deleteworkspace',
	'workspaces.merged': 'onshape.model.lifecycle.mergeworkspace',
	'workspaces.restored': 'onshape.model.lifecycle.restoreworkspace',
	'workspaces.unitsChanged': 'onshape.model.lifecycle.updateworkspaceunits',
	'translations.completed': 'onshape.model.translation.complete',
	'documents.created': 'onshape.document.lifecycle.created',
	'documents.stateChanged': 'onshape.document.lifecycle.statechange',
	'documents.shared': 'onshape.document.lifecycle.shared',
	'documents.imported': 'onshape.document.lifecycle.import',
	'documents.exported': 'onshape.document.lifecycle.export',
	'documents.exportedToCloud': 'onshape.document.lifecycle.exporttocloud',
	'documents.copied': 'onshape.document.lifecycle.copy',
	'documents.madePublic': 'onshape.document.lifecycle.madepublic',
	'documents.madePrivate': 'onshape.document.lifecycle.madeprivate',
	'comments.created': 'onshape.comment.create',
	'comments.updated': 'onshape.comment.update',
	'comments.deleted': 'onshape.comment.delete',
	'revisions.created': 'onshape.revision.created',
	'workflows.transitioned': 'onshape.workflow.transition',
	'tasks.created': 'onshape.task.created',
	'tasks.updated': 'onshape.task.updated',
	'tasks.deleted': 'onshape.task.deleted',
	'tasks.transitioned': 'onshape.task.transition',
	'teams.created': 'onshape.team.created',
	'teams.deleted': 'onshape.team.deleted',
	'teams.memberAdded': 'onshape.team.addmember',
	'teams.memberRemoved': 'onshape.team.removemember',
	'companies.userAdded': 'onshape.user.lifecycle.addcompanyuser',
	'companies.userRemoved': 'onshape.user.lifecycle.removecompanyuser',
	'companies.permissionGranted': 'onshape.company.permission.grant',
	'companies.ssoPolicyChanged': 'onshape.company.ssopolicy.update',
	'companies.twoFactorPolicyChanged': 'onshape.company.2fapolicy.update',
	'companies.passwordReset': 'onshape.user.password.reset',
	'companies.appAuthorized': 'onshape.app.authorized',
	'integrations.jobCreated': 'onshape.plm.job.created',
	'integrations.settingsChanged': 'onshape.plm.settings.changed',
	'applications.settingsChanged': 'onshape.user.lifecycle.updateappsettings',
	'webhookSubscriptions.registered': 'webhook.register',
	'webhookSubscriptions.pinged': 'webhook.ping',
	'webhookSubscriptions.unregistered': 'webhook.unregister',
} as const;
const about: Record<Event, string> = {
	'models.changed': 'A model was changed.',
	'models.metadataChanged': 'A property of a part or a tab was changed.',
	'models.referencesChanged': 'A reference to another document was changed.',
	'models.namedViewsChanged': 'The named views of a tab were changed.',
	'elements.created': 'A tab was created.',
	'elements.deleted': 'A tab was deleted.',
	'versions.created': 'A version was created.',
	'workspaces.created': 'A workspace was created.',
	'workspaces.deleted': 'A workspace was deleted.',
	'workspaces.merged': 'A version or a workspace was merged into a workspace.',
	'workspaces.restored': 'A workspace was set back to an earlier state.',
	'workspaces.unitsChanged':
		'The units or the precision of a workspace were changed.',
	'translations.completed':
		'An import or export ended, well or not. translations.get tells.',
	'documents.created': 'A document was created.',
	'documents.stateChanged':
		'A document went to the trash, came back or was deleted. documentState tells.',
	'documents.shared': 'The access to a document was changed.',
	'documents.imported': 'A document was imported.',
	'documents.exported': 'A document was exported.',
	'documents.exportedToCloud': 'A document was exported to a cloud storage.',
	'documents.copied': 'A document was copied.',
	'documents.madePublic': 'A document was made public.',
	'documents.madePrivate': 'A document was made private.',
	'comments.created': 'Someone commented.',
	'comments.updated': 'A comment was changed.',
	'comments.deleted': 'A comment was deleted.',
	'revisions.created': 'A revision was released.',
	'workflows.transitioned':
		'A release candidate or a revision took a step in its workflow.',
	'tasks.created': 'A task was created.',
	'tasks.updated': 'A task was changed.',
	'tasks.deleted': 'A task was deleted.',
	'tasks.transitioned': 'A task took a step in its workflow.',
	'teams.created': 'A team was created.',
	'teams.deleted': 'A team was deleted.',
	'teams.memberAdded': 'Someone joined a team.',
	'teams.memberRemoved': 'Someone left a team.',
	'companies.userAdded': 'Someone joined the company.',
	'companies.userRemoved': 'Someone left the company.',
	'companies.permissionGranted': 'A company-wide right was given or taken.',
	'companies.ssoPolicyChanged': 'The rules for single sign-on were changed.',
	'companies.twoFactorPolicyChanged':
		'The rules for two-factor sign-in were changed.',
	'companies.passwordReset': 'The password of a user was reset.',
	'companies.appAuthorized': 'A user let an application in.',
	'integrations.jobCreated': 'A job of the PLM connection started.',
	'integrations.settingsChanged':
		'The settings of the PLM connection were changed.',
	'applications.settingsChanged':
		'The settings of an application were changed.',
	'webhookSubscriptions.registered': 'This webhook was just created.',
	'webhookSubscriptions.pinged':
		'Someone tests this webhook, or Onshape does after it was created.',
	'webhookSubscriptions.unregistered': 'This webhook was deleted.',
};
const describe = (event: Event) => about[event];
const text = z.string().nullish();
const payload = z.looseObject({
	event: z.string(),
	timestamp: text,
	messageId: text,
	webhookId: text,
	documentId: text,
	newDocumentId: text,
	workspaceId: text,
	versionId: text,
	documentMicroversionId: text,
	elementId: text,
	partId: text,
	partNumber: text,
	translationId: text,
	commentId: text,
	revisionId: text,
	releaseId: text,
	taskId: text,
	objectId: text,
	workflowId: text,
	transitionName: text,
	documentState: text,
	shareAction: text,
	entryId: text,
	formatType: text,
	jobId: text,
	teamId: text,
	companyId: text,
	userId: text,
	targetUserId: text,
	identityId: text,
	applicationId: text,
	clientId: text,
	ssoProviderId: text,
});
const response = z.object({
	event: z.string(),
	timestamp: z.string().optional(),
	messageId: z.string().optional().describe('The ID of this message.'),
	webhookId: z.string().optional().describe('The webhook that sent it.'),
	documentId: z.string().optional(),
	newDocumentId: z.string().optional(),
	workspaceId: z.string().optional(),
	versionId: z.string().optional(),
	documentMicroversionId: z.string().optional(),
	elementId: z.string().optional(),
	partId: z.string().optional(),
	partNumber: z.string().optional(),
	translationId: z.string().optional(),
	commentId: z.string().optional(),
	revisionId: z.string().optional(),
	releaseId: z.string().optional(),
	taskId: z.string().optional(),
	objectId: z.string().optional(),
	workflowId: z.string().optional(),
	transitionName: z.string().optional(),
	documentState: z.string().optional(),
	shareAction: z.string().optional(),
	entryId: z.string().optional(),
	formatType: z.string().optional(),
	jobId: z.string().optional(),
	teamId: z.string().optional(),
	companyId: z.string().optional(),
	userId: z.string().optional(),
	targetUserId: z.string().optional(),
	identityId: z.string().optional(),
	applicationId: z.string().optional(),
	clientId: z.string().optional(),
	ssoProviderId: z.string().optional(),
});
const typeOf = (_: Headers, body: Unchecked) =>
	payload.safeParse(body).data?.event;
const dataOf = (_: Headers, body: Unchecked) => {
	const found = payload.safeParse(body).data;
	if (!found) return;
	// The schema of the answer keeps the names above and drops the rest.
	return Object.fromEntries(
		Object.entries(found).filter(([, value]) => value !== null),
	);
};
const TIME = 'x-onshape-webhook-timestamp';
const SIGNATURES = [
	'x-onshape-webhook-signature-primary',
	'x-onshape-webhook-signature-secondary',
];
const fromVendor = (headers: Headers) =>
	SIGNATURES.some((name) => header(headers, name) !== undefined);

// A company has two signature keys, so that one can be changed at a time. Onshape
// signs with both, and the saved one is either of them.
function verify({ headers, rawBody }: Delivery, secret: string) {
	const time = header(headers, TIME);
	if (!secret || rawBody === undefined || !time) return false;
	// When it was sent. The reference does not show its form, so a time that can't be
	// read is left to the signature, which covers it.
	const sent = /^\d+$/.test(time)
		? Number(time) * (time.length < 12 ? 1000 : 1)
		: Date.parse(time);
	if (Math.abs(Date.now() - sent) > 300_000) return false;
	const expected = createHmac('sha256', secret)
		.update(time + '.' + rawBody)
		.digest();
	return SIGNATURES.some((name) => {
		const given = Buffer.from(header(headers, name)?.trim() ?? '', 'base64');
		return given.length === expected.length && timingSafeEqual(given, expected);
	});
}

type Event = keyof typeof events;
type Data = z.infer<typeof response>;

function eventOf(headers: Headers, body: Unchecked): Event | undefined {
	const type = typeOf(headers, json(body));
	// Object.keys widens the names of our own constant to string.
	return (Object.keys(events) as Event[]).find((name) => events[name] === type);
}
export const match = ({ headers, body }: RawWebhookRequest) =>
	fromVendor(headers) && eventOf(headers, body) !== undefined;

export const webhookContract = {
	verify: (request, secret) => verify(request, secret),
	eventName: ({ headers, rawBody }) => eventOf(headers, rawBody) ?? null,
} satisfies PluginWebhookContract;

function hook(
	event: Event,
): CorsairWebhook<OnshapeContext, z.infer<typeof payload>, Data> {
	return {
		match: ({ headers, body }) => eventOf(headers, body) === event,
		handler: async (ctx, request) => {
			if (!request.hubVerified && !verify(request, ctx.key))
				return {
					success: false,
					statusCode: 401,
					error: 'Invalid Onshape signature',
				};
			const body = json(request.rawBody) ?? request.payload;
			const data = response.safeParse(dataOf(request.headers, body));
			if (eventOf(request.headers, body) !== event || !data.success)
				return {
					success: false,
					statusCode: 400,
					error: 'Invalid Onshape event',
				};
			return { success: true, data: data.data };
		},
	};
}

// Built from the names in events, so each one is there. fromEntries only knows strings.
export const webhookSchemas = Object.fromEntries(
	(Object.keys(events) as Event[]).map((event) => [
		event,
		{ payload, response, description: describe(event) },
	]),
) as Record<
	Event,
	{ description: string; payload: typeof payload; response: typeof response }
>;

export const webhooks = {
	models: {
		changed: hook('models.changed'),
		metadataChanged: hook('models.metadataChanged'),
		referencesChanged: hook('models.referencesChanged'),
		namedViewsChanged: hook('models.namedViewsChanged'),
	},
	elements: {
		created: hook('elements.created'),
		deleted: hook('elements.deleted'),
	},
	versions: { created: hook('versions.created') },
	workspaces: {
		created: hook('workspaces.created'),
		deleted: hook('workspaces.deleted'),
		merged: hook('workspaces.merged'),
		restored: hook('workspaces.restored'),
		unitsChanged: hook('workspaces.unitsChanged'),
	},
	translations: { completed: hook('translations.completed') },
	documents: {
		created: hook('documents.created'),
		stateChanged: hook('documents.stateChanged'),
		shared: hook('documents.shared'),
		imported: hook('documents.imported'),
		exported: hook('documents.exported'),
		exportedToCloud: hook('documents.exportedToCloud'),
		copied: hook('documents.copied'),
		madePublic: hook('documents.madePublic'),
		madePrivate: hook('documents.madePrivate'),
	},
	comments: {
		created: hook('comments.created'),
		updated: hook('comments.updated'),
		deleted: hook('comments.deleted'),
	},
	revisions: { created: hook('revisions.created') },
	workflows: { transitioned: hook('workflows.transitioned') },
	tasks: {
		created: hook('tasks.created'),
		updated: hook('tasks.updated'),
		deleted: hook('tasks.deleted'),
		transitioned: hook('tasks.transitioned'),
	},
	teams: {
		created: hook('teams.created'),
		deleted: hook('teams.deleted'),
		memberAdded: hook('teams.memberAdded'),
		memberRemoved: hook('teams.memberRemoved'),
	},
	companies: {
		userAdded: hook('companies.userAdded'),
		userRemoved: hook('companies.userRemoved'),
		permissionGranted: hook('companies.permissionGranted'),
		ssoPolicyChanged: hook('companies.ssoPolicyChanged'),
		twoFactorPolicyChanged: hook('companies.twoFactorPolicyChanged'),
		passwordReset: hook('companies.passwordReset'),
		appAuthorized: hook('companies.appAuthorized'),
	},
	integrations: {
		jobCreated: hook('integrations.jobCreated'),
		settingsChanged: hook('integrations.settingsChanged'),
	},
	applications: { settingsChanged: hook('applications.settingsChanged') },
	webhookSubscriptions: {
		registered: hook('webhookSubscriptions.registered'),
		pinged: hook('webhookSubscriptions.pinged'),
		unregistered: hook('webhookSubscriptions.unregistered'),
	},
};

type Hooks = OnshapePluginOptions['webhookHooks'];
type Tree = Record<string, Record<string, ReturnType<typeof guard>>>;
// Every event has the same types, so one of them stands for all.
type EventHook = NonNullable<
	NonNullable<NonNullable<Hooks>['models']>['changed']
>;

// A `before` hook would otherwise run on a delivery nobody has checked yet.
function guard(hook: EventHook): EventHook {
	const { before } = hook;
	if (!before) return hook;
	return {
		...hook,
		before: async (ctx, request) =>
			request.hubVerified || verify(request, ctx.key)
				? before(ctx, request)
				: { ctx, args: request, continue: true },
	};
}
export function protect(hooks: Hooks): Hooks {
	if (!hooks) return hooks;
	const tree: Tree = {};
	for (const [group, entries] of Object.entries(hooks)) {
		tree[group] = {};
		// Every event shares one hook type. Object.entries loses which one it was.
		for (const [name, entry] of Object.entries(entries ?? {}))
			if (entry) tree[group][name] = guard(entry as EventHook);
	}
	return tree;
}
