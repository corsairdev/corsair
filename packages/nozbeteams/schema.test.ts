import {
	NozbeTeamsEndpointInputSchemas,
	NozbeTeamsEndpointOutputSchemas,
	ProjectSchema,
	TagInputSchema,
	TaskInputSchema,
	TaskListItemSchema,
	TeamMemberSchema,
} from './endpoints/types';

describe('Nozbe Teams v1 schemas', () => {
	it('registers input and output schemas for all 78 implemented operations', () => {
		const inputKeys = Object.keys(NozbeTeamsEndpointInputSchemas).sort();
		const outputKeys = Object.keys(NozbeTeamsEndpointOutputSchemas).sort();
		expect(inputKeys).toHaveLength(78);
		expect(outputKeys).toEqual(inputKeys);
	});

	it('rejects unknown task-delete keys after a valid ID', () => {
		const schema = NozbeTeamsEndpointInputSchemas['tasks.delete.delete'];
		const validInput = { id: '0123456789ABCDEF' };
		expect(schema.safeParse(validInput).success).toBe(true);

		const invalid = schema.safeParse({ ...validInput, undocumented: true });
		expect(invalid.success).toBe(false);
		if (!invalid.success) {
			expect(
				invalid.error.issues.some(
					(issue) => issue.code === 'unrecognized_keys',
				),
			).toBe(true);
		}
	});

	it('rejects invalid 16-character IDs and honors pagination bounds', () => {
		const teamById = NozbeTeamsEndpointInputSchemas['teams.getById.get'];
		expect(teamById.safeParse({ id: 'short' }).success).toBe(false);
		expect(
			teamById.safeParse({
				id: '0123456789ABCDEF',
				query: { fields: 'name,id' },
			}).success,
		).toBe(true);

		const projects = NozbeTeamsEndpointInputSchemas['projects.list.get'];
		expect(projects.safeParse({ query: { limit: 1, offset: 0 } }).success).toBe(
			true,
		);
		expect(projects.safeParse({ query: { limit: 10_000 } }).success).toBe(true);
		expect(projects.safeParse({ query: { limit: 10_001 } }).success).toBe(
			false,
		);
		expect(projects.safeParse({ query: { offset: -1 } }).success).toBe(false);
		expect(
			projects.safeParse({ query: { sortBy: 'name,-created_at' } }).success,
		).toBe(true);
		expect(projects.safeParse({ query: { sortBy: 'name;drop' } }).success).toBe(
			false,
		);

		const tasks = NozbeTeamsEndpointInputSchemas['tasks.list.get'];
		expect(
			tasks.safeParse({
				query: {
					project_id: 'task_me',
					ended_at: 'null',
					'priority_position[ne]': 'null',
				},
			}).success,
		).toBe(true);
		expect(
			NozbeTeamsEndpointInputSchemas['tasks.getById.get'].safeParse({
				id: 'task_me',
			}).success,
		).toBe(false);
	});

	it('keeps task create requirements distinct from the optional-field update body', () => {
		const create = NozbeTeamsEndpointInputSchemas['tasks.create.post'];
		const update = NozbeTeamsEndpointInputSchemas['tasks.update.put'];
		expect(create.safeParse({ body: {} }).success).toBe(false);
		expect(create.safeParse({ body: { name: 'Write report' } }).success).toBe(
			true,
		);
		expect(update.safeParse({ id: '0123456789ABCDEF', body: {} }).success).toBe(
			true,
		);
		expect(
			update.safeParse({
				id: '0123456789ABCDEF',
				body: { undocumented_field: true },
			}).success,
		).toBe(false);
	});

	it('matches documented nullable fields, enum values, and task list requirements', () => {
		expect(
			ProjectSchema.safeParse({
				name: 'Planning',
				team_id: '0123456789ABCDEF',
				author_id: 'FEDCBA9876543210',
				created_at: 1,
				last_event_at: 2,
				is_open: true,
				ended_at: null,
			}).success,
		).toBe(true);
		expect(
			TeamMemberSchema.safeParse({
				id: '0123456789ABCDEF',
				team_id: '0123456789ABCDEF',
				user_id: 'FEDCBA9876543210',
				role: 'member',
				status: 'active',
				vacations: null,
			}).success,
		).toBe(true);
		expect(
			TagInputSchema.safeParse({ name: 'Planning', icon: 'calendar' }).success,
		).toBe(false);
		expect(
			TaskListItemSchema.safeParse({
				name: 'Prepare agenda',
				author_id: 'FEDCBA9876543210',
				created_at: 1,
				last_activity_at: 2,
			}).success,
		).toBe(true);
		expect(TaskInputSchema.safeParse({ name: 'Prepare agenda' }).success).toBe(
			true,
		);
	});

	it('rejects null as an undocumented output shape for every operation', () => {
		for (const schema of Object.values(NozbeTeamsEndpointOutputSchemas)) {
			expect(schema.safeParse(null).success).toBe(false);
		}
	});

	it('preserves nonempty task and project records from CSV imports', () => {
		const importedTask = {
			id: '0123456789ABCDEF',
			name: 'Prepare agenda',
			project_id: 'FEDCBA9876543210',
			author_id: 'FEDCBA9876543210',
			created_at: 1,
			last_activity_at: 2,
		};
		const importedProject = {
			id: '0123456789ABCDEF',
			name: 'Planning',
			team_id: 'FEDCBA9876543210',
			author_id: 'FEDCBA9876543210',
			created_at: 1,
			last_event_at: 2,
			is_open: true,
		};
		const output = NozbeTeamsEndpointOutputSchemas['csv.import.post'];

		expect(output.parse([importedTask])).toEqual([importedTask]);
		expect(output.parse([importedProject])).toEqual([importedProject]);
	});
});
