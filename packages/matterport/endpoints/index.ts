import type { CorsairEndpoint } from 'corsair/core';
import { z } from 'zod';
import { graphError, responseBytes, scrubOutput, send } from '../client';
import type { MatterportContext } from '../index';

const acknowledgement = z.object({
	ok: z.literal(true),
	status: z.number(),
	responseVerified: z.literal(false).optional(),
	response: z.unknown().optional(),
});
type Request = Parameters<typeof send>[1];
type Risk = 'read' | 'write' | 'destructive';
type EndpointResult<Level extends Risk, Output extends z.ZodType> =
	| z.output<Output>
	| (Level extends 'read' ? never : z.output<typeof acknowledgement>);

function actionableIssues(
	issues: readonly z.core.$ZodIssue[],
): z.core.$ZodIssue[] {
	return issues.flatMap((issue) => {
		if (issue.code !== 'invalid_union') return [issue];
		const nested = issue.errors
			.flat()
			.filter(
				(entry) => entry.code === 'unrecognized_keys' || entry.path.length > 0,
			);
		return nested.length
			? actionableIssues(nested).map((entry) => ({
					...entry,
					path: [...issue.path, ...entry.path],
				}))
			: [issue];
	});
}

function issueSummary(error: z.ZodError) {
	return actionableIssues(error.issues)
		.slice(0, 5)
		.map((issue) => {
			// Unknown input keys and keys in caller-defined JSON are arbitrary text.
			const path = issue.path.filter(
				(part) =>
					typeof part === 'number' ||
					/^[A-Za-z_\[\]-]{1,64}$/.test(String(part)),
			);
			return `${path.join('.') || 'input'}: ${issue.code === 'unrecognized_keys' ? 'contains unknown fields' : issue.message}`;
		})
		.join(', ');
}

async function decode(response: Response): Promise<unknown> {
	const bytes = await responseBytes(response);
	const text = Buffer.from(bytes).toString('utf8');
	return text.trim() ? JSON.parse(text) : undefined;
}

const envelope = z.object({
	data: z.record(z.string(), z.unknown()).nullish(),
	errors: z.array(z.unknown()).optional(),
});

function operation<
	Level extends Risk,
	Input extends z.ZodType,
	Output extends z.ZodType,
>(
	id: string,
	riskLevel: Level,
	description: string,
	input: Input,
	documented: Output,
	wire: (input: z.output<Input>) => {
		query: string;
		variables: Record<string, unknown>;
		path: readonly string[];
	},
) {
	const readOnly = riskLevel === 'read';
	const output = readOnly ? documented : z.union([documented, acknowledgement]);
	const endpoint: CorsairEndpoint<
		MatterportContext,
		z.input<Input>,
		EndpointResult<Level, Output>
	> = async (ctx, raw) => {
		const valid = input.safeParse(raw ?? {});
		if (!valid.success)
			throw new Error(
				`Invalid Matterport input for ${id}. ${issueSummary(valid.error)}`,
			);
		const request = wire(valid.data);
		const [key = '', secret = ''] = ctx.key.split('\n');
		const credentials = { key, secret };
		const response = await send(credentials, {
			readOnly,
			body: { query: request.query, variables: request.variables },
		});
		const basic = Buffer.from(`${key}:${secret}`).toString('base64');
		const secrets = [key, secret, basic];
		let decoded: unknown;
		try {
			decoded = await decode(response);
		} catch {
			if (readOnly)
				throw new Error(`Could not decode the Matterport ${id} response body`);
		}
		const document = envelope.safeParse(decoded);
		if (readOnly && decoded === undefined)
			throw new Error(`Matterport ${id} returned an empty response body`);
		let selected: unknown = document.success ? document.data.data : undefined;
		for (const part of request.path) {
			selected =
				selected &&
				typeof selected === 'object' &&
				Object.hasOwn(selected, part)
					? (selected as Record<string, unknown>)[part]
					: undefined;
		}
		const errors = document.success ? document.data.errors : undefined;
		if (
			errors?.length &&
			(readOnly || selected === undefined || selected === null)
		)
			throw graphError(errors, credentials, request.variables);
		const sanitized = scrubOutput(selected, secrets);
		const parsed = documented.safeParse(sanitized);
		if (parsed.success && !errors?.length) return parsed.data;
		if (!readOnly)
			return {
				ok: true,
				status: response.status,
				responseVerified: false,
				...(sanitized === undefined || id.startsWith('callbacks.')
					? {}
					: { response: scrubOutput(sanitized, secrets, true) }),
			} as EndpointResult<Level, Output>;
		throw new Error(
			`Matterport ${id} response did not match its documented shape`,
		);
	};
	return { endpoint, input, output, riskLevel, description };
}

