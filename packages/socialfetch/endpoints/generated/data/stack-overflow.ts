// Generated from https://www.socialfetch.dev/openapi.json. Edit the generator, not this file.
// Built on first use, one entry at a time. `unknown`: TypeScript widens literals this
// large and then rejects them, so manifest.ts gives them their type and a test checks each.
export const stackOverflowOperations: Record<string, () => unknown> = {
	'stackOverflow.getPostCitation': () => ({
		vendorId: 'stack_overflow.post.citation.get',
		method: 'GET',
		path: '/v1/stack-overflow/posts/{postId}/citation',
		fields: [
			['postId', 'path', 'postId'],
			['site', 'query', 'site'],
		],
		input: {
			type: 'object',
			properties: {
				postId: {
					anyOf: [
						{ type: 'integer', minimum: 1, maximum: 2147483647 },
						{ type: 'string', minLength: 1 },
					],
					description:
						'Post id (a question or an answer) on the chosen site, e.g. `11227902`.',
				},
				site: {
					type: 'string',
					description:
						'Stack Exchange site, by its API name (`askubuntu`, `serverfault`, `math`, `ru.stackoverflow`). Default: `stackoverflow`. The sites endpoint lists them all.',
				},
			},
			required: ['postId'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				site: { type: 'string' },
				postId: { type: 'integer' },
				bibtex: { type: 'string', nullable: true },
				amsref: { type: 'string', nullable: true },
				exampleHtml: { type: 'string', nullable: true },
			},
		},
	}),
	'stackOverflow.getPostsComments': () => ({
		vendorId: 'stack_overflow.posts.comments.batch.get',
		method: 'GET',
		path: '/v1/stack-overflow/posts/comments',
		fields: [
			['ids', 'query', 'ids', 'comma'],
			['site', 'query', 'site'],
		],
		input: {
			type: 'object',
			properties: {
				ids: {
					anyOf: [
						{
							type: 'array',
							minItems: 1,
							maxItems: 100,
							items: {
								anyOf: [
									{ type: 'integer', maximum: 2147483647 },
									{ type: 'string', minLength: 1 },
								],
							},
						},
						{ type: 'string', minLength: 1 },
					],
					description:
						'Post (question or answer) ids, comma-separated, 1 to 100, e.g. `11227809,11227902`. Duplicates are dropped.',
				},
				site: {
					type: 'string',
					description:
						'Stack Exchange site, by its API name (`askubuntu`, `serverfault`, `math`, `ru.stackoverflow`). Default: `stackoverflow`. The sites endpoint lists them all.',
				},
			},
			required: ['ids'],
		},
		output: {
			type: 'object',
			properties: {
				site: { type: 'string' },
				posts: {
					type: 'array',
					description:
						'One entry per distinct requested id, in the order first asked. Duplicates are dropped.',
					items: {
						type: 'object',
						properties: {
							postId: { type: 'integer' },
							lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
							postType: {
								type: 'string',
								nullable: true,
								enum: ['question', 'answer', null],
								description:
									'Whether the post is a question or an answer; null when not found.',
							},
							commentCount: {
								type: 'integer',
								nullable: true,
								description:
									'Comments on the post as Stack Exchange counts them; null when not found.',
							},
							commentsComplete: {
								type: 'boolean',
								nullable: true,
								description:
									'False when the post has more comments than this list holds; null when not found.',
							},
							comments: {
								type: 'array',
								items: { $ref: 'stackOverflow.Comment' },
							},
						},
					},
				},
			},
		},
	}),
	'stackOverflow.getQuestion': () => ({
		vendorId: 'stack_overflow.question.get',
		method: 'GET',
		path: '/v1/stack-overflow/questions/{questionId}',
		fields: [
			['questionId', 'path', 'questionId'],
			['site', 'query', 'site'],
			['include', 'query', 'include', 'comma'],
		],
		input: {
			type: 'object',
			properties: {
				questionId: {
					anyOf: [
						{ type: 'integer', minimum: 1, maximum: 2147483647 },
						{ type: 'string', minLength: 1 },
					],
					description: 'Question id on the chosen site, e.g. `11227809`.',
				},
				site: {
					type: 'string',
					description:
						'Stack Exchange site, by its API name (`askubuntu`, `serverfault`, `math`, `ru.stackoverflow`). Default: `stackoverflow`. The sites endpoint lists them all.',
				},
				include: {
					anyOf: [
						{ type: 'array', items: { type: 'string' } },
						{ type: 'string', minLength: 1 },
					],
					description:
						"Extra parts to return with the question: `answers`, `comments` (the question's comments, and each answer's when `answers` is also asked for), or both, comma-separated. Default: neither.",
				},
			},
			required: ['questionId'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found'],
					description:
						'`not_found` when the question does not exist or was deleted.',
				},
				site: { type: 'string' },
				question: {
					$ref: 'stackOverflow.Question',
					nullable: true,
					description:
						'The question when `lookupStatus` is `found`; otherwise null.',
				},
			},
		},
	}),
	'stackOverflow.getQuestionsBatch': () => ({
		vendorId: 'stack_overflow.questions.batch.get',
		method: 'GET',
		path: '/v1/stack-overflow/questions/batch',
		fields: [
			['ids', 'query', 'ids', 'comma'],
			['site', 'query', 'site'],
			['include', 'query', 'include', 'comma'],
		],
		input: {
			type: 'object',
			properties: {
				ids: {
					anyOf: [
						{
							type: 'array',
							minItems: 1,
							maxItems: 100,
							items: {
								anyOf: [
									{ type: 'integer', maximum: 2147483647 },
									{ type: 'string', minLength: 1 },
								],
							},
						},
						{ type: 'string', minLength: 1 },
					],
					description:
						'Question ids, comma-separated, 1 to 100, e.g. `11227809,927358`. Duplicates are dropped.',
				},
				site: {
					type: 'string',
					description:
						'Stack Exchange site, by its API name (`askubuntu`, `serverfault`, `math`, `ru.stackoverflow`). Default: `stackoverflow`. The sites endpoint lists them all.',
				},
				include: {
					anyOf: [
						{ type: 'array', items: { type: 'string' } },
						{ type: 'string', minLength: 1 },
					],
					description:
						'Extra parts to return with each question: `answers`, `comments`, or both, comma-separated. Default: neither. With either, a request takes at most 10 ids.',
				},
			},
			required: ['ids'],
		},
		output: {
			type: 'object',
			properties: {
				site: { type: 'string' },
				questions: {
					type: 'array',
					description:
						'One entry per distinct requested id, in the order first asked. Duplicates are dropped.',
					items: {
						type: 'object',
						properties: {
							id: { type: 'integer' },
							lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
							question: { $ref: 'stackOverflow.Question', nullable: true },
						},
					},
				},
			},
		},
	}),
	'stackOverflow.getTag': () => ({
		vendorId: 'stack_overflow.tag.get',
		method: 'GET',
		path: '/v1/stack-overflow/tags/{tag}',
		fields: [
			['tag', 'path', 'tag'],
			['site', 'query', 'site'],
			['include', 'query', 'include', 'comma'],
		],
		input: {
			type: 'object',
			properties: {
				tag: {
					type: 'string',
					minLength: 1,
					description: 'Tag name, e.g. `python`. For example `c#` or `c++`.',
				},
				site: {
					type: 'string',
					description:
						'Stack Exchange site, by its API name (`askubuntu`, `serverfault`, `math`, `ru.stackoverflow`). Default: `stackoverflow`. The sites endpoint lists them all.',
				},
				include: {
					anyOf: [
						{ type: 'array', items: { type: 'string' } },
						{ type: 'string', minLength: 1 },
					],
					description:
						"Which parts to return, comma-separated: `wiki` (the tag's description), `synonyms`, `related` (tags used together) and `topAnswerers` (best answerers of all time). Default: all four. Each adds to the response time.",
				},
			},
			required: ['tag'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				site: { type: 'string' },
				tag: { $ref: 'stackOverflow.Tag', nullable: true },
				wiki: {
					type: 'object',
					nullable: true,
					description:
						"The tag's description when asked for and the tag has one; otherwise null.",
					properties: {
						excerpt: { type: 'string', nullable: true },
						bodyHtml: { type: 'string', nullable: true },
						excerptEditedAt: { type: 'string', nullable: true },
						bodyEditedAt: { type: 'string', nullable: true },
					},
				},
				synonyms: {
					type: 'array',
					nullable: true,
					description:
						'Synonyms that point at the tag when asked for; otherwise null.',
					items: {
						type: 'object',
						properties: {
							fromTag: { type: 'string' },
							toTag: { type: 'string' },
							appliedCount: { type: 'integer', nullable: true },
							createdAt: { type: 'string', nullable: true },
							lastAppliedAt: { type: 'string', nullable: true },
						},
					},
				},
				synonymsComplete: {
					type: 'boolean',
					nullable: true,
					description:
						'False when the tag has more than 100 synonyms and the list stops there; null when synonyms were not asked for.',
				},
				related: {
					type: 'array',
					nullable: true,
					description:
						'Tags used together with this one when asked for; otherwise null.',
					items: { $ref: 'stackOverflow.Tag' },
				},
				topAnswerers: {
					type: 'array',
					nullable: true,
					description:
						"The tag's best answerers of all time when asked for; otherwise null.",
					items: {
						type: 'object',
						properties: {
							user: { $ref: 'stackOverflow.Author' },
							postCount: { type: 'integer', nullable: true },
							score: { type: 'integer', nullable: true },
						},
					},
				},
			},
		},
	}),
	'stackOverflow.getUser': () => ({
		vendorId: 'stack_overflow.user.get',
		method: 'GET',
		path: '/v1/stack-overflow/users/{memberId}',
		fields: [
			['memberId', 'path', 'memberId'],
			['site', 'query', 'site'],
		],
		input: {
			type: 'object',
			properties: {
				memberId: {
					anyOf: [
						{ type: 'integer', minimum: -1, maximum: 2147483647 },
						{ type: 'string', minLength: 1 },
					],
					description:
						'User id on the chosen site, e.g. `22656`. `-1` is the Community user.',
				},
				site: {
					type: 'string',
					description:
						'Stack Exchange site, by its API name (`askubuntu`, `serverfault`, `math`, `ru.stackoverflow`). Default: `stackoverflow`. The sites endpoint lists them all.',
				},
			},
			required: ['memberId'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				site: { type: 'string' },
				user: { $ref: 'stackOverflow.User', nullable: true },
			},
		},
	}),
	'stackOverflow.getUsersBatch': () => ({
		vendorId: 'stack_overflow.users.batch.get',
		method: 'GET',
		path: '/v1/stack-overflow/users/batch',
		fields: [
			['ids', 'query', 'ids', 'comma'],
			['site', 'query', 'site'],
		],
		input: {
			type: 'object',
			properties: {
				ids: {
					anyOf: [
						{
							type: 'array',
							minItems: 1,
							maxItems: 100,
							items: {
								anyOf: [
									{ type: 'integer', maximum: 2147483647 },
									{ type: 'string', minLength: 1 },
								],
							},
						},
						{ type: 'string', minLength: 1 },
					],
					description:
						'User ids, comma-separated, 1 to 100, e.g. `22656,1144035`. Duplicates are dropped. `-1` is the Community user.',
				},
				site: {
					type: 'string',
					description:
						'Stack Exchange site, by its API name (`askubuntu`, `serverfault`, `math`, `ru.stackoverflow`). Default: `stackoverflow`. The sites endpoint lists them all.',
				},
			},
			required: ['ids'],
		},
		output: {
			type: 'object',
			properties: {
				site: { type: 'string' },
				users: {
					type: 'array',
					description:
						'One entry per distinct requested id, in the order first asked. Duplicates are dropped.',
					items: {
						type: 'object',
						properties: {
							id: { type: 'integer' },
							lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
							user: { $ref: 'stackOverflow.User', nullable: true },
						},
					},
				},
			},
		},
	}),
	'stackOverflow.listPostComments': () => ({
		vendorId: 'stack_overflow.post.comments.list',
		method: 'GET',
		path: '/v1/stack-overflow/posts/{postId}/comments',
		fields: [
			['postId', 'path', 'postId'],
			['site', 'query', 'site'],
		],
		input: {
			type: 'object',
			properties: {
				postId: {
					anyOf: [
						{ type: 'integer', minimum: 1, maximum: 2147483647 },
						{ type: 'string', minLength: 1 },
					],
					description:
						'Post id (a question or an answer) on the chosen site, e.g. `11227902`.',
				},
				site: {
					type: 'string',
					description:
						'Stack Exchange site, by its API name (`askubuntu`, `serverfault`, `math`, `ru.stackoverflow`). Default: `stackoverflow`. The sites endpoint lists them all.',
				},
			},
			required: ['postId'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found'],
					description:
						'`not_found` when the post does not exist or was deleted. A post with no comments is `found` with an empty list.',
				},
				site: { type: 'string' },
				postId: { type: 'integer' },
				comments: { type: 'array', items: { $ref: 'stackOverflow.Comment' } },
				complete: {
					type: 'boolean',
					description:
						'False when the post has more than 1000 comments and the list stops there.',
				},
			},
		},
	}),
	'stackOverflow.listPostRevisions': () => ({
		vendorId: 'stack_overflow.post.revisions.list',
		method: 'GET',
		path: '/v1/stack-overflow/posts/{postId}/revisions',
		fields: [
			['postId', 'path', 'postId'],
			['site', 'query', 'site'],
			['limit', 'query', 'limit'],
			['cursor', 'query', 'cursor'],
		],
		input: {
			type: 'object',
			properties: {
				postId: {
					anyOf: [
						{ type: 'integer', minimum: 1, maximum: 2147483647 },
						{ type: 'string', minLength: 1 },
					],
					description:
						'Post id (a question or an answer) on the chosen site, e.g. `11227902`.',
				},
				site: {
					type: 'string',
					description:
						'Stack Exchange site, by its API name (`askubuntu`, `serverfault`, `math`, `ru.stackoverflow`). Default: `stackoverflow`. The sites endpoint lists them all.',
				},
				limit: {
					type: 'integer',
					minimum: 1,
					maximum: 100,
					description:
						'Up to this many rows per page, 1 to 100. Default: 30. A page can hold fewer than `limit` rows where rows share a creation second or a block of 100 rows ends. Follow `page.nextCursor` until `hasMore` is false.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 1024,
					description:
						'Cursor from `page.nextCursor` of the previous response. It only works with the same filters.',
				},
			},
			required: ['postId'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				site: { type: 'string' },
				postId: { type: 'integer' },
				revisions: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							guid: { type: 'string', nullable: true },
							number: { type: 'integer', nullable: true },
							type: {
								type: 'string',
								nullable: true,
								description:
									'`single_user` (an edit by one user) or `vote_based` (a rollback, a close or a community change).',
							},
							postId: { type: 'integer', nullable: true },
							postType: { type: 'string', nullable: true },
							createdAt: { type: 'string', nullable: true },
							author: { $ref: 'stackOverflow.Author', nullable: true },
							comment: {
								type: 'string',
								nullable: true,
								description:
									'The edit summary as plain text. A bounty or bot row carries markup, which is stripped.',
							},
							isRollback: { type: 'boolean', nullable: true },
							setCommunityWiki: { type: 'boolean', nullable: true },
							title: { type: 'string', nullable: true },
							tags: { type: 'array', items: { type: 'string' } },
							bodyHtml: { type: 'string', nullable: true },
							previousTitle: { type: 'string', nullable: true },
							previousTags: { type: 'array', items: { type: 'string' } },
							previousBodyHtml: { type: 'string', nullable: true },
						},
					},
				},
				page: {
					type: 'object',
					properties: {
						hasMore: { type: 'boolean' },
						nextCursor: { type: 'string', nullable: true },
					},
				},
				limitReached: {
					type: 'boolean',
					description:
						"True when the list stopped at the site's 25-page ceiling (2,500 rows, or 625 when the page carries text), or when a user's answer or comment list is too large for page-offset paging and has served its first 100 rows (25 when it carries…",
				},
			},
		},
	}),
	'stackOverflow.listPostTimeline': () => ({
		vendorId: 'stack_overflow.post.timeline.list',
		method: 'GET',
		path: '/v1/stack-overflow/posts/{postId}/timeline',
		fields: [
			['postId', 'path', 'postId'],
			['site', 'query', 'site'],
			['types', 'query', 'types', 'comma'],
			['limit', 'query', 'limit'],
			['cursor', 'query', 'cursor'],
		],
		input: {
			type: 'object',
			properties: {
				postId: {
					anyOf: [
						{ type: 'integer', minimum: 1, maximum: 2147483647 },
						{ type: 'string', minLength: 1 },
					],
					description:
						'Post id (a question or an answer) on the chosen site, e.g. `11227902`.',
				},
				site: {
					type: 'string',
					description:
						'Stack Exchange site, by its API name (`askubuntu`, `serverfault`, `math`, `ru.stackoverflow`). Default: `stackoverflow`. The sites endpoint lists them all.',
				},
				types: {
					anyOf: [
						{
							type: 'array',
							maxItems: 6,
							items: {
								type: 'string',
								enum: [
									'answer',
									'comment',
									'history',
									'review',
									'vote',
									'other',
								],
							},
						},
						{ type: 'string', minLength: 1 },
					],
					description:
						'Only these kinds of event, comma-separated: `answer`, `comment`, `history`, `review`, `vote`, `other`. Default: all.',
				},
				limit: {
					type: 'integer',
					minimum: 1,
					maximum: 100,
					description:
						'Up to this many rows per page, 1 to 100. Default: 30. A page can hold fewer than `limit` rows where rows share a creation second or a block of 100 rows ends. Follow `page.nextCursor` until `hasMore` is false.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 1024,
					description:
						'Cursor from `page.nextCursor` of the previous response. It only works with the same filters.',
				},
			},
			required: ['postId'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				site: { type: 'string' },
				postId: { type: 'integer' },
				title: { type: 'string', nullable: true },
				license: { type: 'string', nullable: true },
				events: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							id: {
								type: 'string',
								description:
									'Identifier of the event (a number, or a revision id for edits). Review events can share an id, so `id` is not unique within a response; use `type`, `at`, `action` and `actor` to tell those events apart.',
							},
							type: {
								type: 'string',
								enum: [
									'answer',
									'comment',
									'history',
									'review',
									'vote',
									'other',
								],
								description:
									'Kind of event: an `answer` being added, a `comment`, a `history` entry (an edit, a close, a lock), a `review`, a `vote` (an accept or a bounty) or `other`.',
							},
							at: { type: 'string', nullable: true },
							action: {
								type: 'string',
								nullable: true,
								description:
									"What happened, in the site's words, e.g. `edited`, `added` or `accept`.",
							},
							actor: {
								type: 'object',
								nullable: true,
								properties: {
									id: { type: 'integer', nullable: true },
									name: { type: 'string', nullable: true },
									url: { type: 'string', nullable: true },
								},
							},
							license: { type: 'string', nullable: true },
							detail: {
								type: 'string',
								nullable: true,
								description:
									"The event's text: an edit summary, a comment, or an answer's score.",
							},
							linkedPostId: {
								type: 'integer',
								nullable: true,
								description:
									'The post the event refers to, e.g. the answer that was added.',
							},
							isDeleted: { type: 'boolean' },
						},
					},
				},
				page: {
					type: 'object',
					properties: {
						hasMore: { type: 'boolean' },
						nextCursor: { type: 'string', nullable: true },
					},
				},
			},
		},
	}),
	'stackOverflow.listQuestionAnswers': () => ({
		vendorId: 'stack_overflow.question.answers.list',
		method: 'GET',
		path: '/v1/stack-overflow/questions/{questionId}/answers',
		fields: [
			['questionId', 'path', 'questionId'],
			['site', 'query', 'site'],
			['sort', 'query', 'sort'],
			['order', 'query', 'order'],
			['include', 'query', 'include', 'repeat'],
			['limit', 'query', 'limit'],
			['cursor', 'query', 'cursor'],
		],
		input: {
			type: 'object',
			properties: {
				questionId: {
					anyOf: [
						{ type: 'integer', minimum: 1, maximum: 2147483647 },
						{ type: 'string', minLength: 1 },
					],
					description: 'Question id on the chosen site, e.g. `11227809`.',
				},
				site: {
					type: 'string',
					description:
						'Stack Exchange site, by its API name (`askubuntu`, `serverfault`, `math`, `ru.stackoverflow`). Default: `stackoverflow`. The sites endpoint lists them all.',
				},
				sort: {
					type: 'string',
					enum: ['votes', 'activity', 'creation'],
					description:
						'Order of the answers: `votes` (default), `activity` or `creation`. Only `creation` pages without a ceiling.',
				},
				order: {
					type: 'string',
					enum: ['desc', 'asc'],
					description: 'Direction of the sort: `desc` (default) or `asc`.',
				},
				include: {
					anyOf: [
						{ type: 'array', items: { type: 'string' } },
						{ type: 'string', minLength: 1 },
					],
					description: "`comments` adds each answer's comments. Default: none.",
				},
				limit: {
					type: 'integer',
					minimum: 1,
					maximum: 100,
					description:
						'Up to this many rows per page, 1 to 100. Default: 30. A page can hold fewer than `limit` rows where rows share a creation second or a block of 100 rows ends. Follow `page.nextCursor` until `hasMore` is false.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 1024,
					description:
						'Cursor from `page.nextCursor` of the previous response. It only works with the same filters.',
				},
			},
			required: ['questionId'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found'],
					description:
						'`not_found` when the question does not exist or was deleted. A question with no answers is `found` with an empty list.',
				},
				site: { type: 'string' },
				questionId: { type: 'integer' },
				answers: { type: 'array', items: { $ref: 'stackOverflow.Answer' } },
				page: {
					type: 'object',
					properties: {
						hasMore: { type: 'boolean' },
						nextCursor: { type: 'string', nullable: true },
					},
				},
				limitReached: {
					type: 'boolean',
					description:
						"True when the list stopped at the site's 25-page ceiling (2,500 rows, or 625 when the page carries text), or when a user's answer or comment list is too large for page-offset paging and has served its first 100 rows (25 when it carries…",
				},
			},
		},
	}),
	'stackOverflow.listQuestions': () => ({
		vendorId: 'stack_overflow.questions.list',
		method: 'GET',
		path: '/v1/stack-overflow/questions',
		fields: [
			['site', 'query', 'site'],
			['sort', 'query', 'sort'],
			['order', 'query', 'order'],
			['tagged', 'query', 'tagged', 'comma'],
			['unanswered', 'query', 'unanswered'],
			['relatedTo', 'query', 'relatedTo'],
			['linkedTo', 'query', 'linkedTo'],
			['createdAfter', 'query', 'createdAfter'],
			['createdBefore', 'query', 'createdBefore'],
			['include', 'query', 'include', 'repeat'],
			['limit', 'query', 'limit'],
			['cursor', 'query', 'cursor'],
		],
		input: {
			type: 'object',
			properties: {
				site: {
					type: 'string',
					description:
						'Stack Exchange site, by its API name (`askubuntu`, `serverfault`, `math`, `ru.stackoverflow`). Default: `stackoverflow`. The sites endpoint lists them all.',
				},
				sort: {
					type: 'string',
					enum: ['creation', 'activity', 'votes', 'hot', 'week', 'month'],
					description:
						'Order: `creation` (default, no ceiling), `activity`, `votes`, `hot`, `week` or `month`. Ties can repeat or skip rows. `hot`, `week` and `month` take no date range, `unanswered`, `relatedTo` or `linkedTo`.',
				},
				order: {
					type: 'string',
					enum: ['desc', 'asc'],
					description: 'Direction of the sort: `desc` (default) or `asc`.',
				},
				tagged: {
					anyOf: [
						{
							type: 'array',
							minItems: 1,
							maxItems: 5,
							items: { type: 'string', minLength: 1 },
						},
						{ type: 'string', minLength: 1 },
					],
					description:
						'Only questions that carry all of these tags, comma-separated, up to 5, e.g. `python,pandas`.',
				},
				unanswered: {
					type: 'boolean',
					description:
						'`true` for questions with no answers. Cannot be combined with `relatedTo` or `linkedTo`.',
				},
				relatedTo: {
					type: 'integer',
					minimum: 1,
					maximum: 2147483647,
					description: 'Questions shown as related to this question id.',
				},
				linkedTo: {
					type: 'integer',
					minimum: 1,
					maximum: 2147483647,
					description: 'Questions that link to this question id.',
				},
				createdAfter: {
					type: 'string',
					description:
						'Only questions asked at or after this time, as an ISO 8601 date or time (such as `2026-01-31`) or epoch seconds. A time with no zone is UTC.',
				},
				createdBefore: {
					type: 'string',
					description:
						'Only questions asked before this time, as an ISO 8601 date or time (such as `2026-01-31`) or epoch seconds. A time with no zone is UTC.',
				},
				include: {
					anyOf: [
						{ type: 'array', items: { type: 'string' } },
						{ type: 'string', minLength: 1 },
					],
					description:
						'`body` adds the question text (HTML and Markdown) to each row. Default: none.',
				},
				limit: {
					type: 'integer',
					minimum: 1,
					maximum: 100,
					description:
						'Up to this many rows per page, 1 to 100. Default: 30. A page can hold fewer than `limit` rows where rows share a creation second or a block of 100 rows ends. Follow `page.nextCursor` until `hasMore` is false.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 1024,
					description:
						'Cursor from `page.nextCursor` of the previous response. It only works with the same filters.',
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
						'`not_found` only when `relatedTo` or `linkedTo` names a question that does not exist; every other list is `found`, empty or not.',
				},
				site: { type: 'string' },
				questions: { type: 'array', items: { $ref: 'stackOverflow.Question' } },
				page: {
					type: 'object',
					properties: {
						hasMore: { type: 'boolean' },
						nextCursor: { type: 'string', nullable: true },
					},
				},
				limitReached: {
					type: 'boolean',
					description:
						"True when the list stopped at the site's 25-page ceiling (2,500 rows, or 625 when the page carries text), or when a user's answer or comment list is too large for page-offset paging and has served its first 100 rows (25 when it carries…",
				},
			},
		},
	}),
	'stackOverflow.listSites': () => ({
		vendorId: 'stack_overflow.sites.list',
		method: 'GET',
		path: '/v1/stack-overflow/sites',
		fields: [
			['limit', 'query', 'limit'],
			['cursor', 'query', 'cursor'],
		],
		input: {
			type: 'object',
			properties: {
				limit: {
					type: 'integer',
					minimum: 1,
					maximum: 100,
					description:
						'Up to this many rows per page, 1 to 100. Default: 30. A page can hold fewer than `limit` rows where rows share a creation second or a block of 100 rows ends. Follow `page.nextCursor` until `hasMore` is false.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 1024,
					description:
						'Cursor from `page.nextCursor` of the previous response. It only works with the same filters.',
				},
			},
			required: [],
		},
		output: {
			type: 'object',
			properties: {
				sites: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							apiName: { type: 'string' },
							name: { type: 'string' },
							url: { type: 'string' },
							kind: {
								type: 'string',
								nullable: true,
								enum: ['main_site', 'meta_site', null],
								description:
									"`main_site` or `meta_site` (the site's own discussion site).",
							},
							state: { type: 'string', nullable: true },
							audience: { type: 'string', nullable: true },
							aliases: { type: 'array', items: { type: 'string' } },
							relatedSites: {
								type: 'array',
								items: {
									type: 'object',
									properties: {
										relation: { type: 'string', nullable: true },
										name: { type: 'string', nullable: true },
										apiName: { type: 'string', nullable: true },
										url: { type: 'string', nullable: true },
									},
								},
							},
							launchedAt: { type: 'string', nullable: true },
							openBetaAt: { type: 'string', nullable: true },
							closedBetaAt: { type: 'string', nullable: true },
							markdownExtensions: {
								type: 'array',
								description:
									'Extra Markdown the site renders, e.g. `Prettify` or `MathJax`.',
								items: { type: 'string' },
							},
						},
					},
				},
				page: {
					type: 'object',
					properties: {
						hasMore: { type: 'boolean' },
						nextCursor: { type: 'string', nullable: true },
					},
				},
				limitReached: {
					type: 'boolean',
					description:
						"True when the list stopped at the site's 25-page ceiling (2,500 rows, or 625 when the page carries text), or when a user's answer or comment list is too large for page-offset paging and has served its first 100 rows (25 when it carries…",
				},
			},
		},
	}),
	'stackOverflow.listTags': () => ({
		vendorId: 'stack_overflow.tags.list',
		method: 'GET',
		path: '/v1/stack-overflow/tags',
		fields: [
			['site', 'query', 'site'],
			['query', 'query', 'query'],
			['sort', 'query', 'sort'],
			['order', 'query', 'order'],
			['limit', 'query', 'limit'],
			['cursor', 'query', 'cursor'],
		],
		input: {
			type: 'object',
			properties: {
				site: {
					type: 'string',
					description:
						'Stack Exchange site, by its API name (`askubuntu`, `serverfault`, `math`, `ru.stackoverflow`). Default: `stackoverflow`. The sites endpoint lists them all.',
				},
				query: {
					type: 'string',
					minLength: 1,
					maxLength: 35,
					description: 'Part of the tag name to look for.',
				},
				sort: {
					type: 'string',
					enum: ['popular', 'activity', 'name'],
					description:
						'Order: `popular` (default; most questions first), `activity` or `name`.',
				},
				order: {
					type: 'string',
					enum: ['desc', 'asc'],
					description: 'Direction of the sort: `desc` (default) or `asc`.',
				},
				limit: {
					type: 'integer',
					minimum: 1,
					maximum: 100,
					description:
						'Up to this many rows per page, 1 to 100. Default: 30. A page can hold fewer than `limit` rows where rows share a creation second or a block of 100 rows ends. Follow `page.nextCursor` until `hasMore` is false.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 1024,
					description:
						'Cursor from `page.nextCursor` of the previous response. It only works with the same filters.',
				},
			},
			required: [],
		},
		output: {
			type: 'object',
			properties: {
				site: { type: 'string' },
				tags: { type: 'array', items: { $ref: 'stackOverflow.Tag' } },
				page: {
					type: 'object',
					properties: {
						hasMore: { type: 'boolean' },
						nextCursor: { type: 'string', nullable: true },
					},
				},
				limitReached: {
					type: 'boolean',
					description:
						"True when the list stopped at the site's 25-page ceiling (2,500 rows, or 625 when the page carries text), or when a user's answer or comment list is too large for page-offset paging and has served its first 100 rows (25 when it carries…",
				},
				approximate: {
					type: 'boolean',
					description:
						'True for `sort=popular` and `sort=activity`. Stack Exchange picks the rows of each page from a ranking that is not up to date with the counts it shows, so a tag whose count belongs on this page can be missing, and a page can start with…',
				},
			},
		},
	}),
	'stackOverflow.listUserAnswers': () => ({
		vendorId: 'stack_overflow.user.answers.list',
		method: 'GET',
		path: '/v1/stack-overflow/users/{memberId}/answers',
		fields: [
			['memberId', 'path', 'memberId'],
			['site', 'query', 'site'],
			['sort', 'query', 'sort'],
			['order', 'query', 'order'],
			['include', 'query', 'include', 'repeat'],
			['limit', 'query', 'limit'],
			['cursor', 'query', 'cursor'],
		],
		input: {
			type: 'object',
			properties: {
				memberId: {
					anyOf: [
						{ type: 'integer', minimum: -1, maximum: 2147483647 },
						{ type: 'string', minLength: 1 },
					],
					description:
						'User id on the chosen site, e.g. `22656`. `-1` is the Community user.',
				},
				site: {
					type: 'string',
					description:
						'Stack Exchange site, by its API name (`askubuntu`, `serverfault`, `math`, `ru.stackoverflow`). Default: `stackoverflow`. The sites endpoint lists them all.',
				},
				sort: {
					type: 'string',
					enum: ['activity', 'creation', 'votes'],
					description:
						'Order: `activity` (default), `creation` or `votes`. Only `creation` pages without a ceiling; `activity` and `votes` stop at the list ceiling. Rows with equal scores can repeat or skip.',
				},
				order: {
					type: 'string',
					enum: ['desc', 'asc'],
					description: 'Direction of the sort: `desc` (default) or `asc`.',
				},
				include: {
					anyOf: [
						{ type: 'array', items: { type: 'string' } },
						{ type: 'string', minLength: 1 },
					],
					description:
						'`body` adds the answer text (HTML and Markdown) to each row. Default: none.',
				},
				limit: {
					type: 'integer',
					minimum: 1,
					maximum: 100,
					description:
						'Up to this many rows per page, 1 to 100. Default: 30. A page can hold fewer than `limit` rows where rows share a creation second or a block of 100 rows ends. Follow `page.nextCursor` until `hasMore` is false.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 1024,
					description:
						'Cursor from `page.nextCursor` of the previous response. It only works with the same filters.',
				},
			},
			required: ['memberId'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found'],
					description:
						'`not_found` when no user has this id on the site. A user with no answers is `found` with an empty list.',
				},
				site: { type: 'string' },
				memberId: { type: 'integer' },
				answers: { type: 'array', items: { $ref: 'stackOverflow.Answer' } },
				page: {
					type: 'object',
					properties: {
						hasMore: { type: 'boolean' },
						nextCursor: { type: 'string', nullable: true },
					},
				},
				limitReached: {
					type: 'boolean',
					description:
						"True when the list stopped at the site's 25-page ceiling (2,500 rows, or 625 when the page carries text), or when a user's answer or comment list is too large for page-offset paging and has served its first 100 rows (25 when it carries…",
				},
			},
		},
	}),
	'stackOverflow.listUserBadges': () => ({
		vendorId: 'stack_overflow.user.badges.list',
		method: 'GET',
		path: '/v1/stack-overflow/users/{memberId}/badges',
		fields: [
			['memberId', 'path', 'memberId'],
			['site', 'query', 'site'],
			['sort', 'query', 'sort'],
			['order', 'query', 'order'],
			['limit', 'query', 'limit'],
			['cursor', 'query', 'cursor'],
		],
		input: {
			type: 'object',
			properties: {
				memberId: {
					anyOf: [
						{ type: 'integer', minimum: -1, maximum: 2147483647 },
						{ type: 'string', minLength: 1 },
					],
					description:
						'User id on the chosen site, e.g. `22656`. `-1` is the Community user.',
				},
				site: {
					type: 'string',
					description:
						'Stack Exchange site, by its API name (`askubuntu`, `serverfault`, `math`, `ru.stackoverflow`). Default: `stackoverflow`. The sites endpoint lists them all.',
				},
				sort: {
					type: 'string',
					enum: ['rank', 'name', 'type', 'awarded'],
					description:
						'Order: `rank` (default), `name`, `type` or `awarded` (when it was earned). `type` has many ties; pages can repeat or skip a badge. Use `rank`, `name` or `awarded` for a complete walk.',
				},
				order: {
					type: 'string',
					enum: ['desc', 'asc'],
					description: 'Direction of the sort: `desc` (default) or `asc`.',
				},
				limit: {
					type: 'integer',
					minimum: 1,
					maximum: 100,
					description:
						'Up to this many rows per page, 1 to 100. Default: 30. A page can hold fewer than `limit` rows where rows share a creation second or a block of 100 rows ends. Follow `page.nextCursor` until `hasMore` is false.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 1024,
					description:
						'Cursor from `page.nextCursor` of the previous response. It only works with the same filters.',
				},
			},
			required: ['memberId'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found'],
					description:
						'`not_found` when no user has this id on the site. A user with no badges is `found` with an empty list.',
				},
				site: { type: 'string' },
				memberId: { type: 'integer' },
				badges: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							id: { type: 'integer' },
							name: { type: 'string' },
							rank: {
								type: 'string',
								nullable: true,
								enum: ['bronze', 'silver', 'gold', null],
							},
							type: {
								type: 'string',
								nullable: true,
								enum: ['named', 'tag_based', null],
							},
							awardCount: { type: 'integer', nullable: true },
							url: { type: 'string', nullable: true },
						},
					},
				},
				page: {
					type: 'object',
					properties: {
						hasMore: { type: 'boolean' },
						nextCursor: { type: 'string', nullable: true },
					},
				},
				limitReached: {
					type: 'boolean',
					description:
						"True when the list stopped at the site's 25-page ceiling (2,500 rows, or 625 when the page carries text), or when a user's answer or comment list is too large for page-offset paging and has served its first 100 rows (25 when it carries…",
				},
			},
		},
	}),
	'stackOverflow.listUserComments': () => ({
		vendorId: 'stack_overflow.user.comments.list',
		method: 'GET',
		path: '/v1/stack-overflow/users/{memberId}/comments',
		fields: [
			['memberId', 'path', 'memberId'],
			['site', 'query', 'site'],
			['sort', 'query', 'sort'],
			['order', 'query', 'order'],
			['limit', 'query', 'limit'],
			['cursor', 'query', 'cursor'],
		],
		input: {
			type: 'object',
			properties: {
				memberId: {
					anyOf: [
						{ type: 'integer', minimum: -1, maximum: 2147483647 },
						{ type: 'string', minLength: 1 },
					],
					description:
						'User id on the chosen site, e.g. `22656`. `-1` is the Community user.',
				},
				site: {
					type: 'string',
					description:
						'Stack Exchange site, by its API name (`askubuntu`, `serverfault`, `math`, `ru.stackoverflow`). Default: `stackoverflow`. The sites endpoint lists them all.',
				},
				sort: {
					type: 'string',
					enum: ['creation', 'votes'],
					description:
						'Order: `creation` (default) or `votes`. `creation` pages without a ceiling; `votes` stops at the list ceiling. Rows with equal scores can repeat or skip.',
				},
				order: {
					type: 'string',
					enum: ['desc', 'asc'],
					description: 'Direction of the sort: `desc` (default) or `asc`.',
				},
				limit: {
					type: 'integer',
					minimum: 1,
					maximum: 100,
					description:
						'Up to this many rows per page, 1 to 100. Default: 30. A page can hold fewer than `limit` rows where rows share a creation second or a block of 100 rows ends. Follow `page.nextCursor` until `hasMore` is false.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 1024,
					description:
						'Cursor from `page.nextCursor` of the previous response. It only works with the same filters.',
				},
			},
			required: ['memberId'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found'],
					description:
						'`not_found` when no user has this id on the site. A user with no comments is `found` with an empty list.',
				},
				site: { type: 'string' },
				memberId: { type: 'integer' },
				comments: { type: 'array', items: { $ref: 'stackOverflow.Comment' } },
				page: {
					type: 'object',
					properties: {
						hasMore: { type: 'boolean' },
						nextCursor: { type: 'string', nullable: true },
					},
				},
				limitReached: {
					type: 'boolean',
					description:
						"True when the list stopped at the site's 25-page ceiling (2,500 rows, or 625 when the page carries text), or when a user's answer or comment list is too large for page-offset paging and has served its first 100 rows (25 when it carries…",
				},
			},
		},
	}),
	'stackOverflow.listUserQuestions': () => ({
		vendorId: 'stack_overflow.user.questions.list',
		method: 'GET',
		path: '/v1/stack-overflow/users/{memberId}/questions',
		fields: [
			['memberId', 'path', 'memberId'],
			['site', 'query', 'site'],
			['sort', 'query', 'sort'],
			['order', 'query', 'order'],
			['include', 'query', 'include', 'repeat'],
			['limit', 'query', 'limit'],
			['cursor', 'query', 'cursor'],
		],
		input: {
			type: 'object',
			properties: {
				memberId: {
					anyOf: [
						{ type: 'integer', minimum: -1, maximum: 2147483647 },
						{ type: 'string', minLength: 1 },
					],
					description:
						'User id on the chosen site, e.g. `22656`. `-1` is the Community user.',
				},
				site: {
					type: 'string',
					description:
						'Stack Exchange site, by its API name (`askubuntu`, `serverfault`, `math`, `ru.stackoverflow`). Default: `stackoverflow`. The sites endpoint lists them all.',
				},
				sort: {
					type: 'string',
					enum: ['activity', 'creation', 'votes'],
					description:
						'Order: `activity` (default), `creation` (the only one that pages without a ceiling), `votes`. Ties can repeat or skip rows.',
				},
				order: {
					type: 'string',
					enum: ['desc', 'asc'],
					description: 'Direction of the sort: `desc` (default) or `asc`.',
				},
				include: {
					anyOf: [
						{ type: 'array', items: { type: 'string' } },
						{ type: 'string', minLength: 1 },
					],
					description:
						'`body` adds the question text (HTML and Markdown) to each row. Default: none.',
				},
				limit: {
					type: 'integer',
					minimum: 1,
					maximum: 100,
					description:
						'Up to this many rows per page, 1 to 100. Default: 30. A page can hold fewer than `limit` rows where rows share a creation second or a block of 100 rows ends. Follow `page.nextCursor` until `hasMore` is false.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 1024,
					description:
						'Cursor from `page.nextCursor` of the previous response. It only works with the same filters.',
				},
			},
			required: ['memberId'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found'],
					description:
						'`not_found` when no user has this id on the site. A user with no questions is `found` with an empty list.',
				},
				site: { type: 'string' },
				memberId: { type: 'integer' },
				questions: { type: 'array', items: { $ref: 'stackOverflow.Question' } },
				page: {
					type: 'object',
					properties: {
						hasMore: { type: 'boolean' },
						nextCursor: { type: 'string', nullable: true },
					},
				},
				limitReached: {
					type: 'boolean',
					description:
						"True when the list stopped at the site's 25-page ceiling (2,500 rows, or 625 when the page carries text), or when a user's answer or comment list is too large for page-offset paging and has served its first 100 rows (25 when it carries…",
				},
			},
		},
	}),
	'stackOverflow.listUserReputation': () => ({
		vendorId: 'stack_overflow.user.reputation.list',
		method: 'GET',
		path: '/v1/stack-overflow/users/{memberId}/reputation',
		fields: [
			['memberId', 'path', 'memberId'],
			['site', 'query', 'site'],
			['limit', 'query', 'limit'],
			['cursor', 'query', 'cursor'],
		],
		input: {
			type: 'object',
			properties: {
				memberId: {
					anyOf: [
						{ type: 'integer', minimum: -1, maximum: 2147483647 },
						{ type: 'string', minLength: 1 },
					],
					description:
						'User id on the chosen site, e.g. `22656`. `-1` is the Community user.',
				},
				site: {
					type: 'string',
					description:
						'Stack Exchange site, by its API name (`askubuntu`, `serverfault`, `math`, `ru.stackoverflow`). Default: `stackoverflow`. The sites endpoint lists them all.',
				},
				limit: {
					type: 'integer',
					minimum: 1,
					maximum: 100,
					description:
						'Up to this many rows per page, 1 to 100. Default: 30. A page can hold fewer than `limit` rows where rows share a creation second or a block of 100 rows ends. Follow `page.nextCursor` until `hasMore` is false.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 1024,
					description:
						'Cursor from `page.nextCursor` of the previous response. It only works with the same filters.',
				},
			},
			required: ['memberId'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found'],
					description:
						'`not_found` when no user has this id on the site. A user with no reputation events is `found` with an empty list.',
				},
				site: { type: 'string' },
				memberId: { type: 'integer' },
				events: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							at: { type: 'string', nullable: true },
							change: { type: 'integer', nullable: true },
							voteType: {
								type: 'string',
								nullable: true,
								description:
									'What caused it, e.g. `up_votes`, `accepts` or `bounties_won`.',
							},
							postId: { type: 'integer', nullable: true },
							postType: { type: 'string', nullable: true },
						},
					},
				},
				page: {
					type: 'object',
					properties: {
						hasMore: { type: 'boolean' },
						nextCursor: { type: 'string', nullable: true },
					},
				},
				limitReached: {
					type: 'boolean',
					description:
						"True when the list stopped at the site's 25-page ceiling (2,500 rows, or 625 when the page carries text), or when a user's answer or comment list is too large for page-offset paging and has served its first 100 rows (25 when it carries…",
				},
			},
		},
	}),
	'stackOverflow.listUserTags': () => ({
		vendorId: 'stack_overflow.user.tags.list',
		method: 'GET',
		path: '/v1/stack-overflow/users/{memberId}/tags',
		fields: [
			['memberId', 'path', 'memberId'],
			['site', 'query', 'site'],
			['limit', 'query', 'limit'],
			['cursor', 'query', 'cursor'],
		],
		input: {
			type: 'object',
			properties: {
				memberId: {
					anyOf: [
						{ type: 'integer', minimum: -1, maximum: 2147483647 },
						{ type: 'string', minLength: 1 },
					],
					description:
						'User id on the chosen site, e.g. `22656`. `-1` is the Community user.',
				},
				site: {
					type: 'string',
					description:
						'Stack Exchange site, by its API name (`askubuntu`, `serverfault`, `math`, `ru.stackoverflow`). Default: `stackoverflow`. The sites endpoint lists them all.',
				},
				limit: {
					type: 'integer',
					minimum: 1,
					maximum: 100,
					description:
						'Up to this many rows per page, 1 to 100. Default: 30. A page can hold fewer than `limit` rows where rows share a creation second or a block of 100 rows ends. Follow `page.nextCursor` until `hasMore` is false.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 1024,
					description:
						'Cursor from `page.nextCursor` of the previous response. It only works with the same filters.',
				},
			},
			required: ['memberId'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found'],
					description:
						'`not_found` when no user has this id on the site. A user with no tags is `found` with an empty list.',
				},
				site: { type: 'string' },
				memberId: { type: 'integer' },
				tags: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							tag: { type: 'string' },
							questionCount: { type: 'integer', nullable: true },
							questionScore: { type: 'integer', nullable: true },
							answerCount: { type: 'integer', nullable: true },
							answerScore: { type: 'integer', nullable: true },
						},
					},
				},
				page: {
					type: 'object',
					properties: {
						hasMore: { type: 'boolean' },
						nextCursor: { type: 'string', nullable: true },
					},
				},
				limitReached: {
					type: 'boolean',
					description:
						"True when the list stopped at the site's 25-page ceiling (2,500 rows, or 625 when the page carries text), or when a user's answer or comment list is too large for page-offset paging and has served its first 100 rows (25 when it carries…",
				},
			},
		},
	}),
	'stackOverflow.searchQuestions': () => ({
		vendorId: 'stack_overflow.questions.search',
		method: 'GET',
		path: '/v1/stack-overflow/questions/search',
		fields: [
			['site', 'query', 'site'],
			['q', 'query', 'q'],
			['title', 'query', 'title'],
			['body', 'query', 'body'],
			['tagged', 'query', 'tagged', 'comma'],
			['notTagged', 'query', 'notTagged', 'comma'],
			['user', 'query', 'user'],
			['accepted', 'query', 'accepted'],
			['closed', 'query', 'closed'],
			['answersMin', 'query', 'answersMin'],
			['viewsMin', 'query', 'viewsMin'],
			['createdAfter', 'query', 'createdAfter'],
			['createdBefore', 'query', 'createdBefore'],
			['sort', 'query', 'sort'],
			['order', 'query', 'order'],
			['mode', 'query', 'mode'],
			['include', 'query', 'include', 'repeat'],
			['limit', 'query', 'limit'],
			['cursor', 'query', 'cursor'],
		],
		input: {
			type: 'object',
			properties: {
				site: {
					type: 'string',
					description:
						'Stack Exchange site, by its API name (`askubuntu`, `serverfault`, `math`, `ru.stackoverflow`). Default: `stackoverflow`. The sites endpoint lists them all.',
				},
				q: {
					type: 'string',
					minLength: 1,
					maxLength: 200,
					description: 'Free text to find in titles, bodies and tags.',
				},
				title: {
					type: 'string',
					minLength: 1,
					maxLength: 200,
					description: 'Text that must be in the title.',
				},
				body: {
					type: 'string',
					minLength: 1,
					maxLength: 200,
					description: 'Text that must be in the question body.',
				},
				tagged: {
					anyOf: [
						{
							type: 'array',
							minItems: 1,
							maxItems: 5,
							items: { type: 'string', minLength: 1 },
						},
						{ type: 'string', minLength: 1 },
					],
					description:
						'Only questions that carry all of these tags, comma-separated, up to 5.',
				},
				notTagged: {
					anyOf: [
						{
							type: 'array',
							minItems: 1,
							maxItems: 5,
							items: { type: 'string', minLength: 1 },
						},
						{ type: 'string', minLength: 1 },
					],
					description:
						'Leave out questions that carry any of these tags, comma-separated, up to 5.',
				},
				user: {
					type: 'integer',
					minimum: -1,
					maximum: 2147483647,
					description: 'Only questions asked by this user id.',
				},
				accepted: {
					type: 'boolean',
					description:
						'`true` for questions with an accepted answer, `false` for those without.',
				},
				closed: {
					type: 'boolean',
					description: '`true` for closed questions, `false` for open ones.',
				},
				answersMin: {
					type: 'integer',
					minimum: 0,
					maximum: 1000000000,
					description: 'Only questions with at least this many answers.',
				},
				viewsMin: {
					type: 'integer',
					minimum: 0,
					maximum: 1000000000,
					description: 'Only questions with at least this many views.',
				},
				createdAfter: {
					type: 'string',
					description:
						'Only questions asked at or after this time, as an ISO 8601 date or time (such as `2026-01-31`) or epoch seconds. A time with no zone is UTC.',
				},
				createdBefore: {
					type: 'string',
					description:
						'Only questions asked before this time, as an ISO 8601 date or time (such as `2026-01-31`) or epoch seconds. A time with no zone is UTC.',
				},
				sort: {
					type: 'string',
					enum: ['relevance', 'creation', 'activity', 'votes'],
					description:
						'Order: `relevance` (default), `creation` (the only one that pages without a ceiling), `activity` or `votes`. Ties can repeat or skip rows.',
				},
				order: {
					type: 'string',
					enum: ['desc', 'asc'],
					description: 'Direction of the sort: `desc` (default) or `asc`.',
				},
				mode: {
					type: 'string',
					enum: ['full', 'excerpt'],
					description:
						'`full` (default) returns questions. `excerpt` returns the questions and answers that match, each with a highlighted snippet.',
				},
				include: {
					anyOf: [
						{ type: 'array', items: { type: 'string' } },
						{ type: 'string', minLength: 1 },
					],
					description:
						'`body` adds the question text (HTML and Markdown) to each row in `full` mode. Default: none.',
				},
				limit: {
					type: 'integer',
					minimum: 1,
					maximum: 100,
					description:
						'Up to this many rows per page, 1 to 100. Default: 30. A page can hold fewer than `limit` rows where rows share a creation second or a block of 100 rows ends. Follow `page.nextCursor` until `hasMore` is false.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 1024,
					description:
						'Cursor from `page.nextCursor` of the previous response. It only works with the same filters.',
				},
			},
			required: [],
		},
		output: {
			type: 'object',
			properties: {
				site: { type: 'string' },
				mode: { type: 'string', enum: ['full', 'excerpt'] },
				questions: {
					type: 'array',
					nullable: true,
					description:
						'The matching questions in `full` mode; null in `excerpt` mode.',
					items: { $ref: 'stackOverflow.Question' },
				},
				excerpts: {
					type: 'array',
					nullable: true,
					description:
						'The matching questions and answers in `excerpt` mode; null in `full` mode.',
					items: {
						type: 'object',
						properties: {
							itemType: { type: 'string', enum: ['question', 'answer'] },
							questionId: { type: 'integer' },
							answerId: { type: 'integer', nullable: true },
							title: { type: 'string', nullable: true },
							url: { type: 'string' },
							excerptHtml: {
								type: 'string',
								nullable: true,
								description:
									'A snippet with the matched words in `<span class="highlight">`.',
							},
							bodyHtml: {
								type: 'string',
								nullable: true,
								description:
									'The full text of the match as plain text, with HTML entities decoded.',
							},
							tags: { type: 'array', items: { type: 'string' } },
							score: { type: 'integer', nullable: true },
							questionScore: { type: 'integer', nullable: true },
							isAnswered: { type: 'boolean', nullable: true },
							hasAcceptedAnswer: { type: 'boolean', nullable: true },
							isAccepted: { type: 'boolean', nullable: true },
							answerCount: { type: 'integer', nullable: true },
							createdAt: { type: 'string', nullable: true },
							lastActivityAt: { type: 'string', nullable: true },
							equivalentTagSearch: { type: 'boolean', nullable: true },
						},
					},
				},
				page: {
					type: 'object',
					properties: {
						hasMore: { type: 'boolean' },
						nextCursor: { type: 'string', nullable: true },
					},
				},
				limitReached: {
					type: 'boolean',
					description:
						"True when the list stopped at the site's 25-page ceiling (2,500 rows, or 625 when the page carries text), or when a user's answer or comment list is too large for page-offset paging and has served its first 100 rows (25 when it carries…",
				},
			},
		},
	}),
	'stackOverflow.searchTitles': () => ({
		vendorId: 'stack_overflow.questions.title_search',
		method: 'GET',
		path: '/v1/stack-overflow/questions/title-search',
		fields: [
			['title', 'query', 'title'],
			['tagged', 'query', 'tagged'],
			['site', 'query', 'site'],
		],
		input: {
			type: 'object',
			properties: {
				title: {
					type: 'string',
					minLength: 3,
					maxLength: 150,
					description:
						'A question title or the words of one, at least two words. The site matches it against the titles of similar questions, as it does while a title is being typed.',
				},
				tagged: {
					type: 'string',
					minLength: 1,
					description: 'Only questions with this tag.',
				},
				site: {
					type: 'string',
					description:
						'Stack Exchange site, by its API name (`askubuntu`, `serverfault`, `math`, `ru.stackoverflow`). Default: `stackoverflow`. The sites endpoint lists them all.',
				},
			},
			required: ['title'],
		},
		output: {
			type: 'object',
			properties: {
				site: { type: 'string' },
				matches: {
					type: 'array',
					description:
						'Up to 25 questions with similar titles. There is no next page.',
					items: {
						type: 'object',
						properties: {
							id: { type: 'integer' },
							url: { type: 'string' },
							slug: { type: 'string', nullable: true },
							title: { type: 'string', nullable: true },
							excerpt: { type: 'string', nullable: true },
							answerCount: { type: 'integer', nullable: true },
							hasAcceptedAnswer: { type: 'boolean', nullable: true },
							askedAt: { type: 'string', nullable: true },
							author: {
								type: 'object',
								nullable: true,
								properties: {
									id: { type: 'integer', nullable: true },
									name: { type: 'string', nullable: true },
								},
							},
						},
					},
				},
			},
		},
	}),
	'stackOverflow.searchUsers': () => ({
		vendorId: 'stack_overflow.users.search',
		method: 'GET',
		path: '/v1/stack-overflow/users/search',
		fields: [
			['site', 'query', 'site'],
			['name', 'query', 'name'],
			['sort', 'query', 'sort'],
			['order', 'query', 'order'],
			['joinedAfter', 'query', 'joinedAfter'],
			['joinedBefore', 'query', 'joinedBefore'],
			['reputationMin', 'query', 'reputationMin'],
			['reputationMax', 'query', 'reputationMax'],
			['include', 'query', 'include', 'repeat'],
			['limit', 'query', 'limit'],
			['cursor', 'query', 'cursor'],
		],
		input: {
			type: 'object',
			properties: {
				site: {
					type: 'string',
					description:
						'Stack Exchange site, by its API name (`askubuntu`, `serverfault`, `math`, `ru.stackoverflow`). Default: `stackoverflow`. The sites endpoint lists them all.',
				},
				name: {
					type: 'string',
					minLength: 1,
					maxLength: 100,
					description:
						'Part of the display name to look for (not case sensitive).',
				},
				sort: {
					type: 'string',
					enum: ['reputation', 'creation', 'name', 'modified'],
					description:
						'Order: `reputation` (default), `creation` (the only one that pages without a ceiling), `name` or `modified`. Ties can repeat or skip rows.',
				},
				order: {
					type: 'string',
					enum: ['desc', 'asc'],
					description: 'Direction of the sort: `desc` (default) or `asc`.',
				},
				joinedAfter: {
					type: 'string',
					description:
						'Only users who joined at or after this time, as an ISO 8601 date or time (such as `2026-01-31`) or epoch seconds. A time with no zone is UTC.',
				},
				joinedBefore: {
					type: 'string',
					description:
						'Only users who joined before this time, as an ISO 8601 date or time (such as `2026-01-31`) or epoch seconds. A time with no zone is UTC.',
				},
				reputationMin: {
					type: 'integer',
					minimum: 0,
					maximum: 1000000000,
					description:
						'Only users with at least this reputation. Needs `sort` of `reputation`.',
				},
				reputationMax: {
					type: 'integer',
					minimum: 0,
					maximum: 1000000000,
					description:
						'Only users with at most this reputation. Needs `sort` of `reputation`.',
				},
				include: {
					anyOf: [
						{ type: 'array', items: { type: 'string' } },
						{ type: 'string', minLength: 1 },
					],
					description: "`about` adds each user's profile text. Default: none.",
				},
				limit: {
					type: 'integer',
					minimum: 1,
					maximum: 100,
					description:
						'Up to this many rows per page, 1 to 100. Default: 30. A page can hold fewer than `limit` rows where rows share a creation second or a block of 100 rows ends. Follow `page.nextCursor` until `hasMore` is false.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 1024,
					description:
						'Cursor from `page.nextCursor` of the previous response. It only works with the same filters.',
				},
			},
			required: [],
		},
		output: {
			type: 'object',
			properties: {
				site: { type: 'string' },
				users: { type: 'array', items: { $ref: 'stackOverflow.User' } },
				page: {
					type: 'object',
					properties: {
						hasMore: { type: 'boolean' },
						nextCursor: { type: 'string', nullable: true },
					},
				},
				limitReached: {
					type: 'boolean',
					description:
						"True when the list stopped at the site's 25-page ceiling (2,500 rows, or 625 when the page carries text), or when a user's answer or comment list is too large for page-offset paging and has served its first 100 rows (25 when it carries…",
				},
			},
		},
	}),
};
export const stackOverflowDefinitions: Record<string, () => unknown> = {
	'stackOverflow.Answer': () => ({
		type: 'object',
		properties: {
			id: { type: 'integer' },
			questionId: { type: 'integer', nullable: true },
			questionTitle: {
				type: 'string',
				nullable: true,
				description:
					'Title of the question it answers, with HTML entities decoded.',
			},
			tags: {
				type: 'array',
				description:
					'Tags of the question it answers, filled when the answer is nested in its question; empty on answer lists, which do not carry them.',
				items: { type: 'string' },
			},
			url: { type: 'string', nullable: true },
			score: { type: 'integer', nullable: true },
			votes: {
				type: 'object',
				properties: {
					up: { type: 'integer', nullable: true },
					down: { type: 'integer', nullable: true },
				},
			},
			isAccepted: { type: 'boolean', nullable: true },
			createdAt: { type: 'string', nullable: true },
			lastActivityAt: { type: 'string', nullable: true },
			lastEditedAt: { type: 'string', nullable: true },
			communityWikiAt: { type: 'string', nullable: true },
			lockedAt: { type: 'string', nullable: true },
			author: { $ref: 'stackOverflow.Author' },
			lastEditor: { $ref: 'stackOverflow.Author', nullable: true },
			license: { type: 'string', nullable: true },
			commentCount: { type: 'integer', nullable: true },
			bountyAwarded: {
				type: 'object',
				nullable: true,
				properties: {
					amount: { type: 'integer', nullable: true },
					users: { type: 'array', items: { $ref: 'stackOverflow.Author' } },
				},
			},
			bodyHtml: { type: 'string', nullable: true },
			bodyMarkdown: {
				type: 'string',
				nullable: true,
				description:
					'Answer text as Markdown; null when bodies were not asked for.',
			},
			comments: {
				type: 'array',
				nullable: true,
				description:
					'Comments on the answer when asked for with `include=comments`; null otherwise.',
				items: { $ref: 'stackOverflow.Comment' },
			},
		},
	}),
	'stackOverflow.Author': () => ({
		type: 'object',
		properties: {
			id: { type: 'integer', nullable: true },
			accountId: { type: 'integer', nullable: true },
			name: { type: 'string', nullable: true },
			url: { type: 'string', nullable: true },
			imageUrl: { type: 'string', nullable: true },
			reputation: { type: 'integer', nullable: true },
			type: {
				type: 'string',
				nullable: true,
				enum: [
					'registered',
					'moderator',
					'unregistered',
					'does_not_exist',
					'team_admin',
					null,
				],
			},
			acceptRate: {
				type: 'integer',
				nullable: true,
				description:
					"Percent of the user's questions with an accepted answer; null when not shown.",
			},
		},
	}),
	'stackOverflow.Comment': () => ({
		type: 'object',
		properties: {
			id: { type: 'integer' },
			postId: { type: 'integer', nullable: true },
			postType: {
				type: 'string',
				nullable: true,
				enum: ['question', 'answer', null],
				description:
					'Whether the comment is on a question or an answer; null when not known.',
			},
			url: { type: 'string', nullable: true },
			score: { type: 'integer', nullable: true },
			edited: {
				type: 'boolean',
				nullable: true,
				description:
					'Whether the comment was edited. The flag comes from the route that returned the comment, so the same comment can differ between routes.',
			},
			createdAt: { type: 'string', nullable: true },
			author: { $ref: 'stackOverflow.Author' },
			replyTo: {
				$ref: 'stackOverflow.Author',
				nullable: true,
				description:
					'The user the comment is addressed to, when it is a reply. Null when the comment is not a reply; on the comments-by-post routes it is always null because those routes do not carry reply targets.',
			},
			isByPostAuthor: {
				type: 'boolean',
				nullable: true,
				description:
					"Whether the comment's author wrote the post it is on; null on lists that do not carry it.",
			},
			license: { type: 'string', nullable: true },
			bodyHtml: { type: 'string', nullable: true },
			bodyMarkdown: {
				type: 'string',
				nullable: true,
				description:
					'Comment text as Markdown; null on lists that do not carry it.',
			},
		},
	}),
	'stackOverflow.Question': () => ({
		type: 'object',
		properties: {
			id: { type: 'integer' },
			url: { type: 'string', nullable: true },
			title: { type: 'string', nullable: true },
			tags: { type: 'array', items: { type: 'string' } },
			score: { type: 'integer', nullable: true },
			votes: {
				type: 'object',
				properties: {
					up: { type: 'integer', nullable: true },
					down: { type: 'integer', nullable: true },
				},
			},
			viewCount: { type: 'integer', nullable: true },
			answerCount: { type: 'integer', nullable: true },
			commentCount: { type: 'integer', nullable: true },
			favoriteCount: { type: 'integer', nullable: true },
			isAnswered: { type: 'boolean', nullable: true },
			acceptedAnswerId: { type: 'integer', nullable: true },
			createdAt: { type: 'string', nullable: true },
			lastActivityAt: { type: 'string', nullable: true },
			lastEditedAt: { type: 'string', nullable: true },
			communityWikiAt: { type: 'string', nullable: true },
			protectedAt: { type: 'string', nullable: true },
			lockedAt: { type: 'string', nullable: true },
			closed: {
				type: 'object',
				nullable: true,
				properties: {
					at: { type: 'string', nullable: true },
					reason: { type: 'string', nullable: true },
					descriptionHtml: { type: 'string', nullable: true },
					byUsers: { type: 'array', items: { $ref: 'stackOverflow.Author' } },
					originalQuestions: {
						type: 'array',
						items: {
							type: 'object',
							properties: {
								id: { type: 'integer' },
								title: { type: 'string', nullable: true },
								answerCount: { type: 'integer', nullable: true },
								accepted: { type: 'boolean', nullable: true },
							},
						},
					},
				},
			},
			bounty: {
				type: 'object',
				nullable: true,
				properties: {
					amount: { type: 'integer', nullable: true },
					closesAt: { type: 'string', nullable: true },
					sponsor: { $ref: 'stackOverflow.Author', nullable: true },
				},
			},
			notice: {
				type: 'object',
				nullable: true,
				properties: {
					bodyHtml: { type: 'string', nullable: true },
					createdAt: { type: 'string', nullable: true },
					ownerUserId: { type: 'integer', nullable: true },
				},
			},
			author: { $ref: 'stackOverflow.Author' },
			lastEditor: { $ref: 'stackOverflow.Author', nullable: true },
			license: {
				type: 'string',
				nullable: true,
				description:
					'Content licence, e.g. `CC BY-SA 4.0`; null when the site does not say.',
			},
			migratedFrom: { type: 'string', nullable: true },
			migratedTo: { type: 'string', nullable: true },
			bodyHtml: {
				type: 'string',
				nullable: true,
				description:
					'Question text as HTML; null on lists that were not asked for bodies.',
			},
			bodyMarkdown: {
				type: 'string',
				nullable: true,
				description:
					'Question text as Markdown; null on lists that were not asked for bodies.',
			},
			answers: {
				type: 'array',
				nullable: true,
				description:
					'The answers when asked for with `include=answers`; null otherwise.',
				items: { $ref: 'stackOverflow.Answer' },
			},
			answersComplete: {
				type: 'boolean',
				nullable: true,
				description:
					'False when the list in `answers` has fewer answers than `answerCount` says the question has; null when answers were not asked for.',
			},
			comments: {
				type: 'array',
				nullable: true,
				description:
					'Comments on the question when asked for with `include=comments`; null otherwise.',
				items: { $ref: 'stackOverflow.Comment' },
			},
		},
	}),
	'stackOverflow.Tag': () => ({
		type: 'object',
		properties: {
			name: { type: 'string' },
			questionCount: { type: 'integer', nullable: true },
			hasSynonyms: { type: 'boolean', nullable: true },
			isModeratorOnly: { type: 'boolean', nullable: true },
			isRequired: { type: 'boolean', nullable: true },
			lastActivityAt: {
				type: 'string',
				nullable: true,
				description:
					'Last question activity under the tag, ISO 8601 UTC; null when the list does not carry it.',
			},
			synonyms: {
				type: 'array',
				description:
					'Other names that point at this tag; empty when none or when the list does not carry them.',
				items: { type: 'string' },
			},
		},
	}),
	'stackOverflow.User': () => ({
		type: 'object',
		properties: {
			id: { type: 'integer' },
			accountId: { type: 'integer', nullable: true },
			name: { type: 'string', nullable: true },
			url: { type: 'string', nullable: true },
			imageUrl: { type: 'string', nullable: true },
			type: {
				type: 'string',
				nullable: true,
				enum: [
					'registered',
					'moderator',
					'unregistered',
					'does_not_exist',
					'team_admin',
					null,
				],
			},
			reputation: { type: 'integer', nullable: true },
			reputationChange: {
				type: 'object',
				properties: {
					day: { type: 'integer', nullable: true },
					week: { type: 'integer', nullable: true },
					month: { type: 'integer', nullable: true },
					quarter: { type: 'integer', nullable: true },
					year: { type: 'integer', nullable: true },
				},
			},
			badges: {
				type: 'object',
				properties: {
					gold: { type: 'integer', nullable: true },
					silver: { type: 'integer', nullable: true },
					bronze: { type: 'integer', nullable: true },
				},
			},
			acceptRate: { type: 'integer', nullable: true },
			location: { type: 'string', nullable: true },
			websiteUrl: { type: 'string', nullable: true },
			aboutHtml: {
				type: 'string',
				nullable: true,
				description:
					'The profile text the user wrote, as HTML; null when empty or not asked for.',
			},
			joinedAt: { type: 'string', nullable: true },
			lastSeenAt: { type: 'string', nullable: true },
			lastModifiedAt: {
				type: 'string',
				nullable: true,
				description:
					'Last change to the profile, ISO 8601 UTC; null when not shown.',
			},
			questionCount: { type: 'integer', nullable: true },
			answerCount: { type: 'integer', nullable: true },
			profileViews: { type: 'integer', nullable: true },
			votesCast: {
				type: 'object',
				properties: {
					up: { type: 'integer', nullable: true },
					down: { type: 'integer', nullable: true },
				},
			},
			isEmployee: { type: 'boolean', nullable: true },
			collectives: {
				type: 'array',
				items: {
					type: 'object',
					properties: {
						slug: { type: 'string', nullable: true },
						name: { type: 'string', nullable: true },
						url: { type: 'string', nullable: true },
						description: { type: 'string', nullable: true },
						tags: { type: 'array', items: { type: 'string' } },
						role: { type: 'string', nullable: true },
					},
				},
			},
		},
	}),
};
