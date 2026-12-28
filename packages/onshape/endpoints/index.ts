import type { CorsairEndpoint } from 'corsair/core';
import { z } from 'zod';
import { sendAuthorized } from '../client';
import type { OnshapeContext } from '../index';
import {
	attachImage,
	downloadAttachment,
	downloadDocumentThumbnail,
	downloadFile,
	downloadPartGltf,
	downloadPartParasolid,
	downloadPartStl,
	downloadStudioGltf,
	downloadStudioParasolid,
	downloadStudioStl,
	downloadThumbnail,
	downloadTranslation,
	fileMeta,
	fileSchemas,
	importFile,
	replaceFile,
	replaceMaterials,
	uploadFile,
} from './files';
import type { Route } from './routes';
import { routes } from './routes';
import {
	onshapeEndpointInputSchemas as inputs,
	onshapeEndpointOutputSchemas as outputs,
} from './types';

type Id = keyof typeof routes;
type Input<K extends Id> = z.input<(typeof inputs)[K]>;
type Output<K extends Id> = z.output<(typeof outputs)[K]>;

// Only names from the schema are shown. A key that someone chose, such as a phone
// number in a list of custom fields, becomes *.
const place = (schema: z.ZodType, issue?: { path: PropertyKey[] }) => {
	const names = JSON.stringify(
		z.toJSONSchema(schema, { io: 'input', unrepresentable: 'any' }),
	);
	return (
		issue?.path
			.map((part) =>
				typeof part === 'number' || names.includes(JSON.stringify(part) + ':')
					? String(part)
					: '*',
			)
			.join('.') || 'request'
	);
};

// What is wrong, in our own words. Values and the messages about them stay out.
const reason = (issue?: z.core.$ZodIssue) => {
	if (issue?.code === 'custom' && issue.message !== 'Invalid input')
		return ' ' + issue.message + '.';
	if (issue?.code !== 'unrecognized_keys') return '';
	const names = issue.keys.filter((name) =>
		/^[A-Za-z][A-Za-z_]{1,40}$/.test(name),
	);
	return names.length
		? ' It does not take ' + names.slice(0, 5).join(', ') + '.'
		: '';
};

function operation<K extends Id>(
	id: K,
): CorsairEndpoint<OnshapeContext, Input<K>, Output<K>> {
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args);
		if (!input.success)
			throw new Error(
				'Invalid Onshape ' +
					id +
					' input at ' +
					place(inputs[id], input.error.issues[0]) +
					'.' +
					reason(input.error.issues[0]),
			);
		const raw = await sendAuthorized(
			ctx,
			id,
			// Every input schema is an object. The client reads the fields its route names.
			input.data as Record<string, unknown>,
		);
		const route: Route = routes[id];
		const output = outputs[id].safeParse(raw);
		// Fields can be missing from a record, but a read that returns none has failed.
		const empty =
			routes[id].riskLevel === 'read' &&
			!route.mayBeEmpty &&
			raw !== null &&
			typeof raw === 'object' &&
			!Array.isArray(raw) &&
			!Object.keys(raw).length;
		if (!output.success || empty)
			throw new Error(
				(routes[id].riskLevel === 'read'
					? 'Invalid or empty Onshape ' + id + ' response at '
					: // The change is made by now. Only the reply is not what the reference shows.
						'Onshape accepted ' + id + ', but its reply was unexpected at ') +
					place(outputs[id], output.error?.issues[0]) +
					'.' +
					(routes[id].riskLevel === 'read'
						? ''
						: ' Check the outcome before retrying.'),
			);
		// The schema chosen by this ID checked the value. Indexing by it widened the type.
		return output.data as Output<K>;
	};
}

// Object.keys and Object.fromEntries widen every key to string. Both maps are built
// from the routes themselves, so no operation can be missing or extra.
const ids = Object.keys(routes) as Id[];
const routeMeta = Object.fromEntries(
	ids.map((id) => {
		const { description, riskLevel } = routes[id];
		return [id, { description, riskLevel }];
	}),
) as { [K in Id]: Pick<(typeof routes)[K], 'description' | 'riskLevel'> };
const routeSchemas = Object.fromEntries(
	ids.map((id) => [id, { input: inputs[id], output: outputs[id] }]),
) as { [K in Id]: { input: (typeof inputs)[K]; output: (typeof outputs)[K] } };

export const endpointMeta = { ...routeMeta, ...fileMeta };
// Written out, this type is too long for a declaration file.
export const endpointSchemas: typeof routeSchemas & typeof fileSchemas = {
	...routeSchemas,
	...fileSchemas,
};