const id = z.string().min(1).max(256);
const text = z.string().min(1);
const pageSize = z.int().min(1).max(1000);
const identifierField = z.enum(['id', 'internalId', 'mlsId']);
const sort = z.strictObject({
	field: z.enum([
		'created',
		'internalId',
		'last30ImpressionsEventCount',
		'last30ModelsLoadedEventCount',
		'last30ModelsLoadedUserCount',
		'last7ImpressionsEventCount',
		'last7ModelsLoadedEventCount',
		'last7ModelsLoadedUserCount',
		'lifetimeImpressionsEventCount',
		'lifetimeModelsLoadedEventCount',
		'lifetimeModelsLoadedUserCount',
		'mlsId',
		'modified',
		'name',
		'postalCode',
		'score',
	]),
	order: z.enum(['asc', 'desc']).optional(),
});
const point = z.strictObject({ x: z.number(), y: z.number(), z: z.number() });
const httpsUrl = z.url({ protocol: /^https$/ });
const floor = z.object({
	id,
	label: z.string().nullish(),
	sequence: z.int().nullish(),
});
const room = z.object({
	id,
	label: z.string().nullish(),
	tags: z.array(z.string().nullable()).nullish(),
	floor: z.object({ id }).nullish(),
});
const model = z.object({
	id,
	name: z.string().nullish(),
	state: z.string().nullish(),
	accessVisibility: z.string().nullish(),
	internalId: z.string().nullish(),
	created: z.string().nullish(),
	modified: z.string().nullish(),
	demo: z.boolean().optional(),
});
const modelPatch = z.strictObject({
	name: text.optional(),
	description: z.string().optional(),
	internalId: z.string().optional(),
});
const publication = z.object({
	published: z.boolean(),
	url: z.string(),
	summary: z.string().nullish(),
	externalUrl: z.string().nullish(),
});
const processing = z.object({
	processingState: z
		.enum(['complete', 'failed', 'inprogress', 'staging'])
		.nullish(),
	processingCompletedAt: z.string().nullish(),
});
const folder = z.object({
	id,
	name: text,
	depth: z.int().nonnegative(),
	created: z.string().nullish(),
	modified: z.string().nullish(),
});
const callback = z.object({
	id,
	version: z.int().nullish(),
	eventTypes: z.array(z.string().nullable()).nullish(),
	callback: z
		.object({
			scheme: z.string().nullish(),
			host: z.string().nullish(),
			port: z.int().nullish(),
			path: z.string().nullish(),
		})
		.nullish(),
});
const paging = z.object({
	nextOffset: z.string().nullish(),
	totalResults: z.int().nonnegative().nullish(),
});
const modelResults = paging.extend({
	totalResults: z.int().nonnegative(),
	results: z.array(model).nullish(),
});
const folderResults = paging.extend({ results: z.array(folder).nullish() });
const folderModelResults = paging.extend({ results: z.array(model).nullish() });
const callbackResults = paging.extend({ results: z.array(callback).nullish() });
const tagPatch = z.strictObject({
	floorId: id.optional(),
	enabled: z.boolean().optional(),
	label: z.string().max(60).optional(),
	description: z.string().max(2000).optional(),
	color: z
		.string()
		.regex(/^#?[a-f0-9]{6}$/i)
		.optional(),
	icon: z.string().optional(),
	keywords: z.array(text).optional(),
	anchorPosition: point.optional(),
	stemEnabled: z.boolean().optional(),
	stemLength: z.number().nonnegative().optional(),
	stemNormal: point.optional(),
});
const tagDetails = tagPatch.extend({ floorId: id, enabled: z.boolean() });
const tag = z.object({
	id,
	label: z.string().nullish(),
	description: z.string().nullish(),
	color: z.string().nullish(),
	enabled: z.boolean().nullish(),
	icon: z.string().nullish(),
	keywords: z.array(z.string()).nullish(),
	stemEnabled: z.boolean().nullish(),
	stemLength: z.number().nullish(),
	anchorPosition: point.nullish(),
	floor: z.object({ id }).nullish(),
});
const eventType = z.enum([
	'activation_state_changed',
	'bundle_updated',
	'created',
	'deleted',
	'details_changed',
	'processed',
	'restored',
	'transferred_in',
	'transferred_out',
	'visibility_changed',
]);
const callbackDestination = z.strictObject({
	host: z.string().regex(/^[A-Za-z0-9.-]+$/),
	path: text.optional(),
	port: z.int().min(1).max(65535).optional(),
	credKey: z.string().regex(/^[^:\r\n]+$/),
	credSecret: text,
});
const callbackInput = z.strictObject({
	eventTypes: z.array(eventType).min(1),
	customKey: z.string().max(64).optional(),
	callback: callbackDestination,
});
const callbackPatch = callbackInput.partial().extend({
	callback: callbackDestination.partial().optional(),
});

const operations = {
	'models.list': operation(
		'models.list',
		'read',
		'Search the account for models. Use nextOffset as offset to continue scanning the search results.',
		z.strictObject({
			query: text.optional(),
			include: z.array(z.enum(['demo', 'inactive'])).optional(),
			sortBy: z.array(sort).optional(),
			pageSize: pageSize.optional(),
			offset: text.optional(),
		}),
		modelResults,
		(input) => ({
			query:
				'query ListModels($query: String, $include: [SearchInclusion!], $sortBy: [ModelSort!], $pageSize: Int, $offset: String) { models(query: $query, include: $include, sortBy: $sortBy, pageSize: $pageSize, offset: $offset) { nextOffset totalResults results { id name state accessVisibility internalId created modified demo } } }',
			variables: input,
			path: ['models'],
		}),
	),
	'models.get': operation(
		'models.get',
		'read',
		'Retrieve model metadata by its ID, internal ID or MLS ID.',
		z.strictObject({ id, field: identifierField.optional() }),
		model,
		(input) => ({
			query:
				'query GetModel($id: ID!, $field: ModelIdField) { model(id: $id, field: $field) { id name state accessVisibility internalId created modified } }',
			variables: input,
			path: ['model'],
		}),
	),
	'models.getPublication': operation(
		'models.getPublication',
		'read',
		'Read the viewer URL and public summary from the model publication.',
		z.strictObject({ id, field: identifierField.optional() }),
		publication.nullable(),
		(input) => ({
			query:
				'query GetPublication($id: ID!, $field: ModelIdField) { model(id: $id, field: $field) { publication { published url summary externalUrl } } }',
			variables: input,
			path: ['model', 'publication'],
		}),
	),
	'models.getProcessing': operation(
		'models.getProcessing',
		'read',
		'Read the current processing state and completion time for a model.',
		z.strictObject({ id, field: identifierField.optional() }),
		processing.nullable(),
		(input) => ({
			query:
				'query GetProcessing($id: ID!, $field: ModelIdField) { model(id: $id, field: $field) { processing { processingState processingCompletedAt } } }',
			variables: input,
			path: ['model', 'processing'],
		}),
	),
	'models.listFloors': operation(
		'models.listFloors',
		'read',
		'Read model floors, optionally restricted to the supplied floor IDs.',
		z.strictObject({
			id,
			field: identifierField.optional(),
			ids: z.array(id).optional(),
		}),
		z.array(floor),
		(input) => ({
			query:
				'query ListFloors($id: ID!, $field: ModelIdField, $ids: [ID!]) { model(id: $id, field: $field) { floors(ids: $ids) { id label sequence } } }',
			variables: input,
			path: ['model', 'floors'],
		}),
	),
	'models.listRooms': operation(
		'models.listRooms',
		'read',
		'Read rooms for a model, optionally filtering by IDs or tags.',
		z.strictObject({
			id,
			field: identifierField.optional(),
			ids: z.array(id).optional(),
			tags: z.array(text).optional(),
		}),
		z.array(room),
		(input) => ({
			query:
				'query ListRooms($id: ID!, $field: ModelIdField, $ids: [ID], $tags: [String]) { model(id: $id, field: $field) { rooms(ids: $ids, tags: $tags) { id label tags floor { id } } } }',
			variables: input,
			path: ['model', 'rooms'],
		}),
	),
	'models.update': operation(
		'models.update',
		'destructive',
		'Change the name, internal notes, or internal ID of the specified model.',
		z.strictObject({
			id,
			field: identifierField.optional(),
			patch: modelPatch,
		}),
		model,
		(input) => ({
			query:
				'mutation UpdateModel($id: ID!, $field: ModelIdField, $patch: ModelPatch!) { patchModel(id: $id, field: $field, patch: $patch) { id name state accessVisibility internalId created modified } }',
			variables: input,
			path: ['patchModel'],
		}),
	),
	'tags.list': operation(
		'tags.list',
		'read',
		'List the model tags, with an option to include disabled tags.',
		z.strictObject({
			id,
			field: identifierField.optional(),
			includeDisabled: z.boolean().optional(),
		}),
		z.array(tag),
		(input) => ({
			query:
				'query ListTags($id: ID!, $field: ModelIdField, $includeDisabled: Boolean) { model(id: $id, field: $field) { mattertags(includeDisabled: $includeDisabled) { id label description enabled color icon keywords stemEnabled stemLength anchorPosition { x y z } floor { id } } } }',
			variables: input,
			path: ['model', 'mattertags'],
		}),
	),
	'tags.create': operation(
		'tags.create',
		'destructive',
		'Add a Mattertag on a given floor. Use setMedia for embedded media.',
		z.strictObject({
			modelId: id,
			mattertag: tagDetails,
			field: identifierField.optional(),
		}),
		tag,
		(input) => ({
			query:
				'mutation AddTag($modelId: ID!, $field: ModelIdField, $mattertag: MattertagDetails!) { addMattertag(modelId: $modelId, field: $field, mattertag: $mattertag) { id label description enabled color icon keywords stemEnabled stemLength anchorPosition { x y z } floor { id } } }',
			variables: input,
			path: ['addMattertag'],
		}),
	),
	'tags.update': operation(
		'tags.update',
		'destructive',
		'Change selected text, position, and visibility fields for a Mattertag.',
		z.strictObject({
			modelId: id,
			mattertagId: id,
			field: identifierField.optional(),
			patch: tagPatch,
		}),
		tag,
		(input) => ({
			query:
				'mutation UpdateTag($modelId: ID!, $mattertagId: ID!, $field: ModelIdField, $patch: MattertagPatch!) { patchMattertag(modelId: $modelId, mattertagId: $mattertagId, field: $field, patch: $patch) { id label description enabled color icon keywords stemEnabled stemLength anchorPosition { x y z } floor { id } } }',
			variables: input,
			path: ['patchMattertag'],
		}),
	),
	'tags.delete': operation(
		'tags.delete',
		'destructive',
		'Remove the Mattertag from its model.',
		z.strictObject({
			modelId: id,
			mattertagId: id,
			field: identifierField.optional(),
		}),
		z.boolean(),
		(input) => ({
			query:
				'mutation DeleteTag($modelId: ID!, $mattertagId: ID!, $field: ModelIdField) { deleteMattertag(modelId: $modelId, mattertagId: $mattertagId, field: $field) }',
			variables: input,
			path: ['deleteMattertag'],
		}),
	),
	'tags.setMedia': operation(
		'tags.setMedia',
		'destructive',
		'Set the external media URL and optional photo, video, or rich media type for a Mattertag.',
		z.strictObject({
			modelId: id,
			mattertagId: id,
			field: identifierField.optional(),
			url: httpsUrl,
			type: z.enum(['photo', 'rich', 'video']).optional(),
		}),
		tag,
		(input) => ({
			query:
				'mutation SetTagMedia($modelId: ID!, $mattertagId: ID!, $field: ModelIdField, $url: String!, $type: MattertagMediaType) { updateMattertagMediaUrl(modelId: $modelId, mattertagId: $mattertagId, field: $field, url: $url, type: $type) { id label description enabled color icon keywords stemEnabled stemLength anchorPosition { x y z } floor { id } } }',
			variables: input,
			path: ['updateMattertagMediaUrl'],
		}),
	),
	'tags.removeMedia': operation(
		'tags.removeMedia',
		'destructive',
		'Remove embedded media from the Mattertag while preserving its other fields.',
		z.strictObject({
			modelId: id,
			mattertagId: id,
			field: identifierField.optional(),
		}),
		tag,
		(input) => ({
			query:
				'mutation RemoveTagMedia($modelId: ID!, $mattertagId: ID!, $field: ModelIdField) { removeMattertagMedia(modelId: $modelId, mattertagId: $mattertagId, field: $field) { id label description enabled color icon keywords stemEnabled stemLength anchorPosition { x y z } floor { id } } }',
			variables: input,
			path: ['removeMattertagMedia'],
		}),
	),
	'folders.getRoot': operation(
		'folders.getRoot',
		'read',
		'Retrieve the root folder for an Enterprise organization.',
		z.strictObject({}),
		folder,
		() => ({
			query:
				'query GetRootFolder { rootFolder { id name depth created modified } }',
			variables: {},
			path: ['rootFolder'],
		}),
	),
	'folders.get': operation(
		'folders.get',
		'read',
		'Retrieve metadata for an Enterprise folder using its ID.',
		z.strictObject({ id }),
		folder,
		(input) => ({
			query:
				'query GetFolder($id: ID!) { folder(id: $id) { id name depth created modified } }',
			variables: input,
			path: ['folder'],
		}),
	),
	'folders.listChildren': operation(
		'folders.listChildren',
		'read',
		'Page through subfolders of the selected folder. This requires Enterprise folder access.',
		z.strictObject({
			id,
			pageSize: pageSize.optional(),
			offset: text.optional(),
		}),
		folderResults,
		(input) => ({
			query:
				'query ListChildren($id: ID!, $pageSize: Int, $offset: String) { folder(id: $id) { subfolders(pageSize: $pageSize, offset: $offset) { nextOffset totalResults results { id name depth created modified } } } }',
			variables: input,
			path: ['folder', 'subfolders'],
		}),
	),
	'folders.listModels': operation(
		'folders.listModels',
		'read',
		'Page through models in the selected folder, optionally including subfolders. This requires Enterprise folder access. The maximum page size is 100.',
		z.strictObject({
			id,
			pageSize: pageSize.max(100).optional(),
			offset: text.optional(),
			recursive: z.boolean().optional(),
		}),
		folderModelResults,
		(input) => ({
			query:
				'query ListModels($id: ID!, $pageSize: Int, $offset: String, $recursive: Boolean) { folder(id: $id) { models(pageSize: $pageSize, offset: $offset, recursive: $recursive) { nextOffset totalResults results { id name state accessVisibility internalId created modified } } } }',
			variables: input,
			path: ['folder', 'models'],
		}),
	),
	'folders.create': operation(
		'folders.create',
		'destructive',
		'Create a folder under the specified parent in an Enterprise organization.',
		z.strictObject({
			folderDetails: z.strictObject({ name: text, parent: id }),
		}),
		folder,
		(input) => ({
			query:
				'mutation AddFolder($folderDetails: FolderDetails!) { addFolder(folderDetails: $folderDetails) { id name depth created modified } }',
			variables: input,
			path: ['addFolder'],
		}),
	),
	'folders.update': operation(
		'folders.update',
		'destructive',
		'Rename an Enterprise folder.',
		z.strictObject({ id, patchInput: z.strictObject({ name: text }) }),
		folder,
		(input) => ({
			query:
				'mutation RenameFolder($id: ID!, $patchInput: FolderPatch!) { patchFolder(id: $id, patchInput: $patchInput) { id name depth created modified } }',
			variables: input,
			path: ['patchFolder'],
		}),
	),
	'folders.moveItems': operation(
		'folders.moveItems',
		'destructive',
		'Move up to 25 models and folders combined into an Enterprise destination folder.',
		z
			.strictObject({
				destinationFolderId: id,
				modelIds: z.array(id).min(1).optional(),
				folderIds: z.array(id).min(1).optional(),
			})
			.refine(
				(value) => !!(value.modelIds || value.folderIds),
				'Choose at least one model or folder',
			)
			.refine(
				({ modelIds, folderIds }) =>
					(modelIds?.length ?? 0) + (folderIds?.length ?? 0) <= 25,
				'Choose at most 25 models and folders combined',
			),
		folder,
		(input) => ({
			query:
				'mutation MoveItems($destinationFolderId: ID!, $modelIds: [ID!], $folderIds: [ID!]) { moveToFolder(destinationFolderId: $destinationFolderId, modelIds: $modelIds, folderIds: $folderIds) { id name depth created modified } }',
			variables: input,
			path: ['moveToFolder'],
		}),
	),
	'folders.delete': operation(
		'folders.delete',
		'destructive',
		'Delete the selected Enterprise folder.',
		z.strictObject({ id }),
		z.boolean(),
		(input) => ({
			query: 'mutation DeleteFolder($id: ID!) { deleteFolder(id: $id) }',
			variables: input,
			path: ['deleteFolder'],
		}),
	),
	'callbacks.list': operation(
		'callbacks.list',
		'read',
		'List registered Enterprise model webhook callbacks without returning credentials.',
		z.strictObject({ pageSize: pageSize.optional(), offset: text.optional() }),
		callbackResults,
		(input) => ({
			query:
				'query ListCallbacks($pageSize: Int, $offset: String) { modelEventWebhookCallbacks(pageSize: $pageSize, offset: $offset) { nextOffset totalResults results { id eventTypes version callback { scheme host port path } } } }',
			variables: input,
			path: ['modelEventWebhookCallbacks'],
		}),
	),
	'callbacks.create': operation(
		'callbacks.create',
		'destructive',
		'Register an Enterprise v2 model-event callback using HTTPS and Basic credentials.',
		z.strictObject({ input: callbackInput }),
		callback,
		(input) => ({
			query:
				'mutation AddCallback($input: ModelEventCallbackInput) { addModelEventWebhookCallback(input: $input) { id eventTypes version callback { scheme host port path } } }',
			variables: {
				input: {
					...input.input,
					version: 2,
					callback: {
						...input.input.callback,
						scheme: 'https',
						credType: 'basic',
					},
				},
			},
			path: ['addModelEventWebhookCallback'],
		}),
	),
	'callbacks.update': operation(
		'callbacks.update',
		'destructive',
		'Replace the event selection or HTTPS Basic credentials for a registered Enterprise callback.',
		z.strictObject({ id, input: callbackPatch }),
		callback,
		(input) => ({
			query:
				'mutation PatchCallback($id: ID!, $input: ModelEventCallbackPatchInput!) { patchModelEventWebhookCallback(id: $id, input: $input) { id eventTypes version callback { scheme host port path } } }',
			variables: {
				id: input.id,
				input: {
					...input.input,
					version: 2,
					...(input.input.callback
						? {
								callback: {
									...input.input.callback,
									scheme: 'https',
									credType: 'basic',
								},
							}
						: {}),
				},
			},
			path: ['patchModelEventWebhookCallback'],
		}),
	),
	'callbacks.delete': operation(
		'callbacks.delete',
		'destructive',
		'Remove an Enterprise model-event callback by its ID.',
		z.strictObject({ id }),
		z.boolean(),
		(input) => ({
			query:
				'mutation RemoveCallback($id: ID!) { removeModelEventWebhookCallback(id: $id) }',
			variables: input,
			path: ['removeModelEventWebhookCallback'],
		}),
	),
	'callbacks.test': operation(
		'callbacks.test',
		'destructive',
		'Ask Matterport to send a test delivery to a registered Enterprise callback.',
		z.strictObject({ id }),
		z.boolean(),
		(input) => ({
			query:
				'mutation TestCallback($id: ID!) { pingModelEventWebhookCallback(id: $id) }',
			variables: input,
			path: ['pingModelEventWebhookCallback'],
		}),
	),
} as const;
export const matterportEndpoints = {
	models: {
		list: operations['models.list'].endpoint,
		get: operations['models.get'].endpoint,
		getPublication: operations['models.getPublication'].endpoint,
		getProcessing: operations['models.getProcessing'].endpoint,
		listFloors: operations['models.listFloors'].endpoint,
		listRooms: operations['models.listRooms'].endpoint,
		update: operations['models.update'].endpoint,
	},
	tags: {
		list: operations['tags.list'].endpoint,
		create: operations['tags.create'].endpoint,
		update: operations['tags.update'].endpoint,
		delete: operations['tags.delete'].endpoint,
		setMedia: operations['tags.setMedia'].endpoint,
		removeMedia: operations['tags.removeMedia'].endpoint,
	},
	folders: {
		getRoot: operations['folders.getRoot'].endpoint,
		get: operations['folders.get'].endpoint,
		listChildren: operations['folders.listChildren'].endpoint,
		listModels: operations['folders.listModels'].endpoint,
		create: operations['folders.create'].endpoint,
		update: operations['folders.update'].endpoint,
		moveItems: operations['folders.moveItems'].endpoint,
		delete: operations['folders.delete'].endpoint,
	},
	callbacks: {
		list: operations['callbacks.list'].endpoint,
		create: operations['callbacks.create'].endpoint,
		update: operations['callbacks.update'].endpoint,
		delete: operations['callbacks.delete'].endpoint,
		test: operations['callbacks.test'].endpoint,
	},
};
type OperationId = keyof typeof operations;
function selectOperations<T>(
	select: (entry: (typeof operations)[OperationId]) => T,
): Record<OperationId, T> {
	return Object.fromEntries(
		Object.entries(operations).map(([name, op]) => [name, select(op)]),
	) as Record<OperationId, T>;
}
export const matterportEndpointSchemas = selectOperations(
	({ input, output }) => ({ input, output }),
);
export const matterportEndpointMeta = selectOperations(
	({ riskLevel, description }) => ({
		riskLevel,
		description,
	}),
);

export const matterportEndpointInputSchemas = selectOperations(
	({ input }) => input,
);
export const matterportEndpointOutputSchemas = selectOperations(
	({ output }) => output,
);
