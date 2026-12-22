// Generated from https://www.socialfetch.dev/openapi.json. Edit the generator, not this file.
// Built on first use, one entry at a time. `unknown`: TypeScript widens literals this
// large and then rejects them, so manifest.ts gives them their type and a test checks each.
export const fandomOperations: Record<string, () => unknown> = {
	'fandom.getDiscussionThread': () => ({
		vendorId: 'fandom.discussion_thread.get',
		method: 'GET',
		path: '/v1/fandom/wikis/{wiki}/discussions/{threadId}',
		fields: [
			['wiki', 'path', 'wiki'],
			['threadId', 'path', 'threadId'],
			['lang', 'query', 'lang'],
			['sort', 'query', 'sort'],
			['limit', 'query', 'limit'],
			['cursor', 'query', 'cursor'],
		],
		input: {
			type: 'object',
			properties: {
				wiki: {
					type: 'string',
					minLength: 1,
					maxLength: 63,
					pattern: '^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$',
					description:
						'Fandom wiki subdomain, e.g. `fortnite` for fortnite.fandom.com or `blox-fruits` for blox-fruits.fandom.com. A full wiki host or URL is also accepted.',
				},
				threadId: {
					anyOf: [
						{ type: 'string', pattern: '^\\d{1,19}$' },
						{ type: 'integer' },
					],
					description:
						'Discussions thread id, e.g. `4400000000000172871` (from a thread URL `/f/p/<id>`).',
				},
				lang: {
					type: 'string',
					pattern: '^[a-z]{2,3}(?:-[a-z]{2,4})?$',
					description:
						'Language edition of the wiki, e.g. `de` for fortnite.fandom.com/de. Omit for the main (usually English) edition.',
				},
				sort: {
					type: 'string',
					enum: ['newest', 'oldest'],
					description:
						'Reply order. `newest` (default) pages through every reply with `cursor`. `oldest` returns the first `limit` replies only, without further pages.',
				},
				limit: {
					type: 'integer',
					minimum: 1,
					maximum: 100,
					description: 'Replies per page, 1–100. Default: 100.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 512,
					description:
						'Pass `page.nextCursor` from the previous response to get the next page.',
				},
			},
			required: ['threadId', 'wiki'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				wiki: {
					type: 'object',
					properties: {
						id: { type: 'string' },
						lang: { type: 'string', nullable: true },
						url: { type: 'string' },
					},
				},
				thread: { $ref: 'fandom.Thread', nullable: true },
				replies: {
					type: 'array',
					items: {
						type: 'object',
						description:
							'A post in Fandom Discussions, article comments or message walls.',
						properties: {
							id: { type: 'string' },
							threadId: { type: 'string', nullable: true },
							isReply: { type: 'boolean' },
							createdAt: { type: 'string', nullable: true },
							editedAt: { type: 'string', nullable: true },
							author: { $ref: 'fandom.Author' },
							text: {
								type: 'string',
								description:
									'Plain text of the post. Images become `[image]`; link previews become `[link: url]`.',
							},
							images: {
								type: 'array',
								items: {
									type: 'object',
									properties: {
										url: { type: 'string' },
										width: { type: 'integer', nullable: true },
										height: { type: 'integer', nullable: true },
									},
								},
							},
							links: { type: 'array', items: { type: 'string' } },
							mentions: {
								type: 'array',
								items: {
									type: 'object',
									properties: {
										id: { type: 'string', nullable: true },
										name: { type: 'string' },
									},
								},
							},
							hasPoll: { type: 'boolean' },
							poll: { $ref: 'fandom.Poll', nullable: true },
							upvotes: { type: 'integer' },
							position: {
								type: 'integer',
								nullable: true,
								description:
									'Position within the thread (1 is the opening post) when known.',
							},
							isDeleted: { type: 'boolean' },
						},
					},
				},
				page: { $ref: 'fandom.Page' },
			},
		},
	}),
	'fandom.getPage': () => ({
		vendorId: 'fandom.page.get',
		method: 'GET',
		path: '/v1/fandom/wikis/{wiki}/page',
		fields: [
			['wiki', 'path', 'wiki'],
			['title', 'query', 'title'],
			['lang', 'query', 'lang'],
			['includeHtml', 'query', 'includeHtml'],
			['includeWikitext', 'query', 'includeWikitext'],
		],
		input: {
			type: 'object',
			properties: {
				wiki: {
					type: 'string',
					minLength: 1,
					maxLength: 63,
					pattern: '^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$',
					description:
						'Fandom wiki subdomain, e.g. `fortnite` for fortnite.fandom.com or `blox-fruits` for blox-fruits.fandom.com. A full wiki host or URL is also accepted.',
				},
				title: {
					type: 'string',
					minLength: 1,
					maxLength: 255,
					description:
						'Page title as it appears in the wiki URL, e.g. `Peely` or `Chapter_7:_Season_4`. Spaces and underscores are equivalent. A full page URL is also accepted, and a `#section` is ignored.',
				},
				lang: {
					type: 'string',
					pattern: '^[a-z]{2,3}(?:-[a-z]{2,4})?$',
					description:
						'Language edition of the wiki, e.g. `de` for fortnite.fandom.com/de. Omit for the main (usually English) edition.',
				},
				includeHtml: {
					type: 'boolean',
					description: 'Also return the rendered article HTML. Default: false.',
				},
				includeWikitext: {
					type: 'boolean',
					description: "Return the page's wikitext source. Default: true.",
				},
			},
			required: ['title', 'wiki'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				wiki: {
					type: 'object',
					properties: {
						id: { type: 'string' },
						lang: { type: 'string', nullable: true },
						url: { type: 'string' },
					},
				},
				page: {
					type: 'object',
					nullable: true,
					properties: {
						pageId: { type: 'integer' },
						title: { type: 'string' },
						displayTitle: { type: 'string', nullable: true },
						namespace: {
							type: 'integer',
							description:
								'MediaWiki namespace number: 0 = articles, 2 = user pages, 6 = files, 10 = templates, 14 = categories.',
						},
						url: { type: 'string' },
						file: {
							type: 'object',
							nullable: true,
							description:
								'For `File:` pages (namespace 6), the file itself; null for other pages.',
							properties: {
								url: { type: 'string' },
								mime: { type: 'string', nullable: true },
								size: { type: 'integer', nullable: true },
								width: { type: 'integer', nullable: true },
								height: { type: 'integer', nullable: true },
								uploadedAt: { type: 'string', nullable: true },
								uploader: { type: 'string', nullable: true },
							},
						},
						redirectedFrom: { type: 'string', nullable: true },
						revisionId: { type: 'integer', nullable: true },
						lastEditedAt: { type: 'string', nullable: true },
						lastEditor: { type: 'string', nullable: true },
						lastEditComment: { type: 'string', nullable: true },
						length: { type: 'integer', nullable: true },
						plainText: {
							type: 'string',
							description:
								'Readable article text without navigation, infoboxes or edit links.',
						},
						wikitext: { type: 'string', nullable: true },
						html: { type: 'string', nullable: true },
						infoboxes: {
							type: 'array',
							items: {
								type: 'object',
								properties: {
									title: { type: 'string', nullable: true },
									images: {
										type: 'array',
										items: {
											type: 'object',
											properties: {
												url: { type: 'string' },
												caption: { type: 'string', nullable: true },
											},
										},
									},
									fields: {
										type: 'array',
										items: {
											type: 'object',
											properties: {
												group: { type: 'string', nullable: true },
												key: { type: 'string', nullable: true },
												label: { type: 'string', nullable: true },
												value: { type: 'string' },
											},
										},
									},
								},
							},
						},
						sections: {
							type: 'array',
							items: {
								type: 'object',
								properties: {
									index: { type: 'integer' },
									level: { type: 'integer' },
									title: { type: 'string' },
									anchor: { type: 'string' },
								},
							},
						},
						categories: { type: 'array', items: { type: 'string' } },
						hiddenCategories: { type: 'array', items: { type: 'string' } },
						links: { type: 'array', items: { type: 'string' } },
						templates: { type: 'array', items: { type: 'string' } },
						images: { type: 'array', items: { type: 'string' } },
						externalLinks: { type: 'array', items: { type: 'string' } },
						languageLinks: {
							type: 'array',
							items: {
								type: 'object',
								properties: {
									lang: { type: 'string' },
									title: { type: 'string' },
									url: { type: 'string', nullable: true },
								},
							},
						},
					},
				},
			},
		},
	}),
	'fandom.getWiki': () => ({
		vendorId: 'fandom.wiki.get',
		method: 'GET',
		path: '/v1/fandom/wikis/{wiki}',
		fields: [
			['wiki', 'path', 'wiki'],
			['lang', 'query', 'lang'],
		],
		input: {
			type: 'object',
			properties: {
				wiki: {
					type: 'string',
					minLength: 1,
					maxLength: 63,
					pattern: '^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$',
					description:
						'Fandom wiki subdomain, e.g. `fortnite` for fortnite.fandom.com or `blox-fruits` for blox-fruits.fandom.com. A full wiki host or URL is also accepted.',
				},
				lang: {
					type: 'string',
					pattern: '^[a-z]{2,3}(?:-[a-z]{2,4})?$',
					description:
						'Language edition of the wiki, e.g. `de` for fortnite.fandom.com/de. Omit for the main (usually English) edition.',
				},
			},
			required: ['wiki'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				wiki: {
					type: 'object',
					properties: {
						id: { type: 'string' },
						lang: { type: 'string', nullable: true },
						url: { type: 'string' },
					},
				},
				info: {
					type: 'object',
					nullable: true,
					properties: {
						name: { type: 'string' },
						url: { type: 'string' },
						mainPageTitle: { type: 'string', nullable: true },
						logoUrl: { type: 'string', nullable: true },
						language: { type: 'string', nullable: true },
						mediawikiVersion: { type: 'string', nullable: true },
						license: {
							type: 'object',
							nullable: true,
							properties: {
								name: { type: 'string' },
								url: { type: 'string', nullable: true },
							},
						},
						stats: {
							type: 'object',
							properties: {
								pages: { type: 'integer', nullable: true },
								articles: { type: 'integer', nullable: true },
								edits: { type: 'integer', nullable: true },
								images: { type: 'integer', nullable: true },
								users: { type: 'integer', nullable: true },
								activeUsers: { type: 'integer', nullable: true },
								admins: { type: 'integer', nullable: true },
								discussionThreads: { type: 'integer', nullable: true },
								discussionPosts: { type: 'integer', nullable: true },
							},
						},
						features: {
							type: 'object',
							properties: {
								articleComments: { type: 'boolean' },
								discussions: {
									type: 'boolean',
									nullable: true,
									description:
										'Whether Discussions is enabled, or null if it could not be checked.',
								},
								portableInfobox: { type: 'boolean' },
							},
						},
					},
				},
			},
		},
	}),
	'fandom.listActivity': () => ({
		vendorId: 'fandom.activity.list',
		method: 'GET',
		path: '/v1/fandom/wikis/{wiki}/activity',
		fields: [
			['wiki', 'path', 'wiki'],
			['lang', 'query', 'lang'],
			['type', 'query', 'type'],
			['since', 'query', 'since'],
			['limit', 'query', 'limit'],
			['cursor', 'query', 'cursor'],
		],
		input: {
			type: 'object',
			properties: {
				wiki: {
					type: 'string',
					minLength: 1,
					maxLength: 63,
					pattern: '^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$',
					description:
						'Fandom wiki subdomain, e.g. `fortnite` for fortnite.fandom.com or `blox-fruits` for blox-fruits.fandom.com. A full wiki host or URL is also accepted.',
				},
				lang: {
					type: 'string',
					pattern: '^[a-z]{2,3}(?:-[a-z]{2,4})?$',
					description:
						'Language edition of the wiki, e.g. `de` for fortnite.fandom.com/de. Omit for the main (usually English) edition.',
				},
				type: {
					type: 'string',
					enum: ['all', 'forum', 'article_comment', 'wall'],
					description: 'Which posts to return. Default: `all`.',
				},
				since: {
					type: 'string',
					description:
						'Only return items created at or after this ISO-8601 time, e.g. `2026-10-20T00:00:00Z`. Paging stops once older items are reached.',
				},
				limit: {
					type: 'integer',
					minimum: 1,
					maximum: 100,
					description: 'Posts per page, 1–100. Default: 100.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 512,
					description:
						'Pass `page.nextCursor` from the previous response to get the next page.',
				},
			},
			required: ['wiki'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found'],
					description:
						'`not_found` when the wiki does not exist; the list is then empty.',
				},
				wiki: {
					type: 'object',
					properties: {
						id: { type: 'string' },
						lang: { type: 'string', nullable: true },
						url: { type: 'string' },
					},
				},
				type: {
					type: 'string',
					enum: ['all', 'forum', 'article_comment', 'wall'],
					description:
						'`forum`: Discussions posts. `article_comment`: comments under wiki articles. `wall`: message-wall posts. `all`: everything.',
				},
				posts: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							id: { type: 'string' },
							threadId: { type: 'string', nullable: true },
							isReply: { type: 'boolean' },
							createdAt: { type: 'string', nullable: true },
							editedAt: { type: 'string', nullable: true },
							author: { $ref: 'fandom.Author' },
							text: {
								type: 'string',
								description:
									'Plain text of the post. Images become `[image]`; link previews become `[link: url]`.',
							},
							images: {
								type: 'array',
								items: {
									type: 'object',
									properties: {
										url: { type: 'string' },
										width: { type: 'integer', nullable: true },
										height: { type: 'integer', nullable: true },
									},
								},
							},
							links: { type: 'array', items: { type: 'string' } },
							mentions: {
								type: 'array',
								items: {
									type: 'object',
									properties: {
										id: { type: 'string', nullable: true },
										name: { type: 'string' },
									},
								},
							},
							hasPoll: { type: 'boolean' },
							poll: { $ref: 'fandom.Poll', nullable: true },
							upvotes: { type: 'integer' },
							position: {
								type: 'integer',
								nullable: true,
								description:
									'Position within the thread (1 is the opening post) when known.',
							},
							isDeleted: { type: 'boolean' },
							type: {
								type: 'string',
								enum: ['forum', 'article_comment', 'wall'],
							},
							url: { type: 'string', nullable: true },
							threadTitle: { type: 'string', nullable: true },
							forum: {
								type: 'object',
								nullable: true,
								properties: {
									id: { type: 'string' },
									name: { type: 'string', nullable: true },
								},
							},
							article: {
								type: 'object',
								nullable: true,
								properties: {
									title: { type: 'string' },
									url: { type: 'string' },
								},
							},
							wallOwner: { type: 'string', nullable: true },
						},
					},
				},
				page: { $ref: 'fandom.Page' },
			},
		},
	}),
	'fandom.listArticleComments': () => ({
		vendorId: 'fandom.article_comments.list',
		method: 'GET',
		path: '/v1/fandom/wikis/{wiki}/article-comments',
		fields: [
			['wiki', 'path', 'wiki'],
			['title', 'query', 'title'],
			['lang', 'query', 'lang'],
			['page', 'query', 'page'],
			['labels', 'query', 'labels'],
		],
		input: {
			type: 'object',
			properties: {
				wiki: {
					type: 'string',
					minLength: 1,
					maxLength: 63,
					pattern: '^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$',
					description:
						'Fandom wiki subdomain, e.g. `fortnite` for fortnite.fandom.com or `blox-fruits` for blox-fruits.fandom.com. A full wiki host or URL is also accepted.',
				},
				title: {
					type: 'string',
					minLength: 1,
					maxLength: 255,
					description:
						'Page title as it appears in the wiki URL, e.g. `Peely` or `Chapter_7:_Season_4`. Spaces and underscores are equivalent. A full page URL is also accepted, and a `#section` is ignored.',
				},
				lang: {
					type: 'string',
					pattern: '^[a-z]{2,3}(?:-[a-z]{2,4})?$',
					description:
						'Language edition of the wiki, e.g. `de` for fortnite.fandom.com/de. Omit for the main (usually English) edition.',
				},
				page: {
					type: 'integer',
					minimum: 1,
					maximum: 500,
					description: 'Page number (1-based). Default: 1.',
				},
				labels: {
					type: 'boolean',
					description:
						'Free AI labels on each row of the list, on by default. Each row gets `labels`: `question`, `complaint`, `purchaseIntent` and `sponsored` (true or false) and `sentiment` (`positive`, `neutral` or `negative`). Labels are model estimates and are never charged. Labels already made come back at once; the answer waits up to 0.7 seconds for new ones, and a row not labelled by then has `labels: null` and is labelled for your next call. Pass `true` to wait up to 2.5 seconds, or `false` to leave them out.',
				},
			},
			required: ['title', 'wiki'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found'],
					description:
						'`not_found` when the wiki does not exist; the list is then empty.',
				},
				wiki: {
					type: 'object',
					properties: {
						id: { type: 'string' },
						lang: { type: 'string', nullable: true },
						url: { type: 'string' },
					},
				},
				commentsEnabled: { type: 'boolean' },
				article: {
					type: 'object',
					properties: { title: { type: 'string' }, url: { type: 'string' } },
				},
				totalComments: { type: 'integer' },
				comments: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							id: { type: 'string' },
							threadId: { type: 'string', nullable: true },
							isReply: { type: 'boolean' },
							createdAt: { type: 'string', nullable: true },
							editedAt: { type: 'string', nullable: true },
							author: { $ref: 'fandom.Author' },
							text: {
								type: 'string',
								description:
									'Plain text of the post. Images become `[image]`; link previews become `[link: url]`.',
							},
							images: {
								type: 'array',
								items: {
									type: 'object',
									properties: {
										url: { type: 'string' },
										width: { type: 'integer', nullable: true },
										height: { type: 'integer', nullable: true },
									},
								},
							},
							links: { type: 'array', items: { type: 'string' } },
							mentions: {
								type: 'array',
								items: {
									type: 'object',
									properties: {
										id: { type: 'string', nullable: true },
										name: { type: 'string' },
									},
								},
							},
							hasPoll: { type: 'boolean' },
							poll: { $ref: 'fandom.Poll', nullable: true },
							upvotes: { type: 'integer' },
							position: {
								type: 'integer',
								nullable: true,
								description:
									'Position within the thread (1 is the opening post) when known.',
							},
							isDeleted: { type: 'boolean' },
							url: { type: 'string' },
							replies: {
								type: 'array',
								items: {
									type: 'object',
									properties: {
										id: { type: 'string' },
										threadId: { type: 'string', nullable: true },
										isReply: { type: 'boolean' },
										createdAt: { type: 'string', nullable: true },
										editedAt: { type: 'string', nullable: true },
										author: { $ref: 'fandom.Author' },
										text: {
											type: 'string',
											description:
												'Plain text of the post. Images become `[image]`; link previews become `[link: url]`.',
										},
										images: {
											type: 'array',
											items: {
												type: 'object',
												properties: {
													url: { type: 'string' },
													width: { type: 'integer', nullable: true },
													height: { type: 'integer', nullable: true },
												},
											},
										},
										links: { type: 'array', items: { type: 'string' } },
										mentions: {
											type: 'array',
											items: {
												type: 'object',
												properties: {
													id: { type: 'string', nullable: true },
													name: { type: 'string' },
												},
											},
										},
										hasPoll: { type: 'boolean' },
										poll: { $ref: 'fandom.Poll', nullable: true },
										upvotes: { type: 'integer' },
										position: {
											type: 'integer',
											nullable: true,
											description:
												'Position within the thread (1 is the opening post) when known.',
										},
										isDeleted: { type: 'boolean' },
										url: { type: 'string' },
									},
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
				page: { $ref: 'fandom.Page2' },
			},
		},
	}),
	'fandom.listCategoryMembers': () => ({
		vendorId: 'fandom.category.members.list',
		method: 'GET',
		path: '/v1/fandom/wikis/{wiki}/category-members',
		fields: [
			['wiki', 'path', 'wiki'],
			['category', 'query', 'category'],
			['lang', 'query', 'lang'],
			['type', 'query', 'type'],
			['limit', 'query', 'limit'],
			['cursor', 'query', 'cursor'],
		],
		input: {
			type: 'object',
			properties: {
				wiki: {
					type: 'string',
					minLength: 1,
					maxLength: 63,
					pattern: '^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$',
					description:
						'Fandom wiki subdomain, e.g. `fortnite` for fortnite.fandom.com or `blox-fruits` for blox-fruits.fandom.com. A full wiki host or URL is also accepted.',
				},
				category: {
					type: 'string',
					minLength: 1,
					maxLength: 255,
					description:
						'Category name, with or without the `Category:` prefix, e.g. `Outfits`.',
				},
				lang: {
					type: 'string',
					pattern: '^[a-z]{2,3}(?:-[a-z]{2,4})?$',
					description:
						'Language edition of the wiki, e.g. `de` for fortnite.fandom.com/de. Omit for the main (usually English) edition.',
				},
				type: {
					type: 'string',
					enum: ['all', 'page', 'subcat', 'file'],
					description: 'Which members to return. Default: `all`.',
				},
				limit: {
					type: 'integer',
					minimum: 1,
					maximum: 500,
					description: 'Items per page, 1–500. Default: 100.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 512,
					description:
						'Pass `page.nextCursor` from the previous response to get the next page.',
				},
			},
			required: ['category', 'wiki'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found'],
					description:
						'`not_found` when the wiki does not exist; the list is then empty.',
				},
				wiki: {
					type: 'object',
					properties: {
						id: { type: 'string' },
						lang: { type: 'string', nullable: true },
						url: { type: 'string' },
					},
				},
				category: { type: 'string' },
				members: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							pageId: { type: 'integer' },
							title: { type: 'string' },
							namespace: { type: 'integer' },
							url: { type: 'string' },
							type: { type: 'string', enum: ['page', 'subcat', 'file'] },
						},
					},
				},
				page: { $ref: 'fandom.Page' },
			},
		},
	}),
	'fandom.listDiscussions': () => ({
		vendorId: 'fandom.discussions.list',
		method: 'GET',
		path: '/v1/fandom/wikis/{wiki}/discussions',
		fields: [
			['wiki', 'path', 'wiki'],
			['lang', 'query', 'lang'],
			['sort', 'query', 'sort'],
			['forumId', 'query', 'forumId'],
			['since', 'query', 'since'],
			['limit', 'query', 'limit'],
			['cursor', 'query', 'cursor'],
		],
		input: {
			type: 'object',
			properties: {
				wiki: {
					type: 'string',
					minLength: 1,
					maxLength: 63,
					pattern: '^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$',
					description:
						'Fandom wiki subdomain, e.g. `fortnite` for fortnite.fandom.com or `blox-fruits` for blox-fruits.fandom.com. A full wiki host or URL is also accepted.',
				},
				lang: {
					type: 'string',
					pattern: '^[a-z]{2,3}(?:-[a-z]{2,4})?$',
					description:
						'Language edition of the wiki, e.g. `de` for fortnite.fandom.com/de. Omit for the main (usually English) edition.',
				},
				sort: {
					type: 'string',
					enum: ['newest', 'trending'],
					description:
						'`newest` (by creation time) or `trending`. Default: `newest`.',
				},
				forumId: {
					anyOf: [
						{ type: 'string', pattern: '^\\d{1,24}$' },
						{ type: 'integer' },
					],
					description:
						'Only threads in this forum category (ids are in `forums`).',
				},
				since: {
					type: 'string',
					description:
						'Only return items created at or after this ISO-8601 time, e.g. `2026-10-20T00:00:00Z`. Paging stops once older items are reached.',
				},
				limit: {
					type: 'integer',
					minimum: 1,
					maximum: 100,
					description: 'Threads per page, 1–100. Default: 25.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 512,
					description:
						'Pass `page.nextCursor` from the previous response to get the next page.',
				},
			},
			required: ['wiki'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found'],
					description:
						'`not_found` when the wiki does not exist; the list is then empty.',
				},
				wiki: {
					type: 'object',
					properties: {
						id: { type: 'string' },
						lang: { type: 'string', nullable: true },
						url: { type: 'string' },
					},
				},
				discussionsEnabled: { type: 'boolean' },
				totalThreads: { type: 'integer', nullable: true },
				forums: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							id: { type: 'string' },
							name: { type: 'string', nullable: true },
							threadCount: { type: 'integer', nullable: true },
						},
					},
				},
				threads: { type: 'array', items: { $ref: 'fandom.Thread' } },
				page: { $ref: 'fandom.Page' },
			},
		},
	}),
	'fandom.listPages': () => ({
		vendorId: 'fandom.pages.list',
		method: 'GET',
		path: '/v1/fandom/wikis/{wiki}/pages',
		fields: [
			['wiki', 'path', 'wiki'],
			['lang', 'query', 'lang'],
			['namespace', 'query', 'namespace'],
			['prefix', 'query', 'prefix'],
			['includeRedirects', 'query', 'includeRedirects'],
			['limit', 'query', 'limit'],
			['cursor', 'query', 'cursor'],
		],
		input: {
			type: 'object',
			properties: {
				wiki: {
					type: 'string',
					minLength: 1,
					maxLength: 63,
					pattern: '^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$',
					description:
						'Fandom wiki subdomain, e.g. `fortnite` for fortnite.fandom.com or `blox-fruits` for blox-fruits.fandom.com. A full wiki host or URL is also accepted.',
				},
				lang: {
					type: 'string',
					pattern: '^[a-z]{2,3}(?:-[a-z]{2,4})?$',
					description:
						'Language edition of the wiki, e.g. `de` for fortnite.fandom.com/de. Omit for the main (usually English) edition.',
				},
				namespace: {
					type: 'integer',
					nullable: true,
					minimum: 0,
					maximum: 100000,
					description:
						'MediaWiki namespace number. 0 = articles (default), 14 = categories, 6 = files, 2 = user pages.',
				},
				prefix: {
					type: 'string',
					minLength: 1,
					maxLength: 255,
					description: 'Only titles starting with this text.',
				},
				includeRedirects: {
					type: 'boolean',
					description:
						'Include redirect pages. Default: false. Fandom drops redirects after counting `limit`, so a page can hold fewer items while `hasMore` is still true.',
				},
				limit: {
					type: 'integer',
					minimum: 1,
					maximum: 500,
					description: 'Items per page, 1–500. Default: 100.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 512,
					description:
						'Pass `page.nextCursor` from the previous response to get the next page.',
				},
			},
			required: ['wiki'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found'],
					description:
						'`not_found` when the wiki does not exist; the list is then empty.',
				},
				wiki: {
					type: 'object',
					properties: {
						id: { type: 'string' },
						lang: { type: 'string', nullable: true },
						url: { type: 'string' },
					},
				},
				pages: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							pageId: { type: 'integer' },
							title: { type: 'string' },
							namespace: { type: 'integer' },
							url: { type: 'string' },
						},
					},
				},
				page: { $ref: 'fandom.Page' },
			},
		},
	}),
	'fandom.listRecentChanges': () => ({
		vendorId: 'fandom.recent_changes.list',
		method: 'GET',
		path: '/v1/fandom/wikis/{wiki}/recent-changes',
		fields: [
			['wiki', 'path', 'wiki'],
			['lang', 'query', 'lang'],
			['since', 'query', 'since'],
			['namespace', 'query', 'namespace'],
			['type', 'query', 'type'],
			['includeBots', 'query', 'includeBots'],
			['limit', 'query', 'limit'],
			['cursor', 'query', 'cursor'],
		],
		input: {
			type: 'object',
			properties: {
				wiki: {
					type: 'string',
					minLength: 1,
					maxLength: 63,
					pattern: '^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$',
					description:
						'Fandom wiki subdomain, e.g. `fortnite` for fortnite.fandom.com or `blox-fruits` for blox-fruits.fandom.com. A full wiki host or URL is also accepted.',
				},
				lang: {
					type: 'string',
					pattern: '^[a-z]{2,3}(?:-[a-z]{2,4})?$',
					description:
						'Language edition of the wiki, e.g. `de` for fortnite.fandom.com/de. Omit for the main (usually English) edition.',
				},
				since: {
					type: 'string',
					description:
						'Only changes at or after this ISO-8601 time. Fandom keeps about 90 days.',
				},
				namespace: {
					type: 'integer',
					nullable: true,
					minimum: 0,
					maximum: 100000,
					description:
						'Only this namespace (0 = articles). Default: all namespaces.',
				},
				type: {
					type: 'string',
					enum: ['all', 'edit', 'new', 'log'],
					description:
						'`edit`, `new` (page creations), `log` (moves, uploads, blocks…) or `all`. Default: `all`.',
				},
				includeBots: {
					type: 'boolean',
					description: 'Include bot edits. Default: true.',
				},
				limit: {
					type: 'integer',
					minimum: 1,
					maximum: 500,
					description: 'Changes per page, 1–500. Default: 100.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 512,
					description:
						'Pass `page.nextCursor` from the previous response to get the next page.',
				},
			},
			required: ['wiki'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found'],
					description:
						'`not_found` when the wiki does not exist; the list is then empty.',
				},
				wiki: {
					type: 'object',
					properties: {
						id: { type: 'string' },
						lang: { type: 'string', nullable: true },
						url: { type: 'string' },
					},
				},
				changes: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							type: { type: 'string', enum: ['edit', 'new', 'log', 'other'] },
							title: { type: 'string' },
							pageId: { type: 'integer', nullable: true },
							namespace: { type: 'integer' },
							url: { type: 'string' },
							revisionId: { type: 'integer', nullable: true },
							previousRevisionId: { type: 'integer', nullable: true },
							user: { type: 'string', nullable: true },
							timestamp: { type: 'string' },
							comment: { type: 'string', nullable: true },
							oldSize: { type: 'integer', nullable: true },
							newSize: { type: 'integer', nullable: true },
							sizeDelta: { type: 'integer', nullable: true },
							minor: { type: 'boolean' },
							bot: { type: 'boolean' },
							logType: { type: 'string', nullable: true },
							logAction: { type: 'string', nullable: true },
						},
					},
				},
				page: { $ref: 'fandom.Page' },
			},
		},
	}),
	'fandom.search': () => ({
		vendorId: 'fandom.search.list',
		method: 'GET',
		path: '/v1/fandom/wikis/{wiki}/search',
		fields: [
			['wiki', 'path', 'wiki'],
			['query', 'query', 'query'],
			['lang', 'query', 'lang'],
			['namespace', 'query', 'namespace'],
			['limit', 'query', 'limit'],
			['page', 'query', 'page'],
		],
		input: {
			type: 'object',
			properties: {
				wiki: {
					type: 'string',
					minLength: 1,
					maxLength: 63,
					pattern: '^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$',
					description:
						'Fandom wiki subdomain, e.g. `fortnite` for fortnite.fandom.com or `blox-fruits` for blox-fruits.fandom.com. A full wiki host or URL is also accepted.',
				},
				query: {
					type: 'string',
					minLength: 1,
					maxLength: 300,
					description: 'Search text.',
				},
				lang: {
					type: 'string',
					pattern: '^[a-z]{2,3}(?:-[a-z]{2,4})?$',
					description:
						'Language edition of the wiki, e.g. `de` for fortnite.fandom.com/de. Omit for the main (usually English) edition.',
				},
				namespace: {
					type: 'integer',
					nullable: true,
					minimum: 0,
					maximum: 100000,
					description:
						'MediaWiki namespace number. 0 = articles (default), 14 = categories, 6 = files, 2 = user pages.',
				},
				limit: {
					type: 'integer',
					minimum: 1,
					maximum: 100,
					description: 'Results per page, 1–100. Default: 25.',
				},
				page: {
					type: 'integer',
					minimum: 1,
					maximum: 500,
					description: 'Page number (1-based). Default: 1.',
				},
			},
			required: ['query', 'wiki'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found'],
					description:
						'`not_found` when the wiki does not exist; the list is then empty.',
				},
				wiki: {
					type: 'object',
					properties: {
						id: { type: 'string' },
						lang: { type: 'string', nullable: true },
						url: { type: 'string' },
					},
				},
				query: { type: 'string' },
				results: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							pageId: { type: 'integer' },
							title: { type: 'string' },
							namespace: { type: 'integer' },
							url: { type: 'string' },
							size: { type: 'integer', nullable: true },
							wordCount: { type: 'integer', nullable: true },
							lastEditedAt: { type: 'string', nullable: true },
						},
					},
				},
				page: { $ref: 'fandom.Page2' },
			},
		},
	}),
};
export const fandomDefinitions: Record<string, () => unknown> = {
	'fandom.Author': () => ({
		type: 'object',
		properties: {
			id: { type: 'string', nullable: true },
			name: { type: 'string', nullable: true },
			avatarUrl: { type: 'string', nullable: true },
			profileUrl: { type: 'string', nullable: true },
		},
	}),
	'fandom.Page': () => ({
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
	'fandom.Page2': () => ({
		type: 'object',
		properties: {
			page: { type: 'integer' },
			hasMore: { type: 'boolean' },
			nextPage: {
				type: 'integer',
				nullable: true,
				description:
					'Next page number when more pages exist; null on the last page.',
			},
		},
	}),
	'fandom.Poll': () => ({
		type: 'object',
		properties: {
			question: { type: 'string', nullable: true },
			totalVotes: { type: 'integer', nullable: true },
			answers: {
				type: 'array',
				items: {
					type: 'object',
					properties: {
						text: { type: 'string' },
						votes: { type: 'integer', nullable: true },
						imageUrl: { type: 'string', nullable: true },
					},
				},
			},
		},
	}),
	'fandom.Thread': () => ({
		type: 'object',
		properties: {
			id: { type: 'string' },
			url: { type: 'string' },
			title: { type: 'string', nullable: true },
			forum: {
				type: 'object',
				nullable: true,
				properties: {
					id: { type: 'string' },
					name: { type: 'string', nullable: true },
				},
			},
			author: { $ref: 'fandom.Author' },
			createdAt: { type: 'string', nullable: true },
			lastActivityAt: { type: 'string', nullable: true },
			text: { type: 'string' },
			images: {
				type: 'array',
				items: {
					type: 'object',
					properties: {
						url: { type: 'string' },
						width: { type: 'integer', nullable: true },
						height: { type: 'integer', nullable: true },
					},
				},
			},
			links: { type: 'array', items: { type: 'string' } },
			hasPoll: { type: 'boolean' },
			poll: { $ref: 'fandom.Poll', nullable: true },
			replyCount: { type: 'integer' },
			upvotes: { type: 'integer' },
			trendingScore: { type: 'number', nullable: true },
			isLocked: { type: 'boolean' },
			isDeleted: { type: 'boolean' },
			articles: {
				type: 'array',
				items: {
					type: 'object',
					properties: { title: { type: 'string' }, url: { type: 'string' } },
				},
			},
		},
	}),
};
