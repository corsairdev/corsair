import { request } from 'corsair/http';
import type { SliteContext } from './context';
import * as endpoints from './endpoints';
import { SLITE_ROUTES } from './endpoints/operations';
import type { SliteOperationId } from './endpoints/types';
import { EndpointOutputSchemas } from './endpoints/types';

jest.mock('corsair/core', () => ({
	...jest.requireActual('corsair/core'),
	logEventFromContext: jest.fn().mockResolvedValue(undefined),
}));
jest.mock('corsair/http', () => ({
	...jest.requireActual('corsair/http'),
	request: jest.fn(),
}));

const mockRequest = jest.mocked(request);

function context(): SliteContext & {
	db: Record<string, { upsertByEntityId: jest.Mock }>;
} {
	const db: Record<string, { upsertByEntityId: jest.Mock }> = {};
	for (const table of ['notes', 'tags']) {
		db[table] = { upsertByEntityId: jest.fn().mockResolvedValue(undefined) };
	}
	return {
		key: 'test_key_123',
		database: {},
		db,
	} as unknown as SliteContext & {
		db: Record<string, { upsertByEntityId: jest.Mock }>;
	};
}

type Case = {
	id: SliteOperationId;
	fn: keyof typeof endpoints;
	method: string;
	input: Record<string, unknown>;
	path: string;
	query: Record<string, unknown>;
	body: Record<string, unknown> | null;
	response: unknown;
};

