// Generated from https://www.socialfetch.dev/openapi.json. Edit the generator, not this file.
// Built on first use, one entry at a time. `unknown`: TypeScript widens literals this
// large and then rejects them, so manifest.ts gives them their type and a test checks each.
export const myAnimeListOperations: Record<string, () => unknown> = {
	'myAnimeList.getAnime': () => ({
		vendorId: 'myanimelist.anime.get',
		method: 'GET',
		path: '/v1/myanimelist/anime/{id}',
		fields: [['id', 'path', 'id']],
		input: {
			type: 'object',
			properties: {
				id: {
					anyOf: [
						{ type: 'integer', minimum: 1, maximum: 100000000 },
						{ type: 'string', pattern: '^\\d+$' },
					],
					description: 'MyAnimeList numeric id.',
				},
			},
			required: ['id'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found'],
					description:
						'`not_found` when the entity does not exist (a deleted title, an unknown id or user), not when a list is empty.',
				},
				mediaKind: { type: 'string', enum: ['anime', 'manga'] },
				title: {
					type: 'object',
					nullable: true,
					properties: {
						id: { type: 'integer' },
						mediaKind: { type: 'string', enum: ['anime', 'manga'] },
						url: { type: 'string' },
						title: { type: 'string' },
						titleEnglish: { type: 'string', nullable: true },
						titleJapanese: { type: 'string', nullable: true },
						alternativeTitles: {
							type: 'object',
							properties: {
								english: { type: 'string', nullable: true },
								synonyms: { type: 'array', items: { type: 'string' } },
								german: { type: 'string', nullable: true },
								spanish: { type: 'string', nullable: true },
								french: { type: 'string', nullable: true },
							},
						},
						type: { type: 'string', nullable: true },
						episodes: { type: 'integer', nullable: true },
						volumes: { type: 'integer', nullable: true },
						chapters: { type: 'integer', nullable: true },
						status: { type: 'string', nullable: true },
						aired: {
							type: 'object',
							nullable: true,
							properties: {
								text: { type: 'string' },
								from: { type: 'string', nullable: true },
								to: { type: 'string', nullable: true },
							},
						},
						published: {
							type: 'object',
							nullable: true,
							properties: {
								text: { type: 'string' },
								from: { type: 'string', nullable: true },
								to: { type: 'string', nullable: true },
							},
						},
						premiered: {
							type: 'object',
							nullable: true,
							properties: {
								year: { type: 'integer', nullable: true },
								season: { type: 'string', nullable: true },
							},
						},
						broadcast: { type: 'string', nullable: true },
						producers: {
							type: 'array',
							items: { $ref: 'myAnimeList.Producer' },
						},
						licensors: {
							type: 'array',
							items: { $ref: 'myAnimeList.Producer' },
						},
						studios: { type: 'array', items: { $ref: 'myAnimeList.Producer' } },
						authors: { type: 'array', items: { $ref: 'myAnimeList.Producer' } },
						source: { type: 'string', nullable: true },
						genres: { type: 'array', items: { $ref: 'myAnimeList.Producer' } },
						themes: { type: 'array', items: { $ref: 'myAnimeList.Producer' } },
						demographics: {
							type: 'array',
							items: { $ref: 'myAnimeList.Producer' },
						},
						serialization: {
							type: 'array',
							items: { $ref: 'myAnimeList.Producer' },
						},
						duration: {
							type: 'object',
							nullable: true,
							properties: {
								text: { type: 'string' },
								minutes: { type: 'integer', nullable: true },
							},
						},
						rating: {
							type: 'object',
							nullable: true,
							properties: {
								code: { type: 'string', nullable: true },
								text: { type: 'string' },
								isAdult: { type: 'boolean' },
							},
						},
						score: { type: 'number', nullable: true },
						scoredBy: { type: 'integer', nullable: true },
						rank: { type: 'integer', nullable: true },
						popularity: { type: 'integer', nullable: true },
						members: { type: 'integer', nullable: true },
						favorites: { type: 'integer', nullable: true },
						synopsis: { type: 'string', nullable: true },
						background: { type: 'string', nullable: true },
						imageUrl: { type: 'string', nullable: true },
						links: {
							type: 'object',
							properties: {
								official: {
									type: 'array',
									items: {
										type: 'object',
										properties: {
											name: { type: 'string' },
											url: { type: 'string' },
										},
									},
								},
								resources: {
									type: 'array',
									items: {
										type: 'object',
										properties: {
											name: { type: 'string' },
											url: { type: 'string' },
										},
									},
								},
							},
						},
						streaming: {
							type: 'array',
							items: {
								type: 'object',
								description:
									'Streaming availability. Platform name, kind and availability only.',
								properties: {
									name: { type: 'string' },
									kind: { type: 'string', nullable: true },
									available: {
										type: 'boolean',
										description:
											'Whether the offer is available in one region. Availability differs by region.',
									},
								},
							},
						},
						promoVideo: {
							type: 'object',
							nullable: true,
							properties: {
								title: { type: 'string' },
								url: { type: 'string' },
							},
						},
						related: {
							type: 'array',
							items: {
								type: 'object',
								properties: {
									relation: { type: 'string', nullable: true },
									mediaKind: { type: 'string', enum: ['anime', 'manga'] },
									id: { type: 'integer' },
									title: { type: 'string' },
									format: { type: 'string', nullable: true },
									url: { type: 'string' },
								},
							},
						},
						characters: {
							type: 'array',
							items: { $ref: 'myAnimeList.Character' },
						},
						staff: {
							type: 'array',
							description:
								'Staff preview (the full staff list is on the cast endpoint).',
							items: { $ref: 'myAnimeList.Staff' },
						},
						openingThemes: {
							type: 'array',
							items: { $ref: 'myAnimeList.OpeningTheme' },
						},
						endingThemes: {
							type: 'array',
							items: { $ref: 'myAnimeList.OpeningTheme' },
						},
						latestEpisodeVideos: {
							type: 'array',
							description:
								'The latest episode videos for the title, when it lists any. `episodeTitle` is null here because the preview includes only the episode number; the videos route fills it.',
							items: { $ref: 'myAnimeList.LatestEpisodeVideo' },
						},
						stacks: {
							type: 'array',
							items: {
								type: 'object',
								properties: {
									id: { type: 'integer' },
									title: { type: 'string' },
									author: { type: 'string', nullable: true },
									url: { type: 'string' },
									entries: { type: 'integer', nullable: true },
									restacks: { type: 'integer', nullable: true },
								},
							},
						},
					},
				},
			},
		},
	}),
	'myAnimeList.getAnimeEpisode': () => ({
		vendorId: 'myanimelist.anime.episode.get',
		method: 'GET',
		path: '/v1/myanimelist/anime/{id}/episodes/{number}',
		fields: [
			['id', 'path', 'id'],
			['number', 'path', 'number'],
		],
		input: {
			type: 'object',
			properties: {
				id: {
					anyOf: [
						{ type: 'integer', minimum: 1, maximum: 100000000 },
						{ type: 'string', pattern: '^\\d+$' },
					],
					description: 'MyAnimeList numeric id.',
				},
				number: {
					type: 'integer',
					minimum: 1,
					maximum: 100000,
					description: 'Episode number (1-based).',
				},
			},
			required: ['id', 'number'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found'],
					description:
						'`not_found` when the entity does not exist (a deleted title, an unknown id or user), not when a list is empty.',
				},
				animeId: { type: 'integer' },
				number: { type: 'integer' },
				episode: {
					type: 'object',
					nullable: true,
					properties: {
						number: { type: 'integer' },
						title: { type: 'string', nullable: true },
						titleRomaji: { type: 'string', nullable: true },
						titleJapanese: { type: 'string', nullable: true },
						aired: { type: 'string', nullable: true },
						synopsis: { type: 'string', nullable: true },
						characters: {
							type: 'array',
							items: {
								type: 'object',
								properties: {
									id: { type: 'integer' },
									name: { type: 'string' },
									role: { type: 'string', nullable: true },
									voiceActors: {
										type: 'array',
										items: {
											type: 'object',
											properties: {
												id: { type: 'integer' },
												name: { type: 'string' },
												language: { type: 'string' },
											},
										},
									},
								},
							},
						},
						discussionUrl: { type: 'string', nullable: true },
						url: { type: 'string' },
					},
				},
			},
		},
	}),
	'myAnimeList.getAnimeStatistics': () => ({
		vendorId: 'myanimelist.anime.statistics.get',
		method: 'GET',
		path: '/v1/myanimelist/anime/{id}/statistics',
		fields: [['id', 'path', 'id']],
		input: {
			type: 'object',
			properties: {
				id: {
					anyOf: [
						{ type: 'integer', minimum: 1, maximum: 100000000 },
						{ type: 'string', pattern: '^\\d+$' },
					],
					description: 'MyAnimeList numeric id.',
				},
			},
			required: ['id'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found'],
					description:
						'`not_found` when the entity does not exist (a deleted title, an unknown id or user), not when a list is empty.',
				},
				mediaKind: { type: 'string', enum: ['anime', 'manga'] },
				id: { type: 'integer' },
				counts: {
					type: 'object',
					properties: {
						watching: { type: 'integer', nullable: true },
						reading: { type: 'integer', nullable: true },
						completed: { type: 'integer', nullable: true },
						onHold: { type: 'integer', nullable: true },
						dropped: { type: 'integer', nullable: true },
						planned: { type: 'integer', nullable: true },
						total: { type: 'integer', nullable: true },
					},
				},
				scores: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							score: { type: 'integer' },
							percent: { type: 'number', nullable: true },
							votes: { type: 'integer', nullable: true },
						},
					},
				},
			},
		},
	}),
	'myAnimeList.getCharacter': () => ({
		vendorId: 'myanimelist.character.get',
		method: 'GET',
		path: '/v1/myanimelist/characters/{id}',
		fields: [['id', 'path', 'id']],
		input: {
			type: 'object',
			properties: {
				id: {
					anyOf: [
						{ type: 'integer', minimum: 1, maximum: 100000000 },
						{ type: 'string', pattern: '^\\d+$' },
					],
					description: 'MyAnimeList numeric id.',
				},
			},
			required: ['id'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found'],
					description:
						'`not_found` when the entity does not exist (a deleted title, an unknown id or user), not when a list is empty.',
				},
				character: {
					type: 'object',
					nullable: true,
					properties: {
						id: { type: 'integer' },
						name: { type: 'string' },
						nameNative: { type: 'string', nullable: true },
						url: { type: 'string' },
						imageUrl: { type: 'string', nullable: true },
						favorites: { type: 'integer', nullable: true },
						attributes: {
							type: 'object',
							additionalProperties: { type: 'string' },
						},
						description: { type: 'string', nullable: true },
						animeography: {
							type: 'array',
							items: {
								type: 'object',
								properties: {
									id: { type: 'integer' },
									title: { type: 'string' },
									role: { type: 'string', nullable: true },
									url: { type: 'string' },
								},
							},
						},
						mangaography: {
							type: 'array',
							items: {
								type: 'object',
								properties: {
									id: { type: 'integer' },
									title: { type: 'string' },
									role: { type: 'string', nullable: true },
									url: { type: 'string' },
								},
							},
						},
						voiceActors: {
							type: 'array',
							items: {
								type: 'object',
								properties: {
									id: { type: 'integer' },
									name: { type: 'string' },
									language: { type: 'string' },
									url: { type: 'string' },
								},
							},
						},
					},
				},
			},
		},
	}),
	'myAnimeList.getClub': () => ({
		vendorId: 'myanimelist.club.get',
		method: 'GET',
		path: '/v1/myanimelist/clubs/{id}',
		fields: [['id', 'path', 'id']],
		input: {
			type: 'object',
			properties: {
				id: {
					anyOf: [
						{ type: 'integer', minimum: 1, maximum: 100000000 },
						{ type: 'string', pattern: '^\\d+$' },
					],
					description: 'MyAnimeList numeric id.',
				},
			},
			required: ['id'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found'],
					description:
						'`not_found` when the entity does not exist (a deleted title, an unknown id or user), not when a list is empty.',
				},
				club: {
					type: 'object',
					nullable: true,
					properties: {
						id: { type: 'integer' },
						name: { type: 'string' },
						url: { type: 'string' },
						description: { type: 'string', nullable: true },
						memberCount: { type: 'integer', nullable: true },
						members: {
							type: 'array',
							items: {
								type: 'object',
								properties: {
									username: { type: 'string' },
									url: { type: 'string' },
									avatarUrl: { type: 'string', nullable: true },
								},
							},
						},
						pictures: {
							type: 'array',
							items: {
								type: 'object',
								properties: {
									url: { type: 'string' },
									comments: { type: 'integer', nullable: true },
								},
							},
						},
						pictureCount: { type: 'integer', nullable: true },
						topics: {
							type: 'array',
							items: {
								type: 'object',
								properties: {
									id: { type: 'integer' },
									title: { type: 'string' },
									url: { type: 'string' },
									author: { type: 'string', nullable: true },
									replies: { type: 'integer', nullable: true },
									lastPostAt: { type: 'string', nullable: true },
									lastPostBy: { type: 'string', nullable: true },
								},
							},
						},
						topicCount: { type: 'integer', nullable: true },
					},
				},
			},
		},
	}),
	'myAnimeList.getCompany': () => ({
		vendorId: 'myanimelist.company.get',
		method: 'GET',
		path: '/v1/myanimelist/companies/{id}',
		fields: [['id', 'path', 'id']],
		input: {
			type: 'object',
			properties: {
				id: {
					anyOf: [
						{ type: 'integer', minimum: 1, maximum: 100000000 },
						{ type: 'string', pattern: '^\\d+$' },
					],
					description: 'MyAnimeList numeric id.',
				},
			},
			required: ['id'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found'],
					description:
						'`not_found` when the entity does not exist (a deleted title, an unknown id or user), not when a list is empty.',
				},
				company: {
					type: 'object',
					nullable: true,
					properties: {
						id: { type: 'integer' },
						name: { type: 'string' },
						nameJapanese: { type: 'string', nullable: true },
						synonyms: { type: 'array', items: { type: 'string' } },
						established: { type: 'string', nullable: true },
						dissolved: { type: 'string', nullable: true },
						favorites: { type: 'integer', nullable: true },
						description: { type: 'string', nullable: true },
						links: {
							type: 'array',
							items: {
								type: 'object',
								properties: {
									name: { type: 'string' },
									url: { type: 'string' },
								},
							},
						},
						titles: { type: 'array', items: { $ref: 'myAnimeList.Title' } },
					},
				},
			},
		},
	}),
	'myAnimeList.getFeatured': () => ({
		vendorId: 'myanimelist.featured.get',
		method: 'GET',
		path: '/v1/myanimelist/featured/{id}',
		fields: [['id', 'path', 'id']],
		input: {
			type: 'object',
			properties: {
				id: {
					anyOf: [
						{ type: 'integer', minimum: 1, maximum: 100000000 },
						{ type: 'string', pattern: '^\\d+$' },
					],
					description: 'MyAnimeList numeric id.',
				},
			},
			required: ['id'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found'],
					description:
						'`not_found` when the entity does not exist (a deleted title, an unknown id or user), not when a list is empty.',
				},
				kind: { type: 'string', enum: ['news', 'featured'] },
				article: {
					type: 'object',
					nullable: true,
					properties: {
						id: { type: 'integer' },
						kind: { type: 'string', enum: ['news', 'featured'] },
						title: { type: 'string' },
						url: { type: 'string' },
						author: { type: 'string', nullable: true },
						publishedAt: {
							type: 'string',
							nullable: true,
							description:
								'Publication time (ISO-8601). For articles under about a day old the time is rounded, so the value is approximate (within about an hour).',
						},
						tags: { type: 'array', items: { type: 'string' } },
						relatedTitles: {
							type: 'array',
							items: {
								type: 'object',
								properties: {
									kind: { type: 'string', enum: ['anime', 'manga'] },
									id: { type: 'integer' },
									title: { type: 'string' },
									url: { type: 'string' },
								},
							},
						},
						body: { type: 'string', nullable: true },
						bodyHtml: { type: 'string', nullable: true },
						imageUrl: { type: 'string', nullable: true },
						comments: { type: 'integer', nullable: true },
						views: { type: 'integer', nullable: true },
					},
				},
			},
		},
	}),
	'myAnimeList.getForumTopic': () => ({
		vendorId: 'myanimelist.forum.topic.get',
		method: 'GET',
		path: '/v1/myanimelist/forum/topics/{id}',
		fields: [
			['id', 'path', 'id'],
			['cursor', 'query', 'cursor'],
		],
		input: {
			type: 'object',
			properties: {
				id: {
					anyOf: [
						{ type: 'integer', minimum: 1, maximum: 100000000 },
						{ type: 'string', pattern: '^\\d+$' },
					],
					description: 'MyAnimeList numeric id.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 512,
					description:
						'Pass `page.nextCursor` from the previous response to get the next page.',
				},
			},
			required: ['id'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found'],
					description:
						'`not_found` when the entity does not exist (a deleted title, an unknown id or user), not when a list is empty.',
				},
				topicId: { type: 'integer' },
				title: { type: 'string', nullable: true },
				board: { type: 'string', nullable: true },
				isLocked: { type: 'boolean' },
				posts: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							id: { type: 'integer' },
							number: { type: 'integer', nullable: true },
							author: { type: 'string' },
							authorUrl: { type: 'string' },
							postedAt: { type: 'string', nullable: true },
							body: { type: 'string' },
							bodyHtml: { type: 'string' },
						},
					},
				},
				page: { $ref: 'myAnimeList.Page' },
			},
		},
	}),
	'myAnimeList.getManga': () => ({
		vendorId: 'myanimelist.manga.get',
		method: 'GET',
		path: '/v1/myanimelist/manga/{id}',
		fields: [['id', 'path', 'id']],
		input: {
			type: 'object',
			properties: {
				id: {
					anyOf: [
						{ type: 'integer', minimum: 1, maximum: 100000000 },
						{ type: 'string', pattern: '^\\d+$' },
					],
					description: 'MyAnimeList numeric id.',
				},
			},
			required: ['id'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found'],
					description:
						'`not_found` when the entity does not exist (a deleted title, an unknown id or user), not when a list is empty.',
				},
				mediaKind: { type: 'string', enum: ['anime', 'manga'] },
				title: {
					type: 'object',
					nullable: true,
					properties: {
						id: { type: 'integer' },
						mediaKind: { type: 'string', enum: ['anime', 'manga'] },
						url: { type: 'string' },
						title: { type: 'string' },
						titleEnglish: { type: 'string', nullable: true },
						titleJapanese: { type: 'string', nullable: true },
						alternativeTitles: {
							type: 'object',
							properties: {
								english: { type: 'string', nullable: true },
								synonyms: { type: 'array', items: { type: 'string' } },
								german: { type: 'string', nullable: true },
								spanish: { type: 'string', nullable: true },
								french: { type: 'string', nullable: true },
							},
						},
						type: { type: 'string', nullable: true },
						episodes: { type: 'integer', nullable: true },
						volumes: { type: 'integer', nullable: true },
						chapters: { type: 'integer', nullable: true },
						status: { type: 'string', nullable: true },
						aired: {
							type: 'object',
							nullable: true,
							properties: {
								text: { type: 'string' },
								from: { type: 'string', nullable: true },
								to: { type: 'string', nullable: true },
							},
						},
						published: {
							type: 'object',
							nullable: true,
							properties: {
								text: { type: 'string' },
								from: { type: 'string', nullable: true },
								to: { type: 'string', nullable: true },
							},
						},
						premiered: {
							type: 'object',
							nullable: true,
							properties: {
								year: { type: 'integer', nullable: true },
								season: { type: 'string', nullable: true },
							},
						},
						broadcast: { type: 'string', nullable: true },
						producers: {
							type: 'array',
							items: { $ref: 'myAnimeList.Producer' },
						},
						licensors: {
							type: 'array',
							items: { $ref: 'myAnimeList.Producer' },
						},
						studios: { type: 'array', items: { $ref: 'myAnimeList.Producer' } },
						authors: { type: 'array', items: { $ref: 'myAnimeList.Producer' } },
						source: { type: 'string', nullable: true },
						genres: { type: 'array', items: { $ref: 'myAnimeList.Producer' } },
						themes: { type: 'array', items: { $ref: 'myAnimeList.Producer' } },
						demographics: {
							type: 'array',
							items: { $ref: 'myAnimeList.Producer' },
						},
						serialization: {
							type: 'array',
							items: { $ref: 'myAnimeList.Producer' },
						},
						duration: {
							type: 'object',
							nullable: true,
							properties: {
								text: { type: 'string' },
								minutes: { type: 'integer', nullable: true },
							},
						},
						rating: {
							type: 'object',
							nullable: true,
							properties: {
								code: { type: 'string', nullable: true },
								text: { type: 'string' },
								isAdult: { type: 'boolean' },
							},
						},
						score: { type: 'number', nullable: true },
						scoredBy: { type: 'integer', nullable: true },
						rank: { type: 'integer', nullable: true },
						popularity: { type: 'integer', nullable: true },
						members: { type: 'integer', nullable: true },
						favorites: { type: 'integer', nullable: true },
						synopsis: { type: 'string', nullable: true },
						background: { type: 'string', nullable: true },
						imageUrl: { type: 'string', nullable: true },
						links: {
							type: 'object',
							properties: {
								official: {
									type: 'array',
									items: {
										type: 'object',
										properties: {
											name: { type: 'string' },
											url: { type: 'string' },
										},
									},
								},
								resources: {
									type: 'array',
									items: {
										type: 'object',
										properties: {
											name: { type: 'string' },
											url: { type: 'string' },
										},
									},
								},
							},
						},
						streaming: {
							type: 'array',
							items: {
								type: 'object',
								description:
									'Streaming availability. Platform name, kind and availability only.',
								properties: {
									name: { type: 'string' },
									kind: { type: 'string', nullable: true },
									available: {
										type: 'boolean',
										description:
											'Whether the offer is available in one region. Availability differs by region.',
									},
								},
							},
						},
						promoVideo: {
							type: 'object',
							nullable: true,
							properties: {
								title: { type: 'string' },
								url: { type: 'string' },
							},
						},
						related: {
							type: 'array',
							items: {
								type: 'object',
								properties: {
									relation: { type: 'string', nullable: true },
									mediaKind: { type: 'string', enum: ['anime', 'manga'] },
									id: { type: 'integer' },
									title: { type: 'string' },
									format: { type: 'string', nullable: true },
									url: { type: 'string' },
								},
							},
						},
						characters: {
							type: 'array',
							items: { $ref: 'myAnimeList.Character' },
						},
						staff: {
							type: 'array',
							description:
								'Staff preview (the full staff list is on the cast endpoint).',
							items: { $ref: 'myAnimeList.Staff' },
						},
						openingThemes: {
							type: 'array',
							items: { $ref: 'myAnimeList.OpeningTheme' },
						},
						endingThemes: {
							type: 'array',
							items: { $ref: 'myAnimeList.OpeningTheme' },
						},
						latestEpisodeVideos: {
							type: 'array',
							description:
								'The latest episode videos for the title, when it lists any. `episodeTitle` is null here because the preview includes only the episode number; the videos route fills it.',
							items: { $ref: 'myAnimeList.LatestEpisodeVideo' },
						},
						stacks: {
							type: 'array',
							items: {
								type: 'object',
								properties: {
									id: { type: 'integer' },
									title: { type: 'string' },
									author: { type: 'string', nullable: true },
									url: { type: 'string' },
									entries: { type: 'integer', nullable: true },
									restacks: { type: 'integer', nullable: true },
								},
							},
						},
					},
				},
			},
		},
	}),
	'myAnimeList.getMangaStatistics': () => ({
		vendorId: 'myanimelist.manga.statistics.get',
		method: 'GET',
		path: '/v1/myanimelist/manga/{id}/statistics',
		fields: [['id', 'path', 'id']],
		input: {
			type: 'object',
			properties: {
				id: {
					anyOf: [
						{ type: 'integer', minimum: 1, maximum: 100000000 },
						{ type: 'string', pattern: '^\\d+$' },
					],
					description: 'MyAnimeList numeric id.',
				},
			},
			required: ['id'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found'],
					description:
						'`not_found` when the entity does not exist (a deleted title, an unknown id or user), not when a list is empty.',
				},
				mediaKind: { type: 'string', enum: ['anime', 'manga'] },
				id: { type: 'integer' },
				counts: {
					type: 'object',
					properties: {
						watching: { type: 'integer', nullable: true },
						reading: { type: 'integer', nullable: true },
						completed: { type: 'integer', nullable: true },
						onHold: { type: 'integer', nullable: true },
						dropped: { type: 'integer', nullable: true },
						planned: { type: 'integer', nullable: true },
						total: { type: 'integer', nullable: true },
					},
				},
				scores: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							score: { type: 'integer' },
							percent: { type: 'number', nullable: true },
							votes: { type: 'integer', nullable: true },
						},
					},
				},
			},
		},
	}),
	'myAnimeList.getNews': () => ({
		vendorId: 'myanimelist.news.get',
		method: 'GET',
		path: '/v1/myanimelist/news/{id}',
		fields: [['id', 'path', 'id']],
		input: {
			type: 'object',
			properties: {
				id: {
					anyOf: [
						{ type: 'integer', minimum: 1, maximum: 100000000 },
						{ type: 'string', pattern: '^\\d+$' },
					],
					description: 'MyAnimeList numeric id.',
				},
			},
			required: ['id'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found'],
					description:
						'`not_found` when the entity does not exist (a deleted title, an unknown id or user), not when a list is empty.',
				},
				kind: { type: 'string', enum: ['news', 'featured'] },
				article: {
					type: 'object',
					nullable: true,
					properties: {
						id: { type: 'integer' },
						kind: { type: 'string', enum: ['news', 'featured'] },
						title: { type: 'string' },
						url: { type: 'string' },
						author: { type: 'string', nullable: true },
						publishedAt: {
							type: 'string',
							nullable: true,
							description:
								'Publication time (ISO-8601). For articles under about a day old the time is rounded, so the value is approximate (within about an hour).',
						},
						tags: { type: 'array', items: { type: 'string' } },
						relatedTitles: {
							type: 'array',
							items: {
								type: 'object',
								properties: {
									kind: { type: 'string', enum: ['anime', 'manga'] },
									id: { type: 'integer' },
									title: { type: 'string' },
									url: { type: 'string' },
								},
							},
						},
						body: { type: 'string', nullable: true },
						bodyHtml: { type: 'string', nullable: true },
						imageUrl: { type: 'string', nullable: true },
						comments: { type: 'integer', nullable: true },
						views: { type: 'integer', nullable: true },
					},
				},
			},
		},
	}),
	'myAnimeList.getPerson': () => ({
		vendorId: 'myanimelist.person.get',
		method: 'GET',
		path: '/v1/myanimelist/people/{id}',
		fields: [['id', 'path', 'id']],
		input: {
			type: 'object',
			properties: {
				id: {
					anyOf: [
						{ type: 'integer', minimum: 1, maximum: 100000000 },
						{ type: 'string', pattern: '^\\d+$' },
					],
					description: 'MyAnimeList numeric id.',
				},
			},
			required: ['id'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found'],
					description:
						'`not_found` when the entity does not exist (a deleted title, an unknown id or user), not when a list is empty.',
				},
				person: {
					type: 'object',
					nullable: true,
					properties: {
						id: { type: 'integer' },
						name: { type: 'string' },
						url: { type: 'string' },
						imageUrl: { type: 'string', nullable: true },
						givenName: { type: 'string', nullable: true },
						familyName: { type: 'string', nullable: true },
						alternateNames: { type: 'array', items: { type: 'string' } },
						birthday: { type: 'string', nullable: true },
						website: { type: 'string', nullable: true },
						favorites: { type: 'integer', nullable: true },
						more: { type: 'object', additionalProperties: { type: 'string' } },
						about: { type: 'string', nullable: true },
						voiceRoles: {
							type: 'array',
							items: {
								type: 'object',
								properties: {
									anime: {
										type: 'object',
										properties: {
											id: { type: 'integer' },
											title: { type: 'string' },
											url: { type: 'string' },
										},
									},
									character: {
										type: 'object',
										properties: {
											id: { type: 'integer' },
											name: { type: 'string' },
											url: { type: 'string' },
										},
									},
									role: { type: 'string', nullable: true },
								},
							},
						},
						staffPositions: {
							type: 'array',
							items: {
								type: 'object',
								properties: {
									anime: {
										type: 'object',
										properties: {
											id: { type: 'integer' },
											title: { type: 'string' },
											url: { type: 'string' },
										},
									},
									position: { type: 'string' },
								},
							},
						},
						publishedWorks: {
							type: 'array',
							items: {
								type: 'object',
								properties: {
									manga: {
										type: 'object',
										properties: {
											id: { type: 'integer' },
											title: { type: 'string' },
											url: { type: 'string' },
										},
									},
									position: { type: 'string' },
								},
							},
						},
					},
				},
			},
		},
	}),
	'myAnimeList.getSeason': () => ({
		vendorId: 'myanimelist.season.get',
		method: 'GET',
		path: '/v1/myanimelist/seasons/{year}/{season}',
		fields: [
			['year', 'path', 'year'],
			['season', 'path', 'season'],
		],
		input: {
			type: 'object',
			properties: {
				year: {
					type: 'integer',
					minimum: 1917,
					maximum: 2100,
					description:
						'Season year, e.g. `2018`. A season with no titles is still `found` with an empty list; only a year with no season data answers `not_found`.',
				},
				season: {
					type: 'string',
					enum: ['winter', 'spring', 'summer', 'fall'],
					description: 'Season name: `winter`, `spring`, `summer` or `fall`.',
				},
			},
			required: ['season', 'year'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found'],
					description:
						'`not_found` when the entity does not exist (a deleted title, an unknown id or user), not when a list is empty.',
				},
				year: { type: 'integer' },
				season: {
					type: 'string',
					enum: ['winter', 'spring', 'summer', 'fall'],
				},
				titles: { type: 'array', items: { $ref: 'myAnimeList.Title' } },
			},
		},
	}),
	'myAnimeList.getStack': () => ({
		vendorId: 'myanimelist.stack.get',
		method: 'GET',
		path: '/v1/myanimelist/stacks/{id}',
		fields: [['id', 'path', 'id']],
		input: {
			type: 'object',
			properties: {
				id: {
					anyOf: [
						{ type: 'integer', minimum: 1, maximum: 100000000 },
						{ type: 'string', pattern: '^\\d+$' },
					],
					description: 'MyAnimeList numeric id.',
				},
			},
			required: ['id'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found'],
					description:
						'`not_found` when the entity does not exist (a deleted title, an unknown id or user), not when a list is empty.',
				},
				stack: {
					type: 'object',
					nullable: true,
					properties: {
						id: { type: 'integer' },
						title: { type: 'string' },
						url: { type: 'string' },
						description: { type: 'string', nullable: true },
						kind: { type: 'string', nullable: true },
						isSpoiler: { type: 'boolean' },
						author: { type: 'string', nullable: true },
						createdAt: { type: 'string', nullable: true },
						updatedAt: { type: 'string', nullable: true },
						restacks: { type: 'integer', nullable: true },
						entries: { type: 'array', items: { $ref: 'myAnimeList.Title' } },
					},
				},
			},
		},
	}),
	'myAnimeList.getUser': () => ({
		vendorId: 'myanimelist.user.get',
		method: 'GET',
		path: '/v1/myanimelist/users/{username}',
		fields: [['username', 'path', 'username']],
		input: {
			type: 'object',
			properties: {
				username: {
					type: 'string',
					minLength: 2,
					maxLength: 32,
					pattern: '^[A-Za-z0-9_-]+$',
					description: 'Public MyAnimeList member name, e.g. `TheLlama`.',
				},
			},
			required: ['username'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found'],
					description:
						'`not_found` when the entity does not exist (a deleted title, an unknown id or user), not when a list is empty.',
				},
				user: {
					type: 'object',
					nullable: true,
					properties: {
						username: { type: 'string' },
						url: { type: 'string' },
						lastOnline: { type: 'string', nullable: true },
						joined: { type: 'string', nullable: true },
						gender: { type: 'string', nullable: true },
						birthday: { type: 'string', nullable: true },
						location: { type: 'string', nullable: true },
						counts: {
							type: 'object',
							properties: {
								forumPosts: { type: 'integer', nullable: true },
								reviews: { type: 'integer', nullable: true },
								recommendations: { type: 'integer', nullable: true },
								stacks: { type: 'integer', nullable: true },
								blogPosts: { type: 'integer', nullable: true },
								clubs: { type: 'integer', nullable: true },
							},
						},
						animeStats: { $ref: 'myAnimeList.AnimeStat', nullable: true },
						mangaStats: { $ref: 'myAnimeList.AnimeStat', nullable: true },
						favorites: {
							type: 'object',
							properties: {
								anime: { type: 'array', items: { $ref: 'myAnimeList.Anime' } },
								manga: { type: 'array', items: { $ref: 'myAnimeList.Anime' } },
								characters: {
									type: 'array',
									items: { $ref: 'myAnimeList.Anime' },
								},
								people: { type: 'array', items: { $ref: 'myAnimeList.Anime' } },
							},
						},
						recentUpdates: {
							type: 'object',
							properties: {
								anime: { type: 'array', items: { $ref: 'myAnimeList.Anime2' } },
								manga: { type: 'array', items: { $ref: 'myAnimeList.Anime2' } },
							},
						},
					},
				},
			},
		},
	}),
	'myAnimeList.listAnimeCharacters': () => ({
		vendorId: 'myanimelist.anime.characters.list',
		method: 'GET',
		path: '/v1/myanimelist/anime/{id}/characters',
		fields: [['id', 'path', 'id']],
		input: {
			type: 'object',
			properties: {
				id: {
					anyOf: [
						{ type: 'integer', minimum: 1, maximum: 100000000 },
						{ type: 'string', pattern: '^\\d+$' },
					],
					description: 'MyAnimeList numeric id.',
				},
			},
			required: ['id'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found'],
					description:
						'`not_found` when the entity does not exist (a deleted title, an unknown id or user), not when a list is empty.',
				},
				mediaKind: { type: 'string', enum: ['anime', 'manga'] },
				id: { type: 'integer' },
				characters: { type: 'array', items: { $ref: 'myAnimeList.Character' } },
				staff: { type: 'array', items: { $ref: 'myAnimeList.Staff' } },
			},
		},
	}),
	'myAnimeList.listAnimeEpisodes': () => ({
		vendorId: 'myanimelist.anime.episodes.list',
		method: 'GET',
		path: '/v1/myanimelist/anime/{id}/episodes',
		fields: [
			['id', 'path', 'id'],
			['cursor', 'query', 'cursor'],
		],
		input: {
			type: 'object',
			properties: {
				id: {
					anyOf: [
						{ type: 'integer', minimum: 1, maximum: 100000000 },
						{ type: 'string', pattern: '^\\d+$' },
					],
					description: 'MyAnimeList numeric id.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 512,
					description:
						'Pass `page.nextCursor` from the previous response to get the next page.',
				},
			},
			required: ['id'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found'],
					description:
						'`not_found` when the entity does not exist (a deleted title, an unknown id or user), not when a list is empty.',
				},
				animeId: { type: 'integer' },
				episodes: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							number: { type: 'integer' },
							title: { type: 'string', nullable: true },
							titleRomaji: { type: 'string', nullable: true },
							titleJapanese: { type: 'string', nullable: true },
							aired: { type: 'string', nullable: true },
							rating: { type: 'number', nullable: true },
							isFiller: { type: 'boolean' },
							isRecap: { type: 'boolean' },
							forumTopicId: { type: 'integer', nullable: true },
							forumUrl: { type: 'string', nullable: true },
							forumReplies: { type: 'integer', nullable: true },
							url: { type: 'string' },
						},
					},
				},
				page: { $ref: 'myAnimeList.Page' },
			},
		},
	}),
	'myAnimeList.listAnimePictures': () => ({
		vendorId: 'myanimelist.anime.pictures.list',
		method: 'GET',
		path: '/v1/myanimelist/anime/{id}/pictures',
		fields: [['id', 'path', 'id']],
		input: {
			type: 'object',
			properties: {
				id: {
					anyOf: [
						{ type: 'integer', minimum: 1, maximum: 100000000 },
						{ type: 'string', pattern: '^\\d+$' },
					],
					description: 'MyAnimeList numeric id.',
				},
			},
			required: ['id'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found'],
					description:
						'`not_found` when the entity does not exist (a deleted title, an unknown id or user), not when a list is empty.',
				},
				mediaKind: { type: 'string', enum: ['anime', 'manga'] },
				id: { type: 'integer' },
				pictures: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							url: { type: 'string' },
							alt: { type: 'string', nullable: true },
						},
					},
				},
			},
		},
	}),
	'myAnimeList.listAnimeRecommendations': () => ({
		vendorId: 'myanimelist.anime.recommendations.list',
		method: 'GET',
		path: '/v1/myanimelist/anime/{id}/recommendations',
		fields: [['id', 'path', 'id']],
		input: {
			type: 'object',
			properties: {
				id: {
					anyOf: [
						{ type: 'integer', minimum: 1, maximum: 100000000 },
						{ type: 'string', pattern: '^\\d+$' },
					],
					description: 'MyAnimeList numeric id.',
				},
			},
			required: ['id'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found'],
					description:
						'`not_found` when the entity does not exist (a deleted title, an unknown id or user), not when a list is empty.',
				},
				mediaKind: { type: 'string', enum: ['anime', 'manga'] },
				id: { type: 'integer' },
				recommendations: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							id: { type: 'integer' },
							mediaKind: { type: 'string', enum: ['anime', 'manga'] },
							title: { type: 'string' },
							url: { type: 'string' },
							recommendedBy: { type: 'integer', nullable: true },
							permalink: { type: 'string', nullable: true },
							items: {
								type: 'array',
								items: {
									type: 'object',
									properties: {
										text: { type: 'string' },
										username: { type: 'string', nullable: true },
									},
								},
							},
						},
					},
				},
			},
		},
	}),
	'myAnimeList.listAnimeReviews': () => ({
		vendorId: 'myanimelist.anime.reviews.list',
		method: 'GET',
		path: '/v1/myanimelist/anime/{id}/reviews',
		fields: [
			['id', 'path', 'id'],
			['sort', 'query', 'sort'],
			['includeSpoilers', 'query', 'includeSpoilers'],
			['includePreliminary', 'query', 'includePreliminary'],
			['cursor', 'query', 'cursor'],
			['labels', 'query', 'labels'],
		],
		input: {
			type: 'object',
			properties: {
				id: {
					anyOf: [
						{ type: 'integer', minimum: 1, maximum: 100000000 },
						{ type: 'string', pattern: '^\\d+$' },
					],
					description: 'MyAnimeList numeric id.',
				},
				sort: {
					type: 'string',
					enum: ['suggested', 'newest', 'mostvoted'],
					description:
						'Review order: `suggested` (default), `newest` or `mostvoted`.',
				},
				includeSpoilers: {
					type: 'boolean',
					description: 'Include spoiler-tagged reviews. Default: false.',
				},
				includePreliminary: {
					type: 'boolean',
					description: 'Include preliminary reviews. Default: false.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 512,
					description:
						'Pass `page.nextCursor` from the previous response to get the next page.',
				},
				labels: {
					type: 'boolean',
					description:
						'Free AI labels on each row of the list, on by default. Each row gets `labels`: `question`, `complaint`, `purchaseIntent` and `sponsored` (true or false) and `sentiment` (`positive`, `neutral` or `negative`). Labels are model estimates and are never charged. Labels already made come back at once; the answer waits up to 0.7 seconds for new ones, and a row not labelled by then has `labels: null` and is labelled for your next call. Pass `true` to wait up to 2.5 seconds, or `false` to leave them out.',
				},
			},
			required: ['id'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found'],
					description:
						'`not_found` when the entity does not exist (a deleted title, an unknown id or user), not when a list is empty.',
				},
				mediaKind: { type: 'string', enum: ['anime', 'manga'] },
				id: { type: 'integer' },
				reviews: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							reviewer: { type: 'string' },
							postedAt: { type: 'string', nullable: true },
							tags: { type: 'array', items: { type: 'string' } },
							rating: { type: 'integer', nullable: true },
							reactions: { $ref: 'myAnimeList.Reaction' },
							helpfulCount: { type: 'integer', nullable: true },
							title: {
								$ref: 'myAnimeList.Title2',
								nullable: true,
								description:
									"Reviewed title on a user's review list; null on a title's review list.",
							},
							text: { type: 'string' },
							permalink: { type: 'string', nullable: true },
							labels: {
								type: 'object',
								nullable: true,
								description:
									"Free AI labels for this row, estimated by a model. `null` when the row couldn't be labelled in time (it's usually labelled by your next call); absent when labels are off.",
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
									sentiment: {
										type: 'string',
										enum: ['positive', 'neutral', 'negative'],
									},
								},
							},
						},
					},
				},
				page: { $ref: 'myAnimeList.Page' },
			},
		},
	}),
	'myAnimeList.listAnimeVideos': () => ({
		vendorId: 'myanimelist.anime.videos.list',
		method: 'GET',
		path: '/v1/myanimelist/anime/{id}/videos',
		fields: [
			['id', 'path', 'id'],
			['cursor', 'query', 'cursor'],
		],
		input: {
			type: 'object',
			properties: {
				id: {
					anyOf: [
						{ type: 'integer', minimum: 1, maximum: 100000000 },
						{ type: 'string', pattern: '^\\d+$' },
					],
					description: 'MyAnimeList numeric id.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 512,
					description:
						'Pass `page.nextCursor` from the previous response to get the next page.',
				},
			},
			required: ['id'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found'],
					description:
						'`not_found` when the entity does not exist (a deleted title, an unknown id or user), not when a list is empty.',
				},
				animeId: { type: 'integer' },
				videos: {
					type: 'array',
					items: { $ref: 'myAnimeList.LatestEpisodeVideo' },
				},
				page: { $ref: 'myAnimeList.Page' },
			},
		},
	}),
	'myAnimeList.listFeatured': () => ({
		vendorId: 'myanimelist.featured.list',
		method: 'GET',
		path: '/v1/myanimelist/featured',
		fields: [['cursor', 'query', 'cursor']],
		input: {
			type: 'object',
			properties: {
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 512,
					description:
						'Pass `page.nextCursor` from the previous response to get the next page.',
				},
			},
			required: [],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found'],
					description:
						'`not_found` when the entity does not exist (a deleted title, an unknown id or user), not when a list is empty.',
				},
				kind: { type: 'string', enum: ['news', 'featured'] },
				items: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							id: { type: 'integer' },
							kind: { type: 'string', enum: ['news', 'featured'] },
							title: { type: 'string' },
							url: { type: 'string' },
							summary: { type: 'string', nullable: true },
							imageUrl: { type: 'string', nullable: true },
							author: { type: 'string', nullable: true },
							publishedAt: {
								type: 'string',
								nullable: true,
								description:
									'Publication time (ISO-8601). For articles under about a day old the time is rounded, so the value is approximate (within about an hour).',
							},
							tags: { type: 'array', items: { type: 'string' } },
							comments: { type: 'integer', nullable: true },
							views: { type: 'integer', nullable: true },
						},
					},
				},
				page: { $ref: 'myAnimeList.Page' },
			},
		},
	}),
	'myAnimeList.listGenreTitles': () => ({
		vendorId: 'myanimelist.genre.titles.list',
		method: 'GET',
		path: '/v1/myanimelist/genres/{id}/titles',
		fields: [
			['id', 'path', 'id'],
			['kind', 'query', 'kind'],
			['cursor', 'query', 'cursor'],
		],
		input: {
			type: 'object',
			properties: {
				id: {
					anyOf: [
						{ type: 'integer', minimum: 1, maximum: 100000000 },
						{ type: 'string', pattern: '^\\d+$' },
					],
					description: 'MyAnimeList numeric id.',
				},
				kind: {
					type: 'string',
					enum: ['anime', 'manga'],
					description: '`anime` or `manga`.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 512,
					description:
						'Pass `page.nextCursor` from the previous response to get the next page.',
				},
			},
			required: ['id', 'kind'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found'],
					description:
						'`not_found` when the entity does not exist (a deleted title, an unknown id or user), not when a list is empty.',
				},
				kind: { type: 'string', enum: ['anime', 'manga'] },
				genreId: { type: 'integer' },
				titles: { type: 'array', items: { $ref: 'myAnimeList.Title' } },
				page: { $ref: 'myAnimeList.Page' },
			},
		},
	}),
	'myAnimeList.listMangaCharacters': () => ({
		vendorId: 'myanimelist.manga.characters.list',
		method: 'GET',
		path: '/v1/myanimelist/manga/{id}/characters',
		fields: [['id', 'path', 'id']],
		input: {
			type: 'object',
			properties: {
				id: {
					anyOf: [
						{ type: 'integer', minimum: 1, maximum: 100000000 },
						{ type: 'string', pattern: '^\\d+$' },
					],
					description: 'MyAnimeList numeric id.',
				},
			},
			required: ['id'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found'],
					description:
						'`not_found` when the entity does not exist (a deleted title, an unknown id or user), not when a list is empty.',
				},
				mediaKind: { type: 'string', enum: ['anime', 'manga'] },
				id: { type: 'integer' },
				characters: { type: 'array', items: { $ref: 'myAnimeList.Character' } },
				staff: { type: 'array', items: { $ref: 'myAnimeList.Staff' } },
			},
		},
	}),
	'myAnimeList.listMangaPictures': () => ({
		vendorId: 'myanimelist.manga.pictures.list',
		method: 'GET',
		path: '/v1/myanimelist/manga/{id}/pictures',
		fields: [['id', 'path', 'id']],
		input: {
			type: 'object',
			properties: {
				id: {
					anyOf: [
						{ type: 'integer', minimum: 1, maximum: 100000000 },
						{ type: 'string', pattern: '^\\d+$' },
					],
					description: 'MyAnimeList numeric id.',
				},
			},
			required: ['id'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found'],
					description:
						'`not_found` when the entity does not exist (a deleted title, an unknown id or user), not when a list is empty.',
				},
				mediaKind: { type: 'string', enum: ['anime', 'manga'] },
				id: { type: 'integer' },
				pictures: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							url: { type: 'string' },
							alt: { type: 'string', nullable: true },
						},
					},
				},
			},
		},
	}),
	'myAnimeList.listMangaRecommendations': () => ({
		vendorId: 'myanimelist.manga.recommendations.list',
		method: 'GET',
		path: '/v1/myanimelist/manga/{id}/recommendations',
		fields: [['id', 'path', 'id']],
		input: {
			type: 'object',
			properties: {
				id: {
					anyOf: [
						{ type: 'integer', minimum: 1, maximum: 100000000 },
						{ type: 'string', pattern: '^\\d+$' },
					],
					description: 'MyAnimeList numeric id.',
				},
			},
			required: ['id'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found'],
					description:
						'`not_found` when the entity does not exist (a deleted title, an unknown id or user), not when a list is empty.',
				},
				mediaKind: { type: 'string', enum: ['anime', 'manga'] },
				id: { type: 'integer' },
				recommendations: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							id: { type: 'integer' },
							mediaKind: { type: 'string', enum: ['anime', 'manga'] },
							title: { type: 'string' },
							url: { type: 'string' },
							recommendedBy: { type: 'integer', nullable: true },
							permalink: { type: 'string', nullable: true },
							items: {
								type: 'array',
								items: {
									type: 'object',
									properties: {
										text: { type: 'string' },
										username: { type: 'string', nullable: true },
									},
								},
							},
						},
					},
				},
			},
		},
	}),
	'myAnimeList.listMangaReviews': () => ({
		vendorId: 'myanimelist.manga.reviews.list',
		method: 'GET',
		path: '/v1/myanimelist/manga/{id}/reviews',
		fields: [
			['id', 'path', 'id'],
			['sort', 'query', 'sort'],
			['includeSpoilers', 'query', 'includeSpoilers'],
			['includePreliminary', 'query', 'includePreliminary'],
			['cursor', 'query', 'cursor'],
			['labels', 'query', 'labels'],
		],
		input: {
			type: 'object',
			properties: {
				id: {
					anyOf: [
						{ type: 'integer', minimum: 1, maximum: 100000000 },
						{ type: 'string', pattern: '^\\d+$' },
					],
					description: 'MyAnimeList numeric id.',
				},
				sort: {
					type: 'string',
					enum: ['suggested', 'newest', 'mostvoted'],
					description:
						'Review order: `suggested` (default), `newest` or `mostvoted`.',
				},
				includeSpoilers: {
					type: 'boolean',
					description: 'Include spoiler-tagged reviews. Default: false.',
				},
				includePreliminary: {
					type: 'boolean',
					description: 'Include preliminary reviews. Default: false.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 512,
					description:
						'Pass `page.nextCursor` from the previous response to get the next page.',
				},
				labels: {
					type: 'boolean',
					description:
						'Free AI labels on each row of the list, on by default. Each row gets `labels`: `question`, `complaint`, `purchaseIntent` and `sponsored` (true or false) and `sentiment` (`positive`, `neutral` or `negative`). Labels are model estimates and are never charged. Labels already made come back at once; the answer waits up to 0.7 seconds for new ones, and a row not labelled by then has `labels: null` and is labelled for your next call. Pass `true` to wait up to 2.5 seconds, or `false` to leave them out.',
				},
			},
			required: ['id'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found'],
					description:
						'`not_found` when the entity does not exist (a deleted title, an unknown id or user), not when a list is empty.',
				},
				mediaKind: { type: 'string', enum: ['anime', 'manga'] },
				id: { type: 'integer' },
				reviews: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							reviewer: { type: 'string' },
							postedAt: { type: 'string', nullable: true },
							tags: { type: 'array', items: { type: 'string' } },
							rating: { type: 'integer', nullable: true },
							reactions: { $ref: 'myAnimeList.Reaction' },
							helpfulCount: { type: 'integer', nullable: true },
							title: {
								$ref: 'myAnimeList.Title2',
								nullable: true,
								description:
									"Reviewed title on a user's review list; null on a title's review list.",
							},
							text: { type: 'string' },
							permalink: { type: 'string', nullable: true },
							labels: {
								type: 'object',
								nullable: true,
								description:
									"Free AI labels for this row, estimated by a model. `null` when the row couldn't be labelled in time (it's usually labelled by your next call); absent when labels are off.",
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
									sentiment: {
										type: 'string',
										enum: ['positive', 'neutral', 'negative'],
									},
								},
							},
						},
					},
				},
				page: { $ref: 'myAnimeList.Page' },
			},
		},
	}),
	'myAnimeList.listNews': () => ({
		vendorId: 'myanimelist.news.list',
		method: 'GET',
		path: '/v1/myanimelist/news',
		fields: [['cursor', 'query', 'cursor']],
		input: {
			type: 'object',
			properties: {
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 512,
					description:
						'Pass `page.nextCursor` from the previous response to get the next page.',
				},
			},
			required: [],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found'],
					description:
						'`not_found` when the entity does not exist (a deleted title, an unknown id or user), not when a list is empty.',
				},
				kind: { type: 'string', enum: ['news', 'featured'] },
				items: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							id: { type: 'integer' },
							kind: { type: 'string', enum: ['news', 'featured'] },
							title: { type: 'string' },
							url: { type: 'string' },
							summary: { type: 'string', nullable: true },
							imageUrl: { type: 'string', nullable: true },
							author: { type: 'string', nullable: true },
							publishedAt: {
								type: 'string',
								nullable: true,
								description:
									'Publication time (ISO-8601). For articles under about a day old the time is rounded, so the value is approximate (within about an hour).',
							},
							tags: { type: 'array', items: { type: 'string' } },
							comments: { type: 'integer', nullable: true },
							views: { type: 'integer', nullable: true },
						},
					},
				},
				page: { $ref: 'myAnimeList.Page' },
			},
		},
	}),
	'myAnimeList.listSeasons': () => ({
		vendorId: 'myanimelist.seasons.list',
		method: 'GET',
		path: '/v1/myanimelist/seasons',
		fields: [['view', 'query', 'view']],
		input: {
			type: 'object',
			properties: {
				view: {
					type: 'string',
					enum: ['archive', 'later'],
					description:
						'`archive` (the season index, default) or `later` (announced upcoming titles).',
				},
			},
			required: [],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found'],
					description:
						'`not_found` when the entity does not exist (a deleted title, an unknown id or user), not when a list is empty.',
				},
				view: { type: 'string', enum: ['archive', 'later'] },
				seasons: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							year: { type: 'integer' },
							season: {
								type: 'string',
								enum: ['winter', 'spring', 'summer', 'fall'],
							},
							url: { type: 'string' },
						},
					},
				},
				titles: { type: 'array', items: { $ref: 'myAnimeList.Title' } },
			},
		},
	}),
	'myAnimeList.listTop': () => ({
		vendorId: 'myanimelist.top.list',
		method: 'GET',
		path: '/v1/myanimelist/top',
		fields: [
			['kind', 'query', 'kind'],
			['type', 'query', 'type'],
			['cursor', 'query', 'cursor'],
		],
		input: {
			type: 'object',
			properties: {
				kind: {
					type: 'string',
					enum: ['anime', 'manga'],
					description: '`anime` or `manga`.',
				},
				type: {
					type: 'string',
					enum: [
						'airing',
						'upcoming',
						'tv',
						'movie',
						'ova',
						'ona',
						'special',
						'bypopularity',
						'favorite',
						'manga',
						'novels',
						'oneshots',
						'doujin',
						'manhwa',
						'manhua',
					],
					description:
						'Ranking type; omit for the overall ranking of the kind.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 512,
					description:
						'Pass `page.nextCursor` from the previous response to get the next page.',
				},
			},
			required: ['kind'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found'],
					description:
						'`not_found` when the entity does not exist (a deleted title, an unknown id or user), not when a list is empty.',
				},
				kind: { type: 'string', enum: ['anime', 'manga'] },
				type: { type: 'string', nullable: true },
				results: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							rank: { type: 'integer', nullable: true },
							id: { type: 'integer' },
							title: { type: 'string' },
							url: { type: 'string' },
							imageUrl: { type: 'string', nullable: true },
							mediaType: { type: 'string', nullable: true },
							episodes: { type: 'integer', nullable: true },
							volumes: { type: 'integer', nullable: true },
							aired: { type: 'string', nullable: true },
							members: { type: 'integer', nullable: true },
							score: { type: 'number', nullable: true },
						},
					},
				},
				page: { $ref: 'myAnimeList.Page' },
			},
		},
	}),
	'myAnimeList.listUserActivity': () => ({
		vendorId: 'myanimelist.user.activity.list',
		method: 'GET',
		path: '/v1/myanimelist/users/{username}/activity',
		fields: [
			['username', 'path', 'username'],
			['kind', 'query', 'kind'],
		],
		input: {
			type: 'object',
			properties: {
				username: {
					type: 'string',
					minLength: 2,
					maxLength: 32,
					pattern: '^[A-Za-z0-9_-]+$',
					description: 'Public MyAnimeList member name, e.g. `TheLlama`.',
				},
				kind: {
					type: 'string',
					enum: ['anime', 'episode', 'manga'],
					description:
						'Kind: `anime` (list updates), `episode` (episode updates) or `manga`. Default: `anime`.',
				},
			},
			required: ['username'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found'],
					description:
						'`not_found` when the entity does not exist (a deleted title, an unknown id or user), not when a list is empty.',
				},
				username: { type: 'string' },
				kind: {
					type: 'string',
					enum: ['anime', 'episode', 'manga'],
					description:
						'Kind: `anime` (list updates), `episode` (episode updates) or `manga`.',
				},
				entries: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							title: { type: 'string' },
							url: { type: 'string' },
							description: { type: 'string', nullable: true },
							mediaType: { type: 'string', nullable: true },
							status: { type: 'string', nullable: true },
							progress: { type: 'integer', nullable: true },
							total: { type: 'integer', nullable: true },
							publishedAt: { type: 'string', nullable: true },
						},
					},
				},
			},
		},
	}),
	'myAnimeList.listUserAnimeList': () => ({
		vendorId: 'myanimelist.user.anime_list.list',
		method: 'GET',
		path: '/v1/myanimelist/users/{username}/anime-list',
		fields: [
			['username', 'path', 'username'],
			['status', 'query', 'status'],
			['cursor', 'query', 'cursor'],
		],
		input: {
			type: 'object',
			properties: {
				username: {
					type: 'string',
					minLength: 2,
					maxLength: 32,
					pattern: '^[A-Za-z0-9_-]+$',
					description: 'Public MyAnimeList member name, e.g. `TheLlama`.',
				},
				status: {
					type: 'integer',
					description:
						'List status filter: 1 watching/reading, 2 completed, 3 on hold, 4 dropped, 6 planned, 7 all. Default: 7.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 512,
					description:
						'Pass `page.nextCursor` from the previous response to get the next page.',
				},
			},
			required: ['username'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found'],
					description:
						'`not_found` when the entity does not exist (a deleted title, an unknown id or user), not when a list is empty.',
				},
				username: { type: 'string' },
				entries: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							id: { type: 'integer' },
							title: { type: 'string' },
							titleEnglish: { type: 'string', nullable: true },
							status: { type: 'integer' },
							statusLabel: {
								type: 'string',
								nullable: true,
								description:
									'`Watching`, `Completed`, `On Hold`, `Dropped` or `Plan to Watch`.',
							},
							createdAt: { type: 'string', nullable: true },
							updatedAt: { type: 'string', nullable: true },
							score: { type: 'number', nullable: true },
							tags: { type: 'string', nullable: true },
							isRewatching: { type: 'boolean' },
							watchedEpisodes: { type: 'integer' },
							totalEpisodes: { type: 'integer', nullable: true },
							airingStatus: { type: 'integer', nullable: true },
							studios: {
								type: 'array',
								nullable: true,
								items: { type: 'string' },
							},
							licensors: {
								type: 'array',
								nullable: true,
								items: { type: 'string' },
							},
							season: { type: 'string', nullable: true },
							totalMembers: { type: 'integer', nullable: true },
							totalScores: { type: 'integer', nullable: true },
							scoreValue: { type: 'number', nullable: true },
							scoreDiff: { type: 'number', nullable: true },
							popularity: { type: 'integer', nullable: true },
							hasEpisodeVideo: { type: 'boolean' },
							hasPromotionVideo: { type: 'boolean' },
							hasVideo: { type: 'boolean' },
							videoUrl: { type: 'string', nullable: true },
							genres: {
								type: 'array',
								items: { $ref: 'myAnimeList.Producer' },
							},
							demographics: {
								type: 'array',
								items: { $ref: 'myAnimeList.Producer' },
							},
							url: { type: 'string' },
							imageUrl: { type: 'string', nullable: true },
							mediaType: { type: 'string', nullable: true },
							rating: { type: 'string', nullable: true },
							startDate: { type: 'string', nullable: true },
							finishDate: { type: 'string', nullable: true },
							airedFrom: { type: 'string', nullable: true },
							airedTo: { type: 'string', nullable: true },
							days: { type: 'number', nullable: true },
							notes: { type: 'string', nullable: true },
						},
					},
				},
				page: { $ref: 'myAnimeList.Page' },
			},
		},
	}),
	'myAnimeList.listUserMangaList': () => ({
		vendorId: 'myanimelist.user.manga_list.list',
		method: 'GET',
		path: '/v1/myanimelist/users/{username}/manga-list',
		fields: [
			['username', 'path', 'username'],
			['status', 'query', 'status'],
			['cursor', 'query', 'cursor'],
		],
		input: {
			type: 'object',
			properties: {
				username: {
					type: 'string',
					minLength: 2,
					maxLength: 32,
					pattern: '^[A-Za-z0-9_-]+$',
					description: 'Public MyAnimeList member name, e.g. `TheLlama`.',
				},
				status: {
					type: 'integer',
					description:
						'List status filter: 1 watching/reading, 2 completed, 3 on hold, 4 dropped, 6 planned, 7 all. Default: 7.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 512,
					description:
						'Pass `page.nextCursor` from the previous response to get the next page.',
				},
			},
			required: ['username'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found'],
					description:
						'`not_found` when the entity does not exist (a deleted title, an unknown id or user), not when a list is empty.',
				},
				username: { type: 'string' },
				entries: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							id: { type: 'integer' },
							mangaId: { type: 'integer' },
							title: { type: 'string' },
							titleEnglish: { type: 'string', nullable: true },
							status: { type: 'integer' },
							statusLabel: {
								type: 'string',
								nullable: true,
								description:
									'`Reading`, `Completed`, `On Hold`, `Dropped` or `Plan to Read`.',
							},
							createdAt: { type: 'string', nullable: true },
							updatedAt: { type: 'string', nullable: true },
							score: { type: 'number', nullable: true },
							tags: { type: 'string', nullable: true },
							isRereading: { type: 'boolean' },
							chaptersRead: { type: 'integer' },
							volumesRead: { type: 'integer' },
							totalChapters: { type: 'integer', nullable: true },
							totalVolumes: { type: 'integer', nullable: true },
							publishingStatus: { type: 'integer', nullable: true },
							magazines: {
								type: 'array',
								nullable: true,
								items: { type: 'string' },
							},
							totalMembers: { type: 'integer', nullable: true },
							totalScores: { type: 'integer', nullable: true },
							scoreValue: { type: 'number', nullable: true },
							scoreDiff: { type: 'number', nullable: true },
							popularity: { type: 'integer', nullable: true },
							genres: {
								type: 'array',
								items: { $ref: 'myAnimeList.Producer' },
							},
							demographics: {
								type: 'array',
								items: { $ref: 'myAnimeList.Producer' },
							},
							url: { type: 'string' },
							imageUrl: { type: 'string', nullable: true },
							mediaType: { type: 'string', nullable: true },
							startDate: { type: 'string', nullable: true },
							finishDate: { type: 'string', nullable: true },
							publishedFrom: { type: 'string', nullable: true },
							publishedTo: { type: 'string', nullable: true },
							days: { type: 'number', nullable: true },
							retail: { type: 'string', nullable: true },
							notes: { type: 'string', nullable: true },
						},
					},
				},
				page: { $ref: 'myAnimeList.Page' },
			},
		},
	}),
	'myAnimeList.listUserReviews': () => ({
		vendorId: 'myanimelist.user.reviews.list',
		method: 'GET',
		path: '/v1/myanimelist/users/{username}/reviews',
		fields: [
			['username', 'path', 'username'],
			['cursor', 'query', 'cursor'],
		],
		input: {
			type: 'object',
			properties: {
				username: {
					type: 'string',
					minLength: 2,
					maxLength: 32,
					pattern: '^[A-Za-z0-9_-]+$',
					description: 'Public MyAnimeList member name, e.g. `TheLlama`.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 512,
					description:
						'Pass `page.nextCursor` from the previous response to get the next page.',
				},
			},
			required: ['username'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found'],
					description:
						'`not_found` when the entity does not exist (a deleted title, an unknown id or user), not when a list is empty.',
				},
				username: { type: 'string' },
				reviews: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							reviewer: { type: 'string' },
							postedAt: { type: 'string', nullable: true },
							tags: { type: 'array', items: { type: 'string' } },
							rating: { type: 'integer', nullable: true },
							reactions: { $ref: 'myAnimeList.Reaction' },
							helpfulCount: { type: 'integer', nullable: true },
							title: {
								$ref: 'myAnimeList.Title2',
								nullable: true,
								description:
									"Reviewed title on a user's review list; null on a title's review list.",
							},
							text: { type: 'string' },
							permalink: { type: 'string', nullable: true },
						},
					},
				},
				page: { $ref: 'myAnimeList.Page' },
			},
		},
	}),
	'myAnimeList.search': () => ({
		vendorId: 'myanimelist.search',
		method: 'GET',
		path: '/v1/myanimelist/search',
		fields: [
			['query', 'query', 'query'],
			['kind', 'query', 'kind'],
			['cursor', 'query', 'cursor'],
		],
		input: {
			type: 'object',
			properties: {
				query: {
					type: 'string',
					maxLength: 100,
					description:
						'Search text. At least three characters, or one or more Chinese or Japanese characters.',
				},
				kind: {
					type: 'string',
					enum: ['anime', 'manga', 'character', 'person'],
					description:
						'What to search: `anime`, `manga`, `character` or `person`. Defaults to `anime`.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 512,
					description:
						'Pass `page.nextCursor` from the previous response to get the next page.',
				},
			},
			required: ['query'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found'],
					description:
						'`not_found` when the entity does not exist (a deleted title, an unknown id or user), not when a list is empty.',
				},
				query: { type: 'string' },
				kind: {
					type: 'string',
					enum: ['anime', 'manga', 'character', 'person'],
				},
				results: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							id: { type: 'integer' },
							kind: { type: 'string' },
							title: {
								type: 'string',
								nullable: true,
								description:
									'Result title; null for an exact-match redirect that carries only an id and URL.',
							},
							url: { type: 'string' },
							imageUrl: { type: 'string', nullable: true },
							snippet: { type: 'string', nullable: true },
							type: { type: 'string', nullable: true },
							episodes: { type: 'integer', nullable: true },
							score: { type: 'number', nullable: true },
							works: {
								type: 'array',
								items: {
									type: 'object',
									properties: {
										kind: { type: 'string' },
										id: { type: 'integer' },
										title: { type: 'string' },
										url: { type: 'string' },
									},
								},
							},
						},
					},
				},
				page: { $ref: 'myAnimeList.Page' },
			},
		},
	}),
	'myAnimeList.suggest': () => ({
		vendorId: 'myanimelist.suggest',
		method: 'GET',
		path: '/v1/myanimelist/suggest',
		fields: [
			['query', 'query', 'query'],
			['kind', 'query', 'kind'],
		],
		input: {
			type: 'object',
			properties: {
				query: {
					type: 'string',
					minLength: 1,
					maxLength: 100,
					description: 'Autocomplete text.',
				},
				kind: {
					type: 'string',
					enum: [
						'anime',
						'manga',
						'character',
						'person',
						'user',
						'company',
						'club',
						'news',
						'featured',
						'forum',
						'all',
					],
					description:
						'Category to autocomplete: anime, manga, character, person, user, company, club, news, featured, forum, or all. Default: `all`.',
				},
			},
			required: ['query'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found'],
					description:
						'`not_found` when the entity does not exist (a deleted title, an unknown id or user), not when a list is empty.',
				},
				query: { type: 'string' },
				kind: {
					type: 'string',
					enum: [
						'anime',
						'manga',
						'character',
						'person',
						'user',
						'company',
						'club',
						'news',
						'featured',
						'forum',
						'all',
					],
					description:
						'Category to autocomplete: anime, manga, character, person, user, company, club, news, featured, forum, or all.',
				},
				categories: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							type: { type: 'string' },
							items: {
								type: 'array',
								items: {
									type: 'object',
									properties: {
										id: { type: 'integer' },
										kind: { type: 'string' },
										name: { type: 'string' },
										url: { type: 'string' },
										imageUrl: { type: 'string', nullable: true },
										thumbnailUrl: { type: 'string', nullable: true },
										payload: { type: 'object', additionalProperties: true },
									},
								},
							},
						},
					},
				},
			},
		},
	}),
};
export const myAnimeListDefinitions: Record<string, () => unknown> = {
	'myAnimeList.Anime': () => ({
		type: 'object',
		properties: {
			id: { type: 'integer' },
			name: { type: 'string' },
			subtitle: { type: 'string', nullable: true },
			url: { type: 'string' },
			imageUrl: { type: 'string', nullable: true },
		},
	}),
	'myAnimeList.Anime2': () => ({
		type: 'object',
		properties: {
			id: { type: 'integer' },
			title: { type: 'string' },
			url: { type: 'string' },
			updated: { type: 'string', nullable: true },
			status: { type: 'string', nullable: true },
			progress: { type: 'string', nullable: true },
			score: { type: 'string', nullable: true },
		},
	}),
	'myAnimeList.AnimeStat': () => ({
		type: 'object',
		properties: {
			days: { type: 'number', nullable: true },
			meanScore: { type: 'number', nullable: true },
			watching: { type: 'integer', nullable: true },
			reading: { type: 'integer', nullable: true },
			completed: { type: 'integer', nullable: true },
			onHold: { type: 'integer', nullable: true },
			dropped: { type: 'integer', nullable: true },
			planned: { type: 'integer', nullable: true },
			totalEntries: { type: 'integer', nullable: true },
			rewatched: { type: 'integer', nullable: true },
			reread: { type: 'integer', nullable: true },
			episodes: { type: 'integer', nullable: true },
			chapters: { type: 'integer', nullable: true },
			volumes: { type: 'integer', nullable: true },
		},
	}),
	'myAnimeList.Character': () => ({
		type: 'object',
		properties: {
			id: { type: 'integer' },
			name: { type: 'string' },
			url: { type: 'string' },
			imageUrl: { type: 'string', nullable: true },
			role: { type: 'string', nullable: true },
			favorites: { type: 'integer', nullable: true },
			voiceActors: {
				type: 'array',
				items: {
					type: 'object',
					properties: {
						id: { type: 'integer' },
						name: { type: 'string' },
						language: { type: 'string' },
						url: { type: 'string' },
						imageUrl: { type: 'string', nullable: true },
					},
				},
			},
		},
	}),
	'myAnimeList.Data': () => ({
		type: 'object',
		properties: {
			lookupStatus: {
				type: 'string',
				enum: ['found', 'not_found'],
				description:
					'`not_found` when the entity does not exist (a deleted title, an unknown id or user), not when a list is empty.',
			},
			mediaKind: { type: 'string', enum: ['anime', 'manga'] },
			title: {
				type: 'object',
				nullable: true,
				properties: {
					id: { type: 'integer' },
					mediaKind: { type: 'string', enum: ['anime', 'manga'] },
					url: { type: 'string' },
					title: { type: 'string' },
					titleEnglish: { type: 'string', nullable: true },
					titleJapanese: { type: 'string', nullable: true },
					alternativeTitles: {
						type: 'object',
						properties: {
							english: { type: 'string', nullable: true },
							synonyms: { type: 'array', items: { type: 'string' } },
							german: { type: 'string', nullable: true },
							spanish: { type: 'string', nullable: true },
							french: { type: 'string', nullable: true },
						},
					},
					type: { type: 'string', nullable: true },
					episodes: { type: 'integer', nullable: true },
					volumes: { type: 'integer', nullable: true },
					chapters: { type: 'integer', nullable: true },
					status: { type: 'string', nullable: true },
					aired: {
						type: 'object',
						nullable: true,
						properties: {
							text: { type: 'string' },
							from: { type: 'string', nullable: true },
							to: { type: 'string', nullable: true },
						},
					},
					published: {
						type: 'object',
						nullable: true,
						properties: {
							text: { type: 'string' },
							from: { type: 'string', nullable: true },
							to: { type: 'string', nullable: true },
						},
					},
					premiered: {
						type: 'object',
						nullable: true,
						properties: {
							year: { type: 'integer', nullable: true },
							season: { type: 'string', nullable: true },
						},
					},
					broadcast: { type: 'string', nullable: true },
					producers: { type: 'array', items: { $ref: 'myAnimeList.Producer' } },
					licensors: { type: 'array', items: { $ref: 'myAnimeList.Producer' } },
					studios: { type: 'array', items: { $ref: 'myAnimeList.Producer' } },
					authors: { type: 'array', items: { $ref: 'myAnimeList.Producer' } },
					source: { type: 'string', nullable: true },
					genres: { type: 'array', items: { $ref: 'myAnimeList.Producer' } },
					themes: { type: 'array', items: { $ref: 'myAnimeList.Producer' } },
					demographics: {
						type: 'array',
						items: { $ref: 'myAnimeList.Producer' },
					},
					serialization: {
						type: 'array',
						items: { $ref: 'myAnimeList.Producer' },
					},
					duration: {
						type: 'object',
						nullable: true,
						properties: {
							text: { type: 'string' },
							minutes: { type: 'integer', nullable: true },
						},
					},
					rating: {
						type: 'object',
						nullable: true,
						properties: {
							code: { type: 'string', nullable: true },
							text: { type: 'string' },
							isAdult: { type: 'boolean' },
						},
					},
					score: { type: 'number', nullable: true },
					scoredBy: { type: 'integer', nullable: true },
					rank: { type: 'integer', nullable: true },
					popularity: { type: 'integer', nullable: true },
					members: { type: 'integer', nullable: true },
					favorites: { type: 'integer', nullable: true },
					synopsis: { type: 'string', nullable: true },
					background: { type: 'string', nullable: true },
					imageUrl: { type: 'string', nullable: true },
					links: {
						type: 'object',
						properties: {
							official: {
								type: 'array',
								items: {
									type: 'object',
									properties: {
										name: { type: 'string' },
										url: { type: 'string' },
									},
								},
							},
							resources: {
								type: 'array',
								items: {
									type: 'object',
									properties: {
										name: { type: 'string' },
										url: { type: 'string' },
									},
								},
							},
						},
					},
					streaming: {
						type: 'array',
						items: {
							type: 'object',
							description:
								'Streaming availability. Platform name, kind and availability only.',
							properties: {
								name: { type: 'string' },
								kind: { type: 'string', nullable: true },
								available: {
									type: 'boolean',
									description:
										'Whether the offer is available in one region. Availability differs by region.',
								},
							},
						},
					},
					promoVideo: {
						type: 'object',
						nullable: true,
						properties: { title: { type: 'string' }, url: { type: 'string' } },
					},
					related: {
						type: 'array',
						items: {
							type: 'object',
							properties: {
								relation: { type: 'string', nullable: true },
								mediaKind: { type: 'string', enum: ['anime', 'manga'] },
								id: { type: 'integer' },
								title: { type: 'string' },
								format: { type: 'string', nullable: true },
								url: { type: 'string' },
							},
						},
					},
					characters: {
						type: 'array',
						items: { $ref: 'myAnimeList.Character' },
					},
					staff: {
						type: 'array',
						description:
							'Staff preview (the full staff list is on the cast endpoint).',
						items: { $ref: 'myAnimeList.Staff' },
					},
					openingThemes: {
						type: 'array',
						items: { $ref: 'myAnimeList.OpeningTheme' },
					},
					endingThemes: {
						type: 'array',
						items: { $ref: 'myAnimeList.OpeningTheme' },
					},
					latestEpisodeVideos: {
						type: 'array',
						description:
							'The latest episode videos for the title, when it lists any. `episodeTitle` is null here because the preview includes only the episode number; the videos route fills it.',
						items: { $ref: 'myAnimeList.LatestEpisodeVideo' },
					},
					stacks: {
						type: 'array',
						items: {
							type: 'object',
							properties: {
								id: { type: 'integer' },
								title: { type: 'string' },
								author: { type: 'string', nullable: true },
								url: { type: 'string' },
								entries: { type: 'integer', nullable: true },
								restacks: { type: 'integer', nullable: true },
							},
						},
					},
				},
			},
		},
	}),
	'myAnimeList.Data2': () => ({
		type: 'object',
		properties: {
			lookupStatus: {
				type: 'string',
				enum: ['found', 'not_found'],
				description:
					'`not_found` when the entity does not exist (a deleted title, an unknown id or user), not when a list is empty.',
			},
			mediaKind: { type: 'string', enum: ['anime', 'manga'] },
			id: { type: 'integer' },
			counts: {
				type: 'object',
				properties: {
					watching: { type: 'integer', nullable: true },
					reading: { type: 'integer', nullable: true },
					completed: { type: 'integer', nullable: true },
					onHold: { type: 'integer', nullable: true },
					dropped: { type: 'integer', nullable: true },
					planned: { type: 'integer', nullable: true },
					total: { type: 'integer', nullable: true },
				},
			},
			scores: {
				type: 'array',
				items: {
					type: 'object',
					properties: {
						score: { type: 'integer' },
						percent: { type: 'number', nullable: true },
						votes: { type: 'integer', nullable: true },
					},
				},
			},
		},
	}),
	'myAnimeList.Data3': () => ({
		type: 'object',
		properties: {
			lookupStatus: {
				type: 'string',
				enum: ['found', 'not_found'],
				description:
					'`not_found` when the entity does not exist (a deleted title, an unknown id or user), not when a list is empty.',
			},
			kind: { type: 'string', enum: ['news', 'featured'] },
			article: {
				type: 'object',
				nullable: true,
				properties: {
					id: { type: 'integer' },
					kind: { type: 'string', enum: ['news', 'featured'] },
					title: { type: 'string' },
					url: { type: 'string' },
					author: { type: 'string', nullable: true },
					publishedAt: {
						type: 'string',
						nullable: true,
						description:
							'Publication time (ISO-8601). For articles under about a day old the time is rounded, so the value is approximate (within about an hour).',
					},
					tags: { type: 'array', items: { type: 'string' } },
					relatedTitles: {
						type: 'array',
						items: {
							type: 'object',
							properties: {
								kind: { type: 'string', enum: ['anime', 'manga'] },
								id: { type: 'integer' },
								title: { type: 'string' },
								url: { type: 'string' },
							},
						},
					},
					body: { type: 'string', nullable: true },
					bodyHtml: { type: 'string', nullable: true },
					imageUrl: { type: 'string', nullable: true },
					comments: { type: 'integer', nullable: true },
					views: { type: 'integer', nullable: true },
				},
			},
		},
	}),
	'myAnimeList.Data4': () => ({
		type: 'object',
		properties: {
			lookupStatus: {
				type: 'string',
				enum: ['found', 'not_found'],
				description:
					'`not_found` when the entity does not exist (a deleted title, an unknown id or user), not when a list is empty.',
			},
			mediaKind: { type: 'string', enum: ['anime', 'manga'] },
			id: { type: 'integer' },
			characters: { type: 'array', items: { $ref: 'myAnimeList.Character' } },
			staff: { type: 'array', items: { $ref: 'myAnimeList.Staff' } },
		},
	}),
	'myAnimeList.Data5': () => ({
		type: 'object',
		properties: {
			lookupStatus: {
				type: 'string',
				enum: ['found', 'not_found'],
				description:
					'`not_found` when the entity does not exist (a deleted title, an unknown id or user), not when a list is empty.',
			},
			mediaKind: { type: 'string', enum: ['anime', 'manga'] },
			id: { type: 'integer' },
			pictures: {
				type: 'array',
				items: {
					type: 'object',
					properties: {
						url: { type: 'string' },
						alt: { type: 'string', nullable: true },
					},
				},
			},
		},
	}),
	'myAnimeList.Data6': () => ({
		type: 'object',
		properties: {
			lookupStatus: {
				type: 'string',
				enum: ['found', 'not_found'],
				description:
					'`not_found` when the entity does not exist (a deleted title, an unknown id or user), not when a list is empty.',
			},
			mediaKind: { type: 'string', enum: ['anime', 'manga'] },
			id: { type: 'integer' },
			recommendations: {
				type: 'array',
				items: {
					type: 'object',
					properties: {
						id: { type: 'integer' },
						mediaKind: { type: 'string', enum: ['anime', 'manga'] },
						title: { type: 'string' },
						url: { type: 'string' },
						recommendedBy: { type: 'integer', nullable: true },
						permalink: { type: 'string', nullable: true },
						items: {
							type: 'array',
							items: {
								type: 'object',
								properties: {
									text: { type: 'string' },
									username: { type: 'string', nullable: true },
								},
							},
						},
					},
				},
			},
		},
	}),
	'myAnimeList.Data7': () => ({
		type: 'object',
		properties: {
			lookupStatus: {
				type: 'string',
				enum: ['found', 'not_found'],
				description:
					'`not_found` when the entity does not exist (a deleted title, an unknown id or user), not when a list is empty.',
			},
			mediaKind: { type: 'string', enum: ['anime', 'manga'] },
			id: { type: 'integer' },
			reviews: {
				type: 'array',
				items: {
					type: 'object',
					properties: {
						reviewer: { type: 'string' },
						postedAt: { type: 'string', nullable: true },
						tags: { type: 'array', items: { type: 'string' } },
						rating: { type: 'integer', nullable: true },
						reactions: { $ref: 'myAnimeList.Reaction' },
						helpfulCount: { type: 'integer', nullable: true },
						title: {
							$ref: 'myAnimeList.Title2',
							nullable: true,
							description:
								"Reviewed title on a user's review list; null on a title's review list.",
						},
						text: { type: 'string' },
						permalink: { type: 'string', nullable: true },
						labels: {
							type: 'object',
							nullable: true,
							description:
								"Free AI labels for this row, estimated by a model. `null` when the row couldn't be labelled in time (it's usually labelled by your next call); absent when labels are off.",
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
								sentiment: {
									type: 'string',
									enum: ['positive', 'neutral', 'negative'],
								},
							},
						},
					},
				},
			},
			page: { $ref: 'myAnimeList.Page' },
		},
	}),
	'myAnimeList.Data8': () => ({
		type: 'object',
		properties: {
			lookupStatus: {
				type: 'string',
				enum: ['found', 'not_found'],
				description:
					'`not_found` when the entity does not exist (a deleted title, an unknown id or user), not when a list is empty.',
			},
			kind: { type: 'string', enum: ['news', 'featured'] },
			items: {
				type: 'array',
				items: {
					type: 'object',
					properties: {
						id: { type: 'integer' },
						kind: { type: 'string', enum: ['news', 'featured'] },
						title: { type: 'string' },
						url: { type: 'string' },
						summary: { type: 'string', nullable: true },
						imageUrl: { type: 'string', nullable: true },
						author: { type: 'string', nullable: true },
						publishedAt: {
							type: 'string',
							nullable: true,
							description:
								'Publication time (ISO-8601). For articles under about a day old the time is rounded, so the value is approximate (within about an hour).',
						},
						tags: { type: 'array', items: { type: 'string' } },
						comments: { type: 'integer', nullable: true },
						views: { type: 'integer', nullable: true },
					},
				},
			},
			page: { $ref: 'myAnimeList.Page' },
		},
	}),
	'myAnimeList.LatestEpisodeVideo': () => ({
		type: 'object',
		properties: {
			title: { type: 'string' },
			episodeTitle: {
				type: 'string',
				nullable: true,
				description:
					'Episode title, when the video carries one. The title preview includes only the episode number, so this is null there; the videos route fills it.',
			},
			url: { type: 'string' },
			thumbnailUrl: { type: 'string', nullable: true },
			videoId: {
				type: 'string',
				nullable: true,
				description:
					"Video id from the video card, when the videos route returns one; null in the title's latest episode video preview.",
			},
			animeId: {
				type: 'integer',
				nullable: true,
				description:
					"Anime id, when the videos route returns one; null in the title's latest episode video preview.",
			},
			kind: { type: 'string', nullable: true },
		},
	}),
	'myAnimeList.OpeningTheme': () => ({
		type: 'object',
		properties: {
			index: { type: 'integer', nullable: true },
			title: { type: 'string' },
			artist: { type: 'string', nullable: true },
			episodes: { type: 'string', nullable: true },
		},
	}),
	'myAnimeList.Page': () => ({
		type: 'object',
		properties: {
			hasMore: { type: 'boolean' },
			nextCursor: {
				type: 'string',
				nullable: true,
				description:
					'Cursor to pass in the next request when more pages exist; null on the last page.',
			},
		},
	}),
	'myAnimeList.Producer': () => ({
		type: 'object',
		properties: {
			id: { type: 'integer', nullable: true },
			name: { type: 'string' },
			url: { type: 'string', nullable: true },
			role: { type: 'string', nullable: true },
		},
	}),
	'myAnimeList.Reaction': () => ({
		type: 'object',
		properties: {
			nice: { type: 'integer', nullable: true },
			loveIt: { type: 'integer', nullable: true },
			funny: { type: 'integer', nullable: true },
			confusing: { type: 'integer', nullable: true },
			informative: { type: 'integer', nullable: true },
			wellWritten: { type: 'integer', nullable: true },
			creative: { type: 'integer', nullable: true },
		},
	}),
	'myAnimeList.Staff': () => ({
		type: 'object',
		properties: {
			id: { type: 'integer' },
			name: { type: 'string' },
			url: { type: 'string' },
			imageUrl: { type: 'string', nullable: true },
			position: { type: 'string' },
		},
	}),
	'myAnimeList.Title': () => ({
		type: 'object',
		properties: {
			id: { type: 'integer' },
			mediaKind: { type: 'string', enum: ['anime', 'manga'] },
			role: {
				type: 'string',
				nullable: true,
				description:
					'Company role on a company card (`Studio`, `Producer`, ...); null on season, genre and stack cards.',
			},
			title: { type: 'string' },
			titleEnglish: {
				type: 'string',
				nullable: true,
				description:
					'English title, when the card includes one. Season and anime genre cards fill it; company and manga genre cards do not.',
			},
			url: { type: 'string' },
			imageUrl: { type: 'string', nullable: true },
			synopsis: {
				type: 'string',
				nullable: true,
				description:
					'Card synopsis, when the card includes one. Season and anime genre cards fill it; company cards do not.',
			},
			score: { type: 'number', nullable: true },
			members: { type: 'integer', nullable: true },
			startDate: {
				type: 'string',
				nullable: true,
				description:
					'Start date as ISO when the day is known, `YYYY-MM` or `YYYY` otherwise. Season and anime genre cards fill it; manga genre cards return null.',
			},
			mediaType: {
				type: 'string',
				nullable: true,
				description:
					'Format (`TV`, `Movie`, ...), when the card includes it. Season and anime genre cards fill it; company cards do not.',
			},
			status: {
				type: 'string',
				nullable: true,
				description:
					'Airing or publishing status, when the card includes it. Season and anime genre cards fill it; company cards do not.',
			},
			episodes: {
				type: 'integer',
				nullable: true,
				description:
					'Episode count, when the card includes it. Season and anime genre cards fill it; company and manga genre cards do not.',
			},
			duration: {
				type: 'string',
				nullable: true,
				description:
					'Duration text, when the card includes it. Season and anime genre cards fill it; company cards do not.',
			},
			source: {
				type: 'string',
				nullable: true,
				description:
					'Source material, when the card includes it. Season and anime genre cards fill it; company cards do not.',
			},
			genres: { type: 'array', items: { $ref: 'myAnimeList.Producer' } },
			themes: { type: 'array', items: { $ref: 'myAnimeList.Producer' } },
			demographics: { type: 'array', items: { $ref: 'myAnimeList.Producer' } },
			studios: { type: 'array', items: { $ref: 'myAnimeList.Producer' } },
			authors: { type: 'array', items: { $ref: 'myAnimeList.Producer' } },
			hasVideo: { type: 'boolean' },
		},
	}),
	'myAnimeList.Title2': () => ({
		type: 'object',
		properties: {
			id: { type: 'integer' },
			mediaKind: { type: 'string', enum: ['anime', 'manga'] },
			title: { type: 'string' },
			url: { type: 'string' },
		},
	}),
};
