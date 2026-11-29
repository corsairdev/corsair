import { logEventFromContext } from 'corsair/core';
import * as client from './client';
import {
	nozbeTeamsEndpointMeta,
	nozbeTeamsEndpointSchemas,
	nozbeTeamsEndpoints,
} from './endpoints';
import { nozbeTeamsOperations } from './endpoints/operations';
import type { NozbeTeamsContext } from './index';

jest.mock('corsair/core', () => {
	const actual = jest.requireActual('corsair/core');
	return { ...actual, logEventFromContext: jest.fn() };
});

jest.mock('./client', () => {
	const actual = jest.requireActual('./client');
	return { ...actual, makeNozbeTeamsRequest: jest.fn() };
});

const mockedRequest = jest.mocked(client.makeNozbeTeamsRequest);
const mockedLog = jest.mocked(logEventFromContext);
const ID = '0123456789ABCDEF';
const OTHER_ID = 'FEDCBA9876543210';
const API_KEY = 'test-nozbe-key';
const CSV_MAX_BYTES = 25 * 1024 * 1024;

type Context = Parameters<typeof nozbeTeamsEndpoints.teams.list.get>[0];

function buildContext(): Context {
	const context: NozbeTeamsContext = {
		endpoints: {},
		$getAccountId: () => Promise.resolve('test-account'),
		key: API_KEY,
		options: {},
		keys: {
			get_dek: () => Promise.resolve('test-dek'),
			issue_new_dek: () => Promise.resolve('test-dek'),
			get_api_key: () => Promise.resolve(API_KEY),
			set_api_key: () => Promise.resolve(),
			get_webhook_signature: () => Promise.resolve(null),
			set_webhook_signature: () => Promise.resolve(),
		},
		db: {},
	};
	return context;
}

const ctx = buildContext();

const expectedRoutes: Readonly<Record<string, string>> = {
	'teams.list': 'GET /teams',
	'teams.getById': 'GET /teams/{id}',
	'teams.update': 'PUT /teams/{id}',
	'projects.list': 'GET /projects',
	'projects.create': 'POST /projects',
	'projects.getById': 'GET /projects/{id}',
	'projects.update': 'PUT /projects/{id}',
	'projects.delete': 'DELETE /projects/{id}',
	'projects.fromTemplate': 'POST /projects/from_template/{id}',
	'tasks.pollNew': 'GET /poll/tasks/new',
	'tasks.pollUpdated': 'GET /poll/tasks/updated',
	'tasks.list': 'GET /tasks',
	'tasks.create': 'POST /tasks',
	'tasks.getById': 'GET /tasks/{id}',
	'tasks.update': 'PUT /tasks/{id}',
	'tasks.delete': 'DELETE /tasks/{id}',
	'taskEvents.list': 'GET /task_events',
	'taskEvents.getById': 'GET /task_events/{id}',
	'comments.list': 'GET /comments',
	'comments.create': 'POST /comments',
	'comments.getById': 'GET /comments/{id}',
	'comments.update': 'PUT /comments/{id}',
	'comments.delete': 'DELETE /comments/{id}',
	'attachments.getById': 'GET /comments/{comment_id}/attachments/{file_id}',
	'attachments.delete': 'DELETE /comments/{comment_id}/attachments/{file_id}',
	'attachments.list': 'GET /comments/{comment_id}/attachments',
	'attachments.create': 'POST /comments/{comment_id}/attachments',
	'reminders.list': 'GET /reminders',
	'reminders.create': 'POST /reminders',
	'reminders.getById': 'GET /reminders/{id}',
	'reminders.delete': 'DELETE /reminders/{id}',
	'taskRecurrences.list': 'GET /task_recurrences',
	'taskRecurrences.create': 'POST /task_recurrences',
	'taskRecurrences.getById': 'GET /task_recurrences/{id}',
	'taskRecurrences.update': 'PUT /task_recurrences/{id}',
	'taskRecurrences.delete': 'DELETE /task_recurrences/{id}',
	'projectAccesses.list': 'GET /project_accesses',
	'projectAccesses.create': 'POST /project_accesses',
	'projectAccesses.getById': 'GET /project_accesses/{id}',
	'projectAccesses.update': 'PUT /project_accesses/{id}',
	'projectAccesses.delete': 'DELETE /project_accesses/{id}',
	'projectSections.list': 'GET /project_sections',
	'projectSections.create': 'POST /project_sections',
	'projectSections.getById': 'GET /project_sections/{id}',
	'projectSections.update': 'PUT /project_sections/{id}',
	'projectSections.delete': 'DELETE /project_sections/{id}',
	'tags.list': 'GET /tags',
	'tags.create': 'POST /tags',
	'tags.getById': 'GET /tags/{id}',
	'tags.update': 'PUT /tags/{id}',
	'tagAssignments.list': 'GET /tag_assignments',
	'tagAssignments.create': 'POST /tag_assignments',
	'tagAssignments.getById': 'GET /tag_assignments/{id}',
	'tagAssignments.delete': 'DELETE /tag_assignments/{id}',
	'projectGroups.list': 'GET /project_groups',
	'projectGroups.create': 'POST /project_groups',
	'projectGroups.getById': 'GET /project_groups/{id}',
	'projectGroups.update': 'PUT /project_groups/{id}',
	'projectGroups.delete': 'DELETE /project_groups/{id}',
	'groupAssignments.list': 'GET /group_assignments',
	'groupAssignments.create': 'POST /group_assignments',
	'groupAssignments.getById': 'GET /group_assignments/{id}',
	'groupAssignments.delete': 'DELETE /group_assignments/{id}',
	'teamMembers.list': 'GET /team_members',
	'teamMembers.create': 'POST /team_members',
	'teamMembers.getById': 'GET /team_members/{id}',
	'teamMembers.update': 'PUT /team_members/{id}',
	'teamMembers.delete': 'DELETE /team_members/{id}',
	'users.list': 'GET /users',
	'users.create': 'POST /users',
	'users.getById': 'GET /users/{id}',
	'users.update': 'PUT /users/{id}',
	'csv.import': 'POST /csv',
	'businesses.list': 'GET /businesses',
	'businesses.getById': 'GET /businesses/{id}',
	'businessMembers.list': 'GET /business_members',
	'businessMembers.getById': 'GET /business_members/{id}',
	'businessMembers.update': 'PUT /business_members/{id}',
};

