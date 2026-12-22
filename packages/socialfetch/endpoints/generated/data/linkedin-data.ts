// Generated from https://www.socialfetch.dev/openapi.json. Edit the generator, not this file.
// Built on first use, one entry at a time. manifest.ts reads them.
export const linkedinDataOperations: Record<string, () => unknown> = {
	'linkedinData.getCompany': () => ({
		vendorId: 'linkedin.data.company.get.v2',
		method: 'GET',
		path: '/v2/linkedin/data/companies',
		fields: [
			['slug', 'query', 'slug'],
			['id', 'query', 'id'],
		],
		input: {
			type: 'object',
			properties: {
				slug: {
					type: 'string',
					description:
						"The company's slug, the part after /company/ in its LinkedIn URL, e.g. `stripe`. The company page URL is accepted too. A slug can change: prefer `id`. Give `slug` or `id`, not both.",
				},
				id: {
					anyOf: [
						{
							type: 'string',
							minLength: 1,
							maxLength: 200,
							pattern: '^org_[A-Za-z0-9_-]+$',
						},
						{ type: 'integer' },
					],
					description:
						"The company's ID (`org_…`) from a Data company search, a position on a Data profile or a job change. It never changes. Give `id` or `slug`, not both.",
				},
			},
			required: [],
		},
		output: {
			type: 'object',
			properties: {
				sourceFamily: { type: 'string', enum: ['data'] },
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				company: { $ref: 'linkedinData.Company', nullable: true },
				page: { $ref: 'linkedinData.Page', nullable: true },
				reportedTotal: {
					type: 'number',
					nullable: true,
					description:
						"How many results LinkedIn reports for the whole list, when it gives a count; `null` when it doesn't. People and company searches can stop counting at 1,000, so `1000` there means at least 1,000.",
				},
			},
		},
	}),
	'linkedinData.getCompanyEmployees': () => ({
		vendorId: 'linkedin.data.company.employees.v2',
		method: 'GET',
		path: '/v2/linkedin/data/companies/employees',
		fields: [
			['cursor', 'query', 'cursor'],
			['limit', 'query', 'limit'],
			['slug', 'query', 'slug'],
			['companyId', 'query', 'companyId'],
			['currentOnly', 'query', 'currentOnly'],
			['title', 'query', 'title'],
			['geoCountryCode', 'query', 'geoCountryCode'],
			['geoCity', 'query', 'geoCity'],
			['startYear', 'query', 'startYear'],
			['startMonth', 'query', 'startMonth'],
			['sort', 'query', 'sort'],
		],
		input: {
			type: 'object',
			properties: {
				cursor: { type: 'string', minLength: 1, maxLength: 16384 },
				limit: {
					type: 'integer',
					minimum: 1,
					maximum: 50,
					default: 20,
					description: 'Results per page, 1 to 50. Default 20.',
				},
				slug: {
					type: 'string',
					description:
						"The company's slug, the part after /company/ in its LinkedIn URL, e.g. `openai`. The company page URL is accepted too. A slug can change: prefer `companyId`. A slug that matches no company gives an empty list, charged like any completed list. Give `slug` or `companyId`, not both.",
				},
				companyId: {
					anyOf: [
						{
							type: 'string',
							minLength: 1,
							maxLength: 200,
							pattern: '^org_[A-Za-z0-9_-]+$',
						},
						{ type: 'integer' },
					],
					description:
						"The company's ID (`org_…`) from a Data company lookup or search, or from a position on a Data profile. It never changes. An ID that matches no company gives an empty list, charged like any completed list. Give `companyId` or `slug`, not both.",
				},
				currentOnly: {
					type: 'boolean',
					default: false,
					description:
						'`true`: only people who work there now. `false` (the default): former employees too.',
				},
				title: {
					type: 'string',
					minLength: 3,
					maxLength: 2000,
					description:
						'Words from a job title held there, e.g. `software engineer` matches `Senior Software Engineer`. Partial match, any case, at least 3 characters.',
				},
				geoCountryCode: {
					type: 'string',
					pattern: '^[A-Za-z]{2}$',
					description:
						'Country the person lives in now, as a two-letter ISO code, e.g. `GB` or `US`. Any case.',
				},
				geoCity: {
					type: 'string',
					minLength: 3,
					maxLength: 2000,
					description:
						'City the person lives in now, e.g. `London`. Partial match, at least 3 characters.',
				},
				startYear: {
					type: 'integer',
					minimum: 1900,
					maximum: 2026,
					description:
						'People who started there in this year, from 1900 to this year.',
				},
				startMonth: {
					type: 'integer',
					minimum: 1,
					maximum: 12,
					description:
						'With `startYear`: people who started in this month of it, 1 to 12.',
				},
				sort: {
					type: 'string',
					enum: ['newest', 'oldest', 'recently_left'],
					description:
						'`newest`: the most recent starters first. `oldest`: the longest-serving first. `recently_left`: the most recent leavers first (needs `currentOnly=false`).',
				},
			},
			required: [],
		},
		output: {
			type: 'object',
			properties: {
				sourceFamily: { type: 'string', enum: ['data'] },
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				people: {
					type: 'array',
					nullable: true,
					items: { $ref: 'linkedinData.People' },
				},
				page: { $ref: 'linkedinData.Page', nullable: true },
				reportedTotal: {
					type: 'number',
					nullable: true,
					description:
						"How many results LinkedIn reports for the whole list, when it gives a count; `null` when it doesn't. People and company searches can stop counting at 1,000, so `1000` there means at least 1,000.",
				},
			},
		},
	}),
	'linkedinData.getCompanyHeadcount': () => ({
		vendorId: 'linkedin.data.company.headcount.v2',
		method: 'GET',
		path: '/v2/linkedin/data/companies/headcount',
		fields: [
			['id', 'query', 'id'],
			['slug', 'query', 'slug'],
			['by', 'query', 'by'],
			['keys', 'query', 'keys'],
			['from', 'query', 'from'],
			['to', 'query', 'to'],
		],
		input: {
			type: 'object',
			properties: {
				id: {
					anyOf: [
						{
							type: 'string',
							minLength: 1,
							maxLength: 200,
							pattern: '^org_[A-Za-z0-9_-]+$',
						},
						{ type: 'integer' },
					],
					description:
						"The organization's permanent Data identifier, `org_…`, as the Data company lookup and the other workforce endpoints return it. Prefer it to `slug`: it never changes.",
				},
				slug: {
					type: 'string',
					description:
						"The organization's LinkedIn slug, such as `openai` for linkedin.com/company/openai. A company page URL is accepted. Slugs can change; `id` doesn't.",
				},
				by: {
					type: 'string',
					enum: ['total', 'department', 'seniority', 'country'],
					description:
						'How to split the series: `total` (the default: one group, `all`), `department`, `seniority` or `country` (where people live). Each split returns one group per key.',
				},
				keys: {
					type: 'string',
					minLength: 1,
					maxLength: 2000,
					description:
						'Comma-separated keys to return, only with `by=department`, `by=seniority` or `by=country`; omit for all of them. Departments: `engineering`, `research_science`, `data_ml`, `product`, `design`, `it_security`, `sales`, `marketing`, `customer_success_support`, `consulting_services`, `operations`, `finance`, `legal`, `people_hr`, `education`, `healthcare`, `retail_hospitality`, `skilled_trades_manufacturing`, `other`, `unclassified`. Seniority levels: `intern`, `junior`, `mid`, `senior_ic`, `manager`, `director`, `vp`, `c_suite`, `unclassified`.',
				},
				from: {
					type: 'string',
					description:
						'First month, `YYYY-MM`, 2010-01 or later. Defaults to 23 months before `to`, giving 24 months.',
				},
				to: {
					type: 'string',
					description:
						'Last month, `YYYY-MM`, up to the current month. Defaults to the current month, which is partial.',
				},
			},
			required: [],
		},
		output: {
			type: 'object',
			properties: {
				sourceFamily: { type: 'string', enum: ['data'] },
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				headcount: {
					type: 'object',
					nullable: true,
					properties: {
						organizationId: {
							type: 'string',
							description:
								"The organization's permanent Data identifier (`org_…`). Pass it as `id` to the other workforce endpoints and to the Data company lookup.",
						},
						by: {
							type: 'string',
							enum: ['total', 'department', 'seniority', 'country'],
							description:
								'How the series is split: `total` (one group, `all`), `department`, `seniority` or `country`.',
						},
						groups: {
							type: 'array',
							description:
								'One group per key, sorted by key. A key you asked for that has no people is left out, so this can be empty.',
							items: { $ref: 'linkedinData.Group' },
						},
					},
				},
				page: { $ref: 'linkedinData.Page', nullable: true },
				reportedTotal: {
					type: 'number',
					nullable: true,
					description:
						"How many results LinkedIn reports for the whole list, when it gives a count; `null` when it doesn't. People and company searches can stop counting at 1,000, so `1000` there means at least 1,000.",
				},
			},
		},
	}),
	'linkedinData.getCompanyTalentFlows': () => ({
		vendorId: 'linkedin.data.company.talentFlows.v2',
		method: 'GET',
		path: '/v2/linkedin/data/companies/talent-flows',
		fields: [
			['id', 'query', 'id'],
			['slug', 'query', 'slug'],
			['direction', 'query', 'direction'],
			['fromYear', 'query', 'fromYear'],
			['toYear', 'query', 'toYear'],
			['department', 'query', 'department'],
			['seniority', 'query', 'seniority'],
			['limit', 'query', 'limit'],
		],
		input: {
			type: 'object',
			properties: {
				id: {
					anyOf: [
						{
							type: 'string',
							minLength: 1,
							maxLength: 200,
							pattern: '^org_[A-Za-z0-9_-]+$',
						},
						{ type: 'integer' },
					],
					description:
						"The organization's permanent Data identifier, `org_…`, as the Data company lookup and the other workforce endpoints return it. Prefer it to `slug`: it never changes.",
				},
				slug: {
					type: 'string',
					description:
						"The organization's LinkedIn slug, such as `openai` for linkedin.com/company/openai. A company page URL is accepted. Slugs can change; `id` doesn't.",
				},
				direction: {
					type: 'string',
					enum: ['out', 'in'],
					default: 'out',
					description:
						'`out` (the default): where people went after leaving. `in`: where people came from before joining.',
				},
				fromYear: {
					type: 'integer',
					minimum: 2010,
					maximum: 9999,
					description:
						'First year counted, 2010 or later. Defaults to two years before `toYear`. A move counts in the year the person started at the new organization.',
				},
				toYear: {
					type: 'integer',
					minimum: 2010,
					maximum: 9999,
					description:
						'Last year counted, up to the current year, which is partial. Defaults to the current year.',
				},
				department: {
					type: 'string',
					enum: [
						'engineering',
						'research_science',
						'data_ml',
						'product',
						'design',
						'it_security',
						'sales',
						'marketing',
						'customer_success_support',
						'consulting_services',
						'operations',
						'finance',
						'legal',
						'people_hr',
						'education',
						'healthcare',
						'retail_hospitality',
						'skilled_trades_manufacturing',
						'other',
						'unclassified',
					],
					description:
						'Only people whose last role at the organization they left was in this department: `engineering`, `research_science`, `data_ml`, `product`, `design`, `it_security`, `sales`, `marketing`, `customer_success_support`, `consulting_services`, `operations`, `finance`, `legal`, `people_hr`, `education`, `healthcare`, `retail_hospitality`, `skilled_trades_manufacturing`, `other`, `unclassified`.',
				},
				seniority: {
					type: 'string',
					enum: [
						'intern',
						'junior',
						'mid',
						'senior_ic',
						'manager',
						'director',
						'vp',
						'c_suite',
						'unclassified',
					],
					description:
						'Only people whose last role at the organization they left was at this level: `intern`, `junior`, `mid`, `senior_ic`, `manager`, `director`, `vp`, `c_suite`, `unclassified`.',
				},
				limit: {
					type: 'integer',
					minimum: 1,
					maximum: 50,
					default: 20,
					description: 'How many organizations to return, 1–50.',
				},
			},
			required: [],
		},
		output: {
			type: 'object',
			properties: {
				sourceFamily: { type: 'string', enum: ['data'] },
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				talentFlows: {
					type: 'object',
					nullable: true,
					properties: {
						organizationId: {
							type: 'string',
							description:
								"The organization's permanent Data identifier (`org_…`). Pass it as `id` to the other workforce endpoints and to the Data company lookup.",
						},
						direction: {
							type: 'string',
							enum: ['out', 'in'],
							description:
								'`out`: organizations people moved to after leaving this one. `in`: organizations people came from before joining it.',
						},
						fromYear: {
							type: 'integer',
							nullable: true,
							description:
								'First year counted. A move counts in the year the person started at the new organization.',
						},
						toYear: { type: 'integer', nullable: true },
						companies: {
							type: 'array',
							description:
								'Counterpart organizations, most people first. Only organizations with at least 2 moves in either direction overall are listed, so with a narrow window or filter a listed organization can show fewer. Empty when no moves match.',
							items: {
								type: 'object',
								properties: {
									id: {
										type: 'string',
										description:
											"The counterpart organization's Data identifier (`org_…`). Pass it as `id` to the workforce endpoints or the Data company lookup.",
									},
									name: { type: 'string', nullable: true },
									slug: {
										type: 'string',
										nullable: true,
										description:
											"The organization's public LinkedIn slug, as in `linkedin.com/company/{slug}`. Can change over time; `id` doesn't.",
									},
									logoUrl: {
										type: 'string',
										nullable: true,
										description:
											"Logo image URL. It is a signed link that expires after a while, so download the image rather than storing the URL. Null when there's no logo.",
									},
									people: { type: 'integer', nullable: true },
								},
							},
						},
					},
				},
				page: { $ref: 'linkedinData.Page', nullable: true },
				reportedTotal: {
					type: 'number',
					nullable: true,
					description:
						"How many results LinkedIn reports for the whole list, when it gives a count; `null` when it doesn't. People and company searches can stop counting at 1,000, so `1000` there means at least 1,000.",
				},
			},
		},
	}),
	'linkedinData.getCompanyWorkforce': () => ({
		vendorId: 'linkedin.data.company.workforce.v2',
		method: 'GET',
		path: '/v2/linkedin/data/companies/workforce',
		fields: [
			['id', 'query', 'id'],
			['slug', 'query', 'slug'],
		],
		input: {
			type: 'object',
			properties: {
				id: {
					anyOf: [
						{
							type: 'string',
							minLength: 1,
							maxLength: 200,
							pattern: '^org_[A-Za-z0-9_-]+$',
						},
						{ type: 'integer' },
					],
					description:
						"The organization's permanent Data identifier, `org_…`, as the Data company lookup and the other workforce endpoints return it. Prefer it to `slug`: it never changes.",
				},
				slug: {
					type: 'string',
					description:
						"The organization's LinkedIn slug, such as `openai` for linkedin.com/company/openai. A company page URL is accepted. Slugs can change; `id` doesn't.",
				},
			},
			required: [],
		},
		output: {
			type: 'object',
			properties: {
				sourceFamily: { type: 'string', enum: ['data'] },
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				workforce: {
					type: 'object',
					nullable: true,
					properties: {
						organizationId: {
							type: 'string',
							description:
								"The organization's permanent Data identifier (`org_…`). Pass it as `id` to the other workforce endpoints and to the Data company lookup.",
						},
						dataMonth: {
							type: 'string',
							nullable: true,
							description:
								'The month the data was refreshed, `YYYY-MM`. Current-staff metrics (size, education, AI, age, tenure) describe the organization as of this month.',
						},
						period12m: {
							type: 'object',
							nullable: true,
							description:
								'The 12 months every 12-month metric covers. It ends four months before `dataMonth`, because recent months are still filling in.',
							properties: {
								from: { type: 'string', nullable: true },
								to: { type: 'string', nullable: true },
							},
						},
						lastYear: {
							type: 'integer',
							nullable: true,
							description:
								'The calendar year the talent-movement metrics (`movedInLastYear`, `movedOutLastYear`, `netFlowLastYear`) cover.',
						},
						metrics: {
							type: 'object',
							description:
								'Workforce numbers. Counts describe the employees we see, so read them with `staff` and `coverage`.',
							properties: {
								staff: {
									type: 'integer',
									nullable: true,
									description:
										"Current employees we see for this organization. Null when it can't be computed reliably for this organization.",
								},
								coverage: {
									type: 'number',
									nullable: true,
									description:
										'`staff` divided by the employee count the organization reports publicly. 1 means we see as many people as it reports; it can be above 1 when the reported count is out of date or low.',
								},
								sideJobPct: {
									type: 'number',
									nullable: true,
									description:
										"Share of `staff` for whom this isn't their only current job, in percent (0–100). Null when it can't be computed reliably for this organization.",
								},
								sideGig: {
									type: 'boolean',
									nullable: true,
									description:
										'`true` when most people list this organization next to another job, as with freelance and gig marketplaces. These organizations are left out of the indexes and leaderboards. Null when not reported.',
								},
								growth12mPct: {
									type: 'number',
									nullable: true,
									description:
										"Headcount change over `period12m`, in percent. Negative when the organization shrank. Null when it can't be computed reliably for this organization.",
								},
								hires12m: {
									type: 'integer',
									nullable: true,
									description:
										"People who joined over `period12m`. Null when it can't be computed reliably for this organization.",
								},
								departures12m: {
									type: 'integer',
									nullable: true,
									description:
										"People who left over `period12m`. Null when it can't be computed reliably for this organization.",
								},
								attrition12mPct: {
									type: 'number',
									nullable: true,
									description:
										"Departures over `period12m` as a percentage of average headcount. Null when it can't be computed reliably for this organization.",
								},
								layoffRatio: {
									type: 'number',
									nullable: true,
									description:
										'The departure rate in the last 3 months of `period12m` divided by its average over the 12 months before them. 1 is the usual pace; 2 means people are leaving twice as fast as usual.',
								},
								execDepartures12m: {
									type: 'integer',
									nullable: true,
									description:
										"VPs and C-level executives who left over `period12m`. Null when it can't be computed reliably for this organization.",
								},
								joinedLast12m: {
									type: 'integer',
									nullable: true,
									description:
										"Current employees who started in the last 12 months. Null when it can't be computed reliably for this organization.",
								},
								retention6mPct: {
									type: 'number',
									nullable: true,
									description:
										'Of the people who joined during a 12-month period, the percentage still at the organization 6 months after joining. Uses the most recent period that has had the full 6 months to play out.',
								},
								retention12mPct: {
									type: 'number',
									nullable: true,
									description:
										"As `retention6mPct`, 12 months after joining. Null when it can't be computed reliably for this organization, or when fewer than 10 people are behind it.",
								},
								retention24mPct: {
									type: 'number',
									nullable: true,
									description:
										"As `retention6mPct`, 24 months after joining. Null when it can't be computed reliably for this organization, or when fewer than 10 people are behind it.",
								},
								rehires12m: {
									type: 'integer',
									nullable: true,
									description:
										"People who joined over `period12m` after working here before, with a gap of 6 months or more. Null when it can't be computed reliably for this organization, or when fewer than 10 people are behind it.",
								},
								rehirePct: {
									type: 'number',
									nullable: true,
									description:
										"Rehires as a percentage of everyone who joined over `period12m`. Null when it can't be computed reliably for this organization, or when fewer than 10 people are behind it.",
								},
								promotions12m: {
									type: 'integer',
									nullable: true,
									description:
										'Moves to a higher level at this organization over `period12m` (intern, junior, mid, senior individual contributor, manager, director, VP, C-level), as people record them on their profiles.',
								},
								promotionRatePct: {
									type: 'number',
									nullable: true,
									description:
										"Promotions over `period12m` per 100 employees whose level is known. Null when it can't be computed reliably for this organization, or when fewer than 10 people are behind it.",
								},
								movedInLastYear: {
									type: 'integer',
									nullable: true,
									description:
										"People who joined from another organization during the calendar year `lastYear`. Null when it can't be computed reliably for this organization.",
								},
								movedOutLastYear: {
									type: 'integer',
									nullable: true,
									description:
										"People who left for another organization during the calendar year `lastYear`. Null when it can't be computed reliably for this organization.",
								},
								netFlowLastYear: {
									type: 'integer',
									nullable: true,
									description:
										"`movedInLastYear` minus `movedOutLastYear`. Negative when more people left for other organizations than came from them. Null when it can't be computed reliably for this organization.",
								},
								tenureMedianMonths: {
									type: 'number',
									nullable: true,
									description:
										"Median time current employees have spent at this organization, in months. Null when it can't be computed reliably for this organization.",
								},
								experienceMedianYears: {
									type: 'number',
									nullable: true,
									description:
										"Median career length of current employees, in years. Null when it can't be computed reliably for this organization.",
								},
								ageMedian: {
									type: 'number',
									nullable: true,
									description:
										"Median estimated age of current employees, in years. Null when it can't be computed reliably for this organization.",
								},
								ageKnown: {
									type: 'integer',
									nullable: true,
									description:
										"Current employees with an age estimate. Null when it can't be computed reliably for this organization.",
								},
								eduKnown: {
									type: 'integer',
									nullable: true,
									description:
										"Current employees whose highest education level is known. Null when it can't be computed reliably for this organization.",
								},
								bachelor: {
									type: 'integer',
									nullable: true,
									description:
										"Of `eduKnown`, employees whose highest level is a bachelor's degree. Null when it can't be computed reliably for this organization.",
								},
								master: {
									type: 'integer',
									nullable: true,
									description:
										"Of `eduKnown`, employees whose highest level is a master's degree. Null when it can't be computed reliably for this organization.",
								},
								doctorate: {
									type: 'integer',
									nullable: true,
									description:
										"Of `eduKnown`, employees whose highest level is a doctorate. Null when it can't be computed reliably for this organization.",
								},
								mba: {
									type: 'integer',
									nullable: true,
									description:
										"Current employees holding an MBA. Null when it can't be computed reliably for this organization.",
								},
								stemKnown: {
									type: 'integer',
									nullable: true,
									description:
										"Current employees whose field of study is known. Null when it can't be computed reliably for this organization.",
								},
								stem: {
									type: 'integer',
									nullable: true,
									description:
										"Of `stemKnown`, employees who studied science, technology, engineering or mathematics. Null when it can't be computed reliably for this organization.",
								},
								aiCorePeople: {
									type: 'integer',
									nullable: true,
									description:
										"Current employees in an AI role or with deep AI skills. Null when it can't be computed reliably for this organization.",
								},
								aiAnyPeople: {
									type: 'integer',
									nullable: true,
									description:
										"Current employees with any AI role, skill or certification. Null when it can't be computed reliably for this organization.",
								},
								aiTitlePeople: {
									type: 'integer',
									nullable: true,
									description:
										"Current employees whose job title is an AI role. Null when it can't be computed reliably for this organization.",
								},
								aiCoursePeople: {
									type: 'integer',
									nullable: true,
									description:
										"Current employees who completed an online AI course. Null when it can't be computed reliably for this organization.",
								},
							},
						},
					},
				},
				page: { $ref: 'linkedinData.Page', nullable: true },
				reportedTotal: {
					type: 'number',
					nullable: true,
					description:
						"How many results LinkedIn reports for the whole list, when it gives a count; `null` when it doesn't. People and company searches can stop counting at 1,000, so `1000` there means at least 1,000.",
				},
			},
		},
	}),
	'linkedinData.getInstitution': () => ({
		vendorId: 'linkedin.data.institution.get.v2',
		method: 'GET',
		path: '/v2/linkedin/data/institutions',
		fields: [['normalizedName', 'query', 'normalizedName']],
		input: {
			type: 'object',
			properties: {
				normalizedName: {
					type: 'string',
					minLength: 1,
					maxLength: 200,
					description:
						"The institution's normalized name: its name in lower case, e.g. `stanford university`. Matched exactly, so `stanford` and `stanford university` are different records: take it from an institution search. Required.",
				},
			},
			required: ['normalizedName'],
		},
		output: {
			type: 'object',
			properties: {
				sourceFamily: { type: 'string', enum: ['data'] },
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				institution: { $ref: 'linkedinData.Institution', nullable: true },
				page: { $ref: 'linkedinData.Page', nullable: true },
				reportedTotal: {
					type: 'number',
					nullable: true,
					description:
						"How many results LinkedIn reports for the whole list, when it gives a count; `null` when it doesn't. People and company searches can stop counting at 1,000, so `1000` there means at least 1,000.",
				},
			},
		},
	}),
	'linkedinData.getInstitutionAlumni': () => ({
		vendorId: 'linkedin.data.institution.alumni.v2',
		method: 'GET',
		path: '/v2/linkedin/data/institutions/alumni',
		fields: [
			['page', 'query', 'page'],
			['limit', 'query', 'limit'],
			['cursor', 'query', 'cursor'],
			['institutionId', 'query', 'institutionId'],
			['normalizedName', 'query', 'normalizedName'],
			['currentOnly', 'query', 'currentOnly'],
			['degree', 'query', 'degree'],
			['fieldOfStudy', 'query', 'fieldOfStudy'],
			['geoCity', 'query', 'geoCity'],
			['geoCountryCode', 'query', 'geoCountryCode'],
			['startYearMin', 'query', 'startYearMin'],
			['startYearMax', 'query', 'startYearMax'],
			['endYearMin', 'query', 'endYearMin'],
			['endYearMax', 'query', 'endYearMax'],
			['sort', 'query', 'sort'],
		],
		input: {
			type: 'object',
			properties: {
				page: {
					type: 'integer',
					minimum: 1,
					maximum: 10000,
					default: 1,
					description:
						'Page number, from 1 to 10000. Default 1. Or follow `page.nextCursor`.',
				},
				limit: {
					type: 'integer',
					minimum: 1,
					maximum: 50,
					default: 20,
					description: 'Results per page, 1 to 50. Default 20.',
				},
				cursor: { type: 'string', minLength: 1, maxLength: 16384 },
				institutionId: {
					anyOf: [
						{
							type: 'string',
							minLength: 1,
							maxLength: 200,
							pattern: '^inst_[A-Za-z0-9_-]+$',
						},
						{ type: 'integer' },
					],
					description:
						"The institution's ID (`inst_…`) from an institution search or a profile's education. Prefer it to `normalizedName`, which can match a different record than you expect. Give `institutionId` or `normalizedName`, not both.",
				},
				normalizedName: {
					type: 'string',
					minLength: 1,
					maxLength: 200,
					description:
						"The institution's normalized name: its name in lower case, e.g. `stanford university`. Matched exactly, so `stanford` and `stanford university` are different records: take it from an institution search. Give `normalizedName` or `institutionId`, not both.",
				},
				currentOnly: {
					type: 'boolean',
					default: false,
					description:
						'`true`: only current students, with no end year or one still to come. `false` (the default): alumni too.',
				},
				degree: {
					type: 'string',
					minLength: 3,
					maxLength: 2000,
					description:
						'Words from the degree, e.g. `Master` matches `Master of Science`. Partial match, at least 3 characters.',
				},
				fieldOfStudy: {
					type: 'string',
					minLength: 3,
					maxLength: 2000,
					description:
						'Words from the field of study, e.g. `Computer` matches `Computer Science`. Partial match, at least 3 characters.',
				},
				geoCity: {
					type: 'string',
					minLength: 3,
					maxLength: 2000,
					description:
						'City the person lives in now, e.g. `London`. Partial match, at least 3 characters.',
				},
				geoCountryCode: {
					type: 'string',
					pattern: '^[A-Za-z]{2}$',
					description:
						'Country the person lives in now, as a two-letter ISO code, e.g. `GB` or `US`. Any case.',
				},
				startYearMin: {
					type: 'integer',
					minimum: 1900,
					maximum: 2036,
					description:
						'Started in this year or later, from 1900 to 10 years from now.',
				},
				startYearMax: {
					type: 'integer',
					minimum: 1900,
					maximum: 2036,
					description:
						'Started in this year or earlier, from 1900 to 10 years from now.',
				},
				endYearMin: {
					type: 'integer',
					minimum: 1900,
					maximum: 2036,
					description:
						'Finished in this year or later, from 1900 to 10 years from now.',
				},
				endYearMax: {
					type: 'integer',
					minimum: 1900,
					maximum: 2036,
					description:
						'Finished in this year or earlier, from 1900 to 10 years from now.',
				},
				sort: {
					type: 'string',
					enum: ['newest', 'oldest', 'recently_graduated'],
					description:
						'`newest`: the latest starters first. `oldest`: the earliest starters first. `recently_graduated`: the latest to finish first.',
				},
			},
			required: [],
		},
		output: {
			type: 'object',
			properties: {
				sourceFamily: { type: 'string', enum: ['data'] },
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				alumni: {
					type: 'array',
					nullable: true,
					items: {
						type: 'object',
						properties: {
							dataId: {
								type: 'string',
								nullable: true,
								description:
									"The person's permanent Data ID (`prsn_…`): pass it as `id` to the Data profile.",
							},
							entityId: {
								type: 'string',
								nullable: true,
								description:
									'LinkedIn person entity ID (`ACoA…`) when observed: the live person routes take it.',
							},
							url: { type: 'string', nullable: true },
							handle: { type: 'string', nullable: true },
							firstName: { type: 'string', nullable: true },
							lastName: { type: 'string', nullable: true },
							isCreator: { type: 'boolean', nullable: true },
							isPremium: { type: 'boolean', nullable: true },
							isInfluencer: { type: 'boolean', nullable: true },
							isOpenToWork: { type: 'boolean', nullable: true },
							isHiring: { type: 'boolean', nullable: true },
							followerCount: { type: 'number', nullable: true },
							connectionsCount: { type: 'number', nullable: true },
							profilePictures: {
								type: 'array',
								nullable: true,
								items: {
									type: 'object',
									properties: {
										url: { type: 'string', nullable: true },
										width: { type: 'number', nullable: true },
										height: { type: 'number', nullable: true },
									},
								},
							},
							backgroundImages: {
								type: 'array',
								nullable: true,
								items: {
									type: 'object',
									properties: {
										url: { type: 'string', nullable: true },
										width: { type: 'number', nullable: true },
										height: { type: 'number', nullable: true },
									},
								},
							},
							headline: { type: 'string', nullable: true },
							geo: { $ref: 'linkedinData.Geo', nullable: true },
							updatedAt: { type: 'string', nullable: true },
							geoCity: { type: 'string', nullable: true },
							geoFull: { type: 'string', nullable: true },
							geoCountry: { type: 'string', nullable: true },
							geoCountryCode: { type: 'string', nullable: true },
							summary: { type: 'string', nullable: true },
							languages: {
								type: 'array',
								nullable: true,
								items: {
									type: 'object',
									properties: {
										name: { type: 'string', nullable: true },
										proficiency: { type: 'string', nullable: true },
									},
								},
							},
							primaryLanguage: { type: 'string', nullable: true },
							education: {
								type: 'object',
								nullable: true,
								properties: {
									start: {
										type: 'object',
										nullable: true,
										properties: {
											day: { type: 'number', nullable: true },
											month: { type: 'number', nullable: true },
											year: { type: 'number', nullable: true },
										},
									},
									end: {
										type: 'object',
										nullable: true,
										properties: {
											day: { type: 'number', nullable: true },
											month: { type: 'number', nullable: true },
											year: { type: 'number', nullable: true },
										},
									},
									url: { type: 'string', nullable: true },
									logo: {
										type: 'array',
										nullable: true,
										items: {
											type: 'object',
											properties: {
												url: { type: 'string', nullable: true },
												width: { type: 'number', nullable: true },
												height: { type: 'number', nullable: true },
											},
										},
									},
									grade: { type: 'string', nullable: true },
									degree: { type: 'string', nullable: true },
									schoolId: { type: 'string', nullable: true },
									schoolIdV2: { type: 'string', nullable: true },
									activities: { type: 'string', nullable: true },
									schoolName: { type: 'string', nullable: true },
									description: { type: 'string', nullable: true },
									fieldOfStudy: { type: 'string', nullable: true },
								},
							},
						},
					},
				},
				page: { $ref: 'linkedinData.Page', nullable: true },
				reportedTotal: {
					type: 'number',
					nullable: true,
					description:
						"How many results LinkedIn reports for the whole list, when it gives a count; `null` when it doesn't. People and company searches can stop counting at 1,000, so `1000` there means at least 1,000.",
				},
			},
		},
	}),
	'linkedinData.getProfile': () => ({
		vendorId: 'linkedin.data.profile.get.v2',
		method: 'GET',
		path: '/v2/linkedin/data/profiles',
		fields: [
			['handle', 'query', 'handle'],
			['id', 'query', 'id'],
		],
		input: {
			type: 'object',
			properties: {
				handle: {
					type: 'string',
					description:
						"The person's LinkedIn handle, the part after /in/ in their profile URL, e.g. `ryanroslansky`. A /in/{handle} URL is accepted. A handle can change: prefer `id`. Give `handle` or `id`, not both.",
				},
				id: {
					anyOf: [
						{
							type: 'string',
							minLength: 1,
							maxLength: 200,
							pattern: '^prsn_[A-Za-z0-9_-]+$',
						},
						{ type: 'integer' },
					],
					description:
						"The person's ID (`prsn_…`) from any Data record: a search, an employee list, alumni or a job change. It never changes. Give `id` or `handle`, not both.",
				},
			},
			required: [],
		},
		output: {
			type: 'object',
			properties: {
				sourceFamily: { type: 'string', enum: ['data'] },
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				profile: { $ref: 'linkedinData.People', nullable: true },
				page: { $ref: 'linkedinData.Page', nullable: true },
				reportedTotal: {
					type: 'number',
					nullable: true,
					description:
						"How many results LinkedIn reports for the whole list, when it gives a count; `null` when it doesn't. People and company searches can stop counting at 1,000, so `1000` there means at least 1,000.",
				},
			},
		},
	}),
	'linkedinData.getSkill': () => ({
		vendorId: 'linkedin.data.skill.get.v2',
		method: 'GET',
		path: '/v2/linkedin/data/skills/{id}',
		fields: [['id', 'path', 'id']],
		input: {
			type: 'object',
			properties: {
				id: {
					anyOf: [
						{
							type: 'string',
							minLength: 1,
							maxLength: 200,
							pattern: '^skl_[0-9a-v]+$',
						},
						{ type: 'integer' },
					],
					description:
						"The skill's identifier (`skl_…`), from a skill search or a skill on a profile.",
				},
			},
			required: ['id'],
		},
		output: {
			type: 'object',
			properties: {
				sourceFamily: { type: 'string', enum: ['data'] },
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				skill: { $ref: 'linkedinData.Skill', nullable: true },
				page: { $ref: 'linkedinData.Page', nullable: true },
				reportedTotal: {
					type: 'number',
					nullable: true,
					description:
						"How many results LinkedIn reports for the whole list, when it gives a count; `null` when it doesn't. People and company searches can stop counting at 1,000, so `1000` there means at least 1,000.",
				},
			},
		},
	}),
	'linkedinData.getWorkforceIndex': () => ({
		vendorId: 'linkedin.data.workforce.indexes.v2',
		method: 'GET',
		path: '/v2/linkedin/data/workforce/indexes',
		fields: [
			['country', 'query', 'country'],
			['industry', 'query', 'industry'],
			['list', 'query', 'list'],
			['by', 'query', 'by'],
			['keys', 'query', 'keys'],
			['from', 'query', 'from'],
			['to', 'query', 'to'],
		],
		input: {
			type: 'object',
			properties: {
				country: {
					type: 'string',
					pattern: '^[A-Za-z]{2}$',
					description:
						'Index of organizations headquartered in this country: a 2-letter country code such as `GB`, any case. `list=countries` gives every accepted code. A value outside the `list` answer is a charged `not_found`; fetch the list first.',
				},
				industry: {
					type: 'string',
					minLength: 1,
					maxLength: 150,
					description:
						'Index of one industry, by its exact name, such as `Software Development`. `list=industries` gives every accepted name. A value outside the `list` answer is a charged `not_found`; fetch the list first.',
				},
				list: {
					type: 'string',
					enum: ['countries', 'industries'],
					description:
						'`countries` or `industries`: returns the values `country` or `industry` accept, in `names`, instead of an index.',
				},
				by: {
					type: 'string',
					enum: ['total', 'department', 'seniority', 'country'],
					description:
						'How to split the series: `total` (the default: one group, `all`), `department`, `seniority` or `country` (where people live). Each split returns one group per key.',
				},
				keys: {
					type: 'string',
					minLength: 1,
					maxLength: 2000,
					description:
						'Comma-separated keys to return, only with `by=department`, `by=seniority` or `by=country`; omit for all of them. Departments: `engineering`, `research_science`, `data_ml`, `product`, `design`, `it_security`, `sales`, `marketing`, `customer_success_support`, `consulting_services`, `operations`, `finance`, `legal`, `people_hr`, `education`, `healthcare`, `retail_hospitality`, `skilled_trades_manufacturing`, `other`, `unclassified`. Seniority levels: `intern`, `junior`, `mid`, `senior_ic`, `manager`, `director`, `vp`, `c_suite`, `unclassified`.',
				},
				from: {
					type: 'string',
					description:
						'First month, `YYYY-MM`, 2010-01 or later. Defaults to 23 months before `to`, giving 24 months.',
				},
				to: {
					type: 'string',
					description:
						'Last month, `YYYY-MM`, up to the current month. Defaults to the current month, which is partial.',
				},
			},
			required: [],
		},
		output: {
			type: 'object',
			properties: {
				sourceFamily: { type: 'string', enum: ['data'] },
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				index: {
					type: 'object',
					nullable: true,
					properties: {
						scope: {
							type: 'string',
							nullable: true,
							enum: ['world', 'country', 'industry', null],
							description:
								'What the index sums: every organization (`world`), organizations headquartered in one country (`country`) or one industry (`industry`). Null when you asked for `list`.',
						},
						name: {
							type: 'string',
							nullable: true,
							description:
								'The 2-letter country code or the industry name the index covers. Null for the world index and for `list`.',
						},
						by: {
							type: 'string',
							nullable: true,
							enum: ['total', 'department', 'seniority', 'country', null],
							description:
								'How the series is split: `total` (one group, `all`), `department`, `seniority` or `country`. Null when you asked for `list`.',
						},
						groups: {
							type: 'array',
							nullable: true,
							description:
								'The monthly series, in the same shape as a company headcount, summed over every organization in scope (all sizes, freelance and gig marketplaces left out). Null when you asked for `list`.',
							items: { $ref: 'linkedinData.Group' },
						},
						names: {
							type: 'array',
							nullable: true,
							description:
								'With `list=countries`, every 2-letter country code `country` accepts; with `list=industries`, every exact industry name `industry` accepts. Null otherwise.',
							items: { type: 'string' },
						},
					},
				},
				page: { $ref: 'linkedinData.Page', nullable: true },
				reportedTotal: {
					type: 'number',
					nullable: true,
					description:
						"How many results LinkedIn reports for the whole list, when it gives a count; `null` when it doesn't. People and company searches can stop counting at 1,000, so `1000` there means at least 1,000.",
				},
			},
		},
	}),
	'linkedinData.getWorkforceRankings': () => ({
		vendorId: 'linkedin.data.workforce.rankings.v2',
		method: 'GET',
		path: '/v2/linkedin/data/workforce/rankings',
		fields: [
			['board', 'query', 'board'],
			['country', 'query', 'country'],
			['limit', 'query', 'limit'],
		],
		input: {
			type: 'object',
			properties: {
				board: {
					type: 'string',
					enum: ['growing', 'shrinking', 'layoffs', 'magnets', 'hirers'],
					description:
						"The leaderboard. `growing`: fastest headcount growth. `shrinking`: fastest headcount decline. `layoffs`: departures running furthest above the organization's own usual pace. `magnets`: most people won from other organizations last calendar year. `hirers`: most hires over the latest settled 12 months.",
				},
				country: {
					type: 'string',
					pattern: '^[A-Za-z]{2}$',
					description:
						'Only organizations headquartered in this country: a 2-letter country code such as `US`, any case. Omit for the worldwide leaderboard. A country with no leaderboard is a charged `not_found`.',
				},
				limit: {
					type: 'integer',
					minimum: 1,
					maximum: 50,
					default: 20,
					description: 'How many organizations to return from rank 1, 1–50.',
				},
			},
			required: ['board'],
		},
		output: {
			type: 'object',
			properties: {
				sourceFamily: { type: 'string', enum: ['data'] },
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				ranking: {
					type: 'object',
					nullable: true,
					properties: {
						board: {
							type: 'string',
							enum: ['growing', 'shrinking', 'layoffs', 'magnets', 'hirers'],
							description:
								"The leaderboard: `growing`, `shrinking`, `layoffs`, `magnets` or `hirers`. Each entry's `value` is that board's metric.",
						},
						country: {
							type: 'string',
							nullable: true,
							description:
								'The headquarters country the leaderboard covers, a 2-letter code. Null for the worldwide leaderboard.',
						},
						companies: {
							type: 'array',
							description:
								'Organizations from rank 1. Every leaderboard covers organizations with at least 200 employees we see, leaves out freelance and gig marketplaces, and is ranked on the latest settled 12 months.',
							items: {
								type: 'object',
								properties: {
									id: {
										type: 'string',
										description:
											"The counterpart organization's Data identifier (`org_…`). Pass it as `id` to the workforce endpoints or the Data company lookup.",
									},
									name: { type: 'string', nullable: true },
									slug: {
										type: 'string',
										nullable: true,
										description:
											"The organization's public LinkedIn slug, as in `linkedin.com/company/{slug}`. Can change over time; `id` doesn't.",
									},
									logoUrl: {
										type: 'string',
										nullable: true,
										description:
											"Logo image URL. It is a signed link that expires after a while, so download the image rather than storing the URL. Null when there's no logo.",
									},
									rank: { type: 'integer', nullable: true },
									staff: { type: 'integer', nullable: true },
									value: {
										type: 'number',
										nullable: true,
										description:
											"The leaderboard's metric. `growing` and `shrinking`: headcount growth over the latest settled 12 months, in percent (negative for `shrinking`).",
									},
								},
							},
						},
					},
				},
				page: { $ref: 'linkedinData.Page', nullable: true },
				reportedTotal: {
					type: 'number',
					nullable: true,
					description:
						"How many results LinkedIn reports for the whole list, when it gives a count; `null` when it doesn't. People and company searches can stop counting at 1,000, so `1000` there means at least 1,000.",
				},
			},
		},
	}),
	'linkedinData.listWorkforceCompanies': () => ({
		vendorId: 'linkedin.data.workforce.companies.v2',
		method: 'GET',
		path: '/v2/linkedin/data/workforce/companies',
		fields: [
			['minStaff', 'query', 'minStaff'],
			['page', 'query', 'page'],
			['limit', 'query', 'limit'],
			['cursor', 'query', 'cursor'],
		],
		input: {
			type: 'object',
			properties: {
				minStaff: {
					type: 'integer',
					minimum: 10,
					maximum: 9007199254740991,
					default: 50,
					description:
						'Only organizations with at least this many current employees we see: 10 or more, 50 by default.',
				},
				page: {
					type: 'integer',
					minimum: 1,
					maximum: 10000,
					default: 1,
					description: 'Page number, from 1.',
				},
				limit: {
					type: 'integer',
					minimum: 1,
					maximum: 10000,
					default: 1000,
					description: 'Organizations per page, 1–10,000. 1,000 by default.',
				},
				cursor: { type: 'string', minLength: 1, maxLength: 16384 },
			},
			required: [],
		},
		output: {
			type: 'object',
			properties: {
				sourceFamily: { type: 'string', enum: ['data'] },
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				companies: {
					type: 'array',
					nullable: true,
					description:
						"Organizations with workforce data, this page. The order is stable within a monthly refresh, so pages don't overlap. `reportedTotal` is how many organizations match `minStaff`.",
					items: {
						type: 'object',
						properties: {
							id: {
								type: 'string',
								description:
									"The organization's Data identifier (`org_…`). Pass it as `id` to the company workforce, headcount and talent-flow endpoints.",
							},
							name: { type: 'string', nullable: true },
							slug: {
								type: 'string',
								nullable: true,
								description:
									"The organization's public LinkedIn slug, as in `linkedin.com/company/{slug}`.",
							},
						},
					},
				},
				page: { $ref: 'linkedinData.Page', nullable: true },
				reportedTotal: {
					type: 'number',
					nullable: true,
					description:
						"How many results LinkedIn reports for the whole list, when it gives a count; `null` when it doesn't. People and company searches can stop counting at 1,000, so `1000` there means at least 1,000.",
				},
			},
		},
	}),
	'linkedinData.searchCompanies': () => ({
		vendorId: 'linkedin.data.companies.search.v2',
		method: 'GET',
		path: '/v2/linkedin/data/companies/search',
		fields: [
			['cursor', 'query', 'cursor'],
			['limit', 'query', 'limit'],
			['name', 'query', 'name'],
			['website', 'query', 'website'],
			['staffCountMin', 'query', 'staffCountMin'],
			['staffCountMax', 'query', 'staffCountMax'],
			['followerCountMin', 'query', 'followerCountMin'],
			['followerCountMax', 'query', 'followerCountMax'],
			['industries', 'query', 'industries'],
			['industriesV2', 'query', 'industriesV2'],
			['hqCity', 'query', 'hqCity'],
			['hqCountryCode', 'query', 'hqCountryCode'],
			['founded', 'query', 'founded'],
		],
		input: {
			type: 'object',
			properties: {
				cursor: { type: 'string', minLength: 1, maxLength: 16384 },
				limit: {
					type: 'integer',
					minimum: 1,
					maximum: 50,
					default: 20,
					description: 'Results per page, 1 to 50. Default 20.',
				},
				name: {
					type: 'string',
					minLength: 3,
					maxLength: 2000,
					description:
						"Words from the company's name, e.g. `stripe`. Partial match, at least 3 characters. `name` or `website` is required.",
				},
				website: {
					type: 'string',
					minLength: 3,
					maxLength: 2000,
					description:
						"Words from the company's website address, e.g. `stripe.com`. Partial match, at least 3 characters. `name` or `website` is required.",
				},
				staffCountMin: {
					type: 'integer',
					minimum: 0,
					maximum: 9007199254740991,
					description: 'At least this many employees on LinkedIn.',
				},
				staffCountMax: {
					type: 'integer',
					minimum: 0,
					maximum: 9007199254740991,
					description:
						'At most this many employees on LinkedIn. Must be greater than `staffCountMin` when both are set.',
				},
				followerCountMin: {
					type: 'integer',
					minimum: 0,
					maximum: 9007199254740991,
					description:
						"At least this many followers on the company's LinkedIn page.",
				},
				followerCountMax: {
					type: 'integer',
					minimum: 0,
					maximum: 9007199254740991,
					description:
						'At most this many followers. Must be greater than `followerCountMin` when both are set.',
				},
				industries: {
					type: 'string',
					minLength: 3,
					maxLength: 2000,
					description:
						"Words from the company's industry in LinkedIn's original list, e.g. `Computer Software` or `Banking`. Partial match, at least 3 characters.",
				},
				industriesV2: {
					type: 'string',
					minLength: 3,
					maxLength: 2000,
					description:
						"Words from the company's industry in LinkedIn's current list, e.g. `Technology, Information and Internet`. Partial match, at least 3 characters.",
				},
				hqCity: {
					type: 'string',
					minLength: 3,
					maxLength: 2000,
					description:
						"City of the company's headquarters, e.g. `London`. Partial match, at least 3 characters.",
				},
				hqCountryCode: {
					type: 'string',
					pattern: '^[A-Za-z]{2}$',
					description:
						"Country of the company's headquarters, as a two-letter ISO code, e.g. `GB`. Any case.",
				},
				founded: {
					type: 'integer',
					minimum: 1,
					maximum: 2026,
					description:
						'Year the company was founded, matched exactly, e.g. `2010`.',
				},
			},
			required: [],
		},
		output: {
			type: 'object',
			properties: {
				sourceFamily: { type: 'string', enum: ['data'] },
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				companies: {
					type: 'array',
					nullable: true,
					items: { $ref: 'linkedinData.Company' },
				},
				page: { $ref: 'linkedinData.Page', nullable: true },
				reportedTotal: {
					type: 'number',
					nullable: true,
					description:
						"How many results LinkedIn reports for the whole list, when it gives a count; `null` when it doesn't. People and company searches can stop counting at 1,000, so `1000` there means at least 1,000.",
				},
			},
		},
	}),
	'linkedinData.searchInstitutions': () => ({
		vendorId: 'linkedin.data.institutions.search.v2',
		method: 'GET',
		path: '/v2/linkedin/data/institutions/search',
		fields: [
			['page', 'query', 'page'],
			['limit', 'query', 'limit'],
			['cursor', 'query', 'cursor'],
			['name', 'query', 'name'],
		],
		input: {
			type: 'object',
			properties: {
				page: {
					type: 'integer',
					minimum: 1,
					maximum: 10000,
					default: 1,
					description:
						'Page number, from 1 to 10000. Default 1. Or follow `page.nextCursor`.',
				},
				limit: {
					type: 'integer',
					minimum: 1,
					maximum: 50,
					default: 20,
					description: 'Results per page, 1 to 50. Default 20.',
				},
				cursor: { type: 'string', minLength: 1, maxLength: 16384 },
				name: {
					type: 'string',
					minLength: 3,
					maxLength: 2000,
					description:
						"Words from the institution's name, e.g. `stanford`. Partial match, at least 3 characters. Each result's `normalizedName` and `id` work with the institution, alumni and people search routes.",
				},
			},
			required: ['name'],
		},
		output: {
			type: 'object',
			properties: {
				sourceFamily: { type: 'string', enum: ['data'] },
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				institutions: {
					type: 'array',
					nullable: true,
					items: { $ref: 'linkedinData.Institution' },
				},
				page: { $ref: 'linkedinData.Page', nullable: true },
				reportedTotal: {
					type: 'number',
					nullable: true,
					description:
						"How many results LinkedIn reports for the whole list, when it gives a count; `null` when it doesn't. People and company searches can stop counting at 1,000, so `1000` there means at least 1,000.",
				},
			},
		},
	}),
	'linkedinData.searchJobChanges': () => ({
		vendorId: 'linkedin.data.jobChanges.search.v2',
		method: 'GET',
		path: '/v2/linkedin/data/job-changes/search',
		fields: [
			['page', 'query', 'page'],
			['limit', 'query', 'limit'],
			['cursor', 'query', 'cursor'],
			['eventType', 'query', 'eventType'],
			['organizationIds', 'query', 'organizationIds'],
			['geoCity', 'query', 'geoCity'],
			['geoCountryCode', 'query', 'geoCountryCode'],
			['title', 'query', 'title'],
			['daysAgo', 'query', 'daysAgo'],
		],
		input: {
			type: 'object',
			properties: {
				page: {
					type: 'integer',
					minimum: 1,
					maximum: 10000,
					default: 1,
					description:
						'Page number, from 1 to 10000. Default 1. Or follow `page.nextCursor`.',
				},
				limit: {
					type: 'integer',
					minimum: 1,
					maximum: 50,
					default: 20,
					description: 'Results per page, 1 to 50. Default 20.',
				},
				cursor: { type: 'string', minLength: 1, maxLength: 16384 },
				eventType: {
					type: 'string',
					enum: ['joined', 'left', 'title_change'],
					description:
						'`joined`: started at a new employer. `left`: no longer at an employer. `title_change`: a new title at the same employer. Omit for all three.',
				},
				organizationIds: {
					anyOf: [
						{ type: 'string', minLength: 1, maxLength: 2000 },
						{ type: 'integer' },
					],
					description:
						"Comma-separated company IDs (`org_…`), up to 50: changes at any of them. A Data company lookup or search gives a company's ID.",
				},
				geoCity: {
					type: 'string',
					minLength: 3,
					maxLength: 2000,
					description:
						'City the person lives in now, e.g. `London`. Partial match, at least 3 characters.',
				},
				geoCountryCode: {
					type: 'string',
					pattern: '^[A-Za-z]{2}$',
					description:
						'Country the person lives in now, as a two-letter ISO code, e.g. `GB` or `US`. Any case.',
				},
				title: {
					type: 'string',
					minLength: 3,
					maxLength: 2000,
					description:
						'Words from the new job title, e.g. `engineer`. At least 3 characters.',
				},
				daysAgo: {
					type: 'integer',
					minimum: 1,
					maximum: 365,
					description:
						'Only changes seen in the last this many days, 1 to 365. Omit to search every change.',
				},
			},
			required: [],
		},
		output: {
			type: 'object',
			properties: {
				sourceFamily: { type: 'string', enum: ['data'] },
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				changes: {
					type: 'array',
					nullable: true,
					items: {
						type: 'object',
						properties: {
							eventType: { type: 'string', nullable: true },
							title: { type: 'string', nullable: true },
							previousTitle: { type: 'string', nullable: true },
							detectedAt: { type: 'string', nullable: true },
							effectiveDate: { type: 'string', nullable: true },
							profileId: { type: 'string', nullable: true },
							organizationId: { type: 'string', nullable: true },
							profileHandle: { type: 'string', nullable: true },
							profileFirstName: { type: 'string', nullable: true },
							profileLastName: { type: 'string', nullable: true },
							profileHeadline: { type: 'string', nullable: true },
							profileUrl: { type: 'string', nullable: true },
							organizationName: { type: 'string', nullable: true },
							organizationSlug: { type: 'string', nullable: true },
							detectionLagDays: { type: 'number', nullable: true },
						},
					},
				},
				page: { $ref: 'linkedinData.Page', nullable: true },
				reportedTotal: {
					type: 'number',
					nullable: true,
					description:
						"How many results LinkedIn reports for the whole list, when it gives a count; `null` when it doesn't. People and company searches can stop counting at 1,000, so `1000` there means at least 1,000.",
				},
			},
		},
	}),
	'linkedinData.searchPeople': () => ({
		vendorId: 'linkedin.data.people.search.v2',
		method: 'GET',
		path: '/v2/linkedin/data/people/search',
		fields: [
			['cursor', 'query', 'cursor'],
			['limit', 'query', 'limit'],
			['firstName', 'query', 'firstName'],
			['lastName', 'query', 'lastName'],
			['headline', 'query', 'headline'],
			['summary', 'query', 'summary'],
			['geoCity', 'query', 'geoCity'],
			['title', 'query', 'title'],
			['geoCountryCode', 'query', 'geoCountryCode'],
			['isCreator', 'query', 'isCreator'],
			['isPremium', 'query', 'isPremium'],
			['primaryLanguage', 'query', 'primaryLanguage'],
			['skills', 'query', 'skills'],
			['skillsMatch', 'query', 'skillsMatch'],
			['organizationSlugs', 'query', 'organizationSlugs'],
			['currentOnly', 'query', 'currentOnly'],
			['institutionIds', 'query', 'institutionIds'],
			['certifications', 'query', 'certifications'],
			['certificationAuthority', 'query', 'certificationAuthority'],
			['lastChangeWithinDays', 'query', 'lastChangeWithinDays'],
			['lastChangeType', 'query', 'lastChangeType'],
			['tenureMinYears', 'query', 'tenureMinYears'],
			['tenureMaxYears', 'query', 'tenureMaxYears'],
			['companyCountMin', 'query', 'companyCountMin'],
			['companyCountMax', 'query', 'companyCountMax'],
			['currentCompanyCountMin', 'query', 'currentCompanyCountMin'],
			['isBoomerang', 'query', 'isBoomerang'],
			['educationLevel', 'query', 'educationLevel'],
			['degree', 'query', 'degree'],
			['fieldOfStudy', 'query', 'fieldOfStudy'],
			['skillCountMin', 'query', 'skillCountMin'],
			['skillCountMax', 'query', 'skillCountMax'],
			['speaksLanguage', 'query', 'speaksLanguage'],
			['followerCountMin', 'query', 'followerCountMin'],
			['companySizeMin', 'query', 'companySizeMin'],
			['companySizeMax', 'query', 'companySizeMax'],
			['industry', 'query', 'industry'],
			['experienceMinYears', 'query', 'experienceMinYears'],
			['function', 'query', 'function'],
			['functionMinYears', 'query', 'functionMinYears'],
			['description', 'query', 'description'],
			['excludeTitles', 'query', 'excludeTitles'],
			['excludeOrganizationSlugs', 'query', 'excludeOrganizationSlugs'],
			['excludeIndustries', 'query', 'excludeIndustries'],
		],
		input: {
			type: 'object',
			properties: {
				cursor: { type: 'string', minLength: 1, maxLength: 16384 },
				limit: {
					type: 'integer',
					minimum: 1,
					maximum: 50,
					default: 20,
					description: 'Results per page, 1 to 50. Default 20.',
				},
				firstName: {
					type: 'string',
					minLength: 3,
					maxLength: 2000,
					description:
						'First name. Any case; matches the start of a name and forgives typos (`joh` finds John and Johanna, `jhon` finds John). At least 3 characters.',
				},
				lastName: {
					type: 'string',
					minLength: 3,
					maxLength: 2000,
					description:
						'Last name, matched like `firstName`. At least 3 characters.',
				},
				headline: {
					type: 'string',
					minLength: 3,
					maxLength: 2000,
					description:
						"Words from the headline under the person's name, e.g. `VP Marketing` or `founder`. Partial match that forgives typos, at least 3 characters.",
				},
				summary: {
					type: 'string',
					minLength: 3,
					maxLength: 2000,
					description:
						"Words from the profile's About section, e.g. `angel investor` or `open to advising`. Partial match that forgives typos, at least 3 characters.",
				},
				geoCity: {
					type: 'string',
					minLength: 3,
					maxLength: 2000,
					description:
						'City the person lives in now, e.g. `London`. Partial match that forgives typos, at least 3 characters.',
				},
				title: {
					type: 'string',
					minLength: 3,
					maxLength: 2000,
					description:
						'Words from a job title, e.g. `account executive` or `cto`. Partial match that forgives typos, at least 3 characters. Looks at every position the person has held, or only current ones with `currentOnly=true`.',
				},
				geoCountryCode: {
					type: 'string',
					pattern: '^[A-Za-z]{2}$',
					description:
						'Country the person lives in now, as a two-letter ISO code, e.g. `GB` or `US`. Any case.',
				},
				isCreator: {
					type: 'boolean',
					description:
						'`true`: only people LinkedIn marks as content creators.',
				},
				isPremium: {
					type: 'boolean',
					description: '`true`: only people with LinkedIn Premium.',
				},
				primaryLanguage: {
					type: 'string',
					minLength: 1,
					maxLength: 2000,
					description:
						"The profile's primary language by name, e.g. `English` or `Spanish`. Exact match, any case. To match any language a person speaks, use `speaksLanguage`.",
				},
				skills: {
					type: 'string',
					minLength: 1,
					maxLength: 2000,
					description:
						"Comma-separated skills in lower case, with hyphens for spaces, e.g. `python,machine-learning`. Up to 100. Matches people with any of them; `skillsMatch=all` needs every one. A skill search gives each skill's `normalizedName`.",
				},
				skillsMatch: {
					type: 'string',
					enum: ['any', 'all'],
					description:
						'How `skills` combine: `any` (the default) needs at least one, `all` needs every one.',
				},
				organizationSlugs: {
					type: 'string',
					minLength: 1,
					maxLength: 2000,
					description:
						"Comma-separated company slugs, the part after /company/ in a company's LinkedIn URL, e.g. `google,openai`. Up to 20. Matches people who work or worked at any of them. Looks at every position the person has held, or only current ones with `currentOnly=true`.",
				},
				currentOnly: {
					type: 'boolean',
					default: false,
					description:
						'`true`: `title`, `organizationSlugs`, `companySizeMin`, `companySizeMax`, `industry`, `description` and the `exclude…` filters look only at the positions people hold now. `false` (the default): at every position they have held.',
				},
				institutionIds: {
					anyOf: [
						{ type: 'string', minLength: 1, maxLength: 2000 },
						{ type: 'integer' },
					],
					description:
						"Comma-separated institution IDs (`inst_…`) from an institution search or a profile's education, up to 20. Matches people who studied at any of them.",
				},
				certifications: {
					type: 'string',
					minLength: 1,
					maxLength: 2000,
					description:
						'Comma-separated certification names, e.g. `AWS,PMP`. Up to 20, each at least 3 characters. Partial match.',
				},
				certificationAuthority: {
					type: 'string',
					minLength: 3,
					maxLength: 2000,
					description:
						'Who issued a certification, e.g. `Microsoft` or `PMI`. Partial match, at least 3 characters.',
				},
				lastChangeWithinDays: {
					type: 'integer',
					minimum: 1,
					maximum: 3650,
					description:
						'People whose latest career move (a new employer, a departure or a new title) was seen in the last this many days, 1 to 3650.',
				},
				lastChangeType: {
					type: 'string',
					enum: ['joined', 'left', 'title_change'],
					description:
						'The kind of latest career move: `joined` a new employer, `left` one, or `title_change` at the same employer. Use with `lastChangeWithinDays`.',
				},
				tenureMinYears: {
					type: 'integer',
					minimum: 0,
					maximum: 60,
					description:
						'At their current employer for at least this many years, 0 to 60.',
				},
				tenureMaxYears: {
					type: 'integer',
					minimum: 0,
					maximum: 60,
					description:
						'At their current employer for at most this many years, 0 to 60: `1` finds people who joined in the last year.',
				},
				companyCountMin: {
					type: 'integer',
					minimum: 1,
					maximum: 100,
					description: 'Has worked for at least this many employers, 1 to 100.',
				},
				companyCountMax: {
					type: 'integer',
					minimum: 1,
					maximum: 100,
					description:
						'Has worked for at most this many employers, 1 to 100: `1` finds people who have only had one.',
				},
				currentCompanyCountMin: {
					type: 'integer',
					minimum: 1,
					maximum: 50,
					description:
						'Holds at least this many positions at once, 1 to 50: `2` finds advisers, board members and people with a second job.',
				},
				isBoomerang: {
					type: 'boolean',
					description:
						'`true`: only people who left an employer and later went back to it.',
				},
				educationLevel: {
					type: 'string',
					enum: ['phd', 'master', 'bachelor', 'associate'],
					description:
						'Highest level of education: `phd`, `master`, `bachelor` or `associate`.',
				},
				degree: {
					type: 'string',
					minLength: 3,
					maxLength: 2000,
					description:
						'Words from a degree, e.g. `MBA` or `Computer Science`. Partial match that forgives typos, at least 3 characters.',
				},
				fieldOfStudy: {
					type: 'string',
					minLength: 3,
					maxLength: 2000,
					description:
						'Words from a field of study, e.g. `machine learning` or `law`. Partial match that forgives typos, at least 3 characters.',
				},
				skillCountMin: {
					type: 'integer',
					minimum: 0,
					maximum: 500,
					description:
						'Lists at least this many skills on the profile, 0 to 500.',
				},
				skillCountMax: {
					type: 'integer',
					minimum: 0,
					maximum: 500,
					description:
						'Lists at most this many skills on the profile, 0 to 500.',
				},
				speaksLanguage: {
					type: 'string',
					minLength: 1,
					maxLength: 2000,
					description:
						'Comma-separated languages by name, e.g. `spanish,portuguese`. Up to 20. Matches people who list any of them, not only as their primary language.',
				},
				followerCountMin: {
					type: 'integer',
					minimum: 0,
					maximum: 9007199254740991,
					description:
						'At least this many LinkedIn followers. It narrows a search, so pair it with another filter such as `title`, `skills`, `geoCountryCode` or `organizationSlugs`.',
				},
				companySizeMin: {
					type: 'integer',
					minimum: 0,
					maximum: 9007199254740991,
					description:
						'Has worked at a company with at least this many employees. Looks at every position the person has held, or only current ones with `currentOnly=true`. It narrows a search, so pair it with another filter such as `title`, `skills`, `geoCountryCode` or `organizationSlugs`.',
				},
				companySizeMax: {
					type: 'integer',
					minimum: 0,
					maximum: 9007199254740991,
					description:
						'Has worked at a company with at most this many employees. Looks at every position the person has held, or only current ones with `currentOnly=true`. It narrows a search, so pair it with another filter such as `title`, `skills`, `geoCountryCode` or `organizationSlugs`.',
				},
				industry: {
					type: 'string',
					minLength: 1,
					maxLength: 2000,
					description:
						'Comma-separated industries, e.g. `financial services,media`. Up to 20, each at least 3 characters, partial match. Matches people who have worked in any of them. Looks at every position the person has held, or only current ones with `currentOnly=true`. It narrows a search, so pair it with another filter such as `title`, `skills`, `geoCountryCode` or `organizationSlugs`.',
				},
				experienceMinYears: {
					type: 'integer',
					minimum: 1,
					maximum: 60,
					description:
						'At least this many years of work in all, summed across every position, 1 to 60. It narrows a search, so pair it with another filter such as `title`, `skills`, `geoCountryCode` or `organizationSlugs`.',
				},
				function: {
					type: 'string',
					minLength: 1,
					maxLength: 2000,
					description:
						'Comma-separated words for one job function, e.g. `bdr,business development`: titles worded differently count as the same function. Up to 20, each at least 3 characters. Needs `functionMinYears`. It narrows a search, so pair it with another filter such as `title`, `skills`, `geoCountryCode` or `organizationSlugs`.',
				},
				functionMinYears: {
					type: 'integer',
					minimum: 1,
					maximum: 60,
					description:
						'Years spent in the `function`, summed across matching positions, 1 to 60. Required with `function`.',
				},
				description: {
					type: 'string',
					minLength: 3,
					maxLength: 2000,
					description:
						'Words from what people wrote about their roles, e.g. `outbound prospecting` or `series A fundraising`. At least 3 characters. Looks at every position the person has held, or only current ones with `currentOnly=true`. It narrows a search, so pair it with another filter such as `title`, `skills`, `geoCountryCode` or `organizationSlugs`.',
				},
				excludeTitles: {
					type: 'string',
					minLength: 1,
					maxLength: 2000,
					description:
						'Comma-separated title words to leave out, e.g. `intern,assistant`: anyone whose positions match is dropped. Up to 20, each at least 3 characters. Looks at every position the person has held, or only current ones with `currentOnly=true`. It narrows a search, so pair it with another filter such as `title`, `skills`, `geoCountryCode` or `organizationSlugs`.',
				},
				excludeOrganizationSlugs: {
					type: 'string',
					minLength: 1,
					maxLength: 2000,
					description:
						'Comma-separated company slugs to leave out: anyone who has worked at one is dropped. Up to 20. Looks at every position the person has held, or only current ones with `currentOnly=true`. It narrows a search, so pair it with another filter such as `title`, `skills`, `geoCountryCode` or `organizationSlugs`.',
				},
				excludeIndustries: {
					type: 'string',
					minLength: 1,
					maxLength: 2000,
					description:
						'Comma-separated industries to leave out, e.g. `staffing,recruiting`: anyone who has worked in one is dropped. Up to 20, each at least 3 characters. Looks at every position the person has held, or only current ones with `currentOnly=true`. It narrows a search, so pair it with another filter such as `title`, `skills`, `geoCountryCode` or `organizationSlugs`.',
				},
			},
			required: [],
		},
		output: {
			type: 'object',
			properties: {
				sourceFamily: { type: 'string', enum: ['data'] },
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				people: {
					type: 'array',
					nullable: true,
					items: { $ref: 'linkedinData.People' },
				},
				page: { $ref: 'linkedinData.Page', nullable: true },
				reportedTotal: {
					type: 'number',
					nullable: true,
					description:
						"How many results LinkedIn reports for the whole list, when it gives a count; `null` when it doesn't. People and company searches can stop counting at 1,000, so `1000` there means at least 1,000.",
				},
			},
		},
	}),
	'linkedinData.searchSkills': () => ({
		vendorId: 'linkedin.data.skills.search.v2',
		method: 'GET',
		path: '/v2/linkedin/data/skills/search',
		fields: [
			['page', 'query', 'page'],
			['limit', 'query', 'limit'],
			['cursor', 'query', 'cursor'],
			['name', 'query', 'name'],
		],
		input: {
			type: 'object',
			properties: {
				page: {
					type: 'integer',
					minimum: 1,
					maximum: 10000,
					default: 1,
					description:
						'Page number, from 1 to 10000. Default 1. Or follow `page.nextCursor`.',
				},
				limit: {
					type: 'integer',
					minimum: 1,
					maximum: 50,
					default: 20,
					description: 'Results per page, 1 to 50. Default 20.',
				},
				cursor: { type: 'string', minLength: 1, maxLength: 16384 },
				name: {
					type: 'string',
					minLength: 3,
					maxLength: 2000,
					description:
						"Words from the skill's name, e.g. `python`. Partial match, at least 3 characters. Each result's `normalizedName` works in the people search's `skills` filter.",
				},
			},
			required: ['name'],
		},
		output: {
			type: 'object',
			properties: {
				sourceFamily: { type: 'string', enum: ['data'] },
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				skills: {
					type: 'array',
					nullable: true,
					items: { $ref: 'linkedinData.Skill' },
				},
				page: { $ref: 'linkedinData.Page', nullable: true },
				reportedTotal: {
					type: 'number',
					nullable: true,
					description:
						"How many results LinkedIn reports for the whole list, when it gives a count; `null` when it doesn't. People and company searches can stop counting at 1,000, so `1000` there means at least 1,000.",
				},
			},
		},
	}),
};
export const linkedinDataDefinitions: Record<string, () => unknown> = {
	'linkedinData.Company': () => ({
		type: 'object',
		properties: {
			sourceFamily: { type: 'string', enum: ['live', 'data'] },
			dataId: { type: 'string', nullable: true },
			liveOrganizationId: { type: 'string', nullable: true },
			entityId: {
				type: 'string',
				nullable: true,
				description:
					'Live organization entity identifier; falls back to `liveOrganizationId`, which LinkedIn uses as the entity ID.',
			},
			name: { type: 'string', nullable: true },
			slug: { type: 'string', nullable: true },
			universalName: {
				type: 'string',
				nullable: true,
				description:
					"Universal organization name (the `/company/` slug); falls back to the `/company/` segment of `url`, then to a Data record's `slug`.",
			},
			url: { type: 'string', nullable: true },
			website: { type: 'string', nullable: true },
			phone: { type: 'string', nullable: true },
			description: { type: 'string', nullable: true },
			tagline: { type: 'string', nullable: true },
			summary: { type: 'string', nullable: true },
			location: { type: 'string', nullable: true },
			type: { type: 'string', nullable: true },
			followerCount: {
				type: 'number',
				nullable: true,
				description:
					'Follower count; filled from `followerCountLabel` when that is an exact number.',
			},
			followerCountLabel: {
				type: 'string',
				nullable: true,
				description:
					'Follower count label when the source supplies shorthand text.',
			},
			industry: {
				type: 'string',
				nullable: true,
				description:
					'Scalar industry label from discovery; falls back to the first `industriesV2` entry.',
			},
			staffCount: {
				type: 'number',
				nullable: true,
				description:
					'Members on LinkedIn who work at the organization (Live staff count); falls back to `headcount`.',
			},
			headcount: { type: 'number', nullable: true },
			staffCountRange: {
				type: 'string',
				nullable: true,
				description:
					'Organization size range (Live staff count range); falls back to `headcountRange`.',
			},
			headcountRange: { type: 'string', nullable: true },
			isClaimable: { type: 'boolean', nullable: true },
			industriesLegacy: {
				type: 'array',
				nullable: true,
				items: { type: 'string', nullable: true },
			},
			industriesV2: {
				type: 'array',
				nullable: true,
				items: { type: 'string', nullable: true },
			},
			specialities: {
				type: 'array',
				nullable: true,
				items: { type: 'string', nullable: true },
			},
			logos: {
				type: 'array',
				nullable: true,
				items: {
					type: 'object',
					properties: {
						url: { type: 'string', nullable: true },
						width: { type: 'number', nullable: true },
						height: { type: 'number', nullable: true },
					},
				},
			},
			backgroundCoverImages: {
				type: 'array',
				nullable: true,
				items: {
					type: 'object',
					properties: {
						url: { type: 'string', nullable: true },
						width: { type: 'number', nullable: true },
						height: { type: 'number', nullable: true },
					},
				},
			},
			logoUrl: {
				type: 'string',
				nullable: true,
				description:
					'Primary logo URL; falls back to `images.logo`, then the first `logos` entry.',
			},
			coverUrl: {
				type: 'string',
				nullable: true,
				description:
					'Primary cover URL; falls back to `images.cover`, then the first `backgroundCoverImages` entry.',
			},
			images: {
				type: 'object',
				nullable: true,
				properties: {
					logo: { type: 'string', nullable: true },
					cover: { type: 'string', nullable: true },
				},
			},
			headquarter: { $ref: 'linkedinData.Headquarter', nullable: true },
			hqCity: { type: 'string', nullable: true },
			hqCountry: {
				type: 'string',
				nullable: true,
				description:
					'Flat headquarters country; falls back to `headquarter.country`.',
			},
			hqCountryCode: {
				type: 'string',
				nullable: true,
				description:
					'Flat headquarters country code; falls back to `headquarter.countryCode`.',
			},
			hqGeographicArea: {
				type: 'string',
				nullable: true,
				description:
					'Flat headquarters geographic area; falls back to `headquarter.geographicArea`.',
			},
			hqIsHeadquarter: {
				type: 'boolean',
				nullable: true,
				description:
					'Flat headquarters flag; falls back to `headquarter.headquarter`.',
			},
			hqLine1: {
				type: 'string',
				nullable: true,
				description:
					'Flat headquarters address line; falls back to `headquarter.line1`.',
			},
			hqPostalCode: {
				type: 'string',
				nullable: true,
				description:
					'Flat headquarters postal code; falls back to `headquarter.postalCode`.',
			},
			locations: {
				type: 'array',
				nullable: true,
				items: { $ref: 'linkedinData.Headquarter' },
			},
			callToAction: {
				type: 'object',
				nullable: true,
				properties: {
					displayText: { type: 'string', nullable: true },
					type: { type: 'string', nullable: true },
					url: { type: 'string', nullable: true },
					visible: { type: 'boolean', nullable: true },
				},
			},
			pageVerification: {
				type: 'object',
				nullable: true,
				properties: {
					verified: { type: 'boolean', nullable: true },
					lastModifiedAt: { type: 'number', nullable: true },
				},
			},
			availableTabs: {
				type: 'array',
				nullable: true,
				items: {
					type: 'object',
					properties: {
						name: { type: 'string', nullable: true },
						tabType: { type: 'string', nullable: true },
					},
				},
			},
			founded: {
				type: 'object',
				nullable: true,
				properties: {
					day: { type: 'number', nullable: true },
					month: { type: 'number', nullable: true },
					year: { type: 'number', nullable: true },
				},
			},
			updatedAt: { type: 'string', nullable: true },
			parentOrganization: {
				$ref: 'linkedinData.ParentOrganization',
				nullable: true,
			},
			relations: {
				type: 'object',
				nullable: true,
				properties: {
					affiliatedByEmployees: {
						type: 'array',
						nullable: true,
						items: { $ref: 'linkedinData.ParentOrganization' },
					},
					affiliatedByJobs: {
						type: 'array',
						nullable: true,
						items: { $ref: 'linkedinData.ParentOrganization' },
					},
					affiliatedByShowcases: {
						type: 'array',
						nullable: true,
						items: { $ref: 'linkedinData.ParentOrganization' },
					},
					peopleAlsoFollow: {
						type: 'array',
						nullable: true,
						items: { $ref: 'linkedinData.ParentOrganization' },
					},
				},
			},
		},
	}),
	'linkedinData.Contributor': () => ({
		type: 'object',
		properties: {
			entityId: { type: 'string', nullable: true },
			firstName: { type: 'string', nullable: true },
			lastName: { type: 'string', nullable: true },
			handle: { type: 'string', nullable: true },
			headline: { type: 'string', nullable: true },
			profilePictureUrl: { type: 'string', nullable: true },
		},
	}),
	'linkedinData.CurrentPosition': () => ({
		type: 'object',
		properties: {
			title: { type: 'string', nullable: true },
			subtitle: { type: 'string', nullable: true },
			description: { type: 'string', nullable: true },
			employmentType: { type: 'string', nullable: true },
			location: { type: 'string', nullable: true },
			locationType: {
				type: 'string',
				nullable: true,
				description:
					'Workplace type (`On-site`, `Hybrid`, `Remote`) when observed; falls back to the suffix LinkedIn appends to `location`.',
			},
			duration: { type: 'string', nullable: true },
			isCurrent: {
				type: 'boolean',
				nullable: true,
				description:
					'Whether this is a current role when observed; falls back to `durationParsed.present`, then to a start date with no end date. Always true in `currentPositions`.',
			},
			isMultiPositions: {
				type: 'boolean',
				nullable: true,
				description:
					'Whether the organization contains multiple roles when observed.',
			},
			start: {
				type: 'object',
				nullable: true,
				description:
					'Role start date when observed; falls back to `durationParsed.start`.',
				properties: {
					day: { type: 'number', nullable: true },
					month: { type: 'number', nullable: true },
					year: { type: 'number', nullable: true },
				},
			},
			end: {
				type: 'object',
				nullable: true,
				description:
					'Role end date when observed; falls back to `durationParsed.end`.',
				properties: {
					day: { type: 'number', nullable: true },
					month: { type: 'number', nullable: true },
					year: { type: 'number', nullable: true },
				},
			},
			durationParsed: {
				type: 'object',
				nullable: true,
				properties: {
					start: {
						type: 'object',
						nullable: true,
						properties: {
							day: { type: 'number', nullable: true },
							month: { type: 'number', nullable: true },
							year: { type: 'number', nullable: true },
						},
					},
					end: {
						type: 'object',
						nullable: true,
						properties: {
							day: { type: 'number', nullable: true },
							month: { type: 'number', nullable: true },
							year: { type: 'number', nullable: true },
						},
					},
					period: { type: 'string', nullable: true },
					present: { type: 'boolean', nullable: true },
				},
			},
			organization: {
				$ref: 'linkedinData.Organization',
				nullable: true,
				description:
					'Nested organization summary when observed; falls back to the flat `organization*` fields.',
			},
			organizationId: {
				type: 'string',
				nullable: true,
				description:
					'Organization identifier when observed; falls back to `organization.id`.',
			},
			organizationName: {
				type: 'string',
				nullable: true,
				description:
					'Organization name when observed; falls back to `organization.name`.',
			},
			organizationUrl: {
				type: 'string',
				nullable: true,
				description:
					'Organization URL when observed; falls back to `organization.url`.',
			},
			organizationLogo: {
				type: 'string',
				nullable: true,
				description:
					'Organization logo URL when observed; falls back to `organization.logoUrl`.',
			},
			organizationHandle: { type: 'string', nullable: true },
			organizationSlug: {
				type: 'string',
				nullable: true,
				description:
					'Organization slug when observed; falls back to the `/company/` segment of `organizationUrl` or `organization.url`.',
			},
			organizationIndustry: { type: 'string', nullable: true },
			organizationHeadcountRange: { type: 'string', nullable: true },
			multiLocaleTitle: {
				type: 'array',
				nullable: true,
				items: {
					type: 'object',
					properties: {
						locale: { type: 'string' },
						value: { type: 'string', nullable: true },
					},
				},
			},
			multiLocaleOrganizationName: {
				type: 'array',
				nullable: true,
				items: {
					type: 'object',
					properties: {
						locale: { type: 'string' },
						value: { type: 'string', nullable: true },
					},
				},
			},
			skills: {
				type: 'array',
				nullable: true,
				items: { type: 'string', nullable: true },
			},
		},
	}),
	'linkedinData.Data': () => ({
		type: 'object',
		properties: {
			sourceFamily: { type: 'string', enum: ['data'] },
			lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
			people: {
				type: 'array',
				nullable: true,
				items: { $ref: 'linkedinData.People' },
			},
			page: { $ref: 'linkedinData.Page', nullable: true },
			reportedTotal: {
				type: 'number',
				nullable: true,
				description:
					"How many results LinkedIn reports for the whole list, when it gives a count; `null` when it doesn't. People and company searches can stop counting at 1,000, so `1000` there means at least 1,000.",
			},
		},
	}),
	'linkedinData.Geo': () => ({
		type: 'object',
		properties: {
			city: { type: 'string', nullable: true },
			full: { type: 'string', nullable: true },
			country: { type: 'string', nullable: true },
			countryCode: { type: 'string', nullable: true },
		},
	}),
	'linkedinData.Group': () => ({
		type: 'object',
		properties: {
			key: {
				type: 'string',
				description:
					"The group's key. `all` for `by=total`. For `by=department` one of `engineering`, `research_science`, `data_ml`, `product`, `design`, `it_security`, `sales`, `marketing`, `customer_success_support`, `consulting_services`, `operations`,…",
			},
			months: {
				type: 'array',
				description:
					'One entry per month, oldest first. A group starts at the first month it had anyone in it, so it can begin after `from`.',
				items: {
					type: 'object',
					properties: {
						month: { type: 'string' },
						headcount: { type: 'integer', nullable: true },
						hires: { type: 'integer', nullable: true },
						departures: { type: 'integer', nullable: true },
						preliminary: {
							type: 'boolean',
							description:
								'`true` on the four most recent months. People report job changes late, so these months are still filling in and are revised upward later, departures most of all. `false` on settled months.',
						},
					},
				},
			},
		},
	}),
	'linkedinData.Headquarter': () => ({
		type: 'object',
		properties: {
			city: { type: 'string', nullable: true },
			country: { type: 'string', nullable: true },
			countryCode: { type: 'string', nullable: true },
			geographicArea: { type: 'string', nullable: true },
			line1: { type: 'string', nullable: true },
			postalCode: { type: 'string', nullable: true },
			headquarter: { type: 'boolean', nullable: true },
		},
	}),
	'linkedinData.Institution': () => ({
		type: 'object',
		properties: {
			id: { type: 'string', nullable: true },
			name: { type: 'string', nullable: true },
			normalizedName: { type: 'string', nullable: true },
			url: { type: 'string', nullable: true },
		},
	}),
	'linkedinData.Organization': () => ({
		type: 'object',
		properties: {
			id: { type: 'string', nullable: true },
			name: { type: 'string', nullable: true },
			url: { type: 'string', nullable: true },
			logoUrl: { type: 'string', nullable: true },
		},
	}),
	'linkedinData.Page': () => ({
		type: 'object',
		properties: {
			kind: { type: 'string', enum: ['cursor', 'offset', 'page'] },
			nextCursor: { type: 'string', nullable: true },
			hasMore: { type: 'boolean', nullable: true },
			start: { type: 'integer', nullable: true },
			page: { type: 'integer', nullable: true },
			count: { type: 'integer', nullable: true },
			returnedCount: { type: 'integer' },
			total: { type: 'integer', nullable: true },
			totalPages: { type: 'integer', nullable: true },
		},
	}),
	'linkedinData.ParentOrganization': () => ({
		type: 'object',
		properties: {
			dataId: { type: 'string', nullable: true },
			liveOrganizationId: { type: 'string', nullable: true },
			entityId: {
				type: 'string',
				nullable: true,
				description:
					'Live organization entity identifier; falls back to `liveOrganizationId`, which LinkedIn uses as the entity ID.',
			},
			name: { type: 'string', nullable: true },
			url: { type: 'string', nullable: true },
			website: { type: 'string', nullable: true },
			slug: {
				type: 'string',
				nullable: true,
				description:
					'Public organization slug; falls back to the `/company/` segment of `url`.',
			},
			industry: { type: 'string', nullable: true },
			type: { type: 'string', nullable: true },
			summary: { type: 'string', nullable: true },
			location: { type: 'string', nullable: true },
			followerCount: {
				type: 'number',
				nullable: true,
				description:
					'Follower count; filled from `followerCountLabel` when that is an exact number.',
			},
			followerCountLabel: {
				type: 'string',
				nullable: true,
				description:
					'Follower count label when the source supplies shorthand text.',
			},
			logos: {
				type: 'array',
				nullable: true,
				items: {
					type: 'object',
					properties: {
						url: { type: 'string', nullable: true },
						width: { type: 'number', nullable: true },
						height: { type: 'number', nullable: true },
					},
				},
			},
			logoUrl: { type: 'string', nullable: true },
		},
	}),
	'linkedinData.People': () => ({
		type: 'object',
		properties: {
			sourceFamily: { type: 'string', enum: ['live', 'data'] },
			dataId: { type: 'string', nullable: true },
			liveNumericId: {
				type: 'string',
				nullable: true,
				description:
					'Live numeric person identifier, serialized as a string when observed; falls back to the member ID an `ACoA…` `entityId` encodes.',
			},
			entityId: { type: 'string', nullable: true },
			handle: {
				type: 'string',
				nullable: true,
				description:
					'Public LinkedIn handle when observed; falls back to the `/in/` segment of `profileUrl`.',
			},
			profileUrl: {
				type: 'string',
				nullable: true,
				description:
					'Canonical LinkedIn profile URL when observed; falls back to the URL built from `handle`.',
			},
			firstName: { type: 'string', nullable: true },
			lastName: { type: 'string', nullable: true },
			fullName: {
				type: 'string',
				nullable: true,
				description:
					'Full name when observed; falls back to `firstName` and `lastName` joined with a space.',
			},
			headline: { type: 'string', nullable: true },
			summary: { type: 'string', nullable: true },
			profilePictureUrl: { type: 'string', nullable: true },
			profilePictures: {
				type: 'array',
				nullable: true,
				items: {
					type: 'object',
					properties: {
						url: { type: 'string', nullable: true },
						width: { type: 'number', nullable: true },
						height: { type: 'number', nullable: true },
					},
				},
			},
			backgroundImages: {
				type: 'array',
				nullable: true,
				items: {
					type: 'object',
					properties: {
						url: { type: 'string', nullable: true },
						width: { type: 'number', nullable: true },
						height: { type: 'number', nullable: true },
					},
				},
			},
			followerCount: { type: 'number', nullable: true },
			connectionsCount: { type: 'number', nullable: true },
			isCreator: { type: 'boolean', nullable: true },
			isPremium: { type: 'boolean', nullable: true },
			isInfluencer: { type: 'boolean', nullable: true },
			isOpenToWork: { type: 'boolean', nullable: true },
			isHiring: { type: 'boolean', nullable: true },
			geo: { $ref: 'linkedinData.Geo', nullable: true },
			location: {
				type: 'string',
				nullable: true,
				description:
					'Location label when observed; falls back to `geoFull`, then `geo.full`.',
			},
			geoCity: { type: 'string', nullable: true },
			geoFull: { type: 'string', nullable: true },
			geoCountry: { type: 'string', nullable: true },
			geoCountryCode: {
				type: 'string',
				nullable: true,
				description:
					'Flat country code when observed; falls back to `geo.countryCode`.',
			},
			primaryLanguage: { type: 'string', nullable: true },
			languages: {
				type: 'array',
				nullable: true,
				items: {
					type: 'object',
					properties: {
						name: { type: 'string', nullable: true },
						proficiency: { type: 'string', nullable: true },
					},
				},
			},
			supportedLocales: {
				type: 'array',
				nullable: true,
				items: {
					type: 'object',
					properties: {
						language: { type: 'string', nullable: true },
						country: { type: 'string', nullable: true },
					},
				},
			},
			multiLocaleFirstName: {
				type: 'array',
				nullable: true,
				items: {
					type: 'object',
					properties: {
						locale: { type: 'string' },
						value: { type: 'string', nullable: true },
					},
				},
			},
			multiLocaleLastName: {
				type: 'array',
				nullable: true,
				items: {
					type: 'object',
					properties: {
						locale: { type: 'string' },
						value: { type: 'string', nullable: true },
					},
				},
			},
			multiLocaleHeadline: {
				type: 'array',
				nullable: true,
				items: {
					type: 'object',
					properties: {
						locale: { type: 'string' },
						value: { type: 'string', nullable: true },
					},
				},
			},
			industry: {
				type: 'object',
				nullable: true,
				properties: {
					entityId: { type: 'string', nullable: true },
					name: { type: 'string', nullable: true },
				},
			},
			updatedAt: { type: 'string', nullable: true },
			currentPositions: {
				type: 'array',
				nullable: true,
				description:
					'Current-position summaries when observed; falls back to the `fullPositions` roles that are current, in profile order.',
				items: { $ref: 'linkedinData.CurrentPosition' },
			},
			positions: {
				type: 'array',
				nullable: true,
				description:
					"Position summaries (the profile's first five roles) when observed; falls back to the first five `fullPositions` in profile order (current roles first, then newest).",
				items: { $ref: 'linkedinData.CurrentPosition' },
			},
			fullPositions: {
				type: 'array',
				nullable: true,
				items: { $ref: 'linkedinData.CurrentPosition' },
			},
			allPositions: {
				type: 'array',
				nullable: true,
				items: { $ref: 'linkedinData.CurrentPosition' },
			},
			education: {
				type: 'array',
				nullable: true,
				items: {
					type: 'object',
					properties: {
						schoolName: { type: 'string', nullable: true },
						schoolUrl: { type: 'string', nullable: true },
						schoolLogo: { type: 'string', nullable: true },
						schoolId: { type: 'string', nullable: true },
						schoolIdV2: { type: 'string', nullable: true },
						institutionId: {
							type: 'string',
							nullable: true,
							description:
								'Institution identifier accepted by institution lookups when observed.',
						},
						degreeName: { type: 'string', nullable: true },
						fieldOfStudy: { type: 'string', nullable: true },
						grade: { type: 'string', nullable: true },
						activities: { type: 'string', nullable: true },
						description: { type: 'string', nullable: true },
						start: {
							type: 'object',
							nullable: true,
							properties: {
								day: { type: 'number', nullable: true },
								month: { type: 'number', nullable: true },
								year: { type: 'number', nullable: true },
							},
						},
						end: {
							type: 'object',
							nullable: true,
							properties: {
								day: { type: 'number', nullable: true },
								month: { type: 'number', nullable: true },
								year: { type: 'number', nullable: true },
							},
						},
						multiLocaleSchoolName: {
							type: 'array',
							nullable: true,
							items: {
								type: 'object',
								properties: {
									locale: { type: 'string' },
									value: { type: 'string', nullable: true },
								},
							},
						},
						multiLocaleDegreeName: {
							type: 'array',
							nullable: true,
							items: {
								type: 'object',
								properties: {
									locale: { type: 'string' },
									value: { type: 'string', nullable: true },
								},
							},
						},
						multiLocaleFieldOfStudy: {
							type: 'array',
							nullable: true,
							items: {
								type: 'object',
								properties: {
									locale: { type: 'string' },
									value: { type: 'string', nullable: true },
								},
							},
						},
					},
				},
			},
			skills: {
				type: 'array',
				nullable: true,
				items: {
					type: 'object',
					properties: {
						name: { type: 'string', nullable: true },
						normalizedName: { type: 'string', nullable: true },
						source: { type: 'string', nullable: true },
						isVerified: { type: 'boolean', nullable: true },
						passedAssessment: { type: 'boolean', nullable: true },
					},
				},
			},
			certifications: {
				type: 'array',
				nullable: true,
				items: {
					type: 'object',
					properties: {
						title: { type: 'string', nullable: true },
						name: { type: 'string', nullable: true },
						authority: { type: 'string', nullable: true },
						licenseNumber: { type: 'string', nullable: true },
						url: { type: 'string', nullable: true },
						start: {
							type: 'object',
							nullable: true,
							properties: {
								day: { type: 'number', nullable: true },
								month: { type: 'number', nullable: true },
								year: { type: 'number', nullable: true },
							},
						},
						end: {
							type: 'object',
							nullable: true,
							properties: {
								day: { type: 'number', nullable: true },
								month: { type: 'number', nullable: true },
								year: { type: 'number', nullable: true },
							},
						},
						organization: { $ref: 'linkedinData.Organization', nullable: true },
					},
				},
			},
			publications: {
				type: 'array',
				nullable: true,
				items: {
					type: 'object',
					properties: {
						title: { type: 'string', nullable: true },
						description: { type: 'string', nullable: true },
						publisher: { type: 'string', nullable: true },
						url: { type: 'string', nullable: true },
						publishedOn: {
							type: 'object',
							nullable: true,
							properties: {
								day: { type: 'number', nullable: true },
								month: { type: 'number', nullable: true },
								year: { type: 'number', nullable: true },
							},
						},
						authors: {
							type: 'array',
							nullable: true,
							items: { type: 'string', nullable: true },
						},
					},
				},
			},
			volunteering: {
				type: 'array',
				nullable: true,
				items: {
					type: 'object',
					properties: {
						title: { type: 'string', nullable: true },
						role: { type: 'string', nullable: true },
						organizationName: { type: 'string', nullable: true },
						organizationId: { type: 'string', nullable: true },
						organizationUrl: { type: 'string', nullable: true },
						organizationLogo: { type: 'string', nullable: true },
						cause: { type: 'string', nullable: true },
						description: { type: 'string', nullable: true },
						start: {
							type: 'object',
							nullable: true,
							properties: {
								day: { type: 'number', nullable: true },
								month: { type: 'number', nullable: true },
								year: { type: 'number', nullable: true },
							},
						},
						end: {
							type: 'object',
							nullable: true,
							properties: {
								day: { type: 'number', nullable: true },
								month: { type: 'number', nullable: true },
								year: { type: 'number', nullable: true },
							},
						},
						multiLocaleTitle: {
							type: 'array',
							nullable: true,
							items: {
								type: 'object',
								properties: {
									locale: { type: 'string' },
									value: { type: 'string', nullable: true },
								},
							},
						},
						multiLocaleOrganizationName: {
							type: 'array',
							nullable: true,
							items: {
								type: 'object',
								properties: {
									locale: { type: 'string' },
									value: { type: 'string', nullable: true },
								},
							},
						},
						multiLocaleDescription: {
							type: 'array',
							nullable: true,
							items: {
								type: 'object',
								properties: {
									locale: { type: 'string' },
									value: { type: 'string', nullable: true },
								},
							},
						},
					},
				},
			},
			projects: {
				type: 'array',
				nullable: true,
				items: {
					type: 'object',
					properties: {
						title: { type: 'string', nullable: true },
						description: { type: 'string', nullable: true },
						url: { type: 'string', nullable: true },
						start: {
							type: 'object',
							nullable: true,
							properties: {
								day: { type: 'number', nullable: true },
								month: { type: 'number', nullable: true },
								year: { type: 'number', nullable: true },
							},
						},
						end: {
							type: 'object',
							nullable: true,
							properties: {
								day: { type: 'number', nullable: true },
								month: { type: 'number', nullable: true },
								year: { type: 'number', nullable: true },
							},
						},
						contributors: {
							type: 'array',
							nullable: true,
							items: { $ref: 'linkedinData.Contributor' },
						},
						multiLocaleTitle: {
							type: 'array',
							nullable: true,
							items: {
								type: 'object',
								properties: {
									locale: { type: 'string' },
									value: { type: 'string', nullable: true },
								},
							},
						},
						multiLocaleDescription: {
							type: 'array',
							nullable: true,
							items: {
								type: 'object',
								properties: {
									locale: { type: 'string' },
									value: { type: 'string', nullable: true },
								},
							},
						},
					},
				},
			},
			patents: {
				type: 'array',
				nullable: true,
				items: {
					type: 'object',
					properties: {
						title: { type: 'string', nullable: true },
						description: { type: 'string', nullable: true },
						issuer: { type: 'string', nullable: true },
						issuerLocale: {
							type: 'array',
							nullable: true,
							items: {
								type: 'object',
								properties: {
									locale: { type: 'string' },
									value: { type: 'string', nullable: true },
								},
							},
						},
						multiLocaleTitle: {
							type: 'array',
							nullable: true,
							items: {
								type: 'object',
								properties: {
									locale: { type: 'string' },
									value: { type: 'string', nullable: true },
								},
							},
						},
						patentNumber: { type: 'string', nullable: true },
						applicationNumber: { type: 'string', nullable: true },
						url: { type: 'string', nullable: true },
						pending: { type: 'boolean', nullable: true },
						filedOn: {
							type: 'object',
							nullable: true,
							properties: {
								day: { type: 'number', nullable: true },
								month: { type: 'number', nullable: true },
								year: { type: 'number', nullable: true },
							},
						},
						issuedOn: {
							type: 'object',
							nullable: true,
							properties: {
								day: { type: 'number', nullable: true },
								month: { type: 'number', nullable: true },
								year: { type: 'number', nullable: true },
							},
						},
						inventors: {
							type: 'array',
							nullable: true,
							items: { $ref: 'linkedinData.Contributor' },
						},
					},
				},
			},
			courses: {
				type: 'array',
				nullable: true,
				items: {
					type: 'object',
					properties: {
						title: { type: 'string', nullable: true },
						number: { type: 'string', nullable: true },
					},
				},
			},
			honorsAndAwards: {
				type: 'array',
				nullable: true,
				items: {
					type: 'object',
					properties: {
						title: { type: 'string', nullable: true },
						issuer: { type: 'string', nullable: true },
						date: {
							type: 'object',
							nullable: true,
							properties: {
								day: { type: 'number', nullable: true },
								month: { type: 'number', nullable: true },
								year: { type: 'number', nullable: true },
							},
						},
						description: { type: 'string', nullable: true },
						multiLocaleTitle: {
							type: 'array',
							nullable: true,
							items: {
								type: 'object',
								properties: {
									locale: { type: 'string' },
									value: { type: 'string', nullable: true },
								},
							},
						},
						multiLocaleIssuer: {
							type: 'array',
							nullable: true,
							items: {
								type: 'object',
								properties: {
									locale: { type: 'string' },
									value: { type: 'string', nullable: true },
								},
							},
						},
						multiLocaleDescription: {
							type: 'array',
							nullable: true,
							items: {
								type: 'object',
								properties: {
									locale: { type: 'string' },
									value: { type: 'string', nullable: true },
								},
							},
						},
					},
				},
			},
			organizations: {
				type: 'array',
				nullable: true,
				items: {
					type: 'object',
					properties: {
						name: { type: 'string', nullable: true },
						position: { type: 'string', nullable: true },
						description: { type: 'string', nullable: true },
						start: {
							type: 'object',
							nullable: true,
							properties: {
								day: { type: 'number', nullable: true },
								month: { type: 'number', nullable: true },
								year: { type: 'number', nullable: true },
							},
						},
						end: {
							type: 'object',
							nullable: true,
							properties: {
								day: { type: 'number', nullable: true },
								month: { type: 'number', nullable: true },
								year: { type: 'number', nullable: true },
							},
						},
						multiLocaleName: {
							type: 'array',
							nullable: true,
							items: {
								type: 'object',
								properties: {
									locale: { type: 'string' },
									value: { type: 'string', nullable: true },
								},
							},
						},
						multiLocalePosition: {
							type: 'array',
							nullable: true,
							items: {
								type: 'object',
								properties: {
									locale: { type: 'string' },
									value: { type: 'string', nullable: true },
								},
							},
						},
						multiLocaleDescription: {
							type: 'array',
							nullable: true,
							items: {
								type: 'object',
								properties: {
									locale: { type: 'string' },
									value: { type: 'string', nullable: true },
								},
							},
						},
					},
				},
			},
		},
	}),
	'linkedinData.Skill': () => ({
		type: 'object',
		properties: {
			id: { type: 'string', nullable: true },
			name: { type: 'string', nullable: true },
			normalizedName: { type: 'string', nullable: true },
		},
	}),
};
