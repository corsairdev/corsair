// Generated from https://www.socialfetch.dev/openapi.json. Edit the generator, not this file.
// Built on first use, one entry at a time. `unknown`: TypeScript widens literals this
// large and then rejects them, so manifest.ts gives them their type and a test checks each.
export const weiboOperations: Record<string, () => unknown> = {
	'weibo.getPost': () => ({
		vendorId: 'weibo.post.get',
		method: 'GET',
		path: '/v1/weibo/posts/{postId}',
		fields: [['postId', 'path', 'postId']],
		input: {
			type: 'object',
			properties: {
				postId: {
					anyOf: [
						{ type: 'string', minLength: 1, maxLength: 512 },
						{ type: 'integer' },
					],
					description:
						"The post's id: its 16 digits (as in m.weibo.cn/detail/5365286204084354), its short code (the last part of weibo.com/1195230310/Rrookh8wG) or a whole post link.",
				},
			},
			required: ['postId'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				post: { $ref: 'weibo.Post', nullable: true },
			},
		},
	}),
	'weibo.getProfile': () => ({
		vendorId: 'weibo.profile.get',
		method: 'GET',
		path: '/v1/weibo/profiles/{profileId}',
		fields: [['profileId', 'path', 'profileId']],
		input: {
			type: 'object',
			properties: {
				profileId: {
					anyOf: [
						{ type: 'string', minLength: 1, maxLength: 512 },
						{ type: 'integer' },
					],
					description:
						"The account's id (the digits in a profile link such as weibo.com/u/1195230310), a whole profile link, or its screen name (handle) such as `何炅`, with or without `@`. A screen name is looked up first; an unknown one answers `not_found` free of charge.",
				},
			},
			required: ['profileId'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found'],
					description:
						'`not_found` when no account has this id or screen name, or Weibo no longer shows it. An unknown screen name is not charged.',
				},
				profile: {
					type: 'object',
					nullable: true,
					properties: {
						id: {
							type: 'string',
							description:
								'Weibo account id (the `profileId` the profile endpoints take), as in weibo.com/u/{id}.',
						},
						url: { type: 'string' },
						displayName: { type: 'string', nullable: true },
						bio: { type: 'string', nullable: true },
						gender: {
							type: 'string',
							nullable: true,
							enum: ['male', 'female', null],
						},
						avatarUrl: { type: 'string', nullable: true },
						isVerified: { type: 'boolean', nullable: true },
						verifiedLabel: { type: 'string', nullable: true },
						stats: { $ref: 'weibo.Stat2' },
						bannerUrl: { type: 'string', nullable: true },
						verifiedType: {
							type: 'integer',
							nullable: true,
							description:
								"Weibo's verification kind: 0 for a person, 1 to 7 for organisations and media, -1 when not verified.",
						},
						memberLevel: { type: 'integer', nullable: true },
					},
				},
			},
		},
	}),
	'weibo.listCommentReplies': () => ({
		vendorId: 'weibo.comment.replies.list',
		method: 'GET',
		path: '/v1/weibo/comments/{commentId}/replies',
		fields: [['commentId', 'path', 'commentId']],
		input: {
			type: 'object',
			properties: {
				commentId: {
					anyOf: [
						{ type: 'string', pattern: '^[1-9][0-9]{8,18}$' },
						{ type: 'integer' },
					],
					description:
						"The comment's id, as the comments endpoint returns it in `comments[].id`.",
				},
			},
			required: ['commentId'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'empty'],
					description:
						'`empty` when Weibo shows no replies: the comment has none, or no comment has this id. Weibo answers both the same way.',
				},
				comment: {
					type: 'object',
					nullable: true,
					properties: {
						id: { type: 'string' },
						text: { type: 'string', nullable: true },
						createdAt: { type: 'string', nullable: true },
						region: { type: 'string', nullable: true },
						likes: {
							type: 'integer',
							nullable: true,
							description:
								'Likes. Null on the first replies shown under a comment, which Weibo sends without a like count.',
						},
						imageUrls: { type: 'array', items: { type: 'string' } },
						author: { $ref: 'weibo.Author', nullable: true },
						replyCount: {
							type: 'integer',
							nullable: true,
							description:
								'How many replies the comment has. Pass its `id` as `commentId` to the replies endpoint.',
						},
						isLikedByAuthor: { type: 'boolean', nullable: true },
						replies: {
							type: 'array',
							description:
								'The first replies, as Weibo shows them under the comment logged out (up to 2). `replyCount` says how many there are; the replies endpoint returns more.',
							items: { $ref: 'weibo.Replie' },
						},
					},
				},
				replies: {
					type: 'array',
					description:
						'The replies, oldest first, as Weibo shows them logged out: up to 20. `page.truncated` says whether there are more.',
					items: { $ref: 'weibo.Replie' },
				},
				page: {
					$ref: 'weibo.Page',
					description:
						'Pagination state. Weibo shows logged-out visitors the first page of a list, so there is never a next page.',
				},
			},
		},
	}),
	'weibo.listPostComments': () => ({
		vendorId: 'weibo.post.comments.list',
		method: 'GET',
		path: '/v1/weibo/posts/{postId}/comments',
		fields: [
			['postId', 'path', 'postId'],
			['labels', 'query', 'labels'],
		],
		input: {
			type: 'object',
			properties: {
				postId: {
					anyOf: [
						{ type: 'string', minLength: 1, maxLength: 512 },
						{ type: 'integer' },
					],
					description:
						"The post's id: its 16 digits (as in m.weibo.cn/detail/5365286204084354), its short code (the last part of weibo.com/1195230310/Rrookh8wG) or a whole post link.",
				},
				labels: {
					type: 'boolean',
					description:
						'Free AI labels on each row of the list, on by default. Each row gets `labels`: `question`, `complaint`, `purchaseIntent` and `sponsored` (true or false) and `sentiment` (`positive`, `neutral` or `negative`). Labels are model estimates and are never charged. Labels already made come back at once; the answer waits up to 0.7 seconds for new ones, and a row not labelled by then has `labels: null` and is labelled for your next call. Pass `true` to wait up to 2.5 seconds, or `false` to leave them out.',
				},
			},
			required: ['postId'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'empty'],
					description:
						'`empty` when Weibo shows no comments: the post has none, has them turned off, or no post has this id. The post endpoint tells them apart.',
				},
				comments: {
					type: 'array',
					description:
						"The post's top comments, as Weibo ranks them logged out: up to 20. `page.truncated` says whether there are more.",
					items: {
						type: 'object',
						properties: {
							id: { type: 'string' },
							text: { type: 'string', nullable: true },
							createdAt: { type: 'string', nullable: true },
							region: { type: 'string', nullable: true },
							likes: {
								type: 'integer',
								nullable: true,
								description:
									'Likes. Null on the first replies shown under a comment, which Weibo sends without a like count.',
							},
							imageUrls: { type: 'array', items: { type: 'string' } },
							author: { $ref: 'weibo.Author', nullable: true },
							replyCount: {
								type: 'integer',
								nullable: true,
								description:
									'How many replies the comment has. Pass its `id` as `commentId` to the replies endpoint.',
							},
							isLikedByAuthor: { type: 'boolean', nullable: true },
							replies: {
								type: 'array',
								description:
									'The first replies, as Weibo shows them under the comment logged out (up to 2). `replyCount` says how many there are; the replies endpoint returns more.',
								items: { $ref: 'weibo.Replie' },
							},
							labels: {
								$ref: 'weibo.Label',
								nullable: true,
								description:
									"Free AI labels for this row, estimated by a model. `null` when the row couldn't be labelled in time (it's usually labelled by your next call); absent when labels are off.",
							},
						},
					},
				},
				page: {
					$ref: 'weibo.Page',
					description:
						'Pagination state. Weibo shows logged-out visitors the first page of a list, so there is never a next page.',
				},
			},
		},
	}),
	'weibo.listProfilePosts': () => ({
		vendorId: 'weibo.profile.posts.list',
		method: 'GET',
		path: '/v1/weibo/profiles/{profileId}/posts',
		fields: [
			['profileId', 'path', 'profileId'],
			['labels', 'query', 'labels'],
		],
		input: {
			type: 'object',
			properties: {
				profileId: {
					anyOf: [
						{ type: 'string', minLength: 1, maxLength: 512 },
						{ type: 'integer' },
					],
					description:
						"The account's id (the digits in a profile link such as weibo.com/u/1195230310), a whole profile link, or its screen name (handle) such as `何炅`, with or without `@`. A screen name is looked up first; an unknown one answers `not_found` free of charge.",
				},
				labels: {
					type: 'boolean',
					description:
						'Free AI labels on each row of the list: pass `true` to get them. Each row gets `labels`: `question`, `complaint`, `purchaseIntent` and `sponsored` (true or false) and `sentiment` (`positive`, `neutral` or `negative`). Labels are model estimates and are never charged. The answer waits up to 2.5 seconds for labels; a row not labelled by then has `labels: null`. Default: `false`.',
				},
			},
			required: ['profileId'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'empty', 'not_found'],
					description:
						'`empty` when Weibo shows no posts for this id: the account has none it shows logged out, or no account has this id (the profile endpoint tells the two apart). `not_found` when no account has this screen name, which is not charged.',
				},
				posts: {
					type: 'array',
					description:
						"The account's newest posts, as Weibo shows them logged out: up to 10, pinned posts first. `page.truncated` says whether it has more.",
					items: {
						type: 'object',
						properties: {
							id: {
								type: 'string',
								description:
									'Post id (16 digits). Pass it as `postId` to the post and comments endpoints.',
							},
							shortCode: { type: 'string', nullable: true },
							url: { type: 'string' },
							text: {
								type: 'string',
								nullable: true,
								description:
									"The post's text as plain text, with topics written `#name#`, mentions `@name` and emoji as `[name]`.",
							},
							isTextTruncated: {
								type: 'boolean',
								description:
									'True when this is a shortened copy of a long post: the post endpoint returns the whole text.',
							},
							title: { type: 'string', nullable: true },
							createdAt: { type: 'string', nullable: true },
							editedAt: { type: 'string', nullable: true },
							region: {
								type: 'string',
								nullable: true,
								description:
									'The region Weibo shows the post was published from, such as `湖南`.',
							},
							source: { type: 'string', nullable: true },
							topics: { type: 'array', items: { type: 'string' } },
							mentions: { type: 'array', items: { type: 'string' } },
							images: { type: 'array', items: { $ref: 'weibo.Image' } },
							video: { $ref: 'weibo.Video', nullable: true },
							stats: {
								$ref: 'weibo.Stat',
								description:
									'Engagement counters. Weibo rounds large counts (`100万+`); those read as the number shown.',
							},
							author: { $ref: 'weibo.Author', nullable: true },
							repostOf: {
								$ref: 'weibo.RepostOf',
								nullable: true,
								description:
									'For a repost, the post it shares; null for an original post or when the shared post was deleted.',
							},
							labels: {
								$ref: 'weibo.Label',
								nullable: true,
								description:
									"Free AI labels for this row, estimated by a model. `null` when the row couldn't be labelled in time (it's usually labelled by your next call); absent when labels are off.",
							},
						},
					},
				},
				page: {
					$ref: 'weibo.Page',
					description:
						'Pagination state. Weibo shows logged-out visitors the first page of a list, so there is never a next page.',
				},
			},
		},
	}),
	'weibo.listTrending': () => ({
		vendorId: 'weibo.trending.list',
		method: 'GET',
		path: '/v1/weibo/trending',
		fields: [],
		input: { type: 'object', properties: {}, required: [] },
		output: {
			type: 'object',
			properties: {
				trends: {
					type: 'array',
					description:
						"The real-time hot-search list (微博热搜), top first: about 50 ranked topics, with Weibo's pinned and promoted rows marked.",
					items: { $ref: 'weibo.Trend' },
				},
				rising: {
					type: 'array',
					description:
						'Rising topics (实时上升热点), the second list Weibo shows beside the hot-search list, in its order: `rank` is the position on this list. Empty when Weibo shows none.',
					items: { $ref: 'weibo.Trend' },
				},
			},
		},
	}),
	'weibo.searchPosts': () => ({
		vendorId: 'weibo.search.posts.list',
		method: 'GET',
		path: '/v1/weibo/search/posts',
		fields: [
			['query', 'query', 'query'],
			['sort', 'query', 'sort'],
		],
		input: {
			type: 'object',
			properties: {
				query: {
					type: 'string',
					minLength: 1,
					maxLength: 100,
					description:
						'What to search for, in any language. Chinese text works as typed, for example `苹果`.',
				},
				sort: {
					type: 'string',
					enum: ['top', 'recent'],
					description:
						"`top` (the default) is Weibo's own mix, popular posts first; `recent` is the real-time feed, newest first.",
				},
			},
			required: ['query'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'empty'] },
				query: { type: 'string' },
				sort: {
					type: 'string',
					enum: ['top', 'recent'],
					description:
						"`top` (the default) is Weibo's own mix, popular posts first; `recent` is the real-time feed, newest first.",
				},
				posts: {
					type: 'array',
					description:
						'Matching posts from the first page of results, as Weibo shows them logged out: about 10 to 20. Long posts are shortened (`isTextTruncated`). `page.truncated` says whether there are more.',
					items: { $ref: 'weibo.Post' },
				},
				page: {
					$ref: 'weibo.Page',
					description:
						'Pagination state. Weibo shows logged-out visitors the first page of a list, so there is never a next page.',
				},
			},
		},
	}),
	'weibo.searchProfiles': () => ({
		vendorId: 'weibo.search.profiles.list',
		method: 'GET',
		path: '/v1/weibo/search/profiles',
		fields: [['query', 'query', 'query']],
		input: {
			type: 'object',
			properties: {
				query: {
					type: 'string',
					minLength: 1,
					maxLength: 100,
					description:
						'What to search for, in any language. Chinese text works as typed, for example `苹果`.',
				},
			},
			required: ['query'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'empty'] },
				query: { type: 'string' },
				profiles: {
					type: 'array',
					description:
						'Matching accounts from the first page of results, as Weibo shows them logged out: about 20. `page.truncated` says whether there are more.',
					items: {
						type: 'object',
						properties: {
							id: {
								type: 'string',
								description:
									'Weibo account id (the `profileId` the profile endpoints take), as in weibo.com/u/{id}.',
							},
							url: { type: 'string' },
							displayName: { type: 'string', nullable: true },
							bio: { type: 'string', nullable: true },
							gender: {
								type: 'string',
								nullable: true,
								enum: ['male', 'female', null],
							},
							avatarUrl: { type: 'string', nullable: true },
							isVerified: { type: 'boolean', nullable: true },
							verifiedLabel: { type: 'string', nullable: true },
							stats: { $ref: 'weibo.Stat2' },
						},
					},
				},
				page: {
					$ref: 'weibo.Page',
					description:
						'Pagination state. Weibo shows logged-out visitors the first page of a list, so there is never a next page.',
				},
			},
		},
	}),
};
export const weiboDefinitions: Record<string, () => unknown> = {
	'weibo.Author': () => ({
		type: 'object',
		properties: {
			id: {
				type: 'string',
				description:
					'Weibo account id, the same on every endpoint: pass it as `profileId` to the profile endpoints.',
			},
			displayName: { type: 'string', nullable: true },
			avatarUrl: { type: 'string', nullable: true },
			url: { type: 'string' },
			isVerified: { type: 'boolean', nullable: true },
		},
	}),
	'weibo.Image': () => ({
		type: 'object',
		properties: {
			url: { type: 'string', nullable: true },
			previewUrl: { type: 'string', nullable: true },
			width: { type: 'integer', nullable: true },
			height: { type: 'integer', nullable: true },
		},
	}),
	'weibo.Label': () => ({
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
	'weibo.Page': () => ({
		type: 'object',
		properties: {
			hasMore: { type: 'boolean' },
			nextCursor: {
				type: 'string',
				nullable: true,
				description:
					'Cursor to pass in the next request when more pages exist; null on the last page.',
			},
			truncated: {
				type: 'boolean',
				description:
					'True when the list has more rows than Weibo shows logged out: it stops here before its end.',
			},
			total: { type: 'integer', nullable: true },
		},
	}),
	'weibo.Post': () => ({
		type: 'object',
		properties: {
			id: {
				type: 'string',
				description:
					'Post id (16 digits). Pass it as `postId` to the post and comments endpoints.',
			},
			shortCode: { type: 'string', nullable: true },
			url: { type: 'string' },
			text: {
				type: 'string',
				nullable: true,
				description:
					"The post's text as plain text, with topics written `#name#`, mentions `@name` and emoji as `[name]`.",
			},
			isTextTruncated: {
				type: 'boolean',
				description:
					'True when this is a shortened copy of a long post: the post endpoint returns the whole text.',
			},
			title: { type: 'string', nullable: true },
			createdAt: { type: 'string', nullable: true },
			editedAt: { type: 'string', nullable: true },
			region: {
				type: 'string',
				nullable: true,
				description:
					'The region Weibo shows the post was published from, such as `湖南`.',
			},
			source: { type: 'string', nullable: true },
			topics: { type: 'array', items: { type: 'string' } },
			mentions: { type: 'array', items: { type: 'string' } },
			images: { type: 'array', items: { $ref: 'weibo.Image' } },
			video: { $ref: 'weibo.Video', nullable: true },
			stats: {
				$ref: 'weibo.Stat',
				description:
					'Engagement counters. Weibo rounds large counts (`100万+`); those read as the number shown.',
			},
			author: { $ref: 'weibo.Author', nullable: true },
			repostOf: {
				$ref: 'weibo.RepostOf',
				nullable: true,
				description:
					'For a repost, the post it shares; null for an original post or when the shared post was deleted.',
			},
		},
	}),
	'weibo.Replie': () => ({
		type: 'object',
		properties: {
			id: { type: 'string' },
			text: { type: 'string', nullable: true },
			createdAt: { type: 'string', nullable: true },
			region: { type: 'string', nullable: true },
			likes: {
				type: 'integer',
				nullable: true,
				description:
					'Likes. Null on the first replies shown under a comment, which Weibo sends without a like count.',
			},
			imageUrls: { type: 'array', items: { type: 'string' } },
			author: { $ref: 'weibo.Author', nullable: true },
		},
	}),
	'weibo.RepostOf': () => ({
		type: 'object',
		properties: {
			id: {
				type: 'string',
				description:
					'Post id (16 digits). Pass it as `postId` to the post and comments endpoints.',
			},
			shortCode: { type: 'string', nullable: true },
			url: { type: 'string' },
			text: {
				type: 'string',
				nullable: true,
				description:
					"The post's text as plain text, with topics written `#name#`, mentions `@name` and emoji as `[name]`.",
			},
			isTextTruncated: {
				type: 'boolean',
				description:
					'True when this is a shortened copy of a long post: the post endpoint returns the whole text.',
			},
			title: { type: 'string', nullable: true },
			createdAt: { type: 'string', nullable: true },
			editedAt: { type: 'string', nullable: true },
			region: {
				type: 'string',
				nullable: true,
				description:
					'The region Weibo shows the post was published from, such as `湖南`.',
			},
			source: { type: 'string', nullable: true },
			topics: { type: 'array', items: { type: 'string' } },
			mentions: { type: 'array', items: { type: 'string' } },
			images: { type: 'array', items: { $ref: 'weibo.Image' } },
			video: { $ref: 'weibo.Video', nullable: true },
			stats: {
				$ref: 'weibo.Stat',
				description:
					'Engagement counters. Weibo rounds large counts (`100万+`); those read as the number shown.',
			},
			author: { $ref: 'weibo.Author', nullable: true },
		},
	}),
	'weibo.Stat': () => ({
		type: 'object',
		properties: {
			reposts: { type: 'integer', nullable: true },
			comments: { type: 'integer', nullable: true },
			likes: { type: 'integer', nullable: true },
		},
	}),
	'weibo.Stat2': () => ({
		type: 'object',
		properties: {
			posts: { type: 'integer', nullable: true },
			followers: {
				type: 'integer',
				nullable: true,
				description:
					"Followers, read from the site's label: Weibo rounds large counts (`1.17亿` reads 117000000).",
			},
			followersLabel: { type: 'string', nullable: true },
			following: { type: 'integer', nullable: true },
		},
	}),
	'weibo.Trend': () => ({
		type: 'object',
		properties: {
			rank: {
				type: 'integer',
				nullable: true,
				description:
					'Position on the list, from 1; null for a pinned or promoted row, which Weibo does not rank.',
			},
			title: { type: 'string' },
			query: {
				type: 'string',
				description:
					'The search the row opens. Pass it as `query` to the post search.',
			},
			heat: { type: 'integer', nullable: true },
			labelIconUrl: {
				type: 'string',
				nullable: true,
				description:
					'The badge Weibo shows beside the topic (such as new or hot), as an image.',
			},
			isPinned: { type: 'boolean' },
			isPromoted: { type: 'boolean' },
			url: { type: 'string' },
		},
	}),
	'weibo.Video': () => ({
		type: 'object',
		properties: {
			url: {
				type: 'string',
				nullable: true,
				description:
					'The best MP4 file offered. A signed link that expires: download it, do not store it.',
			},
			coverUrl: { type: 'string', nullable: true },
			title: { type: 'string', nullable: true },
			durationSeconds: { type: 'number', nullable: true },
			playCount: { type: 'integer', nullable: true },
			playCountLabel: { type: 'string', nullable: true },
		},
	}),
};