// Test inputs stay unknown until each operation's own runtime schema parses them.
function inputFor(name: string): unknown {
	if (name === 'tasks.pollNew' || name === 'tasks.pollUpdated') {
		return { query: { project_id: ID } };
	}
	if (name === 'csv.import')
		return { tasks: { base64: 'bmFtZSxwcm9qZWN0X2lk' } };
	if (name === 'attachments.list') return { commentId: ID };
	if (name === 'attachments.getById' || name === 'attachments.delete') {
		return { commentId: ID, fileId: OTHER_ID };
	}
	if (name === 'attachments.create') {
		return { commentId: ID, body: { name: 'agenda.pdf' } };
	}
	if (name.endsWith('.list')) return { query: { limit: 25, offset: 0 } };
	if (name.endsWith('.getById')) return { id: ID };
	if (name.endsWith('.delete')) return { id: ID };
	if (name.endsWith('.update')) return { id: ID, body: {} };
	if (name === 'projects.fromTemplate') return { id: ID, body: {} };

	const bodies: Readonly<Record<string, object>> = {
		'projects.create': { name: 'Planning', team_id: ID, is_open: true },
		'tasks.create': { name: 'Prepare agenda' },
		'comments.create': { body: 'Ready', task_id: ID },
		'attachments.create': { name: 'agenda.pdf' },
		'reminders.create': {
			task_id: ID,
			remind_at: 1_700_000_000,
			is_relative: false,
			is_all_day: false,
		},
		'taskRecurrences.create': {},
		'projectAccesses.create': {
			project_id: ID,
			member_id: OTHER_ID,
			is_manager: false,
		},
		'projectSections.create': { project_id: ID, name: 'Next up' },
		'tags.create': { name: 'Planning' },
		'tagAssignments.create': { tag_id: ID, task_id: OTHER_ID },
		'projectGroups.create': { team_id: ID, name: 'Roadmap', is_private: false },
		'groupAssignments.create': {
			object_id: ID,
			group_id: OTHER_ID,
			group_type: 'project',
		},
		'teamMembers.create': {
			team_id: ID,
			user_id: OTHER_ID,
			role: 'member',
			status: 'active',
		},
		'users.create': {
			name: 'Alex',
			color: 'avatarColor1',
			is_placeholder: false,
		},
	};
	const body = bodies[name];
	if (body === undefined) throw new Error(`Missing input fixture for ${name}`);
	return { body };
}

