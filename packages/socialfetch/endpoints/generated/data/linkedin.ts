// Generated from https://www.socialfetch.dev/openapi.json. Edit the generator, not this file.
// Built on first use, one entry at a time. `unknown`: TypeScript widens literals this
// large and then rejects them, so manifest.ts gives them their type and a test checks each.
export const linkedinOperations: Record<string, () => unknown> = {
	'linkedin.findProfileEmail': () => ({
		vendorId: 'linkedin.profile.email.get.v2',
		method: 'GET',
		path: '/v2/linkedin/profiles/email',
		fields: [['url', 'query', 'url']],
		input: {
			type: 'object',
			properties: {
				url: {
					type: 'string',
					description:
						'LinkedIn profile URL, e.g. https://www.linkedin.com/in/satyanadella, or the bare profile handle. Company, school and job URLs are refused.',
				},
			},
			required: ['url'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found'],
					description:
						'`found` when the profile was identified (with or without an email), `not_found` when no person could be identified from the URL.',
				},
				email: { type: 'string', nullable: true },
				emailFound: { type: 'boolean' },
				confidence: {
					type: 'string',
					nullable: true,
					enum: ['high', 'low', null],
					description:
						'How sure we are the address delivers: `high` when the mailbox was confirmed, `low` when it is our best guess. Null when no email was found.',
				},
				catchAll: {
					type: 'boolean',
					nullable: true,
					description:
						"Whether the company's mail server accepts every address (a catch-all domain), so a single mailbox can't be fully proven. Null when no domain was searched.",
				},
				person: {
					type: 'object',
					nullable: true,
					properties: {
						firstName: { type: 'string', nullable: true },
						lastName: { type: 'string', nullable: true },
						fullName: { type: 'string', nullable: true },
						profileUrl: { type: 'string', nullable: true },
						handle: {
							type: 'string',
							nullable: true,
							description:
								'LinkedIn profile handle, the `/in/` segment of `profileUrl`.',
						},
					},
				},
				company: {
					type: 'object',
					nullable: true,
					description:
						"The person's current company. Null when they list none, or when `lookupStatus` is `not_found`.",
					properties: {
						name: { type: 'string', nullable: true },
						domain: {
							type: 'string',
							nullable: true,
							description:
								"Company domain searched for the email, taken from the company's website. Null when the company lists no website, in which case no email can be found.",
						},
					},
				},
			},
		},
	}),
	'linkedin.findProfilePhones': () => ({
		vendorId: 'linkedin.profile.phones.get.v2',
		method: 'GET',
		path: '/v2/linkedin/profiles/phones',
		fields: [['url', 'query', 'url']],
		input: {
			type: 'object',
			properties: {
				url: {
					type: 'string',
					description:
						'LinkedIn profile URL, e.g. https://www.linkedin.com/in/satyanadella, or the bare profile handle. Company, school and job URLs are refused.',
				},
			},
			required: ['url'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found'],
					description:
						"`found` when at least one number was found. `not_found` when none were: the profile doesn't exist, or no number is known for it.",
				},
				phones: {
					type: 'array',
					description:
						"The person's numbers, best first: personal lines before shared ones, mobiles first. Empty when `lookupStatus` is `not_found`.",
					items: {
						type: 'object',
						properties: {
							number: { type: 'string' },
							type: {
								type: 'string',
								nullable: true,
								description:
									'What the number is for, such as `mobile` or `personal`; a shared line (a company switchboard) is possible. Null when unknown.',
							},
							lineType: {
								type: 'string',
								nullable: true,
								description:
									"Line type from the numbering plan, such as `mobile`, `fixed_line` or `fixed_line_or_mobile` (the plan doesn't tell those two apart). Null when unknown.",
							},
							country: { type: 'string', nullable: true },
							shared: {
								type: 'boolean',
								nullable: true,
								description:
									"Whether the line is shared, such as a company switchboard, rather than the person's own. Null when unknown.",
							},
						},
					},
				},
				person: {
					type: 'object',
					nullable: true,
					properties: {
						firstName: { type: 'string', nullable: true },
						lastName: { type: 'string', nullable: true },
						fullName: { type: 'string', nullable: true },
						headline: { type: 'string', nullable: true },
						location: { type: 'string', nullable: true },
						profileUrl: { type: 'string', nullable: true },
						handle: {
							type: 'string',
							nullable: true,
							description:
								'LinkedIn profile handle, the `/in/` segment of `profileUrl`.',
						},
					},
				},
			},
		},
	}),
	'linkedin.getActivity': () => ({
		vendorId: 'linkedin.live.activity.get.v2',
		method: 'GET',
		path: '/v2/linkedin/activities/{activityId}',
		fields: [['activityId', 'path', 'activityId']],
		input: {
			type: 'object',
			properties: {
				activityId: {
					anyOf: [{ type: 'string' }, { type: 'integer' }],
					description: 'LinkedIn activity ID.',
				},
			},
			required: ['activityId'],
		},
		output: {
			type: 'object',
			properties: {
				sourceFamily: { type: 'string', enum: ['live'] },
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				activity: {
					type: 'object',
					nullable: true,
					properties: {
						post: { $ref: 'linkedin.Post', nullable: true },
						comments: {
							type: 'array',
							nullable: true,
							items: { $ref: 'linkedin.Comment' },
						},
					},
				},
				page: { $ref: 'linkedin.Page', nullable: true },
				reportedTotal: {
					type: 'number',
					nullable: true,
					description:
						"How many results LinkedIn reports for the whole list, when it gives a count; `null` when it doesn't. People and company searches can stop counting at 1,000, so `1000` there means at least 1,000.",
				},
			},
		},
	}),
	'linkedin.getActivityComments': () => ({
		vendorId: 'linkedin.live.activity.comments.v2',
		method: 'GET',
		path: '/v2/linkedin/activities/{activityId}/comments',
		fields: [
			['activityId', 'path', 'activityId'],
			['start', 'query', 'start'],
			['count', 'query', 'count'],
			['sortBy', 'query', 'sortBy'],
			['cursor', 'query', 'cursor'],
		],
		input: {
			type: 'object',
			properties: {
				activityId: {
					anyOf: [{ type: 'string' }, { type: 'integer' }],
					description: 'LinkedIn activity ID.',
				},
				start: {
					type: 'integer',
					minimum: 0,
					maximum: 9007199254740991,
					description:
						"Position of the first comment, from 0. To read on, pass the previous response's `page.nextCursor` as `cursor` instead. Default: `0`.",
				},
				count: {
					type: 'integer',
					minimum: 1,
					maximum: 50,
					description: 'Comments per page, 1 to 50 (default 10).',
				},
				sortBy: {
					type: 'string',
					enum: ['relevance', 'date_posted'],
					description:
						'`relevance` (the default) or `date_posted`, newest first.',
				},
				cursor: { type: 'string', minLength: 1, maxLength: 16384 },
			},
			required: ['activityId'],
		},
		output: {
			type: 'object',
			properties: {
				sourceFamily: { type: 'string', enum: ['live'] },
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				comments: {
					type: 'array',
					nullable: true,
					items: { $ref: 'linkedin.Comment' },
				},
				page: { $ref: 'linkedin.Page', nullable: true },
				reportedTotal: {
					type: 'number',
					nullable: true,
					description:
						"How many results LinkedIn reports for the whole list, when it gives a count; `null` when it doesn't. People and company searches can stop counting at 1,000, so `1000` there means at least 1,000.",
				},
			},
		},
	}),
	'linkedin.getActivityReactions': () => ({
		vendorId: 'linkedin.live.activity.reactions.v2',
		method: 'GET',
		path: '/v2/linkedin/activities/{activityId}/reactions',
		fields: [
			['activityId', 'path', 'activityId'],
			['start', 'query', 'start'],
			['cursor', 'query', 'cursor'],
		],
		input: {
			type: 'object',
			properties: {
				activityId: {
					anyOf: [{ type: 'string' }, { type: 'integer' }],
					description: 'LinkedIn activity ID.',
				},
				start: {
					type: 'integer',
					minimum: 0,
					maximum: 9007199254740991,
					description: 'Default: `0`.',
				},
				cursor: { type: 'string', minLength: 1, maxLength: 16384 },
			},
			required: ['activityId'],
		},
		output: {
			type: 'object',
			properties: {
				sourceFamily: { type: 'string', enum: ['live'] },
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				reactions: {
					type: 'array',
					nullable: true,
					items: {
						type: 'object',
						properties: {
							actor: { $ref: 'linkedin.Author', nullable: true },
							reactionType: { type: 'string', nullable: true },
						},
					},
				},
				page: { $ref: 'linkedin.Page', nullable: true },
				reportedTotal: {
					type: 'number',
					nullable: true,
					description:
						"How many results LinkedIn reports for the whole list, when it gives a count; `null` when it doesn't. People and company searches can stop counting at 1,000, so `1000` there means at least 1,000.",
				},
			},
		},
	}),
	'linkedin.getAdLibraryAd': () => ({
		vendorId: 'linkedin.adLibrary.ad.get',
		method: 'GET',
		path: '/v1/linkedin/ad-library/ads',
		fields: [
			['adId', 'query', 'adId'],
			['url', 'query', 'url'],
		],
		input: {
			type: 'object',
			properties: {
				adId: {
					anyOf: [
						{ type: 'string', minLength: 1, maxLength: 4096 },
						{ type: 'integer' },
					],
					description: 'LinkedIn Ad Library id for the ad.',
				},
				url: {
					type: 'string',
					minLength: 1,
					maxLength: 4096,
					description: 'Public LinkedIn Ad Library URL for the ad.',
				},
			},
			required: [],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				ad: { $ref: 'linkedin.Ad', nullable: true },
			},
		},
	}),
	'linkedin.getAffiliatedOrganizations': () => ({
		vendorId: 'linkedin.live.organization.affiliated.v2',
		method: 'GET',
		path: '/v2/linkedin/organizations/{organizationId}/affiliated',
		fields: [['organizationId', 'path', 'organizationId']],
		input: {
			type: 'object',
			properties: {
				organizationId: {
					anyOf: [{ type: 'string', pattern: '^\\d+$' }, { type: 'integer' }],
					description: 'Numeric LinkedIn organization ID.',
				},
			},
			required: ['organizationId'],
		},
		output: {
			type: 'object',
			properties: {
				sourceFamily: { type: 'string', enum: ['live'] },
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				relatedOrganizations: {
					type: 'object',
					nullable: true,
					properties: {
						organizations: {
							type: 'array',
							nullable: true,
							items: { $ref: 'linkedin.Organization' },
						},
						count: { type: 'number', nullable: true },
					},
				},
				page: { $ref: 'linkedin.Page', nullable: true },
				reportedTotal: {
					type: 'number',
					nullable: true,
					description:
						"How many results LinkedIn reports for the whole list, when it gives a count; `null` when it doesn't. People and company searches can stop counting at 1,000, so `1000` there means at least 1,000.",
				},
			},
		},
	}),
	'linkedin.getCommentReplies': () => ({
		vendorId: 'linkedin.live.comment.replies.v2',
		method: 'GET',
		path: '/v2/linkedin/comments/replies',
		fields: [
			['url', 'query', 'url'],
			['cursor', 'query', 'cursor'],
		],
		input: {
			type: 'object',
			properties: {
				url: {
					type: 'string',
					minLength: 1,
					maxLength: 2000,
					description:
						'The comment whose replies to list: its `permalink` from the activity comments endpoint, or its URN, e.g. `urn:li:comment:(activity:7510310093402329088,7510325550390026240)`.',
				},
				cursor: { type: 'string', minLength: 1, maxLength: 16384 },
			},
			required: ['url'],
		},
		output: {
			type: 'object',
			properties: {
				sourceFamily: { type: 'string', enum: ['live'] },
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				replies: {
					type: 'array',
					nullable: true,
					items: { $ref: 'linkedin.Replie' },
				},
				page: { $ref: 'linkedin.Page', nullable: true },
				reportedTotal: {
					type: 'number',
					nullable: true,
					description:
						"How many results LinkedIn reports for the whole list, when it gives a count; `null` when it doesn't. People and company searches can stop counting at 1,000, so `1000` there means at least 1,000.",
				},
			},
		},
	}),
	'linkedin.getCompany': () => ({
		vendorId: 'linkedin.company.get',
		method: 'GET',
		path: '/v1/linkedin/companies',
		fields: [['url', 'query', 'url']],
		input: {
			type: 'object',
			properties: {
				url: {
					type: 'string',
					minLength: 1,
					maxLength: 4096,
					description:
						"LinkedIn company page URL for this lookup. A `/company/` URL that belongs to a school returns the school's page in the same fields. `/school/` and organization-guest URLs are not accepted; use `linkedin.getOrganization` with the URL as `slug`.",
				},
			},
			required: ['url'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				company: {
					type: 'object',
					nullable: true,
					properties: {
						platform: { type: 'string', enum: ['linkedin'] },
						id: { type: 'string' },
						handle: { type: 'string' },
						name: { type: 'string' },
						companyUrl: { type: 'string' },
						description: { type: 'string', nullable: true },
						slogan: { type: 'string', nullable: true },
						website: { type: 'string', nullable: true },
						logoUrl: { type: 'string', nullable: true },
						coverImageUrl: { type: 'string', nullable: true },
						industry: { type: 'string', nullable: true },
						companyType: { type: 'string', nullable: true },
						foundedYear: { type: 'integer', nullable: true },
						headquarters: { type: 'string', nullable: true },
						employeeRange: { type: 'string', nullable: true },
						specialties: { type: 'array', items: { type: 'string' } },
						location: {
							type: 'object',
							nullable: true,
							properties: {
								city: { type: 'string', nullable: true },
								state: { type: 'string', nullable: true },
								country: { type: 'string', nullable: true },
							},
						},
					},
				},
				metrics: {
					type: 'object',
					nullable: true,
					properties: {
						followers: { type: 'integer' },
						employees: { type: 'integer' },
					},
				},
				similarCompanies: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							name: { type: 'string' },
							companyUrl: { type: 'string' },
							imageUrl: { type: 'string', nullable: true },
						},
					},
				},
				featuredEmployees: {
					type: 'array',
					description:
						'Featured employees shown on the company page when available.',
					items: {
						type: 'object',
						properties: {
							name: { type: 'string' },
							title: {
								type: 'string',
								nullable: true,
								description:
									'Title or headline shown on the company page. Rarely filled: the public page shows one for few featured employees (about 3%), so expect `null`.',
							},
							profileUrl: { type: 'string' },
							imageUrl: { type: 'string', nullable: true },
						},
					},
				},
				recentPosts: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							id: { type: 'string' },
							postUrl: { type: 'string' },
							publishedAt: { type: 'string', nullable: true },
							text: { type: 'string', nullable: true },
						},
					},
				},
				funding: {
					type: 'object',
					nullable: true,
					description:
						"Funding summary. Not currently returned: the public company page doesn't show funding, so this is always `null`.",
					properties: {
						numberOfRounds: { type: 'integer', nullable: true },
						lastRound: {
							type: 'object',
							nullable: true,
							properties: {
								type: { type: 'string', nullable: true },
								date: { type: 'string', nullable: true },
								amount: { type: 'string', nullable: true },
							},
						},
						investors: {
							type: 'array',
							items: {
								type: 'object',
								properties: {
									name: { type: 'string' },
									crunchbaseUrl: { type: 'string', nullable: true },
									imageUrl: { type: 'string', nullable: true },
								},
							},
						},
					},
				},
			},
		},
	}),
	'linkedin.getEmploymentHistory': () => ({
		vendorId: 'linkedin.live.person.employmentHistory.v2',
		method: 'GET',
		path: '/v2/linkedin/people/{entityId}/employment-history',
		fields: [['entityId', 'path', 'entityId']],
		input: {
			type: 'object',
			properties: {
				entityId: {
					anyOf: [
						{ type: 'string', minLength: 1, maxLength: 500 },
						{ type: 'integer' },
					],
					description: 'LinkedIn person entity ID. Not a vanity handle.',
				},
			},
			required: ['entityId'],
		},
		output: {
			type: 'object',
			properties: {
				sourceFamily: { type: 'string', enum: ['live'] },
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				employmentHistory: {
					type: 'object',
					nullable: true,
					properties: {
						employmentHistory: {
							type: 'array',
							nullable: true,
							items: {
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
										$ref: 'linkedin.DurationParsed',
										nullable: true,
									},
									organization: {
										$ref: 'linkedin.Organization2',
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
									organizationHeadcountRange: {
										type: 'string',
										nullable: true,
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
									skills: {
										type: 'array',
										nullable: true,
										items: { type: 'string', nullable: true },
									},
									positions: {
										type: 'array',
										nullable: true,
										items: { $ref: 'linkedin.Position' },
									},
									totalDuration: { type: 'string', nullable: true },
								},
							},
						},
					},
				},
				page: { $ref: 'linkedin.Page', nullable: true },
				reportedTotal: {
					type: 'number',
					nullable: true,
					description:
						"How many results LinkedIn reports for the whole list, when it gives a count; `null` when it doesn't. People and company searches can stop counting at 1,000, so `1000` there means at least 1,000.",
				},
			},
		},
	}),
	'linkedin.getGroup': () => ({
		vendorId: 'linkedin.live.group.get.v2',
		method: 'GET',
		path: '/v2/linkedin/groups/{groupId}',
		fields: [['groupId', 'path', 'groupId']],
		input: {
			type: 'object',
			properties: {
				groupId: {
					anyOf: [{ type: 'string', pattern: '^\\d+$' }, { type: 'integer' }],
					description:
						'Numeric LinkedIn group ID, as in `linkedin.com/groups/1898033/`.',
				},
			},
			required: ['groupId'],
		},
		output: {
			type: 'object',
			properties: {
				sourceFamily: { type: 'string', enum: ['live'] },
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				group: {
					type: 'object',
					nullable: true,
					properties: {
						groupId: { type: 'string', nullable: true },
						name: { type: 'string', nullable: true },
						url: { type: 'string', nullable: true },
						description: { type: 'string', nullable: true },
						rules: { type: 'string', nullable: true },
						memberCount: { type: 'number', nullable: true },
						logoUrl: { type: 'string', nullable: true },
						heroImageUrl: { type: 'string', nullable: true },
						createdAt: { type: 'number', nullable: true },
						isPublic: {
							type: 'boolean',
							nullable: true,
							description:
								"Whether anyone can see the group's posts, members or not, when observed.",
						},
						postApprovalRequired: {
							type: 'boolean',
							nullable: true,
							description:
								'Whether admins approve posts before they appear when observed.',
						},
						adminCount: { type: 'number', nullable: true },
						admins: {
							type: 'array',
							nullable: true,
							description:
								'Group admins shown on the page, in page order, when observed.',
							items: { $ref: 'linkedin.Author' },
						},
					},
				},
				page: { $ref: 'linkedin.Page', nullable: true },
				reportedTotal: {
					type: 'number',
					nullable: true,
					description:
						"How many results LinkedIn reports for the whole list, when it gives a count; `null` when it doesn't. People and company searches can stop counting at 1,000, so `1000` there means at least 1,000.",
				},
			},
		},
	}),
	'linkedin.getGroupPosts': () => ({
		vendorId: 'linkedin.live.group.posts.v2',
		method: 'GET',
		path: '/v2/linkedin/groups/{groupId}/posts',
		fields: [
			['groupId', 'path', 'groupId'],
			['cursor', 'query', 'cursor'],
		],
		input: {
			type: 'object',
			properties: {
				groupId: {
					anyOf: [{ type: 'string', pattern: '^\\d+$' }, { type: 'integer' }],
					description:
						'Numeric LinkedIn group ID, as in `linkedin.com/groups/1898033/`.',
				},
				cursor: { type: 'string', minLength: 1, maxLength: 16384 },
			},
			required: ['groupId'],
		},
		output: {
			type: 'object',
			properties: {
				sourceFamily: { type: 'string', enum: ['live'] },
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				activities: {
					type: 'array',
					nullable: true,
					items: { $ref: 'linkedin.LinkedInV2Activity', nullable: true },
				},
				page: { $ref: 'linkedin.Page', nullable: true },
				reportedTotal: {
					type: 'number',
					nullable: true,
					description:
						"How many results LinkedIn reports for the whole list, when it gives a count; `null` when it doesn't. People and company searches can stop counting at 1,000, so `1000` there means at least 1,000.",
				},
			},
		},
	}),
	'linkedin.getHiringTeam': () => ({
		vendorId: 'linkedin.live.job.hiringTeam.v2',
		method: 'GET',
		path: '/v2/linkedin/jobs/{jobId}/hiring-team',
		fields: [['jobId', 'path', 'jobId']],
		input: {
			type: 'object',
			properties: {
				jobId: {
					anyOf: [{ type: 'string' }, { type: 'integer' }],
					description:
						'LinkedIn job ID as a numeric string, or a linkedin.com/jobs/view/ URL.',
				},
			},
			required: ['jobId'],
		},
		output: {
			type: 'object',
			properties: {
				sourceFamily: { type: 'string', enum: ['live'] },
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				members: {
					type: 'array',
					nullable: true,
					items: {
						type: 'object',
						properties: {
							entityId: { type: 'string', nullable: true },
							handle: { type: 'string', nullable: true },
							name: { type: 'string', nullable: true },
							headline: { type: 'string', nullable: true },
							role: { type: 'string', nullable: true },
							profilePictureUrl: { type: 'string', nullable: true },
							url: { type: 'string', nullable: true },
						},
					},
				},
				page: { $ref: 'linkedin.Page', nullable: true },
				reportedTotal: {
					type: 'number',
					nullable: true,
					description:
						"How many results LinkedIn reports for the whole list, when it gives a count; `null` when it doesn't. People and company searches can stop counting at 1,000, so `1000` there means at least 1,000.",
				},
			},
		},
	}),
	'linkedin.getInterests': () => ({
		vendorId: 'linkedin.live.person.interests.v2',
		method: 'GET',
		path: '/v2/linkedin/people/{entityId}/interests',
		fields: [['entityId', 'path', 'entityId']],
		input: {
			type: 'object',
			properties: {
				entityId: {
					anyOf: [
						{ type: 'string', minLength: 1, maxLength: 500 },
						{ type: 'integer' },
					],
					description: 'LinkedIn person entity ID. Not a vanity handle.',
				},
			},
			required: ['entityId'],
		},
		output: {
			type: 'object',
			properties: {
				sourceFamily: { type: 'string', enum: ['live'] },
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				interests: {
					type: 'object',
					nullable: true,
					properties: {
						interests: {
							type: 'object',
							nullable: true,
							properties: {
								topVoices: {
									type: 'array',
									nullable: true,
									items: {
										type: 'object',
										properties: {
											entityId: { type: 'string', nullable: true },
											firstName: { type: 'string', nullable: true },
											lastName: { type: 'string', nullable: true },
											fullName: { type: 'string', nullable: true },
											handle: { type: 'string', nullable: true },
											profilePictureUrl: { type: 'string', nullable: true },
											creator: { type: 'boolean', nullable: true },
											followerCount: { type: 'number', nullable: true },
										},
									},
								},
								companies: {
									type: 'array',
									nullable: true,
									items: {
										type: 'object',
										properties: {
											id: { type: 'string', nullable: true },
											name: { type: 'string', nullable: true },
											url: { type: 'string', nullable: true },
											logoUrl: { type: 'string', nullable: true },
											followerCount: { type: 'number', nullable: true },
										},
									},
								},
								groups: {
									type: 'array',
									nullable: true,
									items: {
										type: 'object',
										properties: {
											entityId: { type: 'string', nullable: true },
											name: { type: 'string', nullable: true },
											logoUrl: { type: 'string', nullable: true },
										},
									},
								},
								newsletter: {
									type: 'array',
									nullable: true,
									items: {
										type: 'object',
										properties: {
											entityId: { type: 'string', nullable: true },
											title: { type: 'string', nullable: true },
											description: { type: 'string', nullable: true },
											logoUrl: { type: 'string', nullable: true },
											authorName: { type: 'string', nullable: true },
											authorProfile: { type: 'string', nullable: true },
											authorEntityId: { type: 'string', nullable: true },
											frequency: { type: 'string', nullable: true },
											newsletterUrl: { type: 'string', nullable: true },
										},
									},
								},
								school: {
									type: 'array',
									nullable: true,
									items: {
										type: 'object',
										properties: {
											entityId: { type: 'string', nullable: true },
											name: { type: 'string', nullable: true },
											logoUrl: { type: 'string', nullable: true },
											followerCount: { type: 'number', nullable: true },
											schoolUrl: { type: 'string', nullable: true },
											organizationUrl: { type: 'string', nullable: true },
										},
									},
								},
							},
						},
					},
				},
				page: { $ref: 'linkedin.Page', nullable: true },
				reportedTotal: {
					type: 'number',
					nullable: true,
					description:
						"How many results LinkedIn reports for the whole list, when it gives a count; `null` when it doesn't. People and company searches can stop counting at 1,000, so `1000` there means at least 1,000.",
				},
			},
		},
	}),
	'linkedin.getJob': () => ({
		vendorId: 'linkedin.live.job.get.v2',
		method: 'GET',
		path: '/v2/linkedin/jobs/{jobId}',
		fields: [['jobId', 'path', 'jobId']],
		input: {
			type: 'object',
			properties: {
				jobId: {
					anyOf: [{ type: 'string' }, { type: 'integer' }],
					description:
						'LinkedIn job ID as a numeric string, or a linkedin.com/jobs/view/ URL.',
				},
			},
			required: ['jobId'],
		},
		output: {
			type: 'object',
			properties: {
				sourceFamily: { type: 'string', enum: ['live'] },
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				job: { $ref: 'linkedin.Job', nullable: true },
				page: { $ref: 'linkedin.Page', nullable: true },
				reportedTotal: {
					type: 'number',
					nullable: true,
					description:
						"How many results LinkedIn reports for the whole list, when it gives a count; `null` when it doesn't. People and company searches can stop counting at 1,000, so `1000` there means at least 1,000.",
				},
			},
		},
	}),
	'linkedin.getJobs': () => ({
		vendorId: 'linkedin.live.job.batch.v2',
		method: 'GET',
		path: '/v2/linkedin/jobs/batch',
		fields: [['url', 'query', 'url', 'repeat']],
		input: {
			type: 'object',
			properties: {
				url: {
					type: 'array',
					minItems: 1,
					maxItems: 50,
					items: {
						type: 'string',
						minLength: 1,
						maxLength: 4096,
						description:
							'Full LinkedIn job posting URL. Must include `/jobs/view/`.',
					},
				},
			},
			required: ['url'],
		},
		output: {
			type: 'object',
			properties: {
				sourceFamily: { type: 'string', enum: ['live'] },
				results: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							url: { type: 'string' },
							lookupStatus: {
								type: 'string',
								enum: ['found', 'not_found', 'error'],
							},
							job: { $ref: 'linkedin.Job', nullable: true },
							error: {
								type: 'object',
								nullable: true,
								properties: {
									code: { type: 'string' },
									message: { type: 'string' },
									retryAfterMs: { type: 'number', nullable: true },
								},
							},
							creditsCharged: { type: 'integer' },
						},
					},
				},
				summary: {
					type: 'object',
					properties: {
						requestedUrls: { type: 'integer' },
						found: { type: 'integer' },
						notFound: { type: 'integer' },
						errored: { type: 'integer' },
					},
				},
			},
		},
	}),
	'linkedin.getOrganization': () => ({
		vendorId: 'linkedin.live.organization.get.v2',
		method: 'GET',
		path: '/v2/linkedin/organizations',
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
						'LinkedIn organization slug. A /company/{slug} or /school/{slug} URL is accepted.',
				},
				id: {
					anyOf: [{ type: 'string', pattern: '^\\d+$' }, { type: 'integer' }],
					description: 'Numeric LinkedIn organization ID.',
				},
			},
			required: [],
		},
		output: {
			type: 'object',
			properties: {
				sourceFamily: { type: 'string', enum: ['live'] },
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				organization: { $ref: 'linkedin.Organization3', nullable: true },
				page: { $ref: 'linkedin.Page', nullable: true },
				reportedTotal: {
					type: 'number',
					nullable: true,
					description:
						"How many results LinkedIn reports for the whole list, when it gives a count; `null` when it doesn't. People and company searches can stop counting at 1,000, so `1000` there means at least 1,000.",
				},
			},
		},
	}),
	'linkedin.getOrganizationHeadcount': () => ({
		vendorId: 'linkedin.live.organization.headcount.v2',
		method: 'GET',
		path: '/v2/linkedin/organizations/{organizationId}/headcount',
		fields: [['organizationId', 'path', 'organizationId']],
		input: {
			type: 'object',
			properties: {
				organizationId: {
					anyOf: [{ type: 'string', pattern: '^\\d+$' }, { type: 'integer' }],
					description: 'Numeric LinkedIn organization ID.',
				},
			},
			required: ['organizationId'],
		},
		output: {
			type: 'object',
			properties: {
				sourceFamily: { type: 'string', enum: ['live'] },
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				headcount: {
					type: 'object',
					nullable: true,
					properties: {
						totalResultCount: { type: 'number', nullable: true },
						groups: {
							type: 'array',
							nullable: true,
							items: {
								type: 'object',
								properties: {
									title: { type: 'string', nullable: true },
									group: {
										type: 'array',
										nullable: true,
										items: {
											type: 'object',
											properties: {
												id: { type: 'string', nullable: true },
												name: { type: 'string', nullable: true },
												count: { type: 'number', nullable: true },
											},
										},
									},
								},
							},
						},
					},
				},
				page: { $ref: 'linkedin.Page', nullable: true },
				reportedTotal: {
					type: 'number',
					nullable: true,
					description:
						"How many results LinkedIn reports for the whole list, when it gives a count; `null` when it doesn't. People and company searches can stop counting at 1,000, so `1000` there means at least 1,000.",
				},
			},
		},
	}),
	'linkedin.getOrganizationInsights': () => ({
		vendorId: 'linkedin.live.organization.insights.v2',
		method: 'GET',
		path: '/v2/linkedin/organizations/{organizationId}/insights',
		fields: [['organizationId', 'path', 'organizationId']],
		input: {
			type: 'object',
			properties: {
				organizationId: {
					anyOf: [{ type: 'string', pattern: '^\\d+$' }, { type: 'integer' }],
					description: 'Numeric LinkedIn organization ID.',
				},
			},
			required: ['organizationId'],
		},
		output: {
			type: 'object',
			properties: {
				sourceFamily: { type: 'string', enum: ['live'] },
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				insights: {
					type: 'object',
					nullable: true,
					properties: {
						organizationId: { type: 'string', nullable: true },
						url: { type: 'string', nullable: true },
						locations: {
							type: 'array',
							description:
								'Where the employees live. Up to 15 values, largest first; empty when LinkedIn shows none.',
							items: {
								type: 'object',
								properties: {
									name: { type: 'string' },
									count: { type: 'integer' },
								},
							},
						},
						schools: {
							type: 'array',
							description:
								'Where the employees studied. Up to 15 values, largest first; empty when LinkedIn shows none.',
							items: {
								type: 'object',
								properties: {
									name: { type: 'string' },
									count: { type: 'integer' },
								},
							},
						},
						functions: {
							type: 'array',
							description:
								'What the employees do, e.g. `Engineering`. Up to 15 values, largest first; empty when LinkedIn shows none.',
							items: {
								type: 'object',
								properties: {
									name: { type: 'string' },
									count: { type: 'integer' },
								},
							},
						},
						skills: {
							type: 'array',
							description:
								'What the employees are skilled at. Up to 15 values, largest first; empty when LinkedIn shows none.',
							items: {
								type: 'object',
								properties: {
									name: { type: 'string' },
									count: { type: 'integer' },
								},
							},
						},
						serviceCategories: {
							type: 'array',
							description:
								'Services the employees offer. Up to 15 values, largest first; empty when LinkedIn shows none.',
							items: {
								type: 'object',
								properties: {
									name: { type: 'string' },
									count: { type: 'integer' },
								},
							},
						},
						fieldsOfStudy: {
							type: 'array',
							description:
								'What the employees studied. Up to 15 values, largest first; empty when LinkedIn shows none.',
							items: {
								type: 'object',
								properties: {
									name: { type: 'string' },
									count: { type: 'integer' },
								},
							},
						},
					},
				},
				page: { $ref: 'linkedin.Page', nullable: true },
				reportedTotal: {
					type: 'number',
					nullable: true,
					description:
						"How many results LinkedIn reports for the whole list, when it gives a count; `null` when it doesn't. People and company searches can stop counting at 1,000, so `1000` there means at least 1,000.",
				},
			},
		},
	}),
	'linkedin.getOrganizationJobs': () => ({
		vendorId: 'linkedin.live.organization.jobs.v2',
		method: 'GET',
		path: '/v2/linkedin/organizations/jobs',
		fields: [
			['organizationIds', 'query', 'organizationIds'],
			['start', 'query', 'start'],
			['cursor', 'query', 'cursor'],
		],
		input: {
			type: 'object',
			properties: {
				organizationIds: {
					anyOf: [
						{ type: 'string', minLength: 1, maxLength: 2000 },
						{ type: 'integer' },
					],
				},
				start: {
					type: 'integer',
					minimum: 0,
					maximum: 9007199254740991,
					description: 'Default: `0`.',
				},
				cursor: { type: 'string', minLength: 1, maxLength: 16384 },
			},
			required: ['organizationIds'],
		},
		output: {
			type: 'object',
			properties: {
				sourceFamily: { type: 'string', enum: ['live'] },
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				jobs: {
					type: 'array',
					nullable: true,
					items: { $ref: 'linkedin.Job' },
				},
				page: { $ref: 'linkedin.Page', nullable: true },
				reportedTotal: {
					type: 'number',
					nullable: true,
					description:
						"How many results LinkedIn reports for the whole list, when it gives a count; `null` when it doesn't. People and company searches can stop counting at 1,000, so `1000` there means at least 1,000.",
				},
			},
		},
	}),
	'linkedin.getOrganizationPosts': () => ({
		vendorId: 'linkedin.live.organization.posts.v2',
		method: 'GET',
		path: '/v2/linkedin/organizations/{organizationId}/posts',
		fields: [
			['organizationId', 'path', 'organizationId'],
			['start', 'query', 'start'],
			['cursor', 'query', 'cursor'],
		],
		input: {
			type: 'object',
			properties: {
				organizationId: {
					anyOf: [{ type: 'string', pattern: '^\\d+$' }, { type: 'integer' }],
					description: 'Numeric LinkedIn organization ID.',
				},
				start: {
					type: 'integer',
					minimum: 0,
					maximum: 9007199254740991,
					description: 'Default: `0`.',
				},
				cursor: { type: 'string', minLength: 1, maxLength: 16384 },
			},
			required: ['organizationId'],
		},
		output: {
			type: 'object',
			properties: {
				sourceFamily: { type: 'string', enum: ['live'] },
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				activities: {
					type: 'array',
					nullable: true,
					items: { $ref: 'linkedin.LinkedInV2Activity', nullable: true },
				},
				page: { $ref: 'linkedin.Page', nullable: true },
				reportedTotal: {
					type: 'number',
					nullable: true,
					description:
						"How many results LinkedIn reports for the whole list, when it gives a count; `null` when it doesn't. People and company searches can stop counting at 1,000, so `1000` there means at least 1,000.",
				},
			},
		},
	}),
	'linkedin.getOrganizations': () => ({
		vendorId: 'linkedin.live.organization.batch.v2',
		method: 'GET',
		path: '/v2/linkedin/organizations/batch',
		fields: [['url', 'query', 'url', 'repeat']],
		input: {
			type: 'object',
			properties: {
				url: {
					type: 'array',
					minItems: 1,
					maxItems: 50,
					items: {
						type: 'string',
						minLength: 1,
						maxLength: 4096,
						description:
							'LinkedIn organization page URL with a `/company/`, `/school/`, or `/organization-guest/company/` path.',
					},
				},
			},
			required: ['url'],
		},
		output: {
			type: 'object',
			properties: {
				sourceFamily: { type: 'string', enum: ['live'] },
				results: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							url: { type: 'string' },
							lookupStatus: {
								type: 'string',
								enum: ['found', 'not_found', 'error'],
							},
							organization: { $ref: 'linkedin.Organization3', nullable: true },
							error: {
								type: 'object',
								nullable: true,
								properties: {
									code: { type: 'string' },
									message: { type: 'string' },
									retryAfterMs: { type: 'number', nullable: true },
								},
							},
							creditsCharged: { type: 'integer' },
						},
					},
				},
				summary: {
					type: 'object',
					properties: {
						requestedUrls: { type: 'integer' },
						found: { type: 'integer' },
						notFound: { type: 'integer' },
						errored: { type: 'integer' },
					},
				},
			},
		},
	}),
	'linkedin.getPost': () => ({
		vendorId: 'linkedin.post.get',
		method: 'GET',
		path: '/v1/linkedin/posts',
		fields: [['url', 'query', 'url']],
		input: {
			type: 'object',
			properties: {
				url: {
					type: 'string',
					minLength: 1,
					maxLength: 4096,
					description: 'Public permalink to the post or article.',
				},
			},
			required: ['url'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				post: {
					type: 'object',
					nullable: true,
					properties: {
						contentType: {
							type: 'string',
							enum: ['post', 'article'],
							description:
								'Whether this URL resolved to a feed-style post or an article.',
						},
						id: {
							type: 'string',
							nullable: true,
							description:
								'LinkedIn activity ID of the post, e.g. `7533855014553944064`: the stable ID in its permalink. Pass it as `activityId` to the v2 activity endpoints, such as its comments and reactions. Null for an article or when LinkedIn gives none.',
						},
						activityUrn: {
							type: 'string',
							nullable: true,
							description:
								'Activity URN of the post, e.g. `urn:li:activity:7533855014553944064`.',
						},
						contentUrn: {
							type: 'string',
							nullable: true,
							description:
								"URN of the post's content, `urn:li:share:…` or `urn:li:ugcPost:…`, when LinkedIn gives one. Comment URNs on the post name it.",
						},
						url: { type: 'string' },
						title: { type: 'string', nullable: true },
						headline: { type: 'string', nullable: true },
						description: { type: 'string', nullable: true },
						publishedAt: { type: 'string', nullable: true },
						imageUrl: {
							type: 'string',
							nullable: true,
							description:
								'Source-platform CDN URL for the primary image when available. It can expire or be rejected outside the original retrieval context; it is not a SocialFetch-hosted asset.',
						},
						imageUrls: {
							type: 'array',
							description:
								'Source-platform CDN gallery image URLs when the post includes multiple images. Empty when none are available. Each URL can expire or be rejected outside the original retrieval context; they are not SocialFetch-hosted assets.',
							items: { type: 'string' },
						},
						videoUrl: {
							type: 'string',
							nullable: true,
							description:
								'Source-platform CDN URL for the post video when available. It can expire or be rejected outside the original retrieval context; it is not a SocialFetch-hosted asset.',
						},
						thumbnailUrl: {
							type: 'string',
							nullable: true,
							description:
								'Source-platform CDN URL for a video cover or thumbnail when available. It can expire or be rejected outside the original retrieval context; it is not a SocialFetch-hosted asset.',
						},
					},
				},
				author: { $ref: 'linkedin.Author2', nullable: true },
				metrics: {
					type: 'object',
					nullable: true,
					properties: {
						reactions: { type: 'integer', nullable: true },
						comments: { type: 'integer', nullable: true },
					},
				},
				comments: { type: 'array', items: { $ref: 'linkedin.Comment2' } },
				relatedArticles: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							url: {
								type: 'string',
								nullable: true,
								description:
									'Permalink to the related item when LinkedIn exposes one. Null when only title/summary metadata is available.',
							},
							title: { type: 'string', nullable: true },
							publishedAtLabel: {
								type: 'string',
								nullable: true,
								description:
									'Human-readable publication label when only a label is available.',
							},
							description: { type: 'string', nullable: true },
							reactions: { type: 'integer', nullable: true },
							comments: { type: 'integer', nullable: true },
						},
					},
				},
			},
		},
	}),
	'linkedin.getPostTranscript': () => ({
		vendorId: 'linkedin.post.transcript.get',
		method: 'GET',
		path: '/v1/linkedin/posts/transcript',
		fields: [['url', 'query', 'url']],
		input: {
			type: 'object',
			properties: {
				url: {
					type: 'string',
					minLength: 1,
					maxLength: 4096,
					description:
						'Link to the LinkedIn post whose video transcript should be returned.',
				},
			},
			required: ['url'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found', 'lookup_failed'],
				},
				post: {
					type: 'object',
					nullable: true,
					properties: {
						url: {
							type: 'string',
							description:
								'Public URL of the LinkedIn post that was requested (same as the lookup input).',
						},
					},
				},
				transcript: {
					type: 'string',
					nullable: true,
					description:
						'Plain transcript text when available; null when a transcript is not available.',
				},
			},
		},
	}),
	'linkedin.getProfile': () => ({
		vendorId: 'linkedin.live.profile.get.v2',
		method: 'GET',
		path: '/v2/linkedin/profiles',
		fields: [
			['handle', 'query', 'handle'],
			['entityId', 'query', 'entityId'],
		],
		input: {
			type: 'object',
			properties: {
				handle: {
					type: 'string',
					description:
						'LinkedIn profile handle. Not an organization slug. A /in/{handle} URL is accepted.',
				},
				entityId: {
					anyOf: [
						{ type: 'string', minLength: 1, maxLength: 500 },
						{ type: 'integer' },
					],
					description:
						'LinkedIn person entity ID. Opaque; often ACo…. Not a vanity handle.',
				},
			},
			required: [],
		},
		output: {
			type: 'object',
			properties: {
				sourceFamily: { type: 'string', enum: ['live'] },
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				profile: { $ref: 'linkedin.Profile', nullable: true },
				page: { $ref: 'linkedin.Page', nullable: true },
				reportedTotal: {
					type: 'number',
					nullable: true,
					description:
						"How many results LinkedIn reports for the whole list, when it gives a count; `null` when it doesn't. People and company searches can stop counting at 1,000, so `1000` there means at least 1,000.",
				},
			},
		},
	}),
	'linkedin.getProfileComments': () => ({
		vendorId: 'linkedin.live.person.comments.v2',
		method: 'GET',
		path: '/v2/linkedin/people/{entityId}/comments',
		fields: [
			['entityId', 'path', 'entityId'],
			['cursor', 'query', 'cursor'],
			['start', 'query', 'start'],
		],
		input: {
			type: 'object',
			properties: {
				entityId: {
					anyOf: [
						{ type: 'string', minLength: 1, maxLength: 500 },
						{ type: 'integer' },
					],
					description: 'LinkedIn person entity ID. Not a vanity handle.',
				},
				cursor: { type: 'string', minLength: 1, maxLength: 16384 },
				start: { type: 'integer', minimum: 0, maximum: 9007199254740991 },
			},
			required: ['entityId'],
		},
		output: {
			type: 'object',
			properties: {
				sourceFamily: { type: 'string', enum: ['live'] },
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				comments: {
					type: 'array',
					nullable: true,
					items: {
						type: 'object',
						properties: {
							post: { $ref: 'linkedin.Post', nullable: true },
							comment: { $ref: 'linkedin.Comment', nullable: true },
						},
					},
				},
				page: { $ref: 'linkedin.Page', nullable: true },
				reportedTotal: {
					type: 'number',
					nullable: true,
					description:
						"How many results LinkedIn reports for the whole list, when it gives a count; `null` when it doesn't. People and company searches can stop counting at 1,000, so `1000` there means at least 1,000.",
				},
			},
		},
	}),
	'linkedin.getProfileContact': () => ({
		vendorId: 'linkedin.live.profile.contact.v2',
		method: 'GET',
		path: '/v2/linkedin/profiles/contact',
		fields: [
			['handle', 'query', 'handle'],
			['entityId', 'query', 'entityId'],
		],
		input: {
			type: 'object',
			properties: {
				handle: {
					type: 'string',
					description:
						'LinkedIn profile handle. Not an organization slug. A /in/{handle} URL is accepted.',
				},
				entityId: {
					anyOf: [
						{ type: 'string', minLength: 1, maxLength: 500 },
						{ type: 'integer' },
					],
					description:
						'LinkedIn person entity ID. Opaque; often ACo…. Not a vanity handle.',
				},
			},
			required: [],
		},
		output: {
			type: 'object',
			properties: {
				sourceFamily: { type: 'string', enum: ['live'] },
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				contact: {
					type: 'object',
					nullable: true,
					properties: {
						handle: { type: 'string', nullable: true },
						entityId: { type: 'string', nullable: true },
						profileUrl: { type: 'string', nullable: true },
						websites: {
							type: 'array',
							description:
								'Websites the member lists in their contact info, in profile order. Empty when they list none.',
							items: { type: 'string' },
						},
						links: {
							type: 'array',
							description:
								'Custom buttons on the profile, such as a website or newsletter link. Empty when there are none.',
							items: {
								type: 'object',
								properties: {
									label: {
										type: 'string',
										nullable: true,
										description:
											'Button label as the profile shows it, e.g. `Visit my website`, when observed.',
									},
									url: { type: 'string', nullable: true },
								},
							},
						},
					},
				},
				page: { $ref: 'linkedin.Page', nullable: true },
				reportedTotal: {
					type: 'number',
					nullable: true,
					description:
						"How many results LinkedIn reports for the whole list, when it gives a count; `null` when it doesn't. People and company searches can stop counting at 1,000, so `1000` there means at least 1,000.",
				},
			},
		},
	}),
	'linkedin.getProfileFeatured': () => ({
		vendorId: 'linkedin.live.profile.featured.v2',
		method: 'GET',
		path: '/v2/linkedin/profiles/featured',
		fields: [
			['handle', 'query', 'handle'],
			['entityId', 'query', 'entityId'],
		],
		input: {
			type: 'object',
			properties: {
				handle: {
					type: 'string',
					description:
						'LinkedIn profile handle. Not an organization slug. A /in/{handle} URL is accepted.',
				},
				entityId: {
					anyOf: [
						{ type: 'string', minLength: 1, maxLength: 500 },
						{ type: 'integer' },
					],
					description:
						'LinkedIn person entity ID. Opaque; often ACo…. Not a vanity handle.',
				},
			},
			required: [],
		},
		output: {
			type: 'object',
			properties: {
				sourceFamily: { type: 'string', enum: ['live'] },
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				featured: {
					type: 'object',
					nullable: true,
					properties: {
						handle: { type: 'string', nullable: true },
						entityId: { type: 'string', nullable: true },
						profileUrl: { type: 'string', nullable: true },
						items: {
							type: 'array',
							description:
								'Up to 5 featured items, the first ones LinkedIn shows, in the order the member pinned them. Empty when the profile has no Featured section.',
							items: {
								type: 'object',
								properties: {
									title: { type: 'string', nullable: true },
									subtitle: {
										type: 'string',
										nullable: true,
										description:
											'Item subtitle, often the source site or read time, when observed.',
									},
									description: { type: 'string', nullable: true },
									url: {
										type: 'string',
										nullable: true,
										description:
											'Where the item leads: a post, article, newsletter or outside link, when observed.',
									},
									imageUrl: { type: 'string', nullable: true },
								},
							},
						},
					},
				},
				page: { $ref: 'linkedin.Page', nullable: true },
				reportedTotal: {
					type: 'number',
					nullable: true,
					description:
						"How many results LinkedIn reports for the whole list, when it gives a count; `null` when it doesn't. People and company searches can stop counting at 1,000, so `1000` there means at least 1,000.",
				},
			},
		},
	}),
	'linkedin.getProfilePosts': () => ({
		vendorId: 'linkedin.live.person.posts.v2',
		method: 'GET',
		path: '/v2/linkedin/people/{entityId}/posts',
		fields: [
			['entityId', 'path', 'entityId'],
			['cursor', 'query', 'cursor'],
			['start', 'query', 'start'],
		],
		input: {
			type: 'object',
			properties: {
				entityId: {
					anyOf: [
						{ type: 'string', minLength: 1, maxLength: 500 },
						{ type: 'integer' },
					],
					description: 'LinkedIn person entity ID. Not a vanity handle.',
				},
				cursor: { type: 'string', minLength: 1, maxLength: 16384 },
				start: { type: 'integer', minimum: 0, maximum: 9007199254740991 },
			},
			required: ['entityId'],
		},
		output: {
			type: 'object',
			properties: {
				sourceFamily: { type: 'string', enum: ['live'] },
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				activities: {
					type: 'array',
					nullable: true,
					items: { $ref: 'linkedin.LinkedInV2Activity', nullable: true },
				},
				page: { $ref: 'linkedin.Page', nullable: true },
				reportedTotal: {
					type: 'number',
					nullable: true,
					description:
						"How many results LinkedIn reports for the whole list, when it gives a count; `null` when it doesn't. People and company searches can stop counting at 1,000, so `1000` there means at least 1,000.",
				},
			},
		},
	}),
	'linkedin.getProfileReactions': () => ({
		vendorId: 'linkedin.live.person.reactions.v2',
		method: 'GET',
		path: '/v2/linkedin/people/{entityId}/reactions',
		fields: [
			['entityId', 'path', 'entityId'],
			['cursor', 'query', 'cursor'],
		],
		input: {
			type: 'object',
			properties: {
				entityId: {
					anyOf: [
						{ type: 'string', minLength: 1, maxLength: 500 },
						{ type: 'integer' },
					],
					description: 'LinkedIn person entity ID. Not a vanity handle.',
				},
				cursor: { type: 'string', minLength: 1, maxLength: 16384 },
			},
			required: ['entityId'],
		},
		output: {
			type: 'object',
			properties: {
				sourceFamily: { type: 'string', enum: ['live'] },
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				reactions: {
					type: 'array',
					nullable: true,
					items: {
						type: 'object',
						properties: {
							reactionType: {
								type: 'string',
								nullable: true,
								description:
									"The member's reaction, e.g. `LIKE`, `PRAISE` (celebrate), `EMPATHY` (love), `INTEREST` (insightful), `APPRECIATION` (support) or `ENTERTAINMENT` (funny), when observed.",
							},
							target: {
								type: 'string',
								nullable: true,
								enum: ['post', 'comment', null],
								description:
									'What the member reacted to: the post itself, or a comment on it, when observed.',
							},
							reactedAt: { type: 'number', nullable: true },
							post: {
								$ref: 'linkedin.Post',
								nullable: true,
								description:
									'The post the member reacted to, or that holds the comment they reacted to, when observed.',
							},
						},
					},
				},
				page: { $ref: 'linkedin.Page', nullable: true },
				reportedTotal: {
					type: 'number',
					nullable: true,
					description:
						"How many results LinkedIn reports for the whole list, when it gives a count; `null` when it doesn't. People and company searches can stop counting at 1,000, so `1000` there means at least 1,000.",
				},
			},
		},
	}),
	'linkedin.getProfiles': () => ({
		vendorId: 'linkedin.live.profile.batch.v2',
		method: 'GET',
		path: '/v2/linkedin/profiles/batch',
		fields: [['url', 'query', 'url', 'repeat']],
		input: {
			type: 'object',
			properties: {
				url: {
					type: 'array',
					minItems: 1,
					maxItems: 50,
					items: {
						type: 'string',
						minLength: 1,
						maxLength: 4096,
						description:
							'LinkedIn profile URL, vanity handle, `@handle`, or `in/{handle}` path.',
					},
				},
			},
			required: ['url'],
		},
		output: {
			type: 'object',
			properties: {
				sourceFamily: { type: 'string', enum: ['live'] },
				results: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							url: { type: 'string' },
							lookupStatus: {
								type: 'string',
								enum: ['found', 'not_found', 'error'],
							},
							profile: { $ref: 'linkedin.Profile', nullable: true },
							error: {
								type: 'object',
								nullable: true,
								properties: {
									code: { type: 'string' },
									message: { type: 'string' },
									retryAfterMs: { type: 'number', nullable: true },
								},
							},
							creditsCharged: { type: 'integer' },
						},
					},
				},
				summary: {
					type: 'object',
					properties: {
						requestedUrls: { type: 'integer' },
						found: { type: 'integer' },
						notFound: { type: 'integer' },
						errored: { type: 'integer' },
					},
				},
			},
		},
	}),
	'linkedin.getRecommendations': () => ({
		vendorId: 'linkedin.live.person.recommendations.v2',
		method: 'GET',
		path: '/v2/linkedin/people/{entityId}/recommendations',
		fields: [['entityId', 'path', 'entityId']],
		input: {
			type: 'object',
			properties: {
				entityId: {
					anyOf: [
						{ type: 'string', minLength: 1, maxLength: 500 },
						{ type: 'integer' },
					],
					description: 'LinkedIn person entity ID. Not a vanity handle.',
				},
			},
			required: ['entityId'],
		},
		output: {
			type: 'object',
			properties: {
				sourceFamily: { type: 'string', enum: ['live'] },
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				recommendations: {
					type: 'object',
					nullable: true,
					properties: {
						received: {
							type: 'array',
							nullable: true,
							items: { $ref: 'linkedin.Received' },
						},
						given: {
							type: 'array',
							nullable: true,
							items: { $ref: 'linkedin.Received' },
						},
						total: { type: 'number', nullable: true },
						totalGiven: { type: 'number', nullable: true },
						totalReceived: { type: 'number', nullable: true },
					},
				},
				page: { $ref: 'linkedin.Page', nullable: true },
				reportedTotal: {
					type: 'number',
					nullable: true,
					description:
						"How many results LinkedIn reports for the whole list, when it gives a count; `null` when it doesn't. People and company searches can stop counting at 1,000, so `1000` there means at least 1,000.",
				},
			},
		},
	}),
	'linkedin.getRelatedJobs': () => ({
		vendorId: 'linkedin.live.job.relatedViews.v2',
		method: 'GET',
		path: '/v2/linkedin/jobs/{jobId}/related-views',
		fields: [['jobId', 'path', 'jobId']],
		input: {
			type: 'object',
			properties: {
				jobId: {
					anyOf: [{ type: 'string' }, { type: 'integer' }],
					description:
						'LinkedIn job ID as a numeric string, or a linkedin.com/jobs/view/ URL.',
				},
			},
			required: ['jobId'],
		},
		output: {
			type: 'object',
			properties: {
				sourceFamily: { type: 'string', enum: ['live'] },
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				jobs: {
					type: 'array',
					nullable: true,
					items: { $ref: 'linkedin.Job' },
				},
				page: { $ref: 'linkedin.Page', nullable: true },
				reportedTotal: {
					type: 'number',
					nullable: true,
					description:
						"How many results LinkedIn reports for the whole list, when it gives a count; `null` when it doesn't. People and company searches can stop counting at 1,000, so `1000` there means at least 1,000.",
				},
			},
		},
	}),
	'linkedin.getSimilarJobs': () => ({
		vendorId: 'linkedin.live.job.similar.v2',
		method: 'GET',
		path: '/v2/linkedin/jobs/{jobId}/similar',
		fields: [['jobId', 'path', 'jobId']],
		input: {
			type: 'object',
			properties: {
				jobId: {
					anyOf: [{ type: 'string' }, { type: 'integer' }],
					description:
						'LinkedIn job ID as a numeric string, or a linkedin.com/jobs/view/ URL.',
				},
			},
			required: ['jobId'],
		},
		output: {
			type: 'object',
			properties: {
				sourceFamily: { type: 'string', enum: ['live'] },
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				jobs: {
					type: 'array',
					nullable: true,
					items: { $ref: 'linkedin.Job' },
				},
				page: { $ref: 'linkedin.Page', nullable: true },
				reportedTotal: {
					type: 'number',
					nullable: true,
					description:
						"How many results LinkedIn reports for the whole list, when it gives a count; `null` when it doesn't. People and company searches can stop counting at 1,000, so `1000` there means at least 1,000.",
				},
			},
		},
	}),
	'linkedin.getSimilarOrganizations': () => ({
		vendorId: 'linkedin.live.organization.similar.v2',
		method: 'GET',
		path: '/v2/linkedin/organizations/{organizationId}/similar',
		fields: [['organizationId', 'path', 'organizationId']],
		input: {
			type: 'object',
			properties: {
				organizationId: {
					anyOf: [{ type: 'string', pattern: '^\\d+$' }, { type: 'integer' }],
					description: 'Numeric LinkedIn organization ID.',
				},
			},
			required: ['organizationId'],
		},
		output: {
			type: 'object',
			properties: {
				sourceFamily: { type: 'string', enum: ['live'] },
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				relatedOrganizations: {
					type: 'object',
					nullable: true,
					properties: {
						organizations: {
							type: 'array',
							nullable: true,
							items: { $ref: 'linkedin.Organization' },
						},
						count: { type: 'number', nullable: true },
					},
				},
				page: { $ref: 'linkedin.Page', nullable: true },
				reportedTotal: {
					type: 'number',
					nullable: true,
					description:
						"How many results LinkedIn reports for the whole list, when it gives a count; `null` when it doesn't. People and company searches can stop counting at 1,000, so `1000` there means at least 1,000.",
				},
			},
		},
	}),
	'linkedin.getSimilarPeople': () => ({
		vendorId: 'linkedin.live.person.similar.v2',
		method: 'GET',
		path: '/v2/linkedin/people/{entityId}/similar',
		fields: [['entityId', 'path', 'entityId']],
		input: {
			type: 'object',
			properties: {
				entityId: {
					anyOf: [
						{ type: 'string', minLength: 1, maxLength: 500 },
						{ type: 'integer' },
					],
					description: 'LinkedIn person entity ID. Not a vanity handle.',
				},
			},
			required: ['entityId'],
		},
		output: {
			type: 'object',
			properties: {
				sourceFamily: { type: 'string', enum: ['live'] },
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				people: {
					type: 'array',
					nullable: true,
					items: { $ref: 'linkedin.Profile' },
				},
				page: { $ref: 'linkedin.Page', nullable: true },
				reportedTotal: {
					type: 'number',
					nullable: true,
					description:
						"How many results LinkedIn reports for the whole list, when it gives a count; `null` when it doesn't. People and company searches can stop counting at 1,000, so `1000` there means at least 1,000.",
				},
			},
		},
	}),
	'linkedin.listCompanyPosts': () => ({
		vendorId: 'linkedin.company.posts.list',
		method: 'GET',
		path: '/v1/linkedin/companies/posts',
		fields: [
			['url', 'query', 'url'],
			['page', 'query', 'page'],
			['labels', 'query', 'labels'],
		],
		input: {
			type: 'object',
			properties: {
				url: {
					type: 'string',
					minLength: 1,
					maxLength: 4096,
					description:
						'LinkedIn company page URL or slug whose posts should be listed.',
				},
				page: {
					type: 'integer',
					minimum: 1,
					maximum: 7,
					description:
						'1-based results page number. Pagination is page-based; at most 7 pages can be requested for a given company.',
				},
				labels: {
					type: 'boolean',
					description:
						'Free AI labels on each row of the list: pass `true` to get them. Each row gets `labels`: `question`, `complaint`, `purchaseIntent` and `sponsored` (true or false) and `sentiment` (`positive`, `neutral` or `negative`). Labels are model estimates and are never charged. The answer waits up to 2.5 seconds for labels; a row not labelled by then has `labels: null`. Default: `false`.',
				},
			},
			required: ['url'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				posts: {
					type: 'array',
					description:
						"Up to ten posts of the company's public feed as LinkedIn shows it logged out, newest first, the company's reposts included: page 1 is the first ten, each later page the next ten. That feed can lag days behind the company's newest posts;",
					items: {
						type: 'object',
						properties: {
							id: { type: 'string' },
							url: { type: 'string' },
							text: { type: 'string', nullable: true },
							publishedAt: {
								type: 'string',
								nullable: true,
								description:
									'ISO-8601 timestamp for when the post was published (for a repost, when it was reposted), when available.',
							},
							labels: {
								$ref: 'linkedin.Label',
								nullable: true,
								description:
									"Free AI labels for this row, estimated by a model. `null` when the row couldn't be labelled in time (it's usually labelled by your next call); absent when labels are off.",
							},
						},
					},
				},
				page: {
					type: 'object',
					properties: {
						currentPage: { type: 'integer' },
						nextPage: {
							type: 'integer',
							nullable: true,
							description:
								'Next page number to request when `hasMore` is true; otherwise null.',
						},
						hasMore: { type: 'boolean' },
						maxPage: { type: 'number', enum: [7] },
					},
				},
			},
		},
	}),
	'linkedin.resolveOrganization': () => ({
		vendorId: 'linkedin.live.organization.resolve.v2',
		method: 'GET',
		path: '/v2/linkedin/organizations/resolve',
		fields: [['slug', 'query', 'slug']],
		input: {
			type: 'object',
			properties: {
				slug: {
					type: 'string',
					description: 'LinkedIn organization slug. Not a person handle.',
				},
			},
			required: ['slug'],
		},
		output: {
			type: 'object',
			properties: {
				sourceFamily: { type: 'string', enum: ['live'] },
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				identity: {
					type: 'object',
					nullable: true,
					properties: {
						liveOrganizationId: { type: 'string', nullable: true },
						universalName: { type: 'string', nullable: true },
					},
				},
				page: { $ref: 'linkedin.Page', nullable: true },
				reportedTotal: {
					type: 'number',
					nullable: true,
					description:
						"How many results LinkedIn reports for the whole list, when it gives a count; `null` when it doesn't. People and company searches can stop counting at 1,000, so `1000` there means at least 1,000.",
				},
			},
		},
	}),
	'linkedin.resolvePerson': () => ({
		vendorId: 'linkedin.live.person.resolve.v2',
		method: 'GET',
		path: '/v2/linkedin/people/resolve',
		fields: [['handle', 'query', 'handle']],
		input: {
			type: 'object',
			properties: {
				handle: {
					type: 'string',
					description:
						'LinkedIn profile handle. Not an organization slug. A /in/{handle} URL is accepted.',
				},
			},
			required: ['handle'],
		},
		output: {
			type: 'object',
			properties: {
				sourceFamily: { type: 'string', enum: ['live'] },
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				identity: {
					type: 'object',
					nullable: true,
					properties: {
						entityId: { type: 'string', nullable: true },
						handle: { type: 'string', nullable: true },
					},
				},
				page: { $ref: 'linkedin.Page', nullable: true },
				reportedTotal: {
					type: 'number',
					nullable: true,
					description:
						"How many results LinkedIn reports for the whole list, when it gives a count; `null` when it doesn't. People and company searches can stop counting at 1,000, so `1000` there means at least 1,000.",
				},
			},
		},
	}),
	'linkedin.searchAdLibraryAds': () => ({
		vendorId: 'linkedin.adLibrary.ads.search.list',
		method: 'GET',
		path: '/v1/linkedin/ad-library/ads/search',
		fields: [
			['company', 'query', 'company'],
			['keyword', 'query', 'keyword'],
			['companyId', 'query', 'companyId'],
			['countries', 'query', 'countries'],
			['startDate', 'query', 'startDate'],
			['endDate', 'query', 'endDate'],
			['cursor', 'query', 'cursor'],
		],
		input: {
			type: 'object',
			properties: {
				company: {
					type: 'string',
					minLength: 1,
					maxLength: 4096,
					description: 'Company name to search for in the LinkedIn Ad Library.',
				},
				keyword: {
					type: 'string',
					minLength: 1,
					maxLength: 4096,
					description:
						'Keyword or phrase to search for in LinkedIn Ad Library ads.',
				},
				companyId: {
					anyOf: [
						{ type: 'string', minLength: 1, maxLength: 4096 },
						{ type: 'integer' },
					],
					description: 'LinkedIn company id to search for in the Ad Library.',
				},
				countries: {
					type: 'string',
					minLength: 1,
					maxLength: 4096,
					description:
						'Optional comma-separated list of country codes (for example US,CA,MX).',
				},
				startDate: {
					type: 'string',
					pattern: '^\\d{4}-\\d{2}-\\d{2}$',
					description:
						'Optional start date filter in YYYY-MM-DD format. Pass it with endDate.',
				},
				endDate: {
					type: 'string',
					pattern: '^\\d{4}-\\d{2}-\\d{2}$',
					description:
						'Optional end date filter in YYYY-MM-DD format. Pass it with startDate.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					description: 'Opaque pagination cursor from a previous response.',
				},
			},
			required: [],
		},
		output: {
			type: 'object',
			properties: {
				ads: {
					type: 'array',
					description:
						'Ads returned for the requested search. This array may be empty when no ads match the filters.',
					items: { $ref: 'linkedin.Ad' },
				},
				page: {
					type: 'object',
					properties: {
						nextCursor: {
							type: 'string',
							nullable: true,
							description:
								'Cursor to pass as `cursor` in the next request when `hasMore` is true; otherwise null.',
						},
						hasMore: { type: 'boolean' },
						totalResults: { type: 'integer', nullable: true },
					},
				},
			},
		},
	}),
	'linkedin.searchJobs': () => ({
		vendorId: 'linkedin.live.jobs.search.v2',
		method: 'GET',
		path: '/v2/linkedin/jobs/search',
		fields: [
			['count', 'query', 'count'],
			['start', 'query', 'start'],
			['cursor', 'query', 'cursor'],
			['keyword', 'query', 'keyword'],
			['sortBy', 'query', 'sortBy'],
			['datePosted', 'query', 'datePosted'],
			['experience', 'query', 'experience'],
			['jobTypes', 'query', 'jobTypes'],
			['workplaceTypes', 'query', 'workplaceTypes'],
			['salary', 'query', 'salary'],
			['companies', 'query', 'companies'],
			['industries', 'query', 'industries'],
			['locations', 'query', 'locations'],
			['functions', 'query', 'functions'],
			['titles', 'query', 'titles'],
			['benefits', 'query', 'benefits'],
			['commitments', 'query', 'commitments'],
			['easyApply', 'query', 'easyApply'],
			['verifiedJob', 'query', 'verifiedJob'],
			['under10Applicants', 'query', 'under10Applicants'],
			['fairChance', 'query', 'fairChance'],
		],
		input: {
			type: 'object',
			properties: {
				count: {
					type: 'integer',
					minimum: 1,
					maximum: 50,
					description: 'Results per page, 1 to 50 (default 25).',
				},
				start: {
					type: 'integer',
					minimum: 0,
					maximum: 999,
					description:
						"Position of the first result, from 0. LinkedIn can reorder a search between pages, so pages asked for by `start` can repeat jobs: follow each response's `nextCursor`, when it has one, to have those left out. Default: `0`.",
				},
				cursor: { type: 'string', minLength: 1, maxLength: 16384 },
				keyword: {
					type: 'string',
					minLength: 1,
					maxLength: 2000,
					description:
						'Words matched against jobs, e.g. `backend engineer`: the role, a skill or a technology.',
				},
				sortBy: {
					type: 'string',
					enum: ['relevance', 'date_posted'],
					description:
						'`relevance` (the default) or `date_posted`, newest first.',
				},
				datePosted: {
					type: 'string',
					enum: ['24h', '1week', '1month'],
					description:
						'Only jobs posted in the last `24h`, `1week` or `1month`.',
				},
				experience: {
					type: 'string',
					minLength: 1,
					maxLength: 2000,
					description:
						'Comma-separated, any of: `internship`, `entry_level`, `associate`, `mid_senior`, `director`, `executive`.',
				},
				jobTypes: {
					type: 'string',
					minLength: 1,
					maxLength: 2000,
					description:
						'Comma-separated, any of: `full_time`, `part_time`, `contract`, `temporary`, `internship`, `volunteer`, `other`.',
				},
				workplaceTypes: {
					type: 'string',
					minLength: 1,
					maxLength: 2000,
					description: 'Comma-separated, any of: `onsite`, `remote`, `hybrid`.',
				},
				salary: {
					type: 'string',
					enum: [
						'20k',
						'30k',
						'40k',
						'50k',
						'60k',
						'70k',
						'80k',
						'90k',
						'100k',
					],
					description:
						'Minimum yearly pay in US dollars: `100k` means $100,000 or more.',
				},
				companies: {
					type: 'string',
					minLength: 1,
					maxLength: 2000,
					description:
						'Comma-separated numeric LinkedIn organization IDs of the hiring companies, e.g. `1035` (Microsoft). Company names are not accepted: get an ID from `/v2/linkedin/organizations/resolve`.',
				},
				industries: {
					type: 'string',
					minLength: 1,
					maxLength: 2000,
					description:
						'Comma-separated numeric LinkedIn industry IDs, e.g. `4` (Software Development). Industry names are not accepted.',
				},
				locations: {
					type: 'string',
					minLength: 1,
					maxLength: 2000,
					description:
						'One numeric LinkedIn geo ID for where the job is, e.g. `103644278` (United States) or `102257491` (London). Place names are not accepted; send one request per location. [Find a geo ID](https://www.socialfetch.dev/docs/api/v2/linkedin/geo-ids). Cannot be combined with `functions`, `titles`, `benefits`, `commitments`, `verifiedJob=true`, `fairChance=true`, the `volunteer` and `other` job types, or salaries other than `40k`, `60k`, `80k`, `100k`.',
				},
				functions: {
					type: 'string',
					minLength: 1,
					maxLength: 2000,
					description:
						'Comma-separated LinkedIn job-function codes, e.g. `eng` (Engineering).',
				},
				titles: {
					type: 'string',
					minLength: 1,
					maxLength: 2000,
					description:
						'Comma-separated numeric LinkedIn job-title IDs, e.g. `9`. Title words are not accepted: put them in `keyword`.',
				},
				benefits: {
					type: 'string',
					minLength: 1,
					maxLength: 2000,
					description:
						'Comma-separated, any of: `medical_ins`, `dental_ins`, `vision_ins`, `401k`, `pension`, `paid_maternity`, `paid_paternity`, `commuter`, `student_loan`, `tuition`, `disability_ins`.',
				},
				commitments: {
					type: 'string',
					minLength: 1,
					maxLength: 2000,
					description:
						'Comma-separated, any of: `dei`, `environmental`, `work_life`, `social_impact`, `career_growth`.',
				},
				easyApply: {
					type: 'boolean',
					description:
						'`true` for jobs people can apply for on LinkedIn (Easy Apply) only. Accepts `true` or `false` (also `1` or `0`).',
				},
				verifiedJob: {
					type: 'boolean',
					description:
						'`true` for jobs whose posting LinkedIn has verified only. Accepts `true` or `false` (also `1` or `0`).',
				},
				under10Applicants: {
					type: 'boolean',
					description:
						'`true` for jobs with fewer than 10 applicants so far only. Accepts `true` or `false` (also `1` or `0`).',
				},
				fairChance: {
					type: 'boolean',
					description:
						'`true` for jobs from fair-chance employers only: those open to hiring people with a criminal record. Accepts `true` or `false` (also `1` or `0`).',
				},
			},
			required: [],
		},
		output: {
			type: 'object',
			properties: {
				sourceFamily: { type: 'string', enum: ['live'] },
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				jobs: {
					type: 'array',
					nullable: true,
					description:
						"Jobs for this page. When you follow `page.nextCursor`, jobs earlier pages returned are left out (about the last 250 are remembered), so a page can hold fewer jobs, or none with `page.hasMore` still true: that page isn't charged, so keep…",
					items: { $ref: 'linkedin.Job' },
				},
				page: { $ref: 'linkedin.Page', nullable: true },
				reportedTotal: {
					type: 'number',
					nullable: true,
					description:
						"How many results LinkedIn reports for the whole list, when it gives a count; `null` when it doesn't. People and company searches can stop counting at 1,000, so `1000` there means at least 1,000.",
				},
			},
		},
	}),
	'linkedin.searchLocations': () => ({
		vendorId: 'linkedin.live.locations.search.v2',
		method: 'GET',
		path: '/v2/linkedin/locations/search',
		fields: [['keyword', 'query', 'keyword']],
		input: {
			type: 'object',
			properties: {
				keyword: {
					type: 'string',
					minLength: 1,
					maxLength: 100,
					description:
						'A place name, e.g. `London`, `New York` or `Bavaria`. Write it out: `UK` may match Ukraine.',
				},
			},
			required: ['keyword'],
		},
		output: {
			type: 'object',
			properties: {
				sourceFamily: { type: 'string', enum: ['live'] },
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				locations: {
					type: 'array',
					nullable: true,
					items: {
						type: 'object',
						properties: {
							geoId: {
								type: 'string',
								description:
									'Numeric LinkedIn geo ID; pass it to `geoEntityId` on people and organization search or `locations` on job search.',
							},
							name: {
								type: 'string',
								nullable: true,
								description:
									'Place as LinkedIn names it, e.g. `Greater London, England, United Kingdom`.',
							},
						},
					},
				},
				page: { $ref: 'linkedin.Page', nullable: true },
				reportedTotal: {
					type: 'number',
					nullable: true,
					description:
						"How many results LinkedIn reports for the whole list, when it gives a count; `null` when it doesn't. People and company searches can stop counting at 1,000, so `1000` there means at least 1,000.",
				},
			},
		},
	}),
	'linkedin.searchOrganizations': () => ({
		vendorId: 'linkedin.live.organizations.search.v2',
		method: 'GET',
		path: '/v2/linkedin/organizations/search',
		fields: [
			['count', 'query', 'count'],
			['start', 'query', 'start'],
			['cursor', 'query', 'cursor'],
			['keyword', 'query', 'keyword'],
			['headcountRange', 'query', 'headcountRange'],
			['industry', 'query', 'industry'],
			['geoEntityId', 'query', 'geoEntityId'],
			['hasJobs', 'query', 'hasJobs'],
		],
		input: {
			type: 'object',
			properties: {
				count: {
					type: 'integer',
					minimum: 1,
					maximum: 50,
					description: 'Results per page, 1 to 50 (default 25).',
				},
				start: {
					type: 'integer',
					minimum: 0,
					maximum: 999,
					description:
						"Position of the first result, from 0 to 999. To read on, pass the previous response's `page.nextCursor` as `cursor` instead. Default: `0`.",
				},
				cursor: { type: 'string', minLength: 1, maxLength: 16384 },
				keyword: {
					type: 'string',
					minLength: 1,
					maxLength: 2000,
					description:
						"Words from the company's name or LinkedIn profile, e.g. `software` or `Stripe`. Not a sentence: put location, size and industry in `geoEntityId`, `headcountRange` and `industry`.",
				},
				headcountRange: {
					type: 'string',
					minLength: 1,
					maxLength: 2000,
					description:
						'Company size by employee count. Comma-separated, any of: `1-10`, `11-50`, `51-200`, `201-500`, `501-1000`, `1001-5000`, `5001-10000`, `10001+`.',
				},
				industry: {
					type: 'string',
					minLength: 1,
					maxLength: 2000,
					description:
						'Comma-separated numeric LinkedIn industry IDs, e.g. `4` (Software Development). Industry names are not accepted.',
				},
				geoEntityId: {
					anyOf: [
						{ type: 'string', minLength: 1, maxLength: 2000 },
						{ type: 'integer' },
					],
					description:
						'Comma-separated numeric LinkedIn geo IDs, e.g. `105490917` (New Zealand). LinkedIn matches companies with any location there, so `location` (the headquarters) can be elsewhere. Place names are not accepted. [Find a geo ID](https://www.socialfetch.dev/docs/api/v2/linkedin/geo-ids).',
				},
				hasJobs: {
					type: 'boolean',
					description:
						'`true` for companies with open jobs only; `false` for companies with none. Accepts `true` or `false` (also `1` or `0`).',
				},
			},
			required: ['keyword'],
		},
		output: {
			type: 'object',
			properties: {
				sourceFamily: { type: 'string', enum: ['live'] },
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				organizations: {
					type: 'array',
					nullable: true,
					items: { $ref: 'linkedin.Organization3' },
				},
				page: { $ref: 'linkedin.Page', nullable: true },
				reportedTotal: {
					type: 'number',
					nullable: true,
					description:
						"How many results LinkedIn reports for the whole list, when it gives a count; `null` when it doesn't. People and company searches can stop counting at 1,000, so `1000` there means at least 1,000.",
				},
			},
		},
	}),
	'linkedin.searchPeople': () => ({
		vendorId: 'linkedin.live.people.search.v2',
		method: 'GET',
		path: '/v2/linkedin/people/search',
		fields: [
			['count', 'query', 'count'],
			['start', 'query', 'start'],
			['cursor', 'query', 'cursor'],
			['keyword', 'query', 'keyword'],
			['firstName', 'query', 'firstName'],
			['lastName', 'query', 'lastName'],
			['title', 'query', 'title'],
			['currentCompany', 'query', 'currentCompany'],
			['pastCompany', 'query', 'pastCompany'],
			['school', 'query', 'school'],
			['industry', 'query', 'industry'],
			['geoEntityId', 'query', 'geoEntityId'],
			['profileLanguage', 'query', 'profileLanguage'],
			['serviceCategory', 'query', 'serviceCategory'],
		],
		input: {
			type: 'object',
			properties: {
				count: {
					type: 'integer',
					minimum: 1,
					maximum: 50,
					description: 'Results per page, 1 to 50 (default 20).',
				},
				start: {
					type: 'integer',
					minimum: 0,
					maximum: 999,
					description:
						"Position of the first result, from 0. While LinkedIn search is disrupted, a later page by `start` can be unavailable: run the search from its first page and follow each response's `nextCursor`. Default: `0`.",
				},
				cursor: { type: 'string', minLength: 1, maxLength: 16384 },
				keyword: {
					type: 'string',
					minLength: 1,
					maxLength: 2000,
					description:
						"Words matched anywhere in people's profiles, e.g. `software engineer`. Optional when another filter is set.",
				},
				firstName: {
					type: 'string',
					minLength: 1,
					maxLength: 2000,
					description:
						'First name, e.g. `Ryan`. Comma-separate several to match any of them.',
				},
				lastName: {
					type: 'string',
					minLength: 1,
					maxLength: 2000,
					description:
						'Last name, e.g. `Roslansky`. Comma-separate several to match any of them.',
				},
				title: {
					type: 'string',
					minLength: 1,
					maxLength: 2000,
					description:
						'Job title, e.g. `CFO` or `Head of Sales`. Multi-word titles are supported. One title per request: comma-separated titles are rejected.',
				},
				currentCompany: {
					type: 'string',
					minLength: 1,
					maxLength: 2000,
					description:
						"Comma-separated numeric LinkedIn organization IDs of people's current employer, e.g. `1035` (Microsoft). Company names are not accepted: get an ID from `/v2/linkedin/organizations/resolve`.",
				},
				pastCompany: {
					type: 'string',
					minLength: 1,
					maxLength: 2000,
					description:
						"Comma-separated numeric LinkedIn organization IDs of people's past employers, e.g. `1035` (Microsoft). Company names are not accepted: get an ID from `/v2/linkedin/organizations/resolve`.",
				},
				school: {
					type: 'string',
					minLength: 1,
					maxLength: 2000,
					description:
						'Comma-separated numeric LinkedIn school IDs, e.g. `1646`. School names are not accepted.',
				},
				industry: {
					type: 'string',
					minLength: 1,
					maxLength: 2000,
					description:
						'Comma-separated numeric LinkedIn industry IDs, e.g. `4`. Industry names are not accepted.',
				},
				geoEntityId: {
					anyOf: [
						{ type: 'string', minLength: 1, maxLength: 2000 },
						{ type: 'integer' },
					],
					description:
						'Comma-separated numeric LinkedIn geo IDs for where people are based, e.g. `103644278` (United States). Place names are not accepted. [Find a geo ID](https://www.socialfetch.dev/docs/api/v2/linkedin/geo-ids).',
				},
				profileLanguage: {
					type: 'string',
					minLength: 1,
					maxLength: 2000,
					description:
						'Comma-separated two-letter codes of the language a profile is written in, e.g. `en` or `fr,de`.',
				},
				serviceCategory: {
					type: 'string',
					minLength: 1,
					maxLength: 2000,
					description:
						'Comma-separated numeric LinkedIn service-category IDs, e.g. `602`, to find freelancers and other service providers by the services they list on their profile.',
				},
			},
			required: [],
		},
		output: {
			type: 'object',
			properties: {
				sourceFamily: { type: 'string', enum: ['live'] },
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				people: {
					type: 'array',
					nullable: true,
					items: { $ref: 'linkedin.Profile' },
				},
				page: { $ref: 'linkedin.Page', nullable: true },
				reportedTotal: {
					type: 'number',
					nullable: true,
					description:
						"How many results LinkedIn reports for the whole list, when it gives a count; `null` when it doesn't. People and company searches can stop counting at 1,000, so `1000` there means at least 1,000.",
				},
			},
		},
	}),
	'linkedin.searchPosts': () => ({
		vendorId: 'linkedin.posts.search.list',
		method: 'GET',
		path: '/v1/linkedin/posts/search',
		fields: [
			['query', 'query', 'query'],
			['datePosted', 'query', 'datePosted'],
			['cursor', 'query', 'cursor'],
			['labels', 'query', 'labels'],
		],
		input: {
			type: 'object',
			properties: {
				query: {
					type: 'string',
					minLength: 1,
					maxLength: 512,
					description:
						'Keyword or phrase to search for in public LinkedIn posts.',
				},
				datePosted: {
					type: 'string',
					enum: [
						'last-hour',
						'last-day',
						'last-week',
						'last-month',
						'last-year',
					],
					description:
						'Optional filter for how recently matching posts were published.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					description:
						'Opaque pagination cursor returned by a previous response. A cursor may be used for a few requests in all, retries included; past that, the request answers 400 `bad_request` (not charged): start the search again without `cursor`.',
				},
				labels: {
					type: 'boolean',
					description:
						'Free AI labels on each row of the list: pass `true` to get them. Each row gets `labels`: `question`, `complaint`, `purchaseIntent` and `sponsored` (true or false) and `sentiment` (`positive`, `neutral` or `negative`). Labels are model estimates and are never charged. The answer waits up to 2.5 seconds for labels; a row not labelled by then has `labels: null`. Default: `false`.',
				},
			},
			required: ['query'],
		},
		output: {
			type: 'object',
			properties: {
				query: { type: 'string' },
				posts: {
					type: 'array',
					description:
						"Matching LinkedIn posts for the current page. Posts without the query's words are left out, so a page can hold fewer posts, or none with `page.hasMore` still true: a page we left empty this way isn't charged, so keep paging.",
					items: {
						type: 'object',
						properties: {
							id: {
								type: 'string',
								nullable: true,
								description:
									'LinkedIn activity id for the post (the number in urn:li:activity:<id>) when available. Matches the id returned by the company and profile post lists.',
							},
							url: { type: 'string' },
							title: {
								type: 'string',
								nullable: true,
								description:
									'Page title for the post when available, usually a short headline followed by the author name. Article and video posts often carry their own title here.',
							},
							text: { type: 'string', nullable: true },
							publishedAt: {
								type: 'string',
								nullable: true,
								description:
									'ISO-8601 timestamp for when the post was published, when available.',
							},
							mediaUrl: { type: 'string', nullable: true },
							imageUrl: { type: 'string', nullable: true },
							imageUrls: { type: 'array', items: { type: 'string' } },
							thumbnailUrl: {
								type: 'string',
								nullable: true,
								description:
									'Source-platform CDN URL for a video cover or thumbnail when available. It can expire or be rejected outside the original retrieval context; it is not a SocialFetch-hosted asset.',
							},
							author: { $ref: 'linkedin.Author2', nullable: true },
							metrics: {
								type: 'object',
								properties: {
									reactions: { type: 'integer', nullable: true },
									comments: { type: 'integer', nullable: true },
								},
							},
							comments: {
								type: 'array',
								description:
									'Top-level comments shown with the post, in the same shape as linkedin.post.get. Usually a few top comments, not the full thread. Empty when none are available.',
								items: { $ref: 'linkedin.Comment2' },
							},
							labels: {
								$ref: 'linkedin.Label',
								nullable: true,
								description:
									"Free AI labels for this row, estimated by a model. `null` when the row couldn't be labelled in time (it's usually labelled by your next call); absent when labels are off.",
							},
						},
					},
				},
				page: {
					type: 'object',
					properties: {
						nextCursor: {
							type: 'string',
							nullable: true,
							description:
								'Cursor to pass in the next request when more posts are available.',
						},
						hasMore: { type: 'boolean' },
					},
				},
			},
		},
	}),
	'linkedin.searchSchools': () => ({
		vendorId: 'linkedin.live.schools.search.v2',
		method: 'GET',
		path: '/v2/linkedin/schools/search',
		fields: [
			['keyword', 'query', 'keyword'],
			['cursor', 'query', 'cursor'],
		],
		input: {
			type: 'object',
			properties: {
				keyword: {
					type: 'string',
					minLength: 1,
					maxLength: 100,
					description:
						"Words from the school's name, e.g. `stanford` or `london business school`. Up to 100 characters.",
				},
				cursor: { type: 'string', minLength: 1, maxLength: 16384 },
			},
			required: ['keyword'],
		},
		output: {
			type: 'object',
			properties: {
				sourceFamily: { type: 'string', enum: ['live'] },
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				schools: {
					type: 'array',
					nullable: true,
					items: {
						type: 'object',
						properties: {
							organizationId: {
								type: 'string',
								nullable: true,
								description:
									'Numeric LinkedIn organization ID of the school; pass it to the organization lookup.',
							},
							name: { type: 'string', nullable: true },
							subtitle: {
								type: 'string',
								nullable: true,
								description:
									'Subtitle as LinkedIn shows it, e.g. `School • United States`, when observed.',
							},
							url: { type: 'string', nullable: true },
							logoUrl: { type: 'string', nullable: true },
						},
					},
				},
				page: { $ref: 'linkedin.Page', nullable: true },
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
export const linkedinDefinitions: Record<string, () => unknown> = {
	'linkedin.Ad': () => ({
		type: 'object',
		properties: {
			id: { type: 'string' },
			url: { type: 'string', nullable: true },
			description: { type: 'string', nullable: true },
			headline: { type: 'string', nullable: true },
			adType: { type: 'string', nullable: true },
			creativeType: {
				type: 'string',
				nullable: true,
				description:
					'Raw LinkedIn creative type code when available, for example SPONSORED_STATUS_UPDATE, SPONSORED_VIDEO, SPONSORED_INMAILS or JOBS_V2. Finer-grained than adType and not a closed set.',
			},
			poster: { type: 'string', nullable: true },
			posterTitle: { type: 'string', nullable: true },
			promotedBy: { type: 'string', nullable: true },
			advertiser: {
				type: 'object',
				properties: {
					name: { type: 'string', nullable: true },
					pageUrl: { type: 'string', nullable: true },
					logoUrl: {
						type: 'string',
						nullable: true,
						description:
							'Source-platform CDN URL for the advertiser logo when available. It can expire or be rejected outside the original retrieval context; it is not a SocialFetch-hosted asset.',
					},
				},
			},
			targeting: {
				type: 'object',
				properties: {
					language: { type: 'string', nullable: true },
					location: { type: 'string', nullable: true },
					company: {
						type: 'string',
						nullable: true,
						description:
							'Company targeting summary. Not currently returned: the Ad Library page lists only language and location targeting, so this is always `null`.',
					},
					audience: {
						type: 'string',
						nullable: true,
						description:
							'Audience targeting summary. Not currently returned: the Ad Library page lists only language and location targeting, so this is always `null`.',
					},
				},
			},
			creative: {
				type: 'object',
				properties: {
					imageUrl: { type: 'string', nullable: true },
					videoUrl: { type: 'string', nullable: true },
					carouselImageUrls: { type: 'array', items: { type: 'string' } },
					cta: { type: 'string', nullable: true },
					destinationUrl: { type: 'string', nullable: true },
				},
			},
			duration: {
				type: 'object',
				properties: {
					label: { type: 'string', nullable: true },
					startedAt: { type: 'string', nullable: true },
					endedAt: { type: 'string', nullable: true },
				},
			},
			impressions: {
				type: 'object',
				properties: {
					total: { type: 'string', nullable: true },
					byCountry: {
						type: 'array',
						items: {
							type: 'object',
							description:
								'Country-level impressions share for a LinkedIn Ad Library ad.',
							properties: {
								country: { type: 'string' },
								share: { type: 'string' },
							},
						},
					},
				},
			},
		},
	}),
	'linkedin.Author': () => ({
		type: 'object',
		properties: {
			name: { type: 'string', nullable: true },
			headline: { type: 'string', nullable: true },
			entityId: { type: 'string', nullable: true },
			id: { type: 'string', nullable: true },
			url: { type: 'string', nullable: true },
			profilePictureUrl: { type: 'string', nullable: true },
			type: { type: 'string', nullable: true },
		},
	}),
	'linkedin.Author2': () => ({
		type: 'object',
		properties: {
			name: { type: 'string' },
			profileUrl: { type: 'string', nullable: true },
			avatarUrl: { type: 'string', nullable: true },
			followers: { type: 'integer', nullable: true },
		},
	}),
	'linkedin.Comment': () => ({
		type: 'object',
		properties: {
			commentId: {
				type: 'string',
				nullable: true,
				description:
					"The comment's numeric LinkedIn ID (a reply's own ID, not its parent's), from its permalink, e.g. `7506417623086317568`. Null when the source gives no permalink.",
			},
			commentUrn: {
				type: 'string',
				nullable: true,
				description:
					"The comment's URN, e.g. `urn:li:comment:(activity:7506405584091541505,7506417623086317568)`. The comment replies endpoint takes it as `url`. Null when the source gives no permalink.",
			},
			author: { $ref: 'linkedin.Author', nullable: true },
			comment: { type: 'string', nullable: true },
			createdAt: { type: 'number', nullable: true },
			permalink: { type: 'string', nullable: true },
			edited: { type: 'boolean', nullable: true },
			engagements: { $ref: 'linkedin.Engagement', nullable: true },
			replies: {
				type: 'array',
				nullable: true,
				description:
					'Replies to the comment when observed; may hold fewer than the comment count.',
				items: { $ref: 'linkedin.Replie' },
			},
		},
	}),
	'linkedin.Comment2': () => ({
		type: 'object',
		properties: {
			authorName: { type: 'string', nullable: true },
			text: { type: 'string', nullable: true },
			profileUrl: { type: 'string', nullable: true },
			id: { type: 'string', nullable: true },
			urn: { type: 'string', nullable: true },
			publishedAt: {
				type: 'string',
				nullable: true,
				description:
					'When the comment was published as an ISO 8601 timestamp, or null when the source gives no date or it cannot be parsed.',
			},
			reactions: { type: 'integer', nullable: true },
		},
	}),
	'linkedin.Contributor': () => ({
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
	'linkedin.Data': () => ({
		type: 'object',
		properties: {
			sourceFamily: { type: 'string', enum: ['live'] },
			lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
			relatedOrganizations: {
				type: 'object',
				nullable: true,
				properties: {
					organizations: {
						type: 'array',
						nullable: true,
						items: { $ref: 'linkedin.Organization' },
					},
					count: { type: 'number', nullable: true },
				},
			},
			page: { $ref: 'linkedin.Page', nullable: true },
			reportedTotal: {
				type: 'number',
				nullable: true,
				description:
					"How many results LinkedIn reports for the whole list, when it gives a count; `null` when it doesn't. People and company searches can stop counting at 1,000, so `1000` there means at least 1,000.",
			},
		},
	}),
	'linkedin.Data2': () => ({
		type: 'object',
		properties: {
			sourceFamily: { type: 'string', enum: ['live'] },
			lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
			activities: {
				type: 'array',
				nullable: true,
				items: { $ref: 'linkedin.LinkedInV2Activity', nullable: true },
			},
			page: { $ref: 'linkedin.Page', nullable: true },
			reportedTotal: {
				type: 'number',
				nullable: true,
				description:
					"How many results LinkedIn reports for the whole list, when it gives a count; `null` when it doesn't. People and company searches can stop counting at 1,000, so `1000` there means at least 1,000.",
			},
		},
	}),
	'linkedin.Data3': () => ({
		type: 'object',
		properties: {
			sourceFamily: { type: 'string', enum: ['live'] },
			lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
			jobs: { type: 'array', nullable: true, items: { $ref: 'linkedin.Job' } },
			page: { $ref: 'linkedin.Page', nullable: true },
			reportedTotal: {
				type: 'number',
				nullable: true,
				description:
					"How many results LinkedIn reports for the whole list, when it gives a count; `null` when it doesn't. People and company searches can stop counting at 1,000, so `1000` there means at least 1,000.",
			},
		},
	}),
	'linkedin.Data4': () => ({
		type: 'object',
		properties: {
			sourceFamily: { type: 'string', enum: ['live'] },
			lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
			people: {
				type: 'array',
				nullable: true,
				items: { $ref: 'linkedin.Profile' },
			},
			page: { $ref: 'linkedin.Page', nullable: true },
			reportedTotal: {
				type: 'number',
				nullable: true,
				description:
					"How many results LinkedIn reports for the whole list, when it gives a count; `null` when it doesn't. People and company searches can stop counting at 1,000, so `1000` there means at least 1,000.",
			},
		},
	}),
	'linkedin.DurationParsed': () => ({
		type: 'object',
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
	}),
	'linkedin.Engagement': () => ({
		type: 'object',
		properties: {
			totalReactions: { type: 'number', nullable: true },
			commentsCount: { type: 'number', nullable: true },
			repostsCount: { type: 'number', nullable: true },
			reactions: {
				type: 'array',
				nullable: true,
				items: {
					type: 'object',
					properties: {
						reactionType: { type: 'string', nullable: true },
						reactionCount: { type: 'number', nullable: true },
					},
				},
			},
		},
	}),
	'linkedin.Headquarter': () => ({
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
	'linkedin.Job': () => ({
		type: 'object',
		properties: {
			liveJobId: { type: 'string', nullable: true },
			entityId: { type: 'string', nullable: true },
			jobUrl: {
				type: 'string',
				nullable: true,
				description:
					'Job URL; falls back to `https://www.linkedin.com/jobs/view/{liveJobId}/`.',
			},
			title: { type: 'string', nullable: true },
			description: { type: 'string', nullable: true },
			state: { type: 'string', nullable: true },
			applyUrl: { type: 'string', nullable: true },
			contractorJob: { type: 'boolean', nullable: true },
			repostedJob: { type: 'boolean', nullable: true },
			employmentStatus: { type: 'string', nullable: true },
			createdAt: { type: 'number', nullable: true },
			listedAt: { type: 'number', nullable: true },
			originalListedAt: { type: 'number', nullable: true },
			expireAt: { type: 'number', nullable: true },
			closedAt: {
				type: 'number',
				nullable: true,
				description:
					"Close timestamp: when the listing closed to new applicants, in epoch milliseconds like the other timestamps here. `null` while the listing is open, and also when the close time isn't known, so check `state` too.",
			},
			postedDate: { type: 'string', nullable: true },
			exactDate: { type: 'string', nullable: true },
			isNew: { type: 'boolean', nullable: true },
			isEasyApply: { type: 'boolean', nullable: true },
			isPromoted: { type: 'boolean', nullable: true },
			verified: { type: 'boolean', nullable: true },
			insightText: { type: 'string', nullable: true },
			locationText: {
				type: 'string',
				nullable: true,
				description:
					'Location label; falls back to `location.defaultLocalizedName`.',
			},
			location: {
				type: 'object',
				nullable: true,
				properties: {
					id: { type: 'string', nullable: true },
					abbreviatedLocalizedName: { type: 'string', nullable: true },
					defaultLocalizedName: { type: 'string', nullable: true },
					countryIsoCode: { type: 'string', nullable: true },
				},
			},
			organization: {
				type: 'object',
				nullable: true,
				properties: {
					id: { type: 'string', nullable: true },
					name: { type: 'string', nullable: true },
					url: { type: 'string', nullable: true },
					universalName: { type: 'string', nullable: true },
					logo: { type: 'string', nullable: true },
					imageUrl: { type: 'string', nullable: true },
					organizationId: { type: 'string', nullable: true },
				},
			},
			role: {
				type: 'object',
				nullable: true,
				properties: {
					id: { type: 'string', nullable: true },
					name: { type: 'string', nullable: true },
				},
			},
			jobFunctions: {
				type: 'array',
				nullable: true,
				items: { type: 'string', nullable: true },
			},
			industries: {
				type: 'array',
				nullable: true,
				items: {
					type: 'object',
					properties: {
						id: { type: 'string', nullable: true },
						name: { type: 'string', nullable: true },
					},
				},
			},
			salaryRange: {
				type: 'array',
				nullable: true,
				items: { type: 'string', nullable: true },
			},
			salary: {
				type: 'object',
				nullable: true,
				properties: {
					min: { type: 'number', nullable: true },
					max: { type: 'number', nullable: true },
					currency: { type: 'string', nullable: true },
					period: { type: 'string', nullable: true },
					text: { type: 'string', nullable: true },
				},
			},
			workplaceType: {
				type: 'string',
				nullable: true,
				enum: ['onsite', 'hybrid', 'remote', null],
				description:
					'Workplace type, using the same values as the `workplaceTypes` search filter.',
			},
		},
	}),
	'linkedin.Label': () => ({
		type: 'object',
		properties: {
			question: { type: 'boolean' },
			complaint: {
				type: 'boolean',
				description:
					'The author complains about a product, service, company, price or the content.',
			},
			purchaseIntent: {
				type: 'boolean',
				description:
					'The author wants or plans to buy, is choosing what to buy, or asks where or how to buy.',
			},
			sponsored: {
				type: 'boolean',
				description:
					'The text promotes or sells something: an ad, a paid partnership, an affiliate or shop link, a discount code or promotional spam.',
			},
			sentiment: { type: 'string', enum: ['positive', 'neutral', 'negative'] },
		},
	}),
	'linkedin.Organization': () => ({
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
	'linkedin.Organization2': () => ({
		type: 'object',
		properties: {
			id: { type: 'string', nullable: true },
			name: { type: 'string', nullable: true },
			url: { type: 'string', nullable: true },
			logoUrl: { type: 'string', nullable: true },
		},
	}),
	'linkedin.Organization3': () => ({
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
			headquarter: { $ref: 'linkedin.Headquarter', nullable: true },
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
				items: { $ref: 'linkedin.Headquarter' },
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
			parentOrganization: { $ref: 'linkedin.Organization', nullable: true },
			relations: {
				type: 'object',
				nullable: true,
				properties: {
					affiliatedByEmployees: {
						type: 'array',
						nullable: true,
						items: { $ref: 'linkedin.Organization' },
					},
					affiliatedByJobs: {
						type: 'array',
						nullable: true,
						items: { $ref: 'linkedin.Organization' },
					},
					affiliatedByShowcases: {
						type: 'array',
						nullable: true,
						items: { $ref: 'linkedin.Organization' },
					},
					peopleAlsoFollow: {
						type: 'array',
						nullable: true,
						items: { $ref: 'linkedin.Organization' },
					},
				},
			},
		},
	}),
	'linkedin.Page': () => ({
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
	'linkedin.Position': () => ({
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
			durationParsed: { $ref: 'linkedin.DurationParsed', nullable: true },
			organization: {
				$ref: 'linkedin.Organization2',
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
	'linkedin.Post': () => ({
		type: 'object',
		properties: {
			header: { type: 'string', nullable: true },
			text: { type: 'string', nullable: true },
			textAttributes: {
				type: 'array',
				nullable: true,
				items: {
					type: 'object',
					properties: {
						length: { type: 'number', nullable: true },
						text: { type: 'string', nullable: true },
						type: { type: 'string', nullable: true },
						entityId: { type: 'string', nullable: true },
					},
				},
			},
			url: { type: 'string', nullable: true },
			entityId: { type: 'string', nullable: true },
			author: { $ref: 'linkedin.Author', nullable: true },
			postedAt: {
				type: 'object',
				nullable: true,
				properties: {
					timestamp: { type: 'number', nullable: true },
					fullDate: { type: 'string', nullable: true },
					relativeDay: { type: 'string', nullable: true },
				},
			},
			edited: { type: 'boolean', nullable: true },
			engagements: { $ref: 'linkedin.Engagement', nullable: true },
			mediaContent: {
				type: 'array',
				nullable: true,
				items: {
					type: 'object',
					properties: {
						type: {
							type: 'string',
							nullable: true,
							description:
								'Media type when observed, including image, video, article, or document.',
						},
						url: { type: 'string', nullable: true },
						text: {
							type: 'string',
							nullable: true,
							description:
								'Label shown on the media item when observed, such as a title or button text.',
						},
					},
				},
			},
			resharedPostContent: {
				$ref: 'linkedin.LinkedInV2Activity',
				nullable: true,
			},
			repostedBy: {
				$ref: 'linkedin.Author',
				nullable: true,
				description:
					'On an account feed, the account that reposted this activity when it appears there as a repost; `author` stays the original poster. Null when it is not a repost or the source does not say.',
			},
			repostedAt: { type: 'number', nullable: true },
		},
	}),
	'linkedin.Profile': () => ({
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
			geo: {
				type: 'object',
				nullable: true,
				properties: {
					city: { type: 'string', nullable: true },
					full: { type: 'string', nullable: true },
					country: { type: 'string', nullable: true },
					countryCode: { type: 'string', nullable: true },
				},
			},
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
				items: { $ref: 'linkedin.Position' },
			},
			positions: {
				type: 'array',
				nullable: true,
				description:
					"Position summaries (the profile's first five roles) when observed; falls back to the first five `fullPositions` in profile order (current roles first, then newest).",
				items: { $ref: 'linkedin.Position' },
			},
			fullPositions: {
				type: 'array',
				nullable: true,
				items: { $ref: 'linkedin.Position' },
			},
			allPositions: {
				type: 'array',
				nullable: true,
				items: { $ref: 'linkedin.Position' },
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
						organization: { $ref: 'linkedin.Organization2', nullable: true },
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
							items: { $ref: 'linkedin.Contributor' },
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
							items: { $ref: 'linkedin.Contributor' },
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
	'linkedin.Received': () => ({
		type: 'object',
		properties: {
			text: { type: 'string', nullable: true },
			caption: { type: 'string', nullable: true },
			recommendee: {
				type: 'object',
				nullable: true,
				properties: {
					name: { type: 'string', nullable: true },
					headline: { type: 'string', nullable: true },
					entityId: { type: 'string', nullable: true },
					url: { type: 'string', nullable: true },
					profilePictureUrl: { type: 'string', nullable: true },
				},
			},
		},
	}),
	'linkedin.Replie': () => ({
		type: 'object',
		properties: {
			commentId: {
				type: 'string',
				nullable: true,
				description:
					"The comment's numeric LinkedIn ID (a reply's own ID, not its parent's), from its permalink, e.g. `7506417623086317568`. Null when the source gives no permalink.",
			},
			commentUrn: {
				type: 'string',
				nullable: true,
				description:
					"The comment's URN, e.g. `urn:li:comment:(activity:7506405584091541505,7506417623086317568)`. The comment replies endpoint takes it as `url`. Null when the source gives no permalink.",
			},
			author: { $ref: 'linkedin.Author', nullable: true },
			comment: { type: 'string', nullable: true },
			createdAt: { type: 'number', nullable: true },
			permalink: { type: 'string', nullable: true },
			edited: { type: 'boolean', nullable: true },
			engagements: { $ref: 'linkedin.Engagement', nullable: true },
		},
	}),
	'linkedin.LinkedInV2Activity': () => ({
		type: 'object',
		properties: {
			header: { type: 'string', nullable: true },
			text: { type: 'string', nullable: true },
			textAttributes: {
				type: 'array',
				nullable: true,
				items: {
					type: 'object',
					properties: {
						length: { type: 'number', nullable: true },
						text: { type: 'string', nullable: true },
						type: { type: 'string', nullable: true },
						entityId: { type: 'string', nullable: true },
					},
				},
			},
			url: { type: 'string', nullable: true },
			entityId: { type: 'string', nullable: true },
			author: {
				type: 'object',
				nullable: true,
				properties: {
					name: { type: 'string', nullable: true },
					headline: { type: 'string', nullable: true },
					entityId: { type: 'string', nullable: true },
					id: { type: 'string', nullable: true },
					url: { type: 'string', nullable: true },
					profilePictureUrl: { type: 'string', nullable: true },
					type: { type: 'string', nullable: true },
				},
			},
			postedAt: {
				type: 'object',
				nullable: true,
				properties: {
					timestamp: { type: 'number', nullable: true },
					fullDate: { type: 'string', nullable: true },
					relativeDay: { type: 'string', nullable: true },
				},
			},
			edited: { type: 'boolean', nullable: true },
			engagements: {
				type: 'object',
				nullable: true,
				properties: {
					totalReactions: { type: 'number', nullable: true },
					commentsCount: { type: 'number', nullable: true },
					repostsCount: { type: 'number', nullable: true },
					reactions: {
						type: 'array',
						nullable: true,
						items: {
							type: 'object',
							properties: {
								reactionType: { type: 'string', nullable: true },
								reactionCount: { type: 'number', nullable: true },
							},
						},
					},
				},
			},
			mediaContent: {
				type: 'array',
				nullable: true,
				items: {
					type: 'object',
					properties: {
						type: {
							type: 'string',
							nullable: true,
							description:
								'Media type when observed, including image, video, article, or document.',
						},
						url: { type: 'string', nullable: true },
						text: {
							type: 'string',
							nullable: true,
							description:
								'Label shown on the media item when observed, such as a title or button text.',
						},
					},
				},
			},
			resharedPostContent: {
				$ref: 'linkedin.LinkedInV2Activity',
				nullable: true,
			},
			repostedBy: {
				type: 'object',
				nullable: true,
				description:
					'On an account feed, the account that reposted this activity when it appears there as a repost; `author` stays the original poster. Null when it is not a repost or the source does not say.',
				properties: {
					name: { type: 'string', nullable: true },
					headline: { type: 'string', nullable: true },
					entityId: { type: 'string', nullable: true },
					id: { type: 'string', nullable: true },
					url: { type: 'string', nullable: true },
					profilePictureUrl: { type: 'string', nullable: true },
					type: { type: 'string', nullable: true },
				},
			},
			repostedAt: { type: 'number', nullable: true },
		},
	}),
};
