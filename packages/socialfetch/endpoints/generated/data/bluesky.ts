// Generated from https://www.socialfetch.dev/openapi.json. Edit the generator, not this file.
// Built on first use, one entry at a time. `unknown`: TypeScript widens literals this
// large and then rejects them, so manifest.ts gives them their type and a test checks each.
export const blueskyOperations: Record<string, () => unknown> = {
	'bluesky.getPost': () => ({
		vendorId: 'bluesky.post.get',
		method: 'GET',
		path: '/v1/bluesky/posts',
		fields: [['url', 'query', 'url']],
		input: {
			type: 'object',
			properties: {
				url: {
					type: 'string',
					minLength: 1,
					maxLength: 4096,
					description: 'Link to the Bluesky post.',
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
						id: { type: 'string' },
						cid: { type: 'string', nullable: true },
						url: { type: 'string' },
						text: { type: 'string', nullable: true },
						createdAt: { type: 'string', nullable: true },
						indexedAt: { type: 'string', nullable: true },
						editedAt: {
							type: 'string',
							nullable: true,
							description:
								'ISO-8601 timestamp of the last edit, or null when not edited.',
						},
						languages: {
							type: 'array',
							nullable: true,
							description:
								'Language codes the author declared for the post, such as `en`. Null when none were declared.',
							items: { type: 'string' },
						},
						isReply: { type: 'boolean', nullable: true },
						inReplyTo: {
							type: 'object',
							nullable: true,
							description:
								'The post this one replies to, or null when it is not a reply.',
							properties: {
								id: { type: 'string' },
								cid: { type: 'string', nullable: true },
								authorId: { type: 'string', nullable: true },
							},
						},
						rootPost: {
							type: 'object',
							nullable: true,
							description:
								'The first post of the conversation this reply belongs to, or null when it is not a reply.',
							properties: {
								id: { type: 'string' },
								cid: { type: 'string', nullable: true },
								authorId: { type: 'string', nullable: true },
							},
						},
						hashtags: {
							type: 'array',
							nullable: true,
							items: { type: 'string' },
						},
						mentions: {
							type: 'array',
							nullable: true,
							items: { $ref: 'bluesky.Mention' },
						},
						links: {
							type: 'array',
							nullable: true,
							items: { $ref: 'bluesky.Link' },
						},
						moderationLabels: {
							type: 'array',
							nullable: true,
							description:
								'Moderation label values on the post, from labelers and from the author, such as `porn` or `graphic-media`. An empty array means none.',
							items: { type: 'string' },
						},
						selfLabels: {
							type: 'array',
							nullable: true,
							items: { type: 'string' },
						},
						threadgate: { $ref: 'bluesky.Threadgate', nullable: true },
					},
				},
				author: { $ref: 'bluesky.Author', nullable: true },
				metrics: { $ref: 'bluesky.Metric', nullable: true },
				embed: { $ref: 'bluesky.Embed', nullable: true },
				replies: { type: 'array', items: { $ref: 'bluesky.Replie' } },
			},
		},
	}),
	'bluesky.getProfile': () => ({
		vendorId: 'bluesky.profile.get',
		method: 'GET',
		path: '/v1/bluesky/profiles/{handle}',
		fields: [['handle', 'path', 'handle']],
		input: {
			type: 'object',
			properties: {
				handle: {
					type: 'string',
					minLength: 1,
					maxLength: 253,
					description:
						'Bluesky handle to look up, with or without a leading @.',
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
						platform: { type: 'string', enum: ['bluesky'] },
						handle: { type: 'string' },
						displayName: { type: 'string', nullable: true },
						bio: { type: 'string', nullable: true },
						avatarUrl: { type: 'string', nullable: true },
						verified: { type: 'boolean' },
						profileUrl: { type: 'string' },
						platformUserId: { type: 'string' },
						createdAt: { type: 'string', nullable: true },
					},
				},
				metrics: {
					type: 'object',
					nullable: true,
					properties: {
						followers: { type: 'integer', nullable: true },
						following: { type: 'integer', nullable: true },
						posts: { type: 'integer', nullable: true },
					},
				},
			},
		},
	}),
	'bluesky.getProfilePosts': () => ({
		vendorId: 'bluesky.profile.posts.list',
		method: 'GET',
		path: '/v1/bluesky/profiles/{handle}/posts',
		fields: [
			['handle', 'path', 'handle'],
			['cursor', 'query', 'cursor'],
			['userId', 'query', 'userId'],
			['labels', 'query', 'labels'],
		],
		input: {
			type: 'object',
			properties: {
				handle: {
					type: 'string',
					minLength: 1,
					maxLength: 253,
					description: 'Bluesky handle whose posts should be listed.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					description: 'Pagination cursor returned by a previous response.',
				},
				userId: {
					anyOf: [{ type: 'string', minLength: 1 }, { type: 'integer' }],
					description: 'Optional Bluesky user id to speed up the request.',
				},
				labels: {
					type: 'boolean',
					description:
						'Free AI labels on each row of the list: pass `true` to get them. Each row gets `labels`: `question`, `complaint`, `purchaseIntent` and `sponsored` (true or false) and `sentiment` (`positive`, `neutral` or `negative`). Labels are model estimates and are never charged. The answer waits up to 2.5 seconds for labels; a row not labelled by then has `labels: null`. Default: `false`.',
				},
			},
			required: ['handle'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				posts: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							id: { type: 'string' },
							cid: { type: 'string', nullable: true },
							url: { type: 'string' },
							text: { type: 'string', nullable: true },
							createdAt: { type: 'string', nullable: true },
							indexedAt: { type: 'string', nullable: true },
							editedAt: {
								type: 'string',
								nullable: true,
								description:
									'ISO-8601 timestamp of the last edit, or null when not edited.',
							},
							languages: {
								type: 'array',
								nullable: true,
								description:
									'Language codes the author declared for the post, such as `en`. Null when none were declared.',
								items: { type: 'string' },
							},
							isReply: { type: 'boolean', nullable: true },
							inReplyTo: {
								type: 'object',
								nullable: true,
								description:
									'The post this one replies to, or null when it is not a reply.',
								properties: {
									id: { type: 'string' },
									cid: { type: 'string', nullable: true },
									authorId: { type: 'string', nullable: true },
								},
							},
							rootPost: {
								type: 'object',
								nullable: true,
								description:
									'The first post of the conversation this reply belongs to, or null when it is not a reply.',
								properties: {
									id: { type: 'string' },
									cid: { type: 'string', nullable: true },
									authorId: { type: 'string', nullable: true },
								},
							},
							hashtags: {
								type: 'array',
								nullable: true,
								items: { type: 'string' },
							},
							mentions: {
								type: 'array',
								nullable: true,
								items: { $ref: 'bluesky.Mention' },
							},
							links: {
								type: 'array',
								nullable: true,
								items: { $ref: 'bluesky.Link' },
							},
							moderationLabels: {
								type: 'array',
								nullable: true,
								description:
									'Moderation label values on the post, from labelers and from the author, such as `porn` or `graphic-media`. An empty array means none.',
								items: { type: 'string' },
							},
							selfLabels: {
								type: 'array',
								nullable: true,
								items: { type: 'string' },
							},
							threadgate: { $ref: 'bluesky.Threadgate', nullable: true },
							author: { $ref: 'bluesky.Author', nullable: true },
							metrics: { $ref: 'bluesky.Metric' },
							embed: { $ref: 'bluesky.Embed', nullable: true },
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
				page: { $ref: 'bluesky.Page' },
			},
		},
	}),
	'bluesky.searchPosts': () => ({
		vendorId: 'bluesky.search.posts.list',
		method: 'GET',
		path: '/v1/bluesky/search/posts',
		fields: [
			['query', 'query', 'query'],
			['sort', 'query', 'sort'],
			['since', 'query', 'since'],
			['until', 'query', 'until'],
			['lang', 'query', 'lang'],
			['author', 'query', 'author'],
			['mentions', 'query', 'mentions'],
			['domain', 'query', 'domain'],
			['url', 'query', 'url'],
			['tag', 'query', 'tag'],
			['limit', 'query', 'limit'],
			['cursor', 'query', 'cursor'],
		],
		input: {
			type: 'object',
			properties: {
				query: {
					type: 'string',
					minLength: 1,
					description:
						'Search text, matched against the post text, image alt text and the title and description of a link card. Operators: `"exact phrase"`, `-word` (leave out posts with it), `word*` (prefix), `OR` or `|` between words or phrases (`a OR b c` is `a`, or both `b` and `c`), `from:handle`, `lang:xx`, `domain:site.com`, `#tag` and `@handle`. A space between words means all of them. Operators inside an `OR` don’t combine reliably: use the `tag`, `lang`, `author`, `mentions` and `domain` parameters for those.',
				},
				sort: {
					type: 'string',
					enum: ['latest', 'top'],
					description:
						"`latest` (default) lists posts in the order Bluesky indexed them, newest first, and pages with `cursor`. `top` ranks by Bluesky's own relevance and returns one page only: `page.hasMore` is always false. `top` needs a word in `query` or one of `tag`, `domain`, `url`, `author` or `mentions`.",
				},
				since: {
					type: 'string',
					description:
						'Only posts at or after this time: an ISO 8601 date (`2026-12-01`, midnight UTC) or datetime (`2026-12-01T09:30:00Z`). Must be before `until`.',
				},
				until: {
					type: 'string',
					description:
						'Only posts before this time: an ISO 8601 date (`2026-12-01`, midnight UTC, so that day is left out) or datetime. Pages after the first move this bound back by themselves.',
				},
				lang: {
					type: 'string',
					minLength: 2,
					maxLength: 16,
					description:
						'Only posts written in this language, as a two-letter code such as `en`, `ja` or `pt`. Bluesky matches the primary language the post declares, so a region (`pt-BR`) is read as `pt`.',
				},
				author: {
					type: 'string',
					minLength: 1,
					maxLength: 253,
					description:
						'Only posts by this account, as a handle (`bsky.app`, read in lower case) or a DID.',
				},
				mentions: {
					type: 'string',
					minLength: 1,
					maxLength: 253,
					description:
						'Only posts that mention this account, as a handle or a DID.',
				},
				domain: {
					type: 'string',
					maxLength: 253,
					description:
						'Only posts that link to this domain, such as `nytimes.com`. A leading `www.` is dropped: the domain matches its subdomains too.',
				},
				url: {
					type: 'string',
					maxLength: 2048,
					description: 'Only posts that link to this exact URL.',
				},
				tag: {
					type: 'string',
					description:
						'Only posts with this hashtag, with or without the leading `#`. A tag can have spaces (`new york`). Up to 5 tags, comma-separated, match posts with any of them (`bitcoin,btc`).',
				},
				limit: {
					type: 'integer',
					minimum: 1,
					maximum: 100,
					description:
						'Posts to return, 1-100. Default: 100. A smaller page is still one billed page, and `cursor` continues with the posts after the last one returned, so no post is skipped at any size.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 4096,
					description:
						'Pass `page.nextCursor` from the previous response, with the same other parameters, to get the next page. Not used with `sort=top`.',
				},
			},
			required: ['query'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found'],
					description:
						'Always `found`: a search with no match is an empty `posts` list.',
				},
				posts: {
					type: 'array',
					description:
						"Matching Bluesky posts, newest first for `sort=latest` and in Bluesky's ranking for `sort=top`. Up to 100 a page; a page can hold fewer.",
					items: { $ref: 'bluesky.Replie' },
				},
				page: {
					$ref: 'bluesky.Page',
					description:
						"Pagination state. `hasMore` is false when Bluesky’s own count says this was the last page (counts below 10,000), and otherwise true while the page held posts the earlier pages didn't, so a last page can be empty.",
				},
			},
		},
	}),
};
export const blueskyDefinitions: Record<string, () => unknown> = {
	'bluesky.Author': () => ({
		type: 'object',
		properties: {
			platform: { type: 'string', enum: ['bluesky'] },
			platformUserId: { type: 'string' },
			handle: { type: 'string' },
			displayName: { type: 'string', nullable: true },
			avatarUrl: { type: 'string', nullable: true },
			verified: { type: 'boolean' },
			moderationLabels: {
				type: 'array',
				nullable: true,
				description:
					"Moderation labels on the author's account, as plain values such as `bot` or `!no-unauthenticated`. An empty array means none.",
				items: { type: 'string' },
			},
		},
	}),
	'bluesky.Embed': () => ({
		type: 'object',
		properties: {
			kind: {
				type: 'string',
				enum: ['external', 'images', 'video', 'record', 'unknown'],
				description:
					'Normalized embed kind. A gallery reads as images. A post that quotes another one and attaches media reads as the media kind, with the quote in `quote`.',
			},
			external: { $ref: 'bluesky.External', nullable: true },
			images: {
				type: 'array',
				nullable: true,
				items: { $ref: 'bluesky.Image' },
			},
			video: { $ref: 'bluesky.Video', nullable: true },
			record: {
				type: 'object',
				nullable: true,
				properties: {
					uri: { type: 'string' },
					cid: { type: 'string', nullable: true },
				},
			},
			quote: {
				type: 'object',
				nullable: true,
				description:
					'The quoted post, expanded one level, when the post quotes another. Present with any media kind when the post both quotes and attaches media.',
				properties: {
					state: {
						type: 'string',
						enum: [
							'available',
							'not_found',
							'blocked',
							'detached',
							'unsupported',
						],
						description:
							'`available` when the quoted post is readable. `not_found` when it was deleted, `blocked` when its author blocks the viewer or the viewer blocks them, `detached` when its author removed the quote.',
					},
					id: { type: 'string', nullable: true },
					post: {
						type: 'object',
						nullable: true,
						properties: {
							id: { type: 'string' },
							cid: { type: 'string', nullable: true },
							url: { type: 'string' },
							text: { type: 'string', nullable: true },
							createdAt: { type: 'string', nullable: true },
							indexedAt: { type: 'string', nullable: true },
							languages: {
								type: 'array',
								nullable: true,
								items: { type: 'string' },
							},
							moderationLabels: {
								type: 'array',
								nullable: true,
								items: { type: 'string' },
							},
							author: { $ref: 'bluesky.Author', nullable: true },
							metrics: { $ref: 'bluesky.Metric' },
							embed: {
								type: 'object',
								nullable: true,
								properties: {
									kind: {
										type: 'string',
										enum: ['external', 'images', 'video', 'record', 'unknown'],
										description:
											'Normalized embed kind. A gallery reads as images. A post that quotes another one and attaches media reads as the media kind, with the quote in `quote`.',
									},
									external: { $ref: 'bluesky.External', nullable: true },
									images: {
										type: 'array',
										nullable: true,
										items: { $ref: 'bluesky.Image' },
									},
									video: { $ref: 'bluesky.Video', nullable: true },
									record: {
										type: 'object',
										nullable: true,
										properties: {
											uri: { type: 'string' },
											cid: { type: 'string', nullable: true },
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
	'bluesky.External': () => ({
		type: 'object',
		properties: {
			url: { type: 'string' },
			title: { type: 'string', nullable: true },
			description: { type: 'string', nullable: true },
			thumbUrl: { type: 'string', nullable: true },
		},
	}),
	'bluesky.Image': () => ({
		type: 'object',
		properties: {
			url: { type: 'string' },
			thumbUrl: { type: 'string', nullable: true },
			alt: { type: 'string', nullable: true },
			aspectRatio: {
				type: 'object',
				nullable: true,
				properties: { width: { type: 'integer' }, height: { type: 'integer' } },
			},
		},
	}),
	'bluesky.Link': () => ({
		type: 'object',
		properties: {
			url: { type: 'string' },
			text: {
				type: 'string',
				nullable: true,
				description:
					'Text the post shows for the link, which is often a shortened form of the address.',
			},
		},
	}),
	'bluesky.Mention': () => ({
		type: 'object',
		properties: {
			platformUserId: { type: 'string' },
			handle: {
				type: 'string',
				nullable: true,
				description:
					'Handle as written in the post, without @, when it can be read.',
			},
		},
	}),
	'bluesky.Metric': () => ({
		type: 'object',
		properties: {
			likes: { type: 'integer', nullable: true },
			reposts: { type: 'integer', nullable: true },
			replies: { type: 'integer', nullable: true },
			quotes: { type: 'integer', nullable: true },
			bookmarks: { type: 'integer', nullable: true },
		},
	}),
	'bluesky.Page': () => ({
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
	'bluesky.Replie': () => ({
		type: 'object',
		properties: {
			id: { type: 'string' },
			cid: { type: 'string', nullable: true },
			url: { type: 'string' },
			text: { type: 'string', nullable: true },
			createdAt: { type: 'string', nullable: true },
			indexedAt: { type: 'string', nullable: true },
			editedAt: {
				type: 'string',
				nullable: true,
				description:
					'ISO-8601 timestamp of the last edit, or null when not edited.',
			},
			languages: {
				type: 'array',
				nullable: true,
				description:
					'Language codes the author declared for the post, such as `en`. Null when none were declared.',
				items: { type: 'string' },
			},
			isReply: { type: 'boolean', nullable: true },
			inReplyTo: {
				type: 'object',
				nullable: true,
				description:
					'The post this one replies to, or null when it is not a reply.',
				properties: {
					id: { type: 'string' },
					cid: { type: 'string', nullable: true },
					authorId: { type: 'string', nullable: true },
				},
			},
			rootPost: {
				type: 'object',
				nullable: true,
				description:
					'The first post of the conversation this reply belongs to, or null when it is not a reply.',
				properties: {
					id: { type: 'string' },
					cid: { type: 'string', nullable: true },
					authorId: { type: 'string', nullable: true },
				},
			},
			hashtags: { type: 'array', nullable: true, items: { type: 'string' } },
			mentions: {
				type: 'array',
				nullable: true,
				items: { $ref: 'bluesky.Mention' },
			},
			links: { type: 'array', nullable: true, items: { $ref: 'bluesky.Link' } },
			moderationLabels: {
				type: 'array',
				nullable: true,
				description:
					'Moderation label values on the post, from labelers and from the author, such as `porn` or `graphic-media`. An empty array means none.',
				items: { type: 'string' },
			},
			selfLabels: { type: 'array', nullable: true, items: { type: 'string' } },
			threadgate: { $ref: 'bluesky.Threadgate', nullable: true },
			author: { $ref: 'bluesky.Author', nullable: true },
			metrics: { $ref: 'bluesky.Metric' },
			embed: { $ref: 'bluesky.Embed', nullable: true },
		},
	}),
	'bluesky.Threadgate': () => ({
		type: 'object',
		properties: {
			allow: {
				type: 'array',
				nullable: true,
				description:
					"Who may reply: accounts mentioned in the post, the author's followers, accounts the author follows, or members of a listed list. An empty array means nobody. Null means anyone.",
				items: {
					type: 'string',
					enum: ['mentioned', 'followers', 'following', 'list'],
				},
			},
			lists: {
				type: 'array',
				items: {
					type: 'object',
					properties: {
						id: { type: 'string' },
						name: { type: 'string', nullable: true },
					},
				},
			},
			hiddenReplies: { type: 'array', items: { type: 'string' } },
		},
	}),
	'bluesky.Video': () => ({
		type: 'object',
		properties: {
			url: { type: 'string', nullable: true },
			thumbnailUrl: { type: 'string', nullable: true },
			alt: { type: 'string', nullable: true },
			aspectRatio: {
				type: 'object',
				nullable: true,
				properties: { width: { type: 'integer' }, height: { type: 'integer' } },
			},
			presentation: {
				type: 'string',
				nullable: true,
				description:
					'How the author wants the video shown, such as `default` or `gif`, when set.',
			},
		},
	}),
};
