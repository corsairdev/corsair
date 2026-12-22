// Generated from https://www.socialfetch.dev/openapi.json. Edit the generator, not this file.
// Built on first use, one entry at a time. `unknown`: TypeScript widens literals this
// large and then rejects them, so manifest.ts gives them their type and a test checks each.
export const behanceOperations: Record<string, () => unknown> = {
	'behance.getFreelanceBrief': () => ({
		vendorId: 'behance.freelance_brief.get',
		method: 'GET',
		path: '/v1/behance/freelance-briefs/{briefId}',
		fields: [['briefId', 'path', 'briefId']],
		input: {
			type: 'object',
			properties: {
				briefId: {
					anyOf: [
						{ type: 'integer', minimum: 1, maximum: 999999999999 },
						{ type: 'string', pattern: '^\\d+$' },
					],
					description:
						'Brief id, e.g. `301549`. The example may have closed; use the briefs list for a current id.',
				},
			},
			required: ['briefId'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				brief: {
					type: 'object',
					nullable: true,
					properties: {
						id: { type: 'integer' },
						title: { type: 'string', nullable: true },
						description: { type: 'string', nullable: true },
						budgetMin: { type: 'number', nullable: true },
						budgetMax: { type: 'number', nullable: true },
						currency: { type: 'string', nullable: true },
						budgetText: {
							type: 'string',
							nullable: true,
							description:
								'Budget range as text, e.g. `Budget from $5 to $100`; null when no amount is given.',
						},
						categories: {
							type: 'array',
							items: {
								type: 'object',
								properties: {
									id: { type: 'integer', nullable: true },
									name: { type: 'string', nullable: true },
								},
							},
						},
						company: {
							type: 'object',
							nullable: true,
							properties: {
								name: { type: 'string', nullable: true },
								url: { type: 'string', nullable: true },
								logoUrl: { type: 'string', nullable: true },
							},
						},
						expiresAt: { type: 'string', nullable: true },
						applicantCount: { type: 'integer', nullable: true },
						aiAssisted: { type: 'boolean', nullable: true },
						aiDisclosure: { type: 'string', nullable: true },
						isClosed: { type: 'boolean', nullable: true },
						type: { type: 'string', nullable: true },
						url: { type: 'string', nullable: true },
					},
				},
			},
		},
	}),
	'behance.getProfile': () => ({
		vendorId: 'behance.profile.get',
		method: 'GET',
		path: '/v1/behance/profiles/{username}',
		fields: [['username', 'path', 'username']],
		input: {
			type: 'object',
			properties: {
				username: {
					type: 'string',
					minLength: 1,
					maxLength: 100,
					pattern: '^[^\\s/?#]+$',
					description:
						'Profile handle, e.g. `chrisd3b8`. Handles are case-insensitive and may contain non-ASCII letters.',
				},
			},
			required: ['username'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				profile: {
					type: 'object',
					nullable: true,
					properties: {
						kind: { type: 'string', enum: ['person', 'team'] },
						id: { type: 'integer' },
						username: { type: 'string', nullable: true },
						displayName: { type: 'string', nullable: true },
						firstName: { type: 'string', nullable: true },
						lastName: { type: 'string', nullable: true },
						url: { type: 'string', nullable: true },
						occupation: { type: 'string', nullable: true },
						company: { type: 'string', nullable: true },
						website: { type: 'string', nullable: true },
						location: { $ref: 'behance.Location' },
						createdAt: { type: 'string', nullable: true },
						joinedAt: { type: 'string', nullable: true },
						featuredAt: { type: 'string', nullable: true },
						verified: { type: 'boolean', nullable: true },
						inviteOnly: { type: 'boolean', nullable: true },
						bannerUrl: { type: 'string', nullable: true },
						images: {
							type: 'array',
							items: {
								type: 'object',
								properties: {
									url: { type: 'string' },
									width: { type: 'integer', nullable: true },
									type: { type: 'string', nullable: true },
								},
							},
						},
						stats: { $ref: 'behance.Stat' },
						about: {
							type: 'array',
							items: {
								type: 'object',
								properties: {
									title: { type: 'string', nullable: true },
									value: { type: 'string', nullable: true },
								},
							},
						},
						socialLinks: {
							type: 'array',
							items: {
								type: 'object',
								properties: {
									service: { type: 'string', nullable: true },
									url: { type: 'string', nullable: true },
									verified: { type: 'boolean', nullable: true },
									verification: {
										type: 'object',
										nullable: true,
										properties: {
											name: { type: 'string', nullable: true },
											company: { type: 'string', nullable: true },
											jobTitle: { type: 'string', nullable: true },
											verifiedOn: { type: 'string', nullable: true },
										},
									},
								},
							},
						},
						links: {
							type: 'array',
							items: {
								type: 'object',
								properties: {
									title: { type: 'string', nullable: true },
									url: { type: 'string', nullable: true },
								},
							},
						},
						workExperience: {
							type: 'array',
							items: {
								type: 'object',
								properties: {
									position: { type: 'string', nullable: true },
									organization: { type: 'string', nullable: true },
									location: { type: 'string', nullable: true },
								},
							},
						},
						availability: {
							type: 'object',
							nullable: true,
							properties: {
								freelance: { type: 'boolean', nullable: true },
								fullTime: { type: 'boolean', nullable: true },
								remote: { type: 'boolean', nullable: true },
								relocation: { type: 'boolean', nullable: true },
								timeline: { type: 'string', nullable: true },
								budgetMin: { type: 'number', nullable: true },
								compensationMin: { type: 'number', nullable: true },
								currency: { type: 'string', nullable: true },
								enforceMinBudget: { type: 'boolean', nullable: true },
							},
						},
						tools: {
							type: 'array',
							items: {
								type: 'object',
								properties: {
									id: { type: 'integer', nullable: true },
									name: { type: 'string', nullable: true },
								},
							},
						},
						teams: {
							type: 'array',
							items: {
								type: 'object',
								properties: {
									id: { type: 'integer', nullable: true },
									name: { type: 'string', nullable: true },
									url: { type: 'string', nullable: true },
									location: { type: 'string', nullable: true },
									imageUrl: { type: 'string', nullable: true },
								},
							},
						},
						features: {
							type: 'array',
							items: {
								type: 'object',
								properties: {
									name: { type: 'string', nullable: true },
									url: { type: 'string', nullable: true },
									numOfProjects: { type: 'integer', nullable: true },
									projects: {
										type: 'array',
										items: {
											type: 'object',
											properties: {
												id: { type: 'integer', nullable: true },
												featuredOn: { type: 'string', nullable: true },
											},
										},
									},
								},
							},
						},
						fields: { type: 'array', items: { $ref: 'behance.Field' } },
						milestones: {
							type: 'array',
							items: {
								type: 'object',
								properties: {
									type: { type: 'string', nullable: true },
									title: { type: 'string', nullable: true },
								},
							},
						},
						freelance: { $ref: 'behance.Freelance' },
						creatorPro: {
							type: 'object',
							properties: {
								active: { type: 'boolean', nullable: true },
								since: { type: 'string', nullable: true },
							},
						},
						featuredFreelancer: { type: 'boolean', nullable: true },
						sections: {
							type: 'array',
							items: {
								type: 'object',
								properties: {
									title: { type: 'string', nullable: true },
									hasContent: { type: 'boolean', nullable: true },
								},
							},
						},
						members: {
							type: 'array',
							items: {
								type: 'object',
								properties: {
									id: { type: 'integer' },
									username: { type: 'string', nullable: true },
									displayName: { type: 'string', nullable: true },
									firstName: { type: 'string', nullable: true },
									lastName: { type: 'string', nullable: true },
									occupation: { type: 'string', nullable: true },
									url: { type: 'string', nullable: true },
									website: { type: 'string', nullable: true },
									createdAt: { type: 'string', nullable: true },
									location: { $ref: 'behance.Location' },
									images: {
										type: 'array',
										items: {
											type: 'object',
											properties: {
												url: { type: 'string' },
												width: { type: 'integer', nullable: true },
												type: { type: 'string', nullable: true },
											},
										},
									},
									stats: { $ref: 'behance.Stat' },
									fields: { type: 'array', items: { $ref: 'behance.Field' } },
								},
							},
						},
						projects: { type: 'array', items: { $ref: 'behance.Project' } },
						projectsHasMore: {
							type: 'boolean',
							description:
								'Whether more projects exist than are listed. No next page is exposed for them.',
						},
					},
				},
			},
		},
	}),
	'behance.getProject': () => ({
		vendorId: 'behance.project.get',
		method: 'GET',
		path: '/v1/behance/projects/{projectId}',
		fields: [['projectId', 'path', 'projectId']],
		input: {
			type: 'object',
			properties: {
				projectId: {
					anyOf: [
						{ type: 'integer', minimum: 1, maximum: 999999999999 },
						{ type: 'string', pattern: '^\\d+$' },
					],
					description: 'Project id, e.g. `77359879`.',
				},
			},
			required: ['projectId'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				project: {
					type: 'object',
					nullable: true,
					properties: {
						id: { type: 'integer' },
						name: { type: 'string', nullable: true },
						url: { type: 'string', nullable: true },
						slug: { type: 'string', nullable: true },
						hasMatureContent: { type: 'boolean', nullable: true },
						color: {
							type: 'object',
							nullable: true,
							properties: {
								r: { type: 'integer', nullable: true },
								g: { type: 'integer', nullable: true },
								b: { type: 'integer', nullable: true },
							},
						},
						covers: {
							type: 'array',
							items: {
								type: 'object',
								properties: {
									url: { type: 'string' },
									width: { type: 'integer', nullable: true },
									type: { type: 'string', nullable: true },
								},
							},
						},
						owners: { type: 'array', items: { $ref: 'behance.Owner' } },
						sourceFiles: {
							type: 'array',
							items: { $ref: 'behance.SourceFile' },
						},
						linkedAssets: {
							type: 'array',
							items: {
								type: 'object',
								properties: {
									id: { type: 'integer', nullable: true },
									name: { type: 'string', nullable: true },
									url: { type: 'string', nullable: true },
								},
							},
						},
						embedAllowed: {
							type: 'boolean',
							nullable: true,
							description:
								'Whether the owner allows embedding. False means only the name is available.',
						},
						isPrivate: { type: 'boolean', nullable: true },
						isPublished: { type: 'boolean', nullable: true },
					},
				},
			},
		},
	}),
	'behance.getTag': () => ({
		vendorId: 'behance.tag.get',
		method: 'GET',
		path: '/v1/behance/tags/{tag}',
		fields: [['tag', 'path', 'tag']],
		input: {
			type: 'object',
			properties: {
				tag: {
					type: 'string',
					minLength: 1,
					maxLength: 100,
					description:
						'Tag slug or title, e.g. `2d-animation` or `UI/UX`. A title with spaces uses its hyphenated slug, e.g. `graphic-design`. In a URL path, encode the slash in `UI/UX` as `%2F`; send the tag itself unchanged.',
				},
			},
			required: ['tag'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found'],
					description:
						'`not_found` when the tag has no record; `found` for a tag with a record, even when it carries no projects.',
				},
				tag: {
					type: 'object',
					nullable: true,
					properties: {
						id: { type: 'integer' },
						title: { type: 'string' },
						category: { type: 'integer', nullable: true },
					},
				},
				isEmpty: { type: 'boolean' },
				projects: {
					type: 'array',
					description:
						"Up to 24 projects carrying downloadable source files. This is the tag's assets view, not every project with the tag.",
					items: { $ref: 'behance.Project' },
				},
				relatedTags: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							id: { type: 'integer' },
							title: { type: 'string' },
							category: { type: 'integer', nullable: true },
						},
					},
				},
				services: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							id: { type: 'integer', nullable: true },
							title: { type: 'string', nullable: true },
							description: { type: 'string', nullable: true },
							unitAmount: {
								type: 'number',
								nullable: true,
								description:
									'Price in minor units, e.g. 25000 for 250.00; the listing does not name a currency.',
							},
							deliveryTime: { type: 'string', nullable: true },
							revisions: { type: 'integer', nullable: true },
							concepts: { type: 'integer', nullable: true },
							url: { type: 'string', nullable: true },
							categories: {
								type: 'array',
								items: {
									type: 'object',
									properties: { id: { type: 'integer', nullable: true } },
								},
							},
							examples: {
								type: 'array',
								items: {
									type: 'object',
									properties: {
										id: { type: 'integer', nullable: true },
										projectId: { type: 'integer', nullable: true },
										src: { type: 'string', nullable: true },
										url: { type: 'string', nullable: true },
										project: {
											type: 'object',
											nullable: true,
											properties: {
												name: { type: 'string', nullable: true },
												covers: {
													type: 'array',
													items: {
														type: 'object',
														properties: {
															url: { type: 'string' },
															width: { type: 'integer', nullable: true },
															type: { type: 'string', nullable: true },
														},
													},
												},
											},
										},
									},
								},
							},
							seller: {
								type: 'object',
								nullable: true,
								properties: {
									id: { type: 'integer', nullable: true },
									displayName: { type: 'string', nullable: true },
									country: { type: 'string', nullable: true },
									location: { type: 'string', nullable: true },
									url: { type: 'string', nullable: true },
									isResponsiveToHiring: { type: 'boolean', nullable: true },
									images: {
										type: 'array',
										items: {
											type: 'object',
											properties: {
												url: { type: 'string' },
												width: { type: 'integer', nullable: true },
												type: { type: 'string', nullable: true },
											},
										},
									},
									freelance: { $ref: 'behance.Freelance' },
									creatorPro: {
										type: 'object',
										properties: {
											active: { type: 'boolean', nullable: true },
											since: { type: 'string', nullable: true },
										},
									},
								},
							},
						},
					},
				},
			},
		},
	}),
	'behance.listFeatured': () => ({
		vendorId: 'behance.featured.list',
		method: 'GET',
		path: '/v1/behance/projects/featured',
		fields: [],
		input: { type: 'object', properties: {}, required: [] },
		output: {
			type: 'object',
			properties: {
				projects: { type: 'array', items: { $ref: 'behance.Project2' } },
			},
		},
	}),
	'behance.listFreelanceBriefs': () => ({
		vendorId: 'behance.freelance_briefs.list',
		method: 'GET',
		path: '/v1/behance/freelance-briefs',
		fields: [
			['limit', 'query', 'limit'],
			['cursor', 'query', 'cursor'],
		],
		input: {
			type: 'object',
			properties: {
				limit: {
					type: 'integer',
					minimum: 1,
					maximum: 500,
					description: 'Rows per page, 1 to 500. Default: 100.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 1024,
					description:
						'Cursor from `page.nextCursor` of the previous response. It only works with the same list.',
				},
			},
			required: [],
		},
		output: {
			type: 'object',
			properties: {
				briefs: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							id: { type: 'integer' },
							url: { type: 'string' },
							slug: { type: 'string', nullable: true },
						},
					},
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
	'behance.listProfileProjects': () => ({
		vendorId: 'behance.profile.projects.list',
		method: 'GET',
		path: '/v1/behance/profiles/{username}/projects',
		fields: [['username', 'path', 'username']],
		input: {
			type: 'object',
			properties: {
				username: {
					type: 'string',
					minLength: 1,
					maxLength: 100,
					pattern: '^[^\\s/?#]+$',
					description:
						'Profile handle, e.g. `chrisd3b8`. Handles are case-insensitive and may contain non-ASCII letters.',
				},
			},
			required: ['username'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				username: { type: 'string' },
				displayName: { type: 'string', nullable: true },
				projects: { type: 'array', items: { $ref: 'behance.Project2' } },
				hasMore: {
					type: 'boolean',
					nullable: true,
					description:
						'False when fewer than 12 projects came back; null at the 12-project cap, where no next page is exposed.',
				},
			},
		},
	}),
	'behance.listProjectsRecent': () => ({
		vendorId: 'behance.projects.recent.list',
		method: 'GET',
		path: '/v1/behance/projects/recent',
		fields: [
			['limit', 'query', 'limit'],
			['cursor', 'query', 'cursor'],
		],
		input: {
			type: 'object',
			properties: {
				limit: {
					type: 'integer',
					minimum: 1,
					maximum: 500,
					description: 'Rows per page, 1 to 500. Default: 100.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 1024,
					description:
						'Cursor from `page.nextCursor` of the previous response. It only works with the same list.',
				},
			},
			required: [],
		},
		output: {
			type: 'object',
			properties: {
				projects: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							id: { type: 'integer' },
							url: { type: 'string' },
							slug: { type: 'string', nullable: true },
						},
					},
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
	'behance.listTags': () => ({
		vendorId: 'behance.tags.list',
		method: 'GET',
		path: '/v1/behance/tags',
		fields: [
			['limit', 'query', 'limit'],
			['cursor', 'query', 'cursor'],
		],
		input: {
			type: 'object',
			properties: {
				limit: {
					type: 'integer',
					minimum: 1,
					maximum: 500,
					description: 'Rows per page, 1 to 500. Default: 100.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 1024,
					description:
						'Cursor from `page.nextCursor` of the previous response. It only works with the same list.',
				},
			},
			required: [],
		},
		output: {
			type: 'object',
			properties: {
				tags: {
					type: 'array',
					items: {
						type: 'object',
						properties: { tag: { type: 'string' }, url: { type: 'string' } },
					},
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
export const behanceDefinitions: Record<string, () => unknown> = {
	'behance.Field': () => ({
		type: 'object',
		properties: {
			id: { type: 'integer', nullable: true },
			name: { type: 'string', nullable: true },
			slug: { type: 'string', nullable: true },
			url: { type: 'string', nullable: true },
		},
	}),
	'behance.Freelance': () => ({
		type: 'object',
		properties: {
			completed: { type: 'integer', nullable: true },
			fullyPaid: { type: 'integer', nullable: true },
			cancelled: { type: 'integer', nullable: true },
			reviews: { type: 'integer', nullable: true },
		},
	}),
	'behance.Location': () => ({
		type: 'object',
		properties: {
			text: { type: 'string', nullable: true },
			country: { type: 'string', nullable: true },
			countryCode: { type: 'string', nullable: true },
			city: { type: 'string', nullable: true },
			state: { type: 'string', nullable: true },
		},
	}),
	'behance.Owner': () => ({
		type: 'object',
		properties: {
			id: { type: 'integer', nullable: true },
			username: { type: 'string', nullable: true },
			displayName: { type: 'string', nullable: true },
			firstName: { type: 'string', nullable: true },
			lastName: { type: 'string', nullable: true },
			url: { type: 'string', nullable: true },
			location: { $ref: 'behance.Location' },
			images: {
				type: 'array',
				items: {
					type: 'object',
					properties: {
						url: { type: 'string' },
						width: { type: 'integer', nullable: true },
						type: { type: 'string', nullable: true },
					},
				},
			},
		},
	}),
	'behance.Project': () => ({
		type: 'object',
		properties: {
			id: { type: 'integer' },
			name: { type: 'string', nullable: true },
			url: { type: 'string', nullable: true },
			slug: { type: 'string', nullable: true },
			publishedAt: { type: 'string', nullable: true },
			modifiedAt: { type: 'string', nullable: true },
			hasMatureContent: { type: 'boolean', nullable: true },
			color: {
				type: 'object',
				nullable: true,
				properties: {
					r: { type: 'integer', nullable: true },
					g: { type: 'integer', nullable: true },
					b: { type: 'integer', nullable: true },
				},
			},
			covers: {
				type: 'array',
				items: {
					type: 'object',
					properties: {
						url: { type: 'string' },
						width: { type: 'integer', nullable: true },
						type: { type: 'string', nullable: true },
					},
				},
			},
			owners: { type: 'array', items: { $ref: 'behance.Owner' } },
			stats: {
				type: 'object',
				properties: {
					views: { type: 'integer', nullable: true },
					appreciations: { type: 'integer', nullable: true },
					comments: { type: 'integer', nullable: true },
				},
			},
			fields: { type: 'array', items: { $ref: 'behance.Field' } },
			sourceFiles: { type: 'array', items: { $ref: 'behance.SourceFile' } },
			features: {
				type: 'array',
				items: {
					type: 'object',
					properties: {
						name: { type: 'string', nullable: true },
						url: { type: 'string', nullable: true },
						featuredOn: { type: 'string', nullable: true },
					},
				},
			},
			linkedAssetsCount: { type: 'integer', nullable: true },
			linkedAssets: {
				type: 'array',
				items: {
					type: 'object',
					properties: {
						id: { type: 'integer', nullable: true },
						name: { type: 'string', nullable: true },
						url: { type: 'string', nullable: true },
					},
				},
			},
		},
	}),
	'behance.Project2': () => ({
		type: 'object',
		properties: {
			id: { type: 'integer' },
			name: { type: 'string', nullable: true },
			url: { type: 'string', nullable: true },
			slug: { type: 'string', nullable: true },
			summary: {
				type: 'string',
				nullable: true,
				description:
					'Summary text after the cover image; null when unavailable or when it contains `?`, which can stand in for a character that could not be carried. Even one damaged character makes the whole summary null;',
			},
			coverUrl: { type: 'string', nullable: true },
			publishedAt: { type: 'string', nullable: true },
			nameLossy: {
				type: 'boolean',
				description:
					'True when `name` came from a text field that could not carry `?` or non-Latin characters; the name is returned unchanged, but that text may be damaged.',
			},
		},
	}),
	'behance.SourceFile': () => ({
		type: 'object',
		properties: {
			sourceFileId: { type: 'integer', nullable: true },
			assetId: { type: 'string', nullable: true },
			projectId: { type: 'integer', nullable: true },
			userId: { type: 'integer', nullable: true },
			creatorUsername: { type: 'string', nullable: true },
			title: { type: 'string', nullable: true },
			category: { type: 'string', nullable: true },
			licenseType: { type: 'string', nullable: true },
			tier: { type: 'string', nullable: true },
			unitAmount: {
				type: 'number',
				nullable: true,
				description:
					"Price in the currency's main unit, as shown. `tier` says `FREE` or `PAID`; a free file can still carry an amount.",
			},
			currency: { type: 'string', nullable: true },
			sizeBytes: { type: 'integer', nullable: true },
			extension: { type: 'string', nullable: true },
			mimeType: { type: 'string', nullable: true },
			description: { type: 'string', nullable: true },
			hidden: { type: 'boolean', nullable: true },
			hasUserPurchased: {
				type: 'boolean',
				nullable: true,
				description:
					'Whether the viewer has purchased this file; always false on a public lookup.',
			},
			renditionUrl: { type: 'string', nullable: true },
			cover: {
				type: 'object',
				nullable: true,
				properties: {
					url: {
						type: 'string',
						nullable: true,
						description:
							'Preview image URL; null when the file has no usable preview.',
					},
					x: { type: 'number', nullable: true },
					y: { type: 'number', nullable: true },
					scale: { type: 'number', nullable: true },
				},
			},
		},
	}),
	'behance.Stat': () => ({
		type: 'object',
		properties: {
			views: { type: 'integer', nullable: true },
			appreciations: { type: 'integer', nullable: true },
			followers: { type: 'integer', nullable: true },
			following: { type: 'integer', nullable: true },
			comments: { type: 'integer', nullable: true },
			projects: { type: 'integer', nullable: true },
			members: { type: 'integer', nullable: true },
			jobs: { type: 'integer', nullable: true },
			wips: { type: 'integer', nullable: true },
			hideFollowing: { type: 'boolean', nullable: true },
		},
	}),
};
