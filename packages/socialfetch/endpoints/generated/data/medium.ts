// Generated from https://www.socialfetch.dev/openapi.json. Edit the generator, not this file.
// Built on first use, one entry at a time. `unknown`: TypeScript widens literals this
// large and then rejects them, so manifest.ts gives them their type and a test checks each.
export const mediumOperations: Record<string, () => unknown> = {
	'medium.getSitemapIndex': () => ({
		vendorId: 'medium.sitemap.index.get',
		method: 'GET',
		path: '/v1/medium/sitemap',
		fields: [
			['kind', 'query', 'kind'],
			['limit', 'query', 'limit'],
			['cursor', 'query', 'cursor'],
		],
		input: {
			type: 'object',
			properties: {
				kind: {
					type: 'string',
					enum: [
						'posts',
						'users',
						'publications',
						'tags',
						'lists',
						'catalogs',
						'topics',
						'removed-posts',
						'removed-users',
						'staticpaths',
					],
					description:
						'Only files of this kind. `posts` has one file per day from 2000 through the most recent day with a file.',
				},
				limit: {
					type: 'integer',
					minimum: 1,
					maximum: 500,
					description: 'Rows per page, 1 to 500. Default: 100.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 2048,
					description:
						'Cursor from `page.nextCursor` of the previous response. It only works with the same filters.',
				},
			},
			required: ['kind'],
		},
		output: {
			type: 'object',
			properties: {
				kind: {
					type: 'string',
					enum: [
						'posts',
						'users',
						'publications',
						'tags',
						'lists',
						'catalogs',
						'topics',
						'removed-posts',
						'removed-users',
						'staticpaths',
					],
				},
				files: {
					type: 'array',
					description:
						"One page of this kind's files, in index order (not sorted by date).",
					items: { $ref: 'medium.File' },
				},
				count: { type: 'integer' },
				latest: {
					$ref: 'medium.File',
					nullable: true,
					description:
						'The newest real file of this kind, when the index has one. Future-dated junk rows stay in `files[]` but are never `latest`.',
				},
				page: {
					$ref: 'medium.Page',
					description:
						'Pagination over the files of this kind; `total` equals `count`.',
				},
			},
		},
	}),
	'medium.listAuthorPosts': () => ({
		vendorId: 'medium.author.posts.list',
		method: 'GET',
		path: '/v1/medium/authors/{username}/posts',
		fields: [['username', 'path', 'username']],
		input: {
			type: 'object',
			properties: {
				username: {
					type: 'string',
					minLength: 1,
					maxLength: 64,
					pattern: '^[a-zA-Z0-9][a-zA-Z0-9._-]*$',
					description:
						'Medium handle, with or without the leading `@`, e.g. `ev`.',
				},
			},
			required: ['username'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				author: {
					type: 'object',
					nullable: true,
					description:
						"The author's feed header; null when the author does not exist.",
					properties: {
						username: { type: 'string' },
						name: { type: 'string', nullable: true },
						title: { type: 'string', nullable: true },
						description: { type: 'string', nullable: true },
						id: { type: 'string', nullable: true },
						avatarUrl: { type: 'string', nullable: true },
						url: { type: 'string', nullable: true },
						host: { type: 'string', nullable: true },
						isCustomDomain: { type: 'boolean', nullable: true },
					},
				},
				posts: {
					type: 'array',
					description:
						'The newest 10 posts, across every publication the author writes for. Items carry full HTML when the article body is available.',
					items: { $ref: 'medium.Post' },
				},
				complete: {
					type: 'boolean',
					description:
						'False when an item could not be fully parsed; the response then holds the complete items.',
				},
				page: { $ref: 'medium.Page2' },
			},
		},
	}),
	'medium.listPublicationPosts': () => ({
		vendorId: 'medium.publication.posts.list',
		method: 'GET',
		path: '/v1/medium/publications/{slug}/posts',
		fields: [
			['slug', 'path', 'slug'],
			['domain', 'query', 'domain'],
			['tag', 'query', 'tag'],
		],
		input: {
			type: 'object',
			properties: {
				slug: {
					type: 'string',
					minLength: 1,
					maxLength: 253,
					pattern: '^[a-z0-9][a-z0-9.-]*$',
					description:
						'Medium publication slug (`netflix-techblog`) or its own domain (`uxdesign.cc`).',
				},
				domain: {
					type: 'string',
					minLength: 3,
					maxLength: 253,
					description:
						"The publication's own domain (`uxdesign.cc`), when it runs on one. Overrides the slug.",
				},
				tag: {
					type: 'string',
					minLength: 1,
					maxLength: 64,
					pattern: '^[^\\s/?#&=\\u0000-\\u001f\\u007f-\\u009f]+$',
					description:
						'Only posts of the publication carrying this tag (medium.com publications only; not supported on a custom domain).',
				},
			},
			required: ['slug'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				publication: {
					type: 'object',
					nullable: true,
					description:
						"The publication's feed header; null when the publication does not exist.",
					properties: {
						slug: { type: 'string' },
						name: { type: 'string', nullable: true },
						title: { type: 'string', nullable: true },
						description: { type: 'string', nullable: true },
						id: { type: 'string', nullable: true },
						url: { type: 'string', nullable: true },
						host: { type: 'string', nullable: true },
						isCustomDomain: { type: 'boolean', nullable: true },
					},
				},
				posts: { type: 'array', items: { $ref: 'medium.Post' } },
				complete: {
					type: 'boolean',
					description:
						'False when an item could not be fully parsed; the response then holds the complete items.',
				},
				page: { $ref: 'medium.Page2' },
			},
		},
	}),
	'medium.listSitemapEntities': () => ({
		vendorId: 'medium.sitemap.entities.list',
		method: 'GET',
		path: '/v1/medium/discover/{kind}',
		fields: [
			['kind', 'path', 'kind'],
			['date', 'query', 'date'],
			['limit', 'query', 'limit'],
			['cursor', 'query', 'cursor'],
		],
		input: {
			type: 'object',
			properties: {
				kind: {
					type: 'string',
					enum: [
						'users',
						'publications',
						'tags',
						'lists',
						'catalogs',
						'topics',
						'removed-posts',
						'removed-users',
					],
					description:
						'Kind of entity sitemap: `users`, `publications`, `tags`, `lists`, `catalogs`, `topics`, `removed-posts` or `removed-users`.',
				},
				date: {
					type: 'string',
					description:
						"The day named by the sub-sitemap's file name (the index lists the available days).",
				},
				limit: {
					type: 'integer',
					minimum: 1,
					maximum: 500,
					description: 'Rows per page, 1 to 500. Default: 100.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 2048,
					description:
						'Cursor from `page.nextCursor` of the previous response. It only works with the same filters.',
				},
			},
			required: ['date', 'kind'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found'],
					description:
						"`not_found` when the day's file does not exist. A temporary failure returns an error, never `not_found`.",
				},
				kind: {
					type: 'string',
					enum: [
						'users',
						'publications',
						'tags',
						'lists',
						'catalogs',
						'topics',
						'removed-posts',
						'removed-users',
					],
					description:
						'Kind of entity sitemap: `users`, `publications`, `tags`, `lists`, `catalogs`, `topics`, `removed-posts` or `removed-users`.',
				},
				date: { type: 'string' },
				entries: { type: 'array', items: { $ref: 'medium.Entrie' } },
				page: { $ref: 'medium.Page' },
			},
		},
	}),
	'medium.listSitemapPosts': () => ({
		vendorId: 'medium.sitemap.posts.list',
		method: 'GET',
		path: '/v1/medium/posts',
		fields: [
			['date', 'query', 'date'],
			['limit', 'query', 'limit'],
			['cursor', 'query', 'cursor'],
		],
		input: {
			type: 'object',
			properties: {
				date: {
					type: 'string',
					description:
						'UTC day from 1970 to 2100, `YYYY-MM-DD`, e.g. `2026-11-02`.',
				},
				limit: {
					type: 'integer',
					minimum: 1,
					maximum: 500,
					description: 'Rows per page, 1 to 500. Default: 100.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 2048,
					description:
						'Cursor from `page.nextCursor` of the previous response. It only works with the same filters.',
				},
			},
			required: ['date'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found'],
					description:
						"`not_found` when the day's file does not exist. A temporary failure returns an error, never `not_found`.",
				},
				date: { type: 'string' },
				entries: { type: 'array', items: { $ref: 'medium.Entrie' } },
				page: { $ref: 'medium.Page' },
			},
		},
	}),
	'medium.listTagPosts': () => ({
		vendorId: 'medium.tag.posts.list',
		method: 'GET',
		path: '/v1/medium/tags/{tag}/posts',
		fields: [['tag', 'path', 'tag']],
		input: {
			type: 'object',
			properties: {
				tag: {
					type: 'string',
					minLength: 1,
					maxLength: 64,
					pattern: '^[^\\s/?#&=\\u0000-\\u001f\\u007f-\\u009f]+$',
					description:
						'Tag slug, e.g. `javascript`. Non-Latin tags are supported. An unused tag is still found, with no posts.',
				},
			},
			required: ['tag'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				tag: {
					type: 'object',
					nullable: true,
					properties: {
						slug: { type: 'string' },
						title: { type: 'string', nullable: true },
						description: { type: 'string', nullable: true },
						url: { type: 'string', nullable: true },
						host: { type: 'string', nullable: true },
						isCustomDomain: { type: 'boolean', nullable: true },
					},
				},
				posts: {
					type: 'array',
					description:
						'The newest 10 posts. This list has no paging parameter, so this is its whole depth.',
					items: { $ref: 'medium.Post' },
				},
				complete: {
					type: 'boolean',
					description:
						'False when an item could not be fully parsed; the response then holds the complete items.',
				},
				page: { $ref: 'medium.Page2' },
			},
		},
	}),
};
export const mediumDefinitions: Record<string, () => unknown> = {
	'medium.Entrie': () => ({
		type: 'object',
		properties: {
			url: { type: 'string' },
			lastModified: { type: 'string', nullable: true },
			kind: {
				type: 'string',
				enum: [
					'posts',
					'users',
					'publications',
					'tags',
					'lists',
					'catalogs',
					'topics',
					'removed-posts',
					'removed-users',
					'staticpaths',
				],
			},
			username: { type: 'string', nullable: true },
			slug: { type: 'string', nullable: true },
			tag: { type: 'string', nullable: true },
			postId: { type: 'string', nullable: true },
			listId: { type: 'string', nullable: true },
			priority: { type: 'number', nullable: true },
			changefreq: { type: 'string', nullable: true },
			removed: {
				type: 'boolean',
				nullable: true,
				description:
					'True for the removed-posts and removed-users lists; null on lists of live entries.',
			},
		},
	}),
	'medium.File': () => ({
		type: 'object',
		properties: {
			url: { type: 'string' },
			path: { type: 'string' },
			kind: {
				type: 'string',
				enum: [
					'posts',
					'users',
					'publications',
					'tags',
					'lists',
					'catalogs',
					'topics',
					'removed-posts',
					'removed-users',
					'staticpaths',
				],
			},
			date: { type: 'string', nullable: true },
			lastModified: { type: 'string', nullable: true },
		},
	}),
	'medium.Page': () => ({
		type: 'object',
		properties: {
			limit: { type: 'integer' },
			returned: { type: 'integer' },
			total: { type: 'integer' },
			hasMore: { type: 'boolean' },
			nextCursor: { type: 'string', nullable: true },
		},
	}),
	'medium.Page2': () => ({
		type: 'object',
		properties: {
			depth: { type: 'integer' },
			hasMore: {
				nullable: true,
				description:
					'Always null: this list has no paging parameter, so whether anything older exists is not known.',
			},
		},
	}),
	'medium.Post': () => ({
		type: 'object',
		properties: {
			postId: { type: 'string' },
			title: { type: 'string', nullable: true },
			url: { type: 'string', nullable: true },
			authorName: { type: 'string', nullable: true },
			authorUsername: {
				type: 'string',
				nullable: true,
				description:
					"Author handle when the post's public link names one (`medium.com/@handle/...` or `{handle}.medium.com/...`); null when it does not, including on a `medium.com/{publication}/...` link or a publication's own domain.",
			},
			publicationSlug: {
				type: 'string',
				nullable: true,
				description:
					"Publication slug when the post's public link names one (`medium.com/{slug}/...`); null when it does not, including on an author's post or a publication's own domain.",
			},
			tags: { type: 'array', items: { type: 'string' } },
			publishedAt: { type: 'string', nullable: true },
			updatedAt: { type: 'string', nullable: true },
			host: { type: 'string', nullable: true },
			isCustomDomain: { type: 'boolean', nullable: true },
			contentAvailable: {
				type: 'boolean',
				description:
					'True when the article body is available. A member-only or preview-only item is false.',
			},
			contentHtml: { type: 'string', nullable: true },
			contentText: { type: 'string', nullable: true },
			snippet: { type: 'string', nullable: true },
			imageUrl: { type: 'string', nullable: true },
			wordCount: {
				type: 'integer',
				nullable: true,
				description:
					'Words in `contentText`, derived from the article text (Chinese, Japanese and Thai are segmented). Null when the body is not available.',
			},
			readingMinutes: { type: 'number', nullable: true },
		},
	}),
};
