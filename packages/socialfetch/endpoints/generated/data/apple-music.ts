// Generated from https://www.socialfetch.dev/openapi.json. Edit the generator, not this file.
// Built on first use, one entry at a time. `unknown`: TypeScript widens literals this
// large and then rejects them, so manifest.ts gives them their type and a test checks each.
export const appleMusicOperations: Record<string, () => unknown> = {
	'appleMusic.getAlbum': () => ({
		vendorId: 'appleMusic.album.get',
		method: 'GET',
		path: '/v1/apple-music/album',
		fields: [
			['albumId', 'query', 'albumId'],
			['url', 'query', 'url'],
		],
		input: {
			type: 'object',
			properties: {
				albumId: {
					anyOf: [
						{ type: 'string', minLength: 1, maxLength: 128 },
						{ type: 'integer' },
					],
					description: 'Optional Apple Music album id for the request.',
				},
				url: {
					type: 'string',
					minLength: 1,
					maxLength: 4096,
					description: 'Optional Apple Music album URL for the request.',
				},
			},
			required: [],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				album: {
					type: 'object',
					nullable: true,
					properties: {
						platform: { type: 'string', enum: ['apple_music'] },
						albumId: { type: 'string' },
						title: { type: 'string' },
						coverArtUrl: { type: 'string', nullable: true },
						albumUrl: { type: 'string' },
						artists: {
							type: 'array',
							items: {
								type: 'object',
								properties: {
									artistId: { type: 'string', nullable: true },
									displayName: { type: 'string' },
									profileUrl: { type: 'string', nullable: true },
								},
							},
						},
						trackCount: { type: 'integer' },
						releaseInfo: {
							type: 'string',
							nullable: true,
							description:
								'Publisher release text when available (date, duration, copyright).',
						},
						tracks: {
							type: 'array',
							items: {
								type: 'object',
								properties: {
									trackId: { type: 'string' },
									title: { type: 'string' },
									trackNumber: { type: 'integer', nullable: true },
									durationMs: { type: 'integer', nullable: true },
									discNumber: { type: 'integer', nullable: true },
									explicit: { type: 'boolean', nullable: true },
									albumId: { type: 'string', nullable: true },
								},
							},
						},
					},
				},
			},
		},
	}),
	'appleMusic.getArtist': () => ({
		vendorId: 'appleMusic.artist.get',
		method: 'GET',
		path: '/v1/apple-music/artist',
		fields: [
			['artistId', 'query', 'artistId'],
			['url', 'query', 'url'],
		],
		input: {
			type: 'object',
			properties: {
				artistId: {
					anyOf: [
						{ type: 'string', minLength: 1, maxLength: 128 },
						{ type: 'integer' },
					],
					description: 'Optional Apple Music artist id for the request.',
				},
				url: {
					type: 'string',
					minLength: 1,
					maxLength: 4096,
					description: 'Optional Apple Music artist URL for the request.',
				},
			},
			required: [],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				artist: {
					type: 'object',
					nullable: true,
					properties: {
						platform: { type: 'string', enum: ['apple_music'] },
						artistId: { type: 'string' },
						displayName: { type: 'string' },
						profileUrl: { type: 'string' },
						artworkUrl: { type: 'string', nullable: true },
						editorialNotes: { type: 'string', nullable: true },
					},
				},
				topSongs: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							songId: { type: 'string' },
							title: { type: 'string' },
							artistName: { type: 'string', nullable: true },
							songUrl: { type: 'string' },
							durationMs: { type: 'integer', nullable: true },
						},
					},
				},
				albums: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							albumId: { type: 'string' },
							title: { type: 'string' },
							subtitle: { type: 'string', nullable: true },
							trackCount: { type: 'integer', nullable: true },
							albumUrl: { type: 'string' },
						},
					},
				},
				musicVideos: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							videoId: { type: 'string' },
							title: { type: 'string' },
							videoUrl: { type: 'string' },
						},
					},
				},
				playlists: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							playlistId: { type: 'string' },
							title: { type: 'string' },
							playlistUrl: { type: 'string' },
						},
					},
				},
			},
		},
	}),
	'appleMusic.getTrack': () => ({
		vendorId: 'appleMusic.track.get',
		method: 'GET',
		path: '/v1/apple-music/track',
		fields: [
			['trackId', 'query', 'trackId'],
			['url', 'query', 'url'],
		],
		input: {
			type: 'object',
			properties: {
				trackId: {
					anyOf: [
						{ type: 'string', minLength: 1, maxLength: 128 },
						{ type: 'integer' },
					],
					description: 'Optional Apple Music song id for the request.',
				},
				url: {
					type: 'string',
					minLength: 1,
					maxLength: 4096,
					description: 'Optional Apple Music song URL for the request.',
				},
			},
			required: [],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				track: {
					type: 'object',
					nullable: true,
					properties: {
						platform: { type: 'string', enum: ['apple_music'] },
						trackId: { type: 'string' },
						title: { type: 'string' },
						durationMs: { type: 'integer', nullable: true },
						trackNumber: { type: 'integer', nullable: true },
						explicit: { type: 'boolean', nullable: true },
						artistName: { type: 'string', nullable: true },
						albumTitle: { type: 'string', nullable: true },
						artworkUrl: { type: 'string', nullable: true },
						previewUrl: { type: 'string', nullable: true },
						trackUrl: { type: 'string', nullable: true },
					},
				},
			},
		},
	}),
	'appleMusic.search': () => ({
		vendorId: 'appleMusic.search.list',
		method: 'GET',
		path: '/v1/apple-music/search',
		fields: [
			['query', 'query', 'query'],
			['type', 'query', 'type'],
		],
		input: {
			type: 'object',
			properties: {
				query: {
					type: 'string',
					minLength: 1,
					maxLength: 512,
					description: 'Search query text for Apple Music catalog results.',
				},
				type: {
					type: 'string',
					enum: [
						'all',
						'song',
						'album',
						'artist',
						'playlist',
						'station',
						'music_video',
						'radio_episode',
					],
					description:
						'Catalog result type to return. Omit to search across types (treated as all).',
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
						'all',
						'song',
						'album',
						'artist',
						'playlist',
						'station',
						'music_video',
						'radio_episode',
					],
				},
				artists: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							artistId: { type: 'string' },
							displayName: { type: 'string' },
							url: { type: 'string', nullable: true },
							artworkUrl: { type: 'string', nullable: true },
						},
					},
				},
				albums: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							albumId: { type: 'string' },
							title: { type: 'string' },
							artistName: { type: 'string', nullable: true },
							url: { type: 'string', nullable: true },
							trackCount: { type: 'integer', nullable: true },
							artworkUrl: { type: 'string', nullable: true },
							explicit: { type: 'boolean', nullable: true },
						},
					},
				},
				songs: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							trackId: { type: 'string' },
							title: { type: 'string' },
							artistName: { type: 'string', nullable: true },
							url: { type: 'string', nullable: true },
							durationMs: { type: 'integer', nullable: true },
							artworkUrl: { type: 'string', nullable: true },
							explicit: { type: 'boolean', nullable: true },
							previewUrl: { type: 'string', nullable: true },
						},
					},
				},
				playlists: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							playlistId: { type: 'string' },
							title: { type: 'string' },
							url: { type: 'string', nullable: true },
							artworkUrl: { type: 'string', nullable: true },
						},
					},
				},
				stations: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							stationId: { type: 'string' },
							title: { type: 'string' },
							url: { type: 'string', nullable: true },
							artworkUrl: { type: 'string', nullable: true },
						},
					},
				},
				musicVideos: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							musicVideoId: { type: 'string' },
							title: { type: 'string' },
							artistName: { type: 'string', nullable: true },
							url: {
								type: 'string',
								nullable: true,
								description:
									'Canonical public Apple Music music video URL when available.',
							},
							artworkUrl: { type: 'string', nullable: true },
							explicit: { type: 'boolean', nullable: true },
						},
					},
				},
				radioEpisodes: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							radioEpisodeId: { type: 'string' },
							title: { type: 'string' },
							artistName: { type: 'string', nullable: true },
							url: {
								type: 'string',
								nullable: true,
								description:
									'Canonical public Apple Music radio episode URL when available.',
							},
							artworkUrl: { type: 'string', nullable: true },
							explicit: {
								type: 'boolean',
								nullable: true,
								description:
									'Whether the radio episode is marked explicit when available.',
							},
						},
					},
				},
				totalResults: {
					type: 'integer',
					description:
						'Count of result rows returned in this response across all sections.',
				},
			},
		},
	}),
};
export const appleMusicDefinitions: Record<string, () => unknown> = {};
