import type { CorsairEndpoint } from 'corsair/core';
import type { z } from 'zod';
import { send } from '../client';
import type { PaperlessNgxContext } from '../index';
import type { Route } from '../transport';
import { routes } from './routes';
import {
	paperlessngxEndpointInputSchemas as inputs,
	paperlessngxEndpointOutputSchemas as outputs,
} from './types';

type Id = keyof typeof routes;
type Input<K extends Id> = z.input<(typeof inputs)[K]>;
type Output<K extends Id> = z.output<(typeof outputs)[K]>;

/** Names from a request or reply as they go into an error. A name can be data, such as an email address, so only what looks like a field is repeated. */
const field = (name: PropertyKey) =>
	/^(\d{1,4}|[a-z_][\w-]{0,63})$/i.test(String(name))
		? String(name)
		: '(name left out)';
const place = (issue: z.core.$ZodIssue | undefined, top: string) =>
	issue?.path.map(field).join('.') || top;
const reason = (issue: z.core.$ZodIssue | undefined) =>
	issue?.code === 'unrecognized_keys'
		? `there is no field ${issue.keys.map(field).join(', ')}`
		: (issue?.message ?? 'not accepted');

/** No answer, `null` or `{}`. Anything else, such as `false` or a message, can be a refusal. */
// The reply has passed no schema yet.
const nothing = (raw: unknown) => raw === null || JSON.stringify(raw) === '{}';

function operation<K extends Id>(
	id: K,
): CorsairEndpoint<PaperlessNgxContext, Input<K>, Output<K>> {
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args ?? {});
		if (!input.success) {
			const issue = input.error.issues[0];
			throw new Error(
				`Invalid Paperless-ngx ${id} input at ${place(issue, 'request')}: ${reason(issue)}`,
			);
		}
		// Every input schema is an object. The transport reads only the keys the route names.
		const raw = await send(ctx.key, id, input.data as Record<string, unknown>);
		const output = outputs[id].safeParse(raw);
		const { empty, riskLevel }: Route = routes[id];
		// Nothing has to come back from this change. Only an empty answer means that it is done.
		if (!output.success && empty && riskLevel !== 'read' && nothing(raw))
			return null as Output<K>;
		if (!output.success) {
			const where = place(output.error.issues[0], 'the top level');
			throw new Error(
				riskLevel === 'read'
					? `Paperless-ngx ${id} answered in a shape this operation does not know, at ${where}.`
					: `Paperless-ngx accepted ${id}, but its reply has a shape this operation does not know, at ${where}. Check the outcome before retrying.`,
			);
		}
		// The schema for this id checked the value; indexing by id widened its type.
		return output.data as Output<K>;
	};
}

const ids = Object.keys(routes) as Id[];
export const endpointMeta = Object.fromEntries(
	ids.map((id) => {
		const { description, riskLevel, irreversible }: Route = routes[id];
		return [
			id,
			{ description, riskLevel, ...(irreversible && { irreversible }) },
		];
	}),
) as { [K in Id]: Pick<(typeof routes)[K], 'description' | 'riskLevel'> };
export const endpointSchemas = Object.fromEntries(
	ids.map((id) => [id, { input: inputs[id], output: outputs[id] }]),
) as { [K in Id]: { input: (typeof inputs)[K]; output: (typeof outputs)[K] } };

