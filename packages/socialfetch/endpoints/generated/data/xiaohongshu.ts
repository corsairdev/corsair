// Generated from https://www.socialfetch.dev/openapi.json. Edit the generator, not this file.
// Built on first use, one entry at a time. `unknown`: TypeScript widens literals this
// large and then rejects them, so manifest.ts gives them their type and a test checks each.
export const xiaohongshuOperations: Record<string, () => unknown> = {
	'xiaohongshu.getNote': () => ({
		vendorId: 'xiaohongshu.note.get',
		method: 'GET',
		path: '/v1/xiaohongshu/notes/{noteId}',
		fields: [
			['noteId', 'path', 'noteId'],
			['xsecToken', 'query', 'xsecToken'],
		],
		input: {
			type: 'object',
			properties: {
				noteId: {
					anyOf: [
						{ type: 'string', minLength: 1, maxLength: 1024 },
						{ type: 'integer' },
					],
					description:
						"The note id, the 24 characters after `/explore/` or `/discovery/item/` in a note link, for example `68ad9c4b000000001b0339a6`. Most notes open only with the `xsec_token` of the link they were shared or listed with, so pass the whole note link (its token is read from it), the app's `xhslink.com` share link, or the id with `xsecToken`.",
				},
				xsecToken: {
					type: 'string',
					pattern: '^[A-Za-z0-9_\\-+/=]{16,256}$',
					description:
						"The `xsec_token` from the note's link (the value after `xsec_token=`). Needed for most notes: without it Xiaohongshu shows logged-out visitors only notes it currently promotes. Read from the link when you pass a whole note link as `noteId`.",
				},
			},
			required: ['noteId'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found'],
					description:
						'`not_found` when Xiaohongshu says the note, asked with its own `xsec_token` (from the link or `xsecToken`), is no longer available.',
				},
				note: {
					type: 'object',
					nullable: true,
					properties: {
						id: { type: 'string' },
						url: { type: 'string' },
						type: {
							type: 'string',
							nullable: true,
							enum: ['image', 'video', null],
						},
						title: { type: 'string', nullable: true },
						description: {
							type: 'string',
							nullable: true,
							description:
								"The note's text as plain text, with topics written `#name` and mentions `@name`.",
						},
						titleTranslation: {
							type: 'string',
							nullable: true,
							description:
								"The site's English translation of the title, when it has one.",
						},
						descriptionTranslation: {
							type: 'string',
							nullable: true,
							description:
								"The site's English translation of the text, when it has one.",
						},
						language: { type: 'string', nullable: true },
						createdAt: { type: 'string', nullable: true },
						updatedAt: { type: 'string', nullable: true },
						ipLocation: {
							type: 'string',
							nullable: true,
							description:
								'The region the site shows the note was posted from, when it shows one.',
						},
						topics: {
							type: 'array',
							items: {
								type: 'object',
								properties: {
									id: { type: 'string', nullable: true },
									name: { type: 'string' },
									nameTranslation: {
										type: 'string',
										nullable: true,
										description:
											"The site's English translation of the name, when it has one.",
									},
								},
							},
						},
						mentions: { type: 'array', items: { $ref: 'xiaohongshu.Mention' } },
						coverUrl: {
							type: 'string',
							nullable: true,
							description:
								'Cover image. A signed link that expires: download it, do not store it.',
						},
						images: {
							type: 'array',
							items: {
								type: 'object',
								properties: {
									url: {
										type: 'string',
										nullable: true,
										description:
											'The full-size image. A signed link that expires: download it, do not store it.',
									},
									previewUrl: { type: 'string', nullable: true },
									width: { type: 'integer', nullable: true },
									height: { type: 'integer', nullable: true },
									isLivePhoto: { type: 'boolean', nullable: true },
								},
							},
						},
						video: {
							type: 'object',
							nullable: true,
							properties: {
								url: {
									type: 'string',
									nullable: true,
									description:
										'The MP4 file. A signed link that expires: download it, do not store it.',
								},
								backupUrls: { type: 'array', items: { type: 'string' } },
								durationSeconds: { type: 'number', nullable: true },
								width: { type: 'integer', nullable: true },
								height: { type: 'integer', nullable: true },
								bitrate: { type: 'integer', nullable: true },
								sizeBytes: { type: 'integer', nullable: true },
							},
						},
						stats: {
							type: 'object',
							description:
								'Engagement counters as the site shows them. Counts of 10,000 and more are rounded by the site (`94.3K`).',
							properties: {
								likes: { type: 'integer', nullable: true },
								saves: { type: 'integer', nullable: true },
								comments: { type: 'integer', nullable: true },
								shares: { type: 'integer', nullable: true },
							},
						},
						author: { $ref: 'xiaohongshu.Mention', nullable: true },
					},
				},
			},
		},
	}),
	'xiaohongshu.getProfile': () => ({
		vendorId: 'xiaohongshu.profile.get',
		method: 'GET',
		path: '/v1/xiaohongshu/profiles/{profileId}',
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
						"The creator's profile id (Xiaohongshu's user id), the 24 characters after `/user/profile/` in a profile link, for example `5c4a8f94000000001003f8c1`. A whole profile link, or the app's `xhslink.com` share link, also works.",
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
						'`not_found` when no account has this user id, or the account was deleted.',
				},
				profile: {
					type: 'object',
					nullable: true,
					properties: {
						id: {
							type: 'string',
							description:
								'Xiaohongshu user id (the `profileId` the profile endpoints take), as in xiaohongshu.com/user/profile/{id}.',
						},
						redId: {
							type: 'string',
							nullable: true,
							description:
								'The account number the profile shows (its Xiaohongshu number). It does not open the profile: use `id`.',
						},
						url: { type: 'string' },
						displayName: { type: 'string', nullable: true },
						bio: { type: 'string', nullable: true },
						bioTranslation: { type: 'string', nullable: true },
						gender: {
							type: 'string',
							nullable: true,
							enum: ['male', 'female', null],
						},
						avatarUrl: { type: 'string', nullable: true },
						bannerUrl: { type: 'string', nullable: true },
						ipLocation: {
							type: 'string',
							nullable: true,
							description:
								'The region the site shows for the account, when it shows one.',
						},
						tags: {
							type: 'array',
							items: {
								type: 'object',
								properties: {
									type: {
										type: 'string',
										nullable: true,
										description:
											'The kind of tag: `info` (such as a star sign), `location`, `profession` and so on.',
									},
									name: { type: 'string' },
								},
							},
						},
						isVerified: { type: 'boolean', nullable: true },
						verifiedLabel: { type: 'string', nullable: true },
						isBanned: {
							type: 'boolean',
							nullable: true,
							description:
								'True when Xiaohongshu banned the account. It then shows no notes, so `stats` is null.',
						},
						stats: {
							type: 'object',
							nullable: true,
							description:
								"The site's counters; null for a banned account (`isBanned`). Logged out, the site shows followers only as a rounded band.",
							properties: {
								notes: { type: 'integer', nullable: true },
								likes: { type: 'integer', nullable: true },
								saves: { type: 'integer', nullable: true },
								followersAtLeast: {
									type: 'integer',
									nullable: true,
									description:
										'Followers, as the lower bound the site shows logged out (`10K+` reads 10000).',
								},
								followersLabel: { type: 'string', nullable: true },
								followingAtLeast: {
									type: 'integer',
									nullable: true,
									description:
										'Accounts it follows, as the lower bound the site shows logged out.',
								},
								followingLabel: { type: 'string', nullable: true },
							},
						},
					},
				},
			},
		},
	}),
	'xiaohongshu.listNoteComments': () => ({
		vendorId: 'xiaohongshu.note.comments.list',
		method: 'GET',
		path: '/v1/xiaohongshu/notes/{noteId}/comments',
		fields: [
			['noteId', 'path', 'noteId'],
			['xsecToken', 'query', 'xsecToken'],
			['labels', 'query', 'labels'],
		],
		input: {
			type: 'object',
			properties: {
				noteId: {
					anyOf: [
						{ type: 'string', minLength: 1, maxLength: 1024 },
						{ type: 'integer' },
					],
					description:
						"The note id, the 24 characters after `/explore/` or `/discovery/item/` in a note link, for example `68ad9c4b000000001b0339a6`. Most notes open only with the `xsec_token` of the link they were shared or listed with, so pass the whole note link (its token is read from it), the app's `xhslink.com` share link, or the id with `xsecToken`.",
				},
				xsecToken: {
					type: 'string',
					pattern: '^[A-Za-z0-9_\\-+/=]{16,256}$',
					description:
						"The `xsec_token` from the note's link (the value after `xsec_token=`). Needed for most notes: without it Xiaohongshu shows logged-out visitors only notes it currently promotes. Read from the link when you pass a whole note link as `noteId`.",
				},
				labels: {
					type: 'boolean',
					description:
						'Free AI labels on each row of the list, on by default. Each row gets `labels`: `question`, `complaint`, `purchaseIntent` and `sponsored` (true or false) and `sentiment` (`positive`, `neutral` or `negative`). Labels are model estimates and are never charged. Labels already made come back at once; the answer waits up to 0.7 seconds for new ones, and a row not labelled by then has `labels: null` and is labelled for your next call. Pass `true` to wait up to 2.5 seconds, or `false` to leave them out.',
				},
			},
			required: ['noteId'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found'],
					description:
						"`found` when the comments were read. Xiaohongshu's mobile page answers a deleted note and a token it will not take (another note's, mistyped or cut short) alike, so a note it will not show, deleted or not, answers 400 `bad_request` with…",
				},
				noteId: { type: 'string' },
				commentCount: { type: 'integer', nullable: true },
				comments: {
					type: 'array',
					description:
						'The top comments the note shows logged out (up to 5), each with its first replies. `page.total` counts every top-level comment.',
					items: {
						type: 'object',
						properties: {
							id: { type: 'string' },
							text: { type: 'string', nullable: true },
							textTranslation: { type: 'string', nullable: true },
							language: { type: 'string', nullable: true },
							createdAt: { type: 'string', nullable: true },
							ipLocation: { type: 'string', nullable: true },
							likes: { type: 'integer', nullable: true },
							imageUrls: { type: 'array', items: { type: 'string' } },
							replyToCommentId: { type: 'string', nullable: true },
							author: { $ref: 'xiaohongshu.Mention', nullable: true },
							replyCount: { type: 'integer', nullable: true },
							replies: {
								type: 'array',
								description:
									'The first replies, as the site shows them logged out (up to 3). `replyCount` says how many there are.',
								items: {
									type: 'object',
									properties: {
										id: { type: 'string' },
										text: { type: 'string', nullable: true },
										textTranslation: { type: 'string', nullable: true },
										language: { type: 'string', nullable: true },
										createdAt: { type: 'string', nullable: true },
										ipLocation: { type: 'string', nullable: true },
										likes: { type: 'integer', nullable: true },
										imageUrls: { type: 'array', items: { type: 'string' } },
										replyToCommentId: { type: 'string', nullable: true },
										author: { $ref: 'xiaohongshu.Mention', nullable: true },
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
				page: {
					$ref: 'xiaohongshu.Page',
					description:
						'Pagination state. Xiaohongshu shows logged-out visitors one page, so there is never a next page.',
				},
			},
		},
	}),
	'xiaohongshu.listProfileNotes': () => ({
		vendorId: 'xiaohongshu.profile.notes.list',
		method: 'GET',
		path: '/v1/xiaohongshu/profiles/{profileId}/notes',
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
						"The creator's profile id (Xiaohongshu's user id), the 24 characters after `/user/profile/` in a profile link, for example `5c4a8f94000000001003f8c1`. A whole profile link, or the app's `xhslink.com` share link, also works.",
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
						'`not_found` when no account has this user id, or the account was deleted.',
				},
				profile: {
					type: 'object',
					nullable: true,
					properties: {
						id: {
							type: 'string',
							description:
								'Xiaohongshu user id, the same on every endpoint: pass it as `profileId` to the profile endpoints.',
						},
						displayName: { type: 'string', nullable: true },
						avatarUrl: { type: 'string', nullable: true },
						url: { type: 'string' },
						isBanned: {
							type: 'boolean',
							nullable: true,
							description:
								'True when Xiaohongshu banned the account. It then shows no notes, so the list is empty.',
						},
					},
				},
				notes: {
					type: 'array',
					description:
						'The notes the profile shows logged out, newest first with pinned notes on top: about 30. `page.truncated` says whether the creator has more.',
					items: {
						type: 'object',
						properties: {
							id: {
								type: 'string',
								nullable: true,
								description:
									'Note id. Xiaohongshu hides it in creator lists for logged-out visitors, so it is null on every row except the last, whose id the page carries.',
							},
							url: { type: 'string', nullable: true },
							title: { type: 'string', nullable: true },
							titleTranslation: {
								type: 'string',
								nullable: true,
								description:
									"The site's English translation of the title, when it has one.",
							},
							type: {
								type: 'string',
								nullable: true,
								enum: ['image', 'video', null],
							},
							createdAt: { type: 'string', nullable: true },
							coverUrl: {
								type: 'string',
								nullable: true,
								description:
									'Cover image. A signed link that expires: download it, do not store it.',
							},
							coverWidth: { type: 'integer', nullable: true },
							coverHeight: { type: 'integer', nullable: true },
							isPinned: { type: 'boolean', nullable: true },
							stats: {
								type: 'object',
								properties: {
									likes: {
										type: 'integer',
										nullable: true,
										description:
											'Likes, as the site shows them (rounded from 10,000: `94.3K`).',
									},
								},
							},
							author: { $ref: 'xiaohongshu.Mention', nullable: true },
						},
					},
				},
				page: {
					$ref: 'xiaohongshu.Page',
					description:
						'Pagination state. Xiaohongshu shows logged-out visitors one page, so there is never a next page.',
				},
			},
		},
	}),
};
export const xiaohongshuDefinitions: Record<string, () => unknown> = {
	'xiaohongshu.Mention': () => ({
		type: 'object',
		properties: {
			id: {
				type: 'string',
				description:
					'Xiaohongshu user id, the same on every endpoint: pass it as `profileId` to the profile endpoints.',
			},
			displayName: { type: 'string', nullable: true },
			avatarUrl: { type: 'string', nullable: true },
			url: { type: 'string' },
		},
	}),
	'xiaohongshu.Page': () => ({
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
					'True when the item has more rows than the site shows logged out: the list stops here before its end.',
			},
			total: { type: 'integer', nullable: true },
		},
	}),
};