function expectedPathParams(name: string): Record<string, string> | undefined {
	if (name === 'attachments.getById' || name === 'attachments.delete') {
		return { comment_id: ID, file_id: OTHER_ID };
	}
	if (name === 'attachments.list' || name === 'attachments.create') {
		return { comment_id: ID };
	}
	if (
		name === 'projects.fromTemplate' ||
		name.endsWith('.getById') ||
		name.endsWith('.update') ||
		name.endsWith('.delete')
	) {
		return { id: ID };
	}
	return undefined;
}

function expectedRequestFor(name: string, input: unknown) {
	// Operation inputs are objects; their query and body values are the contract fixtures.
	if (typeof input !== 'object' || input === null || Array.isArray(input)) {
		throw new Error(`Missing object input fixture for ${name}`);
	}
	const fixture = input as Record<string, unknown>;
	const [method, path] = (expectedRoutes[name] ?? '').split(' ');
	if (!method || !path) throw new Error(`Missing route fixture for ${name}`);
	return {
		method,
		path,
		pathParams: expectedPathParams(name),
		query: fixture.query,
		body: fixture.body,
	};
}

// These response fixtures are provider-shaped values parsed by each operation output schema.
function responseFor(name: string): unknown {
	const team = { id: ID, name: 'Team' };
	const project = {
		id: ID,
		name: 'Planning',
		team_id: ID,
		author_id: OTHER_ID,
		created_at: 1,
		last_event_at: 2,
		is_open: true,
	};
	const task = {
		id: ID,
		name: 'Prepare agenda',
		project_id: ID,
		author_id: OTHER_ID,
		created_at: 1,
		last_activity_at: 2,
	};
	const taskEvent = {
		id: ID,
		task_id: ID,
		author_id: OTHER_ID,
		created_at: 1,
		change: 'created',
	};
	const comment = {
		id: ID,
		body: 'Ready',
		task_id: ID,
		author_id: OTHER_ID,
		created_at: 1,
	};
	const attachment = { id: ID, name: 'agenda.pdf' };
	const reminder = {
		id: ID,
		task_id: ID,
		remind_at: 1_700_000_000,
		is_relative: false,
		is_all_day: false,
	};
	const projectAccess = {
		id: ID,
		project_id: ID,
		member_id: OTHER_ID,
		is_manager: false,
	};
	const projectSection = {
		id: ID,
		project_id: ID,
		name: 'Next up',
		created_at: 1,
	};
	const tag = { id: ID, name: 'Planning' };
	const tagAssignment = { id: ID, tag_id: ID, task_id: OTHER_ID };
	const projectGroup = {
		id: ID,
		team_id: ID,
		name: 'Roadmap',
		is_private: false,
	};
	const groupAssignment = {
		id: ID,
		object_id: ID,
		group_id: OTHER_ID,
		group_type: 'project',
	};
	const teamMember = {
		id: ID,
		team_id: ID,
		user_id: OTHER_ID,
		role: 'member',
		status: 'active',
	};
	const user = {
		id: ID,
		name: 'Alex',
		color: 'avatarColor1',
		is_placeholder: false,
	};
	const business = { id: ID, name: 'Business' };
	const businessMember = {
		id: ID,
		business_id: ID,
		user_id: OTHER_ID,
		role: 'member',
	};

	if (name === 'comments.delete') return comment;
	if (name === 'attachments.delete') return attachment;
	if (name.endsWith('.delete')) return undefined;
	if (name === 'teams.list') return [team];
	if (name.startsWith('teams.')) return team;
	if (name === 'projects.list') return [project];
	if (name.startsWith('projects.')) return project;
	if (name === 'tasks.list') return [task];
	if (name === 'tasks.pollNew' || name === 'tasks.pollUpdated') return [task];
	if (name.startsWith('tasks.')) return task;
	if (name === 'taskEvents.list') return [taskEvent];
	if (name.startsWith('taskEvents.')) return taskEvent;
	if (name === 'comments.list') return [comment];
	if (name.startsWith('comments.')) return comment;
	if (name === 'attachments.list') return [attachment];
	if (name.startsWith('attachments.')) return attachment;
	if (name === 'reminders.list') return [reminder];
	if (name.startsWith('reminders.')) return reminder;
	if (name === 'taskRecurrences.list') return [];
	if (name.startsWith('taskRecurrences.')) return {};
	if (name === 'projectAccesses.list') return [projectAccess];
	if (name.startsWith('projectAccesses.')) return projectAccess;
	if (name === 'projectSections.list') return [projectSection];
	if (name.startsWith('projectSections.')) return projectSection;
	if (name === 'tags.list') return [tag];
	if (name.startsWith('tags.')) return tag;
	if (name === 'tagAssignments.list') return [tagAssignment];
	if (name.startsWith('tagAssignments.')) return tagAssignment;
	if (name === 'projectGroups.list') return [projectGroup];
	if (name.startsWith('projectGroups.')) return projectGroup;
	if (name === 'groupAssignments.list') return [groupAssignment];
	if (name.startsWith('groupAssignments.')) return groupAssignment;
	if (name === 'teamMembers.list') return [teamMember];
	if (name.startsWith('teamMembers.')) return teamMember;
	if (name === 'users.list') return [user];
	if (name.startsWith('users.')) return user;
	if (name === 'csv.import') return [task];
	if (name === 'businesses.list') return [business];
	if (name.startsWith('businesses.')) return business;
	if (name === 'businessMembers.list') return [businessMember];
	if (name.startsWith('businessMembers.')) return businessMember;
	throw new Error(`Missing response fixture for ${name}`);
}