/** One case per operation: the documented example response, a sample input and the request it must make. Generated. */
const CASES: Case[] = [
	{
		id: 'ask.question',
		fn: 'askQuestion',
		method: 'GET',
		input: {
			question: 'What is our refund policy?',
			wait: true,
		},
		path: '/ask',
		query: {
			question: 'What is our refund policy?',
			wait: true,
		},
		body: null,
		response: {
			sources: [
				{
					explanation: 'id_123',
					updatedAt: '2026-12-05T10:00:00.000Z',
					url: 'id_123',
					title: 'id_123',
					id: 'id_123',
				},
			],
			answer: 'id_123',
		},
	},
	{
		id: 'ask.indexContent',
		fn: 'askIndexContent',
		method: 'POST',
		input: {
			rootId: 'corsair',
			id: 'doc-1',
			title: 'corsair-plugin-test',
			content: '# Hello',
			type: 'markdown',
			updatedAt: '2026-12-05T10:00:00.000Z',
			url: 'https://example.com/doc-1',
		},
		path: '/ask/index',
		query: {},
		body: {
			rootId: 'corsair',
			id: 'doc-1',
			title: 'corsair-plugin-test',
			content: '# Hello',
			type: 'markdown',
			updatedAt: '2026-12-05T10:00:00.000Z',
			url: 'https://example.com/doc-1',
		},
		response: {
			explanation: 'id_123',
			updatedAt: '2026-12-05T10:00:00.000Z',
			url: 'id_123',
			title: 'id_123',
			id: 'id_123',
		},
	},
	{
		id: 'ask.deleteContent',
		fn: 'askDeleteContent',
		method: 'DELETE',
		input: {
			rootId: 'corsair',
			id: 'doc-1',
		},
		path: '/ask/index',
		query: {},
		body: {
			rootId: 'corsair',
			id: 'doc-1',
		},
		response: {
			ok: true,
		},
	},
	{
		id: 'ask.listContent',
		fn: 'askListContent',
		method: 'GET',
		input: {
			rootId: 'corsair',
			page: 0,
		},
		path: '/ask/index',
		query: {
			rootId: 'corsair',
			page: 0,
		},
		body: null,
		response: {
			hits: [
				{
					explanation: 'id_123',
					updatedAt: '2026-12-05T10:00:00.000Z',
					url: 'id_123',
					title: 'id_123',
					id: 'id_123',
				},
			],
			nbPages: 1,
			page: 1,
		},
	},
	{
		id: 'ask.getThread',
		fn: 'askGetThread',
		method: 'GET',
		input: {
			threadId: 'id_123',
		},
		path: '/threads/id_123',
		query: {},
		body: null,
		response: {
			threadId: 'id_123',
			status: 'processing',
			title: 'id_123',
			rounds: [
				{
					question: 'id_123',
					answer: 'id_123',
					sources: [],
				},
			],
			retryAfterSeconds: 1,
			message: 'id_123',
			triageUrl: 'id_123',
			pendingApprovalCount: 1,
		},
	},
	{
		id: 'changeRequests.create',
		fn: 'changeRequestsCreate',
		method: 'POST',
		input: {
			command: 'Fix the typo in the intro',
			editableNoteIds: ['id_123'],
		},
		path: '/change-requests',
		query: {},
		body: {
			command: 'Fix the typo in the intro',
			editableNoteIds: ['id_123'],
		},
		response: {
			changes: [
				{
					resolvedAt: null,
					outcome: null,
					isCreate: null,
					noteUrl: null,
					noteId: null,
				},
			],
			createdAt: '2026-12-05T10:00:00.000Z',
			audienceUserIds: ['id_123'],
			assigneeUserId: 'id_123',
			threadId: 'id_123',
			url: 'id_123',
			status: 'processing',
			id: 'id_123',
			retryAfterSeconds: 1,
		},
	},
	{
		id: 'changeRequests.get',
		fn: 'changeRequestsGet',
		method: 'GET',
		input: {
			changeRequestId: 'id_123',
		},
		path: '/change-requests/id_123',
		query: {},
		body: null,
		response: {
			changes: [
				{
					resolvedAt: null,
					outcome: null,
					isCreate: null,
					noteUrl: null,
					noteId: null,
				},
			],
			createdAt: '2026-12-05T10:00:00.000Z',
			audienceUserIds: ['id_123'],
			assigneeUserId: 'id_123',
			threadId: 'id_123',
			url: 'id_123',
			status: 'processing',
			id: 'id_123',
			retryAfterSeconds: 1,
		},
	},
	{
		id: 'knowledgeManagement.notes',
		fn: 'knowledgeManagementNotes',
		method: 'GET',
		input: {
			reviewStateList: ['Outdated'],
			first: 10,
		},
		path: '/knowledge-management/notes',
		query: {
			reviewStateList: ['Outdated'],
			first: 10,
		},
		body: null,
		response: {
			notes: [
				{
					owner: null,
					reviewState: null,
					archivedAt: '2026-12-05T10:00:00.000Z',
					lastEditedAt: '2026-12-05T10:00:00.000Z',
					updatedAt: '2026-12-05T10:00:00.000Z',
					createdAt: '2026-12-05T10:00:00.000Z',
					columns: [],
					attributes: [],
					url: 'id_123',
					listPosition: 1,
					parentNoteId: 'id_123',
					iconColor: 'id_123',
					iconShape: 'id_123',
					title: 'id_123',
					id: 'id_123',
					tags: null,
					systemTags: null,
				},
			],
			total: 1,
			hasNextPage: true,
			nextCursor: 'id_123',
		},
	},
	{
		id: 'knowledgeManagement.publicNotes',
		fn: 'knowledgeManagementPublicNotes',
		method: 'GET',
		input: {},
		path: '/knowledge-management/notes/public',
		query: {},
		body: null,
		response: {
			notes: [
				{
					owner: null,
					reviewState: null,
					archivedAt: '2026-12-05T10:00:00.000Z',
					lastEditedAt: '2026-12-05T10:00:00.000Z',
					updatedAt: '2026-12-05T10:00:00.000Z',
					createdAt: '2026-12-05T10:00:00.000Z',
					columns: [],
					attributes: [],
					url: 'id_123',
					listPosition: 1,
					parentNoteId: 'id_123',
					iconColor: 'id_123',
					iconShape: 'id_123',
					title: 'id_123',
					id: 'id_123',
					tags: null,
					systemTags: null,
				},
			],
			total: 1,
			hasNextPage: true,
			nextCursor: 'id_123',
		},
	},
	{
		id: 'knowledgeManagement.inactiveNotes',
		fn: 'knowledgeManagementInactiveNotes',
		method: 'GET',
		input: {},
		path: '/knowledge-management/notes/inactive',
		query: {},
		body: null,
		response: {
			notes: [
				{
					owner: null,
					reviewState: null,
					archivedAt: '2026-12-05T10:00:00.000Z',
					lastEditedAt: '2026-12-05T10:00:00.000Z',
					updatedAt: '2026-12-05T10:00:00.000Z',
					createdAt: '2026-12-05T10:00:00.000Z',
					columns: [],
					attributes: [],
					url: 'id_123',
					listPosition: 1,
					parentNoteId: 'id_123',
					iconColor: 'id_123',
					iconShape: 'id_123',
					title: 'id_123',
					id: 'id_123',
					tags: null,
					systemTags: null,
				},
			],
			total: 1,
			hasNextPage: true,
			nextCursor: 'id_123',
		},
	},
	{
		id: 'knowledgeManagement.emptyNotes',
		fn: 'knowledgeManagementEmptyNotes',
		method: 'GET',
		input: {},
		path: '/knowledge-management/notes/empty',
		query: {},
		body: null,
		response: {
			notes: [
				{
					owner: null,
					reviewState: null,
					archivedAt: '2026-12-05T10:00:00.000Z',
					lastEditedAt: '2026-12-05T10:00:00.000Z',
					updatedAt: '2026-12-05T10:00:00.000Z',
					createdAt: '2026-12-05T10:00:00.000Z',
					columns: [],
					attributes: [],
					url: 'id_123',
					listPosition: 1,
					parentNoteId: 'id_123',
					iconColor: 'id_123',
					iconShape: 'id_123',
					title: 'id_123',
					id: 'id_123',
					tags: null,
					systemTags: null,
				},
			],
			total: 1,
			hasNextPage: true,
			nextCursor: 'id_123',
		},
	},
	{
		id: 'account.me',
		fn: 'accountMe',
		method: 'GET',
		input: {},
		path: '/me',
		query: {},
		body: null,
		response: {
			email: 'id_123',
			organizationDomain: 'id_123',
			organizationName: 'id_123',
			displayName: 'id_123',
		},
	},
	{
		id: 'notes.list',
		fn: 'notesList',
		method: 'GET',
		input: {
			orderBy: 'lastEditedAt_DESC',
			cursor: 'abc',
		},
		path: '/notes',
		query: {
			orderBy: 'lastEditedAt_DESC',
			cursor: 'abc',
		},
		body: null,
		response: {
			notes: [
				{
					owner: null,
					reviewState: null,
					archivedAt: '2026-12-05T10:00:00.000Z',
					lastEditedAt: '2026-12-05T10:00:00.000Z',
					updatedAt: '2026-12-05T10:00:00.000Z',
					createdAt: '2026-12-05T10:00:00.000Z',
					columns: [],
					attributes: [],
					url: 'id_123',
					listPosition: 1,
					parentNoteId: 'id_123',
					iconColor: 'id_123',
					iconShape: 'id_123',
					title: 'id_123',
					id: 'id_123',
					tags: null,
					systemTags: null,
				},
			],
			total: 1,
			hasNextPage: true,
			nextCursor: 'id_123',
		},
	},
	{
		id: 'notes.create',
		fn: 'notesCreate',
		method: 'POST',
		input: {
			title: 'corsair-plugin-test',
			markdown: '# Hello',
		},
		path: '/notes',
		query: {},
		body: {
			title: 'corsair-plugin-test',
			markdown: '# Hello',
		},
		response: {
			owner: {
				groupId: 'id_123',
				userId: 'id_123',
			},
			reviewState: 'Verified',
			archivedAt: '2026-12-05T10:00:00.000Z',
			lastEditedAt: '2026-12-05T10:00:00.000Z',
			updatedAt: '2026-12-05T10:00:00.000Z',
			createdAt: '2026-12-05T10:00:00.000Z',
			columns: ['id_123'],
			attributes: ['id_123'],
			url: 'id_123',
			listPosition: 1,
			parentNoteId: 'id_123',
			iconColor: 'id_123',
			iconShape: 'id_123',
			title: 'id_123',
			id: 'id_123',
			tags: [
				{
					name: null,
					id: null,
				},
			],
			systemTags: ['id_123'],
		},
	},
	{
		id: 'notes.get',
		fn: 'notesGet',
		method: 'GET',
		input: {
			noteId: 'id_123',
			format: 'md',
		},
		path: '/notes/id_123',
		query: {
			format: 'md',
		},
		body: null,
		response: {
			owner: {
				groupId: null,
				userId: null,
			},
			reviewState: 'Verified',
			archivedAt: '2026-12-05T10:00:00.000Z',
			lastEditedAt: '2026-12-05T10:00:00.000Z',
			updatedAt: '2026-12-05T10:00:00.000Z',
			createdAt: '2026-12-05T10:00:00.000Z',
			columns: ['id_123'],
			attributes: ['id_123'],
			url: 'id_123',
			listPosition: 1,
			parentNoteId: 'id_123',
			iconColor: 'id_123',
			iconShape: 'id_123',
			title: 'id_123',
			id: 'id_123',
			tags: [],
			systemTags: [],
			content: 'id_123',
		},
	},
	{
		id: 'notes.delete',
		fn: 'notesDelete',
		method: 'DELETE',
		input: {
			noteId: 'id_123',
		},
		path: '/notes/id_123',
		query: {},
		body: null,
		response: {},
	},
	{
		id: 'notes.update',
		fn: 'notesUpdate',
		method: 'PUT',
		input: {
			noteId: 'id_123',
		},
		path: '/notes/id_123',
		query: {},
		body: null,
		response: {
			owner: {
				groupId: 'id_123',
				userId: 'id_123',
			},
			reviewState: 'Verified',
			archivedAt: '2026-12-05T10:00:00.000Z',
			lastEditedAt: '2026-12-05T10:00:00.000Z',
			updatedAt: '2026-12-05T10:00:00.000Z',
			createdAt: '2026-12-05T10:00:00.000Z',
			columns: ['id_123'],
			attributes: ['id_123'],
			url: 'id_123',
			listPosition: 1,
			parentNoteId: 'id_123',
			iconColor: 'id_123',
			iconShape: 'id_123',
			title: 'id_123',
			id: 'id_123',
			tags: [
				{
					name: null,
					id: null,
				},
			],
			systemTags: ['id_123'],
		},
	},
	{
		id: 'notes.children',
		fn: 'notesChildren',
		method: 'GET',
		input: {
			noteId: 'id_123',
		},
		path: '/notes/id_123/children',
		query: {},
		body: null,
		response: {
			notes: [
				{
					owner: null,
					reviewState: null,
					archivedAt: '2026-12-05T10:00:00.000Z',
					lastEditedAt: '2026-12-05T10:00:00.000Z',
					updatedAt: '2026-12-05T10:00:00.000Z',
					createdAt: '2026-12-05T10:00:00.000Z',
					columns: [],
					attributes: [],
					url: 'id_123',
					listPosition: 1,
					parentNoteId: 'id_123',
					iconColor: 'id_123',
					iconShape: 'id_123',
					title: 'id_123',
					id: 'id_123',
					tags: null,
					systemTags: null,
				},
			],
			total: 1,
			hasNextPage: true,
			nextCursor: 'id_123',
		},
	},
	{
		id: 'notes.verify',
		fn: 'notesVerify',
		method: 'PUT',
		input: {
			noteId: 'id_123',
			until: null,
		},
		path: '/notes/id_123/verify',
		query: {},
		body: {
			until: null,
		},
		response: {
			owner: {
				groupId: 'id_123',
				userId: 'id_123',
			},
			reviewState: 'Verified',
			archivedAt: '2026-12-05T10:00:00.000Z',
			lastEditedAt: '2026-12-05T10:00:00.000Z',
			updatedAt: '2026-12-05T10:00:00.000Z',
			createdAt: '2026-12-05T10:00:00.000Z',
			columns: ['id_123'],
			attributes: ['id_123'],
			url: 'id_123',
			listPosition: 1,
			parentNoteId: 'id_123',
			iconColor: 'id_123',
			iconShape: 'id_123',
			title: 'id_123',
			id: 'id_123',
			tags: [
				{
					name: null,
					id: null,
				},
			],
			systemTags: ['id_123'],
		},
	},
	{
		id: 'notes.flagOutdated',
		fn: 'notesFlagOutdated',
		method: 'PUT',
		input: {
			noteId: 'id_123',
			reason: 'Out of date',
		},
		path: '/notes/id_123/flag-as-outdated',
		query: {},
		body: {
			reason: 'Out of date',
		},
		response: {
			owner: {
				groupId: 'id_123',
				userId: 'id_123',
			},
			reviewState: 'Verified',
			archivedAt: '2026-12-05T10:00:00.000Z',
			lastEditedAt: '2026-12-05T10:00:00.000Z',
			updatedAt: '2026-12-05T10:00:00.000Z',
			createdAt: '2026-12-05T10:00:00.000Z',
			columns: ['id_123'],
			attributes: ['id_123'],
			url: 'id_123',
			listPosition: 1,
			parentNoteId: 'id_123',
			iconColor: 'id_123',
			iconShape: 'id_123',
			title: 'id_123',
			id: 'id_123',
			tags: [
				{
					name: null,
					id: null,
				},
			],
			systemTags: ['id_123'],
		},
	},
	{
		id: 'notes.archive',
		fn: 'notesArchive',
		method: 'PUT',
		input: {
			noteId: 'id_123',
			archived: true,
		},
		path: '/notes/id_123/archived',
		query: {},
		body: {
			archived: true,
		},
		response: {
			owner: {
				groupId: 'id_123',
				userId: 'id_123',
			},
			reviewState: 'Verified',
			archivedAt: '2026-12-05T10:00:00.000Z',
			lastEditedAt: '2026-12-05T10:00:00.000Z',
			updatedAt: '2026-12-05T10:00:00.000Z',
			createdAt: '2026-12-05T10:00:00.000Z',
			columns: ['id_123'],
			attributes: ['id_123'],
			url: 'id_123',
			listPosition: 1,
			parentNoteId: 'id_123',
			iconColor: 'id_123',
			iconShape: 'id_123',
			title: 'id_123',
			id: 'id_123',
			tags: [
				{
					name: null,
					id: null,
				},
			],
			systemTags: ['id_123'],
		},
	},
	{
		id: 'notes.owner',
		fn: 'notesOwner',
		method: 'PUT',
		input: {
			noteId: 'id_123',
			userId: 'user_1',
		},
		path: '/notes/id_123/owner',
		query: {},
		body: {
			userId: 'user_1',
		},
		response: {
			owner: {
				groupId: 'id_123',
				userId: 'id_123',
			},
			reviewState: 'Verified',
			archivedAt: '2026-12-05T10:00:00.000Z',
			lastEditedAt: '2026-12-05T10:00:00.000Z',
			updatedAt: '2026-12-05T10:00:00.000Z',
			createdAt: '2026-12-05T10:00:00.000Z',
			columns: ['id_123'],
			attributes: ['id_123'],
			url: 'id_123',
			listPosition: 1,
			parentNoteId: 'id_123',
			iconColor: 'id_123',
			iconShape: 'id_123',
			title: 'id_123',
			id: 'id_123',
			tags: [
				{
					name: null,
					id: null,
				},
			],
			systemTags: ['id_123'],
		},
	},
	{
		id: 'notes.tile',
		fn: 'notesTile',
		method: 'PUT',
		input: {
			noteId: 'id_123',
			tileId: 'tile_1',
			title: 'Status',
			status: {
				label: 'OK',
			},
		},
		path: '/notes/id_123/tiles/tile_1',
		query: {},
		body: {
			title: 'Status',
			status: {
				label: 'OK',
			},
		},
		response: {
			url: 'id_123',
		},
	},
	{
		id: 'notes.search',
		fn: 'notesSearch',
		method: 'GET',
		input: {
			query: 'onboarding',
			hitsPerPage: 5,
			tagIdList: ['t1', 't2'],
		},
		path: '/search-notes',
		query: {
			query: 'onboarding',
			hitsPerPage: 5,
			tagIdList: ['t1', 't2'],
		},
		body: null,
		response: {
			hits: [
				{
					parentNotes: [],
					reviewState: null,
					highlight: 'id_123',
					type: null,
					archivedAt: '2026-12-05T10:00:00.000Z',
					iconColor: 'id_123',
					iconShape: 'id_123',
					lastEditedAt: '2026-12-05T10:00:00.000Z',
					updatedAt: '2026-12-05T10:00:00.000Z',
					title: 'id_123',
					id: 'id_123',
					tags: null,
					systemTags: null,
				},
			],
			nbPages: 1,
			page: 1,
		},
	},
	{
		id: 'tags.list',
		fn: 'tagsList',
		method: 'GET',
		input: {},
		path: '/tags',
		query: {},
		body: null,
		response: {
			tags: [
				{
					isAutomatic: true,
					color: 'id_123',
					description: 'id_123',
					name: 'id_123',
					id: 'id_123',
				},
			],
		},
	},
	{
		id: 'tags.create',
		fn: 'tagsCreate',
		method: 'POST',
		input: {
			name: 'corsair-plugin-test',
			color: 'blue',
		},
		path: '/tags',
		query: {},
		body: {
			name: 'corsair-plugin-test',
			color: 'blue',
		},
		response: {
			isAutomatic: true,
			color: 'id_123',
			description: 'id_123',
			name: 'id_123',
			id: 'id_123',
		},
	},
	{
		id: 'tags.update',
		fn: 'tagsUpdate',
		method: 'PUT',
		input: {
			tagId: 'id_123',
			description: 'test',
		},
		path: '/tags/id_123',
		query: {},
		body: {
			description: 'test',
		},
		response: {
			isAutomatic: true,
			color: 'id_123',
			description: 'id_123',
			name: 'id_123',
			id: 'id_123',
		},
	},
	{
		id: 'tags.delete',
		fn: 'tagsDelete',
		method: 'DELETE',
		input: {
			tagId: 'id_123',
		},
		path: '/tags/id_123',
		query: {},
		body: null,
		response: {},
	},
	{
		id: 'tags.merge',
		fn: 'tagsMerge',
		method: 'POST',
		input: {
			tagIds: ['t1'],
			intoTagId: 't2',
		},
		path: '/tags/merge',
		query: {},
		body: {
			tagIds: ['t1'],
			intoTagId: 't2',
		},
		response: {
			deletedTagIds: ['id_123'],
			tag: {
				isAutomatic: true,
				color: 'id_123',
				description: 'id_123',
				name: 'id_123',
				id: 'id_123',
			},
		},
	},
	{
		id: 'users.get',
		fn: 'usersGet',
		method: 'GET',
		input: {
			userId: 'id_123',
		},
		path: '/users/id_123',
		query: {},
		body: null,
		response: {
			organizationRole: 'id_123',
			isGuest: true,
			archivedAt: '2026-12-05T10:00:00.000Z',
			displayName: 'id_123',
			email: 'id_123',
			id: 'id_123',
		},
	},
	{
		id: 'users.search',
		fn: 'usersSearch',
		method: 'GET',
		input: {
			query: 'jane',
		},
		path: '/users',
		query: {
			query: 'jane',
		},
		body: null,
		response: {
			nextCursor: 'id_123',
			hasNextPage: true,
			total: 1,
			users: [
				{
					organizationRole: 'id_123',
					isGuest: true,
					archivedAt: '2026-12-05T10:00:00.000Z',
					displayName: 'id_123',
					email: 'id_123',
					id: 'id_123',
				},
			],
		},
	},
	{
		id: 'groups.get',
		fn: 'groupsGet',
		method: 'GET',
		input: {
			groupId: 'id_123',
		},
		path: '/groups/id_123',
		query: {},
		body: null,
		response: {
			description: 'id_123',
			name: 'id_123',
			id: 'id_123',
		},
	},
	{
		id: 'groups.search',
		fn: 'groupsSearch',
		method: 'GET',
		input: {
			query: 'eng',
		},
		path: '/groups',
		query: {
			query: 'eng',
		},
		body: null,
		response: {
			nextCursor: 'id_123',
			hasNextPage: true,
			total: 1,
			groups: [
				{
					description: 'id_123',
					name: 'id_123',
					id: 'id_123',
				},
			],
		},
	},
];

