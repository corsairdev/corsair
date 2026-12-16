import { LogBrewSchema } from './schema';

describe('LogBrew schema', () => {
	it('declares a semver version', () => {
		expect(LogBrewSchema.version).toMatch(/^\d+\.\d+\.\d+$/);
	});

	it('stores projects and issues with dates parsed', () => {
		const project = LogBrewSchema.entities.projects.parse({
			id: 'p1',
			name: 'checkout-api',
			last_seen_at: '2026-06-01T12:00:00Z',
			created_at: '2026-06-01T10:00:00Z',
		});
		expect(project.last_seen_at).toBeInstanceOf(Date);

		const issue = LogBrewSchema.entities.issues.parse({
			id: 'i1',
			project_id: 'p1',
			title: 'PaymentError',
			severity: 'error',
			status: 'unresolved',
			priority: 'high',
			occurrence_count: 2,
			first_seen_at: '2026-07-13T07:00:00Z',
		});
		expect(issue.first_seen_at).toBeInstanceOf(Date);
	});
});
