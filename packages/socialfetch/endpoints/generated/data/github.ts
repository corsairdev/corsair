// Generated from https://www.socialfetch.dev/openapi.json. Edit the generator, not this file.
// Built on first use, one entry at a time. `unknown`: TypeScript widens literals this
// large and then rejects them, so manifest.ts gives them their type and a test checks each.
export const githubOperations: Record<string, () => unknown> = {
	'github.getProfile': () => ({
		vendorId: 'github.profile.get',
		method: 'GET',
		path: '/v1/github/profiles/{handle}',
		fields: [['handle', 'path', 'handle']],
		input: {
			type: 'object',
			properties: {
				handle: {
					type: 'string',
					minLength: 1,
					maxLength: 39,
					description:
						'GitHub username to look up, with or without a leading @.',
				},
			},
			required: ['handle'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				profile: {
					type: 'object',
					nullable: true,
					properties: {
						platform: { type: 'string', enum: ['github'] },
						handle: { type: 'string' },
						displayName: { type: 'string', nullable: true },
						bio: { type: 'string', nullable: true },
						avatarUrl: { type: 'string', nullable: true },
						profileUrl: { type: 'string' },
						platformUserId: { type: 'string' },
						nodeId: { type: 'string' },
						accountType: { type: 'string', enum: ['User', 'Organization'] },
						company: { type: 'string', nullable: true },
						location: { type: 'string', nullable: true },
						blog: { type: 'string', nullable: true },
						email: { type: 'string', nullable: true },
						twitterUsername: { type: 'string', nullable: true },
						siteAdmin: { type: 'boolean' },
						accountCreatedAt: { type: 'string' },
						accountUpdatedAt: { type: 'string' },
					},
				},
				metrics: {
					type: 'object',
					nullable: true,
					properties: {
						followers: { type: 'integer', nullable: true },
						following: { type: 'integer', nullable: true },
						publicRepos: { type: 'integer', nullable: true },
						publicGists: { type: 'integer', nullable: true },
					},
				},
			},
		},
	}),
	'github.getProfileContributions': () => ({
		vendorId: 'github.profile.contributions.get',
		method: 'GET',
		path: '/v1/github/profiles/{handle}/contributions',
		fields: [
			['handle', 'path', 'handle'],
			['year', 'query', 'year'],
		],
		input: {
			type: 'object',
			properties: {
				handle: {
					type: 'string',
					minLength: 1,
					maxLength: 39,
					description:
						'GitHub username to look up, with or without a leading @.',
				},
				year: {
					type: 'integer',
					minimum: 2007,
					maximum: 2100,
					description:
						'Calendar year for the contribution graph. Default: current calendar year.',
				},
			},
			required: ['handle'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found'],
					description:
						'Whether contribution data was found for the requested user and year.',
				},
				contributions: {
					type: 'object',
					nullable: true,
					properties: {
						handle: { type: 'string' },
						year: { type: 'integer' },
						totalContributions: { type: 'integer' },
						days: {
							type: 'array',
							items: {
								type: 'object',
								properties: {
									date: { type: 'string' },
									contributionCount: { type: 'integer' },
									color: { type: 'string', nullable: true },
									intensity: { type: 'integer' },
								},
							},
						},
					},
				},
			},
		},
	}),
	'github.getRepository': () => ({
		vendorId: 'github.repositories.get',
		method: 'GET',
		path: '/v1/github/repositories',
		fields: [['url', 'query', 'url']],
		input: {
			type: 'object',
			properties: {
				url: {
					type: 'string',
					minLength: 1,
					maxLength: 4096,
					description: 'Full public GitHub repository URL.',
				},
			},
			required: ['url'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				repository: { $ref: 'github.Repository', nullable: true },
			},
		},
	}),
	'github.listProfileActivity': () => ({
		vendorId: 'github.profile.activity.list',
		method: 'GET',
		path: '/v1/github/profiles/{handle}/activity',
		fields: [
			['handle', 'path', 'handle'],
			['year', 'query', 'year'],
			['cursor', 'query', 'cursor'],
		],
		input: {
			type: 'object',
			properties: {
				handle: {
					type: 'string',
					minLength: 1,
					maxLength: 39,
					description:
						'GitHub username whose public activity timeline should be listed.',
				},
				year: {
					type: 'integer',
					minimum: 2008,
					maximum: 2100,
					description:
						'Calendar year to read activity for. Default: current calendar year.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					description:
						'Pagination cursor from a previous response (`data.page.nextCursor`). Pages backward one month at a time through the selected year.',
				},
			},
			required: ['handle'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				username: { type: 'string', nullable: true },
				year: { type: 'integer', nullable: true },
				month: { type: 'string', nullable: true },
				activity: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							summary: { type: 'string' },
							details: {
								type: 'array',
								items: {
									type: 'object',
									properties: {
										text: { type: 'string' },
										repository: {
											type: 'object',
											nullable: true,
											properties: {
												text: { type: 'string' },
												url: { type: 'string' },
											},
										},
										links: {
											type: 'array',
											items: {
												type: 'object',
												properties: {
													text: { type: 'string' },
													url: { type: 'string' },
												},
											},
										},
										language: { type: 'string', nullable: true },
										dateText: { type: 'string', nullable: true },
										dateDescription: { type: 'string', nullable: true },
									},
								},
							},
						},
					},
				},
				noActivity: {
					type: 'boolean',
					description:
						'Whether GitHub reports no public activity for this month. An empty `activity` array with `noActivity: true` is still `lookupStatus: found`.',
				},
				message: { type: 'string', nullable: true },
				page: {
					$ref: 'github.Page',
					description:
						'Pagination state. Pass `year` and `cursor` from this response to page backward through the year.',
				},
			},
		},
	}),
	'github.listProfileFollowers': () => ({
		vendorId: 'github.profile.followers.list',
		method: 'GET',
		path: '/v1/github/profiles/{handle}/followers',
		fields: [
			['handle', 'path', 'handle'],
			['cursor', 'query', 'cursor'],
		],
		input: {
			type: 'object',
			properties: {
				handle: {
					type: 'string',
					minLength: 1,
					maxLength: 39,
					description: 'GitHub username whose followers should be listed.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					description:
						'Pagination cursor from a previous response (numeric page index as a string).',
				},
			},
			required: ['handle'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				followers: { type: 'array', items: { $ref: 'github.Follower' } },
				page: { $ref: 'github.Page' },
			},
		},
	}),
	'github.listProfileFollowing': () => ({
		vendorId: 'github.profile.following.list',
		method: 'GET',
		path: '/v1/github/profiles/{handle}/following',
		fields: [
			['handle', 'path', 'handle'],
			['cursor', 'query', 'cursor'],
		],
		input: {
			type: 'object',
			properties: {
				handle: {
					type: 'string',
					minLength: 1,
					maxLength: 39,
					description: 'GitHub username whose following list should be listed.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					description:
						'Pagination cursor from a previous response (numeric page index as a string).',
				},
			},
			required: ['handle'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				following: { type: 'array', items: { $ref: 'github.Follower' } },
				page: { $ref: 'github.Page' },
			},
		},
	}),
	'github.listProfilePullRequests': () => ({
		vendorId: 'github.profile.pullRequests.list',
		method: 'GET',
		path: '/v1/github/profiles/{handle}/pull-requests',
		fields: [
			['handle', 'path', 'handle'],
			['since', 'query', 'since'],
			['until', 'query', 'until'],
			['cursor', 'query', 'cursor'],
		],
		input: {
			type: 'object',
			properties: {
				handle: {
					type: 'string',
					minLength: 1,
					maxLength: 39,
					description:
						'GitHub username whose public pull requests should be listed.',
				},
				since: {
					type: 'string',
					pattern: '^\\d{4}-\\d{2}-\\d{2}$',
					description:
						'Only return pull requests created on or after this date (YYYY-MM-DD).',
				},
				until: {
					type: 'string',
					pattern: '^\\d{4}-\\d{2}-\\d{2}$',
					description:
						'Only return pull requests created on or before this date (YYYY-MM-DD).',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					description:
						'Pagination cursor from a previous response (`data.page.nextCursor`).',
				},
			},
			required: ['handle'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				pullRequests: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							title: { type: 'string' },
							repo: { type: 'string' },
							number: { type: 'integer', nullable: true },
							state: {
								type: 'string',
								nullable: true,
								description:
									'Pull request state when reported, typically `open` or `closed`. Merged pull requests are usually `closed`.',
							},
							createdAt: {
								type: 'string',
								nullable: true,
								description:
									'When the pull request was created (ISO 8601) when available.',
							},
							url: { type: 'string' },
						},
					},
				},
				page: { $ref: 'github.Page' },
			},
		},
	}),
	'github.listProfileRepositories': () => ({
		vendorId: 'github.profile.repositories.list',
		method: 'GET',
		path: '/v1/github/profiles/{handle}/repositories',
		fields: [
			['handle', 'path', 'handle'],
			['cursor', 'query', 'cursor'],
			['type', 'query', 'type'],
			['sort', 'query', 'sort'],
			['direction', 'query', 'direction'],
		],
		input: {
			type: 'object',
			properties: {
				handle: {
					type: 'string',
					minLength: 1,
					maxLength: 39,
					description:
						'GitHub username whose public repositories should be listed.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					description: 'Pagination cursor returned by a previous response.',
				},
				type: {
					type: 'string',
					enum: ['owner', 'all', 'member'],
					description:
						'Repository type filter. `owner`: repos owned by the user. `all`: owned repos plus repos from organizations the user belongs to. `member`: only repos the user belongs to via organization membership (not owned by the user). Default: `owner`.',
				},
				sort: {
					type: 'string',
					enum: ['created', 'updated', 'pushed', 'full_name'],
					description: 'Sort field for repositories.',
				},
				direction: {
					type: 'string',
					enum: ['asc', 'desc'],
					description: 'Sort direction.',
				},
			},
			required: ['handle'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				repositories: { type: 'array', items: { $ref: 'github.Repository' } },
				page: { $ref: 'github.Page' },
			},
		},
	}),
	'github.listTrendingDevelopers': () => ({
		vendorId: 'github.trending.developers.list',
		method: 'GET',
		path: '/v1/github/trending/developers',
		fields: [
			['language', 'query', 'language'],
			['since', 'query', 'since'],
		],
		input: {
			type: 'object',
			properties: {
				language: {
					type: 'string',
					minLength: 1,
					description: 'Optional trending coding language filter.',
				},
				since: {
					type: 'string',
					enum: ['daily', 'weekly', 'monthly'],
					description: 'Trending time window. Default: `daily`.',
				},
			},
			required: [],
		},
		output: {
			type: 'object',
			properties: {
				since: { type: 'string', enum: ['daily', 'weekly', 'monthly'] },
				language: {
					type: 'string',
					nullable: true,
					description:
						'Coding language filter applied to this response, or null when all languages are included.',
				},
				developers: {
					type: 'array',
					description:
						'Ranked trending developers for the selected filters. Each entry may include a popularRepository when GitHub shows one.',
					items: {
						type: 'object',
						properties: {
							rank: { type: 'integer' },
							handle: { type: 'string' },
							displayName: { type: 'string', nullable: true },
							profileUrl: { type: 'string' },
							avatarUrl: { type: 'string', nullable: true },
							popularRepository: {
								type: 'object',
								nullable: true,
								properties: {
									owner: { type: 'string' },
									repo: { type: 'string' },
									fullName: { type: 'string' },
									url: { type: 'string' },
									name: { type: 'string' },
									description: { type: 'string', nullable: true },
								},
							},
						},
					},
				},
				totalResults: {
					type: 'integer',
					description:
						'Number of developers in `data.developers` for this response.',
				},
			},
		},
	}),
	'github.listTrendingRepositories': () => ({
		vendorId: 'github.trending.repositories.list',
		method: 'GET',
		path: '/v1/github/trending/repositories',
		fields: [
			['language', 'query', 'language'],
			['since', 'query', 'since'],
			['spokenLanguageCode', 'query', 'spokenLanguageCode'],
		],
		input: {
			type: 'object',
			properties: {
				language: {
					type: 'string',
					minLength: 1,
					description: 'Optional coding language filter.',
				},
				since: {
					type: 'string',
					enum: ['daily', 'weekly', 'monthly'],
					description: 'Trending time window. Default: `daily`.',
				},
				spokenLanguageCode: {
					type: 'string',
					minLength: 1,
					description: 'Optional spoken language code filter.',
				},
			},
			required: [],
		},
		output: {
			type: 'object',
			properties: {
				since: { type: 'string', enum: ['daily', 'weekly', 'monthly'] },
				language: {
					type: 'string',
					nullable: true,
					description:
						'Coding language filter applied to this response, or null when unfiltered.',
				},
				spokenLanguageCode: {
					type: 'string',
					nullable: true,
					description:
						'Spoken language filter applied to this response, or null when unfiltered.',
				},
				repositories: {
					type: 'array',
					description:
						'Trending GitHub repositories for the selected filters, in rank order.',
					items: {
						type: 'object',
						properties: {
							rank: { type: 'integer' },
							owner: { type: 'string' },
							repo: { type: 'string' },
							fullName: { type: 'string' },
							url: { type: 'string' },
							description: { type: 'string', nullable: true },
							language: { type: 'string', nullable: true },
							languageColor: { type: 'string', nullable: true },
							starsCount: { type: 'integer', nullable: true },
							forksCount: { type: 'integer', nullable: true },
							starsToday: { type: 'integer', nullable: true },
							starsTodayText: { type: 'string', nullable: true },
							builtBy: {
								type: 'array',
								items: {
									type: 'object',
									properties: {
										username: { type: 'string' },
										avatarUrl: { type: 'string', nullable: true },
									},
								},
							},
						},
					},
				},
				totalResults: {
					type: 'integer',
					description:
						'Number of repositories in data.repositories for this response.',
				},
			},
		},
	}),
};
export const githubDefinitions: Record<string, () => unknown> = {
	'github.Follower': () => ({
		type: 'object',
		properties: {
			platformUserId: { type: 'string' },
			nodeId: { type: 'string' },
			handle: { type: 'string' },
			avatarUrl: { type: 'string', nullable: true },
			profileUrl: { type: 'string' },
			accountType: { type: 'string', enum: ['User', 'Organization'] },
			siteAdmin: { type: 'boolean' },
		},
	}),
	'github.Page': () => ({
		type: 'object',
		properties: {
			nextCursor: {
				type: 'string',
				nullable: true,
				description:
					'Opaque cursor for the next page, or null when there is no next page.',
			},
			hasMore: { type: 'boolean' },
		},
	}),
	'github.Repository': () => ({
		type: 'object',
		properties: {
			platformRepoId: { type: 'string' },
			nodeId: { type: 'string' },
			name: { type: 'string' },
			fullName: { type: 'string' },
			owner: {
				type: 'object',
				properties: {
					platformUserId: { type: 'string' },
					handle: { type: 'string' },
					avatarUrl: { type: 'string', nullable: true },
					profileUrl: { type: 'string' },
					accountType: { type: 'string', enum: ['User', 'Organization'] },
				},
			},
			isPrivate: { type: 'boolean' },
			profileUrl: { type: 'string' },
			description: { type: 'string', nullable: true },
			isFork: { type: 'boolean' },
			homepage: { type: 'string', nullable: true },
			language: { type: 'string', nullable: true },
			forksCount: { type: 'integer', nullable: true },
			starsCount: { type: 'integer', nullable: true },
			watchersCount: { type: 'integer', nullable: true },
			sizeKb: { type: 'integer', nullable: true },
			defaultBranch: { type: 'string', nullable: true },
			openIssuesCount: { type: 'integer', nullable: true },
			topics: { type: 'array', items: { type: 'string' } },
			license: {
				type: 'object',
				nullable: true,
				properties: {
					key: { type: 'string' },
					name: { type: 'string' },
					spdxId: { type: 'string', nullable: true },
				},
			},
			archived: { type: 'boolean' },
			disabled: { type: 'boolean' },
			visibility: { type: 'string', nullable: true },
			pushedAt: { type: 'string', nullable: true },
			createdAt: { type: 'string', nullable: true },
			updatedAt: { type: 'string', nullable: true },
		},
	}),
};