describe('slite operations', () => {
	beforeEach(() => mockRequest.mockReset());

	it('has one case per route', () => {
		expect(CASES.map((c) => c.id).sort()).toEqual(
			Object.keys(SLITE_ROUTES).sort(),
		);
	});

	it.each(CASES.map((c) => [c.id, c] as const))('%s', async (_id, c) => {
		mockRequest.mockResolvedValueOnce(c.response);
		const ctx = context();
		const run = endpoints[c.fn] as (
			ctx: SliteContext,
			input: Record<string, unknown>,
		) => Promise<unknown>;
		const result = await run(ctx, c.input);
		expect(mockRequest).toHaveBeenCalledTimes(1);
		const [config, options] = mockRequest.mock.calls[0] ?? [];
		expect(config?.BASE).toBe('https://api.slite.com/v1');
		expect(options).toMatchObject({ method: c.method, url: c.path });
		expect(options?.query ?? {}).toEqual(c.query);
		if (c.body) expect(options?.body).toEqual(c.body);
		else expect(options?.body).toBeUndefined();
		expect(EndpointOutputSchemas[c.id].safeParse(result).success).toBe(true);
		// The parsed result keeps every documented field of the response.
		expect(result).toEqual(c.response);
		expect(JSON.stringify(result)).not.toContain('test_key_123');
	});
});
