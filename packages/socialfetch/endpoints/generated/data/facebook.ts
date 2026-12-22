// Generated from https://www.socialfetch.dev/openapi.json. Edit the generator, not this file.
// Built on first use, one entry at a time. `unknown`: TypeScript widens literals this
// large and then rejects them, so manifest.ts gives them their type and a test checks each.
export const facebookOperations: Record<string, () => unknown> = {
	'facebook.getAdLibraryAd': () => ({
		vendorId: 'facebook.adLibrary.ad.get',
		method: 'GET',
		path: '/v1/facebook/ad-library/ads',
		fields: [
			['adId', 'query', 'adId'],
			['url', 'query', 'url'],
			['includeTranscript', 'query', 'includeTranscript'],
			['trim', 'query', 'trim'],
		],
		input: {
			type: 'object',
			properties: {
				adId: {
					anyOf: [
						{ type: 'string', minLength: 1, maxLength: 4096 },
						{ type: 'integer' },
					],
					description: 'Facebook Ad Library archive id for the ad.',
				},
				url: {
					type: 'string',
					minLength: 1,
					maxLength: 4096,
					description: 'Public Facebook Ad Library URL for the ad.',
				},
				includeTranscript: {
					type: 'boolean',
					description:
						'When true, includes a plain-text transcript when available for the ad video.',
				},
				trim: {
					type: 'boolean',
					description:
						'When true, requests a smaller payload before normalization.',
				},
			},
			required: [],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				ad: { $ref: 'facebook.Ad', nullable: true },
				transcript: {
					type: 'string',
					nullable: true,
					description:
						'Plain transcript text when requested and available. May be null when speech is not detected, the video exceeds supported length, or transcription is otherwise unavailable.',
				},
			},
		},
	}),
	'facebook.getAlbumPhotos': () => ({
		vendorId: 'facebook.album.photos.list',
		method: 'GET',
		path: '/v1/facebook/albums/photos',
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
						"Public Facebook album URL, such as `https://www.facebook.com/media/set/?set=a.416660999829282&type=3`, or the album's id (`416660999829282`) as `facebook.getProfileAlbums` returns it.",
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 4096,
					description:
						'Opaque pagination cursor from a previous response for the same album.',
				},
			},
			required: ['url'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found'],
					description:
						"Whether the album resolved. `found` may still carry an empty `photos` list for an empty album. `not_found` = no album with that id is shown to signed-out visitors (it doesn't exist, was deleted, or isn't public).",
				},
				albumId: { type: 'string', nullable: true },
				photos: {
					type: 'array',
					description:
						"Photos in the album's own order (newest first unless the owner reordered it), up to 8 a page. Videos in an album aren't listed. Empty for an empty album or one that wasn't found.",
					items: {
						type: 'object',
						description:
							"A photo in a public Facebook album. Facebook doesn't show signed-out visitors an album photo's date in the album itself.",
						properties: {
							id: { type: 'string' },
							url: { type: 'string' },
							imageUrl: {
								type: 'string',
								nullable: true,
								description:
									'Source-platform CDN URL for the photo, a rendition up to 960 pixels tall. It can expire or be rejected outside the original retrieval context; it is not a SocialFetch-hosted asset. Null when no usable URL is available.',
							},
							width: { type: 'integer', nullable: true },
							height: { type: 'integer', nullable: true },
							accessibilityCaption: {
								type: 'string',
								nullable: true,
								description:
									"Facebook's description of the image (alt text) when available.",
							},
						},
					},
				},
				page: { $ref: 'facebook.Page2' },
			},
		},
	}),
	'facebook.getEvent': () => ({
		vendorId: 'facebook.event.get',
		method: 'GET',
		path: '/v1/facebook/events/details',
		fields: [
			['eventId', 'query', 'eventId'],
			['url', 'query', 'url'],
		],
		input: {
			type: 'object',
			properties: {
				eventId: {
					anyOf: [
						{ type: 'string', minLength: 1, maxLength: 256 },
						{ type: 'integer' },
					],
					description:
						'Facebook event id when you have it instead of a full URL.',
				},
				url: {
					type: 'string',
					minLength: 1,
					maxLength: 4096,
					description: 'Public Facebook event URL.',
				},
			},
			required: [],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'unavailable', 'not_found'],
				},
				event: {
					type: 'object',
					nullable: true,
					properties: {
						platform: { type: 'string', enum: ['facebook'] },
						eventId: { type: 'string' },
						url: { type: 'string' },
						name: { type: 'string' },
						coverPhotoUrl: { type: 'string', nullable: true },
						isOnline: { type: 'boolean' },
						isPast: { type: 'boolean' },
						kind: {
							type: 'string',
							nullable: true,
							description:
								'Event visibility kind when available (for example public or private).',
						},
						dayTimeSentence: { type: 'string', nullable: true },
						startAt: { type: 'string', nullable: true },
						description: { type: 'string', nullable: true },
						category: { type: 'string', nullable: true },
						categories: { type: 'array', items: { type: 'string' } },
						privacy: { type: 'string', nullable: true },
						isCanceled: { type: 'boolean' },
						hostContextText: { type: 'string', nullable: true },
						rsvpStyle: { type: 'string', nullable: true },
					},
				},
				schedule: {
					type: 'object',
					nullable: true,
					properties: {
						startAt: { type: 'string', nullable: true },
						endAt: { type: 'string', nullable: true },
						timeText: { type: 'string', nullable: true },
						duration: { type: 'string', nullable: true },
						dayTimeSentence: { type: 'string', nullable: true },
						startTimeFormatted: { type: 'string', nullable: true },
					},
				},
				location: {
					type: 'object',
					nullable: true,
					properties: {
						name: { type: 'string', nullable: true },
						address: { type: 'string', nullable: true },
						city: { type: 'string', nullable: true },
						cityId: { type: 'string', nullable: true },
						latitude: { type: 'number', nullable: true },
						longitude: { type: 'number', nullable: true },
						place: {
							type: 'object',
							nullable: true,
							properties: {
								id: { type: 'string', nullable: true },
								name: { type: 'string', nullable: true },
							},
						},
					},
				},
				attendance: {
					type: 'object',
					nullable: true,
					properties: {
						interestedCount: { type: 'integer', nullable: true },
						goingCount: { type: 'integer', nullable: true },
						attendanceCount: { type: 'integer', nullable: true },
						canViewMembers: { type: 'boolean', nullable: true },
					},
				},
				tickets: {
					type: 'object',
					nullable: true,
					properties: {
						price: { type: 'string', nullable: true },
						url: { type: 'string', nullable: true },
						source: { type: 'string', nullable: true },
						provider: { type: 'string', nullable: true },
					},
				},
				hosts: { type: 'array', items: { $ref: 'facebook.Host' } },
				creator: { $ref: 'facebook.Host', nullable: true },
			},
		},
	}),
	'facebook.getGroup': () => ({
		vendorId: 'facebook.group.get',
		method: 'GET',
		path: '/v1/facebook/groups',
		fields: [
			['url', 'query', 'url'],
			['groupId', 'query', 'groupId'],
		],
		input: {
			type: 'object',
			properties: {
				url: {
					type: 'string',
					minLength: 1,
					maxLength: 4096,
					description: 'Public Facebook group URL.',
				},
				groupId: {
					anyOf: [
						{ type: 'string', minLength: 1, maxLength: 256, pattern: '^\\d+$' },
						{ type: 'integer' },
					],
					description:
						'Numeric Facebook group id when you have it instead of a full URL.',
				},
			},
			required: [],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'private', 'not_found'],
				},
				group: {
					type: 'object',
					nullable: true,
					properties: {
						platform: { type: 'string', enum: ['facebook'] },
						id: { type: 'string' },
						url: { type: 'string' },
						name: { type: 'string', nullable: true },
						description: { type: 'string', nullable: true },
						createdAt: { type: 'string', nullable: true },
						historySummary: { type: 'string', nullable: true },
						privacy: {
							type: 'object',
							properties: {
								label: { type: 'string', nullable: true },
								description: { type: 'string', nullable: true },
							},
						},
						visibility: {
							type: 'object',
							properties: {
								label: { type: 'string', nullable: true },
								description: { type: 'string', nullable: true },
							},
						},
						categories: {
							type: 'array',
							items: {
								type: 'object',
								properties: {
									id: { type: 'string', nullable: true },
									name: { type: 'string' },
								},
							},
						},
						memberCount: { type: 'integer', nullable: true },
						administratorCount: { type: 'integer', nullable: true },
						moderatorCount: { type: 'integer', nullable: true },
						administrators: {
							type: 'array',
							items: { $ref: 'facebook.Administrator' },
						},
						moderators: {
							type: 'array',
							items: { $ref: 'facebook.Administrator' },
						},
						activity: {
							type: 'object',
							properties: {
								postsLastDay: { type: 'integer', nullable: true },
								postsLastMonth: { type: 'integer', nullable: true },
								newMembersText: { type: 'string', nullable: true },
							},
						},
						rules: {
							type: 'array',
							items: {
								type: 'object',
								properties: {
									id: { type: 'string', nullable: true },
									title: { type: 'string' },
									description: { type: 'string', nullable: true },
								},
							},
						},
					},
				},
			},
		},
	}),
	'facebook.getMarketplaceItem': () => ({
		vendorId: 'facebook.marketplace.item.get',
		method: 'GET',
		path: '/v1/facebook/marketplace/items',
		fields: [
			['itemId', 'query', 'itemId'],
			['url', 'query', 'url'],
		],
		input: {
			type: 'object',
			properties: {
				itemId: {
					anyOf: [
						{ type: 'string', minLength: 1, maxLength: 256 },
						{ type: 'integer' },
					],
					description:
						'Facebook Marketplace item identifier. Provide this instead of url when you already know the item id.',
				},
				url: {
					type: 'string',
					minLength: 1,
					maxLength: 4096,
					description: 'Public Facebook Marketplace item URL.',
				},
			},
			required: [],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				item: {
					type: 'object',
					nullable: true,
					properties: {
						platform: { type: 'string', enum: ['facebook'] },
						itemId: { type: 'string' },
						url: { type: 'string' },
						title: { type: 'string' },
						description: { type: 'string', nullable: true },
						createdAt: { type: 'string', nullable: true },
						categoryId: { type: 'string', nullable: true },
						shareUrl: { type: 'string', nullable: true },
					},
				},
				price: {
					type: 'object',
					nullable: true,
					properties: {
						formatted: { type: 'string', nullable: true },
						amount: { type: 'number', nullable: true },
						amountMinor: {
							type: 'integer',
							nullable: true,
							description:
								'Price amount in minor currency units (for example cents) when available.',
						},
						currency: { type: 'string', nullable: true },
						strikethroughFormatted: { type: 'string', nullable: true },
						strikethroughAmount: { type: 'number', nullable: true },
						strikethroughAmountMinor: {
							type: 'integer',
							nullable: true,
							description:
								'Strikethrough amount in minor currency units when available.',
						},
						strikethroughCurrency: { type: 'string', nullable: true },
					},
				},
				location: {
					type: 'object',
					nullable: true,
					properties: {
						text: { type: 'string', nullable: true },
						latitude: { type: 'number', nullable: true },
						longitude: { type: 'number', nullable: true },
					},
				},
				attributes: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							name: { type: 'string' },
							value: { type: 'string', nullable: true },
							label: { type: 'string', nullable: true },
						},
					},
				},
				photos: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							photoId: { type: 'string' },
							url: { type: 'string' },
							width: { type: 'integer', nullable: true },
							height: { type: 'integer', nullable: true },
							accessibilityCaption: { type: 'string', nullable: true },
						},
					},
				},
				seller: {
					type: 'object',
					nullable: true,
					properties: {
						sellerId: { type: 'string' },
						name: { type: 'string', nullable: true },
						profileUrl: { type: 'string', nullable: true },
						avatarUrl: { type: 'string', nullable: true },
						rating: { type: 'number', nullable: true },
						ratingCount: { type: 'integer', nullable: true },
						joinedAt: { type: 'string', nullable: true },
					},
				},
				availability: {
					type: 'object',
					nullable: true,
					properties: {
						hidden: { type: 'boolean' },
						live: { type: 'boolean' },
						pending: { type: 'boolean' },
						sold: { type: 'boolean' },
						viewerSeller: { type: 'boolean' },
						shippingOffered: { type: 'boolean' },
						buyNowEnabled: { type: 'boolean' },
						messagingEnabled: { type: 'boolean' },
					},
				},
				deliveryTypes: { type: 'array', items: { type: 'string' } },
			},
		},
	}),
	'facebook.getPageReviews': () => ({
		vendorId: 'facebook.profile.reviews.list',
		method: 'GET',
		path: '/v1/facebook/profiles/reviews',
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
						'Public Facebook Page URL, such as `https://www.facebook.com/katzsdeli`. A bare handle (`katzsdeli`) or a numeric Page id also works.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 4096,
					description:
						'Opaque pagination cursor from a previous response for the same `url`.',
				},
			},
			required: ['url'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'restricted', 'not_found'],
					description:
						'Whether the Page resolved. `found` may still carry an empty `reviews` list: check `reviewsEnabled`. `restricted` = the Page is age-restricted, so Facebook hides it from signed-out visitors; the list is empty.',
				},
				pageId: { type: 'string', nullable: true },
				pageName: { type: 'string', nullable: true },
				reviewsEnabled: {
					type: 'boolean',
					nullable: true,
					description:
						"`false` when the Page shows no reviews tab: its owner turned reviews off, or it isn't a business Page. The list is then empty. Null when the Page wasn't found or is restricted.",
				},
				summary: {
					type: 'object',
					nullable: true,
					description:
						"The Page's overall rating, on the first page of results. Null on later pages and when Facebook shows none.",
					properties: {
						text: {
							type: 'string',
							description:
								'The summary as Facebook shows it, such as `98% recommend (52,445 reviews)`.',
						},
						recommendPercent: {
							type: 'integer',
							nullable: true,
							description:
								'Share of reviewers who recommend the Page, 0 to 100. Null when Facebook shows no rating yet (`Not yet rated`).',
						},
						reviewCount: { type: 'integer', nullable: true },
					},
				},
				reviews: {
					type: 'array',
					description:
						"Reviews in the order Facebook shows them, a few per page. Empty when the Page has none, has reviews turned off, or wasn't found.",
					items: {
						type: 'object',
						properties: {
							id: { type: 'string' },
							url: { type: 'string', nullable: true },
							author: {
								type: 'object',
								nullable: true,
								properties: {
									id: { type: 'string', nullable: true },
									name: { type: 'string', nullable: true },
									url: { type: 'string', nullable: true },
								},
							},
							recommends: {
								type: 'boolean',
								nullable: true,
								description:
									"`true` when the reviewer recommends the Page, `false` when they don't. Null when the review states neither.",
							},
							text: { type: 'string', nullable: true },
							tags: {
								type: 'array',
								description:
									'Tags the reviewer picked, such as `Great breakfast` or `Free Wi-Fi`. Empty when none.',
								items: { type: 'string' },
							},
							createdAt: { type: 'string', nullable: true },
							reactionCount: { type: 'integer', nullable: true },
							commentCount: { type: 'integer', nullable: true },
							shareCount: { type: 'integer', nullable: true },
							photos: {
								type: 'array',
								items: {
									type: 'object',
									properties: {
										id: { type: 'string' },
										url: { type: 'string', nullable: true },
										imageUrl: {
											type: 'string',
											nullable: true,
											description:
												'Source-platform CDN URL for the image. It can expire or be rejected outside the original retrieval context; it is not a SocialFetch-hosted asset. Null when no usable URL is available.',
										},
										width: { type: 'integer', nullable: true },
										height: { type: 'integer', nullable: true },
										description: {
											type: 'string',
											nullable: true,
											description:
												"Facebook's description of the image (alt text) when available.",
										},
									},
								},
							},
						},
					},
				},
				page: { $ref: 'facebook.Page2' },
			},
		},
	}),
	'facebook.getPost': () => ({
		vendorId: 'facebook.post.get',
		method: 'GET',
		path: '/v1/facebook/posts',
		fields: [
			['url', 'query', 'url'],
			['includeComments', 'query', 'includeComments'],
			['includeTranscript', 'query', 'includeTranscript'],
		],
		input: {
			type: 'object',
			properties: {
				url: {
					type: 'string',
					minLength: 1,
					maxLength: 4096,
					description: 'Public permalink to the Facebook post or reel.',
				},
				includeComments: {
					type: 'boolean',
					description:
						'When true, includes a sample of top-level comments when available.',
				},
				includeTranscript: {
					type: 'boolean',
					description:
						'When true, includes a plain-text transcript when available for the video.',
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
						platform: { type: 'string', enum: ['facebook'] },
						postId: { type: 'string' },
						url: { type: 'string' },
						description: { type: 'string', nullable: true },
						publishedAt: { type: 'string', nullable: true },
						isPaidPartnership: {
							type: 'boolean',
							nullable: true,
							description:
								'Whether the post is labelled as a paid partnership. Null or omitted when Facebook does not say.',
						},
						sharedPostId: {
							type: 'string',
							nullable: true,
							description:
								'Id of the post this one shares, when Facebook exposes it. Null does not prove the post is not a share.',
						},
						sharedPostUrl: {
							type: 'string',
							nullable: true,
							description:
								'URL of the post this one shares, when Facebook exposes it. Null does not prove the post is not a share.',
						},
						feedbackId: {
							type: 'string',
							nullable: true,
							description:
								'Opaque feedback identifier when exposed by the platform; may be used for related lookups.',
						},
						linkAttachment: {
							$ref: 'facebook.LinkAttachment',
							nullable: true,
							description:
								'Link preview for posts that share an external link. Null when the post has no link attachment.',
						},
					},
				},
				author: {
					type: 'object',
					nullable: true,
					properties: {
						name: { type: 'string' },
						profileUrl: {
							type: 'string',
							nullable: true,
							description:
								'Public profile URL for the author when available; null when not exposed (e.g. some group posts).',
						},
						avatarUrl: { type: 'string', nullable: true },
						platformUserId: { type: 'string' },
						verified: { type: 'boolean' },
					},
				},
				metrics: {
					type: 'object',
					nullable: true,
					properties: {
						likes: { type: 'integer', nullable: true },
						comments: { type: 'integer', nullable: true },
						shares: { type: 'integer', nullable: true },
						views: { type: 'integer', nullable: true },
						reactions: {
							type: 'object',
							nullable: true,
							additionalProperties: { type: 'integer' },
							description:
								'Per-category reaction totals for the post when exposed by the platform.',
						},
					},
				},
				media: {
					type: 'object',
					nullable: true,
					properties: {
						thumbnailUrl: { type: 'string', nullable: true },
						imageUrl: {
							type: 'string',
							nullable: true,
							description:
								'Source-platform CDN URL for the primary image when the post is image-based. It can expire or be rejected outside the original retrieval context; it is not a SocialFetch-hosted asset.',
						},
						imageUrls: {
							type: 'array',
							nullable: true,
							description:
								'Source-platform CDN gallery image URLs when the post includes multiple images. Each URL can expire or be rejected outside the original retrieval context; they are not SocialFetch-hosted assets. Null when no gallery is available.',
							items: { type: 'string' },
						},
						videoUrl: { type: 'string', nullable: true },
						videoHdUrl: { type: 'string', nullable: true },
						durationSec: { type: 'number', nullable: true },
						width: { type: 'integer', nullable: true },
						height: { type: 'integer', nullable: true },
						captionsUrl: { type: 'string', nullable: true },
					},
				},
				music: {
					type: 'object',
					nullable: true,
					properties: {
						trackTitle: { type: 'string', nullable: true },
						albumArtUrl: { type: 'string', nullable: true },
						musicId: { type: 'string' },
						type: { type: 'string' },
					},
				},
				comments: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							commentId: { type: 'string' },
							text: { type: 'string', nullable: true },
							createdAt: { type: 'string', nullable: true },
							replyCount: { type: 'integer' },
							reactionCount: { type: 'integer' },
							authorName: { type: 'string' },
							authorPlatformUserId: { type: 'string' },
							authorAvatarUrl: { type: 'string', nullable: true },
							reactions: {
								type: 'object',
								nullable: true,
								additionalProperties: { type: 'integer' },
								description:
									'Per-category reaction totals on the comment when exposed by the platform.',
							},
						},
					},
				},
				transcript: { type: 'string', nullable: true },
			},
		},
	}),
	'facebook.getPostCommentReplies': () => ({
		vendorId: 'facebook.post.comments.replies.list',
		method: 'GET',
		path: '/v1/facebook/posts/comments/replies',
		fields: [
			['cursor', 'query', 'cursor'],
			['labels', 'query', 'labels'],
		],
		input: {
			type: 'object',
			properties: {
				cursor: {
					type: 'string',
					minLength: 1,
					description:
						'Comment `repliesCursor` from post comments, or `page.nextCursor` to paginate replies.',
				},
				labels: {
					type: 'boolean',
					description:
						'Free AI labels on each row of the list, on by default. Each row gets `labels`: `question`, `complaint`, `purchaseIntent` and `sponsored` (true or false) and `sentiment` (`positive`, `neutral` or `negative`). Labels are model estimates and are never charged. Labels already made come back at once; the answer waits up to 0.7 seconds for new ones, and a row not labelled by then has `labels: null` and is labelled for your next call. Pass `true` to wait up to 2.5 seconds, or `false` to leave them out.',
				},
			},
			required: ['cursor'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found'],
					description:
						'Whether the parent comment thread was resolved for this request.',
				},
				replies: {
					type: 'array',
					description:
						'Replies returned for this page. May be empty when `lookupStatus` is `found` and no replies are returned, or when `lookupStatus` is `not_found`.',
					items: {
						type: 'object',
						properties: {
							id: { type: 'string' },
							text: { type: 'string' },
							createdAt: { type: 'string' },
							replyCount: { type: 'integer' },
							reactionCount: { type: 'integer' },
							reactions: {
								type: 'object',
								nullable: true,
								additionalProperties: { type: 'integer' },
								description:
									'Reaction totals by type (like, love, care, haha, wow, sad, anger) when available.',
							},
							attachments: {
								type: 'array',
								description:
									'Photos, stickers, GIFs, videos and links attached to the reply. Empty when there are none.',
								items: { $ref: 'facebook.Attachment' },
							},
							repliesCursor: { type: 'string', nullable: true },
							author: { $ref: 'facebook.Author' },
							labels: {
								$ref: 'facebook.Label',
								nullable: true,
								description:
									"Free AI labels for this row, estimated by a model. `null` when the row couldn't be labelled in time (it's usually labelled by your next call); absent when labels are off.",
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
	'facebook.getPostComments': () => ({
		vendorId: 'facebook.post.comments.list',
		method: 'GET',
		path: '/v1/facebook/posts/comments',
		fields: [
			['url', 'query', 'url'],
			['cursor', 'query', 'cursor'],
			['feedbackId', 'query', 'feedbackId'],
			['labels', 'query', 'labels'],
		],
		input: {
			type: 'object',
			properties: {
				url: {
					type: 'string',
					minLength: 1,
					maxLength: 4096,
					description:
						'Link to the Facebook post or reel whose comments should be listed.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					description:
						'Opaque cursor from a previous response to fetch the next page.',
				},
				feedbackId: {
					anyOf: [{ type: 'string', minLength: 1 }, { type: 'integer' }],
					description:
						'Optional Facebook feedback identifier for the target post; when available it can improve lookup performance.',
				},
				labels: {
					type: 'boolean',
					description:
						'Free AI labels on each row of the list, on by default. Each row gets `labels`: `question`, `complaint`, `purchaseIntent` and `sponsored` (true or false) and `sentiment` (`positive`, `neutral` or `negative`). Labels are model estimates and are never charged. Labels already made come back at once; the answer waits up to 0.7 seconds for new ones, and a row not labelled by then has `labels: null` and is labelled for your next call. Pass `true` to wait up to 2.5 seconds, or `false` to leave them out.',
				},
			},
			required: [],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				comments: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							id: { type: 'string' },
							text: { type: 'string' },
							createdAt: { type: 'string' },
							replyCount: { type: 'integer' },
							reactionCount: { type: 'integer' },
							reactions: {
								type: 'object',
								nullable: true,
								additionalProperties: { type: 'integer' },
								description:
									'Reaction totals by type (like, love, care, haha, wow, sad, anger) when available.',
							},
							attachments: {
								type: 'array',
								description:
									'Photos, stickers, GIFs, videos and links attached to the comment. Empty when there are none.',
								items: { $ref: 'facebook.Attachment' },
							},
							repliesCursor: { type: 'string', nullable: true },
							author: { $ref: 'facebook.Author' },
							labels: {
								$ref: 'facebook.Label',
								nullable: true,
								description:
									"Free AI labels for this row, estimated by a model. `null` when the row couldn't be labelled in time (it's usually labelled by your next call); absent when labels are off.",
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
	'facebook.getPostTranscript': () => ({
		vendorId: 'facebook.post.transcript.get',
		method: 'GET',
		path: '/v1/facebook/posts/transcript',
		fields: [
			['url', 'query', 'url'],
			['allowLongTranscription', 'query', 'allowLongTranscription'],
		],
		input: {
			type: 'object',
			properties: {
				url: {
					type: 'string',
					minLength: 1,
					maxLength: 4096,
					description:
						'Link to the Facebook post or reel whose transcript should be returned.',
				},
				allowLongTranscription: {
					type: 'boolean',
					description:
						'Lifts the 2-minute limit on AI transcription. A transcript then costs 10 credits per started minute of video, short clips included (plus the base 1), billed up to 60 minutes; a video with no transcript stays at the base price. Long videos can take a minute or more.',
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
				post: {
					type: 'object',
					nullable: true,
					description:
						'Post or reel identity when the lookup resolved; otherwise null.',
					properties: {
						url: {
							type: 'string',
							description:
								'Public URL of the Facebook post or reel that was requested (same as the lookup input).',
						},
					},
				},
				transcript: {
					type: 'string',
					nullable: true,
					description:
						'Plain transcript text when available. May be null when speech is not detected, the video exceeds supported length, or transcription is otherwise unavailable.',
				},
			},
		},
	}),
	'facebook.getProfile': () => ({
		vendorId: 'facebook.profile.get',
		method: 'GET',
		path: '/v1/facebook/profiles',
		fields: [
			['url', 'query', 'url'],
			['includeBusinessHours', 'query', 'includeBusinessHours'],
		],
		input: {
			type: 'object',
			properties: {
				url: {
					type: 'string',
					minLength: 1,
					maxLength: 4096,
					description:
						'Facebook public profile or Page URL to look up, such as `https://www.facebook.com/nasa`. A bare username (`nasa` or `@nasa`) works too.',
				},
				includeBusinessHours: {
					type: 'boolean',
					description:
						'Optional: include structured business hours in the response when available.',
				},
			},
			required: ['url'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'private', 'restricted', 'not_found'],
				},
				profile: {
					type: 'object',
					nullable: true,
					properties: {
						platform: { type: 'string', enum: ['facebook'] },
						profileType: {
							type: 'string',
							enum: ['person', 'business'],
							description:
								'Whether the lookup resolved to a personal profile or business page.',
						},
						displayName: { type: 'string', nullable: true },
						profileUrl: { type: 'string' },
						avatarUrl: { type: 'string', nullable: true },
						coverImageUrl: { type: 'string', nullable: true },
						platformUserId: { type: 'string' },
						gender: {
							type: 'string',
							nullable: true,
							enum: ['female', 'male', 'unknown', null],
						},
						isVerified: {
							type: 'boolean',
							description:
								'Whether Facebook displays a verified badge on the profile header, when read in-house. Left out when unavailable or on fallback answers.',
						},
						currentCity: {
							type: 'string',
							description:
								"Current city listed on the profile (for example `Palo Alto, California`), when public and read from a professional-mode profile's intro or a personal profile's About sections. Left out when not shown or on fallback answers.",
						},
						hometown: {
							type: 'string',
							description:
								"Hometown listed on the profile (for example `Dobbs Ferry, New York`), when public and read from a professional-mode profile's intro or a personal profile's About sections. Left out when not shown or on fallback answers.",
						},
						work: {
							type: 'array',
							description:
								"Workplaces in the order the profile lists them. A personal profile's About sections give each one's title, place and dates, and `[]` when it shows none.",
							items: {
								$ref: 'facebook.Work',
								description:
									"One workplace listed on a personal profile, or on a professional-mode profile's intro.",
							},
						},
						education: {
							type: 'array',
							description:
								"Schools in the order the profile lists them. A personal profile's About sections give colleges, then high schools, each with its type, degree and dates, and `[]` when it shows none.",
							items: {
								$ref: 'facebook.Education',
								description:
									"One school listed on a personal profile, or on a professional-mode profile's intro.",
							},
						},
					},
				},
				metrics: {
					type: 'object',
					nullable: true,
					properties: {
						likes: { type: 'integer', nullable: true },
						followers: { type: 'integer', nullable: true },
						ratingCount: { type: 'integer', nullable: true },
						talkingAboutCount: {
							type: 'integer',
							nullable: true,
							description:
								"People talking about the Page: Facebook's count of people who engaged with it over roughly the last week. It moves between reads. Null when Facebook does not show it, as on personal profiles.",
						},
					},
				},
				contact: {
					type: 'object',
					nullable: true,
					properties: {
						address: { type: 'string', nullable: true },
						email: { type: 'string', nullable: true },
						phone: { type: 'string', nullable: true },
						website: { type: 'string', nullable: true },
					},
				},
				business: {
					type: 'object',
					nullable: true,
					properties: {
						intro: { type: 'string', nullable: true },
						category: { type: 'string', nullable: true },
						services: { type: 'string', nullable: true },
						priceRange: { type: 'string', nullable: true },
						ratingText: { type: 'string', nullable: true },
						isActive: { type: 'boolean' },
						createdDateText: { type: 'string', nullable: true },
						adLibraryStatus: { type: 'string', nullable: true },
						adLibraryPageId: { type: 'string', nullable: true },
						hours: {
							type: 'object',
							properties: {
								monday: { $ref: 'facebook.Monday' },
								tuesday: { $ref: 'facebook.Monday' },
								wednesday: { $ref: 'facebook.Monday' },
								thursday: { $ref: 'facebook.Monday' },
								friday: { $ref: 'facebook.Monday' },
								saturday: { $ref: 'facebook.Monday' },
								sunday: { $ref: 'facebook.Monday' },
							},
						},
					},
				},
			},
		},
	}),
	'facebook.getProfileAlbums': () => ({
		vendorId: 'facebook.profile.albums.list',
		method: 'GET',
		path: '/v1/facebook/profiles/albums',
		fields: [
			['url', 'query', 'url'],
			['cursor', 'query', 'cursor'],
			['includeLatestPhotoAt', 'query', 'includeLatestPhotoAt'],
		],
		input: {
			type: 'object',
			properties: {
				url: {
					type: 'string',
					minLength: 1,
					maxLength: 4096,
					description:
						'Public Facebook profile or Page URL, such as `https://www.facebook.com/NASA`. A bare handle (`NASA`) or a numeric profile id also works.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 4096,
					description:
						'Opaque pagination cursor from a previous response for the same `url`.',
				},
				includeLatestPhotoAt: {
					type: 'boolean',
					description:
						"When true, reads each album's newest photo to fill `latestPhotoAt`, for 2 more credits a page, charged only when at least one album's date is read. Default false: `latestPhotoAt` is null.",
				},
			},
			required: ['url'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'restricted', 'not_found'],
					description:
						'Whether the profile or Page resolved. `found` may still carry an empty `albums` list when it shows none to signed-out visitors. `restricted` = the Page is age-restricted, so Facebook hides it from signed-out visitors; the list is empty.',
				},
				profileId: {
					type: 'string',
					nullable: true,
					description:
						"Facebook id of the profile or Page, on the first page of results. Null on later pages and when it wasn't found.",
				},
				albumCount: {
					type: 'integer',
					nullable: true,
					description:
						'Number of albums Facebook lists for the profile, on the first page of results. Null on later pages and when not shown.',
				},
				albums: {
					type: 'array',
					description:
						"Albums in the order Facebook shows them, up to 8 a page. Empty when the profile shows none or wasn't found.",
					items: {
						type: 'object',
						description:
							"A photo album on a public Facebook profile or Page. Album created and updated dates aren't shown to signed-out visitors, so they aren't returned.",
						properties: {
							id: {
								type: 'string',
								description:
									"Facebook album id. Pass it, or `url`, to `facebook.getAlbumPhotos` for the album's photos.",
							},
							title: {
								type: 'string',
								nullable: true,
								description:
									"The album's title as Facebook shows it, such as `Cover photos` or `Untitled album`.",
							},
							url: { type: 'string' },
							coverImageUrl: {
								type: 'string',
								nullable: true,
								description:
									"Source-platform CDN URL for the album's cover image (a small square rendition). It can expire or be rejected outside the original retrieval context; it is not a SocialFetch-hosted asset. Null when no usable URL is available.",
							},
							itemCount: {
								type: 'integer',
								nullable: true,
								description:
									"Number of items (photos and videos) Facebook counts in the album. Null when it isn't shown.",
							},
							latestPhotoAt: {
								type: 'string',
								nullable: true,
								description:
									"ISO-8601 UTC time the album's first listed photo was uploaded: its newest, unless the owner reordered the album. Filled only with `includeLatestPhotoAt=true`;",
							},
						},
					},
				},
				page: { $ref: 'facebook.Page2' },
			},
		},
	}),
	'facebook.getProfileEvents': () => ({
		vendorId: 'facebook.profile.events.list',
		method: 'GET',
		path: '/v1/facebook/profiles/events',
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
					description: 'Public Facebook profile or page URL.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 4096,
					description: 'Opaque pagination cursor from a previous response.',
				},
			},
			required: ['url'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'private', 'restricted', 'not_found'],
					description:
						'Whether the requested profile or page resolved for this request.',
				},
				events: {
					type: 'array',
					description:
						'Facebook events for the requested input. May be empty when `lookupStatus` is `found` and no public events are returned, or when `lookupStatus` is `private`, `restricted` or `not_found`.',
					items: {
						type: 'object',
						properties: {
							id: { type: 'string' },
							url: { type: 'string' },
							name: { type: 'string', nullable: true },
							startAt: {
								type: 'string',
								nullable: true,
								description:
									'ISO-8601 UTC timestamp for the scheduled start when available.',
							},
							dayTimeSentence: {
								type: 'string',
								nullable: true,
								description:
									'Localized date and time sentence Facebook shows for the event.',
							},
							isCanceled: { type: 'boolean', nullable: true },
							isHappeningNow: { type: 'boolean', nullable: true },
							isOnline: { type: 'boolean', nullable: true },
							isPast: { type: 'boolean', nullable: true },
							eventKind: { type: 'string', nullable: true },
							creator: {
								type: 'object',
								nullable: true,
								properties: {
									id: { type: 'string', nullable: true },
									name: { type: 'string', nullable: true },
									url: { type: 'string', nullable: true },
								},
							},
							place: {
								type: 'object',
								nullable: true,
								properties: {
									id: { type: 'string', nullable: true },
									name: { type: 'string', nullable: true },
									city: { type: 'string', nullable: true },
								},
							},
							coverPhotoUrl: {
								type: 'string',
								nullable: true,
								description:
									'Source-platform CDN URL for the cover photo when available. It can expire or be rejected outside the original retrieval context; it is not a SocialFetch-hosted asset. Null when no syntactically usable URL is available.',
							},
							coverVideoUrl: {
								type: 'string',
								nullable: true,
								description:
									'Source-platform CDN URL for the cover video when available. It can expire or be rejected outside the original retrieval context; it is not a SocialFetch-hosted asset. Null when no syntactically usable URL is available.',
							},
						},
					},
				},
				page: { $ref: 'facebook.Page2' },
			},
		},
	}),
	'facebook.getProfilePhotos': () => ({
		vendorId: 'facebook.profile.photos.list',
		method: 'GET',
		path: '/v1/facebook/profiles/photos',
		fields: [
			['url', 'query', 'url'],
			['cursor', 'query', 'cursor'],
			['hostMedia', 'query', 'hostMedia'],
			['includeDates', 'query', 'includeDates'],
		],
		input: {
			type: 'object',
			properties: {
				url: {
					type: 'string',
					minLength: 1,
					maxLength: 4096,
					description:
						'Public Facebook profile or page URL whose photos should be listed.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 4096,
					description: 'Opaque pagination cursor from a previous response.',
				},
				hostMedia: {
					type: 'boolean',
					description:
						"When true, hosts source media for 90 days and returns delivery URLs in each photo's `hostedMedia`.",
				},
				includeDates: {
					type: 'boolean',
					description:
						"When true, returns each photo's posted date in `publishedAt`, read from the photo itself (one extra read per photo, up to 8 a page). Costs 1 more credit, charged only when at least one date is returned. Adds about a second to the request.",
				},
			},
			required: ['url'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'restricted', 'not_found'],
					description:
						'Whether the requested profile or page resolved for this request.',
				},
				photos: {
					type: 'array',
					description:
						'Photos returned for the requested profile or page. This array may be empty on the last page.',
					items: {
						type: 'object',
						properties: {
							id: { type: 'string' },
							photoId: { type: 'string' },
							url: { type: 'string' },
							accessibilityCaption: {
								type: 'string',
								nullable: true,
								description:
									'Accessibility or alt-style caption text when Facebook provides one.',
							},
							imageUrl: {
								type: 'string',
								nullable: true,
								description:
									'Source-platform CDN URL for the primary image when available. It can expire or be rejected outside the original retrieval context; it is not a SocialFetch-hosted asset. Null when no syntactically usable URL is available.',
							},
							thumbnailUrl: {
								type: 'string',
								nullable: true,
								description:
									'Source-platform CDN URL for the thumbnail when available. It can expire or be rejected outside the original retrieval context; it is not a SocialFetch-hosted asset. Null when no syntactically usable URL is available.',
							},
							dimensions: {
								type: 'object',
								nullable: true,
								properties: {
									width: { type: 'integer' },
									height: { type: 'integer' },
								},
							},
							publishedAt: {
								type: 'string',
								nullable: true,
								description:
									"Present only when `includeDates=true`. When the photo was posted, as an ISO 8601 UTC timestamp. Null when the date couldn't be read for this request;",
							},
							hostedMedia: {
								type: 'array',
								description:
									'Present only when `hostMedia=true`. Hosted copies and/or per-asset failures for this photo.',
								items: {
									$ref: 'facebook.HostedMedia',
									description:
										'SocialFetch-hosted original media asset or per-asset failure.',
								},
							},
						},
					},
				},
				page: { $ref: 'facebook.Page3' },
			},
		},
	}),
	'facebook.getProfilePosts': () => ({
		vendorId: 'facebook.profile.posts.list',
		method: 'GET',
		path: '/v1/facebook/profiles/posts',
		fields: [
			['url', 'query', 'url'],
			['pageId', 'query', 'pageId'],
			['cursor', 'query', 'cursor'],
			['hostMedia', 'query', 'hostMedia'],
			['labels', 'query', 'labels'],
		],
		input: {
			type: 'object',
			properties: {
				url: {
					type: 'string',
					minLength: 1,
					maxLength: 4096,
					description: 'Full public Facebook profile or page URL.',
				},
				pageId: {
					anyOf: [
						{ type: 'string', minLength: 1, maxLength: 4096 },
						{ type: 'integer' },
					],
					description:
						'Facebook page or profile id when you have it instead of a full URL.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					description: 'Opaque pagination cursor from a previous response.',
				},
				hostMedia: {
					type: 'boolean',
					description:
						"When true, hosts source media for 90 days and returns delivery URLs in each post's `hostedMedia`.",
				},
				labels: {
					type: 'boolean',
					description:
						'Free AI labels on each row of the list: pass `true` to get them. Each row gets `labels`: `question`, `complaint`, `purchaseIntent` and `sponsored` (true or false) and `sentiment` (`positive`, `neutral` or `negative`). Labels are model estimates and are never charged. The answer waits up to 2.5 seconds for labels; a row not labelled by then has `labels: null`. Default: `false`.',
				},
			},
			required: [],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'private', 'restricted', 'not_found'],
					description:
						'Whether the requested profile or page resolved for this request.',
				},
				posts: {
					type: 'array',
					description:
						'Facebook posts for the requested input. May be empty when `lookupStatus` is `found` and no public posts are returned, or when `lookupStatus` is `private`, `restricted` or `not_found`.',
					items: {
						type: 'object',
						properties: {
							id: { type: 'string' },
							text: { type: 'string', nullable: true },
							url: { type: 'string' },
							isPaidPartnership: {
								type: 'boolean',
								nullable: true,
								description:
									'Whether the post is labelled as a paid partnership. Null or omitted when Facebook does not say.',
							},
							createdAt: { type: 'string' },
							authorDisplayName: { type: 'string', nullable: true },
							authorShortName: {
								type: 'string',
								nullable: true,
								description:
									'Short display label for the author when Facebook provides one.',
							},
							authorId: { type: 'string' },
							reactionCount: { type: 'integer' },
							commentCount: { type: 'integer' },
							shareCount: { type: 'integer' },
							reactions: {
								type: 'object',
								nullable: true,
								additionalProperties: { type: 'integer' },
								description:
									'Reaction totals by type (like, love, care, haha, wow, sad, anger) when available.',
							},
							videoViewCount: { type: 'integer', nullable: true },
							imageUrl: {
								type: 'string',
								description:
									'Source-platform CDN URL for the primary image when available. It can expire or be rejected outside the original retrieval context; it is not a SocialFetch-hosted asset. Omitted when no syntactically usable URL is available.',
							},
							imageUrls: {
								type: 'array',
								description:
									'Source-platform CDN gallery image URLs when the post includes multiple images. Each URL can expire or be rejected outside the original retrieval context; they are not SocialFetch-hosted assets.',
								items: { type: 'string' },
							},
							videoSdUrl: {
								type: 'string',
								description:
									'Source-platform CDN URL for standard-definition video when available. It can expire or be rejected outside the original retrieval context; it is not a SocialFetch-hosted asset.',
							},
							videoHdUrl: {
								type: 'string',
								description:
									'Source-platform CDN URL for high-definition video when available. It can expire or be rejected outside the original retrieval context; it is not a SocialFetch-hosted asset.',
							},
							videoThumbnailUrl: {
								type: 'string',
								description:
									'Source-platform CDN URL for the video thumbnail when available. It can expire or be rejected outside the original retrieval context; it is not a SocialFetch-hosted asset. For durable hosted copies on this list route, pass `hostMedia=true`.',
							},
							linkAttachment: {
								$ref: 'facebook.LinkAttachment',
								nullable: true,
								description:
									'Link preview when the post shares an external link. Null or omitted otherwise.',
							},
							topComments: {
								type: 'array',
								description:
									'A small set of top comments when Facebook exposes them for the post.',
								items: {
									type: 'object',
									properties: {
										id: { type: 'string' },
										text: { type: 'string', nullable: true },
										createdAt: { type: 'string' },
										authorDisplayName: { type: 'string', nullable: true },
										authorId: { type: 'string' },
										authorUrl: { type: 'string', nullable: true },
									},
								},
							},
							hostedMedia: {
								type: 'array',
								description:
									'Present only when `hostMedia=true`. Hosted copies and/or per-asset failures for this post.',
								items: {
									$ref: 'facebook.HostedMedia',
									description:
										'SocialFetch-hosted original media asset or per-asset failure.',
								},
							},
							labels: {
								$ref: 'facebook.Label',
								nullable: true,
								description:
									"Free AI labels for this row, estimated by a model. `null` when the row couldn't be labelled in time (it's usually labelled by your next call); absent when labels are off.",
							},
						},
					},
				},
				page: {
					type: 'object',
					properties: {
						nextCursor: {
							type: 'string',
							nullable: true,
							description:
								'Cursor to pass as `cursor` in the next request when more posts are available.',
						},
						hasMore: { type: 'boolean' },
					},
				},
			},
		},
	}),
	'facebook.getProfileReels': () => ({
		vendorId: 'facebook.profile.reels.list',
		method: 'GET',
		path: '/v1/facebook/profiles/reels',
		fields: [
			['url', 'query', 'url'],
			['cursor', 'query', 'cursor'],
			['hostMedia', 'query', 'hostMedia'],
		],
		input: {
			type: 'object',
			properties: {
				url: {
					type: 'string',
					minLength: 1,
					maxLength: 4096,
					description:
						'Public Facebook profile or page URL whose reels should be listed.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 4096,
					description: 'Opaque pagination cursor from a previous response.',
				},
				hostMedia: {
					type: 'boolean',
					description:
						"When true, hosts source media for 90 days and returns delivery URLs in each reel's `hostedMedia`.",
				},
			},
			required: ['url'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'restricted', 'not_found'],
					description:
						'Whether the requested profile or page resolved for this request.',
				},
				reels: {
					type: 'array',
					description:
						'Reels returned for the requested profile or page. This array may be empty on the last page.',
					items: {
						type: 'object',
						properties: {
							id: { type: 'string' },
							postId: { type: 'string', nullable: true },
							videoId: { type: 'string', nullable: true },
							url: { type: 'string' },
							isPaidPartnership: {
								type: 'boolean',
								nullable: true,
								description:
									'Whether the post is labelled as a paid partnership. Null or omitted when Facebook does not say.',
							},
							description: { type: 'string', nullable: true },
							createdAt: { type: 'string', nullable: true },
							viewCount: { type: 'integer', nullable: true },
							thumbnailUrl: {
								type: 'string',
								nullable: true,
								description:
									'Source-platform CDN URL for the thumbnail when available. It can expire or be rejected outside the original retrieval context; it is not a SocialFetch-hosted asset. Null when no syntactically usable URL is available.',
							},
							videoUrl: {
								type: 'string',
								nullable: true,
								description:
									'Source-platform CDN URL for the video when available. It can expire or be rejected outside the original retrieval context; it is not a SocialFetch-hosted asset. Null when no syntactically usable URL is available.',
							},
							durationMs: { type: 'integer', nullable: true },
							music: {
								type: 'object',
								nullable: true,
								properties: { title: { type: 'string', nullable: true } },
							},
							author: {
								type: 'object',
								nullable: true,
								properties: {
									platformUserId: { type: 'string', nullable: true },
									name: { type: 'string', nullable: true },
									isVerified: { type: 'boolean', nullable: true },
									url: { type: 'string', nullable: true },
									imageUrl: { type: 'string', nullable: true },
								},
							},
							hostedMedia: {
								type: 'array',
								description:
									'Present only when `hostMedia=true`. Hosted copies and/or per-asset failures for this reel.',
								items: {
									$ref: 'facebook.HostedMedia',
									description:
										'SocialFetch-hosted original media asset or per-asset failure.',
								},
							},
						},
					},
				},
				page: { $ref: 'facebook.Page3' },
			},
		},
	}),
	'facebook.listCityEvents': () => ({
		vendorId: 'facebook.events.list',
		method: 'GET',
		path: '/v1/facebook/events',
		fields: [
			['url', 'query', 'url'],
			['time', 'query', 'time'],
			['cursor', 'query', 'cursor'],
		],
		input: {
			type: 'object',
			properties: {
				url: {
					type: 'string',
					minLength: 1,
					maxLength: 4096,
					description: 'Public Facebook Events explore URL for a city.',
				},
				time: {
					type: 'string',
					enum: ['today', 'thisWeek', 'nextWeek'],
					description: 'Optional time window for events.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					description:
						'Opaque pagination cursor returned by a previous response.',
				},
			},
			required: ['url'],
		},
		output: {
			type: 'object',
			properties: {
				url: { type: 'string' },
				time: {
					type: 'string',
					nullable: true,
					enum: ['today', 'thisWeek', 'nextWeek', null],
					description:
						'Time window evaluated for this response; null when no filter was applied.',
				},
				events: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							id: { type: 'string' },
							url: { type: 'string', nullable: true },
							name: { type: 'string' },
							cover: {
								type: 'object',
								properties: {
									photoId: { type: 'string', nullable: true },
									imageUrl: { type: 'string', nullable: true },
									accessibilityCaption: { type: 'string', nullable: true },
								},
							},
							isOnline: { type: 'boolean', nullable: true },
							isPast: { type: 'boolean', nullable: true },
							isHappeningNow: { type: 'boolean', nullable: true },
							startsAt: { type: 'string', nullable: true },
							dayTimeLabel: { type: 'string', nullable: true },
							place: {
								type: 'object',
								properties: {
									id: { type: 'string', nullable: true },
									name: { type: 'string', nullable: true },
								},
							},
							kind: {
								type: 'string',
								nullable: true,
								description:
									'Event visibility kind when available, such as public or private.',
							},
							social: {
								type: 'object',
								properties: {
									summary: { type: 'string', nullable: true },
									interestedCount: { type: 'number', nullable: true },
									goingCount: { type: 'number', nullable: true },
									wentCount: { type: 'number', nullable: true },
								},
							},
							ticketPriceLabel: { type: 'string', nullable: true },
						},
					},
				},
				totalEvents: { type: 'integer' },
				page: { $ref: 'facebook.Page2' },
			},
		},
	}),
	'facebook.listCompanyAds': () => ({
		vendorId: 'facebook.company.ads.list',
		method: 'GET',
		path: '/v1/facebook/ad-library/companies/ads',
		fields: [
			['pageId', 'query', 'pageId'],
			['companyName', 'query', 'companyName'],
			['country', 'query', 'country'],
			['status', 'query', 'status'],
			['mediaType', 'query', 'mediaType'],
			['language', 'query', 'language'],
			['sortBy', 'query', 'sortBy'],
			['startDate', 'query', 'startDate'],
			['endDate', 'query', 'endDate'],
			['cursor', 'query', 'cursor'],
		],
		input: {
			type: 'object',
			properties: {
				pageId: {
					anyOf: [
						{ type: 'string', minLength: 1, maxLength: 4096 },
						{ type: 'integer' },
					],
					description:
						'Facebook page id when you have it instead of a company name.',
				},
				companyName: {
					type: 'string',
					minLength: 1,
					maxLength: 4096,
					description:
						'Company or page name to search when you do not have a page id.',
				},
				country: {
					type: 'string',
					minLength: 2,
					maxLength: 3,
					description:
						'Optional country code filter. Use ALL to search all countries.',
				},
				status: {
					type: 'string',
					enum: ['all', 'active', 'inactive'],
					description: 'Optional ad status filter.',
				},
				mediaType: {
					type: 'string',
					enum: ['all', 'image', 'video', 'meme', 'image-and-meme', 'none'],
					description: 'Optional creative media filter.',
				},
				language: {
					type: 'string',
					minLength: 2,
					maxLength: 8,
					description: 'Optional language code filter.',
				},
				sortBy: {
					type: 'string',
					enum: ['impressions', 'most-recent'],
					description: 'Optional sort order for returned ads.',
				},
				startDate: {
					type: 'string',
					pattern: '^\\d{4}-\\d{2}-\\d{2}$',
					description: 'Optional start date filter in YYYY-MM-DD format.',
				},
				endDate: {
					type: 'string',
					pattern: '^\\d{4}-\\d{2}-\\d{2}$',
					description: 'Optional end date filter in YYYY-MM-DD format.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					description: 'Opaque pagination cursor from a previous response.',
				},
			},
			required: [],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				ads: {
					type: 'array',
					description:
						'Ads returned for the requested company or page. This array may be empty when the lookup resolves but no ads match the filters.',
					items: {
						type: 'object',
						properties: {
							id: { type: 'string' },
							adId: { type: 'string', nullable: true },
							url: { type: 'string', nullable: true },
							page: { $ref: 'facebook.Page' },
							campaign: {
								type: 'object',
								properties: {
									collationId: { type: 'string', nullable: true },
									collationCount: { type: 'integer', nullable: true },
								},
							},
							isActive: { type: 'boolean' },
							publisherPlatforms: { type: 'array', items: { type: 'string' } },
							startedAt: { type: 'string', nullable: true },
							endedAt: { type: 'string', nullable: true },
							categories: { type: 'array', items: { type: 'string' } },
							countries: { type: 'array', items: { type: 'string' } },
							impressions: {
								type: 'object',
								nullable: true,
								properties: {
									text: { type: 'string', nullable: true },
									index: { type: 'integer', nullable: true },
								},
							},
							spend: {
								type: 'object',
								nullable: true,
								properties: {
									amount: { type: 'string', nullable: true },
									currency: { type: 'string', nullable: true },
								},
							},
							creative: {
								type: 'object',
								properties: {
									bodyText: { type: 'string', nullable: true },
									title: { type: 'string', nullable: true },
									caption: { type: 'string', nullable: true },
									linkUrl: { type: 'string', nullable: true },
									linkDescription: { type: 'string', nullable: true },
									callToAction: { type: 'string', nullable: true },
									callToActionType: { type: 'string', nullable: true },
									displayFormat: { type: 'string', nullable: true },
									images: {
										type: 'array',
										items: {
											type: 'object',
											properties: {
												url: {
													type: 'string',
													nullable: true,
													description:
														'Source-platform CDN URL for the image when available. It can expire or be rejected outside the original retrieval context; it is not a SocialFetch-hosted asset. This endpoint does not offer `hostMedia` durable archival.',
												},
												width: { type: 'integer' },
												height: { type: 'integer' },
											},
										},
									},
									videos: {
										type: 'array',
										items: {
											type: 'object',
											properties: {
												hdUrl: {
													type: 'string',
													nullable: true,
													description:
														'Source-platform CDN URL for high-definition video when available. It can expire or be rejected outside the original retrieval context; it is not a SocialFetch-hosted asset. This endpoint does not offer `hostMedia` durable archival.',
												},
												sdUrl: {
													type: 'string',
													nullable: true,
													description:
														'Source-platform CDN URL for standard-definition video when available. It can expire or be rejected outside the original retrieval context; it is not a SocialFetch-hosted asset. This endpoint does not offer `hostMedia` durable archival.',
												},
												previewImageUrl: {
													type: 'string',
													nullable: true,
													description:
														'Source-platform CDN URL for the video preview image when available. It can expire or be rejected outside the original retrieval context; it is not a SocialFetch-hosted asset. This endpoint does not offer `hostMedia` durable archival.',
												},
											},
										},
									},
									cards: {
										type: 'array',
										items: {
											type: 'object',
											properties: {
												title: { type: 'string', nullable: true },
												body: { type: 'string', nullable: true },
												caption: { type: 'string', nullable: true },
												linkUrl: { type: 'string', nullable: true },
												imageUrl: {
													type: 'string',
													nullable: true,
													description:
														'Source-platform CDN URL for the card image when available. It can expire or be rejected outside the original retrieval context; it is not a SocialFetch-hosted asset. This endpoint does not offer `hostMedia` durable archival.',
												},
												videoUrl: {
													type: 'string',
													nullable: true,
													description:
														'Source-platform CDN URL for the card video when available. It can expire or be rejected outside the original retrieval context; it is not a SocialFetch-hosted asset. This endpoint does not offer `hostMedia` durable archival.',
												},
											},
										},
									},
								},
							},
							brandedContent: {
								$ref: 'facebook.BrandedContent',
								nullable: true,
								description:
									'Partner page for branded content (paid partnership) ads. Null when the ad is not a partnership ad.',
							},
						},
					},
				},
				page: { $ref: 'facebook.Page3' },
			},
		},
	}),
	'facebook.listGroupPosts': () => ({
		vendorId: 'facebook.group.posts.list',
		method: 'GET',
		path: '/v1/facebook/groups/posts',
		fields: [
			['url', 'query', 'url'],
			['sortBy', 'query', 'sortBy'],
			['cursor', 'query', 'cursor'],
			['labels', 'query', 'labels'],
		],
		input: {
			type: 'object',
			properties: {
				url: {
					type: 'string',
					minLength: 1,
					maxLength: 4096,
					description:
						'Public Facebook group URL whose posts should be listed.',
				},
				sortBy: {
					type: 'string',
					enum: [
						'top',
						'recentActivity',
						'chronological',
						'chronologicalListings',
					],
					description:
						"Optional sort order for posts returned from the group feed. `top`: Facebook's default relevance ranking. `recentActivity`: sorted by most recent comment/reaction activity. `chronological`: regular posts in Facebook's \"New posts\" order, which is not guaranteed to be strictly by post time (e.g. groups with post approval); use `publishedAt` to sort. `chronologicalListings`: Facebook's separate feed of listing-style posts (e.g. items for sale) within the group, sorted by time.",
				},
				cursor: {
					type: 'string',
					minLength: 1,
					description: 'Opaque pagination cursor from a previous response.',
				},
				labels: {
					type: 'boolean',
					description:
						'Free AI labels on each row of the list: pass `true` to get them. Each row gets `labels`: `question`, `complaint`, `purchaseIntent` and `sponsored` (true or false) and `sentiment` (`positive`, `neutral` or `negative`). Labels are model estimates and are never charged. The answer waits up to 2.5 seconds for labels; a row not labelled by then has `labels: null`. Default: `false`.',
				},
			},
			required: ['url'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'private', 'not_found'],
				},
				posts: {
					type: 'array',
					description:
						'Posts returned for the requested group. This array may be empty when the group resolves but no posts are returned, and is always empty when `lookupStatus` is `private` or `not_found`.',
					items: {
						type: 'object',
						properties: {
							id: { type: 'string' },
							url: { type: 'string' },
							text: { type: 'string', nullable: true },
							publishedAt: {
								type: 'string',
								nullable: true,
								description:
									'ISO-8601 timestamp for when the post was published, when available.',
							},
							reactionCount: { type: 'integer', nullable: true },
							commentCount: { type: 'integer', nullable: true },
							shareCount: { type: 'integer', nullable: true },
							reactions: {
								type: 'object',
								nullable: true,
								additionalProperties: { type: 'integer' },
								description:
									'Reaction totals by type (like, love, care, haha, wow, sad, anger) when available.',
							},
							imageUrl: {
								type: 'string',
								nullable: true,
								description:
									"Source-platform CDN URL for the post's primary image when available. It can expire or be rejected outside the original retrieval context.",
							},
							imageUrls: {
								type: 'array',
								description:
									'Source-platform CDN URLs of every image Facebook shows for the post, in order. Empty when the post has no image.',
								items: { type: 'string' },
							},
							isPaidPartnership: {
								type: 'boolean',
								nullable: true,
								description:
									'Whether the post is labelled as a paid partnership. Null or omitted when Facebook does not say.',
							},
							sharedPostId: {
								type: 'string',
								nullable: true,
								description:
									'Id of the post this one shares, when Facebook exposes it. Null does not prove the post is not a share.',
							},
							sharedPostUrl: {
								type: 'string',
								nullable: true,
								description:
									'URL of the post this one shares, when Facebook exposes it. Null does not prove the post is not a share.',
							},
							author: {
								type: 'object',
								properties: {
									id: { type: 'string', nullable: true },
									name: { type: 'string', nullable: true },
									url: { type: 'string', nullable: true },
								},
							},
							video: {
								type: 'object',
								properties: {
									thumbnailUrl: { type: 'string', nullable: true },
									durationMs: { type: 'integer', nullable: true },
									sdUrl: { type: 'string', nullable: true },
									hdUrl: { type: 'string', nullable: true },
								},
							},
							labels: {
								$ref: 'facebook.Label',
								nullable: true,
								description:
									"Free AI labels for this row, estimated by a model. `null` when the row couldn't be labelled in time (it's usually labelled by your next call); absent when labels are off.",
							},
						},
					},
				},
				page: { $ref: 'facebook.Page3' },
			},
		},
	}),
	'facebook.searchAdLibraryAds': () => ({
		vendorId: 'facebook.adLibrary.ads.search.get',
		method: 'GET',
		path: '/v1/facebook/ad-library/ads/search',
		fields: [
			['query', 'query', 'query'],
			['sortBy', 'query', 'sortBy'],
			['searchType', 'query', 'searchType'],
			['adType', 'query', 'adType'],
			['country', 'query', 'country'],
			['language', 'query', 'language'],
			['status', 'query', 'status'],
			['mediaType', 'query', 'mediaType'],
			['startDate', 'query', 'startDate'],
			['endDate', 'query', 'endDate'],
			['cursor', 'query', 'cursor'],
			['trim', 'query', 'trim'],
		],
		input: {
			type: 'object',
			properties: {
				query: {
					type: 'string',
					minLength: 1,
					maxLength: 4096,
					description: 'Search query text for Facebook Ad Library ads.',
				},
				sortBy: {
					type: 'string',
					enum: ['impressions', 'most-recent'],
					description: 'Optional sort order for returned ads.',
				},
				searchType: {
					type: 'string',
					enum: ['keyword-unordered', 'exact-phrase'],
					description: 'Optional keyword matching mode for the search query.',
				},
				adType: {
					type: 'string',
					enum: ['all', 'political-and-issue'],
					description:
						'Optional filter for all ads or political and issue ads.',
				},
				country: {
					type: 'string',
					minLength: 2,
					maxLength: 3,
					description:
						'Optional country code filter. Use ALL to search all countries.',
				},
				language: {
					type: 'string',
					minLength: 2,
					maxLength: 2,
					pattern: '^[A-Za-z]{2}$',
					description:
						'Optional ISO 639-1 language code (two letters, for example EN, ES or FR) to only return ads in that language.',
				},
				status: {
					type: 'string',
					enum: ['all', 'active', 'inactive'],
					description: 'Optional ad status filter.',
				},
				mediaType: {
					type: 'string',
					enum: ['all', 'image', 'video', 'meme', 'image-and-meme', 'none'],
					description: 'Optional creative media filter.',
				},
				startDate: {
					type: 'string',
					pattern: '^\\d{4}-\\d{2}-\\d{2}$',
					description: 'Optional start date filter in YYYY-MM-DD format.',
				},
				endDate: {
					type: 'string',
					pattern: '^\\d{4}-\\d{2}-\\d{2}$',
					description: 'Optional end date filter in YYYY-MM-DD format.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					description: 'Opaque pagination cursor from a previous response.',
				},
				trim: {
					type: 'boolean',
					description:
						'When true, returns a smaller response with fewer fields.',
				},
			},
			required: ['query'],
		},
		output: {
			type: 'object',
			properties: {
				query: { type: 'string' },
				ads: {
					type: 'array',
					description:
						'Ads returned for the requested search. This array may be empty when no ads match the filters.',
					items: { $ref: 'facebook.Ad' },
				},
				page: {
					type: 'object',
					properties: {
						nextCursor: {
							type: 'string',
							nullable: true,
							description:
								'Cursor to pass as `cursor` in the next request when `hasMore` is true; otherwise null.',
						},
						hasMore: { type: 'boolean' },
						totalResultsEstimate: { type: 'integer', nullable: true },
					},
				},
			},
		},
	}),
	'facebook.searchAdLibraryCompanies': () => ({
		vendorId: 'facebook.adLibrary.companies.search',
		method: 'GET',
		path: '/v1/facebook/ad-library/companies/search',
		fields: [['query', 'query', 'query']],
		input: {
			type: 'object',
			properties: {
				query: {
					type: 'string',
					minLength: 1,
					maxLength: 512,
					description: 'Search query text for Facebook ad library companies.',
				},
			},
			required: ['query'],
		},
		output: {
			type: 'object',
			properties: {
				query: { type: 'string' },
				companies: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							platform: { type: 'string', enum: ['facebook'] },
							pageId: { type: 'string' },
							name: { type: 'string' },
							category: { type: 'string', nullable: true },
							imageUrl: { type: 'string', nullable: true },
							likes: { type: 'integer', nullable: true },
							verification: { type: 'string', nullable: true },
							country: { type: 'string', nullable: true },
							entityType: { type: 'string', nullable: true },
							pageAlias: { type: 'string', nullable: true },
							pageDeleted: { type: 'boolean', nullable: true },
							instagram: {
								type: 'object',
								properties: {
									username: { type: 'string', nullable: true },
									followers: { type: 'integer', nullable: true },
									verified: { type: 'boolean', nullable: true },
								},
							},
						},
					},
				},
				totalCompanies: { type: 'integer' },
			},
		},
	}),
	'facebook.searchEvents': () => ({
		vendorId: 'facebook.events.search.list',
		method: 'GET',
		path: '/v1/facebook/events/search',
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
					description: 'Search query text for Facebook events by name.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					description:
						'Opaque pagination cursor returned by a previous response.',
				},
			},
			required: ['query'],
		},
		output: {
			type: 'object',
			properties: {
				query: { type: 'string' },
				events: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							id: { type: 'string' },
							url: { type: 'string', nullable: true },
							name: { type: 'string' },
							dayTimeSentence: { type: 'string', nullable: true },
							startAt: { type: 'string', nullable: true },
							isOnline: { type: 'boolean', nullable: true },
							isPast: { type: 'boolean', nullable: true },
							eventKind: {
								type: 'string',
								nullable: true,
								description:
									'Event visibility kind when available, such as public or private.',
							},
							place: {
								type: 'object',
								properties: {
									id: { type: 'string', nullable: true },
									name: { type: 'string', nullable: true },
								},
							},
							cover: {
								type: 'object',
								properties: {
									url: { type: 'string', nullable: true },
									alt: { type: 'string', nullable: true },
								},
							},
							priceRange: { type: 'string', nullable: true },
							interestedCount: { type: 'number', nullable: true },
							goingCount: { type: 'number', nullable: true },
							wentCount: { type: 'number', nullable: true },
						},
					},
				},
				totalEvents: { type: 'integer' },
				page: { $ref: 'facebook.Page2' },
			},
		},
	}),
	'facebook.searchMarketplace': () => ({
		vendorId: 'facebook.marketplace.search.list',
		method: 'GET',
		path: '/v1/facebook/marketplace/search',
		fields: [
			['query', 'query', 'query'],
			['categoryId', 'query', 'categoryId'],
			['lat', 'query', 'lat'],
			['lng', 'query', 'lng'],
			['radiusKm', 'query', 'radiusKm'],
			['minPrice', 'query', 'minPrice'],
			['maxPrice', 'query', 'maxPrice'],
			['limit', 'query', 'limit'],
			['sortBy', 'query', 'sortBy'],
			['deliveryMethod', 'query', 'deliveryMethod'],
			['condition', 'query', 'condition'],
			['dateListed', 'query', 'dateListed'],
			['availability', 'query', 'availability'],
			['cursor', 'query', 'cursor'],
		],
		input: {
			type: 'object',
			properties: {
				query: {
					type: 'string',
					minLength: 1,
					maxLength: 512,
					description: 'Search query text for marketplace listings.',
				},
				categoryId: {
					anyOf: [
						{ type: 'string', pattern: '^\\d{1,32}$' },
						{ type: 'integer' },
					],
					description:
						'Optional numeric Marketplace category id. Only listings in that category are returned. Listings report their category as `categoryId`.',
				},
				lat: {
					type: 'number',
					minimum: -90,
					maximum: 90,
					description: 'Latitude for the marketplace search location.',
				},
				lng: {
					type: 'number',
					minimum: -180,
					maximum: 180,
					description: 'Longitude for the marketplace search location.',
				},
				radiusKm: {
					type: 'number',
					minimum: 0,
					exclusiveMinimum: true,
					description: 'Optional search radius in kilometers.',
				},
				minPrice: {
					type: 'number',
					minimum: 0,
					description:
						'Optional minimum listing price. Must be less than or equal to `maxPrice` when both are set.',
				},
				maxPrice: {
					type: 'number',
					minimum: 0,
					description:
						'Optional maximum listing price. Must be greater than or equal to `minPrice` when both are set.',
				},
				limit: {
					type: 'integer',
					minimum: 1,
					maximum: 100,
					description:
						'Optional number of listings to return (1–100). Prefer this over `count`.',
				},
				sortBy: {
					type: 'string',
					enum: [
						'suggested',
						'distanceAscend',
						'creationTimeDescend',
						'priceAscend',
						'priceDescend',
					],
					description:
						"Optional sort order for marketplace listings. `suggested`: Facebook's default relevance ranking. `distanceAscend`: nearest first. `creationTimeDescend`: newest listings first. `priceAscend`/`priceDescend`: lowest/highest price first.",
				},
				deliveryMethod: {
					type: 'string',
					enum: ['all', 'localPickup', 'shipping'],
					description:
						'Optional delivery method filter for marketplace listings.',
				},
				condition: {
					type: 'string',
					enum: ['new', 'usedLikeNew', 'usedGood', 'usedFair'],
					description:
						'Optional item condition filter for marketplace listings.',
				},
				dateListed: {
					type: 'string',
					enum: [
						'1',
						'7',
						'30',
						'all',
						'last24Hours',
						'last7Days',
						'last30Days',
					],
					description:
						'Optional date-listed filter for marketplace listings. `1`/`last24Hours` both mean the last 24 hours, `7`/`last7Days` both mean the last 7 days, and `30`/`last30Days` both mean the last 30 days — these are separate values Facebook accepts for the same window; prefer the named variants (`last24Hours`, `last7Days`, `last30Days`) for clarity. `all` applies no date filter.',
				},
				availability: {
					type: 'string',
					enum: ['available', 'sold', 'all'],
					description: 'Optional availability filter for marketplace listings.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					description:
						'Opaque pagination cursor returned by a previous response.',
				},
			},
			required: ['lat', 'lng', 'query'],
		},
		output: {
			type: 'object',
			properties: {
				query: { type: 'string' },
				location: {
					type: 'object',
					properties: {
						lat: { type: 'number' },
						lng: { type: 'number' },
						radiusKm: { type: 'number', nullable: true },
					},
				},
				listings: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							id: { type: 'string' },
							url: { type: 'string', nullable: true },
							title: { type: 'string' },
							createdAt: { type: 'string', nullable: true },
							price: { $ref: 'facebook.Price' },
							strikethroughPrice: { $ref: 'facebook.Price', nullable: true },
							location: {
								type: 'object',
								properties: {
									city: { type: 'string', nullable: true },
									state: { type: 'string', nullable: true },
									displayName: { type: 'string', nullable: true },
									cityPageId: { type: 'string', nullable: true },
								},
							},
							primaryPhoto: {
								type: 'object',
								properties: {
									id: { type: 'string', nullable: true },
									url: { type: 'string', nullable: true },
								},
							},
							categoryId: { type: 'string', nullable: true },
							deliveryTypes: { type: 'array', items: { type: 'string' } },
							status: {
								type: 'object',
								properties: {
									isHidden: { type: 'boolean', nullable: true },
									isLive: { type: 'boolean', nullable: true },
									isPending: { type: 'boolean', nullable: true },
									isSold: { type: 'boolean', nullable: true },
									isViewerSeller: { type: 'boolean', nullable: true },
								},
							},
							storyType: { type: 'string', nullable: true },
							storyKey: { type: 'string', nullable: true },
						},
					},
				},
				totalListings: { type: 'integer' },
				page: {
					type: 'object',
					properties: {
						nextCursor: {
							type: 'string',
							nullable: true,
							description:
								'Cursor to pass in the next request when another page is available; otherwise null.',
						},
						hasMore: { type: 'boolean' },
					},
				},
			},
		},
	}),
	'facebook.searchMarketplaceLocations': () => ({
		vendorId: 'facebook.marketplace.locations.search',
		method: 'GET',
		path: '/v1/facebook/marketplace/locations/search',
		fields: [['query', 'query', 'query']],
		input: {
			type: 'object',
			properties: {
				query: {
					type: 'string',
					minLength: 1,
					maxLength: 512,
					description:
						'City or place name to search for Facebook Marketplace locations.',
				},
			},
			required: ['query'],
		},
		output: {
			type: 'object',
			properties: {
				query: { type: 'string' },
				locations: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							name: { type: 'string' },
							subtitle: {
								type: 'string',
								nullable: true,
								description:
									'Additional location context shown by Facebook when available.',
							},
							multiLineAddress: { type: 'array', items: { type: 'string' } },
							pageId: { type: 'string', nullable: true },
							latitude: { type: 'number' },
							longitude: { type: 'number' },
							city: { type: 'string', nullable: true },
							postalCode: {
								type: 'string',
								nullable: true,
								description:
									'Postal or ZIP code associated with the location when available.',
							},
						},
					},
				},
				totalLocations: { type: 'integer' },
			},
		},
	}),
	'facebook.searchPeople': () => ({
		vendorId: 'facebook.people.search.list',
		method: 'GET',
		path: '/v1/facebook/people/search',
		fields: [
			['query', 'query', 'query'],
			['cursor', 'query', 'cursor'],
			['location', 'query', 'location'],
			['cityId', 'query', 'cityId'],
			['employerId', 'query', 'employerId'],
			['schoolId', 'query', 'schoolId'],
			['strictName', 'query', 'strictName'],
			['enrich', 'query', 'enrich'],
			['hostMedia', 'query', 'hostMedia'],
		],
		input: {
			type: 'object',
			properties: {
				query: {
					type: 'string',
					minLength: 2,
					maxLength: 100,
					description:
						"A person's name to search for, such as `Mark Zuckerberg` or `John Smith`.",
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 4096,
					description:
						'Opaque pagination cursor from `data.page.nextCursor`. Pass with the same `query` and filter parameters (`location`, `cityId`, `employerId`, `schoolId`, `strictName`) while `data.page.hasMore` is true.',
				},
				location: {
					type: 'string',
					minLength: 2,
					maxLength: 100,
					description:
						"Optional city, state, or country text to filter matches by (for example `Austin`, `Seattle, Washington`, or `Texas`). Matches against each candidate's current city, hometown, and profile subtitle across multiple search pages.",
				},
				cityId: {
					anyOf: [
						{ type: 'string', pattern: '^\\d{1,30}$' },
						{ type: 'integer' },
					],
					description:
						'Optional numeric Facebook city Page ID for native server-side location filtering (for example `106224666074625` for Austin, Texas or `108424279189115` for New York). Look up city Page IDs with `facebook.searchMarketplaceLocations`.',
				},
				employerId: {
					anyOf: [
						{ type: 'string', pattern: '^\\d{1,30}$' },
						{ type: 'integer' },
					],
					description:
						'Optional numeric Facebook employer Page ID for native server-side workplace filtering (for example `20531316728` for Facebook). Look up company Page IDs with `facebook.searchAdLibraryCompanies`.',
				},
				schoolId: {
					anyOf: [
						{ type: 'string', pattern: '^\\d{1,30}$' },
						{ type: 'integer' },
					],
					description:
						'Optional numeric Facebook school Page ID for native server-side education filtering (for example `105930651606` for Harvard University).',
				},
				strictName: {
					type: 'boolean',
					description:
						'When true, drops noisy results whose primary display name does not contain the searched name tokens (such as accounts that only matched via a nickname or bio).',
				},
				enrich: {
					type: 'boolean',
					description:
						'When true, hydrates up to 12 returned candidates with full profile details in parallel (full-resolution avatar, cover image, verified status, follower count, intro bio, work history, education, current city, and hometown). Costs +1 credit per profile actually enriched (up to 12).',
				},
				hostMedia: {
					type: 'boolean',
					description:
						"When true, hosts candidate profile photos for 90 days and returns durable delivery URLs in each person's `hostedMedia`. Costs +2 credits per hosted file (max 24 files).",
				},
			},
			required: ['query'],
		},
		output: {
			type: 'object',
			properties: {
				query: { type: 'string' },
				people: {
					type: 'array',
					description:
						'Matching public Facebook profiles for this page, ranked by name relevance and verified status.',
					items: {
						type: 'object',
						properties: {
							id: { type: 'string', nullable: true },
							name: { type: 'string' },
							url: { type: 'string' },
							avatarUrl: {
								type: 'string',
								nullable: true,
								description:
									'Source-platform CDN URL for the profile photo (typically 240x240 from search, or full-resolution when `enrich=true`). Expires; pass `hostMedia=true` for 90-day hosted URLs.',
							},
							alternateName: {
								type: 'string',
								description:
									'Nickname or alternate name Facebook displays beside the primary name when distinct (for example the text in parentheses).',
							},
							isVerified: { type: 'boolean' },
							subtitle: {
								type: 'string',
								description:
									'Verbatim profile summary line returned by Facebook search (for example `Founder and CEO at Meta` or `Works at Acme · Lives in Austin, Texas`).',
							},
							location: {
								type: 'string',
								description:
									'Current city shown on the search card (`Lives in …`) or hydrated from the profile when `enrich=true`.',
							},
							hometown: {
								type: 'string',
								description:
									'Hometown shown on the search card (`From …`) or hydrated from the profile when `enrich=true`.',
							},
							workSummary: { type: 'string' },
							educationSummary: { type: 'string' },
							nameMatch: {
								type: 'string',
								enum: ['exact', 'partial', 'alternate_name', 'related'],
								description:
									"How the candidate's displayed name relates to `query`: `exact` (all query tokens match the primary name), `partial` (some tokens match the primary name), `alternate_name` (matched via Facebook nickname/alternate name only), or `related`…",
							},
							enriched: {
								type: 'boolean',
								description:
									'Present when `enrich=true`: true when full-profile hydration succeeded for this candidate (billed +1 credit), false when the profile was private or unavailable (not billed).',
							},
							profileType: {
								type: 'string',
								enum: ['person', 'business'],
								description:
									'Present when `enrich=true` and hydrated: `person` or `business`.',
							},
							coverImageUrl: {
								type: 'string',
								description:
									'Cover photo URL when `enrich=true` and available on the profile.',
							},
							gender: { type: 'string', enum: ['female', 'male', 'unknown'] },
							intro: { type: 'string' },
							followers: { type: 'integer' },
							work: {
								type: 'array',
								items: {
									$ref: 'facebook.Work',
									description:
										"One workplace listed on a personal profile, or on a professional-mode profile's intro.",
								},
							},
							education: {
								type: 'array',
								items: {
									$ref: 'facebook.Education',
									description:
										"One school listed on a personal profile, or on a professional-mode profile's intro.",
								},
							},
							hostedMedia: {
								type: 'array',
								description:
									'Durable 90-day hosted profile photo assets when `hostMedia=true`.',
								items: {
									$ref: 'facebook.HostedMedia',
									description:
										'SocialFetch-hosted original media asset or per-asset failure.',
								},
							},
						},
					},
				},
				totalPeople: { type: 'integer' },
				page: {
					$ref: 'facebook.Page2',
					description:
						'Pagination cursor state. When `hasMore` is true, pass `nextCursor` as `cursor` with the same query and filters to fetch the next page.',
				},
			},
		},
	}),
	'facebook.searchVideos': () => ({
		vendorId: 'facebook.videos.search.list',
		method: 'GET',
		path: '/v1/facebook/videos/search',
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
					description:
						'Keyword or phrase to search Facebook videos and Reels for, such as `dogs`.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					description:
						'Pass `page.nextCursor` from the previous response to get the next page. Keep `query` unchanged.',
				},
			},
			required: ['query'],
		},
		output: {
			type: 'object',
			properties: {
				query: { type: 'string' },
				videos: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							id: { type: 'string' },
							url: { type: 'string' },
							title: { type: 'string', nullable: true },
							description: { type: 'string', nullable: true },
							createdAt: {
								type: 'string',
								nullable: true,
								description:
									'ISO-8601 timestamp of when the video was published, when Facebook gives it.',
							},
							dateText: {
								type: 'string',
								nullable: true,
								description:
									"Facebook's own date label, sometimes with views (`Sep 5 · 89K views`), shown when the exact time is missing.",
							},
							durationMs: { type: 'integer', nullable: true },
							thumbnailUrl: {
								type: 'string',
								nullable: true,
								description:
									'Source-platform CDN URL for the thumbnail. It can expire; it is not a SocialFetch-hosted asset.',
							},
							isPaidPartnership: {
								type: 'boolean',
								nullable: true,
								description:
									'True when Facebook labels the video as a paid partnership. Null when Facebook does not say; never false, since a missing label does not prove there is no sponsorship.',
							},
							author: {
								type: 'object',
								nullable: true,
								properties: {
									platformUserId: { type: 'string', nullable: true },
									name: { type: 'string', nullable: true },
									url: { type: 'string', nullable: true },
								},
							},
						},
					},
				},
				totalVideos: { type: 'integer' },
				page: { $ref: 'facebook.Page2' },
			},
		},
	}),
};
export const facebookDefinitions: Record<string, () => unknown> = {
	'facebook.Ad': () => ({
		type: 'object',
		properties: {
			id: { type: 'string' },
			adId: { type: 'string', nullable: true },
			url: { type: 'string', nullable: true },
			page: { $ref: 'facebook.Page' },
			campaign: {
				type: 'object',
				properties: {
					collationId: { type: 'string', nullable: true },
					collationCount: { type: 'integer', nullable: true },
				},
			},
			isActive: { type: 'boolean' },
			publisherPlatforms: { type: 'array', items: { type: 'string' } },
			startedAt: { type: 'string', nullable: true },
			endedAt: { type: 'string', nullable: true },
			categories: { type: 'array', items: { type: 'string' } },
			countries: { type: 'array', items: { type: 'string' } },
			impressions: {
				type: 'object',
				nullable: true,
				properties: {
					text: { type: 'string', nullable: true },
					index: { type: 'integer', nullable: true },
				},
			},
			spend: {
				type: 'object',
				nullable: true,
				properties: {
					amount: { type: 'string', nullable: true },
					currency: { type: 'string', nullable: true },
				},
			},
			creative: {
				type: 'object',
				properties: {
					bodyText: { type: 'string', nullable: true },
					title: { type: 'string', nullable: true },
					caption: { type: 'string', nullable: true },
					linkUrl: { type: 'string', nullable: true },
					linkDescription: { type: 'string', nullable: true },
					callToAction: { type: 'string', nullable: true },
					callToActionType: { type: 'string', nullable: true },
					displayFormat: { type: 'string', nullable: true },
					images: {
						type: 'array',
						items: {
							type: 'object',
							properties: {
								url: { type: 'string', nullable: true },
								resizedUrl: { type: 'string', nullable: true },
								watermarkedResizedUrl: { type: 'string', nullable: true },
							},
						},
					},
					videos: {
						type: 'array',
						items: {
							type: 'object',
							properties: {
								hdUrl: { type: 'string', nullable: true },
								sdUrl: { type: 'string', nullable: true },
								previewImageUrl: { type: 'string', nullable: true },
							},
						},
					},
					cards: {
						type: 'array',
						items: {
							type: 'object',
							properties: {
								title: { type: 'string', nullable: true },
								body: { type: 'string', nullable: true },
								caption: { type: 'string', nullable: true },
								linkUrl: { type: 'string', nullable: true },
								imageUrl: { type: 'string', nullable: true },
								videoUrl: { type: 'string', nullable: true },
							},
						},
					},
				},
			},
			brandedContent: {
				$ref: 'facebook.BrandedContent',
				nullable: true,
				description:
					'Partner page for branded content (paid partnership) ads. Null when the ad is not a partnership ad.',
			},
			euTransparency: {
				type: 'object',
				nullable: true,
				description:
					'EU/UK audience transparency (reach, age, gender, locations, payer and beneficiary). Usually only present on single-ad lookups of ads delivered in the EU or UK; null otherwise.',
				properties: {
					totalReach: {
						type: 'integer',
						nullable: true,
						description:
							'Total reach reported in the transparency disclosure when available.',
					},
					ageRange: {
						type: 'object',
						nullable: true,
						properties: {
							min: { type: 'integer', nullable: true },
							max: { type: 'integer', nullable: true },
						},
					},
					gender: {
						type: 'string',
						nullable: true,
						description:
							'Targeted gender audience as reported by the platform (for example `All`, `Women` or `Men`) when available.',
					},
					locations: {
						type: 'array',
						items: {
							type: 'object',
							properties: {
								name: { type: 'string' },
								type: {
									type: 'string',
									nullable: true,
									description:
										'Location type as reported by the platform (for example `countries` or `country_groups`) when available.',
								},
								isExcluded: {
									type: 'boolean',
									nullable: true,
									description:
										'Whether the location was excluded from targeting when available.',
								},
							},
						},
					},
					payers: {
						type: 'array',
						items: {
							type: 'object',
							properties: {
								payer: { type: 'string', nullable: true },
								beneficiary: { type: 'string', nullable: true },
							},
						},
					},
				},
			},
		},
	}),
	'facebook.Administrator': () => ({
		type: 'object',
		properties: {
			id: { type: 'string', nullable: true },
			name: { type: 'string', nullable: true },
			url: { type: 'string', nullable: true },
			profilePictureUrl: { type: 'string', nullable: true },
		},
	}),
	'facebook.Attachment': () => ({
		type: 'object',
		properties: {
			type: {
				type: 'string',
				enum: ['image', 'sticker', 'gif', 'video', 'link', 'other'],
			},
			id: { type: 'string', nullable: true },
			url: {
				type: 'string',
				nullable: true,
				description:
					'URL of the image, sticker, GIF or video file, or the address of the shared link, when available. Media URLs are source-platform CDN URLs that can expire.',
			},
			previewUrl: { type: 'string', nullable: true },
			width: { type: 'integer', nullable: true },
			height: { type: 'integer', nullable: true },
		},
	}),
	'facebook.Author': () => ({
		type: 'object',
		properties: {
			name: { type: 'string' },
			platformUserId: { type: 'string' },
			shortName: { type: 'string', nullable: true },
			avatarUrl: { type: 'string', nullable: true },
		},
	}),
	'facebook.BrandedContent': () => ({
		type: 'object',
		properties: {
			pageId: { type: 'string', nullable: true },
			pageName: { type: 'string', nullable: true },
			pageUrl: {
				type: 'string',
				nullable: true,
				description:
					'Public profile URL for the partner (Facebook page or Instagram account) when available.',
			},
		},
	}),
	'facebook.Education': () => ({
		type: 'object',
		properties: {
			school: { type: 'string' },
			type: {
				type: 'string',
				nullable: true,
				enum: ['college', 'high_school', null],
				description:
					"`college` for the profile's College section, `high_school` for its High school section. Null on a professional-mode profile, whose intro doesn't say which.",
			},
			degree: {
				type: 'string',
				nullable: true,
				description:
					"Degree, such as `PhD` or `MA`, when the profile lists one. Null on a professional-mode profile, whose intro doesn't say.",
			},
			concentration: {
				type: 'string',
				nullable: true,
				description:
					'Subject studied, such as `Music Composition`, when the profile lists one.',
			},
			period: {
				type: 'string',
				nullable: true,
				description:
					"Class year or dates as the profile shows them, such as `Class of 2014` or `December 31, 2020 - Present`. Null on a professional-mode profile, whose intro doesn't say.",
			},
			current: {
				type: 'boolean',
				description:
					'Whether the person still studies there (`Studies at …`, or a period that ends `Present`).',
			},
			url: { type: 'string', nullable: true },
		},
	}),
	'facebook.Host': () => ({
		type: 'object',
		properties: {
			id: { type: 'string', nullable: true },
			name: { type: 'string', nullable: true },
			type: { type: 'string', nullable: true },
			url: { type: 'string', nullable: true },
			isVerified: { type: 'boolean', nullable: true },
			profilePictureUrl: { type: 'string', nullable: true },
		},
	}),
	'facebook.HostedMedia': () => ({
		type: 'object',
		properties: {
			status: { type: 'string', enum: ['stored', 'failed'] },
			type: { type: 'string', enum: ['image', 'video'] },
			role: { type: 'string', enum: ['display', 'thumbnail', 'video'] },
			originalUrl: {
				type: 'string',
				description:
					'Original CDN URL that was requested for hosting. Still transient; prefer `url` when status is stored.',
			},
			url: {
				type: 'string',
				description:
					'Public HTTPS URL of the stored file on the media CDN when status is stored. The link stays valid until the file is deleted at `retainedUntil`; save the file if you need it longer.',
			},
			expiresAt: {
				type: 'string',
				description:
					'ISO-8601 timestamp when the returned URL stops working. Same as `retainedUntil`, because the link stays valid until the file is deleted.',
			},
			retainedUntil: {
				type: 'string',
				description:
					'ISO-8601 timestamp when the stored object is deleted from SocialFetch storage (90-day tier).',
			},
			mime: { type: 'string' },
			bytes: { type: 'integer' },
			width: { type: 'integer', nullable: true },
			height: { type: 'integer', nullable: true },
			entityId: {
				type: 'string',
				description:
					'Opaque parent entity id for this asset (post, reel, photo, or video id).',
			},
			postId: {
				type: 'string',
				description:
					'Legacy Instagram media id alias for `entityId`. Prefer `entityId`.',
			},
			errorCode: { type: 'string' },
			errorMessage: { type: 'string' },
		},
	}),
	'facebook.Label': () => ({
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
	'facebook.LinkAttachment': () => ({
		type: 'object',
		properties: {
			url: { type: 'string', nullable: true },
			title: { type: 'string', nullable: true },
			imageUrl: { type: 'string', nullable: true },
			description: { type: 'string', nullable: true },
			source: {
				type: 'string',
				nullable: true,
				description:
					'Site name or domain shown on the link preview when available.',
			},
		},
	}),
	'facebook.Monday': () => ({
		type: 'object',
		properties: {
			open: { type: 'string', nullable: true },
			close: { type: 'string', nullable: true },
			intervals: {
				type: 'array',
				items: {
					type: 'object',
					properties: {
						open: { type: 'string', nullable: true },
						close: { type: 'string', nullable: true },
					},
				},
			},
			text: { type: 'string' },
		},
	}),
	'facebook.Page': () => ({
		type: 'object',
		properties: {
			id: { type: 'string', nullable: true },
			name: { type: 'string', nullable: true },
			url: { type: 'string', nullable: true },
			isDeleted: { type: 'boolean', nullable: true },
			profilePictureUrl: { type: 'string', nullable: true },
			likeCount: { type: 'integer', nullable: true },
			categories: { type: 'array', items: { type: 'string' } },
		},
	}),
	'facebook.Page2': () => ({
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
	'facebook.Page3': () => ({
		type: 'object',
		properties: {
			nextCursor: {
				type: 'string',
				nullable: true,
				description:
					'Cursor to pass as `cursor` in the next request when `hasMore` is true; otherwise null.',
			},
			hasMore: { type: 'boolean' },
		},
	}),
	'facebook.Price': () => ({
		type: 'object',
		properties: {
			formattedAmount: { type: 'string', nullable: true },
			amount: { type: 'number', nullable: true },
			amountWithOffsetInCurrency: { type: 'number', nullable: true },
		},
	}),
	'facebook.Work': () => ({
		type: 'object',
		properties: {
			employer: { type: 'string' },
			title: {
				type: 'string',
				nullable: true,
				description:
					'Job title, such as `Artistic Director`. Null when the profile names only the employer (`Works at …`).',
			},
			location: {
				type: 'string',
				nullable: true,
				description:
					"Where the job is or was, such as `Oakland, California`. Null on a professional-mode profile, whose intro doesn't say.",
			},
			period: {
				type: 'string',
				nullable: true,
				description:
					"Dates as the profile shows them, such as `July 2021 - Present` or `2013 - 2017`. Null on a professional-mode profile, whose intro doesn't say.",
			},
			current: {
				type: 'boolean',
				description:
					'Whether the job is current: false for `Worked at …`, `Former …` and a period that has ended.',
			},
			url: { type: 'string', nullable: true },
		},
	}),
};
