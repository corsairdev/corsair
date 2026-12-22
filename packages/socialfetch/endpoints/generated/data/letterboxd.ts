// Generated from https://www.socialfetch.dev/openapi.json. Edit the generator, not this file.
// Built on first use, one entry at a time. `unknown`: TypeScript widens literals this
// large and then rejects them, so manifest.ts gives them their type and a test checks each.
export const letterboxdOperations: Record<string, () => unknown> = {
	'letterboxd.getFilm': () => ({
		vendorId: 'letterboxd.film.get',
		method: 'GET',
		path: '/v1/letterboxd/films/{slug}',
		fields: [['slug', 'path', 'slug']],
		input: {
			type: 'object',
			properties: {
				slug: {
					type: 'string',
					minLength: 1,
					maxLength: 200,
					description:
						'Letterboxd film slug: letters, digits and hyphens, e.g. `parasite-2019`. Input is lowercased. Required, no default; 1 to 200 characters.',
				},
			},
			required: ['slug'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				url: { type: 'string', nullable: true },
				film: {
					type: 'object',
					nullable: true,
					properties: {
						id: { type: 'integer' },
						slug: { type: 'string' },
						shortCode: { type: 'string', nullable: true },
						shortUrl: { type: 'string', nullable: true },
						title: { type: 'string' },
						year: { type: 'integer', nullable: true },
						kind: {
							type: 'string',
							nullable: true,
							enum: ['movie', 'tv', null],
						},
						originalTitle: { type: 'string', nullable: true },
						originalTitleLanguage: { type: 'string', nullable: true },
						tagline: { type: 'string', nullable: true },
						description: { type: 'string', nullable: true },
						runtimeMinutes: { type: 'integer', nullable: true },
						tmdb: {
							type: 'object',
							nullable: true,
							properties: {
								id: { type: 'integer', nullable: true },
								type: {
									type: 'string',
									nullable: true,
									enum: ['movie', 'tv', null],
								},
							},
						},
						imdbId: { type: 'string', nullable: true },
						directors: {
							type: 'array',
							items: {
								type: 'object',
								properties: {
									name: { type: 'string' },
									slug: { type: 'string' },
								},
							},
						},
						cast: {
							type: 'array',
							items: {
								type: 'object',
								properties: {
									name: { type: 'string' },
									slug: { type: 'string' },
									character: { type: 'string', nullable: true },
								},
							},
						},
						crew: {
							type: 'array',
							items: {
								type: 'object',
								properties: {
									department: { type: 'string' },
									people: {
										type: 'array',
										items: {
											type: 'object',
											properties: {
												name: { type: 'string' },
												slug: { type: 'string' },
											},
										},
									},
								},
							},
						},
						studios: {
							type: 'array',
							items: {
								type: 'object',
								properties: {
									name: { type: 'string' },
									slug: { type: 'string' },
								},
							},
						},
						countries: {
							type: 'array',
							items: {
								type: 'object',
								properties: {
									name: { type: 'string' },
									slug: { type: 'string' },
								},
							},
						},
						primaryLanguage: {
							type: 'object',
							nullable: true,
							properties: {
								name: { type: 'string' },
								slug: { type: 'string' },
							},
						},
						spokenLanguages: {
							type: 'array',
							description:
								'Spoken languages. When only one language is listed, that language is mirrored here; an empty array means no spoken language is listed (for example a silent film).',
							items: {
								type: 'object',
								properties: {
									name: { type: 'string' },
									slug: { type: 'string' },
								},
							},
						},
						alternativeTitles: { type: 'array', items: { type: 'string' } },
						genres: { type: 'array', items: { type: 'string' } },
						themes: {
							type: 'array',
							items: {
								type: 'object',
								properties: {
									name: { type: 'string' },
									kind: { type: 'string', enum: ['theme', 'mini_theme'] },
								},
							},
						},
						releases: {
							type: 'array',
							description:
								'Every release shown, with date, country, type and certification.',
							items: {
								type: 'object',
								properties: {
									date: { type: 'string', nullable: true },
									country: { type: 'string', nullable: true },
									type: { type: 'string', nullable: true },
									certification: { type: 'string', nullable: true },
									note: { type: 'string', nullable: true },
								},
							},
						},
						poster: { type: 'string', nullable: true },
						backdrop: { type: 'string', nullable: true },
						trailer: {
							type: 'object',
							nullable: true,
							properties: { youtubeId: { type: 'string' } },
						},
						rating: {
							type: 'object',
							nullable: true,
							properties: {
								average: { type: 'number', nullable: true },
								count: { type: 'integer', nullable: true },
								reviewCount: { type: 'integer', nullable: true },
								best: { type: 'number', nullable: true },
								worst: { type: 'number', nullable: true },
							},
						},
						similar: { type: 'array', items: { $ref: 'letterboxd.Similar' } },
						popularReviews: {
							type: 'array',
							items: {
								type: 'object',
								properties: {
									id: { type: 'integer', nullable: true },
									author: {
										type: 'object',
										nullable: true,
										description:
											'Who wrote the review; null when the card does not name them.',
										properties: {
											username: { type: 'string' },
											displayName: { type: 'string', nullable: true },
										},
									},
									rating: { type: 'number', nullable: true },
									likes: { type: 'integer', nullable: true },
									commentCount: {
										type: 'integer',
										nullable: true,
										description:
											'Comments on the review; 0 when the card shows a like control but no comment link, null when the card shows neither.',
									},
									containsSpoilers: { type: 'boolean' },
									text: { type: 'string', nullable: true },
									textTruncated: { type: 'boolean' },
									watchedDate: { type: 'string', nullable: true },
									film: { $ref: 'letterboxd.Similar', nullable: true },
									tags: { type: 'array', items: { type: 'string' } },
									rewatch: {
										type: 'boolean',
										nullable: true,
										description:
											'Whether this was a rewatch; null when the card does not say.',
									},
									url: { type: 'string', nullable: true },
								},
							},
						},
						collection: {
							type: 'object',
							nullable: true,
							properties: { slug: { type: 'string' } },
						},
					},
				},
			},
		},
	}),
	'letterboxd.getList': () => ({
		vendorId: 'letterboxd.list.get',
		method: 'GET',
		path: '/v1/letterboxd/users/{username}/lists/{slug}',
		fields: [
			['username', 'path', 'username'],
			['slug', 'path', 'slug'],
		],
		input: {
			type: 'object',
			properties: {
				username: {
					type: 'string',
					minLength: 1,
					maxLength: 64,
					description:
						'Letterboxd username: letters, digits and `_`, e.g. `davidehrlich`. Input is lowercased. Required, no default; at most 64 characters.',
				},
				slug: {
					type: 'string',
					minLength: 1,
					maxLength: 200,
					pattern: '^[A-Za-z0-9][A-Za-z0-9._~:-]*$',
					description:
						'Letterboxd list slug: letters, digits, `-`, `_`, `.`, `~` or `:`, e.g. `letterboxds-top-500-films`. Required, no default; 1 to 200 characters.',
				},
			},
			required: ['slug', 'username'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				list: {
					type: 'object',
					nullable: true,
					properties: {
						slug: { type: 'string' },
						title: { type: 'string' },
						author: {
							type: 'object',
							nullable: true,
							properties: {
								username: { type: 'string' },
								displayName: { type: 'string', nullable: true },
							},
						},
						publishedAt: { type: 'string', nullable: true },
						updatedAt: { type: 'string', nullable: true },
						description: { type: 'string', nullable: true },
						descriptionTruncated: { type: 'boolean' },
						tags: { type: 'array', items: { type: 'string' } },
						films: {
							type: 'array',
							description:
								'The first 100 films of the list, in list order. One call returns these only.',
							items: { $ref: 'letterboxd.Similar' },
						},
						filmCount: { type: 'integer', nullable: true },
						likes: { type: 'integer', nullable: true },
						clones: { type: 'integer', nullable: true },
						visibility: { type: 'string', nullable: true },
						url: { type: 'string' },
					},
				},
			},
		},
	}),
	'letterboxd.getReview': () => ({
		vendorId: 'letterboxd.review.get',
		method: 'GET',
		path: '/v1/letterboxd/users/{username}/films/{slug}/review',
		fields: [
			['username', 'path', 'username'],
			['slug', 'path', 'slug'],
			['entry', 'query', 'entry'],
		],
		input: {
			type: 'object',
			properties: {
				username: {
					type: 'string',
					minLength: 1,
					maxLength: 64,
					description:
						'Letterboxd username: letters, digits and `_`, e.g. `davidehrlich`. Input is lowercased. Required, no default; at most 64 characters.',
				},
				slug: {
					type: 'string',
					minLength: 1,
					maxLength: 200,
					description:
						'Letterboxd film slug: letters, digits and hyphens, e.g. `parasite-2019`. Input is lowercased. Required, no default; 1 to 200 characters.',
				},
				entry: {
					type: 'integer',
					minimum: 1,
					maximum: 99999,
					description:
						'Entry number from the review URL (`/{username}/film/{slug}/{entry}/`). Omit it for the viewing without a number; `rewatch` tells you whether it is a rewatch.',
				},
			},
			required: ['slug', 'username'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				review: {
					type: 'object',
					nullable: true,
					properties: {
						id: { type: 'integer', nullable: true },
						entry: {
							type: 'integer',
							nullable: true,
							description:
								'Entry number from the review URL; null when the URL carries no number. `rewatch` tells you whether it is a rewatch.',
						},
						rewatch: { type: 'boolean' },
						author: {
							type: 'object',
							properties: {
								username: { type: 'string' },
								displayName: { type: 'string', nullable: true },
								badge: { type: 'string', nullable: true },
							},
						},
						film: { $ref: 'letterboxd.Similar' },
						rating: { type: 'number', nullable: true },
						watchedDate: { type: 'string', nullable: true },
						text: {
							type: 'string',
							nullable: true,
							description:
								'The full review text; null when this viewing has no review text.',
						},
						containsSpoilers: { type: 'boolean' },
						tags: { type: 'array', items: { type: 'string' } },
						likes: { type: 'integer', nullable: true },
						url: { type: 'string' },
					},
				},
			},
		},
	}),
	'letterboxd.getUser': () => ({
		vendorId: 'letterboxd.user.get',
		method: 'GET',
		path: '/v1/letterboxd/users/{username}',
		fields: [['username', 'path', 'username']],
		input: {
			type: 'object',
			properties: {
				username: {
					type: 'string',
					minLength: 1,
					maxLength: 64,
					description:
						'Letterboxd username: letters, digits and `_`, e.g. `davidehrlich`. Input is lowercased. Required, no default; at most 64 characters.',
				},
			},
			required: ['username'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				user: { $ref: 'letterboxd.User', nullable: true },
				totalFilms: {
					type: 'integer',
					nullable: true,
					description:
						"Films watched. This route does not return the bio, location, website, favourites or the member's own follower count.",
				},
			},
		},
	}),
	'letterboxd.getUserActivity': () => ({
		vendorId: 'letterboxd.user.activity.list',
		method: 'GET',
		path: '/v1/letterboxd/users/{username}/activity',
		fields: [['username', 'path', 'username']],
		input: {
			type: 'object',
			properties: {
				username: {
					type: 'string',
					minLength: 1,
					maxLength: 64,
					description:
						'Letterboxd username: letters, digits and `_`, e.g. `davidehrlich`. Input is lowercased. Required, no default; at most 64 characters.',
				},
			},
			required: ['username'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				user: {
					type: 'object',
					nullable: true,
					properties: {
						username: { type: 'string' },
						displayName: { type: 'string', nullable: true },
					},
				},
				activity: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							kind: {
								type: 'string',
								enum: ['watch', 'review', 'list', 'story', 'other'],
							},
							guid: { type: 'string' },
							title: { type: 'string' },
							url: { type: 'string' },
							publishedAt: { type: 'string', nullable: true },
							watchedDate: { type: 'string', nullable: true },
							rewatch: { type: 'boolean', nullable: true },
							film: {
								type: 'object',
								nullable: true,
								properties: {
									slug: { type: 'string' },
									title: { type: 'string', nullable: true },
									year: { type: 'integer', nullable: true },
									tmdbMovieId: { type: 'integer', nullable: true },
									tmdbTvId: { type: 'integer', nullable: true },
									poster: { type: 'string', nullable: true },
								},
							},
							rating: { type: 'number', nullable: true },
							liked: { type: 'boolean', nullable: true },
							reviewText: { type: 'string', nullable: true },
							list: {
								type: 'object',
								nullable: true,
								properties: {
									description: { type: 'string', nullable: true },
									films: {
										type: 'array',
										items: {
											type: 'object',
											properties: {
												slug: { type: 'string' },
												title: { type: 'string' },
												url: { type: 'string' },
											},
										},
									},
								},
							},
							storyText: { type: 'string', nullable: true },
							creator: {
								type: 'string',
								nullable: true,
								description:
									'The display name the activity entry attributes to its creator.',
							},
						},
					},
				},
			},
		},
	}),
	'letterboxd.getUserStats': () => ({
		vendorId: 'letterboxd.user.stats.get',
		method: 'GET',
		path: '/v1/letterboxd/users/{username}/stats',
		fields: [['username', 'path', 'username']],
		input: {
			type: 'object',
			properties: {
				username: {
					type: 'string',
					minLength: 1,
					maxLength: 64,
					description:
						'Letterboxd username: letters, digits and `_`, e.g. `davidehrlich`. Input is lowercased. Required, no default; at most 64 characters.',
				},
			},
			required: ['username'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'restricted', 'not_found'],
					description:
						"`restricted` when the member's statistics are not public; `not_found` when the username does not exist.",
				},
				user: {
					$ref: 'letterboxd.User',
					nullable: true,
					description:
						"The member's public header. On `restricted`, only `username` is filled and `displayName`, `avatar` and `badge` are null. On `found`, `badge` is null because the statistics response does not include it.",
				},
				stats: {
					type: 'object',
					nullable: true,
					properties: {
						filmCount: { type: 'integer', nullable: true },
						hours: { type: 'integer', nullable: true },
						directors: { type: 'integer', nullable: true },
						countries: { type: 'integer', nullable: true },
						longestStreak: {
							type: 'object',
							nullable: true,
							properties: {
								value: { type: 'string' },
								note: { type: 'string', nullable: true },
							},
						},
						twoPlusFilmDays: { type: 'integer', nullable: true },
						statistics: {
							type: 'array',
							items: {
								type: 'object',
								properties: {
									label: { type: 'string' },
									value: { type: 'string' },
								},
							},
						},
						listProgress: {
							type: 'array',
							items: {
								type: 'object',
								description:
									'One featured list. A meaningful watched count or percentage is not available, so neither is returned.',
								properties: {
									name: { type: 'string' },
									total: { type: 'integer', nullable: true },
									url: { type: 'string', nullable: true },
								},
							},
						},
					},
				},
				url: { type: 'string', nullable: true },
			},
		},
	}),
	'letterboxd.listPersonFilms': () => ({
		vendorId: 'letterboxd.person.films.list',
		method: 'GET',
		path: '/v1/letterboxd/people/{role}/{slug}/films',
		fields: [
			['role', 'path', 'role'],
			['slug', 'path', 'slug'],
		],
		input: {
			type: 'object',
			properties: {
				role: {
					type: 'string',
					enum: [
						'director',
						'actor',
						'writer',
						'composer',
						'studio',
						'producer',
						'executive-producer',
						'editor',
						'cinematography',
						'original-writer',
						'story',
						'production-design',
						'art-direction',
						'set-decoration',
						'costume-design',
						'makeup',
						'hairstyling',
						'sound',
						'visual-effects',
						'stunts',
						'casting',
						'lighting',
						'camera-operator',
						'assistant-director',
						'additional-directing',
						'additional-photography',
						'special-effects',
						'songs',
					],
					description:
						'Crew role the person is filed under, e.g. `director`, `actor`, `producer`, `editor`, `cinematography` or `studio`.',
				},
				slug: {
					type: 'string',
					minLength: 1,
					maxLength: 200,
					description:
						'Letterboxd person or studio slug: letters, digits and hyphens, or `contributor:` with digits, e.g. `bong-joon-ho`. Input is lowercased. Required, no default; 1 to 200 characters.',
				},
			},
			required: ['role', 'slug'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				person: {
					type: 'object',
					nullable: true,
					properties: {
						role: {
							type: 'string',
							enum: [
								'director',
								'actor',
								'writer',
								'composer',
								'studio',
								'producer',
								'executive-producer',
								'editor',
								'cinematography',
								'original-writer',
								'story',
								'production-design',
								'art-direction',
								'set-decoration',
								'costume-design',
								'makeup',
								'hairstyling',
								'sound',
								'visual-effects',
								'stunts',
								'casting',
								'lighting',
								'camera-operator',
								'assistant-director',
								'additional-directing',
								'additional-photography',
								'special-effects',
								'songs',
							],
							description:
								'Crew role the person is filed under, e.g. `director`, `actor`, `producer`, `editor`, `cinematography` or `studio`.',
						},
						slug: { type: 'string' },
						name: { type: 'string', nullable: true },
						heading: { type: 'string', nullable: true },
						tmdbId: { type: 'integer', nullable: true },
						image: {
							type: 'string',
							nullable: true,
							description:
								'Portrait URL. Link only; the image is not hosted by Social Fetch.',
						},
						bio: {
							type: 'string',
							nullable: true,
							description:
								'Biography as readable text with paragraph breaks, when available.',
						},
						bioTruncated: { type: 'boolean' },
						films: {
							type: 'array',
							description:
								'The films in the filmography. A director, actor or other crew role lists every film; a studio lists its first 24. One call returns these only.',
							items: { $ref: 'letterboxd.Similar' },
						},
					},
				},
			},
		},
	}),
	'letterboxd.listPopularMembers': () => ({
		vendorId: 'letterboxd.members.popular.list',
		method: 'GET',
		path: '/v1/letterboxd/members/popular',
		fields: [],
		input: { type: 'object', properties: {}, required: [] },
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				users: {
					type: 'array',
					description:
						'The first 30 unique popular members. One call returns these only.',
					items: {
						type: 'object',
						properties: {
							username: { type: 'string' },
							displayName: { type: 'string', nullable: true },
							avatar: { type: 'string', nullable: true },
							badge: { type: 'string', nullable: true },
							filmsWatched: { type: 'integer', nullable: true },
							listsCount: { type: 'integer', nullable: true },
							likesCount: { type: 'integer', nullable: true },
							reviewsCount: { type: 'integer', nullable: true },
						},
					},
				},
			},
		},
	}),
	'letterboxd.listUserDiary': () => ({
		vendorId: 'letterboxd.user.diary.list',
		method: 'GET',
		path: '/v1/letterboxd/users/{username}/diary',
		fields: [['username', 'path', 'username']],
		input: {
			type: 'object',
			properties: {
				username: {
					type: 'string',
					minLength: 1,
					maxLength: 64,
					description:
						'Letterboxd username: letters, digits and `_`, e.g. `davidehrlich`. Input is lowercased. Required, no default; at most 64 characters.',
				},
			},
			required: ['username'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				user: { $ref: 'letterboxd.User', nullable: true },
				totalEntries: { type: 'integer', nullable: true },
				entries: {
					type: 'array',
					description:
						'The 50 most recent diary entries. One call returns these only.',
					items: {
						type: 'object',
						properties: {
							viewingId: { type: 'integer', nullable: true },
							film: { $ref: 'letterboxd.Similar' },
							watchedDate: { type: 'string', nullable: true },
							rating: { type: 'number', nullable: true },
							liked: { type: 'boolean' },
							rewatch: { type: 'boolean' },
							hasReview: { type: 'boolean' },
							entry: {
								type: 'integer',
								nullable: true,
								description:
									"The viewing's entry number from its URL (`/film/{slug}/{entry}/`); null for the first viewing.",
							},
							entryUrl: { type: 'string', nullable: true },
							reviewUrl: { type: 'string', nullable: true },
						},
					},
				},
			},
		},
	}),
	'letterboxd.listUserFilms': () => ({
		vendorId: 'letterboxd.user.films.list',
		method: 'GET',
		path: '/v1/letterboxd/users/{username}/films',
		fields: [['username', 'path', 'username']],
		input: {
			type: 'object',
			properties: {
				username: {
					type: 'string',
					minLength: 1,
					maxLength: 64,
					description:
						'Letterboxd username: letters, digits and `_`, e.g. `davidehrlich`. Input is lowercased. Required, no default; at most 64 characters.',
				},
			},
			required: ['username'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				user: { $ref: 'letterboxd.User', nullable: true },
				totalFilms: { type: 'integer', nullable: true },
				films: {
					type: 'array',
					description:
						'The first 72 films the member has watched, most recently watched first. One call returns these only.',
					items: {
						type: 'object',
						properties: {
							film: { $ref: 'letterboxd.Similar' },
							rating: { type: 'number', nullable: true },
							liked: { type: 'boolean' },
						},
					},
				},
			},
		},
	}),
	'letterboxd.listUserFollowers': () => ({
		vendorId: 'letterboxd.user.followers.list',
		method: 'GET',
		path: '/v1/letterboxd/users/{username}/followers',
		fields: [['username', 'path', 'username']],
		input: {
			type: 'object',
			properties: {
				username: {
					type: 'string',
					minLength: 1,
					maxLength: 64,
					description:
						'Letterboxd username: letters, digits and `_`, e.g. `davidehrlich`. Input is lowercased. Required, no default; at most 64 characters.',
				},
			},
			required: ['username'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				user: { $ref: 'letterboxd.User', nullable: true },
				users: { type: 'array', items: { $ref: 'letterboxd.User2' } },
			},
		},
	}),
	'letterboxd.listUserFollowing': () => ({
		vendorId: 'letterboxd.user.following.list',
		method: 'GET',
		path: '/v1/letterboxd/users/{username}/following',
		fields: [['username', 'path', 'username']],
		input: {
			type: 'object',
			properties: {
				username: {
					type: 'string',
					minLength: 1,
					maxLength: 64,
					description:
						'Letterboxd username: letters, digits and `_`, e.g. `davidehrlich`. Input is lowercased. Required, no default; at most 64 characters.',
				},
			},
			required: ['username'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				user: { $ref: 'letterboxd.User', nullable: true },
				users: {
					type: 'array',
					description:
						'The first 25 accounts the member follows. One call returns these only.',
					items: { $ref: 'letterboxd.User2' },
				},
			},
		},
	}),
	'letterboxd.listUserLists': () => ({
		vendorId: 'letterboxd.user.lists.list',
		method: 'GET',
		path: '/v1/letterboxd/users/{username}/lists',
		fields: [['username', 'path', 'username']],
		input: {
			type: 'object',
			properties: {
				username: {
					type: 'string',
					minLength: 1,
					maxLength: 64,
					description:
						'Letterboxd username: letters, digits and `_`, e.g. `davidehrlich`. Input is lowercased. Required, no default; at most 64 characters.',
				},
			},
			required: ['username'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				user: { $ref: 'letterboxd.User', nullable: true },
				lists: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							id: { type: 'integer', nullable: true },
							owner: { type: 'string', nullable: true },
							slug: { type: 'string' },
							title: { type: 'string' },
							url: { type: 'string' },
							filmCount: { type: 'integer', nullable: true },
							likes: { type: 'integer', nullable: true },
							comments: { type: 'integer', nullable: true },
							note: { type: 'string', nullable: true },
							posterSlugs: { type: 'array', items: { type: 'string' } },
						},
					},
				},
			},
		},
	}),
	'letterboxd.listUserReviews': () => ({
		vendorId: 'letterboxd.user.reviews.list',
		method: 'GET',
		path: '/v1/letterboxd/users/{username}/reviews',
		fields: [
			['username', 'path', 'username'],
			['labels', 'query', 'labels'],
		],
		input: {
			type: 'object',
			properties: {
				username: {
					type: 'string',
					minLength: 1,
					maxLength: 64,
					description:
						'Letterboxd username: letters, digits and `_`, e.g. `davidehrlich`. Input is lowercased. Required, no default; at most 64 characters.',
				},
				labels: {
					type: 'boolean',
					description:
						'Free AI labels on each row of the list, on by default. Each row gets `labels`: `question`, `complaint`, `purchaseIntent` and `sponsored` (true or false) and `sentiment` (`positive`, `neutral` or `negative`). Labels are model estimates and are never charged. Labels already made come back at once; the answer waits up to 0.7 seconds for new ones, and a row not labelled by then has `labels: null` and is labelled for your next call. Pass `true` to wait up to 2.5 seconds, or `false` to leave them out.',
				},
			},
			required: ['username'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				user: { $ref: 'letterboxd.User', nullable: true },
				reviews: {
					type: 'array',
					description:
						'The first 12 reviews. One call returns these only. The text is truncated when the review is longer; call the review route for the full text.',
					items: {
						type: 'object',
						properties: {
							id: { type: 'integer', nullable: true },
							author: {
								type: 'object',
								nullable: true,
								description:
									'Who wrote the review; null when the card does not name them.',
								properties: {
									username: { type: 'string' },
									displayName: { type: 'string', nullable: true },
								},
							},
							rating: { type: 'number', nullable: true },
							likes: { type: 'integer', nullable: true },
							commentCount: {
								type: 'integer',
								nullable: true,
								description:
									'Comments on the review; 0 when the card shows a like control but no comment link, null when the card shows neither.',
							},
							containsSpoilers: { type: 'boolean' },
							text: { type: 'string', nullable: true },
							textTruncated: { type: 'boolean' },
							watchedDate: { type: 'string', nullable: true },
							film: { $ref: 'letterboxd.Similar', nullable: true },
							tags: { type: 'array', items: { type: 'string' } },
							rewatch: {
								type: 'boolean',
								nullable: true,
								description:
									'Whether this was a rewatch; null when the card does not say.',
							},
							url: { type: 'string', nullable: true },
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
			},
		},
	}),
	'letterboxd.listUserTags': () => ({
		vendorId: 'letterboxd.user.tags.list',
		method: 'GET',
		path: '/v1/letterboxd/users/{username}/tags',
		fields: [['username', 'path', 'username']],
		input: {
			type: 'object',
			properties: {
				username: {
					type: 'string',
					minLength: 1,
					maxLength: 64,
					description:
						'Letterboxd username: letters, digits and `_`, e.g. `davidehrlich`. Input is lowercased. Required, no default; at most 64 characters.',
				},
			},
			required: ['username'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				user: { $ref: 'letterboxd.User', nullable: true },
				tags: {
					type: 'array',
					description:
						"The member's tags (up to 120), with their counts, most used first. One call returns these only.",
					items: {
						type: 'object',
						properties: {
							name: { type: 'string' },
							slug: { type: 'string' },
							count: { type: 'integer', nullable: true },
						},
					},
				},
			},
		},
	}),
	'letterboxd.listUserWatchlist': () => ({
		vendorId: 'letterboxd.user.watchlist.list',
		method: 'GET',
		path: '/v1/letterboxd/users/{username}/watchlist',
		fields: [['username', 'path', 'username']],
		input: {
			type: 'object',
			properties: {
				username: {
					type: 'string',
					minLength: 1,
					maxLength: 64,
					description:
						'Letterboxd username: letters, digits and `_`, e.g. `davidehrlich`. Input is lowercased. Required, no default; at most 64 characters.',
				},
			},
			required: ['username'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found', 'restricted'],
				},
				user: {
					$ref: 'letterboxd.User',
					nullable: true,
					description:
						"The member's public header; on `restricted`, only the requested `username` is filled.",
				},
				totalFilms: { type: 'integer', nullable: true },
				films: {
					type: 'array',
					description:
						'The first 28 films on the watchlist. One call returns these only.',
					items: { $ref: 'letterboxd.Similar' },
				},
			},
		},
	}),
};
export const letterboxdDefinitions: Record<string, () => unknown> = {
	'letterboxd.Similar': () => ({
		type: 'object',
		properties: {
			slug: { type: 'string' },
			id: { type: 'integer', nullable: true },
			shortCode: { type: 'string', nullable: true },
			shortUrl: { type: 'string', nullable: true },
			title: { type: 'string', nullable: true },
			year: { type: 'integer', nullable: true },
		},
	}),
	'letterboxd.User': () => ({
		type: 'object',
		properties: {
			username: { type: 'string' },
			displayName: { type: 'string', nullable: true },
			avatar: {
				type: 'string',
				nullable: true,
				description:
					'Avatar URL. Link only; the image is not hosted by Social Fetch.',
			},
			badge: {
				type: 'string',
				nullable: true,
				description:
					'Membership badge shown beside the name (e.g. `Patron`), or null when it is not included. The statistics route does not carry it.',
			},
		},
	}),
	'letterboxd.User2': () => ({
		type: 'object',
		properties: {
			username: { type: 'string' },
			displayName: { type: 'string', nullable: true },
			avatar: { type: 'string', nullable: true },
			badge: { type: 'string', nullable: true },
			followersCount: { type: 'integer', nullable: true },
			followingCount: { type: 'integer', nullable: true },
			filmsWatched: { type: 'integer', nullable: true },
			listsCount: { type: 'integer', nullable: true },
			likesCount: { type: 'integer', nullable: true },
		},
	}),
};