const account = {
	get: operation('account.get'),
	getSettings: operation('account.getSettings'),
};
const companies = {
	list: operation('companies.list'),
	get: operation('companies.get'),
	listUsers: operation('companies.listUsers'),
	findDocuments: operation('companies.findDocuments'),
};
const teams = {
	list: operation('teams.list'),
	get: operation('teams.get'),
	listMembers: operation('teams.listMembers'),
};
const aliases = {
	list: operation('aliases.list'),
	get: operation('aliases.get'),
	listMembers: operation('aliases.listMembers'),
};
const documents = {
	list: operation('documents.list'),
	search: operation('documents.search'),
	get: operation('documents.get'),
	getAccess: operation('documents.getAccess'),
	getPermissions: operation('documents.getPermissions'),
	create: operation('documents.create'),
	createInFolder: operation('documents.createInFolder'),
	createPublic: operation('documents.createPublic'),
	update: operation('documents.update'),
	updateNotes: operation('documents.updateNotes'),
	delete: operation('documents.delete'),
	deleteForever: operation('documents.deleteForever'),
	share: operation('documents.share'),
	unshare: operation('documents.unshare'),
	setPublic: operation('documents.setPublic'),
	setLinkAccess: operation('documents.setLinkAccess'),
	copy: operation('documents.copy'),
	copyToFolder: operation('documents.copyToFolder'),
	copyPublic: operation('documents.copyPublic'),
};
const versions = {
	list: operation('versions.list'),
	get: operation('versions.get'),
	create: operation('versions.create'),
};
const workspaces = {
	list: operation('workspaces.list'),
	create: operation('workspaces.create'),
	delete: operation('workspaces.delete'),
	getHistory: operation('workspaces.getHistory'),
	getMicroversion: operation('workspaces.getMicroversion'),
	previewMerge: operation('workspaces.previewMerge'),
	merge: operation('workspaces.merge'),
	restore: operation('workspaces.restore'),
};
const elements = {
	list: operation('elements.list'),
	getContents: operation('elements.getContents'),
	getUnits: operation('elements.getUnits'),
	listInsertables: operation('elements.listInsertables'),
	listLatestInsertables: operation('elements.listLatestInsertables'),
	copy: operation('elements.copy'),
	move: operation('elements.move'),
	delete: operation('elements.delete'),
	updateReferences: operation('elements.updateReferences'),
	updateToLatest: operation('elements.updateToLatest'),
	getConfiguration: operation('elements.getConfiguration'),
	replaceConfiguration: operation('elements.replaceConfiguration'),
	encodeConfiguration: operation('elements.encodeConfiguration'),
	decodeConfiguration: operation('elements.decodeConfiguration'),
	listFormats: operation('elements.listFormats'),
	copyFromDocument: operation('elements.copyFromDocument'),
	updateReferencesToDocument: operation('elements.updateReferencesToDocument'),
};
const folders = {
	getAccess: operation('folders.getAccess'),
	share: operation('folders.share'),
	unshare: operation('folders.unshare'),
};
const assemblies = {
	create: operation('assemblies.create'),
	get: operation('assemblies.get'),
	getBom: operation('assemblies.getBom'),
	createBomTab: operation('assemblies.createBomTab'),
	getBoundingBoxes: operation('assemblies.getBoundingBoxes'),
	listDisplayStates: operation('assemblies.listDisplayStates'),
	listExplodedViews: operation('assemblies.listExplodedViews'),
	listNamedPositions: operation('assemblies.listNamedPositions'),
	getMassProperties: operation('assemblies.getMassProperties'),
	listFeatures: operation('assemblies.listFeatures'),
	listFeatureSpecs: operation('assemblies.listFeatureSpecs'),
	getShadedViews: operation('assemblies.getShadedViews'),
	listNamedViews: operation('assemblies.listNamedViews'),
	addFeature: operation('assemblies.addFeature'),
	updateFeature: operation('assemblies.updateFeature'),
	deleteFeature: operation('assemblies.deleteFeature'),
	insertInstance: operation('assemblies.insertInstance'),
	insertInstances: operation('assemblies.insertInstances'),
	deleteInstance: operation('assemblies.deleteInstance'),
	moveInstances: operation('assemblies.moveInstances'),
	modify: operation('assemblies.modify'),
	setDesignators: operation('assemblies.setDesignators'),
	getMateValues: operation('assemblies.getMateValues'),
	setMateValues: operation('assemblies.setMateValues'),
	exportGltf: operation('assemblies.exportGltf'),
	exportObj: operation('assemblies.exportObj'),
	exportStep: operation('assemblies.exportStep'),
	export: operation('assemblies.export'),
	insertInstanceFromDocument: operation(
		'assemblies.insertInstanceFromDocument',
	),
	insertInstancesFromDocument: operation(
		'assemblies.insertInstancesFromDocument',
	),
};
const partStudios = {
	create: operation('partStudios.create'),
	listFeatures: operation('partStudios.listFeatures'),
	listFeatureSpecs: operation('partStudios.listFeatureSpecs'),
	addFeature: operation('partStudios.addFeature'),
	updateFeature: operation('partStudios.updateFeature'),
	updateFeatures: operation('partStudios.updateFeatures'),
	deleteFeature: operation('partStudios.deleteFeature'),
	setRollback: operation('partStudios.setRollback'),
	evaluateFeatureScript: operation('partStudios.evaluateFeatureScript'),
	getFeatureScript: operation('partStudios.getFeatureScript'),
	getTable: operation('partStudios.getTable'),
	compare: operation('partStudios.compare'),
	translateIds: operation('partStudios.translateIds'),
	getBodyDetails: operation('partStudios.getBodyDetails'),
	getBoundingBoxes: operation('partStudios.getBoundingBoxes'),
	getMassProperties: operation('partStudios.getMassProperties'),
	listTessellatedEdges: operation('partStudios.listTessellatedEdges'),
	listTessellatedFaces: operation('partStudios.listTessellatedFaces'),
	getShadedViews: operation('partStudios.getShadedViews'),
	listNamedViews: operation('partStudios.listNamedViews'),
	exportGltf: operation('partStudios.exportGltf'),
	exportObj: operation('partStudios.exportObj'),
	exportStep: operation('partStudios.exportStep'),
	export: operation('partStudios.export'),
	addFeatureFromDocument: operation('partStudios.addFeatureFromDocument'),
	updateFeatureFromDocument: operation('partStudios.updateFeatureFromDocument'),
	downloadStl: downloadStudioStl,
	downloadGltf: downloadStudioGltf,
	downloadParasolid: downloadStudioParasolid,
};
const parts = {
	getBodyDetails: operation('parts.getBodyDetails'),
	getBoundingBoxes: operation('parts.getBoundingBoxes'),
	getMassProperties: operation('parts.getMassProperties'),
	listTessellatedEdges: operation('parts.listTessellatedEdges'),
	listTessellatedFaces: operation('parts.listTessellatedFaces'),
	getShadedViews: operation('parts.getShadedViews'),
	list: operation('parts.list'),
	listInElement: operation('parts.listInElement'),
	getBendTable: operation('parts.getBendTable'),
	whereUsed: operation('parts.whereUsed'),
	downloadStl: downloadPartStl,
	downloadGltf: downloadPartGltf,
	downloadParasolid: downloadPartParasolid,
};
const sketches = {
	list: operation('sketches.list'),
	getBoundingBoxes: operation('sketches.getBoundingBoxes'),
	listTessellatedEntities: operation('sketches.listTessellatedEntities'),
};
const drawings = {
	create: operation('drawings.create'),
	modify: operation('drawings.modify'),
	getModification: operation('drawings.getModification'),
	listViews: operation('drawings.listViews'),
	getViewGeometry: operation('drawings.getViewGeometry'),
	listFormats: operation('drawings.listFormats'),
	export: operation('drawings.export'),
	createFromDocument: operation('drawings.createFromDocument'),
};
const featureStudios = {
	create: operation('featureStudios.create'),
	get: operation('featureStudios.get'),
	listFeatureSpecs: operation('featureStudios.listFeatureSpecs'),
	replace: operation('featureStudios.replace'),
};
const files = {
	setUnits: operation('files.setUnits'),
	export: operation('files.export'),
	download: downloadFile,
	upload: uploadFile,
	replace: replaceFile,
};
const translations = {
	list: operation('translations.list'),
	get: operation('translations.get'),
	listFormats: operation('translations.listFormats'),
	delete: operation('translations.delete'),
	download: downloadTranslation,
	import: importFile,
};
const exportRules = { getOptions: operation('exportRules.getOptions') };
const variables = {
	createStudio: operation('variables.createStudio'),
	list: operation('variables.list'),
	replaceAll: operation('variables.replaceAll'),
	listReferences: operation('variables.listReferences'),
	replaceReferences: operation('variables.replaceReferences'),
	getScope: operation('variables.getScope'),
	setScope: operation('variables.setScope'),
};
const materials = {
	list: operation('materials.list'),
	replaceLibrary: replaceMaterials,
};
const metadata = {
	getDocument: operation('metadata.getDocument'),
	listElements: operation('metadata.listElements'),
	getElement: operation('metadata.getElement'),
	listParts: operation('metadata.listParts'),
	getPart: operation('metadata.getPart'),
	updateDocument: operation('metadata.updateDocument'),
	updateElement: operation('metadata.updateElement'),
	updatePart: operation('metadata.updatePart'),
	listProperties: operation('metadata.listProperties'),
};
const standardContent = {
	list: operation('standardContent.list'),
	listParameters: operation('standardContent.listParameters'),
	getMetadata: operation('standardContent.getMetadata'),
	updateMetadata: operation('standardContent.updateMetadata'),
	setPartNumbers: operation('standardContent.setPartNumbers'),
};
const partNumbers = { next: operation('partNumbers.next') };
const tableTemplates = {
	listForCompany: operation('tableTemplates.listForCompany'),
	listForDocument: operation('tableTemplates.listForDocument'),
	get: operation('tableTemplates.get'),
	create: operation('tableTemplates.create'),
	delete: operation('tableTemplates.delete'),
};
const thumbnails = {
	getForDocument: operation('thumbnails.getForDocument'),
	getForVersion: operation('thumbnails.getForVersion'),
	getForWorkspace: operation('thumbnails.getForWorkspace'),
	getForElement: operation('thumbnails.getForElement'),
	download: downloadThumbnail,
	downloadForDocument: downloadDocumentThumbnail,
};
const comments = {
	list: operation('comments.list'),
	get: operation('comments.get'),
	create: operation('comments.create'),
	update: operation('comments.update'),
	resolve: operation('comments.resolve'),
	reopen: operation('comments.reopen'),
	delete: operation('comments.delete'),
	deleteAttachments: operation('comments.deleteAttachments'),
	downloadAttachment: downloadAttachment,
	attachImage: attachImage,
};
const releases = {
	get: operation('releases.get'),
	create: operation('releases.create'),
	createObsoletion: operation('releases.createObsoletion'),
	update: operation('releases.update'),
	addItems: operation('releases.addItems'),
	removeItems: operation('releases.removeItems'),
	transition: operation('releases.transition'),
};
const revisions = {
	list: operation('revisions.list'),
	getByPartNumber: operation('revisions.getByPartNumber'),
	getLatest: operation('revisions.getLatest'),
	listForPartNumber: operation('revisions.listForPartNumber'),
	listForElement: operation('revisions.listForElement'),
	listForPart: operation('revisions.listForPart'),
	listForDocument: operation('revisions.listForDocument'),
	listForVersion: operation('revisions.listForVersion'),
};
const items = {
	list: operation('items.list'),
	get: operation('items.get'),
	create: operation('items.create'),
	update: operation('items.update'),
	setState: operation('items.setState'),
	delete: operation('items.delete'),
};
const publications = {
	create: operation('publications.create'),
	update: operation('publications.update'),
	listItems: operation('publications.listItems'),
	addItems: operation('publications.addItems'),
	removeItem: operation('publications.removeItem'),
	delete: operation('publications.delete'),
};
const tasks = {
	list: operation('tasks.list'),
	get: operation('tasks.get'),
	create: operation('tasks.create'),
	update: operation('tasks.update'),
	transition: operation('tasks.transition'),
};
const workflows = {
	getActive: operation('workflows.getActive'),
	listApprovers: operation('workflows.listApprovers'),
	listObjects: operation('workflows.listObjects'),
	getObject: operation('workflows.getObject'),
	getAuditLog: operation('workflows.getAuditLog'),
};
const webhookSubscriptions = {
	list: operation('webhookSubscriptions.list'),
	get: operation('webhookSubscriptions.get'),
	create: operation('webhookSubscriptions.create'),
	update: operation('webhookSubscriptions.update'),
	ping: operation('webhookSubscriptions.ping'),
	delete: operation('webhookSubscriptions.delete'),
};

export const endpoints = {
	account,
	companies,
	teams,
	aliases,
	documents,
	versions,
	workspaces,
	elements,
	folders,
	assemblies,
	partStudios,
	parts,
	sketches,
	drawings,
	featureStudios,
	files,
	translations,
	exportRules,
	variables,
	materials,
	metadata,
	standardContent,
	partNumbers,
	tableTemplates,
	thumbnails,
	comments,
	releases,
	revisions,
	items,
	publications,
	tasks,
	workflows,
	webhookSubscriptions,
};
