// Generated from https://www.socialfetch.dev/openapi.json. Edit the generator, not this file.
// Built on first use, one entry at a time. `unknown`: TypeScript widens literals this
// large and then rejects them, so manifest.ts gives them their type and a test checks each.
export const rumbleOperations: Record<string, () => unknown> = {
	'rumble.getVideo': () => ({
		vendorId: 'rumble.video.get',
		method: 'GET',
		path: '/v1/rumble/videos',
		fields: [['url', 'query', 'url']],
		input: {
			type: 'object',
			properties: {
				url: {
					type: 'string',
					minLength: 1,
					maxLength: 4096,
					description: 'Link to the Rumble video.',
				},
			},
			required: ['url'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				video: {
					type: 'object',
					nullable: true,
					properties: {
						id: { type: 'string' },
						url: { type: 'string' },
						title: { type: 'string' },
						description: { type: 'string', nullable: true },
						thumbnailUrl: { type: 'string', nullable: true },
						durationSeconds: { type: 'integer', nullable: true },
						durationFormatted: { type: 'string', nullable: true },
						publishedAt: { type: 'string', nullable: true },
						publishDateText: { type: 'string', nullable: true },
						metrics: {
							type: 'object',
							properties: {
								views: { type: 'integer', nullable: true },
								likes: { type: 'integer', nullable: true },
								dislikes: { type: 'integer', nullable: true },
							},
						},
						width: { type: 'integer', nullable: true },
						height: { type: 'integer', nullable: true },
						channel: {
							type: 'object',
							properties: {
								name: { type: 'string', nullable: true },
								handle: { type: 'string', nullable: true },
								url: { type: 'string', nullable: true },
							},
						},
						captionTracks: {
							type: 'array',
							items: {
								type: 'object',
								properties: {
									language: { type: 'string' },
									label: { type: 'string', nullable: true },
									url: { type: 'string' },
								},
							},
						},
						embedUrl: { type: 'string', nullable: true },
						shareUrl: { type: 'string', nullable: true },
						isLive: { type: 'boolean' },
					},
				},
			},
		},
	}),
	'rumble.getVideoTranscript': () => ({
		vendorId: 'rumble.video.transcript.get',
		method: 'GET',
		path: '/v1/rumble/videos/transcript',
		fields: [['url', 'query', 'url']],
		input: {
			type: 'object',
			properties: {
				url: {
					type: 'string',
					minLength: 1,
					maxLength: 4096,
					description: 'Link to the Rumble video.',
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
				video: {
					type: 'object',
					nullable: true,
					properties: { id: { type: 'string' }, url: { type: 'string' } },
				},
				transcript: {
					type: 'object',
					nullable: true,
					properties: {
						language: {
							type: 'string',
							description:
								'Human-readable transcript language label when reported by the lookup.',
						},
						plainText: { type: 'string' },
						segments: {
							type: 'array',
							items: {
								type: 'object',
								properties: {
									text: { type: 'string' },
									startMs: { type: 'integer' },
									endMs: { type: 'integer' },
								},
							},
						},
					},
				},
			},
		},
	}),
	'rumble.listChannelVideos': () => ({
		vendorId: 'rumble.channel.videos.list',
		method: 'GET',
		path: '/v1/rumble/channels/videos',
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
					maxLength: 4096,
					description:
						"Link to the Rumble channel (`https://rumble.com/c/<name>` or `https://rumble.com/user/<name>`). A name on its own is read as `https://rumble.com/c/<name>`: when that page doesn't exist the answer is `not_found`, so pass the full link for a `/user/` page.",
				},
				cursor: {
					type: 'string',
					minLength: 1,
					description:
						"`page.nextCursor` from a previous response, passed back unchanged. A page number (`2`) also works. A cursor whose channel page is gone gets a free `400 bad_request`: start again without a cursor. Each page holds the next page of the channel's videos and of its Shorts. One list can end before the other: it is then empty on later pages while the other goes on. Keep paging until `page.hasMore` is false to read both in full.",
				},
			},
			required: ['url'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				channel: {
					type: 'object',
					nullable: true,
					properties: {
						name: { type: 'string', nullable: true },
						handle: { type: 'string', nullable: true },
						url: { type: 'string', nullable: true },
					},
				},
				videos: {
					type: 'array',
					description:
						'Videos returned for the resolved channel. This array may be empty when the channel resolves but there are no videos in the returned page.',
					items: { $ref: 'rumble.Video' },
				},
				shorts: {
					type: 'array',
					description:
						'Shorts returned for the resolved channel, from its Shorts tab. This array may be empty when the channel has no Shorts, or none on this page number. While this source is unavailable, Shorts may be missing.',
					items: { $ref: 'rumble.Video' },
				},
				page: {
					type: 'object',
					description:
						"Pagination information for the current response. `hasMore` is true while either list has another page. Each page holds the next page of the channel's videos and of its Shorts.",
					properties: {
						nextCursor: {
							type: 'string',
							nullable: true,
							description:
								'Cursor for the next page when there is one. Pass it back unchanged.',
						},
						hasMore: { type: 'boolean' },
					},
				},
			},
		},
	}),
	'rumble.listVideoComments': () => ({
		vendorId: 'rumble.video.comments.list',
		method: 'GET',
		path: '/v1/rumble/videos/comments',
		fields: [
			['url', 'query', 'url'],
			['labels', 'query', 'labels'],
		],
		input: {
			type: 'object',
			properties: {
				url: {
					type: 'string',
					minLength: 1,
					maxLength: 4096,
					description: 'Link to the Rumble video.',
				},
				labels: {
					type: 'boolean',
					description:
						'Free AI labels on each row of the list, on by default. Each row gets `labels`: `question`, `complaint`, `purchaseIntent` and `sponsored` (true or false) and `sentiment` (`positive`, `neutral` or `negative`). Labels are model estimates and are never charged. Labels already made come back at once; the answer waits up to 0.7 seconds for new ones, and a row not labelled by then has `labels: null` and is labelled for your next call. Pass `true` to wait up to 2.5 seconds, or `false` to leave them out.',
				},
			},
			required: ['url'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				video: {
					type: 'object',
					nullable: true,
					properties: { id: { type: 'string' }, url: { type: 'string' } },
				},
				comments: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							id: { type: 'string' },
							text: { type: 'string' },
							createdAt: { type: 'string' },
							publishedTimeText: { type: 'string', nullable: true },
							likeCount: { type: 'integer', nullable: true },
							dislikeCount: { type: 'integer', nullable: true },
							replyCount: { type: 'integer', nullable: true },
							author: {
								type: 'object',
								properties: {
									displayName: { type: 'string', nullable: true },
									handle: { type: 'string', nullable: true },
									profileUrl: { type: 'string', nullable: true },
									avatarUrl: { type: 'string', nullable: true },
								},
							},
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
				page: {
					type: 'object',
					properties: {
						nextCursor: { type: 'string', nullable: true },
						hasMore: { type: 'boolean' },
					},
				},
			},
		},
	}),
	'rumble.search': () => ({
		vendorId: 'rumble.search.list',
		method: 'GET',
		path: '/v1/rumble/search',
		fields: [
			['query', 'query', 'query'],
			['cursor', 'query', 'cursor'],
		],
		input: {
			type: 'object',
			properties: {
				query: {
					type: 'string',
					minLength: 1,
					maxLength: 512,
					description: 'Search query text for Rumble content.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					description: 'Page number from a previous response.',
				},
			},
			required: ['query'],
		},
		output: {
			type: 'object',
			properties: {
				query: { type: 'string' },
				videos: { type: 'array', items: { $ref: 'rumble.Video' } },
				shorts: { type: 'array', items: { $ref: 'rumble.Video' } },
				channels: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							id: { type: 'string' },
							name: { type: 'string', nullable: true },
							handle: { type: 'string', nullable: true },
							description: { type: 'string', nullable: true },
							thumbnailUrl: { type: 'string', nullable: true },
							subscriberCount: { type: 'integer', nullable: true },
							subscriberCountText: { type: 'string', nullable: true },
							badges: { type: 'array', items: { type: 'string' } },
						},
					},
				},
				playlists: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							id: { type: 'string' },
							title: { type: 'string', nullable: true },
							url: { type: 'string', nullable: true },
							thumbnailUrl: { type: 'string', nullable: true },
							videoCount: { type: 'integer', nullable: true },
							videoId: {
								type: 'string',
								nullable: true,
								description:
									'Representative video id shown for the playlist when available.',
							},
							videoUrl: { type: 'string', nullable: true },
							channel: {
								type: 'object',
								nullable: true,
								properties: {
									id: { type: 'string', nullable: true },
									name: { type: 'string', nullable: true },
									handle: { type: 'string', nullable: true },
									url: { type: 'string', nullable: true },
								},
							},
						},
					},
				},
				liveStreams: { type: 'array', items: { $ref: 'rumble.Video' } },
				totalResults: {
					type: 'integer',
					description:
						'Count of top-level result rows returned in this response across all buckets.',
				},
				page: {
					type: 'object',
					properties: {
						nextCursor: { type: 'string', nullable: true },
						hasMore: { type: 'boolean' },
					},
				},
			},
		},
	}),
};
export const rumbleDefinitions: Record<string, () => unknown> = {
	'rumble.Video': () => ({
		type: 'object',
		properties: {
			id: { type: 'string' },
			kind: { type: 'string', enum: ['video', 'short', 'live'] },
			url: { type: 'string', nullable: true },
			title: { type: 'string', nullable: true },
			thumbnailUrl: { type: 'string', nullable: true },
			channel: {
				type: 'object',
				nullable: true,
				properties: {
					name: { type: 'string', nullable: true },
					handle: { type: 'string', nullable: true },
					url: { type: 'string', nullable: true },
				},
			},
			viewCount: { type: 'integer', nullable: true },
			viewCountText: { type: 'string', nullable: true },
			publishedAt: { type: 'string', nullable: true },
			publishedTimeText: { type: 'string', nullable: true },
			durationSeconds: { type: 'integer', nullable: true },
			durationText: { type: 'string', nullable: true },
			badges: { type: 'array', items: { type: 'string' } },
		},
	}),
};