export const endpoints = {
	permissions: { setForObjects: operation('permissions.setForObjects') },
	correspondents: {
		list: operation('correspondents.list'),
		create: operation('correspondents.create'),
		get: operation('correspondents.get'),
		update: operation('correspondents.update'),
		delete: operation('correspondents.delete'),
	},
	customFields: {
		list: operation('customFields.list'),
		create: operation('customFields.create'),
		get: operation('customFields.get'),
		update: operation('customFields.update'),
		delete: operation('customFields.delete'),
	},
	documentTypes: {
		list: operation('documentTypes.list'),
		create: operation('documentTypes.create'),
		get: operation('documentTypes.get'),
		update: operation('documentTypes.update'),
		delete: operation('documentTypes.delete'),
	},
	documents: {
		search: operation('documents.search'),
		get: operation('documents.get'),
		update: operation('documents.update'),
		setContent: operation('documents.setContent'),
		getAiSuggestions: operation('documents.getAiSuggestions'),
		download: operation('documents.download'),
		listHistory: operation('documents.listHistory'),
		getMetadata: operation('documents.getMetadata'),
		listNotes: operation('documents.listNotes'),
		addNote: operation('documents.addNote'),
		deleteNote: operation('documents.deleteNote'),
		preview: operation('documents.preview'),
		getRoot: operation('documents.getRoot'),
		listShareLinks: operation('documents.listShareLinks'),
		getSuggestions: operation('documents.getSuggestions'),
		getThumbnail: operation('documents.getThumbnail'),
		addVersion: operation('documents.addVersion'),
		renameVersion: operation('documents.renameVersion'),
		deleteVersion: operation('documents.deleteVersion'),
		downloadMany: operation('documents.downloadMany'),
		setCorrespondent: operation('documents.setCorrespondent'),
		setDocumentType: operation('documents.setDocumentType'),
		setStoragePath: operation('documents.setStoragePath'),
		modifyTags: operation('documents.modifyTags'),
		setCustomFields: operation('documents.setCustomFields'),
		removeCustomFields: operation('documents.removeCustomFields'),
		setPermissions: operation('documents.setPermissions'),
		runWorkflow: operation('documents.runWorkflow'),
		delete: operation('documents.delete'),
		editPdf: operation('documents.editPdf'),
		email: operation('documents.email'),
		merge: operation('documents.merge'),
		mergeAsVersions: operation('documents.mergeAsVersions'),
		getNextArchiveNumber: operation('documents.getNextArchiveNumber'),
		upload: operation('documents.upload'),
		removePassword: operation('documents.removePassword'),
		reprocess: operation('documents.reprocess'),
		rotate: operation('documents.rotate'),
		runZoneOcr: operation('documents.runZoneOcr'),
		countSelection: operation('documents.countSelection'),
	},
	groups: {
		list: operation('groups.list'),
		create: operation('groups.create'),
		get: operation('groups.get'),
		update: operation('groups.update'),
		delete: operation('groups.delete'),
	},
	system: {
		listLogs: operation('system.listLogs'),
		getLog: operation('system.getLog'),
		getStatistics: operation('system.getStatistics'),
		getStatus: operation('system.getStatus'),
	},
	mailAccounts: {
		list: operation('mailAccounts.list'),
		create: operation('mailAccounts.create'),
		get: operation('mailAccounts.get'),
		update: operation('mailAccounts.update'),
		delete: operation('mailAccounts.delete'),
		process: operation('mailAccounts.process'),
		test: operation('mailAccounts.test'),
	},
	mailRules: {
		list: operation('mailRules.list'),
		create: operation('mailRules.create'),
		get: operation('mailRules.get'),
		update: operation('mailRules.update'),
		delete: operation('mailRules.delete'),
		listProcessedMail: operation('mailRules.listProcessedMail'),
		getProcessedMail: operation('mailRules.getProcessedMail'),
		deleteProcessedMail: operation('mailRules.deleteProcessedMail'),
	},
	ocrTemplates: {
		list: operation('ocrTemplates.list'),
		create: operation('ocrTemplates.create'),
		get: operation('ocrTemplates.get'),
		update: operation('ocrTemplates.update'),
		delete: operation('ocrTemplates.delete'),
		getPageImage: operation('ocrTemplates.getPageImage'),
		testZone: operation('ocrTemplates.testZone'),
	},
	profile: { get: operation('profile.get') },
	savedViews: {
		list: operation('savedViews.list'),
		create: operation('savedViews.create'),
		get: operation('savedViews.get'),
		update: operation('savedViews.update'),
		delete: operation('savedViews.delete'),
	},
	search: {
		all: operation('search.all'),
		autocomplete: operation('search.autocomplete'),
	},
	shareLinks: {
		listBundles: operation('shareLinks.listBundles'),
		createBundle: operation('shareLinks.createBundle'),
		getBundle: operation('shareLinks.getBundle'),
		deleteBundle: operation('shareLinks.deleteBundle'),
		rebuildBundle: operation('shareLinks.rebuildBundle'),
		list: operation('shareLinks.list'),
		create: operation('shareLinks.create'),
		get: operation('shareLinks.get'),
		delete: operation('shareLinks.delete'),
	},
	storagePaths: {
		list: operation('storagePaths.list'),
		create: operation('storagePaths.create'),
		get: operation('storagePaths.get'),
		update: operation('storagePaths.update'),
		delete: operation('storagePaths.delete'),
		test: operation('storagePaths.test'),
	},
	tags: {
		list: operation('tags.list'),
		create: operation('tags.create'),
		get: operation('tags.get'),
		update: operation('tags.update'),
		setParent: operation('tags.setParent'),
		delete: operation('tags.delete'),
	},
	tasks: {
		list: operation('tasks.list'),
		get: operation('tasks.get'),
		acknowledge: operation('tasks.acknowledge'),
		listActive: operation('tasks.listActive'),
		run: operation('tasks.run'),
		countByStatus: operation('tasks.countByStatus'),
		summarize: operation('tasks.summarize'),
	},
	trash: {
		list: operation('trash.list'),
		restore: operation('trash.restore'),
		delete: operation('trash.delete'),
		empty: operation('trash.empty'),
	},
	users: {
		list: operation('users.list'),
		create: operation('users.create'),
		get: operation('users.get'),
		update: operation('users.update'),
		delete: operation('users.delete'),
	},
	workflows: {
		list: operation('workflows.list'),
		create: operation('workflows.create'),
		get: operation('workflows.get'),
		update: operation('workflows.update'),
		delete: operation('workflows.delete'),
	},
};
