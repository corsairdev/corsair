import type { CorsairEndpoint } from 'corsair/core';
import type { z } from 'zod';
import { send } from '../client';
import type { PipefyContext } from '../index';
import type { Route } from '../transport';
import { routes } from './routes';
import {
	pipefyEndpointInputSchemas as inputs,
	pipefyEndpointOutputSchemas as outputs,
} from './types';

type Id = keyof typeof routes;
type Input<K extends Id> = z.input<(typeof inputs)[K]>;
type Output<K extends Id> = z.output<(typeof outputs)[K]>;

function operation<K extends Id>(
	id: K,
): CorsairEndpoint<PipefyContext, Input<K>, Output<K>> {
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args ?? {});
		if (!input.success) {
			const issue = input.error.issues[0];
			throw new Error(
				`Invalid Pipefy ${id} input at ${issue?.path.join('.') || 'request'}: ${issue?.message ?? 'not accepted'}`,
			);
		}
		// Every input schema is an object. The transport reads only the keys the route names.
		const raw = await send(ctx.key, id, input.data as Record<string, unknown>);
		const output = outputs[id].safeParse(raw);
		const { riskLevel }: Route = routes[id];
		if (!output.success) {
			const place = output.error.issues[0]?.path.join('.') || 'the top level';
			throw new Error(
				riskLevel === 'read'
					? `Pipefy ${id} answered in a shape this operation does not know, at ${place}.`
					: `Pipefy accepted ${id}, but its reply has a shape this operation does not know, at ${place}. Check the outcome before retrying.`,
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
	users: {
		me: operation('users.me'),
		get: operation('users.get'),
		suggest: operation('users.suggest'),
		setFavoritePipes: operation('users.setFavoritePipes'),
	},
	organizations: {
		list: operation('organizations.list'),
		get: operation('organizations.get'),
		getSettings: operation('organizations.getSettings'),
		create: operation('organizations.create'),
		update: operation('organizations.update'),
		delete: operation('organizations.delete'),
		updateAiSettings: operation('organizations.updateAiSettings'),
	},
	members: {
		list: operation('members.list'),
		listOfPipe: operation('members.listOfPipe'),
		listOfDatabase: operation('members.listOfDatabase'),
		invite: operation('members.invite'),
		setRole: operation('members.setRole'),
		setRoles: operation('members.setRoles'),
		removeFromOrganization: operation('members.removeFromOrganization'),
		removeFromPipe: operation('members.removeFromPipe'),
		removeUserFromPipe: operation('members.removeUserFromPipe'),
		removeFromDatabase: operation('members.removeFromDatabase'),
		export: operation('members.export'),
	},
	roles: {
		listAvailable: operation('roles.listAvailable'),
		listAssignable: operation('roles.listAssignable'),
		listChoosable: operation('roles.listChoosable'),
		getPermissions: operation('roles.getPermissions'),
		create: operation('roles.create'),
		setPermissions: operation('roles.setPermissions'),
		delete: operation('roles.delete'),
	},
	groups: {
		list: operation('groups.list'),
		get: operation('groups.get'),
		listMembers: operation('groups.listMembers'),
		listOwners: operation('groups.listOwners'),
		listPossibleOwners: operation('groups.listPossibleOwners'),
		listInterfaces: operation('groups.listInterfaces'),
		create: operation('groups.create'),
		addMembers: operation('groups.addMembers'),
	},
	serviceAccounts: {
		create: operation('serviceAccounts.create'),
		delete: operation('serviceAccounts.delete'),
	},
	pipes: {
		search: operation('pipes.search'),
		list: operation('pipes.list'),
		get: operation('pipes.get'),
		create: operation('pipes.create'),
		update: operation('pipes.update'),
		setPublicForm: operation('pipes.setPublicForm'),
		setCardRules: operation('pipes.setCardRules'),
		clone: operation('pipes.clone'),
		delete: operation('pipes.delete'),
		listTemplates: operation('pipes.listTemplates'),
		setSummaryFields: operation('pipes.setSummaryFields'),
		setHiddenButtons: operation('pipes.setHiddenButtons'),
	},
	phases: {
		get: operation('phases.get'),
		create: operation('phases.create'),
		update: operation('phases.update'),
		updateSettings: operation('phases.updateSettings'),
		setMoves: operation('phases.setMoves'),
		delete: operation('phases.delete'),
		setPublicForm: operation('phases.setPublicForm'),
	},
	fields: {
		create: operation('fields.create'),
		update: operation('fields.update'),
		delete: operation('fields.delete'),
		archive: operation('fields.archive'),
		unarchive: operation('fields.unarchive'),
		moveUp: operation('fields.moveUp'),
		moveDown: operation('fields.moveDown'),
		listDependencies: operation('fields.listDependencies'),
	},
	fieldConditions: {
		list: operation('fieldConditions.list'),
		get: operation('fieldConditions.get'),
		create: operation('fieldConditions.create'),
		update: operation('fieldConditions.update'),
		setOrder: operation('fieldConditions.setOrder'),
		delete: operation('fieldConditions.delete'),
	},
	labels: {
		create: operation('labels.create'),
		update: operation('labels.update'),
		delete: operation('labels.delete'),
	},
	cards: {
		list: operation('cards.list'),
		listAll: operation('cards.listAll'),
		listInPhase: operation('cards.listInPhase'),
		find: operation('cards.find'),
		search: operation('cards.search'),
		query: operation('cards.query'),
		get: operation('cards.get'),
		getRequest: operation('cards.getRequest'),
		create: operation('cards.create'),
		update: operation('cards.update'),
		updateField: operation('cards.updateField'),
		updateFields: operation('cards.updateFields'),
		move: operation('cards.move'),
		duplicate: operation('cards.duplicate'),
		delete: operation('cards.delete'),
		connect: operation('cards.connect'),
		listActivities: operation('cards.listActivities'),
		import: operation('cards.import'),
		listImports: operation('cards.listImports'),
		listDeleted: operation('cards.listDeleted'),
	},
	comments: {
		create: operation('comments.create'),
		update: operation('comments.update'),
		delete: operation('comments.delete'),
	},
	tasks: {
		list: operation('tasks.list'),
		get: operation('tasks.get'),
		create: operation('tasks.create'),
	},
	emails: {
		list: operation('emails.list'),
		get: operation('emails.get'),
		send: operation('emails.send'),
		createDraft: operation('emails.createDraft'),
		sendDraft: operation('emails.sendDraft'),
		delete: operation('emails.delete'),
		listTemplates: operation('emails.listTemplates'),
		getTemplate: operation('emails.getTemplate'),
		renderTemplate: operation('emails.renderTemplate'),
	},
	files: {
		createUpload: operation('files.createUpload'),
		upload: operation('files.upload'),
	},
	relations: {
		list: operation('relations.list'),
		getMany: operation('relations.getMany'),
		getManyOfDatabase: operation('relations.getManyOfDatabase'),
		create: operation('relations.create'),
		update: operation('relations.update'),
		delete: operation('relations.delete'),
	},
	databases: {
		search: operation('databases.search'),
		list: operation('databases.list'),
		get: operation('databases.get'),
		create: operation('databases.create'),
		update: operation('databases.update'),
		setPublicForm: operation('databases.setPublicForm'),
		setAccess: operation('databases.setAccess'),
		delete: operation('databases.delete'),
		createField: operation('databases.createField'),
		updateField: operation('databases.updateField'),
		setFieldOrder: operation('databases.setFieldOrder'),
		deleteField: operation('databases.deleteField'),
	},
	records: {
		list: operation('records.list'),
		find: operation('records.find'),
		listConnected: operation('records.listConnected'),
		get: operation('records.get'),
		create: operation('records.create'),
		createConnected: operation('records.createConnected'),
		update: operation('records.update'),
		setField: operation('records.setField'),
		delete: operation('records.delete'),
		import: operation('records.import'),
		listImports: operation('records.listImports'),
	},
	batches: {
		upsert: operation('batches.upsert'),
		export: operation('batches.export'),
		retry: operation('batches.retry'),
		list: operation('batches.list'),
		get: operation('batches.get'),
		getBulkAction: operation('batches.getBulkAction'),
	},
	reports: {
		list: operation('reports.list'),
		listColumns: operation('reports.listColumns'),
		listFilterFields: operation('reports.listFilterFields'),
		listOrganizationFilterFields: operation(
			'reports.listOrganizationFilterFields',
		),
		listColors: operation('reports.listColors'),
		create: operation('reports.create'),
		update: operation('reports.update'),
		duplicate: operation('reports.duplicate'),
		delete: operation('reports.delete'),
		export: operation('reports.export'),
		getExport: operation('reports.getExport'),
		listOfOrganization: operation('reports.listOfOrganization'),
		getOfOrganization: operation('reports.getOfOrganization'),
		createForOrganization: operation('reports.createForOrganization'),
		updateOfOrganization: operation('reports.updateOfOrganization'),
		deleteOfOrganization: operation('reports.deleteOfOrganization'),
		exportOfOrganization: operation('reports.exportOfOrganization'),
		getOrganizationExport: operation('reports.getOrganizationExport'),
	},
	auditLogs: {
		exportOfPipe: operation('auditLogs.exportOfPipe'),
		exportOfOrganization: operation('auditLogs.exportOfOrganization'),
		getExport: operation('auditLogs.getExport'),
		listOrganizationColumns: operation('auditLogs.listOrganizationColumns'),
		listPipeColumns: operation('auditLogs.listPipeColumns'),
	},
	automations: {
		list: operation('automations.list'),
		get: operation('automations.get'),
		listActions: operation('automations.listActions'),
		listEvents: operation('automations.listEvents'),
		create: operation('automations.create'),
		update: operation('automations.update'),
		delete: operation('automations.delete'),
		simulate: operation('automations.simulate'),
		getSimulation: operation('automations.getSimulation'),
		listRuns: operation('automations.listRuns'),
		listRunsOfPipe: operation('automations.listRunsOfPipe'),
		exportJobs: operation('automations.exportJobs'),
		getJobsExport: operation('automations.getJobsExport'),
		getUsage: operation('automations.getUsage'),
	},
	aiAgents: {
		list: operation('aiAgents.list'),
		get: operation('aiAgents.get'),
		create: operation('aiAgents.create'),
		update: operation('aiAgents.update'),
		setActive: operation('aiAgents.setActive'),
		duplicate: operation('aiAgents.duplicate'),
		delete: operation('aiAgents.delete'),
		listRuns: operation('aiAgents.listRuns'),
		getRun: operation('aiAgents.getRun'),
		getUsage: operation('aiAgents.getUsage'),
		getCreditUsage: operation('aiAgents.getCreditUsage'),
	},
	knowledge: {
		list: operation('knowledge.list'),
		getText: operation('knowledge.getText'),
		createText: operation('knowledge.createText'),
		updateText: operation('knowledge.updateText'),
		deleteText: operation('knowledge.deleteText'),
		getDocument: operation('knowledge.getDocument'),
		createDocument: operation('knowledge.createDocument'),
		updateDocument: operation('knowledge.updateDocument'),
		deleteDocument: operation('knowledge.deleteDocument'),
		getLookup: operation('knowledge.getLookup'),
		createLookup: operation('knowledge.createLookup'),
		updateLookup: operation('knowledge.updateLookup'),
		deleteLookup: operation('knowledge.deleteLookup'),
	},
	tags: {
		list: operation('tags.list'),
		listCategories: operation('tags.listCategories'),
		listOnResource: operation('tags.listOnResource'),
		get: operation('tags.get'),
		create: operation('tags.create'),
		createMany: operation('tags.createMany'),
		update: operation('tags.update'),
		delete: operation('tags.delete'),
		addToResource: operation('tags.addToResource'),
		removeFromResource: operation('tags.removeFromResource'),
		createCategory: operation('tags.createCategory'),
		updateCategory: operation('tags.updateCategory'),
		setCategoryVisibility: operation('tags.setCategoryVisibility'),
		setVisibility: operation('tags.setVisibility'),
		deleteCategory: operation('tags.deleteCategory'),
	},
	webhooks: {
		list: operation('webhooks.list'),
		listOfDatabase: operation('webhooks.listOfDatabase'),
		listOfOrganization: operation('webhooks.listOfOrganization'),
		create: operation('webhooks.create'),
		update: operation('webhooks.update'),
		delete: operation('webhooks.delete'),
		createForOrganization: operation('webhooks.createForOrganization'),
		updateOfOrganization: operation('webhooks.updateOfOrganization'),
		deleteOfOrganization: operation('webhooks.deleteOfOrganization'),
	},
	notifications: { list: operation('notifications.list') },
	channels: { list: operation('channels.list') },
	snapshots: {
		list: operation('snapshots.list'),
		get: operation('snapshots.get'),
		create: operation('snapshots.create'),
		rename: operation('snapshots.rename'),
		restore: operation('snapshots.restore'),
	},
};
