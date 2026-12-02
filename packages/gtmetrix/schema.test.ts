import { GtmetrixSchema } from './schema';
import {
	GtmetrixPageEntity,
	GtmetrixReportEntity,
	GtmetrixTagEntity,
	GtmetrixTestEntity,
} from './schema/database';

describe('GtmetrixSchema', () => {
	it('keeps tests, reports, pages and tags in their own tables', () => {
		expect(Object.keys(GtmetrixSchema.entities)).toEqual([
			'tests',
			'reports',
			'pages',
			'tags',
		]);
	});

	it('needs an id and keeps the useful fields', () => {
		expect(GtmetrixTestEntity.safeParse({ state: 'queued' }).success).toBe(
			false,
		);
		expect(
			GtmetrixReportEntity.parse({
				id: 'r1',
				gtmetrix_grade: 'A',
				performance_score: 97,
			}),
		).toEqual({ id: 'r1', gtmetrix_grade: 'A', performance_score: 97 });
		expect(
			GtmetrixPageEntity.parse({ id: 'p1', url: 'https://example.com/' }).url,
		).toBe('https://example.com/');
		expect(GtmetrixTagEntity.parse({ id: 't1', name: 'x' }).name).toBe('x');
	});
});
