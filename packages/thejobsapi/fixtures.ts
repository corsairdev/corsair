// Offline fixtures in the shape of https://thejobsapi.com/docs/jobs. The
// employers, postings and addresses are invented; nothing here came from a
// live call.

export const JOB_SALARIED = {
	id: 1834,
	title: 'Enterprise Account Executive, West',
	organization: 'Northwind Harbour Software',
	url: 'https://careers.northwind-harbour.example/jobs/40528552',
	apply_url: null,
	source: 'rippling',
	source_type: 'ats',
	board: 'northwind-harbour-en',
	status: 'active',
	posted_at: '2026-09-28T17:18:27.000Z',
	first_seen_at: '2026-10-09T04:34:47.000Z',
	updated_at: '2026-10-09T04:34:47.000Z',
	expired_at: null,
	valid_through: null,
	locations: [
		{
			label: 'Vancouver, BC',
			city: 'Vancouver',
			province: 'BC',
			country: 'CA',
			postal_code: null,
			latitude: 49.24966,
			longitude: -123.11934,
			precision: 'city',
		},
	],
	remote: true,
	work_arrangement: 'remote',
	employment_types: ['FULL_TIME'],
	salary: {
		min: 102960,
		max: 120120,
		currency: 'CAD',
		period: 'YEAR',
		source: 'employer',
	},
};

/** Paid by the hour in pounds: must come back exactly as stated. */
export const JOB_HOURLY = {
	id: 1835,
	title: 'Weekend Baker',
	organization: 'Fennel & Rye Bakehouse',
	url: 'https://jobs.fennel-and-rye.example/weekend-baker',
	apply_url: 'https://jobs.fennel-and-rye.example/weekend-baker/apply',
	source: 'greenhouse',
	source_type: 'ats',
	board: 'fennelrye',
	status: 'active',
	posted_at: null,
	first_seen_at: '2026-11-02T09:00:00.000Z',
	updated_at: '2026-11-02T09:00:00.000Z',
	expired_at: null,
	valid_through: null,
	locations: [
		{
			label: 'Glasgow, Scotland',
			city: 'Glasgow',
			region: 'SCT',
			country: 'GB',
			postal_code: null,
			latitude: 55.86515,
			longitude: -4.25763,
			precision: 'city',
		},
	],
	remote: false,
	work_arrangement: 'on_site',
	employment_types: ['PART_TIME'],
	salary: {
		min: 13.5,
		max: 15,
		currency: 'GBP',
		period: 'HOUR',
		source: 'employer',
	},
};

/** A posting with nothing but its id and title, and no stated salary. */
export const JOB_SPARSE = {
	id: 1836,
	title: 'Warehouse Associate',
	salary: null,
};

export const JOB_DETAIL = {
	...JOB_SALARIED,
	description_text:
		'Sell the Northwind Harbour platform to accounts in the west.',
	description_html:
		'<p>Sell the Northwind Harbour platform to accounts in the west.</p>',
	source_fields: {
		version: 1,
		fields: {
			department: { value: 'Sales', source_path: 'department.name' },
		},
	},
};

export const STATS_CA = {
	country: 'CA',
	generated_at: '2026-12-01T12:30:00.000Z',
	by_source: [{ source: 'workday', active_jobs: 41200 }],
	by_province: [{ province: 'ON', active_jobs: 88100 }],
	boards: [
		{
			system: 'greenhouse',
			boards: 5100,
			active: 4800,
			with_country_jobs: 900,
			failing: 12,
		},
	],
};

/** The RFC 7807 body of https://thejobsapi.com/docs/errors. */
export function problem(
	status: number,
	title: string,
	detail: string,
	// `unknown` values: `billing_url` and `quota_exceeded` are extra fields.
	extra: Record<string, unknown> = {},
) {
	return {
		type: `https://httpproblems.com/http-status/${status}`,
		title,
		status,
		detail,
		instance: '/v1/jobs',
		...extra,
	};
}
