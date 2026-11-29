import { resolveFileInput } from 'corsair/http';
import { createOutlineEndpoint } from './runtime';
import {
	OutlineEndpointInputSchemas,
	OutlineEndpointOutputSchemas,
} from './types';

export const documents = {
	info: createOutlineEndpoint({
		key: 'documents.info',
		path: '/documents.info',
		inputSchema: OutlineEndpointInputSchemas.documentsInfo,
		outputSchema: OutlineEndpointOutputSchemas.documentsInfo,
		hasRequestBody: true,
	}),
	insights: createOutlineEndpoint({
		key: 'documents.insights',
		path: '/documents.insights',
		inputSchema: OutlineEndpointInputSchemas.documentsInsights,
		outputSchema: OutlineEndpointOutputSchemas.documentsInsights,
		hasRequestBody: true,
	}),
	import: createOutlineEndpoint({
		key: 'documents.import',
		path: '/documents.import',
		inputSchema: OutlineEndpointInputSchemas.documentsImport,
		outputSchema: OutlineEndpointOutputSchemas.documentsImport,
		hasRequestBody: true,
		buildFormData: async (input) => {
			const resolved = await resolveFileInput(input.file, {
				fallbackName: 'document',
			});
			const formData: Record<string, string | Blob> = { file: resolved.file };
			if (input.collectionId !== undefined && input.collectionId !== null)
				formData.collectionId = input.collectionId;
			if (
				input.parentDocumentId !== undefined &&
				input.parentDocumentId !== null
			)
				formData.parentDocumentId = input.parentDocumentId;
			if (input.publish !== undefined) formData.publish = String(input.publish);
			return formData;
		},
	}),
	export: createOutlineEndpoint({
		key: 'documents.export',
		path: '/documents.export',
		inputSchema: OutlineEndpointInputSchemas.documentsExport,
		outputSchema: OutlineEndpointOutputSchemas.documentsExport,
		hasRequestBody: true,
	}),
	list: createOutlineEndpoint({
		key: 'documents.list',
		path: '/documents.list',
		inputSchema: OutlineEndpointInputSchemas.documentsList,
		outputSchema: OutlineEndpointOutputSchemas.documentsList,
		hasRequestBody: true,
	}),
	documents: createOutlineEndpoint({
		key: 'documents.documents',
		path: '/documents.documents',
		inputSchema: OutlineEndpointInputSchemas.documentsDocuments,
		outputSchema: OutlineEndpointOutputSchemas.documentsDocuments,
		hasRequestBody: true,
	}),
	drafts: createOutlineEndpoint({
		key: 'documents.drafts',
		path: '/documents.drafts',
		inputSchema: OutlineEndpointInputSchemas.documentsDrafts,
		outputSchema: OutlineEndpointOutputSchemas.documentsDrafts,
		hasRequestBody: true,
	}),
	viewed: createOutlineEndpoint({
		key: 'documents.viewed',
		path: '/documents.viewed',
		inputSchema: OutlineEndpointInputSchemas.documentsViewed,
		outputSchema: OutlineEndpointOutputSchemas.documentsViewed,
		hasRequestBody: true,
	}),
	answerQuestion: createOutlineEndpoint({
		key: 'documents.answerQuestion',
		path: '/documents.answerQuestion',
		inputSchema: OutlineEndpointInputSchemas.documentsAnswerQuestion,
		outputSchema: OutlineEndpointOutputSchemas.documentsAnswerQuestion,
		hasRequestBody: true,
	}),
	search_titles: createOutlineEndpoint({
		key: 'documents.search_titles',
		path: '/documents.search_titles',
		inputSchema: OutlineEndpointInputSchemas.documentsSearchTitles,
		outputSchema: OutlineEndpointOutputSchemas.documentsSearchTitles,
		hasRequestBody: true,
	}),
	search: createOutlineEndpoint({
		key: 'documents.search',
		path: '/documents.search',
		inputSchema: OutlineEndpointInputSchemas.documentsSearch,
		outputSchema: OutlineEndpointOutputSchemas.documentsSearch,
		hasRequestBody: true,
	}),
	create: createOutlineEndpoint({
		key: 'documents.create',
		path: '/documents.create',
		inputSchema: OutlineEndpointInputSchemas.documentsCreate,
		outputSchema: OutlineEndpointOutputSchemas.documentsCreate,
		hasRequestBody: true,
	}),
	update: createOutlineEndpoint({
		key: 'documents.update',
		path: '/documents.update',
		inputSchema: OutlineEndpointInputSchemas.documentsUpdate,
		outputSchema: OutlineEndpointOutputSchemas.documentsUpdate,
		hasRequestBody: true,
	}),
	templatize: createOutlineEndpoint({
		key: 'documents.templatize',
		path: '/documents.templatize',
		inputSchema: OutlineEndpointInputSchemas.documentsTemplatize,
		outputSchema: OutlineEndpointOutputSchemas.documentsTemplatize,
		hasRequestBody: true,
	}),
	unpublish: createOutlineEndpoint({
		key: 'documents.unpublish',
		path: '/documents.unpublish',
		inputSchema: OutlineEndpointInputSchemas.documentsUnpublish,
		outputSchema: OutlineEndpointOutputSchemas.documentsUnpublish,
		hasRequestBody: true,
	}),
	move: createOutlineEndpoint({
		key: 'documents.move',
		path: '/documents.move',
		inputSchema: OutlineEndpointInputSchemas.documentsMove,
		outputSchema: OutlineEndpointOutputSchemas.documentsMove,
		hasRequestBody: true,
	}),
	archive: createOutlineEndpoint({
		key: 'documents.archive',
		path: '/documents.archive',
		inputSchema: OutlineEndpointInputSchemas.documentsArchive,
		outputSchema: OutlineEndpointOutputSchemas.documentsArchive,
		hasRequestBody: true,
	}),
	restore: createOutlineEndpoint({
		key: 'documents.restore',
		path: '/documents.restore',
		inputSchema: OutlineEndpointInputSchemas.documentsRestore,
		outputSchema: OutlineEndpointOutputSchemas.documentsRestore,
		hasRequestBody: true,
	}),
	delete: createOutlineEndpoint({
		key: 'documents.delete',
		path: '/documents.delete',
		inputSchema: OutlineEndpointInputSchemas.documentsDelete,
		outputSchema: OutlineEndpointOutputSchemas.documentsDelete,
		hasRequestBody: true,
	}),
	users: createOutlineEndpoint({
		key: 'documents.users',
		path: '/documents.users',
		inputSchema: OutlineEndpointInputSchemas.documentsUsers,
		outputSchema: OutlineEndpointOutputSchemas.documentsUsers,
		hasRequestBody: true,
	}),
	memberships: createOutlineEndpoint({
		key: 'documents.memberships',
		path: '/documents.memberships',
		inputSchema: OutlineEndpointInputSchemas.documentsMemberships,
		outputSchema: OutlineEndpointOutputSchemas.documentsMemberships,
		hasRequestBody: true,
	}),
	add_user: createOutlineEndpoint({
		key: 'documents.add_user',
		path: '/documents.add_user',
		inputSchema: OutlineEndpointInputSchemas.documentsAddUser,
		outputSchema: OutlineEndpointOutputSchemas.documentsAddUser,
		hasRequestBody: true,
	}),
	remove_user: createOutlineEndpoint({
		key: 'documents.remove_user',
		path: '/documents.remove_user',
		inputSchema: OutlineEndpointInputSchemas.documentsRemoveUser,
		outputSchema: OutlineEndpointOutputSchemas.documentsRemoveUser,
		hasRequestBody: true,
	}),
	archived: createOutlineEndpoint({
		key: 'documents.archived',
		path: '/documents.archived',
		inputSchema: OutlineEndpointInputSchemas.documentsArchived,
		outputSchema: OutlineEndpointOutputSchemas.documentsArchived,
		hasRequestBody: true,
	}),
	deleted: createOutlineEndpoint({
		key: 'documents.deleted',
		path: '/documents.deleted',
		inputSchema: OutlineEndpointInputSchemas.documentsDeleted,
		outputSchema: OutlineEndpointOutputSchemas.documentsDeleted,
		hasRequestBody: true,
	}),
	duplicate: createOutlineEndpoint({
		key: 'documents.duplicate',
		path: '/documents.duplicate',
		inputSchema: OutlineEndpointInputSchemas.documentsDuplicate,
		outputSchema: OutlineEndpointOutputSchemas.documentsDuplicate,
		hasRequestBody: true,
	}),
	add_group: createOutlineEndpoint({
		key: 'documents.add_group',
		path: '/documents.add_group',
		inputSchema: OutlineEndpointInputSchemas.documentsAddGroup,
		outputSchema: OutlineEndpointOutputSchemas.documentsAddGroup,
		hasRequestBody: true,
	}),
	remove_group: createOutlineEndpoint({
		key: 'documents.remove_group',
		path: '/documents.remove_group',
		inputSchema: OutlineEndpointInputSchemas.documentsRemoveGroup,
		outputSchema: OutlineEndpointOutputSchemas.documentsRemoveGroup,
		hasRequestBody: true,
	}),
	group_memberships: createOutlineEndpoint({
		key: 'documents.group_memberships',
		path: '/documents.group_memberships',
		inputSchema: OutlineEndpointInputSchemas.documentsGroupMemberships,
		outputSchema: OutlineEndpointOutputSchemas.documentsGroupMemberships,
		hasRequestBody: true,
	}),
	empty_trash: createOutlineEndpoint({
		key: 'documents.empty_trash',
		path: '/documents.empty_trash',
		inputSchema: OutlineEndpointInputSchemas.documentsEmptyTrash,
		outputSchema: OutlineEndpointOutputSchemas.documentsEmptyTrash,
		hasRequestBody: false,
	}),
} as const;
