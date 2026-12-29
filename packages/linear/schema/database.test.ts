import { LinearIssue, LinearProject } from './database';

describe('linear stored rows keep fields search reads', () => {
	it('issue keeps creator, project, team, labels and cycle', () => {
		const raw = {
			id: 'i1',
			title: 'T',
			priority: 0,
			number: 1,
			identifier: 'ENG-1',
			url: 'u',
			stateId: 's',
			teamId: 't',
			creatorId: 'c',
			creator: { name: 'Ada' },
			project: { name: 'P' },
			team: { name: 'Eng' },
			labels: { nodes: [{ name: 'bug' }] },
			cycle: { number: 3 },
		};
		expect(LinearIssue.parse(raw)).toMatchObject(raw);
	});

	it('project keeps lead', () => {
		const lead = { id: 'u1', name: 'Ada' };
		const row = LinearProject.parse({
			id: 'p1',
			name: 'P',
			state: 'started',
			priority: 1,
			lead,
		});
		expect(row).toMatchObject({ lead });
	});
});
