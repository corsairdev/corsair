// Generated from linear/linear@63a5eabc37c5 (packages/sdk/src/schema.graphql, 2026-12-02). Run the Linear generator to update.
// Entries are LinearOperation values; manifest.ts reads them (generated.test.ts checks every one).
export const operationData1: Record<string, () => unknown> = {
	'favorites.list': () => ({
		id: 'favorites.list',
		kind: 'query',
		field: 'favorites',
		document:
			'query FavoritesList($after: String, $before: String, $first: Int, $includeArchived: Boolean, $last: Int, $orderBy: PaginationOrderBy) { favorites(after: $after, before: $before, first: $first, includeArchived: $includeArchived, last: $last, orderBy: $orderBy) { nodes { archivedAt createdAt customView { id name } customer { id name } cycle { id name } document { id title } folderName id initiative { id name } initiativeTab issue { id identifier title } label { id name } liveFolderDefinition liveFolderPreset owner { id name title } parent { id } pipelineTab predefinedViewTeam { id key name } predefinedViewType project { id name } projectLabel { id name } projectTab projectTeam { id key name } release { id name } releaseNote { id title } releasePipeline { id name } sortOrder team { id key name } type updatedAt url user { id name title } workflowDefinition { id name } } pageInfo { endCursor hasNextPage hasPreviousPage startCursor } } }',
		connection: true,
		input: {
			type: 'object',
			properties: {
				after: {
					type: 'string',
					description:
						"Returns results after this cursor. Pair with `first` and the previous page's `endCursor` to fetch the next page. Keep the filters and ordering unchanged between pages. Cannot be combined with `last` or `before`.",
				},
				before: {
					type: 'string',
					description:
						'Returns results before this cursor. Pair with `last` to paginate backward, using a cursor returned by the same connection. Keep the filters and ordering unchanged between pages. Cannot be combined with `first` or `after`.',
				},
				first: {
					type: 'integer',
					description:
						'The maximum number of results to return, starting after `after` if supplied. Between 1 and 250. Defaults to 50 when neither `first` nor `last` is supplied. Cannot be combined with `last` or `before`.',
				},
				includeArchived: {
					type: 'boolean',
					description:
						'Includes archived resources alongside active ones. Defaults to false, which returns only active resources. This does not include deleted resources.',
				},
				last: {
					type: 'integer',
					description:
						'The maximum number of results to return, ending before `before` if supplied. Between 1 and 250. Cannot be combined with `first` or `after`.',
				},
				orderBy: {
					$ref: 'PaginationOrderBy',
					description:
						'Orders results by creation time or last meaningful update time. Defaults to `createdAt`. Results are newest first with `first` and oldest first with `last`; use the returned `endCursor` as `before` to continue backward. Cannot be combined with custom `sort` options on fields that support them.',
				},
			},
			additionalProperties: false,
		},
		output: { $ref: 'FavoriteConnection' },
	}),
	'favorites.update': () => ({
		id: 'favorites.update',
		kind: 'mutation',
		field: 'favoriteUpdate',
		document:
			'mutation FavoritesUpdate($id: String!, $input: FavoriteUpdateInput!) { favoriteUpdate(id: $id, input: $input) { favorite { archivedAt createdAt customView { id name } customer { id name } cycle { id name } document { id title } folderName id initiative { id name } initiativeTab issue { id identifier title } label { id name } liveFolderDefinition liveFolderPreset owner { id name title } parent { id } pipelineTab predefinedViewTeam { id key name } predefinedViewType project { id name } projectLabel { id name } projectTab projectTeam { id key name } release { id name } releaseNote { id title } releasePipeline { id name } sortOrder team { id key name } type updatedAt url user { id name title } workflowDefinition { id name } } lastSyncId success } }',
		payload: true,
		input: {
			type: 'object',
			properties: {
				id: {
					type: 'string',
					description: 'The identifier of the favorite to update.',
				},
				input: {
					$ref: 'FavoriteUpdateInput',
					description: 'A partial favorite object to update the favorite with.',
				},
			},
			additionalProperties: false,
			required: ['id', 'input'],
		},
		output: { $ref: 'FavoritePayload' },
	}),
	'files.dangerouslyDelete': () => ({
		id: 'files.dangerouslyDelete',
		kind: 'mutation',
		field: 'fileUploadDangerouslyDelete',
		document:
			'mutation FilesDangerouslyDelete($assetUrl: String!) { fileUploadDangerouslyDelete(assetUrl: $assetUrl) { success } }',
		payload: true,
		input: {
			type: 'object',
			properties: {
				assetUrl: {
					type: 'string',
					description: 'The asset URL of the uploaded file to delete.',
				},
			},
			additionalProperties: false,
			required: ['assetUrl'],
		},
		output: { $ref: 'FileUploadDeletePayload' },
	}),
	'files.upload': () => ({
		id: 'files.upload',
		kind: 'mutation',
		field: 'fileUpload',
		document:
			'mutation FilesUpload($contentType: String!, $filename: String!, $makePublic: Boolean, $metaData: JSON, $size: Int!) { fileUpload(contentType: $contentType, filename: $filename, makePublic: $makePublic, metaData: $metaData, size: $size) { lastSyncId success uploadFile { assetUrl contentType filename headers { key value } metaData size uploadUrl } } }',
		payload: true,
		input: {
			type: 'object',
			properties: {
				contentType: {
					type: 'string',
					description: 'MIME type of the uploaded file.',
				},
				filename: {
					type: 'string',
					description: 'Filename of the uploaded file.',
				},
				makePublic: {
					type: 'boolean',
					description:
						'Whether anyone with the asset URL can view the uploaded image without authenticating. Omit or set false for a private upload. Only non-SVG images can be public; other file types are rejected when this is true.',
				},
				metaData: {
					description:
						'Optional metadata encoded as a JSON string, such as {"issueId":"..."} or {"commentId":"..."}. These references record upload context; they do not insert the file into that issue or comment. You still need to use assetUrl when creating or updating the content.',
				},
				size: {
					type: 'integer',
					description:
						'Exact file size in bytes. The upload request must match this size.',
				},
			},
			additionalProperties: false,
			required: ['contentType', 'filename', 'size'],
		},
		output: { $ref: 'UploadPayload' },
	}),
	'files.uploadImageFromUrl': () => ({
		id: 'files.uploadImageFromUrl',
		kind: 'mutation',
		field: 'imageUploadFromUrl',
		document:
			'mutation FilesUploadImageFromUrl($url: String!) { imageUploadFromUrl(url: $url) { lastSyncId success url } }',
		payload: true,
		input: {
			type: 'object',
			properties: {
				url: {
					type: 'string',
					description: 'URL of the file to be uploaded to Linear.',
				},
			},
			additionalProperties: false,
			required: ['url'],
		},
		output: { $ref: 'ImageUploadFromUrlPayload' },
	}),
	'files.uploadImport': () => ({
		id: 'files.uploadImport',
		kind: 'mutation',
		field: 'importFileUpload',
		document:
			'mutation FilesUploadImport($contentType: String!, $filename: String!, $metaData: JSON, $size: Int!) { importFileUpload(contentType: $contentType, filename: $filename, metaData: $metaData, size: $size) { lastSyncId success uploadFile { assetUrl contentType filename headers { key value } metaData size uploadUrl } } }',
		payload: true,
		input: {
			type: 'object',
			properties: {
				contentType: {
					type: 'string',
					description: 'MIME type of the uploaded file.',
				},
				filename: {
					type: 'string',
					description: 'Filename of the uploaded file.',
				},
				metaData: {
					description:
						'Optional metadata encoded as a JSON string, such as {"issueId":"..."} or {"commentId":"..."}. These references record upload context; they do not insert the file into that issue or comment. You still need to use assetUrl when creating or updating the content.',
				},
				size: {
					type: 'integer',
					description:
						'Exact file size in bytes. The upload request must match this size.',
				},
			},
			additionalProperties: false,
			required: ['contentType', 'filename', 'size'],
		},
		output: { $ref: 'UploadPayload' },
	}),
	'gitAutomationStates.create': () => ({
		id: 'gitAutomationStates.create',
		kind: 'mutation',
		field: 'gitAutomationStateCreate',
		document:
			'mutation GitAutomationStatesCreate($input: GitAutomationStateCreateInput!) { gitAutomationStateCreate(input: $input) { gitAutomationState { archivedAt createdAt event id state { id name } targetBranch { id } team { id key name } updatedAt } lastSyncId success } }',
		payload: true,
		input: {
			type: 'object',
			properties: {
				input: {
					$ref: 'GitAutomationStateCreateInput',
					description: 'The automation state to create.',
				},
			},
			additionalProperties: false,
			required: ['input'],
		},
		output: { $ref: 'GitAutomationStatePayload' },
	}),
	'gitAutomationStates.delete': () => ({
		id: 'gitAutomationStates.delete',
		kind: 'mutation',
		field: 'gitAutomationStateDelete',
		document:
			'mutation GitAutomationStatesDelete($id: String!) { gitAutomationStateDelete(id: $id) { entityId lastSyncId success } }',
		payload: true,
		input: {
			type: 'object',
			properties: {
				id: {
					type: 'string',
					description: 'The identifier of the automation state to delete.',
				},
			},
			additionalProperties: false,
			required: ['id'],
		},
		output: { $ref: 'DeletePayload' },
	}),
	'gitAutomationStates.update': () => ({
		id: 'gitAutomationStates.update',
		kind: 'mutation',
		field: 'gitAutomationStateUpdate',
		document:
			'mutation GitAutomationStatesUpdate($id: String!, $input: GitAutomationStateUpdateInput!) { gitAutomationStateUpdate(id: $id, input: $input) { gitAutomationState { archivedAt createdAt event id state { id name } targetBranch { id } team { id key name } updatedAt } lastSyncId success } }',
		payload: true,
		input: {
			type: 'object',
			properties: {
				id: {
					type: 'string',
					description: 'The identifier of the state to update.',
				},
				input: {
					$ref: 'GitAutomationStateUpdateInput',
					description: 'The state to update.',
				},
			},
			additionalProperties: false,
			required: ['id', 'input'],
		},
		output: { $ref: 'GitAutomationStatePayload' },
	}),
	'gitAutomationTargetBranches.create': () => ({
		id: 'gitAutomationTargetBranches.create',
		kind: 'mutation',
		field: 'gitAutomationTargetBranchCreate',
		document:
			'mutation GitAutomationTargetBranchesCreate($input: GitAutomationTargetBranchCreateInput!) { gitAutomationTargetBranchCreate(input: $input) { lastSyncId success targetBranch { archivedAt branchPattern createdAt id isRegex team { id key name } updatedAt } } }',
		payload: true,
		input: {
			type: 'object',
			properties: {
				input: {
					$ref: 'GitAutomationTargetBranchCreateInput',
					description: 'The Git target branch automation to create.',
				},
			},
			additionalProperties: false,
			required: ['input'],
		},
		output: { $ref: 'GitAutomationTargetBranchPayload' },
	}),
	'gitAutomationTargetBranches.delete': () => ({
		id: 'gitAutomationTargetBranches.delete',
		kind: 'mutation',
		field: 'gitAutomationTargetBranchDelete',
		document:
			'mutation GitAutomationTargetBranchesDelete($id: String!) { gitAutomationTargetBranchDelete(id: $id) { entityId lastSyncId success } }',
		payload: true,
		input: {
			type: 'object',
			properties: {
				id: {
					type: 'string',
					description:
						'The identifier of the target branch definition to delete.',
				},
			},
			additionalProperties: false,
			required: ['id'],
		},
		output: { $ref: 'DeletePayload' },
	}),
	'gitAutomationTargetBranches.update': () => ({
		id: 'gitAutomationTargetBranches.update',
		kind: 'mutation',
		field: 'gitAutomationTargetBranchUpdate',
		document:
			'mutation GitAutomationTargetBranchesUpdate($id: String!, $input: GitAutomationTargetBranchUpdateInput!) { gitAutomationTargetBranchUpdate(id: $id, input: $input) { lastSyncId success targetBranch { archivedAt branchPattern createdAt id isRegex team { id key name } updatedAt } } }',
		payload: true,
		input: {
			type: 'object',
			properties: {
				id: {
					type: 'string',
					description:
						'The identifier of the Git target branch automation to update.',
				},
				input: {
					$ref: 'GitAutomationTargetBranchUpdateInput',
					description: 'The updates.',
				},
			},
			additionalProperties: false,
			required: ['id', 'input'],
		},
		output: { $ref: 'GitAutomationTargetBranchPayload' },
	}),
	'initiativeLabels.create': () => ({
		id: 'initiativeLabels.create',
		kind: 'mutation',
		field: 'initiativeLabelCreate',
		document:
			'mutation InitiativeLabelsCreate($input: InitiativeLabelCreateInput!) { initiativeLabelCreate(input: $input) { initiativeLabel { archivedAt color createdAt creator { id name title } description groupType id isGroup lastAppliedAt name organization { id name } parent { id name } retiredBy { id name title } updatedAt } lastSyncId success } }',
		payload: true,
		input: {
			type: 'object',
			properties: {
				input: {
					$ref: 'InitiativeLabelCreateInput',
					description: 'The initiative label to create.',
				},
			},
			additionalProperties: false,
			required: ['input'],
		},
		output: { $ref: 'InitiativeLabelPayload' },
	}),
	'initiativeLabels.delete': () => ({
		id: 'initiativeLabels.delete',
		kind: 'mutation',
		field: 'initiativeLabelDelete',
		document:
			'mutation InitiativeLabelsDelete($id: String!) { initiativeLabelDelete(id: $id) { entityId lastSyncId success } }',
		payload: true,
		input: {
			type: 'object',
			properties: {
				id: {
					type: 'string',
					description: 'The identifier of the label to delete.',
				},
			},
			additionalProperties: false,
			required: ['id'],
		},
		output: { $ref: 'DeletePayload' },
	}),
	'initiativeLabels.get': () => ({
		id: 'initiativeLabels.get',
		kind: 'query',
		field: 'initiativeLabel',
		document:
			'query InitiativeLabelsGet($id: String!) { initiativeLabel(id: $id) { archivedAt color createdAt creator { id name title } description groupType id isGroup lastAppliedAt name organization { id name } parent { id name } retiredBy { id name title } updatedAt } }',
		input: {
			type: 'object',
			properties: {
				id: {
					type: 'string',
					description: 'The UUID of the initiative label.',
				},
			},
			additionalProperties: false,
			required: ['id'],
		},
		output: { $ref: 'InitiativeLabel' },
	}),
	'initiativeLabels.list': () => ({
		id: 'initiativeLabels.list',
		kind: 'query',
		field: 'initiativeLabels',
		document:
			'query InitiativeLabelsList($after: String, $before: String, $filter: InitiativeLabelFilter, $first: Int, $includeArchived: Boolean, $last: Int, $orderBy: PaginationOrderBy) { initiativeLabels(after: $after, before: $before, filter: $filter, first: $first, includeArchived: $includeArchived, last: $last, orderBy: $orderBy) { nodes { archivedAt color createdAt creator { id name title } description groupType id isGroup lastAppliedAt name organization { id name } parent { id name } retiredBy { id name title } updatedAt } pageInfo { endCursor hasNextPage hasPreviousPage startCursor } } }',
		connection: true,
		input: {
			type: 'object',
			properties: {
				after: {
					type: 'string',
					description:
						"Returns results after this cursor. Pair with `first` and the previous page's `endCursor` to fetch the next page. Keep the filters and ordering unchanged between pages. Cannot be combined with `last` or `before`.",
				},
				before: {
					type: 'string',
					description:
						'Returns results before this cursor. Pair with `last` to paginate backward, using a cursor returned by the same connection. Keep the filters and ordering unchanged between pages. Cannot be combined with `first` or `after`.',
				},
				filter: {
					$ref: 'InitiativeLabelFilter',
					description: 'Filter returned initiative labels.',
				},
				first: {
					type: 'integer',
					description:
						'The maximum number of results to return, starting after `after` if supplied. Between 1 and 250. Defaults to 50 when neither `first` nor `last` is supplied. Cannot be combined with `last` or `before`.',
				},
				includeArchived: {
					type: 'boolean',
					description:
						'Includes archived resources alongside active ones. Defaults to false, which returns only active resources. This does not include deleted resources.',
				},
				last: {
					type: 'integer',
					description:
						'The maximum number of results to return, ending before `before` if supplied. Between 1 and 250. Cannot be combined with `first` or `after`.',
				},
				orderBy: {
					$ref: 'PaginationOrderBy',
					description:
						'Orders results by creation time or last meaningful update time. Defaults to `createdAt`. Results are newest first with `first` and oldest first with `last`; use the returned `endCursor` as `before` to continue backward. Cannot be combined with custom `sort` options on fields that support them.',
				},
			},
			additionalProperties: false,
		},
		output: { $ref: 'InitiativeLabelConnection' },
	}),
	'initiativeLabels.restore': () => ({
		id: 'initiativeLabels.restore',
		kind: 'mutation',
		field: 'initiativeLabelRestore',
		document:
			'mutation InitiativeLabelsRestore($id: String!) { initiativeLabelRestore(id: $id) { initiativeLabel { archivedAt color createdAt creator { id name title } description groupType id isGroup lastAppliedAt name organization { id name } parent { id name } retiredBy { id name title } updatedAt } lastSyncId success } }',
		payload: true,
		input: {
			type: 'object',
			properties: {
				id: {
					type: 'string',
					description: 'The identifier of the label to restore.',
				},
			},
			additionalProperties: false,
			required: ['id'],
		},
		output: { $ref: 'InitiativeLabelPayload' },
	}),
	'initiativeLabels.retire': () => ({
		id: 'initiativeLabels.retire',
		kind: 'mutation',
		field: 'initiativeLabelRetire',
		document:
			'mutation InitiativeLabelsRetire($id: String!) { initiativeLabelRetire(id: $id) { initiativeLabel { archivedAt color createdAt creator { id name title } description groupType id isGroup lastAppliedAt name organization { id name } parent { id name } retiredBy { id name title } updatedAt } lastSyncId success } }',
		payload: true,
		input: {
			type: 'object',
			properties: {
				id: {
					type: 'string',
					description: 'The identifier of the label to retire.',
				},
			},
			additionalProperties: false,
			required: ['id'],
		},
		output: { $ref: 'InitiativeLabelPayload' },
	}),
	'initiativeLabels.update': () => ({
		id: 'initiativeLabels.update',
		kind: 'mutation',
		field: 'initiativeLabelUpdate',
		document:
			'mutation InitiativeLabelsUpdate($id: String!, $input: InitiativeLabelUpdateInput!) { initiativeLabelUpdate(id: $id, input: $input) { initiativeLabel { archivedAt color createdAt creator { id name title } description groupType id isGroup lastAppliedAt name organization { id name } parent { id name } retiredBy { id name title } updatedAt } lastSyncId success } }',
		payload: true,
		input: {
			type: 'object',
			properties: {
				id: {
					type: 'string',
					description: 'The identifier of the label to update.',
				},
				input: {
					$ref: 'InitiativeLabelUpdateInput',
					description: 'A partial label object to update.',
				},
			},
			additionalProperties: false,
			required: ['id', 'input'],
		},
		output: { $ref: 'InitiativeLabelPayload' },
	}),
	'initiativeRelations.create': () => ({
		id: 'initiativeRelations.create',
		kind: 'mutation',
		field: 'initiativeRelationCreate',
		document:
			'mutation InitiativeRelationsCreate($input: InitiativeRelationCreateInput!) { initiativeRelationCreate(input: $input) { initiativeRelation { archivedAt createdAt id initiative { id name } relatedInitiative { id name } sortOrder updatedAt user { id name title } } lastSyncId success } }',
		payload: true,
		input: {
			type: 'object',
			properties: {
				input: {
					$ref: 'InitiativeRelationCreateInput',
					description: 'The initiative relation to create.',
				},
			},
			additionalProperties: false,
			required: ['input'],
		},
		output: { $ref: 'InitiativeRelationPayload' },
	}),
	'initiativeRelations.delete': () => ({
		id: 'initiativeRelations.delete',
		kind: 'mutation',
		field: 'initiativeRelationDelete',
		document:
			'mutation InitiativeRelationsDelete($id: String!) { initiativeRelationDelete(id: $id) { entityId lastSyncId success } }',
		payload: true,
		input: {
			type: 'object',
			properties: {
				id: {
					type: 'string',
					description: 'The identifier of the initiative relation to delete.',
				},
			},
			additionalProperties: false,
			required: ['id'],
		},
		output: { $ref: 'DeletePayload' },
	}),
	'initiativeRelations.get': () => ({
		id: 'initiativeRelations.get',
		kind: 'query',
		field: 'initiativeRelation',
		document:
			'query InitiativeRelationsGet($id: String!) { initiativeRelation(id: $id) { archivedAt createdAt id initiative { id name } relatedInitiative { id name } sortOrder updatedAt user { id name title } } }',
		input: {
			type: 'object',
			properties: {
				id: {
					type: 'string',
					description: 'The UUID of the initiative relation.',
				},
			},
			additionalProperties: false,
			required: ['id'],
		},
		output: { $ref: 'InitiativeRelation' },
	}),
	'initiativeRelations.list': () => ({
		id: 'initiativeRelations.list',
		kind: 'query',
		field: 'initiativeRelations',
		document:
			'query InitiativeRelationsList($after: String, $before: String, $first: Int, $includeArchived: Boolean, $last: Int, $orderBy: PaginationOrderBy) { initiativeRelations(after: $after, before: $before, first: $first, includeArchived: $includeArchived, last: $last, orderBy: $orderBy) { nodes { archivedAt createdAt id initiative { id name } relatedInitiative { id name } sortOrder updatedAt user { id name title } } pageInfo { endCursor hasNextPage hasPreviousPage startCursor } } }',
		connection: true,
		input: {
			type: 'object',
			properties: {
				after: {
					type: 'string',
					description:
						"Returns results after this cursor. Pair with `first` and the previous page's `endCursor` to fetch the next page. Keep the filters and ordering unchanged between pages. Cannot be combined with `last` or `before`.",
				},
				before: {
					type: 'string',
					description:
						'Returns results before this cursor. Pair with `last` to paginate backward, using a cursor returned by the same connection. Keep the filters and ordering unchanged between pages. Cannot be combined with `first` or `after`.',
				},
				first: {
					type: 'integer',
					description:
						'The maximum number of results to return, starting after `after` if supplied. Between 1 and 250. Defaults to 50 when neither `first` nor `last` is supplied. Cannot be combined with `last` or `before`.',
				},
				includeArchived: {
					type: 'boolean',
					description:
						'Includes archived resources alongside active ones. Defaults to false, which returns only active resources. This does not include deleted resources.',
				},
				last: {
					type: 'integer',
					description:
						'The maximum number of results to return, ending before `before` if supplied. Between 1 and 250. Cannot be combined with `first` or `after`.',
				},
				orderBy: {
					$ref: 'PaginationOrderBy',
					description:
						'Orders results by creation time or last meaningful update time. Defaults to `createdAt`. Results are newest first with `first` and oldest first with `last`; use the returned `endCursor` as `before` to continue backward. Cannot be combined with custom `sort` options on fields that support them.',
				},
			},
			additionalProperties: false,
		},
		output: { $ref: 'InitiativeRelationConnection' },
	}),
	'initiativeRelations.update': () => ({
		id: 'initiativeRelations.update',
		kind: 'mutation',
		field: 'initiativeRelationUpdate',
		document:
			'mutation InitiativeRelationsUpdate($id: String!, $input: InitiativeRelationUpdateInput!) { initiativeRelationUpdate(id: $id, input: $input) { initiativeRelation { archivedAt createdAt id initiative { id name } relatedInitiative { id name } sortOrder updatedAt user { id name title } } lastSyncId success } }',
		payload: true,
		input: {
			type: 'object',
			properties: {
				id: {
					type: 'string',
					description: 'The identifier of the initiative relation to update.',
				},
				input: {
					$ref: 'InitiativeRelationUpdateInput',
					description: 'The properties of the initiative relation to update.',
				},
			},
			additionalProperties: false,
			required: ['id', 'input'],
		},
		output: { $ref: 'InitiativeRelationPayload' },
	}),
	'initiativeToProjects.create': () => ({
		id: 'initiativeToProjects.create',
		kind: 'mutation',
		field: 'initiativeToProjectCreate',
		document:
			'mutation InitiativeToProjectsCreate($input: InitiativeToProjectCreateInput!) { initiativeToProjectCreate(input: $input) { initiativeToProject { archivedAt createdAt id initiative { id name } project { id name } sortOrder updatedAt } lastSyncId success } }',
		payload: true,
		input: {
			type: 'object',
			properties: {
				input: {
					$ref: 'InitiativeToProjectCreateInput',
					description: 'The properties of the initiativeToProject to create.',
				},
			},
			additionalProperties: false,
			required: ['input'],
		},
		output: { $ref: 'InitiativeToProjectPayload' },
	}),
	'initiativeToProjects.delete': () => ({
		id: 'initiativeToProjects.delete',
		kind: 'mutation',
		field: 'initiativeToProjectDelete',
		document:
			'mutation InitiativeToProjectsDelete($id: String!) { initiativeToProjectDelete(id: $id) { entityId lastSyncId success } }',
		payload: true,
		input: {
			type: 'object',
			properties: {
				id: {
					type: 'string',
					description: 'The identifier of the initiativeToProject to delete.',
				},
			},
			additionalProperties: false,
			required: ['id'],
		},
		output: { $ref: 'DeletePayload' },
	}),
	'initiativeToProjects.get': () => ({
		id: 'initiativeToProjects.get',
		kind: 'query',
		field: 'initiativeToProject',
		document:
			'query InitiativeToProjectsGet($id: String!) { initiativeToProject(id: $id) { archivedAt createdAt id initiative { id name } project { id name } sortOrder updatedAt } }',
		input: {
			type: 'object',
			properties: {
				id: {
					type: 'string',
					description: 'The UUID of the initiative-to-project link.',
				},
			},
			additionalProperties: false,
			required: ['id'],
		},
		output: { $ref: 'InitiativeToProject' },
	}),
	'initiativeToProjects.list': () => ({
		id: 'initiativeToProjects.list',
		kind: 'query',
		field: 'initiativeToProjects',
		document:
			'query InitiativeToProjectsList($after: String, $before: String, $first: Int, $includeArchived: Boolean, $last: Int, $orderBy: PaginationOrderBy) { initiativeToProjects(after: $after, before: $before, first: $first, includeArchived: $includeArchived, last: $last, orderBy: $orderBy) { nodes { archivedAt createdAt id initiative { id name } project { id name } sortOrder updatedAt } pageInfo { endCursor hasNextPage hasPreviousPage startCursor } } }',
		connection: true,
		input: {
			type: 'object',
			properties: {
				after: {
					type: 'string',
					description:
						"Returns results after this cursor. Pair with `first` and the previous page's `endCursor` to fetch the next page. Keep the filters and ordering unchanged between pages. Cannot be combined with `last` or `before`.",
				},
				before: {
					type: 'string',
					description:
						'Returns results before this cursor. Pair with `last` to paginate backward, using a cursor returned by the same connection. Keep the filters and ordering unchanged between pages. Cannot be combined with `first` or `after`.',
				},
				first: {
					type: 'integer',
					description:
						'The maximum number of results to return, starting after `after` if supplied. Between 1 and 250. Defaults to 50 when neither `first` nor `last` is supplied. Cannot be combined with `last` or `before`.',
				},
				includeArchived: {
					type: 'boolean',
					description:
						'Includes archived resources alongside active ones. Defaults to false, which returns only active resources. This does not include deleted resources.',
				},
				last: {
					type: 'integer',
					description:
						'The maximum number of results to return, ending before `before` if supplied. Between 1 and 250. Cannot be combined with `first` or `after`.',
				},
				orderBy: {
					$ref: 'PaginationOrderBy',
					description:
						'Orders results by creation time or last meaningful update time. Defaults to `createdAt`. Results are newest first with `first` and oldest first with `last`; use the returned `endCursor` as `before` to continue backward. Cannot be combined with custom `sort` options on fields that support them.',
				},
			},
			additionalProperties: false,
		},
		output: { $ref: 'InitiativeToProjectConnection' },
	}),
	'initiativeToProjects.update': () => ({
		id: 'initiativeToProjects.update',
		kind: 'mutation',
		field: 'initiativeToProjectUpdate',
		document:
			'mutation InitiativeToProjectsUpdate($id: String!, $input: InitiativeToProjectUpdateInput!) { initiativeToProjectUpdate(id: $id, input: $input) { initiativeToProject { archivedAt createdAt id initiative { id name } project { id name } sortOrder updatedAt } lastSyncId success } }',
		payload: true,
		input: {
			type: 'object',
			properties: {
				id: {
					type: 'string',
					description: 'The identifier of the initiativeToProject to update.',
				},
				input: {
					$ref: 'InitiativeToProjectUpdateInput',
					description: 'The properties of the initiativeToProject to update.',
				},
			},
			additionalProperties: false,
			required: ['id', 'input'],
		},
		output: { $ref: 'InitiativeToProjectPayload' },
	}),
	'initiativeUpdates.archive': () => ({
		id: 'initiativeUpdates.archive',
		kind: 'mutation',
		field: 'initiativeUpdateArchive',
		document:
			'mutation InitiativeUpdatesArchive($id: String!) { initiativeUpdateArchive(id: $id) { entity { archivedAt body commentCount createdAt diff diffMarkdown editedAt health id initiative { id name } isDiffHidden isStale reactionData reactions { id } slugId updatedAt url user { id name title } } lastSyncId success } }',
		payload: true,
		input: {
			type: 'object',
			properties: {
				id: {
					type: 'string',
					description: 'The identifier of the initiative update to archive.',
				},
			},
			additionalProperties: false,
			required: ['id'],
		},
		output: { $ref: 'InitiativeUpdateArchivePayload' },
	}),
	'initiativeUpdates.create': () => ({
		id: 'initiativeUpdates.create',
		kind: 'mutation',
		field: 'initiativeUpdateCreate',
		document:
			'mutation InitiativeUpdatesCreate($input: InitiativeUpdateCreateInput!) { initiativeUpdateCreate(input: $input) { initiativeUpdate { archivedAt body commentCount createdAt diff diffMarkdown editedAt health id initiative { id name } isDiffHidden isStale reactionData reactions { id } slugId updatedAt url user { id name title } } lastSyncId success } }',
		payload: true,
		input: {
			type: 'object',
			properties: {
				input: {
					$ref: 'InitiativeUpdateCreateInput',
					description: 'The initiative update object to create.',
				},
			},
			additionalProperties: false,
			required: ['input'],
		},
		output: { $ref: 'InitiativeUpdatePayload' },
	}),
	'initiativeUpdates.get': () => ({
		id: 'initiativeUpdates.get',
		kind: 'query',
		field: 'initiativeUpdate',
		document:
			'query InitiativeUpdatesGet($id: String!) { initiativeUpdate(id: $id) { archivedAt body commentCount createdAt diff diffMarkdown editedAt health id initiative { id name } isDiffHidden isStale reactionData reactions { id } slugId updatedAt url user { id name title } } }',
		input: {
			type: 'object',
			properties: {
				id: {
					type: 'string',
					description: 'The identifier of the initiative update to retrieve.',
				},
			},
			additionalProperties: false,
			required: ['id'],
		},
		output: { $ref: 'InitiativeUpdate' },
	}),
	'initiativeUpdates.list': () => ({
		id: 'initiativeUpdates.list',
		kind: 'query',
		field: 'initiativeUpdates',
		document:
			'query InitiativeUpdatesList($after: String, $before: String, $filter: InitiativeUpdateFilter, $first: Int, $includeArchived: Boolean, $last: Int, $orderBy: PaginationOrderBy) { initiativeUpdates(after: $after, before: $before, filter: $filter, first: $first, includeArchived: $includeArchived, last: $last, orderBy: $orderBy) { nodes { archivedAt body commentCount createdAt diff diffMarkdown editedAt health id initiative { id name } isDiffHidden isStale reactionData reactions { id } slugId updatedAt url user { id name title } } pageInfo { endCursor hasNextPage hasPreviousPage startCursor } } }',
		connection: true,
		input: {
			type: 'object',
			properties: {
				after: {
					type: 'string',
					description:
						"Returns results after this cursor. Pair with `first` and the previous page's `endCursor` to fetch the next page. Keep the filters and ordering unchanged between pages. Cannot be combined with `last` or `before`.",
				},
				before: {
					type: 'string',
					description:
						'Returns results before this cursor. Pair with `last` to paginate backward, using a cursor returned by the same connection. Keep the filters and ordering unchanged between pages. Cannot be combined with `first` or `after`.',
				},
				filter: {
					$ref: 'InitiativeUpdateFilter',
					description: 'Filter returned initiative updates.',
				},
				first: {
					type: 'integer',
					description:
						'The maximum number of results to return, starting after `after` if supplied. Between 1 and 250. Defaults to 50 when neither `first` nor `last` is supplied. Cannot be combined with `last` or `before`.',
				},
				includeArchived: {
					type: 'boolean',
					description:
						'Includes archived resources alongside active ones. Defaults to false, which returns only active resources. This does not include deleted resources.',
				},
				last: {
					type: 'integer',
					description:
						'The maximum number of results to return, ending before `before` if supplied. Between 1 and 250. Cannot be combined with `first` or `after`.',
				},
				orderBy: {
					$ref: 'PaginationOrderBy',
					description:
						'Orders results by creation time or last meaningful update time. Defaults to `createdAt`. Results are newest first with `first` and oldest first with `last`; use the returned `endCursor` as `before` to continue backward. Cannot be combined with custom `sort` options on fields that support them.',
				},
			},
			additionalProperties: false,
		},
		output: { $ref: 'InitiativeUpdateConnection' },
	}),
	'initiativeUpdates.unarchive': () => ({
		id: 'initiativeUpdates.unarchive',
		kind: 'mutation',
		field: 'initiativeUpdateUnarchive',
		document:
			'mutation InitiativeUpdatesUnarchive($id: String!) { initiativeUpdateUnarchive(id: $id) { entity { archivedAt body commentCount createdAt diff diffMarkdown editedAt health id initiative { id name } isDiffHidden isStale reactionData reactions { id } slugId updatedAt url user { id name title } } lastSyncId success } }',
		payload: true,
		input: {
			type: 'object',
			properties: {
				id: {
					type: 'string',
					description: 'The identifier of the initiative update to unarchive.',
				},
			},
			additionalProperties: false,
			required: ['id'],
		},
		output: { $ref: 'InitiativeUpdateArchivePayload' },
	}),
	'initiativeUpdates.update': () => ({
		id: 'initiativeUpdates.update',
		kind: 'mutation',
		field: 'initiativeUpdateUpdate',
		document:
			'mutation InitiativeUpdatesUpdate($id: String!, $input: InitiativeUpdateUpdateInput!) { initiativeUpdateUpdate(id: $id, input: $input) { initiativeUpdate { archivedAt body commentCount createdAt diff diffMarkdown editedAt health id initiative { id name } isDiffHidden isStale reactionData reactions { id } slugId updatedAt url user { id name title } } lastSyncId success } }',
		payload: true,
		input: {
			type: 'object',
			properties: {
				id: {
					type: 'string',
					description: 'The identifier of the initiative update to update.',
				},
				input: {
					$ref: 'InitiativeUpdateUpdateInput',
					description: 'The properties of the initiative update to update.',
				},
			},
			additionalProperties: false,
			required: ['id', 'input'],
		},
		output: { $ref: 'InitiativeUpdatePayload' },
	}),
	'initiatives.addLabel': () => ({
		id: 'initiatives.addLabel',
		kind: 'mutation',
		field: 'initiativeAddLabel',
		document:
			'mutation InitiativesAddLabel($id: String!, $labelId: String!) { initiativeAddLabel(id: $id, labelId: $labelId) { initiative { archivedAt color completedAt content createdAt creator { id name title } description documentContent { id } frequencyResolution health healthUpdatedAt icon id integrationsSettings { id } labelIds lastUpdate { id } leadTeam { id key name } name organization { id name } owner { id name title } parentInitiative { id name } priority prioritySortOrder slugId sortOrder startedAt status targetDate targetDateResolution trashed updateReminderFrequency updateReminderFrequencyInWeeks updateRemindersDay updateRemindersHour updatedAt url visibility } lastSyncId success } }',
		payload: true,
		input: {
			type: 'object',
			properties: {
				id: {
					type: 'string',
					description: 'The identifier of the initiative to add the label to.',
				},
				labelId: {
					type: 'string',
					description: 'The identifier of the label to add.',
				},
			},
			additionalProperties: false,
			required: ['id', 'labelId'],
		},
		output: { $ref: 'InitiativePayload' },
	}),
	'initiatives.archive': () => ({
		id: 'initiatives.archive',
		kind: 'mutation',
		field: 'initiativeArchive',
		document:
			'mutation InitiativesArchive($id: String!) { initiativeArchive(id: $id) { entity { archivedAt color completedAt content createdAt creator { id name title } description documentContent { id } frequencyResolution health healthUpdatedAt icon id integrationsSettings { id } labelIds lastUpdate { id } leadTeam { id key name } name organization { id name } owner { id name title } parentInitiative { id name } priority prioritySortOrder slugId sortOrder startedAt status targetDate targetDateResolution trashed updateReminderFrequency updateReminderFrequencyInWeeks updateRemindersDay updateRemindersHour updatedAt url visibility } lastSyncId success } }',
		payload: true,
		input: {
			type: 'object',
			properties: {
				id: {
					type: 'string',
					description: 'The identifier of the initiative to archive.',
				},
			},
			additionalProperties: false,
			required: ['id'],
		},
		output: { $ref: 'InitiativeArchivePayload' },
	}),
	'initiatives.create': () => ({
		id: 'initiatives.create',
		kind: 'mutation',
		field: 'initiativeCreate',
		document:
			'mutation InitiativesCreate($input: InitiativeCreateInput!) { initiativeCreate(input: $input) { initiative { archivedAt color completedAt content createdAt creator { id name title } description documentContent { id } frequencyResolution health healthUpdatedAt icon id integrationsSettings { id } labelIds lastUpdate { id } leadTeam { id key name } name organization { id name } owner { id name title } parentInitiative { id name } priority prioritySortOrder slugId sortOrder startedAt status targetDate targetDateResolution trashed updateReminderFrequency updateReminderFrequencyInWeeks updateRemindersDay updateRemindersHour updatedAt url visibility } lastSyncId success } }',
		payload: true,
		input: {
			type: 'object',
			properties: {
				input: {
					$ref: 'InitiativeCreateInput',
					description: 'The properties of the initiative to create.',
				},
			},
			additionalProperties: false,
			required: ['input'],
		},
		output: { $ref: 'InitiativePayload' },
	}),
	'initiatives.createUpdateReminder': () => ({
		id: 'initiatives.createUpdateReminder',
		kind: 'mutation',
		field: 'createInitiativeUpdateReminder',
		document:
			'mutation InitiativesCreateUpdateReminder($initiativeId: String!, $userId: String) { createInitiativeUpdateReminder(initiativeId: $initiativeId, userId: $userId) { lastSyncId success } }',
		payload: true,
		input: {
			type: 'object',
			properties: {
				initiativeId: {
					type: 'string',
					description: 'The identifier of the initiative to remind about.',
				},
				userId: {
					type: 'string',
					description:
						'The user identifier to whom the notification will be sent. By default, it is set to the initiative owner.',
				},
			},
			additionalProperties: false,
			required: ['initiativeId'],
		},
		output: { $ref: 'InitiativeUpdateReminderPayload' },
	}),
	'initiatives.delete': () => ({
		id: 'initiatives.delete',
		kind: 'mutation',
		field: 'initiativeDelete',
		document:
			'mutation InitiativesDelete($id: String!) { initiativeDelete(id: $id) { entityId lastSyncId success } }',
		payload: true,
		input: {
			type: 'object',
			properties: {
				id: {
					type: 'string',
					description: 'The identifier of the initiative to delete.',
				},
			},
			additionalProperties: false,
			required: ['id'],
		},
		output: { $ref: 'DeletePayload' },
	}),
	'initiatives.filterSuggestion': () => ({
		id: 'initiatives.filterSuggestion',
		kind: 'query',
		field: 'initiativeFilterSuggestion',
		document:
			'query InitiativesFilterSuggestion($prompt: String!, $teamId: String) { initiativeFilterSuggestion(prompt: $prompt, teamId: $teamId) { filter logId } }',
		input: {
			type: 'object',
			properties: {
				prompt: {
					type: 'string',
					description: 'The text prompt to generate a filter suggestion from.',
				},
				teamId: {
					type: 'string',
					description:
						'[Internal] The ID of the team if filtering a team view.',
				},
			},
			additionalProperties: false,
			required: ['prompt'],
		},
		output: { $ref: 'InitiativeFilterSuggestionPayload' },
	}),
	'initiatives.get': () => ({
		id: 'initiatives.get',
		kind: 'query',
		field: 'initiative',
		document:
			'query InitiativesGet($id: String!) { initiative(id: $id) { archivedAt color completedAt content createdAt creator { id name title } description documentContent { id } frequencyResolution health healthUpdatedAt icon id integrationsSettings { id } labelIds lastUpdate { id } leadTeam { id key name } name organization { id name } owner { id name title } parentInitiative { id name } priority prioritySortOrder slugId sortOrder startedAt status targetDate targetDateResolution trashed updateReminderFrequency updateReminderFrequencyInWeeks updateRemindersDay updateRemindersHour updatedAt url visibility } }',
		input: {
			type: 'object',
			properties: {
				id: {
					type: 'string',
					description:
						'The initiative UUID, slug ID, or human-readable identifier.',
				},
			},
			additionalProperties: false,
			required: ['id'],
		},
		output: { $ref: 'Initiative' },
	}),
	'initiatives.list': () => ({
		id: 'initiatives.list',
		kind: 'query',
		field: 'initiatives',
		document:
			'query InitiativesList($after: String, $before: String, $filter: InitiativeFilter, $first: Int, $includeArchived: Boolean, $last: Int, $orderBy: PaginationOrderBy, $sort: [InitiativeSortInput!]) { initiatives(after: $after, before: $before, filter: $filter, first: $first, includeArchived: $includeArchived, last: $last, orderBy: $orderBy, sort: $sort) { nodes { archivedAt color completedAt content createdAt creator { id name title } description documentContent { id } frequencyResolution health healthUpdatedAt icon id integrationsSettings { id } labelIds lastUpdate { id } leadTeam { id key name } name organization { id name } owner { id name title } parentInitiative { id name } priority prioritySortOrder slugId sortOrder startedAt status targetDate targetDateResolution trashed updateReminderFrequency updateReminderFrequencyInWeeks updateRemindersDay updateRemindersHour updatedAt url visibility } pageInfo { endCursor hasNextPage hasPreviousPage startCursor } } }',
		connection: true,
		input: {
			type: 'object',
			properties: {
				after: {
					type: 'string',
					description:
						"Returns results after this cursor. Pair with `first` and the previous page's `endCursor` to fetch the next page. Keep the filters and ordering unchanged between pages. Cannot be combined with `last` or `before`.",
				},
				before: {
					type: 'string',
					description:
						'Returns results before this cursor. Pair with `last` to paginate backward, using a cursor returned by the same connection. Keep the filters and ordering unchanged between pages. Cannot be combined with `first` or `after`.',
				},
				filter: {
					$ref: 'InitiativeFilter',
					description: 'Filter returned initiatives.',
				},
				first: {
					type: 'integer',
					description:
						'The maximum number of results to return, starting after `after` if supplied. Between 1 and 250. Defaults to 50 when neither `first` nor `last` is supplied. Cannot be combined with `last` or `before`.',
				},
				includeArchived: {
					type: 'boolean',
					description:
						'Includes archived resources alongside active ones. Defaults to false, which returns only active resources. This does not include deleted resources.',
				},
				last: {
					type: 'integer',
					description:
						'The maximum number of results to return, ending before `before` if supplied. Between 1 and 250. Cannot be combined with `first` or `after`.',
				},
				orderBy: {
					$ref: 'PaginationOrderBy',
					description:
						'Orders results by creation time or last meaningful update time. Defaults to `createdAt`. Results are newest first with `first` and oldest first with `last`; use the returned `endCursor` as `before` to continue backward. Cannot be combined with custom `sort` options on fields that support them.',
				},
				sort: {
					type: 'array',
					items: { $ref: 'InitiativeSortInput' },
					description: 'Sort returned initiatives.',
				},
			},
			additionalProperties: false,
		},
		output: { $ref: 'InitiativeConnection' },
	}),
	'initiatives.removeLabel': () => ({
		id: 'initiatives.removeLabel',
		kind: 'mutation',
		field: 'initiativeRemoveLabel',
		document:
			'mutation InitiativesRemoveLabel($id: String!, $labelId: String!) { initiativeRemoveLabel(id: $id, labelId: $labelId) { initiative { archivedAt color completedAt content createdAt creator { id name title } description documentContent { id } frequencyResolution health healthUpdatedAt icon id integrationsSettings { id } labelIds lastUpdate { id } leadTeam { id key name } name organization { id name } owner { id name title } parentInitiative { id name } priority prioritySortOrder slugId sortOrder startedAt status targetDate targetDateResolution trashed updateReminderFrequency updateReminderFrequencyInWeeks updateRemindersDay updateRemindersHour updatedAt url visibility } lastSyncId success } }',
		payload: true,
		input: {
			type: 'object',
			properties: {
				id: {
					type: 'string',
					description:
						'The identifier of the initiative to remove the label from.',
				},
				labelId: {
					type: 'string',
					description: 'The identifier of the label to remove.',
				},
			},
			additionalProperties: false,
			required: ['id', 'labelId'],
		},
		output: { $ref: 'InitiativePayload' },
	}),
	'initiatives.unarchive': () => ({
		id: 'initiatives.unarchive',
		kind: 'mutation',
		field: 'initiativeUnarchive',
		document:
			'mutation InitiativesUnarchive($id: String!) { initiativeUnarchive(id: $id) { entity { archivedAt color completedAt content createdAt creator { id name title } description documentContent { id } frequencyResolution health healthUpdatedAt icon id integrationsSettings { id } labelIds lastUpdate { id } leadTeam { id key name } name organization { id name } owner { id name title } parentInitiative { id name } priority prioritySortOrder slugId sortOrder startedAt status targetDate targetDateResolution trashed updateReminderFrequency updateReminderFrequencyInWeeks updateRemindersDay updateRemindersHour updatedAt url visibility } lastSyncId success } }',
		payload: true,
		input: {
			type: 'object',
			properties: {
				id: {
					type: 'string',
					description: 'The identifier of the initiative to unarchive.',
				},
			},
			additionalProperties: false,
			required: ['id'],
		},
		output: { $ref: 'InitiativeArchivePayload' },
	}),
	'initiatives.update': () => ({
		id: 'initiatives.update',
		kind: 'mutation',
		field: 'initiativeUpdate',
		document:
			'mutation InitiativesUpdate($id: String!, $input: InitiativeUpdateInput!) { initiativeUpdate(id: $id, input: $input) { initiative { archivedAt color completedAt content createdAt creator { id name title } description documentContent { id } frequencyResolution health healthUpdatedAt icon id integrationsSettings { id } labelIds lastUpdate { id } leadTeam { id key name } name organization { id name } owner { id name title } parentInitiative { id name } priority prioritySortOrder slugId sortOrder startedAt status targetDate targetDateResolution trashed updateReminderFrequency updateReminderFrequencyInWeeks updateRemindersDay updateRemindersHour updatedAt url visibility } lastSyncId success } }',
		payload: true,
		input: {
			type: 'object',
			properties: {
				id: {
					type: 'string',
					description: 'The identifier of the initiative to update.',
				},
				input: {
					$ref: 'InitiativeUpdateInput',
					description: 'The properties of the initiative to update.',
				},
			},
			additionalProperties: false,
			required: ['id', 'input'],
		},
		output: { $ref: 'InitiativePayload' },
	}),
	'integrationTemplates.create': () => ({
		id: 'integrationTemplates.create',
		kind: 'mutation',
		field: 'integrationTemplateCreate',
		document:
			'mutation IntegrationTemplatesCreate($input: IntegrationTemplateCreateInput!) { integrationTemplateCreate(input: $input) { integrationTemplate { archivedAt createdAt foreignEntityId id integration { id } template { id name } updatedAt } lastSyncId success } }',
		payload: true,
		input: {
			type: 'object',
			properties: {
				input: {
					$ref: 'IntegrationTemplateCreateInput',
					description:
						'The template, integration, and optional external resource to link.',
				},
			},
			additionalProperties: false,
			required: ['input'],
		},
		output: { $ref: 'IntegrationTemplatePayload' },
	}),
	'integrationTemplates.delete': () => ({
		id: 'integrationTemplates.delete',
		kind: 'mutation',
		field: 'integrationTemplateDelete',
		document:
			'mutation IntegrationTemplatesDelete($id: String!) { integrationTemplateDelete(id: $id) { entityId lastSyncId success } }',
		payload: true,
		input: {
			type: 'object',
			properties: {
				id: {
					type: 'string',
					description:
						'The identifier of the template-integration link to delete.',
				},
			},
			additionalProperties: false,
			required: ['id'],
		},
		output: { $ref: 'DeletePayload' },
	}),
	'integrationTemplates.get': () => ({
		id: 'integrationTemplates.get',
		kind: 'query',
		field: 'integrationTemplate',
		document:
			'query IntegrationTemplatesGet($id: String!) { integrationTemplate(id: $id) { archivedAt createdAt foreignEntityId id integration { id } template { id name } updatedAt } }',
		input: {
			type: 'object',
			properties: {
				id: {
					type: 'string',
					description:
						'The identifier of the integration template to retrieve.',
				},
			},
			additionalProperties: false,
			required: ['id'],
		},
		output: { $ref: 'IntegrationTemplate' },
	}),
	'integrationTemplates.list': () => ({
		id: 'integrationTemplates.list',
		kind: 'query',
		field: 'integrationTemplates',
		document:
			'query IntegrationTemplatesList($after: String, $before: String, $first: Int, $includeArchived: Boolean, $last: Int, $orderBy: PaginationOrderBy) { integrationTemplates(after: $after, before: $before, first: $first, includeArchived: $includeArchived, last: $last, orderBy: $orderBy) { nodes { archivedAt createdAt foreignEntityId id integration { id } template { id name } updatedAt } pageInfo { endCursor hasNextPage hasPreviousPage startCursor } } }',
		connection: true,
		input: {
			type: 'object',
			properties: {
				after: {
					type: 'string',
					description:
						"Returns results after this cursor. Pair with `first` and the previous page's `endCursor` to fetch the next page. Keep the filters and ordering unchanged between pages. Cannot be combined with `last` or `before`.",
				},
				before: {
					type: 'string',
					description:
						'Returns results before this cursor. Pair with `last` to paginate backward, using a cursor returned by the same connection. Keep the filters and ordering unchanged between pages. Cannot be combined with `first` or `after`.',
				},
				first: {
					type: 'integer',
					description:
						'The maximum number of results to return, starting after `after` if supplied. Between 1 and 250. Defaults to 50 when neither `first` nor `last` is supplied. Cannot be combined with `last` or `before`.',
				},
				includeArchived: {
					type: 'boolean',
					description:
						'Includes archived resources alongside active ones. Defaults to false, which returns only active resources. This does not include deleted resources.',
				},
				last: {
					type: 'integer',
					description:
						'The maximum number of results to return, ending before `before` if supplied. Between 1 and 250. Cannot be combined with `first` or `after`.',
				},
				orderBy: {
					$ref: 'PaginationOrderBy',
					description:
						'Orders results by creation time or last meaningful update time. Defaults to `createdAt`. Results are newest first with `first` and oldest first with `last`; use the returned `endCursor` as `before` to continue backward. Cannot be combined with custom `sort` options on fields that support them.',
				},
			},
			additionalProperties: false,
		},
		output: { $ref: 'IntegrationTemplateConnection' },
	}),
	'integrations.archive': () => ({
		id: 'integrations.archive',
		kind: 'mutation',
		field: 'integrationArchive',
		document:
			'mutation IntegrationsArchive($id: String!) { integrationArchive(id: $id) { entityId lastSyncId success } }',
		payload: true,
		input: {
			type: 'object',
			properties: {
				id: {
					type: 'string',
					description: 'The identifier of the integration to archive.',
				},
			},
			additionalProperties: false,
			required: ['id'],
		},
		output: { $ref: 'DeletePayload' },
	}),
	'integrations.connectAirbyte': () => ({
		id: 'integrations.connectAirbyte',
		kind: 'mutation',
		field: 'airbyteIntegrationConnect',
		document:
			'mutation IntegrationsConnectAirbyte($input: AirbyteConfigurationInput!) { airbyteIntegrationConnect(input: $input) { gitHub { lostRepositoryNames } integration { archivedAt createdAt creator { id name title } id organization { id name } service team { id key name } updatedAt } lastSyncId success } }',
		payload: true,
		input: {
			type: 'object',
			properties: {
				input: {
					$ref: 'AirbyteConfigurationInput',
					description: 'Airbyte integration settings.',
				},
			},
			additionalProperties: false,
			required: ['input'],
		},
		output: { $ref: 'IntegrationPayload' },
	}),
	'integrations.connectGitHubEnterpriseServer': () => ({
		id: 'integrations.connectGitHubEnterpriseServer',
		kind: 'mutation',
		field: 'integrationGitHubEnterpriseServerConnect',
		document:
			'mutation IntegrationsConnectGitHubEnterpriseServer($githubUrl: String!, $organizationName: String!) { integrationGitHubEnterpriseServerConnect(githubUrl: $githubUrl, organizationName: $organizationName) { gitHub { lostRepositoryNames } installUrl integration { archivedAt createdAt creator { id name title } id organization { id name } service team { id key name } updatedAt } lastSyncId setupUrl success webhookSecret } }',
		payload: true,
		input: {
			type: 'object',
			properties: {
				githubUrl: {
					type: 'string',
					description:
						'The base URL of the GitHub Enterprise Server installation.',
				},
				organizationName: {
					type: 'string',
					description:
						'GitHub organization login name. Use an empty string to create the app for a personal account.',
				},
			},
			additionalProperties: false,
			required: ['githubUrl', 'organizationName'],
		},
		output: { $ref: 'GitHubEnterpriseServerPayload' },
	}),
	'integrations.connectGitlab': () => ({
		id: 'integrations.connectGitlab',
		kind: 'mutation',
		field: 'integrationGitlabConnect',
		document:
			'mutation IntegrationsConnectGitlab($accessToken: String!, $expiresAt: String, $gitlabUrl: String!, $readonly: Boolean, $validationProjectPath: String) { integrationGitlabConnect(accessToken: $accessToken, expiresAt: $expiresAt, gitlabUrl: $gitlabUrl, readonly: $readonly, validationProjectPath: $validationProjectPath) { error errorRequest errorResponseBody errorResponseHeaders gitHub { lostRepositoryNames } integration { archivedAt createdAt creator { id name title } id organization { id name } service team { id key name } updatedAt } lastSyncId success webhookSecret } }',
		payload: true,
		input: {
			type: 'object',
			properties: {
				accessToken: {
					type: 'string',
					description:
						'GitLab access token for the instance being connected. Linear validates it before saving the connection and uses its reported scopes and expiry when available.',
				},
				expiresAt: {
					type: 'string',
					description:
						'ISO timestamp when the access token expires. Used as a fallback when `validationProjectPath` is set and `personal_access_tokens/self` is unreachable.',
				},
				gitlabUrl: {
					type: 'string',
					description:
						'Base URL of the GitLab instance, including its URL scheme. Linear uses this host for token validation and subsequent API requests.',
				},
				readonly: {
					type: 'boolean',
					description:
						'Whether the access token is limited to a read-only scope. Used as a fallback when `validationProjectPath` is set and `personal_access_tokens/self` is unreachable.',
				},
				validationProjectPath: {
					type: 'string',
					description:
						'Optional path or numeric ID of a project to use for the setup health check. Set this when the GitLab tenant blocks non-project API endpoints.',
				},
			},
			additionalProperties: false,
			required: ['accessToken', 'gitlabUrl'],
		},
		output: { $ref: 'GitLabIntegrationCreatePayload' },
	}),
	'integrations.connectJiraPersonal': () => ({
		id: 'integrations.connectJiraPersonal',
		kind: 'mutation',
		field: 'integrationJiraPersonal',
		document:
			'mutation IntegrationsConnectJiraPersonal($accessToken: String, $code: String, $workspaceIntegrationId: String) { integrationJiraPersonal(accessToken: $accessToken, code: $code, workspaceIntegrationId: $workspaceIntegrationId) { gitHub { lostRepositoryNames } integration { archivedAt createdAt creator { id name title } id organization { id name } service team { id key name } updatedAt } lastSyncId success } }',
		payload: true,
		input: {
			type: 'object',
			properties: {
				accessToken: {
					type: 'string',
					description:
						'The Jira personal access token, when connecting using a PAT.',
				},
				code: {
					type: 'string',
					description: 'The Jira OAuth code, when connecting using OAuth.',
				},
				workspaceIntegrationId: {
					type: 'string',
					description:
						'The workspace Jira integration to connect to. Required when the connection would otherwise be ambiguous.',
				},
			},
			additionalProperties: false,
		},
		output: { $ref: 'IntegrationPayload' },
	}),
	'integrations.connectZendesk': () => ({
		id: 'integrations.connectZendesk',
		kind: 'mutation',
		field: 'integrationZendesk',
		document:
			'mutation IntegrationsConnectZendesk($accessToken: String, $botUserId: String, $botUserRole: String, $code: String, $customApiUrl: String, $redirectUri: String, $scope: String, $subdomain: String!) { integrationZendesk(accessToken: $accessToken, botUserId: $botUserId, botUserRole: $botUserRole, code: $code, customApiUrl: $customApiUrl, redirectUri: $redirectUri, scope: $scope, subdomain: $subdomain) { gitHub { lostRepositoryNames } integration { archivedAt createdAt creator { id name title } id organization { id name } service team { id key name } updatedAt } lastSyncId success } }',
		payload: true,
		input: {
			type: 'object',
			properties: {
				accessToken: {
					type: 'string',
					description:
						'Bearer token that authenticates API requests instead of a Zendesk OAuth token. Requires `customApiUrl`; no OAuth exchange is performed.',
				},
				botUserId: {
					type: 'string',
					description:
						'The Zendesk user ID to use as the author of internal notes instead of creating a bot user. Omit to keep the configured user on reconnect, or pass null to create a new bot user.',
				},
				botUserRole: {
					type: 'string',
					description:
						'Role for the Zendesk bot user Linear creates: end-user or agent. Omit to retain the role on reconnect; new connections default to end-user. Ignored when botUserId selects an existing user.',
				},
				code: {
					type: 'string',
					description: 'The Zendesk OAuth authorization code.',
				},
				customApiUrl: {
					type: 'string',
					description:
						'Custom base URL for Zendesk API requests, such as a proxy in front of Zendesk. OAuth requests always use the standard subdomain URL.',
				},
				redirectUri: {
					type: 'string',
					description:
						'The Zendesk OAuth redirect URI. Required when connecting with `code`.',
				},
				scope: {
					type: 'string',
					description:
						'The Zendesk OAuth scopes. Required when connecting with `code`.',
				},
				subdomain: {
					type: 'string',
					description:
						'Zendesk subdomain, such as acme for acme.zendesk.com. Use letters, numbers, and dashes without a scheme or domain suffix.',
				},
			},
			additionalProperties: false,
			required: ['subdomain'],
		},
		output: { $ref: 'IntegrationPayload' },
	}),
	'integrations.delete': () => ({
		id: 'integrations.delete',
		kind: 'mutation',
		field: 'integrationDelete',
		document:
			'mutation IntegrationsDelete($id: String!, $skipInstallationDeletion: Boolean) { integrationDelete(id: $id, skipInstallationDeletion: $skipInstallationDeletion) { entityId lastSyncId success } }',
		payload: true,
		input: {
			type: 'object',
			properties: {
				id: {
					type: 'string',
					description: 'The identifier of the integration to delete.',
				},
				skipInstallationDeletion: {
					type: 'boolean',
					description:
						'Whether to skip deleting the installation on the external service side.',
				},
			},
			additionalProperties: false,
			required: ['id'],
		},
		output: { $ref: 'DeletePayload' },
	}),
	'integrations.get': () => ({
		id: 'integrations.get',
		kind: 'query',
		field: 'integration',
		document:
			'query IntegrationsGet($id: String!) { integration(id: $id) { archivedAt createdAt creator { id name title } id organization { id name } service team { id key name } updatedAt } }',
		input: {
			type: 'object',
			properties: {
				id: {
					type: 'string',
					description: 'The identifier of the integration to retrieve.',
				},
			},
			additionalProperties: false,
			required: ['id'],
		},
		output: { $ref: 'Integration' },
	}),
	'integrations.githubCommitCreate': () => ({
		id: 'integrations.githubCommitCreate',
		kind: 'mutation',
		field: 'integrationGithubCommitCreate',
		document:
			'mutation IntegrationsGithubCommitCreate { integrationGithubCommitCreate { gitHub { lostRepositoryNames } integration { archivedAt createdAt creator { id name title } id organization { id name } service team { id key name } updatedAt } lastSyncId success webhookSecret } }',
		payload: true,
		input: { type: 'object', properties: {}, additionalProperties: false },
		output: { $ref: 'GitHubCommitIntegrationPayload' },
	}),
	'integrations.githubImportRefresh': () => ({
		id: 'integrations.githubImportRefresh',
		kind: 'mutation',
		field: 'integrationGithubImportRefresh',
		document:
			'mutation IntegrationsGithubImportRefresh($id: String!) { integrationGithubImportRefresh(id: $id) { gitHub { lostRepositoryNames } integration { archivedAt createdAt creator { id name title } id organization { id name } service team { id key name } updatedAt } lastSyncId success } }',
		payload: true,
		input: {
			type: 'object',
			properties: {
				id: {
					type: 'string',
					description: 'The id of the integration to update.',
				},
			},
			additionalProperties: false,
			required: ['id'],
		},
		output: { $ref: 'IntegrationPayload' },
	}),
	'integrations.githubRemoveCodeAccess': () => ({
		id: 'integrations.githubRemoveCodeAccess',
		kind: 'mutation',
		field: 'integrationGithubRemoveCodeAccess',
		document:
			'mutation IntegrationsGithubRemoveCodeAccess($integrationId: String!) { integrationGithubRemoveCodeAccess(integrationId: $integrationId) { action lastSyncId } }',
		input: {
			type: 'object',
			properties: {
				integrationId: {
					type: 'string',
					description: 'The ID of the integration to remove code access from.',
				},
			},
			additionalProperties: false,
			required: ['integrationId'],
		},
		output: { $ref: 'IntegrationGithubRemoveCodeAccessPayload' },
	}),
	'integrations.gitlabRotate': () => ({
		id: 'integrations.gitlabRotate',
		kind: 'mutation',
		field: 'integrationGitlabRotate',
		document:
			'mutation IntegrationsGitlabRotate($integrationId: String!) { integrationGitlabRotate(integrationId: $integrationId) { gitHub { lostRepositoryNames } integration { archivedAt createdAt creator { id name title } id organization { id name } service team { id key name } updatedAt } lastSyncId success } }',
		payload: true,
		input: {
			type: 'object',
			properties: {
				integrationId: {
					type: 'string',
					description: 'UUID of the GitLab integration.',
				},
			},
			additionalProperties: false,
			required: ['integrationId'],
		},
		output: { $ref: 'IntegrationPayload' },
	}),
	'integrations.gitlabTestConnection': () => ({
		id: 'integrations.gitlabTestConnection',
		kind: 'mutation',
		field: 'integrationGitlabTestConnection',
		document:
			'mutation IntegrationsGitlabTestConnection($integrationId: String!) { integrationGitlabTestConnection(integrationId: $integrationId) { error errorRequest errorResponseBody errorResponseHeaders gitHub { lostRepositoryNames } integration { archivedAt createdAt creator { id name title } id organization { id name } service team { id key name } updatedAt } lastSyncId success } }',
		payload: true,
		input: {
			type: 'object',
			properties: {
				integrationId: {
					type: 'string',
					description: 'The ID of the GitLab integration to test.',
				},
			},
			additionalProperties: false,
			required: ['integrationId'],
		},
		output: { $ref: 'GitLabTestConnectionPayload' },
	}),
	'integrations.gitlabUpdateRotationSettings': () => ({
		id: 'integrations.gitlabUpdateRotationSettings',
		kind: 'mutation',
		field: 'integrationGitlabUpdateRotationSettings',
		document:
			'mutation IntegrationsGitlabUpdateRotationSettings($enabled: Boolean!, $integrationId: String!) { integrationGitlabUpdateRotationSettings(enabled: $enabled, integrationId: $integrationId) { gitHub { lostRepositoryNames } integration { archivedAt createdAt creator { id name title } id organization { id name } service team { id key name } updatedAt } lastSyncId success } }',
		payload: true,
		input: {
			type: 'object',
			properties: {
				enabled: {
					type: 'boolean',
					description:
						'Whether Linear should automatically rotate the GitLab token.',
				},
				integrationId: {
					type: 'string',
					description: 'UUID of the GitLab integration.',
				},
			},
			additionalProperties: false,
			required: ['enabled', 'integrationId'],
		},
		output: { $ref: 'IntegrationPayload' },
	}),
	'integrations.gitlabUpdateToken': () => ({
		id: 'integrations.gitlabUpdateToken',
		kind: 'mutation',
		field: 'integrationGitlabUpdateToken',
		document:
			'mutation IntegrationsGitlabUpdateToken($accessToken: String!, $expiresAt: DateTime, $integrationId: String!, $readonly: Boolean) { integrationGitlabUpdateToken(accessToken: $accessToken, expiresAt: $expiresAt, integrationId: $integrationId, readonly: $readonly) { gitHub { lostRepositoryNames } integration { archivedAt createdAt creator { id name title } id organization { id name } service team { id key name } updatedAt } lastSyncId success } }',
		payload: true,
		input: {
			type: 'object',
			properties: {
				accessToken: {
					type: 'string',
					description:
						'Replacement GitLab access token. Validated before it replaces the current token.',
				},
				expiresAt: {
					type: 'string',
					description:
						'The time at which the replacement token expires. Used when GitLab cannot return its expiry.',
				},
				integrationId: {
					type: 'string',
					description: 'UUID of the GitLab integration.',
				},
				readonly: {
					type: 'boolean',
					description:
						'Whether the replacement token has read-only access. Required when GitLab cannot return its scopes.',
				},
			},
			additionalProperties: false,
			required: ['accessToken', 'integrationId'],
		},
		output: { $ref: 'IntegrationPayload' },
	}),
	'integrations.hasScopes': () => ({
		id: 'integrations.hasScopes',
		kind: 'query',
		field: 'integrationHasScopes',
		document:
			'query IntegrationsHasScopes($integrationId: String!, $scopes: [String!]!) { integrationHasScopes(integrationId: $integrationId, scopes: $scopes) { hasAllScopes missingScopes } }',
		input: {
			type: 'object',
			properties: {
				integrationId: { type: 'string', description: 'The integration ID.' },
				scopes: {
					type: 'array',
					items: { type: 'string' },
					description: 'Required scopes.',
				},
			},
			additionalProperties: false,
			required: ['integrationId', 'scopes'],
		},
		output: { $ref: 'IntegrationHasScopesPayload' },
	}),
	'integrations.intercomDelete': () => ({
		id: 'integrations.intercomDelete',
		kind: 'mutation',
		field: 'integrationIntercomDelete',
		document:
			'mutation IntegrationsIntercomDelete { integrationIntercomDelete { gitHub { lostRepositoryNames } integration { archivedAt createdAt creator { id name title } id organization { id name } service team { id key name } updatedAt } lastSyncId success } }',
		payload: true,
		input: { type: 'object', properties: {}, additionalProperties: false },
		output: { $ref: 'IntegrationPayload' },
	}),
	'integrations.list': () => ({
		id: 'integrations.list',
		kind: 'query',
		field: 'integrations',
		document:
			'query IntegrationsList($after: String, $before: String, $first: Int, $includeArchived: Boolean, $last: Int, $orderBy: PaginationOrderBy) { integrations(after: $after, before: $before, first: $first, includeArchived: $includeArchived, last: $last, orderBy: $orderBy) { nodes { archivedAt createdAt creator { id name title } id organization { id name } service team { id key name } updatedAt } pageInfo { endCursor hasNextPage hasPreviousPage startCursor } } }',
		connection: true,
		input: {
			type: 'object',
			properties: {
				after: {
					type: 'string',
					description:
						"Returns results after this cursor. Pair with `first` and the previous page's `endCursor` to fetch the next page. Keep the filters and ordering unchanged between pages. Cannot be combined with `last` or `before`.",
				},
				before: {
					type: 'string',
					description:
						'Returns results before this cursor. Pair with `last` to paginate backward, using a cursor returned by the same connection. Keep the filters and ordering unchanged between pages. Cannot be combined with `first` or `after`.',
				},
				first: {
					type: 'integer',
					description:
						'The maximum number of results to return, starting after `after` if supplied. Between 1 and 250. Defaults to 50 when neither `first` nor `last` is supplied. Cannot be combined with `last` or `before`.',
				},
				includeArchived: {
					type: 'boolean',
					description:
						'Includes archived resources alongside active ones. Defaults to false, which returns only active resources. This does not include deleted resources.',
				},
				last: {
					type: 'integer',
					description:
						'The maximum number of results to return, ending before `before` if supplied. Between 1 and 250. Cannot be combined with `first` or `after`.',
				},
				orderBy: {
					$ref: 'PaginationOrderBy',
					description:
						'Orders results by creation time or last meaningful update time. Defaults to `createdAt`. Results are newest first with `first` and oldest first with `last`; use the returned `endCursor` as `before` to continue backward. Cannot be combined with custom `sort` options on fields that support them.',
				},
			},
			additionalProperties: false,
		},
		output: { $ref: 'IntegrationConnection' },
	}),
	'integrations.listArchived': () => ({
		id: 'integrations.listArchived',
		kind: 'query',
		field: 'archivedIntegrations',
		document:
			'query IntegrationsListArchived { archivedIntegrations { archivedAt codeAccess enterpriseUrl externalOrgId id orgAvatarUrl orgLogin service } }',
		input: { type: 'object', properties: {}, additionalProperties: false },
		output: { type: 'array', items: { $ref: 'ArchivedIntegrationPayload' } },
	}),
	'integrations.refreshGoogleSheetsData': () => ({
		id: 'integrations.refreshGoogleSheetsData',
		kind: 'mutation',
		field: 'refreshGoogleSheetsData',
		document:
			'mutation IntegrationsRefreshGoogleSheetsData($id: String!, $type: String) { refreshGoogleSheetsData(id: $id, type: $type) { gitHub { lostRepositoryNames } integration { archivedAt createdAt creator { id name title } id organization { id name } service team { id key name } updatedAt } lastSyncId success } }',
		payload: true,
		input: {
			type: 'object',
			properties: {
				id: {
					type: 'string',
					description:
						'The identifier of the Google Sheets integration to update.',
				},
				type: {
					type: 'string',
					description:
						'Export type: issue, project, or initiative. Defaults to issue.',
				},
			},
			additionalProperties: false,
			required: ['id'],
		},
		output: { $ref: 'IntegrationPayload' },
	}),
	'integrations.request': () => ({
		id: 'integrations.request',
		kind: 'mutation',
		field: 'integrationRequest',
		document:
			'mutation IntegrationsRequest($input: IntegrationRequestInput!) { integrationRequest(input: $input) { success } }',
		payload: true,
		input: {
			type: 'object',
			properties: {
				input: {
					$ref: 'IntegrationRequestInput',
					description: 'Integration request details.',
				},
			},
			additionalProperties: false,
			required: ['input'],
		},
		output: { $ref: 'IntegrationRequestPayload' },
	}),
	'integrations.slackOrAsksUpdateSlackTeamName': () => ({
		id: 'integrations.slackOrAsksUpdateSlackTeamName',
		kind: 'mutation',
		field: 'integrationSlackOrAsksUpdateSlackTeamName',
		document:
			'mutation IntegrationsSlackOrAsksUpdateSlackTeamName($integrationId: String!) { integrationSlackOrAsksUpdateSlackTeamName(integrationId: $integrationId) { name success } }',
		payload: true,
		input: {
			type: 'object',
			properties: {
				integrationId: { type: 'string', description: 'The integration ID.' },
			},
			additionalProperties: false,
			required: ['integrationId'],
		},
		output: { $ref: 'IntegrationSlackWorkspaceNamePayload' },
	}),
	'integrations.verifyGitHubEnterpriseServerInstallation': () => ({
		id: 'integrations.verifyGitHubEnterpriseServerInstallation',
		kind: 'query',
		field: 'verifyGitHubEnterpriseServerInstallation',
		document:
			'query IntegrationsVerifyGitHubEnterpriseServerInstallation($integrationId: String!) { verifyGitHubEnterpriseServerInstallation(integrationId: $integrationId) { success } }',
		payload: true,
		input: {
			type: 'object',
			properties: {
				integrationId: { type: 'string', description: 'The integration ID.' },
			},
			additionalProperties: false,
			required: ['integrationId'],
		},
		output: { $ref: 'GitHubEnterpriseServerInstallVerificationPayload' },
	}),
	'integrationsSettings.create': () => ({
		id: 'integrationsSettings.create',
		kind: 'mutation',
		field: 'integrationsSettingsCreate',
		document:
			'mutation IntegrationsSettingsCreate($input: IntegrationsSettingsCreateInput!) { integrationsSettingsCreate(input: $input) { integrationsSettings { archivedAt contextViewType createdAt id initiative { id name } microsoftTeamsProjectUpdateCreated project { id name } slackInitiativeCommentCreated slackInitiativeUpdateCreated slackIssueAddedToTriage slackIssueAddedToView slackIssueNewComment slackIssueSlaBreached slackIssueSlaHighRisk slackIssueStatusChangedAll slackIssueStatusChangedDone slackProjectCommentCreated slackProjectUpdateCreated slackProjectUpdateCreatedToTeam slackProjectUpdateCreatedToWorkspace team { id key name } updatedAt } lastSyncId success } }',
		payload: true,
		input: {
			type: 'object',
			properties: {
				input: {
					$ref: 'IntegrationsSettingsCreateInput',
					description: 'The settings to create.',
				},
			},
			additionalProperties: false,
			required: ['input'],
		},
		output: { $ref: 'IntegrationsSettingsPayload' },
	}),
	'integrationsSettings.get': () => ({
		id: 'integrationsSettings.get',
		kind: 'query',
		field: 'integrationsSettings',
		document:
			'query IntegrationsSettingsGet($id: String!) { integrationsSettings(id: $id) { archivedAt contextViewType createdAt id initiative { id name } microsoftTeamsProjectUpdateCreated project { id name } slackInitiativeCommentCreated slackInitiativeUpdateCreated slackIssueAddedToTriage slackIssueAddedToView slackIssueNewComment slackIssueSlaBreached slackIssueSlaHighRisk slackIssueStatusChangedAll slackIssueStatusChangedDone slackProjectCommentCreated slackProjectUpdateCreated slackProjectUpdateCreatedToTeam slackProjectUpdateCreatedToWorkspace team { id key name } updatedAt } }',
		input: {
			type: 'object',
			properties: {
				id: {
					type: 'string',
					description:
						'The identifier of the integration settings to retrieve.',
				},
			},
			additionalProperties: false,
			required: ['id'],
		},
		output: { $ref: 'IntegrationsSettings' },
	}),
	'integrationsSettings.update': () => ({
		id: 'integrationsSettings.update',
		kind: 'mutation',
		field: 'integrationsSettingsUpdate',
		document:
			'mutation IntegrationsSettingsUpdate($id: String!, $input: IntegrationsSettingsUpdateInput!) { integrationsSettingsUpdate(id: $id, input: $input) { integrationsSettings { archivedAt contextViewType createdAt id initiative { id name } microsoftTeamsProjectUpdateCreated project { id name } slackInitiativeCommentCreated slackInitiativeUpdateCreated slackIssueAddedToTriage slackIssueAddedToView slackIssueNewComment slackIssueSlaBreached slackIssueSlaHighRisk slackIssueStatusChangedAll slackIssueStatusChangedDone slackProjectCommentCreated slackProjectUpdateCreated slackProjectUpdateCreatedToTeam slackProjectUpdateCreatedToWorkspace team { id key name } updatedAt } lastSyncId success } }',
		payload: true,
		input: {
			type: 'object',
			properties: {
				id: {
					type: 'string',
					description: 'The identifier of the settings to update.',
				},
				input: {
					$ref: 'IntegrationsSettingsUpdateInput',
					description: 'A settings object to update the settings with.',
				},
			},
			additionalProperties: false,
			required: ['id', 'input'],
		},
		output: { $ref: 'IntegrationsSettingsPayload' },
	}),
	'issueImports.checkCsv': () => ({
		id: 'issueImports.checkCsv',
		kind: 'query',
		field: 'issueImportCheckCSV',
		document:
			'query IssueImportsCheckCsv($csvUrl: String!, $service: String!) { issueImportCheckCSV(csvUrl: $csvUrl, service: $service) { success } }',
		payload: true,
		input: {
			type: 'object',
			properties: {
				csvUrl: {
					type: 'string',
					description:
						'Asset URL of a CSV uploaded to this workspace’s import storage.',
				},
				service: {
					type: 'string',
					description: 'CSV source service. Only jira is supported.',
				},
			},
			additionalProperties: false,
			required: ['csvUrl', 'service'],
		},
		output: { $ref: 'IssueImportCheckPayload' },
	}),
	'issueImports.checkJql': () => ({
		id: 'issueImports.checkJql',
		kind: 'query',
		field: 'issueImportJqlCheck',
		document:
			'query IssueImportsCheckJql($jiraEmail: String!, $jiraHostname: String!, $jiraProject: String!, $jiraToken: String!, $jql: String!) { issueImportJqlCheck(jiraEmail: $jiraEmail, jiraHostname: $jiraHostname, jiraProject: $jiraProject, jiraToken: $jiraToken, jql: $jql) { count error success } }',
		payload: true,
		input: {
			type: 'object',
			properties: {
				jiraEmail: { type: 'string', description: 'Jira user account email.' },
				jiraHostname: {
					type: 'string',
					description: 'Jira installation or cloud hostname.',
				},
				jiraProject: {
					type: 'string',
					description:
						'Jira project key to use as the base filter of the query.',
				},
				jiraToken: {
					type: 'string',
					description: 'Jira personal access token to access Jira REST API.',
				},
				jql: { type: 'string', description: 'The JQL query to validate.' },
			},
			additionalProperties: false,
			required: [
				'jiraEmail',
				'jiraHostname',
				'jiraProject',
				'jiraToken',
				'jql',
			],
		},
		output: { $ref: 'IssueImportJqlCheckPayload' },
	}),
	'issueImports.checkSync': () => ({
		id: 'issueImports.checkSync',
		kind: 'query',
		field: 'issueImportCheckSync',
		document:
			'query IssueImportsCheckSync($issueImportId: String!) { issueImportCheckSync(issueImportId: $issueImportId) { canSync error } }',
		input: {
			type: 'object',
			properties: {
				issueImportId: {
					type: 'string',
					description:
						'The ID of the issue import for which to check sync eligibility',
				},
			},
			additionalProperties: false,
			required: ['issueImportId'],
		},
		output: { $ref: 'IssueImportSyncCheckPayload' },
	}),
	'issueImports.createAsana': () => ({
		id: 'issueImports.createAsana',
		kind: 'mutation',
		field: 'issueImportCreateAsana',
		document:
			'mutation IssueImportsCreateAsana($asanaProjectNames: [String!], $asanaTeamName: String!, $asanaToken: String!, $id: String, $includeClosedIssues: Boolean, $instantProcess: Boolean, $teamId: String, $teamName: String) { issueImportCreateAsana(asanaProjectNames: $asanaProjectNames, asanaTeamName: $asanaTeamName, asanaToken: $asanaToken, id: $id, includeClosedIssues: $includeClosedIssues, instantProcess: $instantProcess, teamId: $teamId, teamName: $teamName) { issueImport { archivedAt createdAt creatorId csvFileUrl displayName error errorMetadata id mapping progress service serviceMetadata status teamName updatedAt } lastSyncId success } }',
		payload: true,
		input: {
			type: 'object',
			properties: {
				asanaProjectNames: {
					type: 'array',
					items: { type: 'string' },
					description:
						'Names of Asana projects in the team. When set, only tasks from these projects are imported. When empty, all projects are imported.',
				},
				asanaTeamName: {
					type: 'string',
					description: 'Name of the source Asana team.',
				},
				asanaToken: {
					type: 'string',
					description: 'Asana token to fetch information from the Asana API.',
				},
				id: {
					type: 'string',
					description:
						'ID of issue import. If not provided it will be generated.',
				},
				includeClosedIssues: {
					type: 'boolean',
					description:
						'Include completed Asana tasks when fetching source data.',
				},
				instantProcess: {
					type: 'boolean',
					description:
						'Start creating Linear records after fetching source data, using default mappings. Defaults to false, allowing mappings to be reviewed first.',
				},
				teamId: {
					type: 'string',
					description:
						'UUID of an existing destination team. Provide either teamId or teamName.',
				},
				teamName: {
					type: 'string',
					description:
						'Name of a new destination team. Provide either teamId or teamName.',
				},
			},
			additionalProperties: false,
			required: ['asanaTeamName', 'asanaToken'],
		},
		output: { $ref: 'IssueImportPayload' },
	}),
	'issueImports.createClubhouse': () => ({
		id: 'issueImports.createClubhouse',
		kind: 'mutation',
		field: 'issueImportCreateClubhouse',
		document:
			'mutation IssueImportsCreateClubhouse($clubhouseGroupName: String!, $clubhouseToken: String!, $id: String, $includeClosedIssues: Boolean, $instantProcess: Boolean, $teamId: String, $teamName: String) { issueImportCreateClubhouse(clubhouseGroupName: $clubhouseGroupName, clubhouseToken: $clubhouseToken, id: $id, includeClosedIssues: $includeClosedIssues, instantProcess: $instantProcess, teamId: $teamId, teamName: $teamName) { issueImport { archivedAt createdAt creatorId csvFileUrl displayName error errorMetadata id mapping progress service serviceMetadata status teamName updatedAt } lastSyncId success } }',
		payload: true,
		input: {
			type: 'object',
			properties: {
				clubhouseGroupName: {
					type: 'string',
					description: 'Name of the source Shortcut group.',
				},
				clubhouseToken: {
					type: 'string',
					description:
						'Shortcut (formerly Clubhouse) token to fetch information from the Clubhouse API.',
				},
				id: {
					type: 'string',
					description:
						'ID of issue import. If not provided it will be generated.',
				},
				includeClosedIssues: {
					type: 'boolean',
					description:
						'Include completed Shortcut stories when fetching source data.',
				},
				instantProcess: {
					type: 'boolean',
					description:
						'Start creating Linear records after fetching source data, using default mappings. Defaults to false, allowing mappings to be reviewed first.',
				},
				teamId: {
					type: 'string',
					description:
						'UUID of an existing destination team. Provide either teamId or teamName.',
				},
				teamName: {
					type: 'string',
					description:
						'Name of a new destination team. Provide either teamId or teamName.',
				},
			},
			additionalProperties: false,
			required: ['clubhouseGroupName', 'clubhouseToken'],
		},
		output: { $ref: 'IssueImportPayload' },
	}),
	'issueImports.createCsvJira': () => ({
		id: 'issueImports.createCsvJira',
		kind: 'mutation',
		field: 'issueImportCreateCSVJira',
		document:
			'mutation IssueImportsCreateCsvJira($csvUrl: String!, $jiraEmail: String, $jiraHostname: String, $jiraToken: String, $teamId: String, $teamName: String) { issueImportCreateCSVJira(csvUrl: $csvUrl, jiraEmail: $jiraEmail, jiraHostname: $jiraHostname, jiraToken: $jiraToken, teamId: $teamId, teamName: $teamName) { issueImport { archivedAt createdAt creatorId csvFileUrl displayName error errorMetadata id mapping progress service serviceMetadata status teamName updatedAt } lastSyncId success } }',
		payload: true,
		input: {
			type: 'object',
			properties: {
				csvUrl: {
					type: 'string',
					description:
						'Asset URL of a Jira CSV uploaded to this workspace’s import storage.',
				},
				jiraEmail: { type: 'string', description: 'Jira user account email.' },
				jiraHostname: {
					type: 'string',
					description: 'Jira installation or cloud hostname.',
				},
				jiraToken: {
					type: 'string',
					description: 'Jira personal access token to access Jira REST API.',
				},
				teamId: {
					type: 'string',
					description:
						'UUID of an existing destination team. To create a team, omit this and provide teamName.',
				},
				teamName: {
					type: 'string',
					description:
						'Name of a new destination team. Cannot be combined with teamId.',
				},
			},
			additionalProperties: false,
			required: ['csvUrl'],
		},
		output: { $ref: 'IssueImportPayload' },
	}),
	'issueImports.createGithub': () => ({
		id: 'issueImports.createGithub',
		kind: 'mutation',
		field: 'issueImportCreateGithub',
		document:
			'mutation IssueImportsCreateGithub($githubLabels: [String!], $githubRepoIds: [Int!], $includeClosedIssues: Boolean, $instantProcess: Boolean, $teamId: String, $teamName: String) { issueImportCreateGithub(githubLabels: $githubLabels, githubRepoIds: $githubRepoIds, includeClosedIssues: $includeClosedIssues, instantProcess: $instantProcess, teamId: $teamId, teamName: $teamName) { issueImport { archivedAt createdAt creatorId csvFileUrl displayName error errorMetadata id mapping progress service serviceMetadata status teamName updatedAt } lastSyncId success } }',
		payload: true,
		input: {
			type: 'object',
			properties: {
				githubLabels: {
					type: 'array',
					items: { type: 'string' },
					description:
						'GitHub label names to use when filtering the imported issues. Omit or send an empty list to import without a label filter.',
				},
				githubRepoIds: {
					type: 'array',
					items: { type: 'integer' },
					description:
						'Numeric GitHub repository IDs to import. The workspace must have import access to these repositories.',
				},
				includeClosedIssues: {
					type: 'boolean',
					description:
						'Include closed GitHub issues when fetching source data.',
				},
				instantProcess: {
					type: 'boolean',
					description:
						'Start creating Linear records after fetching source data, using default mappings. Defaults to false, allowing mappings to be reviewed first.',
				},
				teamId: {
					type: 'string',
					description:
						'UUID of an existing destination team. Provide either teamId or teamName.',
				},
				teamName: {
					type: 'string',
					description:
						'Name of a new destination team. Provide either teamId or teamName.',
				},
			},
			additionalProperties: false,
		},
		output: { $ref: 'IssueImportPayload' },
	}),
	'issueImports.createJira': () => ({
		id: 'issueImports.createJira',
		kind: 'mutation',
		field: 'issueImportCreateJira',
		document:
			'mutation IssueImportsCreateJira($id: String, $includeClosedIssues: Boolean, $instantProcess: Boolean, $jiraEmail: String!, $jiraHostname: String!, $jiraProject: String!, $jiraToken: String!, $jql: String, $teamId: String, $teamName: String) { issueImportCreateJira(id: $id, includeClosedIssues: $includeClosedIssues, instantProcess: $instantProcess, jiraEmail: $jiraEmail, jiraHostname: $jiraHostname, jiraProject: $jiraProject, jiraToken: $jiraToken, jql: $jql, teamId: $teamId, teamName: $teamName) { issueImport { archivedAt createdAt creatorId csvFileUrl displayName error errorMetadata id mapping progress service serviceMetadata status teamName updatedAt } lastSyncId success } }',
		payload: true,
		input: {
			type: 'object',
			properties: {
				id: {
					type: 'string',
					description:
						'ID of issue import. If not provided it will be generated.',
				},
				includeClosedIssues: {
					type: 'boolean',
					description: 'Include closed Jira issues when fetching source data.',
				},
				instantProcess: {
					type: 'boolean',
					description:
						'Start creating Linear records after fetching source data, using default mappings. Defaults to false, allowing mappings to be reviewed first.',
				},
				jiraEmail: { type: 'string', description: 'Jira user account email.' },
				jiraHostname: {
					type: 'string',
					description: 'Jira installation or cloud hostname.',
				},
				jiraProject: {
					type: 'string',
					description: 'Jira project key from which we will import data.',
				},
				jiraToken: {
					type: 'string',
					description: 'Jira personal access token to access Jira REST API.',
				},
				jql: {
					type: 'string',
					description:
						'Additional JQL conditions within jiraProject. The project restriction is always applied.',
				},
				teamId: {
					type: 'string',
					description:
						'UUID of an existing destination team. Provide either teamId or teamName.',
				},
				teamName: {
					type: 'string',
					description:
						'Name of a new destination team. Provide either teamId or teamName.',
				},
			},
			additionalProperties: false,
			required: ['jiraEmail', 'jiraHostname', 'jiraProject', 'jiraToken'],
		},
		output: { $ref: 'IssueImportPayload' },
	}),
	'issueImports.delete': () => ({
		id: 'issueImports.delete',
		kind: 'mutation',
		field: 'issueImportDelete',
		document:
			'mutation IssueImportsDelete($issueImportId: String!) { issueImportDelete(issueImportId: $issueImportId) { issueImport { archivedAt createdAt creatorId csvFileUrl displayName error errorMetadata id mapping progress service serviceMetadata status teamName updatedAt } lastSyncId success } }',
		payload: true,
		input: {
			type: 'object',
			properties: {
				issueImportId: {
					type: 'string',
					description: 'ID of the issue import to delete.',
				},
			},
			additionalProperties: false,
			required: ['issueImportId'],
		},
		output: { $ref: 'IssueImportDeletePayload' },
	}),
	'issueImports.process': () => ({
		id: 'issueImports.process',
		kind: 'mutation',
		field: 'issueImportProcess',
		document:
			'mutation IssueImportsProcess($issueImportId: String!, $mapping: JSONObject!) { issueImportProcess(issueImportId: $issueImportId, mapping: $mapping) { issueImport { archivedAt createdAt creatorId csvFileUrl displayName error errorMetadata id mapping progress service serviceMetadata status teamName updatedAt } lastSyncId success } }',
		payload: true,
		input: {
			type: 'object',
			properties: {
				issueImportId: {
					type: 'string',
					description: "ID of the issue import which we're going to process.",
				},
				mapping: {
					type: ['object', 'array', 'string', 'number', 'boolean'],
					description:
						'The mapping configuration to use for processing the import.',
				},
			},
			additionalProperties: false,
			required: ['issueImportId', 'mapping'],
		},
		output: { $ref: 'IssueImportPayload' },
	}),
	'issueImports.update': () => ({
		id: 'issueImports.update',
		kind: 'mutation',
		field: 'issueImportUpdate',
		document:
			'mutation IssueImportsUpdate($id: String!, $input: IssueImportUpdateInput!) { issueImportUpdate(id: $id, input: $input) { issueImport { archivedAt createdAt creatorId csvFileUrl displayName error errorMetadata id mapping progress service serviceMetadata status teamName updatedAt } lastSyncId success } }',
		payload: true,
		input: {
			type: 'object',
			properties: {
				id: {
					type: 'string',
					description: 'The identifier of the issue import.',
				},
				input: {
					$ref: 'IssueImportUpdateInput',
					description: 'The properties of the issue import to update.',
				},
			},
			additionalProperties: false,
			required: ['id', 'input'],
		},
		output: { $ref: 'IssueImportPayload' },
	}),
	'issueLabels.create': () => ({
		id: 'issueLabels.create',
		kind: 'mutation',
		field: 'issueLabelCreate',
		document:
			'mutation IssueLabelsCreate($input: IssueLabelCreateInput!, $replaceTeamLabels: Boolean) { issueLabelCreate(input: $input, replaceTeamLabels: $replaceTeamLabels) { issueLabel { archivedAt color createdAt creator { id name title } description groupType id inheritedFrom { id name } isGroup lastAppliedAt name parent { id name } retiredBy { id name title } team { id key name } updatedAt } lastSyncId success } }',
		payload: true,
		input: {
			type: 'object',
			properties: {
				input: {
					$ref: 'IssueLabelCreateInput',
					description: 'The issue label to create.',
				},
				replaceTeamLabels: {
					type: 'boolean',
					description:
						'Whether to replace all team-specific labels with the same name with this newly created workspace label (default: false).',
				},
			},
			additionalProperties: false,
			required: ['input'],
		},
		output: { $ref: 'IssueLabelPayload' },
	}),
	'issueLabels.delete': () => ({
		id: 'issueLabels.delete',
		kind: 'mutation',
		field: 'issueLabelDelete',
		document:
			'mutation IssueLabelsDelete($id: String!) { issueLabelDelete(id: $id) { entityId lastSyncId success } }',
		payload: true,
		input: {
			type: 'object',
			properties: {
				id: {
					type: 'string',
					description: 'The identifier of the label to delete.',
				},
			},
			additionalProperties: false,
			required: ['id'],
		},
		output: { $ref: 'DeletePayload' },
	}),
	'issueLabels.get': () => ({
		id: 'issueLabels.get',
		kind: 'query',
		field: 'issueLabel',
		document:
			'query IssueLabelsGet($id: String!) { issueLabel(id: $id) { archivedAt color createdAt creator { id name title } description groupType id inheritedFrom { id name } isGroup lastAppliedAt name parent { id name } retiredBy { id name title } team { id key name } updatedAt } }',
		input: {
			type: 'object',
			properties: {
				id: {
					type: 'string',
					description: 'The identifier of the label to retrieve.',
				},
			},
			additionalProperties: false,
			required: ['id'],
		},
		output: { $ref: 'IssueLabel' },
	}),
	'issueLabels.restore': () => ({
		id: 'issueLabels.restore',
		kind: 'mutation',
		field: 'issueLabelRestore',
		document:
			'mutation IssueLabelsRestore($id: String!) { issueLabelRestore(id: $id) { issueLabel { archivedAt color createdAt creator { id name title } description groupType id inheritedFrom { id name } isGroup lastAppliedAt name parent { id name } retiredBy { id name title } team { id key name } updatedAt } lastSyncId success } }',
		payload: true,
		input: {
			type: 'object',
			properties: {
				id: {
					type: 'string',
					description: 'The identifier of the label to restore.',
				},
			},
			additionalProperties: false,
			required: ['id'],
		},
		output: { $ref: 'IssueLabelPayload' },
	}),
	'issueLabels.retire': () => ({
		id: 'issueLabels.retire',
		kind: 'mutation',
		field: 'issueLabelRetire',
		document:
			'mutation IssueLabelsRetire($id: String!) { issueLabelRetire(id: $id) { issueLabel { archivedAt color createdAt creator { id name title } description groupType id inheritedFrom { id name } isGroup lastAppliedAt name parent { id name } retiredBy { id name title } team { id key name } updatedAt } lastSyncId success } }',
		payload: true,
		input: {
			type: 'object',
			properties: {
				id: {
					type: 'string',
					description: 'The identifier of the label to retire.',
				},
			},
			additionalProperties: false,
			required: ['id'],
		},
		output: { $ref: 'IssueLabelPayload' },
	}),
	'issueLabels.update': () => ({
		id: 'issueLabels.update',
		kind: 'mutation',
		field: 'issueLabelUpdate',
		document:
			'mutation IssueLabelsUpdate($id: String!, $input: IssueLabelUpdateInput!, $replaceTeamLabels: Boolean) { issueLabelUpdate(id: $id, input: $input, replaceTeamLabels: $replaceTeamLabels) { issueLabel { archivedAt color createdAt creator { id name title } description groupType id inheritedFrom { id name } isGroup lastAppliedAt name parent { id name } retiredBy { id name title } team { id key name } updatedAt } lastSyncId success } }',
		payload: true,
		input: {
			type: 'object',
			properties: {
				id: {
					type: 'string',
					description: 'The identifier of the label to update.',
				},
				input: {
					$ref: 'IssueLabelUpdateInput',
					description: 'A partial label object to update.',
				},
				replaceTeamLabels: {
					type: 'boolean',
					description:
						'Whether to replace all team-specific labels with the same name with this updated workspace label (default: false).',
				},
			},
			additionalProperties: false,
			required: ['id', 'input'],
		},
		output: { $ref: 'IssueLabelPayload' },
	}),
	'issueRelations.delete': () => ({
		id: 'issueRelations.delete',
		kind: 'mutation',
		field: 'issueRelationDelete',
		document:
			'mutation IssueRelationsDelete($id: String!) { issueRelationDelete(id: $id) { entityId lastSyncId success } }',
		payload: true,
		input: {
			type: 'object',
			properties: {
				id: {
					type: 'string',
					description: 'The identifier of the issue relation to delete.',
				},
			},
			additionalProperties: false,
			required: ['id'],
		},
		output: { $ref: 'DeletePayload' },
	}),
	'issueRelations.get': () => ({
		id: 'issueRelations.get',
		kind: 'query',
		field: 'issueRelation',
		document:
			'query IssueRelationsGet($id: String!) { issueRelation(id: $id) { archivedAt createdAt id issue { id identifier title } relatedIssue { id identifier title } type updatedAt } }',
		input: {
			type: 'object',
			properties: {
				id: {
					type: 'string',
					description: 'The identifier of the issue relation to retrieve.',
				},
			},
			additionalProperties: false,
			required: ['id'],
		},
		output: { $ref: 'IssueRelation' },
	}),
	'issueRelations.listAll': () => ({
		id: 'issueRelations.listAll',
		kind: 'query',
		field: 'issueRelations',
		document:
			'query IssueRelationsListAll($after: String, $before: String, $first: Int, $includeArchived: Boolean, $last: Int, $orderBy: PaginationOrderBy) { issueRelations(after: $after, before: $before, first: $first, includeArchived: $includeArchived, last: $last, orderBy: $orderBy) { nodes { archivedAt createdAt id issue { id identifier title } relatedIssue { id identifier title } type updatedAt } pageInfo { endCursor hasNextPage hasPreviousPage startCursor } } }',
		connection: true,
		input: {
			type: 'object',
			properties: {
				after: {
					type: 'string',
					description:
						"Returns results after this cursor. Pair with `first` and the previous page's `endCursor` to fetch the next page. Keep the filters and ordering unchanged between pages. Cannot be combined with `last` or `before`.",
				},
				before: {
					type: 'string',
					description:
						'Returns results before this cursor. Pair with `last` to paginate backward, using a cursor returned by the same connection. Keep the filters and ordering unchanged between pages. Cannot be combined with `first` or `after`.',
				},
				first: {
					type: 'integer',
					description:
						'The maximum number of results to return, starting after `after` if supplied. Between 1 and 250. Defaults to 50 when neither `first` nor `last` is supplied. Cannot be combined with `last` or `before`.',
				},
				includeArchived: {
					type: 'boolean',
					description:
						'Includes archived resources alongside active ones. Defaults to false, which returns only active resources. This does not include deleted resources.',
				},
				last: {
					type: 'integer',
					description:
						'The maximum number of results to return, ending before `before` if supplied. Between 1 and 250. Cannot be combined with `first` or `after`.',
				},
				orderBy: {
					$ref: 'PaginationOrderBy',
					description:
						'Orders results by creation time or last meaningful update time. Defaults to `createdAt`. Results are newest first with `first` and oldest first with `last`; use the returned `endCursor` as `before` to continue backward. Cannot be combined with custom `sort` options on fields that support them.',
				},
			},
			additionalProperties: false,
		},
		output: { $ref: 'IssueRelationConnection' },
	}),
	'issueRelations.update': () => ({
		id: 'issueRelations.update',
		kind: 'mutation',
		field: 'issueRelationUpdate',
		document:
			'mutation IssueRelationsUpdate($id: String!, $input: IssueRelationUpdateInput!) { issueRelationUpdate(id: $id, input: $input) { issueRelation { archivedAt createdAt id issue { id identifier title } relatedIssue { id identifier title } type updatedAt } lastSyncId success } }',
		payload: true,
		input: {
			type: 'object',
			properties: {
				id: {
					type: 'string',
					description: 'The identifier of the issue relation to update.',
				},
				input: {
					$ref: 'IssueRelationUpdateInput',
					description: 'The properties of the issue relation to update.',
				},
			},
			additionalProperties: false,
			required: ['id', 'input'],
		},
		output: { $ref: 'IssueRelationPayload' },
	}),
	'issueToReleases.create': () => ({
		id: 'issueToReleases.create',
		kind: 'mutation',
		field: 'issueToReleaseCreate',
		document:
			'mutation IssueToReleasesCreate($input: IssueToReleaseCreateInput!) { issueToReleaseCreate(input: $input) { issueToRelease { archivedAt createdAt id issue { id identifier title } release { id name } updatedAt } lastSyncId success } }',
		payload: true,
		input: {
			type: 'object',
			properties: {
				input: {
					$ref: 'IssueToReleaseCreateInput',
					description: 'The properties of the issueToRelease to create.',
				},
			},
			additionalProperties: false,
			required: ['input'],
		},
		output: { $ref: 'IssueToReleasePayload' },
	}),
	'issueToReleases.delete': () => ({
		id: 'issueToReleases.delete',
		kind: 'mutation',
		field: 'issueToReleaseDelete',
		document:
			'mutation IssueToReleasesDelete($id: String!) { issueToReleaseDelete(id: $id) { entityId lastSyncId success } }',
		payload: true,
		input: {
			type: 'object',
			properties: {
				id: {
					type: 'string',
					description:
						'The identifier of the issue-to-release association to delete.',
				},
			},
			additionalProperties: false,
			required: ['id'],
		},
		output: { $ref: 'DeletePayload' },
	}),
	'issueToReleases.deleteByIssueAndRelease': () => ({
		id: 'issueToReleases.deleteByIssueAndRelease',
		kind: 'mutation',
		field: 'issueToReleaseDeleteByIssueAndRelease',
		document:
			'mutation IssueToReleasesDeleteByIssueAndRelease($issueId: String!, $releaseId: String!) { issueToReleaseDeleteByIssueAndRelease(issueId: $issueId, releaseId: $releaseId) { entityId lastSyncId success } }',
		payload: true,
		input: {
			type: 'object',
			properties: {
				issueId: {
					type: 'string',
					description:
						"The identifier of the issue. Can be a UUID or issue identifier (e.g., 'LIN-123').",
				},
				releaseId: {
					type: 'string',
					description: 'The identifier of the release.',
				},
			},
			additionalProperties: false,
			required: ['issueId', 'releaseId'],
		},
		output: { $ref: 'DeletePayload' },
	}),
	'issueToReleases.get': () => ({
		id: 'issueToReleases.get',
		kind: 'query',
		field: 'issueToRelease',
		document:
			'query IssueToReleasesGet($id: String!) { issueToRelease(id: $id) { archivedAt createdAt id issue { id identifier title } release { id name } updatedAt } }',
		input: {
			type: 'object',
			properties: {
				id: {
					type: 'string',
					description:
						'The identifier of the issue-to-release association to retrieve.',
				},
			},
			additionalProperties: false,
			required: ['id'],
		},
		output: { $ref: 'IssueToRelease' },
	}),
	'issueToReleases.list': () => ({
		id: 'issueToReleases.list',
		kind: 'query',
		field: 'issueToReleases',
		document:
			'query IssueToReleasesList($after: String, $before: String, $first: Int, $includeArchived: Boolean, $last: Int, $orderBy: PaginationOrderBy) { issueToReleases(after: $after, before: $before, first: $first, includeArchived: $includeArchived, last: $last, orderBy: $orderBy) { nodes { archivedAt createdAt id issue { id identifier title } release { id name } updatedAt } pageInfo { endCursor hasNextPage hasPreviousPage startCursor } } }',
		connection: true,
		input: {
			type: 'object',
			properties: {
				after: {
					type: 'string',
					description:
						"Returns results after this cursor. Pair with `first` and the previous page's `endCursor` to fetch the next page. Keep the filters and ordering unchanged between pages. Cannot be combined with `last` or `before`.",
				},
				before: {
					type: 'string',
					description:
						'Returns results before this cursor. Pair with `last` to paginate backward, using a cursor returned by the same connection. Keep the filters and ordering unchanged between pages. Cannot be combined with `first` or `after`.',
				},
				first: {
					type: 'integer',
					description:
						'The maximum number of results to return, starting after `after` if supplied. Between 1 and 250. Defaults to 50 when neither `first` nor `last` is supplied. Cannot be combined with `last` or `before`.',
				},
				includeArchived: {
					type: 'boolean',
					description:
						'Includes archived resources alongside active ones. Defaults to false, which returns only active resources. This does not include deleted resources.',
				},
				last: {
					type: 'integer',
					description:
						'The maximum number of results to return, ending before `before` if supplied. Between 1 and 250. Cannot be combined with `first` or `after`.',
				},
				orderBy: {
					$ref: 'PaginationOrderBy',
					description:
						'Orders results by creation time or last meaningful update time. Defaults to `createdAt`. Results are newest first with `first` and oldest first with `last`; use the returned `endCursor` as `before` to continue backward. Cannot be combined with custom `sort` options on fields that support them.',
				},
			},
			additionalProperties: false,
		},
		output: { $ref: 'IssueToReleaseConnection' },
	}),
	'issues.addLabel': () => ({
		id: 'issues.addLabel',
		kind: 'mutation',
		field: 'issueAddLabel',
		document:
			'mutation IssuesAddLabel($id: String!, $labelId: String!) { issueAddLabel(id: $id, labelId: $labelId) { issue { addedToCycleAt addedToProjectAt addedToTeamAt archivedAt asksExternalUserRequester { id name } asksRequester { id name title } assignee { id name title } autoArchivedAt autoClosedAt botActor { id name } branchName canceledAt completedAt createdAt creator { id name title } customerTicketCount cycle { id name } delegate { id name title } description documentContent { id } dueDate estimate externalUserCreator { id name } favorite { id } id identifier inheritsSharedAccess integrationSourceType labelIds lastAppliedTemplate { id name } number parent { id identifier title } previousIdentifiers priority priorityLabel prioritySortOrder project { id name } projectMilestone { id name } reactionData reactions { id } recurringIssueTemplate { id name } sharedAccess { disallowedIssueFields isShared sharedWithCount viewerHasOnlySharedAccess } slaBreachesAt slaHighRiskAt slaMediumRiskAt slaStartedAt slaType snoozedBy { id name title } snoozedUntilAt sortOrder sourceComment { id } startedAt startedTriageAt state { id name } subIssueSortOrder syncedWith { id } team { id key name } title trashed triagedAt updatedAt url } lastSyncId success } }',
		payload: true,
		input: {
			type: 'object',
			properties: {
				id: {
					type: 'string',
					description: 'The identifier of the issue to add the label to.',
				},
				labelId: {
					type: 'string',
					description: 'The identifier of the label to add.',
				},
			},
			additionalProperties: false,
			required: ['id', 'labelId'],
		},
		output: { $ref: 'IssuePayload' },
	}),
	'issues.archive': () => ({
		id: 'issues.archive',
		kind: 'mutation',
		field: 'issueArchive',
		document:
			'mutation IssuesArchive($id: String!, $trash: Boolean) { issueArchive(id: $id, trash: $trash) { entity { addedToCycleAt addedToProjectAt addedToTeamAt archivedAt asksExternalUserRequester { id name } asksRequester { id name title } assignee { id name title } autoArchivedAt autoClosedAt botActor { id name } branchName canceledAt completedAt createdAt creator { id name title } customerTicketCount cycle { id name } delegate { id name title } description documentContent { id } dueDate estimate externalUserCreator { id name } favorite { id } id identifier inheritsSharedAccess integrationSourceType labelIds lastAppliedTemplate { id name } number parent { id identifier title } previousIdentifiers priority priorityLabel prioritySortOrder project { id name } projectMilestone { id name } reactionData reactions { id } recurringIssueTemplate { id name } sharedAccess { disallowedIssueFields isShared sharedWithCount viewerHasOnlySharedAccess } slaBreachesAt slaHighRiskAt slaMediumRiskAt slaStartedAt slaType snoozedBy { id name title } snoozedUntilAt sortOrder sourceComment { id } startedAt startedTriageAt state { id name } subIssueSortOrder syncedWith { id } team { id key name } title trashed triagedAt updatedAt url } lastSyncId success } }',
		payload: true,
		input: {
			type: 'object',
			properties: {
				id: {
					type: 'string',
					description: 'The identifier of the issue to archive.',
				},
				trash: {
					type: 'boolean',
					description: 'Whether to trash the issue and its sub-issues.',
				},
			},
			additionalProperties: false,
			required: ['id'],
		},
		output: { $ref: 'IssueArchivePayload' },
	}),
	'issues.batchCreate': () => ({
		id: 'issues.batchCreate',
		kind: 'mutation',
		field: 'issueBatchCreate',
		document:
			'mutation IssuesBatchCreate($input: IssueBatchCreateInput!) { issueBatchCreate(input: $input) { issues { addedToCycleAt addedToProjectAt addedToTeamAt archivedAt asksExternalUserRequester { id name } asksRequester { id name title } assignee { id name title } autoArchivedAt autoClosedAt botActor { id name } branchName canceledAt completedAt createdAt creator { id name title } customerTicketCount cycle { id name } delegate { id name title } description documentContent { id } dueDate estimate externalUserCreator { id name } favorite { id } id identifier inheritsSharedAccess integrationSourceType labelIds lastAppliedTemplate { id name } number parent { id identifier title } previousIdentifiers priority priorityLabel prioritySortOrder project { id name } projectMilestone { id name } reactionData reactions { id } recurringIssueTemplate { id name } sharedAccess { disallowedIssueFields isShared sharedWithCount viewerHasOnlySharedAccess } slaBreachesAt slaHighRiskAt slaMediumRiskAt slaStartedAt slaType snoozedBy { id name title } snoozedUntilAt sortOrder sourceComment { id } startedAt startedTriageAt state { id name } subIssueSortOrder syncedWith { id } team { id key name } title trashed triagedAt updatedAt url } lastSyncId success } }',
		payload: true,
		input: {
			type: 'object',
			properties: {
				input: {
					$ref: 'IssueBatchCreateInput',
					description: 'A list of issue objects to create.',
				},
			},
			additionalProperties: false,
			required: ['input'],
		},
		output: { $ref: 'IssueBatchPayload' },
	}),
	'issues.batchUpdate': () => ({
		id: 'issues.batchUpdate',
		kind: 'mutation',
		field: 'issueBatchUpdate',
		document:
			'mutation IssuesBatchUpdate($ids: [UUID!]!, $input: IssueUpdateInput!) { issueBatchUpdate(ids: $ids, input: $input) { issues { addedToCycleAt addedToProjectAt addedToTeamAt archivedAt asksExternalUserRequester { id name } asksRequester { id name title } assignee { id name title } autoArchivedAt autoClosedAt botActor { id name } branchName canceledAt completedAt createdAt creator { id name title } customerTicketCount cycle { id name } delegate { id name title } description documentContent { id } dueDate estimate externalUserCreator { id name } favorite { id } id identifier inheritsSharedAccess integrationSourceType labelIds lastAppliedTemplate { id name } number parent { id identifier title } previousIdentifiers priority priorityLabel prioritySortOrder project { id name } projectMilestone { id name } reactionData reactions { id } recurringIssueTemplate { id name } sharedAccess { disallowedIssueFields isShared sharedWithCount viewerHasOnlySharedAccess } slaBreachesAt slaHighRiskAt slaMediumRiskAt slaStartedAt slaType snoozedBy { id name title } snoozedUntilAt sortOrder sourceComment { id } startedAt startedTriageAt state { id name } subIssueSortOrder syncedWith { id } team { id key name } title trashed triagedAt updatedAt url } lastSyncId success } }',
		payload: true,
		input: {
			type: 'object',
			properties: {
				ids: {
					type: 'array',
					items: { type: 'string' },
					description: 'One to 50 distinct issue UUIDs to update.',
				},
				input: {
					$ref: 'IssueUpdateInput',
					description: 'A partial issue object to update the issues with.',
				},
			},
			additionalProperties: false,
			required: ['ids', 'input'],
		},
		output: { $ref: 'IssueBatchPayload' },
	}),
	'issues.createCsvExport': () => ({
		id: 'issues.createCsvExport',
		kind: 'mutation',
		field: 'createCsvExportReport',
		document:
			'mutation IssuesCreateCsvExport($includePrivateTeamIds: [String!], $includeRestrictedTeamIds: [String!]) { createCsvExportReport(includePrivateTeamIds: $includePrivateTeamIds, includeRestrictedTeamIds: $includeRestrictedTeamIds) { success } }',
		payload: true,
		input: {
			type: 'object',
			properties: {
				includePrivateTeamIds: {
					type: 'array',
					items: { type: 'string' },
					description:
						'UUIDs of private teams to include in the export. Omit or use an empty list to exclude private teams. Restricted teams are selected separately.',
				},
				includeRestrictedTeamIds: {
					type: 'array',
					items: { type: 'string' },
					description:
						'UUIDs of restricted teams to include in the export. An empty list excludes restricted teams. Omission falls back to the deprecated includeProtectedTeamIds list, or excludes them if neither list is provided.',
				},
			},
			additionalProperties: false,
		},
		output: { $ref: 'CreateCsvExportReportPayload' },
	}),
	'issues.externalSyncDisable': () => ({
		id: 'issues.externalSyncDisable',
		kind: 'mutation',
		field: 'issueExternalSyncDisable',
		document:
			'mutation IssuesExternalSyncDisable($attachmentId: String!) { issueExternalSyncDisable(attachmentId: $attachmentId) { issue { addedToCycleAt addedToProjectAt addedToTeamAt archivedAt asksExternalUserRequester { id name } asksRequester { id name title } assignee { id name title } autoArchivedAt autoClosedAt botActor { id name } branchName canceledAt completedAt createdAt creator { id name title } customerTicketCount cycle { id name } delegate { id name title } description documentContent { id } dueDate estimate externalUserCreator { id name } favorite { id } id identifier inheritsSharedAccess integrationSourceType labelIds lastAppliedTemplate { id name } number parent { id identifier title } previousIdentifiers priority priorityLabel prioritySortOrder project { id name } projectMilestone { id name } reactionData reactions { id } recurringIssueTemplate { id name } sharedAccess { disallowedIssueFields isShared sharedWithCount viewerHasOnlySharedAccess } slaBreachesAt slaHighRiskAt slaMediumRiskAt slaStartedAt slaType snoozedBy { id name title } snoozedUntilAt sortOrder sourceComment { id } startedAt startedTriageAt state { id name } subIssueSortOrder syncedWith { id } team { id key name } title trashed triagedAt updatedAt url } lastSyncId success } }',
		payload: true,
		input: {
			type: 'object',
			properties: {
				attachmentId: {
					type: 'string',
					description: 'The ID of the sync attachment to disable.',
				},
			},
			additionalProperties: false,
			required: ['attachmentId'],
		},
		output: { $ref: 'IssuePayload' },
	}),
	'issues.filterSuggestion': () => ({
		id: 'issues.filterSuggestion',
		kind: 'query',
		field: 'issueFilterSuggestion',
		document:
			'query IssuesFilterSuggestion($projectId: String, $prompt: String!, $teamId: String) { issueFilterSuggestion(projectId: $projectId, prompt: $prompt, teamId: $teamId) { filter logId } }',
		input: {
			type: 'object',
			properties: {
				projectId: {
					type: 'string',
					description: 'The ID of the project if filtering a project view.',
				},
				prompt: {
					type: 'string',
					description: 'The text prompt to generate a filter suggestion from.',
				},
				teamId: {
					type: 'string',
					description:
						'[Internal] The ID of the team if filtering a team view.',
				},
			},
			additionalProperties: false,
			required: ['prompt'],
		},
		output: { $ref: 'IssueFilterSuggestionPayload' },
	}),
	'issues.findByBranchName': () => ({
		id: 'issues.findByBranchName',
		kind: 'query',
		field: 'issueVcsBranchSearch',
		document:
			'query IssuesFindByBranchName($branchName: String!) { issueVcsBranchSearch(branchName: $branchName) { addedToCycleAt addedToProjectAt addedToTeamAt archivedAt asksExternalUserRequester { id name } asksRequester { id name title } assignee { id name title } autoArchivedAt autoClosedAt botActor { id name } branchName canceledAt completedAt createdAt creator { id name title } customerTicketCount cycle { id name } delegate { id name title } description documentContent { id } dueDate estimate externalUserCreator { id name } favorite { id } id identifier inheritsSharedAccess integrationSourceType labelIds lastAppliedTemplate { id name } number parent { id identifier title } previousIdentifiers priority priorityLabel prioritySortOrder project { id name } projectMilestone { id name } reactionData reactions { id } recurringIssueTemplate { id name } sharedAccess { disallowedIssueFields isShared sharedWithCount viewerHasOnlySharedAccess } slaBreachesAt slaHighRiskAt slaMediumRiskAt slaStartedAt slaType snoozedBy { id name title } snoozedUntilAt sortOrder sourceComment { id } startedAt startedTriageAt state { id name } subIssueSortOrder syncedWith { id } team { id key name } title trashed triagedAt updatedAt url } }',
		input: {
			type: 'object',
			properties: {
				branchName: {
					type: 'string',
					description: 'The VCS branch name to search for.',
				},
			},
			additionalProperties: false,
			required: ['branchName'],
		},
		output: { anyOf: [{ $ref: 'Issue' }, { type: 'null' }] },
	}),
	'issues.listByFigmaFileKey': () => ({
		id: 'issues.listByFigmaFileKey',
		kind: 'query',
		field: 'issueFigmaFileKeySearch',
		document:
			'query IssuesListByFigmaFileKey($after: String, $before: String, $fileKey: String!, $first: Int, $includeArchived: Boolean, $last: Int, $orderBy: PaginationOrderBy) { issueFigmaFileKeySearch(after: $after, before: $before, fileKey: $fileKey, first: $first, includeArchived: $includeArchived, last: $last, orderBy: $orderBy) { nodes { addedToCycleAt addedToProjectAt addedToTeamAt archivedAt asksExternalUserRequester { id name } asksRequester { id name title } assignee { id name title } autoArchivedAt autoClosedAt botActor { id name } branchName canceledAt completedAt createdAt creator { id name title } customerTicketCount cycle { id name } delegate { id name title } description documentContent { id } dueDate estimate externalUserCreator { id name } favorite { id } id identifier inheritsSharedAccess integrationSourceType labelIds lastAppliedTemplate { id name } number parent { id identifier title } previousIdentifiers priority priorityLabel prioritySortOrder project { id name } projectMilestone { id name } reactionData reactions { id } recurringIssueTemplate { id name } sharedAccess { disallowedIssueFields isShared sharedWithCount viewerHasOnlySharedAccess } slaBreachesAt slaHighRiskAt slaMediumRiskAt slaStartedAt slaType snoozedBy { id name title } snoozedUntilAt sortOrder sourceComment { id } startedAt startedTriageAt state { id name } subIssueSortOrder syncedWith { id } team { id key name } title trashed triagedAt updatedAt url } pageInfo { endCursor hasNextPage hasPreviousPage startCursor } } }',
		connection: true,
		input: {
			type: 'object',
			properties: {
				after: {
					type: 'string',
					description:
						"Returns results after this cursor. Pair with `first` and the previous page's `endCursor` to fetch the next page. Keep the filters and ordering unchanged between pages. Cannot be combined with `last` or `before`.",
				},
				before: {
					type: 'string',
					description:
						'Returns results before this cursor. Pair with `last` to paginate backward, using a cursor returned by the same connection. Keep the filters and ordering unchanged between pages. Cannot be combined with `first` or `after`.',
				},
				fileKey: { type: 'string', description: 'The Figma file key.' },
				first: {
					type: 'integer',
					description:
						'The maximum number of results to return, starting after `after` if supplied. Between 1 and 250. Defaults to 50 when neither `first` nor `last` is supplied. Cannot be combined with `last` or `before`.',
				},
				includeArchived: {
					type: 'boolean',
					description:
						'Includes archived resources alongside active ones. Defaults to false, which returns only active resources. This does not include deleted resources.',
				},
				last: {
					type: 'integer',
					description:
						'The maximum number of results to return, ending before `before` if supplied. Between 1 and 250. Cannot be combined with `first` or `after`.',
				},
				orderBy: {
					$ref: 'PaginationOrderBy',
					description:
						'Orders results by creation time or last meaningful update time. Defaults to `createdAt`. Results are newest first with `first` and oldest first with `last`; use the returned `endCursor` as `before` to continue backward. Cannot be combined with custom `sort` options on fields that support them.',
				},
			},
			additionalProperties: false,
			required: ['fileKey'],
		},
		output: { $ref: 'IssueConnection' },
	}),
	'issues.priorityValues': () => ({
		id: 'issues.priorityValues',
		kind: 'query',
		field: 'issuePriorityValues',
		document:
			'query IssuesPriorityValues { issuePriorityValues { label priority } }',
		input: { type: 'object', properties: {}, additionalProperties: false },
		output: { type: 'array', items: { $ref: 'IssuePriorityValue' } },
	}),
	'issues.removeLabel': () => ({
		id: 'issues.removeLabel',
		kind: 'mutation',
		field: 'issueRemoveLabel',
		document:
			'mutation IssuesRemoveLabel($id: String!, $labelId: String!) { issueRemoveLabel(id: $id, labelId: $labelId) { issue { addedToCycleAt addedToProjectAt addedToTeamAt archivedAt asksExternalUserRequester { id name } asksRequester { id name title } assignee { id name title } autoArchivedAt autoClosedAt botActor { id name } branchName canceledAt completedAt createdAt creator { id name title } customerTicketCount cycle { id name } delegate { id name title } description documentContent { id } dueDate estimate externalUserCreator { id name } favorite { id } id identifier inheritsSharedAccess integrationSourceType labelIds lastAppliedTemplate { id name } number parent { id identifier title } previousIdentifiers priority priorityLabel prioritySortOrder project { id name } projectMilestone { id name } reactionData reactions { id } recurringIssueTemplate { id name } sharedAccess { disallowedIssueFields isShared sharedWithCount viewerHasOnlySharedAccess } slaBreachesAt slaHighRiskAt slaMediumRiskAt slaStartedAt slaType snoozedBy { id name title } snoozedUntilAt sortOrder sourceComment { id } startedAt startedTriageAt state { id name } subIssueSortOrder syncedWith { id } team { id key name } title trashed triagedAt updatedAt url } lastSyncId success } }',
		payload: true,
		input: {
			type: 'object',
			properties: {
				id: {
					type: 'string',
					description: 'The identifier of the issue to remove the label from.',
				},
				labelId: {
					type: 'string',
					description: 'The identifier of the label to remove.',
				},
			},
			additionalProperties: false,
			required: ['id', 'labelId'],
		},
		output: { $ref: 'IssuePayload' },
	}),
	'issues.repositorySuggestions': () => ({
		id: 'issues.repositorySuggestions',
		kind: 'query',
		field: 'issueRepositorySuggestions',
		document:
			'query IssuesRepositorySuggestions($agentSessionId: String, $candidateRepositories: [CandidateRepository!]!, $issueId: String!) { issueRepositorySuggestions(agentSessionId: $agentSessionId, candidateRepositories: $candidateRepositories, issueId: $issueId) { suggestions { confidence hostname repositoryFullName } } }',
		input: {
			type: 'object',
			properties: {
				agentSessionId: {
					type: 'string',
					description:
						'Optional AgentSession ID associated with the issue for which the suggestions are being generated.',
				},
				candidateRepositories: {
					type: 'array',
					items: { $ref: 'CandidateRepository' },
					description:
						'List of candidate repositories to restrict suggestions to.',
				},
				issueId: {
					type: 'string',
					description: 'The ID of the issue to get repository suggestions for.',
				},
			},
			additionalProperties: false,
			required: ['candidateRepositories', 'issueId'],
		},
		output: { $ref: 'RepositorySuggestionsPayload' },
	}),
	'issues.search': () => ({
		id: 'issues.search',
		kind: 'query',
		field: 'searchIssues',
		document:
			'query IssuesSearch($after: String, $before: String, $filter: IssueFilter, $first: Int, $includeArchived: Boolean, $includeComments: Boolean, $last: Int, $orderBy: PaginationOrderBy, $teamId: String, $term: String!) { searchIssues(after: $after, before: $before, filter: $filter, first: $first, includeArchived: $includeArchived, includeComments: $includeComments, last: $last, orderBy: $orderBy, teamId: $teamId, term: $term) { archivePayload { archive databaseVersion includesDependencies totalCount } nodes { addedToCycleAt addedToProjectAt addedToTeamAt archivedAt asksExternalUserRequester { id name } asksRequester { id name title } assignee { id name title } autoArchivedAt autoClosedAt botActor { id name } branchName canceledAt completedAt createdAt creator { id name title } customerTicketCount cycle { id name } delegate { id name title } description documentContent { id } dueDate estimate externalUserCreator { id name } favorite { id } id identifier inheritsSharedAccess integrationSourceType labelIds lastAppliedTemplate { id name } metadata number parent { id identifier title } previousIdentifiers priority priorityLabel prioritySortOrder project { id name } projectMilestone { id name } reactionData reactions { id } recurringIssueTemplate { id name } sharedAccess { disallowedIssueFields isShared sharedWithCount viewerHasOnlySharedAccess } slaBreachesAt slaHighRiskAt slaMediumRiskAt slaStartedAt slaType snoozedBy { id name title } snoozedUntilAt sortOrder sourceComment { id } startedAt startedTriageAt state { id name } subIssueSortOrder syncedWith { id } team { id key name } title trashed triagedAt updatedAt url } pageInfo { endCursor hasNextPage hasPreviousPage startCursor } totalCount } }',
		connection: true,
		input: {
			type: 'object',
			properties: {
				after: {
					type: 'string',
					description:
						"Returns results after this cursor. Pair with `first` and the previous page's `endCursor` to fetch the next page. Keep the filters and ordering unchanged between pages. Cannot be combined with `last` or `before`.",
				},
				before: {
					type: 'string',
					description:
						'Returns results before this cursor. Pair with `last` to paginate backward, using a cursor returned by the same connection. Keep the filters and ordering unchanged between pages. Cannot be combined with `first` or `after`.',
				},
				filter: { $ref: 'IssueFilter', description: 'Filter returned issues.' },
				first: {
					type: 'integer',
					description:
						'The maximum number of results to return, starting after `after` if supplied. Between 1 and 250. Defaults to 50 when neither `first` nor `last` is supplied. Cannot be combined with `last` or `before`.',
				},
				includeArchived: {
					type: 'boolean',
					description:
						'Includes archived resources alongside active ones. Defaults to false, which returns only active resources. This does not include deleted resources.',
				},
				includeComments: {
					type: 'boolean',
					description:
						'Include comment text when searching issues. Defaults to false; ignored for project and document searches.',
				},
				last: {
					type: 'integer',
					description:
						'The maximum number of results to return, ending before `before` if supplied. Between 1 and 250. Cannot be combined with `first` or `after`.',
				},
				orderBy: {
					$ref: 'PaginationOrderBy',
					description:
						'Orders results by creation time or last meaningful update time. Defaults to `createdAt`. Results are newest first with `first` and oldest first with `last`; use the returned `endCursor` as `before` to continue backward. Cannot be combined with custom `sort` options on fields that support them.',
				},
				teamId: {
					type: 'string',
					description:
						'UUID of a team to restrict results to. Omit or pass null to search all accessible teams.',
				},
				term: {
					type: 'string',
					description:
						'The text to search for, from 1 to 1024 characters. You can use keywords or a natural-language description; search combines text matching with relevance by meaning.',
				},
			},
			additionalProperties: false,
			required: ['term'],
		},
		output: { $ref: 'IssueSearchPayload' },
	}),
	'issues.setReminder': () => ({
		id: 'issues.setReminder',
		kind: 'mutation',
		field: 'issueReminder',
		document:
			'mutation IssuesSetReminder($id: String!, $reminderAt: DateTime!) { issueReminder(id: $id, reminderAt: $reminderAt) { issue { addedToCycleAt addedToProjectAt addedToTeamAt archivedAt asksExternalUserRequester { id name } asksRequester { id name title } assignee { id name title } autoArchivedAt autoClosedAt botActor { id name } branchName canceledAt completedAt createdAt creator { id name title } customerTicketCount cycle { id name } delegate { id name title } description documentContent { id } dueDate estimate externalUserCreator { id name } favorite { id } id identifier inheritsSharedAccess integrationSourceType labelIds lastAppliedTemplate { id name } number parent { id identifier title } previousIdentifiers priority priorityLabel prioritySortOrder project { id name } projectMilestone { id name } reactionData reactions { id } recurringIssueTemplate { id name } sharedAccess { disallowedIssueFields isShared sharedWithCount viewerHasOnlySharedAccess } slaBreachesAt slaHighRiskAt slaMediumRiskAt slaStartedAt slaType snoozedBy { id name title } snoozedUntilAt sortOrder sourceComment { id } startedAt startedTriageAt state { id name } subIssueSortOrder syncedWith { id } team { id key name } title trashed triagedAt updatedAt url } lastSyncId success } }',
		payload: true,
		input: {
			type: 'object',
			properties: {
				id: {
					type: 'string',
					description: 'The identifier of the issue to add a reminder for.',
				},
				reminderAt: {
					type: 'string',
					description:
						'Future time at which to deliver the reminder notification.',
				},
			},
			additionalProperties: false,
			required: ['id', 'reminderAt'],
		},
		output: { $ref: 'IssuePayload' },
	}),
	'issues.share': () => ({
		id: 'issues.share',
		kind: 'mutation',
		field: 'issueShare',
		document:
			'mutation IssuesShare($id: String!, $userId: String!) { issueShare(id: $id, userId: $userId) { issue { addedToCycleAt addedToProjectAt addedToTeamAt archivedAt asksExternalUserRequester { id name } asksRequester { id name title } assignee { id name title } autoArchivedAt autoClosedAt botActor { id name } branchName canceledAt completedAt createdAt creator { id name title } customerTicketCount cycle { id name } delegate { id name title } description documentContent { id } dueDate estimate externalUserCreator { id name } favorite { id } id identifier inheritsSharedAccess integrationSourceType labelIds lastAppliedTemplate { id name } number parent { id identifier title } previousIdentifiers priority priorityLabel prioritySortOrder project { id name } projectMilestone { id name } reactionData reactions { id } recurringIssueTemplate { id name } sharedAccess { disallowedIssueFields isShared sharedWithCount viewerHasOnlySharedAccess } slaBreachesAt slaHighRiskAt slaMediumRiskAt slaStartedAt slaType snoozedBy { id name title } snoozedUntilAt sortOrder sourceComment { id } startedAt startedTriageAt state { id name } subIssueSortOrder syncedWith { id } team { id key name } title trashed triagedAt updatedAt url } lastSyncId success } }',
		payload: true,
		input: {
			type: 'object',
			properties: {
				id: {
					type: 'string',
					description: 'The identifier of the issue to share.',
				},
				userId: {
					type: 'string',
					description: 'The identifier of the user to share the issue with.',
				},
			},
			additionalProperties: false,
			required: ['id', 'userId'],
		},
		output: { $ref: 'IssuePayload' },
	}),
	'issues.subscribe': () => ({
		id: 'issues.subscribe',
		kind: 'mutation',
		field: 'issueSubscribe',
		document:
			'mutation IssuesSubscribe($id: String!, $userEmail: String, $userId: String) { issueSubscribe(id: $id, userEmail: $userEmail, userId: $userId) { issue { addedToCycleAt addedToProjectAt addedToTeamAt archivedAt asksExternalUserRequester { id name } asksRequester { id name title } assignee { id name title } autoArchivedAt autoClosedAt botActor { id name } branchName canceledAt completedAt createdAt creator { id name title } customerTicketCount cycle { id name } delegate { id name title } description documentContent { id } dueDate estimate externalUserCreator { id name } favorite { id } id identifier inheritsSharedAccess integrationSourceType labelIds lastAppliedTemplate { id name } number parent { id identifier title } previousIdentifiers priority priorityLabel prioritySortOrder project { id name } projectMilestone { id name } reactionData reactions { id } recurringIssueTemplate { id name } sharedAccess { disallowedIssueFields isShared sharedWithCount viewerHasOnlySharedAccess } slaBreachesAt slaHighRiskAt slaMediumRiskAt slaStartedAt slaType snoozedBy { id name title } snoozedUntilAt sortOrder sourceComment { id } startedAt startedTriageAt state { id name } subIssueSortOrder syncedWith { id } team { id key name } title trashed triagedAt updatedAt url } lastSyncId success } }',
		payload: true,
		input: {
			type: 'object',
			properties: {
				id: {
					type: 'string',
					description: 'The identifier of the issue to subscribe to.',
				},
				userEmail: {
					type: 'string',
					description:
						'Email of an active workspace user to subscribe. Cannot be combined with userId.',
				},
				userId: {
					type: 'string',
					description:
						'UUID of the user to subscribe. Cannot be combined with userEmail.',
				},
			},
			additionalProperties: false,
			required: ['id'],
		},
		output: { $ref: 'IssuePayload' },
	}),
	'issues.titleSuggestionFromCustomerRequest': () => ({
		id: 'issues.titleSuggestionFromCustomerRequest',
		kind: 'query',
		field: 'issueTitleSuggestionFromCustomerRequest',
		document:
			'query IssuesTitleSuggestionFromCustomerRequest($request: String!) { issueTitleSuggestionFromCustomerRequest(request: $request) { lastSyncId title } }',
		input: {
			type: 'object',
			properties: {
				request: {
					type: 'string',
					description:
						'The customer request message to generate an issue title from.',
				},
			},
			additionalProperties: false,
			required: ['request'],
		},
		output: { $ref: 'IssueTitleSuggestionFromCustomerRequestPayload' },
	}),
	'issues.unarchive': () => ({
		id: 'issues.unarchive',
		kind: 'mutation',
		field: 'issueUnarchive',
		document:
			'mutation IssuesUnarchive($id: String!) { issueUnarchive(id: $id) { entity { addedToCycleAt addedToProjectAt addedToTeamAt archivedAt asksExternalUserRequester { id name } asksRequester { id name title } assignee { id name title } autoArchivedAt autoClosedAt botActor { id name } branchName canceledAt completedAt createdAt creator { id name title } customerTicketCount cycle { id name } delegate { id name title } description documentContent { id } dueDate estimate externalUserCreator { id name } favorite { id } id identifier inheritsSharedAccess integrationSourceType labelIds lastAppliedTemplate { id name } number parent { id identifier title } previousIdentifiers priority priorityLabel prioritySortOrder project { id name } projectMilestone { id name } reactionData reactions { id } recurringIssueTemplate { id name } sharedAccess { disallowedIssueFields isShared sharedWithCount viewerHasOnlySharedAccess } slaBreachesAt slaHighRiskAt slaMediumRiskAt slaStartedAt slaType snoozedBy { id name title } snoozedUntilAt sortOrder sourceComment { id } startedAt startedTriageAt state { id name } subIssueSortOrder syncedWith { id } team { id key name } title trashed triagedAt updatedAt url } lastSyncId success } }',
		payload: true,
		input: {
			type: 'object',
			properties: {
				id: {
					type: 'string',
					description: 'The identifier of the issue to unarchive.',
				},
			},
			additionalProperties: false,
			required: ['id'],
		},
		output: { $ref: 'IssueArchivePayload' },
	}),
	'issues.unshare': () => ({
		id: 'issues.unshare',
		kind: 'mutation',
		field: 'issueUnshare',
		document:
			'mutation IssuesUnshare($id: String!, $userId: String!) { issueUnshare(id: $id, userId: $userId) { issue { addedToCycleAt addedToProjectAt addedToTeamAt archivedAt asksExternalUserRequester { id name } asksRequester { id name title } assignee { id name title } autoArchivedAt autoClosedAt botActor { id name } branchName canceledAt completedAt createdAt creator { id name title } customerTicketCount cycle { id name } delegate { id name title } description documentContent { id } dueDate estimate externalUserCreator { id name } favorite { id } id identifier inheritsSharedAccess integrationSourceType labelIds lastAppliedTemplate { id name } number parent { id identifier title } previousIdentifiers priority priorityLabel prioritySortOrder project { id name } projectMilestone { id name } reactionData reactions { id } recurringIssueTemplate { id name } sharedAccess { disallowedIssueFields isShared sharedWithCount viewerHasOnlySharedAccess } slaBreachesAt slaHighRiskAt slaMediumRiskAt slaStartedAt slaType snoozedBy { id name title } snoozedUntilAt sortOrder sourceComment { id } startedAt startedTriageAt state { id name } subIssueSortOrder syncedWith { id } team { id key name } title trashed triagedAt updatedAt url } lastSyncId success } }',
		payload: true,
		input: {
			type: 'object',
			properties: {
				id: {
					type: 'string',
					description: 'The identifier of the issue to stop sharing.',
				},
				userId: {
					type: 'string',
					description:
						'The identifier of the user to remove from the issue share.',
				},
			},
			additionalProperties: false,
			required: ['id', 'userId'],
		},
		output: { $ref: 'IssuePayload' },
	}),
	'issues.unsubscribe': () => ({
		id: 'issues.unsubscribe',
		kind: 'mutation',
		field: 'issueUnsubscribe',
		document:
			'mutation IssuesUnsubscribe($id: String!, $userEmail: String, $userId: String) { issueUnsubscribe(id: $id, userEmail: $userEmail, userId: $userId) { issue { addedToCycleAt addedToProjectAt addedToTeamAt archivedAt asksExternalUserRequester { id name } asksRequester { id name title } assignee { id name title } autoArchivedAt autoClosedAt botActor { id name } branchName canceledAt completedAt createdAt creator { id name title } customerTicketCount cycle { id name } delegate { id name title } description documentContent { id } dueDate estimate externalUserCreator { id name } favorite { id } id identifier inheritsSharedAccess integrationSourceType labelIds lastAppliedTemplate { id name } number parent { id identifier title } previousIdentifiers priority priorityLabel prioritySortOrder project { id name } projectMilestone { id name } reactionData reactions { id } recurringIssueTemplate { id name } sharedAccess { disallowedIssueFields isShared sharedWithCount viewerHasOnlySharedAccess } slaBreachesAt slaHighRiskAt slaMediumRiskAt slaStartedAt slaType snoozedBy { id name title } snoozedUntilAt sortOrder sourceComment { id } startedAt startedTriageAt state { id name } subIssueSortOrder syncedWith { id } team { id key name } title trashed triagedAt updatedAt url } lastSyncId success } }',
		payload: true,
		input: {
			type: 'object',
			properties: {
				id: {
					type: 'string',
					description: 'The identifier of the issue to unsubscribe from.',
				},
				userEmail: {
					type: 'string',
					description:
						'Email of an active workspace user to unsubscribe. Cannot be combined with userId.',
				},
				userId: {
					type: 'string',
					description:
						'UUID of the user to unsubscribe. Cannot be combined with userEmail.',
				},
			},
			additionalProperties: false,
			required: ['id'],
		},
		output: { $ref: 'IssuePayload' },
	}),
	'jiraProjects.batchMigrate': () => ({
		id: 'jiraProjects.batchMigrate',
		kind: 'mutation',
		field: 'jiraProjectBatchMigrate',
		document:
			'mutation JiraProjectsBatchMigrate($input: JiraProjectBatchMigrateInput!) { jiraProjectBatchMigrate(input: $input) { lastSyncId projects { externalId index issueCount key name success } success } }',
		payload: true,
		input: {
			type: 'object',
			properties: {
				input: {
					$ref: 'JiraProjectBatchMigrateInput',
					description: 'The Jira projects to migrate.',
				},
			},
			additionalProperties: false,
			required: ['input'],
		},
		output: { $ref: 'JiraProjectBatchMigratePayload' },
	}),
	'jiraProjects.get': () => ({
		id: 'jiraProjects.get',
		kind: 'query',
		field: 'jiraProject',
		document:
			'query JiraProjectsGet($id: String!) { jiraProject(id: $id) { archivedAt configurationError createdAt creator { id name title } externalId id importStatus importedIssueCount integration { id } isDefault key latestImport { id } linearTeam { id key name } name syncDirection syncEnabledAt syncStatus team { id key name } updatedAt } }',
		input: {
			type: 'object',
			properties: {
				id: {
					type: 'string',
					description: 'The identifier of the Jira project to retrieve.',
				},
			},
			additionalProperties: false,
			required: ['id'],
		},
		output: { $ref: 'JiraProject' },
	}),
	'jiraProjects.list': () => ({
		id: 'jiraProjects.list',
		kind: 'query',
		field: 'jiraProjects',
		document:
			'query JiraProjectsList($after: String, $before: String, $filter: JiraProjectFilter, $first: Int, $includeArchived: Boolean, $last: Int, $orderBy: PaginationOrderBy) { jiraProjects(after: $after, before: $before, filter: $filter, first: $first, includeArchived: $includeArchived, last: $last, orderBy: $orderBy) { nodes { archivedAt configurationError createdAt creator { id name title } externalId id importStatus importedIssueCount integration { id } isDefault key latestImport { id } linearTeam { id key name } name syncDirection syncEnabledAt syncStatus team { id key name } updatedAt } pageInfo { endCursor hasNextPage hasPreviousPage startCursor } } }',
		connection: true,
		input: {
			type: 'object',
			properties: {
				after: {
					type: 'string',
					description:
						"Returns results after this cursor. Pair with `first` and the previous page's `endCursor` to fetch the next page. Keep the filters and ordering unchanged between pages. Cannot be combined with `last` or `before`.",
				},
				before: {
					type: 'string',
					description:
						'Returns results before this cursor. Pair with `last` to paginate backward, using a cursor returned by the same connection. Keep the filters and ordering unchanged between pages. Cannot be combined with `first` or `after`.',
				},
				filter: {
					$ref: 'JiraProjectFilter',
					description: 'Filter returned Jira projects.',
				},
				first: {
					type: 'integer',
					description:
						'The maximum number of results to return, starting after `after` if supplied. Between 1 and 250. Defaults to 50 when neither `first` nor `last` is supplied. Cannot be combined with `last` or `before`.',
				},
				includeArchived: {
					type: 'boolean',
					description:
						'Includes archived resources alongside active ones. Defaults to false, which returns only active resources. This does not include deleted resources.',
				},
				last: {
					type: 'integer',
					description:
						'The maximum number of results to return, ending before `before` if supplied. Between 1 and 250. Cannot be combined with `first` or `after`.',
				},
				orderBy: {
					$ref: 'PaginationOrderBy',
					description:
						'Orders results by creation time or last meaningful update time. Defaults to `createdAt`. Results are newest first with `first` and oldest first with `last`; use the returned `endCursor` as `before` to continue backward. Cannot be combined with custom `sort` options on fields that support them.',
				},
			},
			additionalProperties: false,
		},
		output: { $ref: 'JiraProjectConnection' },
	}),
	'notificationSubscriptions.create': () => ({
		id: 'notificationSubscriptions.create',
		kind: 'mutation',
		field: 'notificationSubscriptionCreate',
		document:
			'mutation NotificationSubscriptionsCreate($input: NotificationSubscriptionCreateInput!) { notificationSubscriptionCreate(input: $input) { lastSyncId notificationSubscription { __typename active archivedAt contextViewType createdAt customView { id name } customer { id name } cycle { id name } id includeSubInitiativeUpdates initiative { id name } label { id name } project { id name } subscriber { id name title } team { id key name } updatedAt user { id name title } userContextViewType } success } }',
		payload: true,
		input: {
			type: 'object',
			properties: {
				input: {
					$ref: 'NotificationSubscriptionCreateInput',
					description: 'The subscription object to create.',
				},
			},
			additionalProperties: false,
			required: ['input'],
		},
		output: { $ref: 'NotificationSubscriptionPayload' },
	}),
	'notificationSubscriptions.get': () => ({
		id: 'notificationSubscriptions.get',
		kind: 'query',
		field: 'notificationSubscription',
		document:
			'query NotificationSubscriptionsGet($id: String!) { notificationSubscription(id: $id) { __typename active archivedAt contextViewType createdAt customView { id name } customer { id name } cycle { id name } id includeSubInitiativeUpdates initiative { id name } label { id name } project { id name } subscriber { id name title } team { id key name } updatedAt user { id name title } userContextViewType } }',
		input: {
			type: 'object',
			properties: {
				id: {
					type: 'string',
					description:
						'The identifier of the notification subscription to retrieve.',
				},
			},
			additionalProperties: false,
			required: ['id'],
		},
		output: { $ref: 'NotificationSubscription' },
	}),
	'notificationSubscriptions.list': () => ({
		id: 'notificationSubscriptions.list',
		kind: 'query',
		field: 'notificationSubscriptions',
		document:
			'query NotificationSubscriptionsList($after: String, $before: String, $first: Int, $includeArchived: Boolean, $last: Int, $orderBy: PaginationOrderBy) { notificationSubscriptions(after: $after, before: $before, first: $first, includeArchived: $includeArchived, last: $last, orderBy: $orderBy) { nodes { __typename active archivedAt contextViewType createdAt customView { id name } customer { id name } cycle { id name } id includeSubInitiativeUpdates initiative { id name } label { id name } project { id name } subscriber { id name title } team { id key name } updatedAt user { id name title } userContextViewType } pageInfo { endCursor hasNextPage hasPreviousPage startCursor } } }',
		connection: true,
		input: {
			type: 'object',
			properties: {
				after: {
					type: 'string',
					description:
						"Returns results after this cursor. Pair with `first` and the previous page's `endCursor` to fetch the next page. Keep the filters and ordering unchanged between pages. Cannot be combined with `last` or `before`.",
				},
				before: {
					type: 'string',
					description:
						'Returns results before this cursor. Pair with `last` to paginate backward, using a cursor returned by the same connection. Keep the filters and ordering unchanged between pages. Cannot be combined with `first` or `after`.',
				},
				first: {
					type: 'integer',
					description:
						'The maximum number of results to return, starting after `after` if supplied. Between 1 and 250. Defaults to 50 when neither `first` nor `last` is supplied. Cannot be combined with `last` or `before`.',
				},
				includeArchived: {
					type: 'boolean',
					description:
						'Includes archived resources alongside active ones. Defaults to false, which returns only active resources. This does not include deleted resources.',
				},
				last: {
					type: 'integer',
					description:
						'The maximum number of results to return, ending before `before` if supplied. Between 1 and 250. Cannot be combined with `first` or `after`.',
				},
				orderBy: {
					$ref: 'PaginationOrderBy',
					description:
						'Orders results by creation time or last meaningful update time. Defaults to `createdAt`. Results are newest first with `first` and oldest first with `last`; use the returned `endCursor` as `before` to continue backward. Cannot be combined with custom `sort` options on fields that support them.',
				},
			},
			additionalProperties: false,
		},
		output: { $ref: 'NotificationSubscriptionConnection' },
	}),
	'notificationSubscriptions.update': () => ({
		id: 'notificationSubscriptions.update',
		kind: 'mutation',
		field: 'notificationSubscriptionUpdate',
		document:
			'mutation NotificationSubscriptionsUpdate($id: String!, $input: NotificationSubscriptionUpdateInput!) { notificationSubscriptionUpdate(id: $id, input: $input) { lastSyncId notificationSubscription { __typename active archivedAt contextViewType createdAt customView { id name } customer { id name } cycle { id name } id includeSubInitiativeUpdates initiative { id name } label { id name } project { id name } subscriber { id name title } team { id key name } updatedAt user { id name title } userContextViewType } success } }',
		payload: true,
		input: {
			type: 'object',
			properties: {
				id: {
					type: 'string',
					description:
						'The identifier of the notification subscription to update.',
				},
				input: {
					$ref: 'NotificationSubscriptionUpdateInput',
					description:
						'A partial notification subscription object to update the notification subscription with.',
				},
			},
			additionalProperties: false,
			required: ['id', 'input'],
		},
		output: { $ref: 'NotificationSubscriptionPayload' },
	}),
	'notifications.archive': () => ({
		id: 'notifications.archive',
		kind: 'mutation',
		field: 'notificationArchive',
		document:
			'mutation NotificationsArchive($id: String!) { notificationArchive(id: $id) { entity { __typename actor { id name title } archivedAt botActor { id name } category createdAt emailedAt externalUserActor { id name } id readAt snoozedUntilAt type unsnoozedAt updatedAt user { id name title } } lastSyncId success } }',
		payload: true,
		input: {
			type: 'object',
			properties: {
				id: {
					type: 'string',
					description: 'The id of the notification to archive.',
				},
			},
			additionalProperties: false,
			required: ['id'],
		},
		output: { $ref: 'NotificationArchivePayload' },
	}),
	'notifications.archiveAll': () => ({
		id: 'notifications.archiveAll',
		kind: 'mutation',
		field: 'notificationArchiveAll',
		document:
			'mutation NotificationsArchiveAll($input: NotificationEntityInput!) { notificationArchiveAll(input: $input) { lastSyncId notifications { __typename actor { id name title } archivedAt botActor { id name } category createdAt emailedAt externalUserActor { id name } id readAt snoozedUntilAt type unsnoozedAt updatedAt user { id name title } } success } }',
		payload: true,
		input: {
			type: 'object',
			properties: {
				input: {
					$ref: 'NotificationEntityInput',
					description:
						'The entity or notification group whose notifications to change. Supply exactly one identifier.',
				},
			},
			additionalProperties: false,
			required: ['input'],
		},
		output: { $ref: 'NotificationBatchActionPayload' },
	}),
	'notifications.get': () => ({
		id: 'notifications.get',
		kind: 'query',
		field: 'notification',
		document:
			'query NotificationsGet($id: String!) { notification(id: $id) { __typename actor { id name title } archivedAt botActor { id name } category createdAt emailedAt externalUserActor { id name } id readAt snoozedUntilAt type unsnoozedAt updatedAt user { id name title } } }',
		input: {
			type: 'object',
			properties: {
				id: {
					type: 'string',
					description: 'The identifier of the notification to retrieve.',
				},
			},
			additionalProperties: false,
			required: ['id'],
		},
		output: { $ref: 'Notification' },
	}),
};
