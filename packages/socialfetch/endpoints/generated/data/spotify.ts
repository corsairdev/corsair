// Generated from https://www.socialfetch.dev/openapi.json. Edit the generator, not this file.
// Built on first use, one entry at a time. `unknown`: TypeScript widens literals this
// large and then rejects them, so manifest.ts gives them their type and a test checks each.
export const spotifyOperations: Record<string, () => unknown> = {
	'spotify.getAlbum': () => ({
		vendorId: 'spotify.album.get',
		method: 'GET',
		path: '/v1/spotify/album',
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
					description: 'Optional Spotify album id for the request.',
				},
				url: {
					type: 'string',
					minLength: 1,
					maxLength: 4096,
					description: 'Optional Spotify album URL for the request.',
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
						platform: { type: 'string', enum: ['spotify'] },
						albumId: { type: 'string' },
						title: { type: 'string' },
						albumType: {
							type: 'string',
							enum: ['album', 'single', 'compilation', 'ep', 'unknown'],
						},
						label: { type: 'string', nullable: true },
						releaseDate: { type: 'string' },
						releaseDatePrecision: {
							type: 'string',
							enum: ['day', 'month', 'year'],
						},
						coverArtUrl: { type: 'string', nullable: true },
						albumUrl: { type: 'string' },
						playable: { type: 'boolean' },
						isPreRelease: { type: 'boolean' },
						copyright: {
							type: 'array',
							items: {
								type: 'object',
								properties: {
									text: { type: 'string' },
									type: { type: 'string' },
								},
							},
						},
						artists: {
							type: 'array',
							items: {
								type: 'object',
								properties: {
									artistId: { type: 'string' },
									displayName: { type: 'string' },
									profileUrl: { type: 'string' },
									avatarUrl: { type: 'string', nullable: true },
								},
							},
						},
						trackCount: { type: 'integer' },
						tracks: {
							type: 'array',
							items: {
								type: 'object',
								properties: {
									trackId: { type: 'string' },
									title: { type: 'string' },
									trackNumber: { type: 'integer' },
									discNumber: { type: 'integer' },
									durationMs: { type: 'integer' },
									explicit: { type: 'boolean' },
									playCount: { type: 'integer' },
									artists: {
										type: 'array',
										items: {
											type: 'object',
											properties: {
												artistId: { type: 'string' },
												displayName: { type: 'string' },
											},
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
	'spotify.getArtist': () => ({
		vendorId: 'spotify.artist.get',
		method: 'GET',
		path: '/v1/spotify/artist',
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
					description: 'Optional Spotify artist id for the request.',
				},
				url: {
					type: 'string',
					minLength: 1,
					maxLength: 4096,
					description: 'Optional Spotify artist URL for the request.',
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
						platform: { type: 'string', enum: ['spotify'] },
						artistId: { type: 'string' },
						displayName: { type: 'string' },
						bio: { type: 'string', nullable: true },
						avatarUrl: { type: 'string', nullable: true },
						profileUrl: { type: 'string' },
						verified: { type: 'boolean' },
						externalLinks: {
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
				metrics: {
					type: 'object',
					nullable: true,
					properties: {
						followers: { type: 'integer' },
						monthlyListeners: { type: 'integer' },
						worldRank: { type: 'integer' },
						topCities: {
							type: 'array',
							items: {
								type: 'object',
								properties: {
									city: { type: 'string' },
									country: { type: 'string' },
									listeners: { type: 'integer' },
									region: { type: 'string' },
								},
							},
						},
					},
				},
				relatedArtists: {
					type: 'array',
					items: { $ref: 'spotify.RelatedArtist' },
				},
				discographySummary: {
					type: 'object',
					properties: {
						albumCount: {
							type: 'integer',
							description:
								'Number of albums on the artist page, up to 10. Not a catalogue total: check moreAlbumsMayExist.',
						},
						singleCount: {
							type: 'integer',
							description:
								'Number of singles and EPs on the artist page, up to 10. Not a catalogue total: check moreSinglesMayExist.',
						},
						compilationCount: {
							type: 'integer',
							description:
								'Number of compilations on the artist page, up to 10. Not a catalogue total: check moreCompilationsMayExist.',
						},
						moreAlbumsMayExist: {
							type: 'boolean',
							description:
								'True when the album list reached the page limit, so the artist may have more albums than listed.',
						},
						moreSinglesMayExist: {
							type: 'boolean',
							description:
								'True when the singles list reached the page limit, so the artist may have more singles than listed.',
						},
						moreCompilationsMayExist: {
							type: 'boolean',
							description:
								'True when the compilation list reached the page limit, so the artist may have more compilations than listed.',
						},
					},
				},
				discography: {
					type: 'object',
					properties: {
						albums: { type: 'array', items: { $ref: 'spotify.Album' } },
						singles: { type: 'array', items: { $ref: 'spotify.Album' } },
						compilations: { type: 'array', items: { $ref: 'spotify.Album' } },
					},
				},
			},
		},
	}),
	'spotify.getPlaylist': () => ({
		vendorId: 'spotify.playlist.get',
		method: 'GET',
		path: '/v1/spotify/playlist',
		fields: [
			['playlistId', 'query', 'playlistId'],
			['url', 'query', 'url'],
			['cursor', 'query', 'cursor'],
		],
		input: {
			type: 'object',
			properties: {
				playlistId: {
					anyOf: [
						{ type: 'string', minLength: 1, maxLength: 128 },
						{ type: 'integer' },
					],
					description:
						'Spotify playlist id, such as `37i9dQZF1DX4UtSsGT1Sbe`. Pass this or `url`.',
				},
				url: {
					type: 'string',
					minLength: 1,
					maxLength: 4096,
					description:
						'Public Spotify playlist URL, such as `https://open.spotify.com/playlist/37i9dQZF1DX4UtSsGT1Sbe`. Pass this or `playlistId`.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 9,
					description:
						'Pass `page.nextCursor` from the previous response to get the next page.',
				},
			},
			required: [],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				playlist: {
					type: 'object',
					nullable: true,
					properties: {
						platform: { type: 'string', enum: ['spotify'] },
						playlistId: { type: 'string' },
						title: { type: 'string' },
						description: { type: 'string', nullable: true },
						coverArtUrl: { type: 'string', nullable: true },
						playlistUrl: { type: 'string' },
						followers: { type: 'integer', nullable: true },
						itemCount: {
							type: 'integer',
							nullable: true,
							description:
								'Total number of items (tracks and episodes) on the playlist when available, as Spotify reports it. It counts items Spotify withholds as restricted content, which `items` leaves out, so it can exceed the number of items returned across all…',
						},
						owner: {
							type: 'object',
							nullable: true,
							properties: {
								userId: { type: 'string' },
								displayName: { type: 'string', nullable: true },
								profileUrl: { type: 'string' },
							},
						},
					},
				},
				items: {
					type: 'array',
					description:
						'Tracks and episodes on this page in playlist order, up to 50.',
					items: {
						type: 'object',
						properties: {
							type: { type: 'string', enum: ['track', 'episode'] },
							id: { type: 'string' },
							title: { type: 'string' },
							url: { type: 'string' },
							durationMs: { type: 'integer', nullable: true },
							explicit: { type: 'boolean' },
							playable: { type: 'boolean', nullable: true },
							playCount: {
								type: 'integer',
								nullable: true,
								description:
									'Reported play count of a track when available; null for episodes.',
							},
							album: { $ref: 'spotify.Album2', nullable: true },
							artists: {
								type: 'array',
								items: {
									type: 'object',
									properties: {
										artistId: { type: 'string' },
										displayName: { type: 'string' },
									},
								},
							},
							podcast: {
								type: 'object',
								nullable: true,
								description:
									'Podcast an episode belongs to when available; null for tracks.',
								properties: {
									podcastId: { type: 'string' },
									title: { type: 'string' },
								},
							},
						},
					},
				},
				page: { $ref: 'spotify.Page' },
			},
		},
	}),
	'spotify.getPodcast': () => ({
		vendorId: 'spotify.podcast.get',
		method: 'GET',
		path: '/v1/spotify/podcast',
		fields: [
			['podcastId', 'query', 'podcastId'],
			['url', 'query', 'url'],
		],
		input: {
			type: 'object',
			properties: {
				podcastId: {
					anyOf: [
						{ type: 'string', minLength: 1, maxLength: 128 },
						{ type: 'integer' },
					],
					description:
						'Spotify podcast id, such as `3mliji9352UAk3XnWElnDV`. Pass this or `url`.',
				},
				url: {
					type: 'string',
					minLength: 1,
					maxLength: 4096,
					description:
						'Public Spotify podcast URL, such as `https://open.spotify.com/show/3mliji9352UAk3XnWElnDV`. Pass this or `podcastId`.',
				},
			},
			required: [],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				podcast: {
					type: 'object',
					nullable: true,
					properties: {
						platform: { type: 'string', enum: ['spotify'] },
						podcastId: { type: 'string' },
						title: { type: 'string' },
						publisher: { type: 'string', nullable: true },
						description: { type: 'string', nullable: true },
						coverArtUrl: { type: 'string', nullable: true },
						podcastUrl: { type: 'string' },
						mediaType: {
							type: 'string',
							enum: ['audio', 'video', 'mixed', 'unknown'],
							description:
								'Media format: audio, video, mixed (audio and video episodes) or unknown.',
						},
						explicit: { type: 'boolean' },
						playable: { type: 'boolean', nullable: true },
						topics: { type: 'array', items: { type: 'string' } },
						rating: {
							type: 'object',
							nullable: true,
							properties: {
								average: { type: 'number' },
								count: { type: 'integer' },
							},
						},
					},
				},
			},
		},
	}),
	'spotify.getTrack': () => ({
		vendorId: 'spotify.track.get',
		method: 'GET',
		path: '/v1/spotify/track',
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
					description: 'Optional Spotify track id for the request.',
				},
				url: {
					type: 'string',
					minLength: 1,
					maxLength: 4096,
					description: 'Optional Spotify track URL for the request.',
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
						platform: { type: 'string', enum: ['spotify'] },
						trackId: { type: 'string' },
						title: { type: 'string' },
						durationMs: { type: 'integer' },
						trackNumber: { type: 'integer' },
						explicit: { type: 'boolean' },
						playable: { type: 'boolean' },
						playCount: { type: 'integer' },
						mediaType: { type: 'string' },
						previewUrl: { type: 'string' },
						trackUrl: { type: 'string' },
					},
				},
				album: {
					type: 'object',
					nullable: true,
					properties: {
						albumId: { type: 'string' },
						title: { type: 'string' },
						albumType: { type: 'string' },
						releaseYear: { type: 'integer' },
						releaseDateIso: { type: 'string' },
						coverArtUrl: { type: 'string', nullable: true },
						albumUrl: { type: 'string' },
						trackCount: { type: 'integer' },
					},
				},
				artists: { type: 'array', items: { $ref: 'spotify.RelatedArtist' } },
			},
		},
	}),
	'spotify.listPodcastEpisodes': () => ({
		vendorId: 'spotify.podcast.episodes.list',
		method: 'GET',
		path: '/v1/spotify/podcast/episodes',
		fields: [
			['podcastId', 'query', 'podcastId'],
			['url', 'query', 'url'],
			['cursor', 'query', 'cursor'],
		],
		input: {
			type: 'object',
			properties: {
				podcastId: {
					anyOf: [
						{ type: 'string', minLength: 1, maxLength: 128 },
						{ type: 'integer' },
					],
					description:
						'Spotify podcast id, such as `3mliji9352UAk3XnWElnDV`. Pass this or `url`.',
				},
				url: {
					type: 'string',
					minLength: 1,
					maxLength: 4096,
					description:
						'Public Spotify podcast URL, such as `https://open.spotify.com/show/3mliji9352UAk3XnWElnDV`. Pass this or `podcastId`.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 9,
					description:
						'Pass `page.nextCursor` from the previous response to get the next page.',
				},
			},
			required: [],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				podcastId: { type: 'string', nullable: true },
				totalCount: { type: 'integer', nullable: true },
				episodes: {
					type: 'array',
					description:
						"Episodes on this page in the podcast's own order (newest first for most podcasts), up to 50.",
					items: {
						type: 'object',
						properties: {
							episodeId: { type: 'string' },
							title: { type: 'string' },
							description: { type: 'string', nullable: true },
							durationMs: { type: 'integer', nullable: true },
							releaseDate: { type: 'string', nullable: true },
							explicit: { type: 'boolean' },
							playable: { type: 'boolean', nullable: true },
							paywalled: {
								type: 'boolean',
								nullable: true,
								description:
									'Whether the episode is behind a paywall (subscriber only) when available.',
							},
							mediaTypes: {
								type: 'array',
								items: { type: 'string', enum: ['audio', 'video'] },
							},
							coverArtUrl: { type: 'string', nullable: true },
							previewUrl: { type: 'string', nullable: true },
							episodeUrl: { type: 'string' },
						},
					},
				},
				page: { $ref: 'spotify.Page' },
			},
		},
	}),
	'spotify.search': () => ({
		vendorId: 'spotify.search.list',
		method: 'GET',
		path: '/v1/spotify/search',
		fields: [['query', 'query', 'query']],
		input: {
			type: 'object',
			properties: {
				query: {
					type: 'string',
					minLength: 1,
					maxLength: 512,
					description:
						'Search text, such as a song, artist, podcast or playlist name (for example `my first million`).',
				},
			},
			required: ['query'],
		},
		output: {
			type: 'object',
			properties: {
				query: { type: 'string' },
				tracks: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							trackId: { type: 'string' },
							title: { type: 'string' },
							trackUrl: { type: 'string' },
							durationMs: { type: 'integer', nullable: true },
							explicit: { type: 'boolean' },
							playable: { type: 'boolean', nullable: true },
							album: { $ref: 'spotify.Album2', nullable: true },
							artists: {
								type: 'array',
								items: {
									type: 'object',
									properties: {
										artistId: { type: 'string' },
										displayName: { type: 'string' },
									},
								},
							},
						},
					},
				},
				artists: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							artistId: { type: 'string' },
							displayName: { type: 'string' },
							profileUrl: { type: 'string' },
							avatarUrl: { type: 'string', nullable: true },
							verified: { type: 'boolean', nullable: true },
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
							albumType: {
								type: 'string',
								enum: ['album', 'single', 'compilation', 'ep', 'unknown'],
							},
							releaseYear: { type: 'integer', nullable: true },
							coverArtUrl: { type: 'string', nullable: true },
							albumUrl: { type: 'string' },
							artists: {
								type: 'array',
								items: {
									type: 'object',
									properties: {
										artistId: { type: 'string' },
										displayName: { type: 'string' },
									},
								},
							},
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
							description: { type: 'string', nullable: true },
							coverArtUrl: { type: 'string', nullable: true },
							playlistUrl: { type: 'string' },
							owner: {
								type: 'object',
								nullable: true,
								properties: {
									userId: { type: 'string' },
									displayName: { type: 'string', nullable: true },
									profileUrl: { type: 'string' },
								},
							},
						},
					},
				},
				podcasts: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							podcastId: {
								type: 'string',
								description:
									'Stable Spotify podcast identifier. Pass it to the Spotify podcast endpoints.',
							},
							title: { type: 'string' },
							publisher: { type: 'string', nullable: true },
							coverArtUrl: { type: 'string', nullable: true },
							podcastUrl: { type: 'string' },
							mediaType: {
								type: 'string',
								enum: ['audio', 'video', 'mixed', 'unknown'],
								description:
									'Media format: audio, video, mixed (audio and video episodes) or unknown.',
							},
							topics: { type: 'array', items: { type: 'string' } },
						},
					},
				},
				episodes: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							episodeId: { type: 'string' },
							title: { type: 'string' },
							description: { type: 'string', nullable: true },
							durationMs: { type: 'integer', nullable: true },
							releaseDate: { type: 'string', nullable: true },
							explicit: { type: 'boolean' },
							coverArtUrl: { type: 'string', nullable: true },
							episodeUrl: { type: 'string' },
							podcast: {
								type: 'object',
								nullable: true,
								properties: {
									podcastId: { type: 'string' },
									title: { type: 'string' },
									publisher: { type: 'string', nullable: true },
								},
							},
						},
					},
				},
				audiobooks: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							audiobookId: { type: 'string' },
							title: { type: 'string' },
							authors: { type: 'array', items: { type: 'string' } },
							description: { type: 'string', nullable: true },
							durationMs: { type: 'integer', nullable: true },
							publishDate: { type: 'string', nullable: true },
							coverArtUrl: { type: 'string', nullable: true },
							audiobookUrl: { type: 'string' },
						},
					},
				},
			},
		},
	}),
};
export const spotifyDefinitions: Record<string, () => unknown> = {
	'spotify.Album': () => ({
		type: 'object',
		properties: {
			albumId: {
				type: 'string',
				description:
					'Spotify album id. Pass it to the Spotify album endpoint for per-track play counts.',
			},
			title: { type: 'string' },
			albumType: {
				type: 'string',
				enum: ['album', 'single', 'compilation', 'ep', 'unknown'],
			},
			releaseDate: {
				type: 'string',
				nullable: true,
				description:
					'Release date as ISO 8601 (YYYY-MM-DD, YYYY-MM or YYYY, matching releaseDatePrecision) when available.',
			},
			releaseDatePrecision: { type: 'string', enum: ['day', 'month', 'year'] },
			trackCount: { type: 'integer', nullable: true },
			coverArtUrl: { type: 'string', nullable: true },
			albumUrl: { type: 'string' },
		},
	}),
	'spotify.Album2': () => ({
		type: 'object',
		properties: {
			albumId: {
				type: 'string',
				description:
					'Spotify album id. Pass it to the Spotify album endpoint for the full tracklist.',
			},
			title: { type: 'string' },
			coverArtUrl: { type: 'string', nullable: true },
		},
	}),
	'spotify.Page': () => ({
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
	'spotify.RelatedArtist': () => ({
		type: 'object',
		properties: {
			artistId: { type: 'string' },
			displayName: { type: 'string' },
			avatarUrl: { type: 'string', nullable: true },
			profileUrl: { type: 'string' },
		},
	}),
};
