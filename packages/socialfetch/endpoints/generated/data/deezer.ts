// Generated from https://www.socialfetch.dev/openapi.json. Edit the generator, not this file.
// Built on first use, one entry at a time. `unknown`: TypeScript widens literals this
// large and then rejects them, so manifest.ts gives them their type and a test checks each.
export const deezerOperations: Record<string, () => unknown> = {
	'deezer.getAlbum': () => ({
		vendorId: 'deezer.album.get',
		method: 'GET',
		path: '/v1/deezer/albums/{albumId}',
		fields: [
			['albumId', 'path', 'albumId'],
			['language', 'query', 'language'],
		],
		input: {
			type: 'object',
			properties: {
				albumId: {
					anyOf: [
						{ type: 'string', pattern: '^[1-9]\\d{0,11}$' },
						{ type: 'integer' },
					],
					description: 'Deezer album id, for example `302127`.',
				},
				language: {
					type: 'string',
					nullable: true,
					pattern: '^[a-z]{2}$',
					description:
						'Two-letter language code for editorial text, such as `fr`. Titles and names are not translated. Default: `en`.',
				},
			},
			required: ['albumId'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				requestedId: {
					type: 'string',
					nullable: true,
					description:
						'The album id asked for. It differs from `album.id` when Deezer has retired the id in favour of a replacement album.',
				},
				album: {
					type: 'object',
					nullable: true,
					properties: {
						id: { type: 'integer' },
						title: { type: 'string' },
						url: { type: 'string', nullable: true },
						images: { $ref: 'deezer.Image' },
						recordType: {
							type: 'string',
							nullable: true,
							enum: ['album', 'ep', 'single', 'compilation', null],
						},
						releasedAt: {
							type: 'string',
							nullable: true,
							description:
								"Release date. Deezer's original release date when it gives one, otherwise its release date. (YYYY-MM-DD).",
						},
						trackCount: { type: 'integer', nullable: true },
						fanCount: { type: 'integer', nullable: true },
						explicit: { type: 'boolean', nullable: true },
						artist: { $ref: 'deezer.Artist', nullable: true },
						upc: { type: 'string', nullable: true },
						label: { type: 'string', nullable: true },
						durationMs: { type: 'integer', nullable: true },
						originalReleasedAt: { type: 'string', nullable: true },
						physicalReleasedAt: { type: 'string', nullable: true },
						subtypes: {
							type: 'object',
							nullable: true,
							description:
								'Kinds of release Deezer assigns to the album. Null when the album record does not report a subtype; the batch lookup reports the flags.',
							properties: {
								studio: { type: 'boolean' },
								live: { type: 'boolean' },
								compilation: { type: 'boolean' },
								karaoke: { type: 'boolean' },
							},
						},
						genres: {
							type: 'array',
							items: {
								type: 'object',
								properties: {
									id: { type: 'integer' },
									name: { type: 'string' },
								},
							},
						},
						primaryGenreId: { type: 'integer', nullable: true },
						explicitness: { $ref: 'deezer.Explicitness', nullable: true },
						available: { type: 'boolean', nullable: true },
						copyright: { type: 'string', nullable: true },
						phonogramCopyright: { type: 'string', nullable: true },
						artists: {
							type: 'array',
							items: {
								type: 'object',
								properties: {
									id: { type: 'integer' },
									name: { type: 'string' },
									url: { type: 'string', nullable: true },
									images: { $ref: 'deezer.Image' },
									role: {
										type: 'string',
										nullable: true,
										description:
											'How the artist is credited on the item: `main`, `featured`, or the credit as Deezer words it.',
									},
								},
							},
						},
						credits: { type: 'array', items: { $ref: 'deezer.Credit' } },
						tracks: {
							type: 'array',
							description:
								"The album's tracks, in order. A very large album is bounded to 2,000 rows; `tracksComplete` says whether every track is here.",
							items: { $ref: 'deezer.Track' },
						},
						tracksComplete: {
							type: 'boolean',
							description:
								'Whether `tracks` holds every track. False when the album has more tracks than the 2,000-row bound, or a page lost rows.',
						},
					},
				},
			},
		},
	}),
	'deezer.getAlbumByUpc': () => ({
		vendorId: 'deezer.album.by_upc.get',
		method: 'GET',
		path: '/v1/deezer/albums/upc/{upc}',
		fields: [
			['upc', 'path', 'upc'],
			['language', 'query', 'language'],
		],
		input: {
			type: 'object',
			properties: {
				upc: {
					type: 'string',
					pattern: '^\\d{8,14}$',
					description:
						'UPC or EAN barcode of the album, for example `724384960650`.',
				},
				language: {
					type: 'string',
					nullable: true,
					pattern: '^[a-z]{2}$',
					description:
						'Two-letter language code for editorial text, such as `fr`. Titles and names are not translated. Default: `en`.',
				},
			},
			required: ['upc'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				requestedId: {
					type: 'string',
					nullable: true,
					description:
						'The album id asked for. It differs from `album.id` when Deezer has retired the id in favour of a replacement album.',
				},
				album: {
					type: 'object',
					nullable: true,
					properties: {
						id: { type: 'integer' },
						title: { type: 'string' },
						url: { type: 'string', nullable: true },
						images: { $ref: 'deezer.Image' },
						recordType: {
							type: 'string',
							nullable: true,
							enum: ['album', 'ep', 'single', 'compilation', null],
						},
						releasedAt: {
							type: 'string',
							nullable: true,
							description:
								"Release date. Deezer's original release date when it gives one, otherwise its release date. (YYYY-MM-DD).",
						},
						trackCount: { type: 'integer', nullable: true },
						fanCount: { type: 'integer', nullable: true },
						explicit: { type: 'boolean', nullable: true },
						artist: { $ref: 'deezer.Artist', nullable: true },
						upc: { type: 'string', nullable: true },
						label: { type: 'string', nullable: true },
						durationMs: { type: 'integer', nullable: true },
						originalReleasedAt: { type: 'string', nullable: true },
						physicalReleasedAt: { type: 'string', nullable: true },
						subtypes: {
							type: 'object',
							nullable: true,
							description:
								'Kinds of release Deezer assigns to the album. Null when the album record does not report a subtype; the batch lookup reports the flags.',
							properties: {
								studio: { type: 'boolean' },
								live: { type: 'boolean' },
								compilation: { type: 'boolean' },
								karaoke: { type: 'boolean' },
							},
						},
						genres: {
							type: 'array',
							items: {
								type: 'object',
								properties: {
									id: { type: 'integer' },
									name: { type: 'string' },
								},
							},
						},
						primaryGenreId: { type: 'integer', nullable: true },
						explicitness: { $ref: 'deezer.Explicitness', nullable: true },
						available: { type: 'boolean', nullable: true },
						copyright: { type: 'string', nullable: true },
						phonogramCopyright: { type: 'string', nullable: true },
						artists: {
							type: 'array',
							items: {
								type: 'object',
								properties: {
									id: { type: 'integer' },
									name: { type: 'string' },
									url: { type: 'string', nullable: true },
									images: { $ref: 'deezer.Image' },
									role: {
										type: 'string',
										nullable: true,
										description:
											'How the artist is credited on the item: `main`, `featured`, or the credit as Deezer words it.',
									},
								},
							},
						},
						credits: { type: 'array', items: { $ref: 'deezer.Credit' } },
						tracks: {
							type: 'array',
							description:
								"The album's tracks, in order. A very large album is bounded to 2,000 rows; `tracksComplete` says whether every track is here.",
							items: { $ref: 'deezer.Track' },
						},
						tracksComplete: {
							type: 'boolean',
							description:
								'Whether `tracks` holds every track. False when the album has more tracks than the 2,000-row bound, or a page lost rows.',
						},
					},
				},
			},
		},
	}),
	'deezer.getAlbums': () => ({
		vendorId: 'deezer.albums.batch.get',
		method: 'GET',
		path: '/v1/deezer/albums',
		fields: [['ids', 'query', 'ids', 'comma']],
		input: {
			type: 'object',
			properties: {
				ids: {
					type: 'array',
					minItems: 1,
					maxItems: 200,
					description: 'Comma-separated Deezer album ids, 1 to 200.',
					items: {
						anyOf: [
							{ type: 'string', pattern: '^[1-9]\\d{0,11}$' },
							{ type: 'integer' },
						],
					},
				},
			},
			required: ['ids'],
		},
		output: {
			type: 'object',
			properties: {
				requested: { type: 'integer' },
				albums: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							id: { type: 'integer' },
							title: { type: 'string' },
							url: { type: 'string', nullable: true },
							images: { $ref: 'deezer.Image' },
							recordType: {
								type: 'string',
								nullable: true,
								enum: ['album', 'ep', 'single', 'compilation', null],
							},
							releasedAt: {
								type: 'string',
								nullable: true,
								description:
									"Release date. Deezer's original release date when it gives one, otherwise its release date. (YYYY-MM-DD).",
							},
							trackCount: { type: 'integer', nullable: true },
							fanCount: { type: 'integer', nullable: true },
							explicit: { type: 'boolean', nullable: true },
							artist: { $ref: 'deezer.Artist', nullable: true },
							label: { type: 'string', nullable: true },
							mostPopularTrackId: { type: 'integer', nullable: true },
							subtypes: {
								type: 'object',
								nullable: true,
								description:
									'Kinds of release Deezer assigns to the album. Null when the record does not report a subtype.',
								properties: {
									studio: { type: 'boolean' },
									live: { type: 'boolean' },
									compilation: { type: 'boolean' },
									karaoke: { type: 'boolean' },
								},
							},
							hasAiContent: { type: 'boolean', nullable: true },
							isDolbyAtmos: { type: 'boolean', nullable: true },
							isExclusive: { type: 'boolean', nullable: true },
							copyright: { type: 'string', nullable: true },
							durationMs: { type: 'integer', nullable: true },
						},
					},
				},
				notFoundIds: { type: 'array', items: { type: 'integer' } },
			},
		},
	}),
	'deezer.getArtist': () => ({
		vendorId: 'deezer.artist.get',
		method: 'GET',
		path: '/v1/deezer/artists/{artistId}',
		fields: [
			['artistId', 'path', 'artistId'],
			['language', 'query', 'language'],
		],
		input: {
			type: 'object',
			properties: {
				artistId: {
					anyOf: [
						{ type: 'string', pattern: '^[1-9]\\d{0,11}$' },
						{ type: 'integer' },
					],
					description: 'Deezer artist id, for example `27`.',
				},
				language: {
					type: 'string',
					nullable: true,
					pattern: '^[a-z]{2}$',
					description:
						'Two-letter language code for editorial text, such as `fr`. Titles and names are not translated. Default: `en`.',
				},
			},
			required: ['artistId'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				artist: {
					type: 'object',
					nullable: true,
					properties: {
						id: { type: 'integer' },
						name: { type: 'string' },
						url: { type: 'string', nullable: true },
						images: { $ref: 'deezer.Image' },
						fanCount: { type: 'integer', nullable: true },
						albumCount: { type: 'integer', nullable: true },
						biography: {
							type: 'object',
							nullable: true,
							properties: {
								html: { type: 'string' },
								summary: { type: 'string', nullable: true },
							},
						},
						links: {
							type: 'object',
							properties: {
								website: { type: 'string', nullable: true },
								twitter: { type: 'string', nullable: true },
								facebook: { type: 'string', nullable: true },
							},
						},
						banner: {
							type: 'object',
							nullable: true,
							properties: {
								image: { $ref: 'deezer.Image' },
								backgroundColor: { type: 'string', nullable: true },
								credit: { type: 'string', nullable: true },
							},
						},
						names: {
							type: 'object',
							additionalProperties: { type: 'string' },
							description:
								"The artist's name in other languages and scripts, keyed by language tag.",
						},
						hasMix: { type: 'boolean', nullable: true },
						mostPopularRelease: {
							$ref: 'deezer.MostPopularRelease',
							nullable: true,
						},
						featuredPlaylists: {
							type: 'array',
							description:
								"Playlists the artist or Deezer's editors feature on the artist page.",
							items: { $ref: 'deezer.FeaturedPlaylist' },
						},
					},
				},
			},
		},
	}),
	'deezer.getArtistMix': () => ({
		vendorId: 'deezer.artist.mix.list',
		method: 'GET',
		path: '/v1/deezer/artists/{artistId}/mix',
		fields: [['artistId', 'path', 'artistId']],
		input: {
			type: 'object',
			properties: {
				artistId: {
					anyOf: [
						{ type: 'string', pattern: '^[1-9]\\d{0,11}$' },
						{ type: 'integer' },
					],
					description: 'Deezer artist id, for example `27`.',
				},
			},
			required: ['artistId'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				tracks: {
					type: 'array',
					description:
						'A mix of tracks by the artist and similar artists. About 25 tracks; the mix changes from one call to the next.',
					items: { $ref: 'deezer.Track' },
				},
			},
		},
	}),
	'deezer.getArtists': () => ({
		vendorId: 'deezer.artists.batch.get',
		method: 'GET',
		path: '/v1/deezer/artists',
		fields: [['ids', 'query', 'ids', 'comma']],
		input: {
			type: 'object',
			properties: {
				ids: {
					type: 'array',
					minItems: 1,
					maxItems: 200,
					description: 'Comma-separated Deezer artist ids, 1 to 200.',
					items: {
						anyOf: [
							{ type: 'string', pattern: '^[1-9]\\d{0,11}$' },
							{ type: 'integer' },
						],
					},
				},
			},
			required: ['ids'],
		},
		output: {
			type: 'object',
			properties: {
				requested: { type: 'integer' },
				artists: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							id: { type: 'integer' },
							name: { type: 'string' },
							url: { type: 'string', nullable: true },
							images: { $ref: 'deezer.Image' },
							fanCount: { type: 'integer', nullable: true },
							onTour: { type: 'boolean', nullable: true },
							isPlaceholder: { type: 'boolean', nullable: true },
							hasPartialDiscography: { type: 'boolean', nullable: true },
							biography: {
								type: 'object',
								nullable: true,
								properties: { html: { type: 'string' } },
							},
							links: {
								type: 'object',
								properties: {
									website: { type: 'string', nullable: true },
									twitter: { type: 'string', nullable: true },
									facebook: { type: 'string', nullable: true },
									instagram: { type: 'string', nullable: true },
								},
							},
						},
					},
				},
				notFoundIds: { type: 'array', items: { type: 'integer' } },
			},
		},
	}),
	'deezer.getCharts': () => ({
		vendorId: 'deezer.charts.get',
		method: 'GET',
		path: '/v1/deezer/charts',
		fields: [
			['type', 'query', 'type'],
			['genreId', 'query', 'genreId'],
			['country', 'query', 'country'],
			['limit', 'query', 'limit'],
		],
		input: {
			type: 'object',
			properties: {
				type: {
					type: 'string',
					enum: ['tracks', 'albums', 'artists', 'playlists', 'podcasts'],
					description: 'Which chart. Default: `tracks`.',
				},
				genreId: {
					anyOf: [
						{ type: 'string', pattern: '^(0|[1-9]\\d{0,5})$' },
						{ type: 'integer' },
					],
					description:
						'Genre id from the genres list; `0` (default) is all genres.',
				},
				country: {
					type: 'string',
					nullable: true,
					pattern: '^[A-Z]{2}$',
					description:
						"Two-letter country code for the tracks chart, for example `BR`. Only with `type=tracks` and all genres; the other charts follow Deezer's default region.",
				},
				limit: {
					type: 'integer',
					minimum: 1,
					maximum: 300,
					description: 'Items per page, 1 to 300. Default: 100.',
				},
			},
			required: [],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				type: {
					type: 'string',
					enum: ['tracks', 'albums', 'artists', 'playlists', 'podcasts'],
				},
				genreId: { type: 'integer' },
				country: {
					type: 'string',
					nullable: true,
					description:
						"Country of the tracks chart; null for the charts that follow Deezer's default region.",
				},
				tracks: {
					type: 'array',
					nullable: true,
					description:
						'Chart when `type` is `tracks`; otherwise null. Rows in a country chart carry no preview link or expiry, popularity rank, playable flag, short title, version, track number or disc number, so those fields are null.',
					items: { $ref: 'deezer.Track' },
				},
				albums: {
					type: 'array',
					nullable: true,
					items: { $ref: 'deezer.MostPopularRelease' },
				},
				artists: {
					type: 'array',
					nullable: true,
					items: { $ref: 'deezer.Artist2' },
				},
				playlists: {
					type: 'array',
					nullable: true,
					items: { $ref: 'deezer.FeaturedPlaylist' },
				},
				podcasts: {
					type: 'array',
					nullable: true,
					items: { $ref: 'deezer.Podcast' },
				},
				windowLimited: {
					type: 'boolean',
					description:
						'Whether the chart window was smaller than `limit`. The country tracks chart holds at most 100 rows.',
				},
			},
		},
	}),
	'deezer.getEpisode': () => ({
		vendorId: 'deezer.episode.get',
		method: 'GET',
		path: '/v1/deezer/episodes/{episodeId}',
		fields: [['episodeId', 'path', 'episodeId']],
		input: {
			type: 'object',
			properties: {
				episodeId: {
					anyOf: [
						{ type: 'string', pattern: '^[1-9]\\d{0,11}$' },
						{ type: 'integer' },
					],
					description: 'Deezer podcast episode id, for example `871770701`.',
				},
			},
			required: ['episodeId'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				episode: {
					type: 'object',
					nullable: true,
					properties: {
						id: { type: 'integer' },
						title: { type: 'string' },
						url: { type: 'string', nullable: true },
						images: { $ref: 'deezer.Image' },
						description: { type: 'string', nullable: true },
						durationMs: { type: 'integer', nullable: true },
						releasedAt: { type: 'string', nullable: true },
						available: { type: 'boolean', nullable: true },
						explicit: {
							type: 'boolean',
							nullable: true,
							description:
								'Whether the show the episode belongs to is marked explicit (Deezer flags it per show).',
						},
						show: {
							type: 'object',
							nullable: true,
							properties: {
								id: { type: 'integer' },
								title: { type: 'string', nullable: true },
							},
						},
						audioUrl: {
							type: 'string',
							nullable: true,
							description:
								"The publisher's own audio file, as Deezer links it. Often goes through a tracking redirect.",
						},
						showTitle: { type: 'string', nullable: true },
						isDirectStream: { type: 'boolean', nullable: true },
					},
				},
			},
		},
	}),
	'deezer.getEvent': () => ({
		vendorId: 'deezer.event.get',
		method: 'GET',
		path: '/v1/deezer/events/{eventId}',
		fields: [['eventId', 'path', 'eventId']],
		input: {
			type: 'object',
			properties: {
				eventId: {
					anyOf: [
						{ type: 'string', pattern: '^[1-9]\\d{0,11}$' },
						{ type: 'integer' },
					],
					description:
						'Deezer event id, for example `13515852`. An event id stops resolving after its date, so take a current id from the events list.',
				},
			},
			required: ['eventId'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				event: {
					type: 'object',
					nullable: true,
					properties: {
						id: { type: 'integer' },
						name: { type: 'string' },
						url: {
							type: 'string',
							nullable: true,
							description:
								'Public page of the event on the ticketing and listings site.',
						},
						startAt: {
							type: 'string',
							nullable: true,
							description:
								'When the event starts. Midnight UTC when the listing gives only a date (ISO-8601, UTC).',
						},
						hasTime: {
							type: 'boolean',
							nullable: true,
							description:
								'Whether `startAt` carries a time of day. Null when Deezer does not say (event lookups and searches).',
						},
						status: {
							type: 'string',
							nullable: true,
							description:
								'Event status: `PENDING`, `STARTED`, `ENDED`, `CANCELLED` or `POSTPONED`.',
						},
						venue: { type: 'string', nullable: true },
						city: { type: 'string', nullable: true },
						countryCode: { type: 'string', nullable: true },
						coordinates: {
							type: 'object',
							nullable: true,
							description:
								'Venue coordinates when the listing provides them; null on a single event lookup or a search.',
							properties: {
								latitude: { type: 'number', nullable: true },
								longitude: { type: 'number', nullable: true },
							},
						},
						types: { $ref: 'deezer.Type' },
						performers: { type: 'array', items: { $ref: 'deezer.Performer' } },
						performersTruncated: {
							type: 'boolean',
							description:
								'Whether the bill has more acts than the lookup returns (100 for an event lookup, 15 in a list).',
						},
						description: { type: 'string', nullable: true },
						durationMinutes: { type: 'integer', nullable: true },
					},
				},
			},
		},
	}),
	'deezer.getOembed': () => ({
		vendorId: 'deezer.oembed.get',
		method: 'GET',
		path: '/v1/deezer/oembed',
		fields: [['url', 'query', 'url']],
		input: {
			type: 'object',
			properties: {
				url: {
					type: 'string',
					maxLength: 300,
					description:
						'A Deezer track, album, playlist, show or episode page URL.',
				},
			},
			required: ['url'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				embed: {
					type: 'object',
					nullable: true,
					properties: {
						entity: {
							type: 'string',
							description:
								'What the URL points at: `track`, `album`, `playlist`, `show` or `episode`.',
						},
						id: { type: 'integer' },
						url: { type: 'string' },
						title: { type: 'string' },
						authorName: { type: 'string', nullable: true },
						thumbnailUrl: { type: 'string', nullable: true },
						thumbnailWidth: { type: 'integer', nullable: true },
						thumbnailHeight: { type: 'integer', nullable: true },
						html: { type: 'string' },
						width: { type: 'integer', nullable: true },
						height: { type: 'integer', nullable: true },
					},
				},
			},
		},
	}),
	'deezer.getPages': () => ({
		vendorId: 'deezer.pages.get',
		method: 'GET',
		path: '/v1/deezer/pages',
		fields: [
			['path', 'query', 'path'],
			['language', 'query', 'language'],
		],
		input: {
			type: 'object',
			properties: {
				path: {
					type: 'string',
					minLength: 1,
					maxLength: 120,
					pattern: '^(home|channels\\/[A-Za-z0-9_\\-/]{1,100})$',
					description:
						"Which page: `home`, `channels/explore`, `channels/charts`, `channels/moods`, `channels/genres`, `channels/radios`, `channels/podcasts`, any `channels/{slug}` or a section's `moreTarget`. Default: `home`.",
				},
				language: {
					type: 'string',
					nullable: true,
					pattern: '^[a-z]{2}$',
					description:
						'Two-letter language code for editorial text, such as `fr`. Titles and names are not translated. Default: `en`.',
				},
			},
			required: [],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				path: { type: 'string' },
				title: { type: 'string', nullable: true },
				sections: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							id: { type: 'string', nullable: true },
							title: { type: 'string', nullable: true },
							layout: { type: 'string', nullable: true },
							hasMore: { type: 'boolean' },
							moreTarget: {
								type: 'string',
								nullable: true,
								description:
									'A `path` to pass to this endpoint for the rest of the section.',
							},
							items: {
								type: 'array',
								items: {
									type: 'object',
									properties: {
										kind: {
											type: 'string',
											enum: [
												'playlist',
												'album',
												'artist',
												'show',
												'channel',
												'station',
												'other',
											],
										},
										id: { type: 'string', nullable: true },
										title: { type: 'string', nullable: true },
										subtitle: { type: 'string', nullable: true },
										url: { type: 'string', nullable: true },
										images: { $ref: 'deezer.Image' },
										trackCount: { type: 'integer', nullable: true },
										fanCount: { type: 'integer', nullable: true },
									},
								},
							},
						},
					},
				},
			},
		},
	}),
	'deezer.getPlaylist': () => ({
		vendorId: 'deezer.playlist.get',
		method: 'GET',
		path: '/v1/deezer/playlists/{playlistId}',
		fields: [
			['playlistId', 'path', 'playlistId'],
			['language', 'query', 'language'],
		],
		input: {
			type: 'object',
			properties: {
				playlistId: {
					anyOf: [
						{ type: 'string', pattern: '^[1-9]\\d{0,11}$' },
						{ type: 'integer' },
					],
					description: 'Deezer playlist id, for example `908622995`.',
				},
				language: {
					type: 'string',
					nullable: true,
					pattern: '^[a-z]{2}$',
					description:
						'Two-letter language code for editorial text, such as `fr`. Titles and names are not translated. Default: `en`.',
				},
			},
			required: ['playlistId'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				playlist: {
					type: 'object',
					nullable: true,
					description:
						'The playlist when found; otherwise null. A private or deleted playlist is also null.',
					properties: {
						id: { type: 'integer' },
						title: { type: 'string' },
						url: { type: 'string', nullable: true },
						images: { $ref: 'deezer.Image' },
						trackCount: { type: 'integer', nullable: true },
						fanCount: { type: 'integer', nullable: true },
						durationMs: { type: 'integer', nullable: true },
						description: { type: 'string', nullable: true },
						isPublic: { type: 'boolean', nullable: true },
						creator: {
							type: 'object',
							nullable: true,
							properties: {
								id: { type: 'integer' },
								name: { type: 'string', nullable: true },
							},
						},
						isCollaborative: { type: 'boolean', nullable: true },
						isEditorial: { type: 'boolean', nullable: true },
						isSponsored: { type: 'boolean', nullable: true },
						hasLinkedArtist: { type: 'boolean', nullable: true },
						createdAt: { type: 'string', nullable: true },
						updatedAt: { type: 'string', nullable: true },
					},
				},
			},
		},
	}),
	'deezer.getPlaylists': () => ({
		vendorId: 'deezer.playlists.batch.get',
		method: 'GET',
		path: '/v1/deezer/playlists',
		fields: [['ids', 'query', 'ids', 'comma']],
		input: {
			type: 'object',
			properties: {
				ids: {
					type: 'array',
					minItems: 1,
					maxItems: 200,
					description: 'Comma-separated Deezer playlist ids, 1 to 200.',
					items: {
						anyOf: [
							{ type: 'string', pattern: '^[1-9]\\d{0,11}$' },
							{ type: 'integer' },
						],
					},
				},
			},
			required: ['ids'],
		},
		output: {
			type: 'object',
			properties: {
				requested: { type: 'integer' },
				playlists: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							id: { type: 'integer' },
							title: { type: 'string' },
							url: { type: 'string', nullable: true },
							images: { $ref: 'deezer.Image' },
							trackCount: { type: 'integer', nullable: true },
							fanCount: { type: 'integer', nullable: true },
							durationMs: { type: 'integer', nullable: true },
							description: { type: 'string', nullable: true },
							isPublic: { type: 'boolean', nullable: true },
							creator: {
								type: 'object',
								nullable: true,
								properties: {
									id: { type: 'integer' },
									name: { type: 'string', nullable: true },
								},
							},
							isEditorial: { type: 'boolean', nullable: true },
							isSponsored: { type: 'boolean', nullable: true },
							isAlgorithmic: { type: 'boolean', nullable: true },
							isChart: { type: 'boolean', nullable: true },
						},
					},
				},
				notFoundIds: { type: 'array', items: { type: 'integer' } },
			},
		},
	}),
	'deezer.getShow': () => ({
		vendorId: 'deezer.show.get',
		method: 'GET',
		path: '/v1/deezer/shows/{showId}',
		fields: [
			['showId', 'path', 'showId'],
			['language', 'query', 'language'],
		],
		input: {
			type: 'object',
			properties: {
				showId: {
					anyOf: [
						{ type: 'string', pattern: '^[1-9]\\d{0,11}$' },
						{ type: 'integer' },
					],
					description: 'Deezer podcast show id, for example `1000702442`.',
				},
				language: {
					type: 'string',
					nullable: true,
					pattern: '^[a-z]{2}$',
					description:
						'Two-letter language code for editorial text, such as `fr`. Titles and names are not translated. Default: `en`.',
				},
			},
			required: ['showId'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				show: {
					type: 'object',
					nullable: true,
					properties: {
						id: { type: 'integer' },
						title: { type: 'string' },
						url: { type: 'string', nullable: true },
						images: { $ref: 'deezer.Image' },
						description: { type: 'string', nullable: true },
						fanCount: {
							type: 'integer',
							nullable: true,
							description:
								'Number of fans. Null when the show record carries no fan count.',
						},
						available: { type: 'boolean', nullable: true },
						episodeCount: { type: 'integer', nullable: true },
						isExplicit: { type: 'boolean', nullable: true },
						language: {
							type: 'string',
							nullable: true,
							description:
								'Language code of the show; null when the show record does not carry one.',
						},
						publisher: { type: 'string', nullable: true },
						genres: {
							type: 'array',
							description:
								'Genres Deezer assigns to the show; empty when the show record carries none.',
							items: {
								type: 'object',
								properties: {
									id: { type: 'integer' },
									name: { type: 'string' },
								},
							},
						},
						isAdvertisingAllowed: { type: 'boolean', nullable: true },
					},
				},
			},
		},
	}),
	'deezer.getStation': () => ({
		vendorId: 'deezer.station.get',
		method: 'GET',
		path: '/v1/deezer/stations/{stationId}',
		fields: [['stationId', 'path', 'stationId']],
		input: {
			type: 'object',
			properties: {
				stationId: {
					anyOf: [
						{ type: 'string', pattern: '^[1-9]\\d{0,11}$' },
						{ type: 'integer' },
					],
					description: 'Deezer internet radio station id, for example `15202`.',
				},
			},
			required: ['stationId'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				station: {
					type: 'object',
					nullable: true,
					properties: {
						id: { type: 'integer' },
						name: { type: 'string' },
						images: { $ref: 'deezer.Image' },
						country: { type: 'string', nullable: true },
						description: { type: 'string', nullable: true },
						streams: {
							type: 'array',
							items: {
								type: 'object',
								properties: {
									url: { type: 'string' },
									codec: { type: 'string', nullable: true },
									bitrateKbps: { type: 'integer', nullable: true },
								},
							},
						},
					},
				},
			},
		},
	}),
	'deezer.getTrack': () => ({
		vendorId: 'deezer.track.get',
		method: 'GET',
		path: '/v1/deezer/tracks/{trackId}',
		fields: [
			['trackId', 'path', 'trackId'],
			['language', 'query', 'language'],
		],
		input: {
			type: 'object',
			properties: {
				trackId: {
					anyOf: [
						{ type: 'string', pattern: '^[1-9]\\d{0,11}$' },
						{ type: 'integer' },
					],
					description: 'Deezer track id, for example `3135556`.',
				},
				language: {
					type: 'string',
					nullable: true,
					pattern: '^[a-z]{2}$',
					description:
						'Two-letter language code for editorial text, such as `fr`. Titles and names are not translated. Default: `en`.',
				},
			},
			required: ['trackId'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				track: { $ref: 'deezer.Track2', nullable: true },
			},
		},
	}),
	'deezer.getTrackByIsrc': () => ({
		vendorId: 'deezer.track.by_isrc.get',
		method: 'GET',
		path: '/v1/deezer/tracks/isrc/{isrc}',
		fields: [
			['isrc', 'path', 'isrc'],
			['language', 'query', 'language'],
		],
		input: {
			type: 'object',
			properties: {
				isrc: {
					type: 'string',
					pattern: '^[A-Z]{2}[A-Z0-9]{3}\\d{7}$',
					description: 'ISRC of the recording, for example `GBDUW0000059`.',
				},
				language: {
					type: 'string',
					nullable: true,
					pattern: '^[a-z]{2}$',
					description:
						'Two-letter language code for editorial text, such as `fr`. Titles and names are not translated. Default: `en`.',
				},
			},
			required: ['isrc'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				track: { $ref: 'deezer.Track2', nullable: true },
			},
		},
	}),
	'deezer.getTrackLyrics': () => ({
		vendorId: 'deezer.track.lyrics.get',
		method: 'GET',
		path: '/v1/deezer/tracks/{trackId}/lyrics',
		fields: [['trackId', 'path', 'trackId']],
		input: {
			type: 'object',
			properties: {
				trackId: {
					anyOf: [
						{ type: 'string', pattern: '^[1-9]\\d{0,11}$' },
						{ type: 'integer' },
					],
					description: 'Deezer track id, for example `3135556`.',
				},
			},
			required: ['trackId'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				trackId: { type: 'integer' },
				lyrics: {
					type: 'object',
					nullable: true,
					description:
						'The lyrics. Null when the track exists but Deezer shows no lyrics for it, and when it is not found.',
					properties: {
						text: { type: 'string', nullable: true },
						lines: {
							type: 'array',
							description:
								'Lines synchronised to the audio; empty when Deezer has none.',
							items: {
								type: 'object',
								properties: {
									text: { type: 'string' },
									translation: { type: 'string', nullable: true },
									startMs: {
										type: 'integer',
										nullable: true,
										description:
											'When the line starts, in milliseconds from the start of the track.',
									},
									durationMs: { type: 'integer', nullable: true },
									timestamp: { type: 'string', nullable: true },
								},
							},
						},
						wordTimedLines: {
							type: 'array',
							items: {
								type: 'object',
								properties: {
									startMs: { type: 'integer', nullable: true },
									endMs: { type: 'integer', nullable: true },
									words: {
										type: 'array',
										items: {
											type: 'object',
											properties: {
												text: { type: 'string' },
												startMs: { type: 'integer', nullable: true },
												endMs: { type: 'integer', nullable: true },
											},
										},
									},
								},
							},
						},
						writers: { type: 'string', nullable: true },
						copyright: { type: 'string', nullable: true },
						licence: { type: 'string', nullable: true },
						hasSyncedLyrics: { type: 'boolean', nullable: true },
					},
				},
			},
		},
	}),
	'deezer.getTracks': () => ({
		vendorId: 'deezer.tracks.batch.get',
		method: 'GET',
		path: '/v1/deezer/tracks',
		fields: [['ids', 'query', 'ids', 'comma']],
		input: {
			type: 'object',
			properties: {
				ids: {
					type: 'array',
					minItems: 1,
					maxItems: 200,
					description: 'Comma-separated Deezer track ids, 1 to 200.',
					items: {
						anyOf: [
							{ type: 'string', pattern: '^[1-9]\\d{0,11}$' },
							{ type: 'integer' },
						],
					},
				},
			},
			required: ['ids'],
		},
		output: {
			type: 'object',
			properties: {
				requested: { type: 'integer' },
				tracks: {
					type: 'array',
					items: {
						$ref: 'deezer.Track2',
						description:
							'A Deezer track. Batch lookups omit bpm, copyright, credits, available countries, subscription-only countries, other releases, updatedAt and artist pictures, so those fields are null or empty there.',
					},
				},
				notFoundIds: { type: 'array', items: { type: 'integer' } },
			},
		},
	}),
	'deezer.getUser': () => ({
		vendorId: 'deezer.user.get',
		method: 'GET',
		path: '/v1/deezer/users/{userId}',
		fields: [['userId', 'path', 'userId']],
		input: {
			type: 'object',
			properties: {
				userId: {
					anyOf: [
						{ type: 'string', pattern: '^[1-9]\\d{0,11}$' },
						{ type: 'integer' },
					],
					description: 'Deezer account id, for example `753546365`.',
				},
			},
			required: ['userId'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				user: { $ref: 'deezer.User', nullable: true },
			},
		},
	}),
	'deezer.listArtistAlbums': () => ({
		vendorId: 'deezer.artist.albums.list',
		method: 'GET',
		path: '/v1/deezer/artists/{artistId}/albums',
		fields: [
			['artistId', 'path', 'artistId'],
			['role', 'query', 'role'],
			['includeNonOfficial', 'query', 'includeNonOfficial'],
			['recordType', 'query', 'recordType'],
			['subType', 'query', 'subType'],
			['sort', 'query', 'sort'],
			['limit', 'query', 'limit'],
			['cursor', 'query', 'cursor'],
		],
		input: {
			type: 'object',
			properties: {
				artistId: {
					anyOf: [
						{ type: 'string', pattern: '^[1-9]\\d{0,11}$' },
						{ type: 'integer' },
					],
					description: 'Deezer artist id, for example `27`.',
				},
				role: {
					type: 'string',
					enum: ['main', 'featured'],
					description:
						"`main` (default) lists the artist's own releases; `featured` lists releases they appear on.",
				},
				includeNonOfficial: {
					type: 'boolean',
					description:
						'Also list releases that are not official artist releases but credit the artist. Default: false.',
				},
				recordType: {
					type: 'string',
					enum: ['album', 'ep', 'single'],
					description: 'Only releases of this type.',
				},
				subType: {
					type: 'string',
					enum: ['studio', 'live', 'compilation', 'karaoke'],
					description: 'Only releases of this kind.',
				},
				sort: {
					type: 'string',
					enum: ['title', 'newest', 'popular'],
					description: 'Order of the list. Default: `newest`.',
				},
				limit: {
					type: 'integer',
					minimum: 1,
					maximum: 500,
					description: 'Items per page, 1 to 500. Default: 100.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 1000,
					description:
						'Pass `page.nextCursor` from the previous response to get the next page. Keep the other parameters the same.',
				},
			},
			required: ['artistId'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				albums: { type: 'array', items: { $ref: 'deezer.MostPopularRelease' } },
				page: { $ref: 'deezer.Page' },
				windowLimited: {
					type: 'boolean',
					description:
						'True when Deezer stops listing at 500 releases for this combination of filters; narrow the filters (role, type, kind) to reach the rest.',
				},
			},
		},
	}),
	'deezer.listArtistEvents': () => ({
		vendorId: 'deezer.artist.events.list',
		method: 'GET',
		path: '/v1/deezer/artists/{artistId}/events',
		fields: [
			['artistId', 'path', 'artistId'],
			['type', 'query', 'type'],
			['near', 'query', 'near'],
			['limit', 'query', 'limit'],
			['cursor', 'query', 'cursor'],
		],
		input: {
			type: 'object',
			properties: {
				artistId: {
					anyOf: [
						{ type: 'string', pattern: '^[1-9]\\d{0,11}$' },
						{ type: 'integer' },
					],
					description: 'Deezer artist id, for example `119`.',
				},
				type: {
					type: 'string',
					enum: ['concert', 'festival'],
					description: 'Only this kind of event. Default: both.',
				},
				near: {
					type: 'string',
					pattern: '^-?\\d{1,3}(\\.\\d+)?,-?\\d{1,3}(\\.\\d+)?$',
					description:
						'Sort by distance from this point, `latitude,longitude`. Default: soonest first. With `near`, `type` is applied to each page after Deezer sorts by distance, so a page can hold fewer than `limit` events.',
				},
				limit: {
					type: 'integer',
					minimum: 1,
					maximum: 100,
					description: 'Items per page, 1 to 100. Default: 50.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 1000,
					description:
						'Pass `page.nextCursor` from the previous response to get the next page. Keep the other parameters the same.',
				},
			},
			required: ['artistId'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				onTour: { type: 'boolean', nullable: true },
				events: {
					type: 'array',
					description:
						'Events Deezer still marks as pending. Check `startAt`; a pending event can already have started.',
					items: { $ref: 'deezer.Event' },
				},
				page: { $ref: 'deezer.Page' },
			},
		},
	}),
	'deezer.listArtistPlaylists': () => ({
		vendorId: 'deezer.artist.playlists.list',
		method: 'GET',
		path: '/v1/deezer/artists/{artistId}/playlists',
		fields: [
			['artistId', 'path', 'artistId'],
			['limit', 'query', 'limit'],
			['cursor', 'query', 'cursor'],
		],
		input: {
			type: 'object',
			properties: {
				artistId: {
					anyOf: [
						{ type: 'string', pattern: '^[1-9]\\d{0,11}$' },
						{ type: 'integer' },
					],
					description: 'Deezer artist id, for example `27`.',
				},
				limit: {
					type: 'integer',
					minimum: 1,
					maximum: 100,
					description: 'Items per page, 1 to 100. Default: 50.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 1000,
					description:
						'Pass `page.nextCursor` from the previous response to get the next page. Keep the other parameters the same.',
				},
			},
			required: ['artistId'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				playlists: {
					type: 'array',
					items: { $ref: 'deezer.FeaturedPlaylist' },
				},
				total: {
					type: 'integer',
					nullable: true,
					description:
						'Number of playlists Deezer lists for the artist (100 at most).',
				},
				page: { $ref: 'deezer.Page' },
			},
		},
	}),
	'deezer.listArtistTopTracks': () => ({
		vendorId: 'deezer.artist.top_tracks.list',
		method: 'GET',
		path: '/v1/deezer/artists/{artistId}/top-tracks',
		fields: [
			['artistId', 'path', 'artistId'],
			['limit', 'query', 'limit'],
		],
		input: {
			type: 'object',
			properties: {
				artistId: {
					anyOf: [
						{ type: 'string', pattern: '^[1-9]\\d{0,11}$' },
						{ type: 'integer' },
					],
					description: 'Deezer artist id, for example `27`.',
				},
				limit: {
					type: 'integer',
					minimum: 1,
					maximum: 100,
					description: 'Items per page, 1 to 100. Default: 50.',
				},
			},
			required: ['artistId'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				tracks: { type: 'array', items: { $ref: 'deezer.Track' } },
				total: {
					type: 'integer',
					nullable: true,
					description:
						'Number of top tracks Deezer lists for the artist (100 at most).',
				},
			},
		},
	}),
	'deezer.listEvents': () => ({
		vendorId: 'deezer.events.list',
		method: 'GET',
		path: '/v1/deezer/events',
		fields: [
			['query', 'query', 'query'],
			['type', 'query', 'type'],
			['limit', 'query', 'limit'],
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
						'A place or an act, for example `London` or `Metallica`. Without it the endpoint lists events Deezer still marks as pending in the United Kingdom.',
				},
				type: {
					type: 'string',
					enum: ['concert', 'festival'],
					description: 'Only this kind of event. Default: both.',
				},
				limit: {
					type: 'integer',
					minimum: 1,
					maximum: 100,
					description: 'Items per page, 1 to 100. Default: 50.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 1000,
					description:
						'Pass `page.nextCursor` from the previous response to get the next page. Keep the other parameters the same.',
				},
			},
			required: [],
		},
		output: {
			type: 'object',
			properties: {
				region: {
					type: 'string',
					nullable: true,
					description:
						'Country the list covers when no `query` is given (`GB`); null for a search.',
				},
				events: {
					type: 'array',
					description:
						'Events Deezer still marks as pending, soonest first. Check `startAt`; a pending event can already have started.',
					items: { $ref: 'deezer.Event' },
				},
				page: { $ref: 'deezer.Page' },
			},
		},
	}),
	'deezer.listGenreArtists': () => ({
		vendorId: 'deezer.genre.artists.list',
		method: 'GET',
		path: '/v1/deezer/genres/{genreId}/artists',
		fields: [['genreId', 'path', 'genreId']],
		input: {
			type: 'object',
			properties: {
				genreId: {
					anyOf: [
						{ type: 'string', pattern: '^(?:0|[1-9]\\d{0,5})$' },
						{ type: 'integer' },
					],
					description: 'Genre id from the genres list, or `0` for all genres.',
				},
			},
			required: ['genreId'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				artists: {
					type: 'array',
					description:
						'Artists Deezer lists for the genre, up to 50. `fanCount` is null on these rows.',
					items: { $ref: 'deezer.Artist2' },
				},
			},
		},
	}),
	'deezer.listGenres': () => ({
		vendorId: 'deezer.genres.list',
		method: 'GET',
		path: '/v1/deezer/genres',
		fields: [['language', 'query', 'language']],
		input: {
			type: 'object',
			properties: {
				language: {
					type: 'string',
					nullable: true,
					pattern: '^[a-z]{2}$',
					description:
						'Two-letter language code for editorial text, such as `fr`. Titles and names are not translated. Default: `en`.',
				},
			},
			required: [],
		},
		output: {
			type: 'object',
			properties: {
				genres: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							id: { type: 'integer' },
							name: { type: 'string' },
							images: { $ref: 'deezer.Image' },
						},
					},
				},
			},
		},
	}),
	'deezer.listPlaylistTracks': () => ({
		vendorId: 'deezer.playlist.tracks.list',
		method: 'GET',
		path: '/v1/deezer/playlists/{playlistId}/tracks',
		fields: [
			['playlistId', 'path', 'playlistId'],
			['limit', 'query', 'limit'],
			['cursor', 'query', 'cursor'],
		],
		input: {
			type: 'object',
			properties: {
				playlistId: {
					anyOf: [
						{ type: 'string', pattern: '^[1-9]\\d{0,11}$' },
						{ type: 'integer' },
					],
					description: 'Deezer playlist id, for example `908622995`.',
				},
				limit: {
					type: 'integer',
					minimum: 1,
					maximum: 1000,
					description: 'Items per page, 1 to 1000. Default: 100.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 1000,
					description:
						'Pass `page.nextCursor` from the previous response to get the next page. Keep the other parameters the same.',
				},
			},
			required: ['playlistId'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				tracks: { type: 'array', items: { $ref: 'deezer.Track' } },
				total: { type: 'integer', nullable: true },
				page: { $ref: 'deezer.Page' },
			},
		},
	}),
	'deezer.listRadioTracks': () => ({
		vendorId: 'deezer.radio.tracks.list',
		method: 'GET',
		path: '/v1/deezer/radios/{radioId}/tracks',
		fields: [['radioId', 'path', 'radioId']],
		input: {
			type: 'object',
			properties: {
				radioId: {
					anyOf: [
						{ type: 'string', pattern: '^[1-9]\\d{0,11}$' },
						{ type: 'integer' },
					],
					description:
						'Deezer radio id from the radios list, for example `38305`.',
				},
			},
			required: ['radioId'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				tracks: {
					type: 'array',
					description:
						'About 25 tracks; the radio changes from one call to the next.',
					items: { $ref: 'deezer.Track' },
				},
			},
		},
	}),
	'deezer.listRadios': () => ({
		vendorId: 'deezer.radios.list',
		method: 'GET',
		path: '/v1/deezer/radios',
		fields: [['genreId', 'query', 'genreId']],
		input: {
			type: 'object',
			properties: {
				genreId: {
					anyOf: [
						{ type: 'string', pattern: '^[1-9]\\d{0,5}$' },
						{ type: 'integer' },
					],
					description: 'Only the radios of this genre.',
				},
			},
			required: [],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				radios: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							id: { type: 'integer' },
							title: { type: 'string' },
							description: { type: 'string', nullable: true },
							images: { $ref: 'deezer.Image' },
						},
					},
				},
			},
		},
	}),
	'deezer.listRelatedArtists': () => ({
		vendorId: 'deezer.artist.related.list',
		method: 'GET',
		path: '/v1/deezer/artists/{artistId}/related',
		fields: [['artistId', 'path', 'artistId']],
		input: {
			type: 'object',
			properties: {
				artistId: {
					anyOf: [
						{ type: 'string', pattern: '^[1-9]\\d{0,11}$' },
						{ type: 'integer' },
					],
					description: 'Deezer artist id, for example `27`.',
				},
			},
			required: ['artistId'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				artists: { type: 'array', items: { $ref: 'deezer.Artist2' } },
			},
		},
	}),
	'deezer.listShowEpisodes': () => ({
		vendorId: 'deezer.show.episodes.list',
		method: 'GET',
		path: '/v1/deezer/shows/{showId}/episodes',
		fields: [
			['showId', 'path', 'showId'],
			['limit', 'query', 'limit'],
			['cursor', 'query', 'cursor'],
		],
		input: {
			type: 'object',
			properties: {
				showId: {
					anyOf: [
						{ type: 'string', pattern: '^[1-9]\\d{0,11}$' },
						{ type: 'integer' },
					],
					description: 'Deezer podcast show id, for example `1000702442`.',
				},
				limit: {
					type: 'integer',
					minimum: 1,
					maximum: 100,
					description: 'Items per page, 1 to 100. Default: 50.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 1000,
					description:
						'Pass `page.nextCursor` from the previous response to get the next page. Keep the other parameters the same.',
				},
			},
			required: ['showId'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				episodes: { type: 'array', items: { $ref: 'deezer.Episode' } },
				total: { type: 'integer', nullable: true },
				available: {
					type: 'boolean',
					nullable: true,
					description:
						"Whether Deezer makes this show's episodes available. False for a disabled show that still reports a total; `episodes` is then empty.",
				},
				page: { $ref: 'deezer.Page' },
			},
		},
	}),
	'deezer.listUserConnections': () => ({
		vendorId: 'deezer.user.connections.list',
		method: 'GET',
		path: '/v1/deezer/users/{userId}/connections',
		fields: [
			['userId', 'path', 'userId'],
			['kind', 'query', 'kind'],
			['limit', 'query', 'limit'],
			['cursor', 'query', 'cursor'],
		],
		input: {
			type: 'object',
			properties: {
				userId: {
					anyOf: [
						{ type: 'string', pattern: '^[1-9]\\d{0,11}$' },
						{ type: 'integer' },
					],
					description: 'Deezer account id, for example `753546365`.',
				},
				kind: {
					type: 'string',
					enum: ['followers', 'following'],
					description: 'Which side of the follow relationship to list.',
				},
				limit: {
					type: 'integer',
					minimum: 1,
					maximum: 1000,
					description: 'Items per page, 1 to 1000. Default: 100.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 1000,
					description:
						'Pass `page.nextCursor` from the previous response to get the next page. Keep the other parameters the same.',
				},
			},
			required: ['kind', 'userId'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found', 'private'],
					description:
						'Whether the account was found, and `private` when its lists are not public.',
				},
				kind: { type: 'string', enum: ['followers', 'following'] },
				users: {
					type: 'array',
					description:
						'Accounts, empty when the account is private or not found. A page can hold fewer rows than `limit` while `page.hasMore` is true.',
					items: { $ref: 'deezer.User' },
				},
				total: {
					type: 'integer',
					nullable: true,
					description:
						'Number of accounts in the list. Deezer lists at most 5,000 followers.',
				},
				page: { $ref: 'deezer.Page' },
			},
		},
	}),
	'deezer.listUserLibrary': () => ({
		vendorId: 'deezer.user.library.list',
		method: 'GET',
		path: '/v1/deezer/users/{userId}/library',
		fields: [
			['userId', 'path', 'userId'],
			['kind', 'query', 'kind'],
			['limit', 'query', 'limit'],
			['cursor', 'query', 'cursor'],
		],
		input: {
			type: 'object',
			properties: {
				userId: {
					anyOf: [
						{ type: 'string', pattern: '^[1-9]\\d{0,11}$' },
						{ type: 'integer' },
					],
					description: 'Deezer account id, for example `753546365`.',
				},
				kind: {
					type: 'string',
					enum: ['albums', 'artists', 'tracks'],
					description: 'Which part of the library to list.',
				},
				limit: {
					type: 'integer',
					minimum: 1,
					maximum: 100,
					description: 'Items per page, 1 to 100. Default: 50.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 1000,
					description:
						'Pass `page.nextCursor` from the previous response to get the next page. Keep the other parameters the same.',
				},
			},
			required: ['kind', 'userId'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found', 'private'],
					description:
						'Whether the account was found, and `private` when its lists are not public.',
				},
				kind: { type: 'string', enum: ['albums', 'artists', 'tracks'] },
				albums: {
					type: 'array',
					nullable: true,
					items: { $ref: 'deezer.MostPopularRelease' },
				},
				artists: {
					type: 'array',
					nullable: true,
					items: { $ref: 'deezer.Artist2' },
				},
				tracks: {
					type: 'array',
					nullable: true,
					items: { $ref: 'deezer.Track' },
				},
				total: { type: 'integer', nullable: true },
				page: { $ref: 'deezer.Page' },
			},
		},
	}),
	'deezer.listUserPlaylists': () => ({
		vendorId: 'deezer.user.playlists.list',
		method: 'GET',
		path: '/v1/deezer/users/{userId}/playlists',
		fields: [
			['userId', 'path', 'userId'],
			['limit', 'query', 'limit'],
			['cursor', 'query', 'cursor'],
		],
		input: {
			type: 'object',
			properties: {
				userId: {
					anyOf: [
						{ type: 'string', pattern: '^[1-9]\\d{0,11}$' },
						{ type: 'integer' },
					],
					description: 'Deezer account id, for example `753546365`.',
				},
				limit: {
					type: 'integer',
					minimum: 1,
					maximum: 100,
					description: 'Items per page, 1 to 100. Default: 50.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 1000,
					description:
						'Pass `page.nextCursor` from the previous response to get the next page. Keep the other parameters the same.',
				},
			},
			required: ['userId'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found', 'private'],
					description:
						'Whether the account was found, and `private` when its lists are not public.',
				},
				playlists: {
					type: 'array',
					description:
						"The account's public playlists; empty when the account is private or not found.",
					items: { $ref: 'deezer.FeaturedPlaylist' },
				},
				total: { type: 'integer', nullable: true },
				page: { $ref: 'deezer.Page' },
			},
		},
	}),
	'deezer.search': () => ({
		vendorId: 'deezer.search',
		method: 'GET',
		path: '/v1/deezer/search',
		fields: [
			['query', 'query', 'query'],
			['type', 'query', 'type'],
			['limit', 'query', 'limit'],
			['cursor', 'query', 'cursor'],
		],
		input: {
			type: 'object',
			properties: {
				query: {
					type: 'string',
					minLength: 1,
					maxLength: 200,
					description: 'What to search for, such as `daft punk` or `AC/DC`.',
				},
				type: {
					type: 'string',
					enum: [
						'track',
						'artist',
						'album',
						'playlist',
						'show',
						'episode',
						'station',
						'user',
					],
					description: 'What to search. Default: `track`.',
				},
				limit: {
					type: 'integer',
					minimum: 1,
					maximum: 100,
					description: 'Items per page, 1 to 100. Default: 50.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 1000,
					description:
						'Pass `page.nextCursor` from the previous response to get the next page. Keep the other parameters the same.',
				},
			},
			required: ['query'],
		},
		output: {
			type: 'object',
			properties: {
				query: { type: 'string' },
				type: {
					type: 'string',
					enum: [
						'track',
						'artist',
						'album',
						'playlist',
						'show',
						'episode',
						'station',
						'user',
					],
				},
				tracks: {
					type: 'array',
					nullable: true,
					items: { $ref: 'deezer.Track' },
				},
				artists: {
					type: 'array',
					nullable: true,
					items: { $ref: 'deezer.Artist2' },
				},
				albums: {
					type: 'array',
					nullable: true,
					items: { $ref: 'deezer.MostPopularRelease' },
				},
				playlists: {
					type: 'array',
					nullable: true,
					items: { $ref: 'deezer.FeaturedPlaylist' },
				},
				shows: {
					type: 'array',
					nullable: true,
					items: { $ref: 'deezer.Podcast' },
				},
				episodes: {
					type: 'array',
					nullable: true,
					items: { $ref: 'deezer.Episode' },
				},
				stations: {
					type: 'array',
					nullable: true,
					items: {
						type: 'object',
						properties: {
							id: { type: 'integer' },
							name: { type: 'string' },
							images: { $ref: 'deezer.Image' },
							country: { type: 'string', nullable: true },
							description: { type: 'string', nullable: true },
						},
					},
				},
				users: {
					type: 'array',
					nullable: true,
					items: { $ref: 'deezer.User' },
				},
				total: {
					type: 'integer',
					nullable: true,
					description:
						'Number of matches Deezer will list for the query. It never exceeds about 300.',
				},
				page: { $ref: 'deezer.Page' },
				windowLimited: {
					type: 'boolean',
					description:
						"True when the list reached Deezer's cap of about 300 results for a query; refine the query to reach more.",
				},
			},
		},
	}),
};
export const deezerDefinitions: Record<string, () => unknown> = {
	'deezer.Album': () => ({
		type: 'object',
		properties: {
			id: { type: 'integer' },
			title: { type: 'string' },
			url: { type: 'string', nullable: true },
			images: { $ref: 'deezer.Image' },
		},
	}),
	'deezer.Artist': () => ({
		type: 'object',
		properties: {
			id: { type: 'integer' },
			name: { type: 'string' },
			url: { type: 'string', nullable: true },
			images: { $ref: 'deezer.Image' },
		},
	}),
	'deezer.Artist2': () => ({
		type: 'object',
		properties: {
			id: { type: 'integer' },
			name: { type: 'string' },
			url: { type: 'string', nullable: true },
			images: { $ref: 'deezer.Image' },
			fanCount: { type: 'integer', nullable: true },
		},
	}),
	'deezer.Credit': () => ({
		type: 'object',
		properties: {
			role: {
				type: 'string',
				description:
					'The credit role as Deezer words it, for example `main_artist`, `composer`, `author` or `mastering engineer`. Roles are free text and spelled inconsistently.',
			},
			names: { type: 'array', items: { type: 'string' } },
		},
	}),
	'deezer.Data': () => ({
		type: 'object',
		properties: {
			lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
			requestedId: {
				type: 'string',
				nullable: true,
				description:
					'The album id asked for. It differs from `album.id` when Deezer has retired the id in favour of a replacement album.',
			},
			album: {
				type: 'object',
				nullable: true,
				properties: {
					id: { type: 'integer' },
					title: { type: 'string' },
					url: { type: 'string', nullable: true },
					images: { $ref: 'deezer.Image' },
					recordType: {
						type: 'string',
						nullable: true,
						enum: ['album', 'ep', 'single', 'compilation', null],
					},
					releasedAt: {
						type: 'string',
						nullable: true,
						description:
							"Release date. Deezer's original release date when it gives one, otherwise its release date. (YYYY-MM-DD).",
					},
					trackCount: { type: 'integer', nullable: true },
					fanCount: { type: 'integer', nullable: true },
					explicit: { type: 'boolean', nullable: true },
					artist: { $ref: 'deezer.Artist', nullable: true },
					upc: { type: 'string', nullable: true },
					label: { type: 'string', nullable: true },
					durationMs: { type: 'integer', nullable: true },
					originalReleasedAt: { type: 'string', nullable: true },
					physicalReleasedAt: { type: 'string', nullable: true },
					subtypes: {
						type: 'object',
						nullable: true,
						description:
							'Kinds of release Deezer assigns to the album. Null when the album record does not report a subtype; the batch lookup reports the flags.',
						properties: {
							studio: { type: 'boolean' },
							live: { type: 'boolean' },
							compilation: { type: 'boolean' },
							karaoke: { type: 'boolean' },
						},
					},
					genres: {
						type: 'array',
						items: {
							type: 'object',
							properties: { id: { type: 'integer' }, name: { type: 'string' } },
						},
					},
					primaryGenreId: { type: 'integer', nullable: true },
					explicitness: { $ref: 'deezer.Explicitness', nullable: true },
					available: { type: 'boolean', nullable: true },
					copyright: { type: 'string', nullable: true },
					phonogramCopyright: { type: 'string', nullable: true },
					artists: {
						type: 'array',
						items: {
							type: 'object',
							properties: {
								id: { type: 'integer' },
								name: { type: 'string' },
								url: { type: 'string', nullable: true },
								images: { $ref: 'deezer.Image' },
								role: {
									type: 'string',
									nullable: true,
									description:
										'How the artist is credited on the item: `main`, `featured`, or the credit as Deezer words it.',
								},
							},
						},
					},
					credits: { type: 'array', items: { $ref: 'deezer.Credit' } },
					tracks: {
						type: 'array',
						description:
							"The album's tracks, in order. A very large album is bounded to 2,000 rows; `tracksComplete` says whether every track is here.",
						items: { $ref: 'deezer.Track' },
					},
					tracksComplete: {
						type: 'boolean',
						description:
							'Whether `tracks` holds every track. False when the album has more tracks than the 2,000-row bound, or a page lost rows.',
					},
				},
			},
		},
	}),
	'deezer.Data2': () => ({
		type: 'object',
		properties: {
			lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
			track: { $ref: 'deezer.Track2', nullable: true },
		},
	}),
	'deezer.Episode': () => ({
		type: 'object',
		properties: {
			id: { type: 'integer' },
			title: { type: 'string' },
			url: { type: 'string', nullable: true },
			images: { $ref: 'deezer.Image' },
			description: { type: 'string', nullable: true },
			durationMs: { type: 'integer', nullable: true },
			releasedAt: { type: 'string', nullable: true },
			available: { type: 'boolean', nullable: true },
			explicit: {
				type: 'boolean',
				nullable: true,
				description:
					'Whether the show the episode belongs to is marked explicit (Deezer flags it per show).',
			},
			show: {
				type: 'object',
				nullable: true,
				properties: {
					id: { type: 'integer' },
					title: { type: 'string', nullable: true },
				},
			},
		},
	}),
	'deezer.Event': () => ({
		type: 'object',
		properties: {
			id: { type: 'integer' },
			name: { type: 'string' },
			url: {
				type: 'string',
				nullable: true,
				description:
					'Public page of the event on the ticketing and listings site.',
			},
			startAt: {
				type: 'string',
				nullable: true,
				description:
					'When the event starts. Midnight UTC when the listing gives only a date (ISO-8601, UTC).',
			},
			hasTime: {
				type: 'boolean',
				nullable: true,
				description:
					'Whether `startAt` carries a time of day. Null when Deezer does not say (event lookups and searches).',
			},
			status: {
				type: 'string',
				nullable: true,
				description:
					'Event status: `PENDING`, `STARTED`, `ENDED`, `CANCELLED` or `POSTPONED`.',
			},
			venue: { type: 'string', nullable: true },
			city: { type: 'string', nullable: true },
			countryCode: { type: 'string', nullable: true },
			coordinates: {
				type: 'object',
				nullable: true,
				description:
					'Venue coordinates when the listing provides them; null on a single event lookup or a search.',
				properties: {
					latitude: { type: 'number', nullable: true },
					longitude: { type: 'number', nullable: true },
				},
			},
			types: { $ref: 'deezer.Type' },
			performers: { type: 'array', items: { $ref: 'deezer.Performer' } },
			performersTruncated: {
				type: 'boolean',
				description:
					'Whether the bill has more acts than the lookup returns (100 for an event lookup, 15 in a list).',
			},
		},
	}),
	'deezer.Explicitness': () => ({
		type: 'object',
		properties: {
			lyrics: {
				type: 'integer',
				nullable: true,
				description:
					"Deezer's explicit-lyrics code: 0 not explicit, 1 explicit, 2 unknown, and other values on albums (4, 6, 7) that mix tracks.",
			},
			cover: { type: 'integer', nullable: true },
		},
	}),
	'deezer.FeaturedPlaylist': () => ({
		type: 'object',
		properties: {
			id: { type: 'integer' },
			title: { type: 'string' },
			url: { type: 'string', nullable: true },
			images: { $ref: 'deezer.Image' },
			trackCount: { type: 'integer', nullable: true },
			fanCount: { type: 'integer', nullable: true },
			durationMs: { type: 'integer', nullable: true },
			description: { type: 'string', nullable: true },
			isPublic: { type: 'boolean', nullable: true },
			creator: {
				type: 'object',
				nullable: true,
				properties: {
					id: { type: 'integer' },
					name: { type: 'string', nullable: true },
				},
			},
		},
	}),
	'deezer.Image': () => ({
		type: 'object',
		properties: {
			id: {
				type: 'string',
				nullable: true,
				description:
					'Image identifier; every size URL is built from it. Null when the item has no picture of its own.',
			},
			small: { type: 'string', nullable: true },
			medium: { type: 'string', nullable: true },
			big: { type: 'string', nullable: true },
			xl: { type: 'string', nullable: true },
		},
	}),
	'deezer.MostPopularRelease': () => ({
		type: 'object',
		properties: {
			id: { type: 'integer' },
			title: { type: 'string' },
			url: { type: 'string', nullable: true },
			images: { $ref: 'deezer.Image' },
			recordType: {
				type: 'string',
				nullable: true,
				enum: ['album', 'ep', 'single', 'compilation', null],
			},
			releasedAt: {
				type: 'string',
				nullable: true,
				description:
					"Release date. Deezer's original release date when it gives one, otherwise its release date. (YYYY-MM-DD).",
			},
			trackCount: { type: 'integer', nullable: true },
			fanCount: { type: 'integer', nullable: true },
			explicit: { type: 'boolean', nullable: true },
			artist: { $ref: 'deezer.Artist', nullable: true },
		},
	}),
	'deezer.Page': () => ({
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
	'deezer.Performer': () => ({
		type: 'object',
		properties: {
			artist: { $ref: 'deezer.Artist' },
			fanCount: { type: 'integer', nullable: true },
			isMain: { type: 'boolean', nullable: true },
			isSupport: { type: 'boolean', nullable: true },
			order: { type: 'integer', nullable: true },
		},
	}),
	'deezer.Podcast': () => ({
		type: 'object',
		properties: {
			id: { type: 'integer' },
			title: { type: 'string' },
			url: { type: 'string', nullable: true },
			images: { $ref: 'deezer.Image' },
			description: { type: 'string', nullable: true },
			fanCount: { type: 'integer', nullable: true },
			available: { type: 'boolean', nullable: true },
		},
	}),
	'deezer.Track': () => ({
		type: 'object',
		properties: {
			id: { type: 'integer' },
			title: { type: 'string' },
			titleShort: { type: 'string', nullable: true },
			version: { type: 'string', nullable: true },
			isrc: { type: 'string', nullable: true },
			url: { type: 'string', nullable: true },
			durationMs: { type: 'integer', nullable: true },
			trackNumber: { type: 'integer', nullable: true },
			discNumber: { type: 'integer', nullable: true },
			rank: { type: 'integer', nullable: true },
			explicit: { type: 'boolean', nullable: true },
			available: { type: 'boolean', nullable: true },
			previewUrl: {
				type: 'string',
				nullable: true,
				description:
					'A 30 second audio preview. The link is signed and stops working about 15 minutes after the response.',
			},
			previewExpiresAt: { type: 'string', nullable: true },
			addedAt: {
				type: 'string',
				nullable: true,
				description:
					'When the track was added to the playlist; null outside playlists (ISO-8601, UTC).',
			},
			artist: { $ref: 'deezer.Artist', nullable: true },
			album: { $ref: 'deezer.Album', nullable: true },
		},
	}),
	'deezer.Track2': () => ({
		type: 'object',
		properties: {
			id: { type: 'integer' },
			title: { type: 'string' },
			titleShort: { type: 'string', nullable: true },
			version: { type: 'string', nullable: true },
			isrc: { type: 'string', nullable: true },
			url: { type: 'string', nullable: true },
			durationMs: { type: 'integer', nullable: true },
			trackNumber: { type: 'integer', nullable: true },
			discNumber: { type: 'integer', nullable: true },
			rank: { type: 'integer', nullable: true },
			explicit: { type: 'boolean', nullable: true },
			available: { type: 'boolean', nullable: true },
			previewUrl: {
				type: 'string',
				nullable: true,
				description:
					'A 30 second audio preview. The link is signed and stops working about 15 minutes after the response.',
			},
			previewExpiresAt: { type: 'string', nullable: true },
			addedAt: {
				type: 'string',
				nullable: true,
				description:
					'When the track was added to the playlist; null outside playlists (ISO-8601, UTC).',
			},
			artist: { $ref: 'deezer.Artist', nullable: true },
			album: { $ref: 'deezer.Album', nullable: true },
			bpm: {
				type: 'number',
				nullable: true,
				description:
					'Beats per minute; null when Deezer has no value, and null in batch lookups.',
			},
			replayGain: { type: 'number', nullable: true },
			releasedAt: {
				type: 'string',
				nullable: true,
				description:
					'Release date. The digital release date when Deezer gives one. (YYYY-MM-DD).',
			},
			physicalReleasedAt: { type: 'string', nullable: true },
			explicitness: { $ref: 'deezer.Explicitness', nullable: true },
			availableCountries: {
				type: 'array',
				nullable: true,
				description:
					'ISO country codes where the track can be streamed; null when Deezer sent no list, including in batch lookups.',
				items: { type: 'string' },
			},
			subscriptionOnlyCountries: {
				type: 'array',
				nullable: true,
				description:
					'Countries where only paying subscribers can stream it; null in batch lookups.',
				items: { type: 'string' },
			},
			availability: {
				type: 'object',
				nullable: true,
				properties: {
					freeFrom: {
						type: 'string',
						nullable: true,
						description:
							'Date from which the item may be streamed on the free tier (YYYY-MM-DD).',
					},
					premiumFrom: {
						type: 'string',
						nullable: true,
						description:
							'Date from which the item may be streamed on the paid tier (YYYY-MM-DD).',
					},
					freeAvailable: { type: 'boolean', nullable: true },
					premiumAvailable: { type: 'boolean', nullable: true },
				},
			},
			qualities: {
				type: 'array',
				nullable: true,
				description:
					'Encodings that exist for the track, such as `mp3_128`, `mp3_320` and `flac`.',
				items: { type: 'string' },
			},
			artists: {
				type: 'array',
				description:
					'Every artist credited on the track, in credit order. Batch lookups may leave artist images empty.',
				items: {
					type: 'object',
					properties: {
						id: { type: 'integer' },
						name: { type: 'string' },
						url: { type: 'string', nullable: true },
						images: { $ref: 'deezer.Image' },
						role: {
							type: 'string',
							nullable: true,
							description:
								'How the artist is credited on the item: `main`, `featured`, or the credit as Deezer words it.',
						},
						rank: { type: 'integer', nullable: true },
						names: {
							type: 'object',
							additionalProperties: { type: 'string' },
							description:
								"The artist's name in other languages and scripts, keyed by language tag.",
						},
					},
				},
			},
			credits: {
				type: 'array',
				description:
					'People credited on the track, grouped by role. Empty in batch lookups.',
				items: { $ref: 'deezer.Credit' },
			},
			copyright: { type: 'string', nullable: true },
			otherReleases: {
				type: 'array',
				description:
					'Other releases that carry the same recording (same ISRC). Empty in batch lookups.',
				items: {
					type: 'object',
					properties: {
						albumId: { type: 'integer' },
						title: { type: 'string', nullable: true },
						releasedAt: { type: 'string', nullable: true },
						artistName: { type: 'string', nullable: true },
					},
				},
			},
			updatedAt: {
				type: 'string',
				nullable: true,
				description:
					'When Deezer last changed the record; null in batch lookups. (ISO-8601, UTC).',
			},
		},
	}),
	'deezer.Type': () => ({
		type: 'object',
		properties: {
			concert: { type: 'boolean' },
			festival: { type: 'boolean' },
			livestreamConcert: { type: 'boolean' },
			livestreamFestival: { type: 'boolean' },
		},
	}),
	'deezer.User': () => ({
		type: 'object',
		properties: {
			id: { type: 'integer' },
			name: { type: 'string' },
			url: { type: 'string', nullable: true },
			images: { $ref: 'deezer.Image' },
			country: { type: 'string', nullable: true },
		},
	}),
};