beforeEach(() => {
	mockedRequest.mockReset();
	mockedLog.mockReset();
});

describe('Nozbe Teams endpoint registry', () => {
	it('keeps endpoint, input/output schema, and metadata operation sets aligned', () => {
		const operationNames = Object.values(nozbeTeamsOperations)
			.map((operation) => `${operation.name}.${operation.method.toLowerCase()}`)
			.sort();
		expect(operationNames).toHaveLength(78);
		expect(Object.keys(nozbeTeamsEndpointSchemas).sort()).toEqual(
			operationNames,
		);
		expect(Object.keys(nozbeTeamsEndpointMeta).sort()).toEqual(operationNames);
		expect(Object.keys(expectedRoutes)).toHaveLength(78);
	});

	it('sends the documented route, method, query, path, body, and parsed response for every operation', async () => {
		for (const operation of Object.values(nozbeTeamsOperations)) {
			const route = expectedRoutes[operation.name];
			expect(route).toBe(`${operation.method} ${operation.path}`);

			const input = inputFor(operation.name);
			const expectedRequest = expectedRequestFor(operation.name, input);
			const expectedResponse = responseFor(operation.name);
			mockedRequest.mockResolvedValue(expectedResponse);

			await expect(operation.invoke(ctx, input)).resolves.toEqual(
				expectedResponse,
			);
			const lastCall = mockedRequest.mock.calls.at(-1);
			if (!lastCall) throw new Error('Expected an API request');
			const requestOptions = lastCall[2];
			if (!requestOptions) throw new Error('Expected request options');
			expect(lastCall[0]).toBe(expectedRequest.path);
			expect(lastCall[1]).toBe(API_KEY);
			expect(requestOptions).toMatchObject({
				method: expectedRequest.method,
				path: expectedRequest.pathParams,
				query: expectedRequest.query,
				body: expectedRequest.body,
			});
			if (operation.name === 'csv.import') {
				const uploadedFile = requestOptions.formData?.tasks;
				expect(uploadedFile).toBeInstanceOf(File);
				if (!(uploadedFile instanceof File)) {
					throw new Error('CSV request did not contain a file');
				}
				expect(uploadedFile.name).toBe('tasks.csv');
				expect(await uploadedFile.text()).toContain('name,project_id');
			} else {
				expect(requestOptions.formData).toEqual(expectedRequest.formData);
			}
		}
		expect(mockedRequest).toHaveBeenCalledTimes(78);
	});

	it('rejects undocumented input properties before network I/O on every operation', async () => {
		for (const operation of Object.values(nozbeTeamsOperations)) {
			const validInput = inputFor(operation.name);
			expect(operation.input.safeParse(validInput).success).toBe(true);
			if (
				typeof validInput !== 'object' ||
				validInput === null ||
				Array.isArray(validInput)
			) {
				throw new Error(`Missing object input fixture for ${operation.name}`);
			}
			const inputWithUnknownKey = {
				...validInput,
				undocumented: true,
			};
			const parsed = operation.input.safeParse(inputWithUnknownKey);
			expect(parsed.success).toBe(false);
			if (!parsed.success) {
				expect(
					parsed.error.issues.some(
						(issue) => issue.code === 'unrecognized_keys',
					),
				).toBe(true);
			}
			await expect(
				operation.invoke(ctx, inputWithUnknownKey),
			).rejects.toThrow();
		}
		expect(mockedRequest).not.toHaveBeenCalled();
	});

	it('validates projected response fields and keeps full validation without a projection', async () => {
		mockedRequest.mockResolvedValue([
			{ id: ID, name: 'Projected task', author_id: 123 },
		]);
		await expect(
			nozbeTeamsEndpoints.tasks.list.get(ctx, {
				query: { fields: 'id,name' },
			}),
		).resolves.toEqual([{ id: ID, name: 'Projected task' }]);

		mockedRequest.mockResolvedValue([{ id: ID, name: 'Projected task' }]);
		await expect(nozbeTeamsEndpoints.tasks.list.get(ctx, {})).rejects.toThrow();

		mockedRequest.mockResolvedValue({ name: 'Team' });
		await expect(
			nozbeTeamsEndpoints.teams.getById.get(ctx, {
				id: ID,
				query: { fields: 'name' },
			}),
		).resolves.toEqual({ name: 'Team' });

		mockedRequest.mockResolvedValue({ name: 'Team' });
		await expect(
			nozbeTeamsEndpoints.teams.getById.get(ctx, { id: ID }),
		).rejects.toThrow();
	});

	it('forwards the documented task filters including the bracketed key unchanged', async () => {
		mockedRequest.mockResolvedValue([
			{
				id: ID,
				name: 'Priority task',
				author_id: OTHER_ID,
				created_at: 1,
				last_activity_at: 2,
			},
		]);
		const query = {
			project_id: 'task_me',
			ended_at: 'null',
			'priority_position[ne]': 'null',
		};

		await nozbeTeamsEndpoints.tasks.list.get(ctx, { query });

		expect(mockedRequest.mock.calls[0]?.[2]?.query).toEqual(query);
	});

	it('bounds CSV Blob, base64, and data-URL inputs before network I/O', async () => {
		const oversizedBase64 = 'A'.repeat(Math.ceil((CSV_MAX_BYTES + 1) / 3) * 4);
		const inputs = [
			{ tasks: new Blob([new Uint8Array(CSV_MAX_BYTES + 1)]) },
			{ tasks: { base64: oversizedBase64 } },
			{ tasks: { url: `data:text/csv;base64,${oversizedBase64}` } },
		];

		for (const input of inputs) {
			await expect(
				nozbeTeamsEndpoints.csv.import.post(ctx, input),
			).rejects.toThrow(/limit/i);
		}
		expect(mockedRequest).not.toHaveBeenCalled();
	});

	it('rejects null as an undocumented output shape for every operation', () => {
		for (const operation of Object.values(nozbeTeamsOperations)) {
			expect(operation.output.safeParse(null).success).toBe(false);
		}
	});

	it('logs no task, comment, or personal data', async () => {
		mockedRequest.mockResolvedValue({
			id: ID,
			name: 'private-task-title',
			author_id: OTHER_ID,
			created_at: 1,
			last_activity_at: 2,
		});
		await nozbeTeamsEndpoints.tasks.create.post(ctx, {
			body: { name: 'private-task-title' },
		});

		expect(mockedLog).toHaveBeenCalledTimes(1);
		expect(mockedLog.mock.calls[0]?.[2]).toEqual({});
		expect(JSON.stringify(mockedLog.mock.calls)).not.toContain(
			'private-task-title',
		);
	});
});
