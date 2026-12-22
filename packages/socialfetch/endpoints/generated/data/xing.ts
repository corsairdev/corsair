// Generated from https://www.socialfetch.dev/openapi.json. Edit the generator, not this file.
// Built on first use, one entry at a time. `unknown`: TypeScript widens literals this
// large and then rejects them, so manifest.ts gives them their type and a test checks each.
export const xingOperations: Record<string, () => unknown> = {
	'xing.getJob': () => ({
		vendorId: 'xing.job.get',
		method: 'GET',
		path: '/v1/xing/jobs/{jobId}',
		fields: [['jobId', 'path', 'jobId']],
		input: {
			type: 'object',
			properties: {
				jobId: {
					anyOf: [
						{ type: 'string', minLength: 1, maxLength: 400 },
						{ type: 'integer' },
					],
					description:
						"The job's slug from its URL, e.g. `berlin-senior-solution-engineer-159150774` (search results return it as `slug`), or the full job URL.",
				},
			},
			required: ['jobId'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found'],
					description:
						'`not_found` when the slug names no live job (wrong, or the listing ended).',
				},
				job: {
					type: 'object',
					nullable: true,
					properties: {
						id: { type: 'string' },
						slug: { type: 'string' },
						url: { type: 'string' },
						title: { type: 'string', nullable: true },
						company: { $ref: 'xing.Company' },
						location: { $ref: 'xing.Location', nullable: true },
						locations: { type: 'array', items: { $ref: 'xing.Location' } },
						employmentType: { type: 'string', nullable: true },
						salary: { $ref: 'xing.Salary', nullable: true },
						highlights: { type: 'array', items: { type: 'string' } },
						applyUrl: {
							type: 'string',
							nullable: true,
							description:
								"The employer's application page, when applying happens off XING.",
						},
						externalListing: { type: 'boolean' },
						topJob: { type: 'boolean' },
						postedAt: { type: 'string', nullable: true },
						activeUntil: { type: 'string', nullable: true },
						description: { type: 'string', nullable: true },
						sections: {
							type: 'array',
							description:
								"The description's sections (about the company, tasks, profile, offer, contact) when the employer used XING's template.",
							items: {
								type: 'object',
								properties: {
									title: { type: 'string', nullable: true },
									text: { type: 'string' },
								},
							},
						},
						careerLevel: { type: 'string', nullable: true },
						discipline: { type: 'string', nullable: true },
						industry: { type: 'string', nullable: true },
						remoteOptions: {
							type: 'array',
							items: { type: 'string', enum: ['remote', 'hybrid', 'on_site'] },
						},
						keywords: { type: 'array', items: { type: 'string' } },
						language: { type: 'string', nullable: true },
						jobCode: { type: 'string', nullable: true },
					},
				},
			},
		},
	}),
	'xing.searchJobs': () => ({
		vendorId: 'xing.jobs.search',
		method: 'GET',
		path: '/v1/xing/jobs/search',
		fields: [
			['query', 'query', 'query'],
			['location', 'query', 'location'],
			['employmentType', 'query', 'employmentType'],
			['careerLevel', 'query', 'careerLevel'],
			['remote', 'query', 'remote'],
			['cursor', 'query', 'cursor'],
		],
		input: {
			type: 'object',
			properties: {
				query: {
					type: 'string',
					minLength: 1,
					maxLength: 200,
					description:
						'Search text, e.g. `software engineer`. Up to 200 characters. The search is semantic: it ranks by meaning and rarely returns nothing.',
				},
				location: {
					type: 'string',
					minLength: 1,
					maxLength: 200,
					description:
						'City or region as text, e.g. `Berlin` or `München`. German place names match best.',
				},
				employmentType: {
					type: 'string',
					enum: [
						'full_time',
						'part_time',
						'self_employed',
						'student',
						'seasonal',
						'temporary',
						'volunteer',
					],
					description:
						'Employment type, one of `full_time`, `part_time`, `self_employed`, `student`, `seasonal`, `temporary`, `volunteer`. XING filters on one value at a time.',
				},
				careerLevel: {
					type: 'string',
					enum: [
						'student_intern',
						'entry_level',
						'professional',
						'manager',
						'executive',
						'senior_executive',
					],
					description:
						'Career level, one of `student_intern`, `entry_level`, `professional`, `manager`, `executive`, `senior_executive`. XING filters on one value at a time.',
				},
				remote: {
					type: 'string',
					enum: ['remote', 'hybrid', 'on_site'],
					description:
						'Work arrangement, one of `remote`, `hybrid`, `on_site`. XING filters on one value at a time.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 512,
					description:
						'Cursor from `page.nextCursor` of the previous response. Start without one; it only works with the same search.',
				},
			},
			required: [],
		},
		output: {
			type: 'object',
			properties: {
				jobs: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							id: { type: 'string' },
							slug: { type: 'string' },
							url: { type: 'string' },
							title: { type: 'string', nullable: true },
							company: { $ref: 'xing.Company' },
							location: { $ref: 'xing.Location', nullable: true },
							locations: { type: 'array', items: { $ref: 'xing.Location' } },
							employmentType: { type: 'string', nullable: true },
							salary: { $ref: 'xing.Salary', nullable: true },
							highlights: { type: 'array', items: { type: 'string' } },
							applyUrl: {
								type: 'string',
								nullable: true,
								description:
									"The employer's application page, when applying happens off XING.",
							},
							externalListing: { type: 'boolean' },
							topJob: { type: 'boolean' },
							postedAt: { type: 'string', nullable: true },
							activeUntil: { type: 'string', nullable: true },
						},
					},
				},
				total: {
					type: 'integer',
					nullable: true,
					description:
						'Matching jobs, as XING counts them. Only the first 1,000 can be paged through.',
				},
				totalIsLowerBound: {
					type: 'boolean',
					description:
						'True when XING says `total` is a floor (there are at least that many).',
				},
				page: {
					type: 'object',
					properties: {
						hasMore: { type: 'boolean' },
						nextCursor: { type: 'string', nullable: true },
					},
				},
			},
		},
	}),
};
export const xingDefinitions: Record<string, () => unknown> = {
	'xing.Company': () => ({
		type: 'object',
		properties: {
			name: { type: 'string', nullable: true },
			url: { type: 'string', nullable: true },
			logoUrl: { type: 'string', nullable: true },
			size: { type: 'string', nullable: true },
			industry: { type: 'string', nullable: true },
			city: { type: 'string', nullable: true },
			country: { type: 'string', nullable: true },
		},
	}),
	'xing.Location': () => ({
		type: 'object',
		properties: {
			city: { type: 'string', nullable: true },
			region: { type: 'string', nullable: true },
			postalCode: { type: 'string', nullable: true },
			countryCode: { type: 'string', nullable: true },
		},
	}),
	'xing.Salary': () => ({
		type: 'object',
		properties: {
			minimum: { type: 'number', nullable: true },
			maximum: { type: 'number', nullable: true },
			median: { type: 'number', nullable: true },
			currency: { type: 'string', nullable: true },
			estimated: {
				type: 'boolean',
				description:
					'True when XING estimated the range; false when the employer stated it.',
			},
		},
	}),
};
