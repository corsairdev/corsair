import {
	JobSchema,
	JobsGetResponseSchema,
	JobsSearchResponseSchema,
	StatsGetResponseSchema,
} from './endpoints/types';
import {
	JOB_DETAIL,
	JOB_HOURLY,
	JOB_SALARIED,
	JOB_SPARSE,
	STATS_CA,
} from './fixtures';
import { ThejobsapiSchema } from './schema';
import { ThejobsapiJobEntity } from './schema/database';

describe('The Jobs API schema', () => {
	it('declares a semver version and the jobs entity', () => {
		expect(ThejobsapiSchema.version).toMatch(/^\d+\.\d+\.\d+$/);
		expect(Object.keys(ThejobsapiSchema.entities)).toEqual(['jobs']);
	});

	it('accepts the documented job object as a response and as a row', () => {
		for (const job of [JOB_SALARIED, JOB_HOURLY, JOB_SPARSE]) {
			expect(JobSchema.parse(job)).toEqual(job);
			expect(ThejobsapiJobEntity.safeParse(job).success).toBe(true);
		}
	});

	it('requires a whole-number id on a job and on a row', () => {
		for (const id of [undefined, null, '1834', 1.5]) {
			expect(JobSchema.safeParse({ ...JOB_SALARIED, id }).success).toBe(false);
			expect(
				ThejobsapiJobEntity.safeParse({ ...JOB_SALARIED, id }).success,
			).toBe(false);
		}
	});

	it('keeps the row to the job facts: no text, no extra location fields', () => {
		const row = ThejobsapiJobEntity.parse(JOB_DETAIL);
		expect(row).not.toHaveProperty('description_text');
		expect(row).not.toHaveProperty('description_html');
		expect(row).not.toHaveProperty('source_fields');
		expect(row.locations?.[0]).toEqual({
			label: 'Vancouver, BC',
			city: 'Vancouver',
			province: 'BC',
			country: 'CA',
		});
		expect(row.salary).toEqual({
			min: 102960,
			max: 120120,
			currency: 'CAD',
			period: 'YEAR',
		});
	});

	it('accepts a page, the job detail and the stats of the docs', () => {
		expect(
			JobsSearchResponseSchema.parse({
				jobs: [JOB_SALARIED],
				next_cursor: '1834',
			}).next_cursor,
		).toBe('1834');
		expect(JobsGetResponseSchema.parse(JOB_DETAIL)).toEqual(JOB_DETAIL);
		expect(StatsGetResponseSchema.parse(STATS_CA)).toEqual(STATS_CA);
	});

	it('requires next_cursor to be a string or null, never missing', () => {
		expect(JobsSearchResponseSchema.safeParse({ jobs: [] }).success).toBe(
			false,
		);
		expect(
			JobsSearchResponseSchema.safeParse({ jobs: [], next_cursor: null })
				.success,
		).toBe(true);
	});
});
