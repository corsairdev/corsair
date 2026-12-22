// Generated from https://www.socialfetch.dev/openapi.json. Edit the generator, not this file.
// Built on first use, one entry at a time. `unknown`: TypeScript widens literals this
// large and then rejects them, so manifest.ts gives them their type and a test checks each.
export const flickrOperations: Record<string, () => unknown> = {
	'flickr.getAlbum': () => ({
		vendorId: 'flickr.albums.get',
		method: 'GET',
		path: '/v1/flickr/albums/{albumId}',
		fields: [
			['albumId', 'path', 'albumId'],
			['userId', 'query', 'userId'],
			['cursor', 'query', 'cursor'],
			['page', 'query', 'page'],
			['limit', 'query', 'limit'],
		],
		input: {
			type: 'object',
			properties: {
				albumId: {
					anyOf: [
						{ type: 'string', pattern: '^[0-9]{1,20}$' },
						{ type: 'integer' },
					],
					description:
						'Album id, e.g. `72157634976795888`. The album must belong to `userId`.',
				},
				userId: {
					anyOf: [
						{
							type: 'string',
							minLength: 1,
							maxLength: 80,
							pattern:
								'^(?:[0-9]{1,20}@N[0-9]{2}|[A-Za-z0-9][A-Za-z0-9._-]{0,79})$',
						},
						{ type: 'integer' },
					],
					description:
						'Owner of the album, as an NSID (`8623220@N02`) or a path alias (`bees`). The album must belong to this user.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 2048,
					description:
						'Cursor from `page.nextCursor` of the previous response. It only works with the same filters. Send it without `page`; it keeps the page size it was issued with, so `limit` may be sent again and has no effect.',
				},
				page: {
					type: 'integer',
					minimum: 1,
					maximum: 1000000,
					description:
						'Page number, 1-based. Default: 1. A page past the last returns an empty list with `hasMore: false`. Prefer `cursor` when continuing.',
				},
				limit: {
					type: 'integer',
					minimum: 1,
					maximum: 100,
					description: 'Rows per page, 1 to 100. Default: 100.',
				},
			},
			required: ['albumId', 'userId'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found', 'hidden', 'private', 'restricted'],
					description:
						'`found` when the entity exists; `not_found` when it does not exist or was deleted; `hidden` when the owner hides the data (EXIF); `private` when the group or pool is member-only; `restricted` when the group is age-restricted.',
				},
				album: { $ref: 'flickr.Album', nullable: true },
				photos: { type: 'array', items: { $ref: 'flickr.Photo' } },
				page: { $ref: 'flickr.Page' },
			},
		},
	}),
	'flickr.getGallery': () => ({
		vendorId: 'flickr.galleries.get',
		method: 'GET',
		path: '/v1/flickr/galleries/{galleryId}',
		fields: [
			['galleryId', 'path', 'galleryId'],
			['cursor', 'query', 'cursor'],
			['page', 'query', 'page'],
			['limit', 'query', 'limit'],
		],
		input: {
			type: 'object',
			properties: {
				galleryId: {
					anyOf: [
						{ type: 'string', pattern: '^(?:[0-9]+-)?[0-9]{1,20}$' },
						{ type: 'integer' },
					],
					description: 'Gallery id, e.g. `72157716271339617`.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 2048,
					description:
						'Cursor from `page.nextCursor` of the previous response. It only works with the same filters. Send it without `page`; it keeps the page size it was issued with, so `limit` may be sent again and has no effect.',
				},
				page: {
					type: 'integer',
					minimum: 1,
					maximum: 1000000,
					description:
						'Page number, 1-based. Default: 1. A page past the last returns an empty list with `hasMore: false`. Prefer `cursor` when continuing.',
				},
				limit: {
					type: 'integer',
					minimum: 1,
					maximum: 100,
					description: 'Rows per page, 1 to 100. Default: 100.',
				},
			},
			required: ['galleryId'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found', 'hidden', 'private', 'restricted'],
					description:
						'`found` when the entity exists; `not_found` when it does not exist or was deleted; `hidden` when the owner hides the data (EXIF); `private` when the group or pool is member-only; `restricted` when the group is age-restricted.',
				},
				gallery: { $ref: 'flickr.Gallery', nullable: true },
				photos: { type: 'array', items: { $ref: 'flickr.Photo' } },
				page: { $ref: 'flickr.Page' },
				photosAvailable: {
					type: 'boolean',
					description:
						'False when the gallery metadata is present but its photo list is unavailable; `photos` is then empty and the answer is degraded.',
				},
			},
		},
	}),
	'flickr.getGroup': () => ({
		vendorId: 'flickr.groups.get',
		method: 'GET',
		path: '/v1/flickr/groups/{groupId}',
		fields: [['groupId', 'path', 'groupId']],
		input: {
			type: 'object',
			properties: {
				groupId: {
					anyOf: [
						{
							type: 'string',
							minLength: 1,
							maxLength: 80,
							pattern:
								'^(?:[0-9]{1,20}@N[0-9]{2}|[A-Za-z0-9][A-Za-z0-9._-]{0,79})$',
						},
						{ type: 'integer' },
					],
					description:
						'Group NSID (`34427469792@N01`) or path alias (`central`).',
				},
			},
			required: ['groupId'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found', 'hidden', 'private', 'restricted'],
					description:
						'`found` when the entity exists; `not_found` when it does not exist or was deleted; `hidden` when the owner hides the data (EXIF); `private` when the group or pool is member-only; `restricted` when the group is age-restricted.',
				},
				group: {
					type: 'object',
					nullable: true,
					properties: {
						id: { type: 'string' },
						alias: { type: 'string', nullable: true },
						name: { type: 'string', nullable: true },
						description: { type: 'string', nullable: true },
						rules: { type: 'string', nullable: true },
						counts: { $ref: 'flickr.Count' },
						privacy: { type: 'string', nullable: true },
						createdAt: { type: 'string', nullable: true },
						lastActivityAt: { type: 'string', nullable: true },
						isEighteenPlus: { type: 'boolean', nullable: true },
						invitationOnly: { type: 'boolean', nullable: true },
						isPoolModerated: { type: 'boolean', nullable: true },
						roles: {
							type: 'object',
							additionalProperties: { type: 'string', nullable: true },
						},
						iconUrl: { type: 'string', nullable: true },
						coverPhoto: { $ref: 'flickr.CoverPhoto', nullable: true },
						classification: { type: 'string', nullable: true },
						restrictions: {
							type: 'object',
							properties: {
								photosOk: { type: 'boolean', nullable: true },
								videosOk: { type: 'boolean', nullable: true },
								imagesOk: { type: 'boolean', nullable: true },
								screensOk: { type: 'boolean', nullable: true },
								artOk: { type: 'boolean', nullable: true },
								virtualOk: { type: 'boolean', nullable: true },
								safeOk: { type: 'boolean', nullable: true },
								moderateOk: { type: 'boolean', nullable: true },
								restrictedOk: { type: 'boolean', nullable: true },
								hasGeo: { type: 'boolean', nullable: true },
							},
						},
						activitySignals: {
							type: 'object',
							properties: {
								lastActivityAt: { type: 'string', nullable: true },
								lastComputedAt: { type: 'string', nullable: true },
								postsThisWeek: { type: 'integer', nullable: true },
								photosThisWeek: { type: 'integer', nullable: true },
								activeMembersThisWeek: { type: 'integer', nullable: true },
								newMembersThisWeek: { type: 'integer', nullable: true },
								moderatorPresent: { type: 'boolean', nullable: true },
							},
						},
						blast: {
							type: 'object',
							nullable: true,
							properties: {
								text: { type: 'string', nullable: true },
								dateAdded: { type: 'string', nullable: true },
								userId: {
									type: 'string',
									nullable: true,
									description:
										'Numeric account id of the member who pinned it; not an NSID.',
								},
							},
						},
						throttle: {
							type: 'object',
							nullable: true,
							properties: {
								count: {
									type: 'integer',
									nullable: true,
									description:
										'Photos a member may add in the window; null when no limit applies.',
								},
								mode: {
									type: 'string',
									nullable: true,
									description:
										'Posting window: `day`, `week`, `month` or `ever`; `none` or `disabled` when no window applies.',
								},
							},
						},
					},
				},
			},
		},
	}),
	'flickr.getPhoto': () => ({
		vendorId: 'flickr.photo.get',
		method: 'GET',
		path: '/v1/flickr/photos/{photoId}',
		fields: [['photoId', 'path', 'photoId']],
		input: {
			type: 'object',
			properties: {
				photoId: {
					anyOf: [
						{ type: 'string', pattern: '^[0-9]{1,20}$' },
						{ type: 'integer' },
					],
					description: 'Photo id, e.g. `2362225867`.',
				},
			},
			required: ['photoId'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found', 'hidden', 'private', 'restricted'],
					description:
						'`found` when the entity exists; `not_found` when it does not exist or was deleted; `hidden` when the owner hides the data (EXIF); `private` when the group or pool is member-only; `restricted` when the group is age-restricted.',
				},
				photo: { $ref: 'flickr.Photo', nullable: true },
			},
		},
	}),
	'flickr.getPhotoContexts': () => ({
		vendorId: 'flickr.photos.contexts.get',
		method: 'GET',
		path: '/v1/flickr/photos/{photoId}/contexts',
		fields: [['photoId', 'path', 'photoId']],
		input: {
			type: 'object',
			properties: {
				photoId: {
					anyOf: [
						{ type: 'string', pattern: '^[0-9]{1,20}$' },
						{ type: 'integer' },
					],
					description: 'Photo id, e.g. `2362225867`.',
				},
			},
			required: ['photoId'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found', 'hidden', 'private', 'restricted'],
					description:
						'`found` when the entity exists; `not_found` when it does not exist or was deleted; `hidden` when the owner hides the data (EXIF); `private` when the group or pool is member-only; `restricted` when the group is age-restricted.',
				},
				photoId: { type: 'string' },
				streams: {
					type: 'array',
					description:
						'The photostreams the photo appears in, as the people who own them.',
					items: { $ref: 'flickr.Owner' },
				},
				albums: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							id: { type: 'string' },
							title: { type: 'string', nullable: true },
							owner: { $ref: 'flickr.Owner', nullable: true },
							photoCount: { type: 'integer', nullable: true },
							videoCount: { type: 'integer', nullable: true },
							views: { type: 'integer', nullable: true },
							primaryPhotoId: { type: 'string', nullable: true },
						},
					},
				},
				groups: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							id: { type: 'string', nullable: true },
							alias: { type: 'string', nullable: true },
							name: { type: 'string', nullable: true },
							memberCount: { type: 'integer', nullable: true },
							poolCount: { type: 'integer', nullable: true },
							iconUrl: { type: 'string', nullable: true },
							coverPhoto: { $ref: 'flickr.CoverPhoto', nullable: true },
						},
					},
				},
			},
		},
	}),
	'flickr.getPhotoExif': () => ({
		vendorId: 'flickr.photos.exif.get',
		method: 'GET',
		path: '/v1/flickr/photos/{photoId}/exif',
		fields: [['photoId', 'path', 'photoId']],
		input: {
			type: 'object',
			properties: {
				photoId: {
					anyOf: [
						{ type: 'string', pattern: '^[0-9]{1,20}$' },
						{ type: 'integer' },
					],
					description: 'Photo id, e.g. `2362225867`.',
				},
			},
			required: ['photoId'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found', 'hidden', 'private', 'restricted'],
					description:
						'`found` when the entity exists; `not_found` when it does not exist or was deleted; `hidden` when the owner hides the data (EXIF); `private` when the group or pool is member-only; `restricted` when the group is age-restricted.',
				},
				photoId: { type: 'string' },
				camera: { type: 'string', nullable: true },
				exif: {
					type: 'array',
					description:
						"The photo's EXIF tags, with location, serial and owner tags removed.",
					items: {
						type: 'object',
						properties: {
							tagspace: { type: 'string', nullable: true },
							tagspaceId: { type: 'integer', nullable: true },
							tag: { type: 'string', nullable: true },
							label: { type: 'string', nullable: true },
							value: { type: 'string', nullable: true },
							displayValue: { type: 'string', nullable: true },
						},
					},
				},
				filtered: {
					type: 'array',
					items: { type: 'string', enum: ['gps', 'serial', 'owner'] },
				},
			},
		},
	}),
	'flickr.getUser': () => ({
		vendorId: 'flickr.users.get',
		method: 'GET',
		path: '/v1/flickr/users/{userId}',
		fields: [['userId', 'path', 'userId']],
		input: {
			type: 'object',
			properties: {
				userId: {
					anyOf: [
						{
							type: 'string',
							minLength: 1,
							maxLength: 80,
							pattern:
								'^(?:[0-9]{1,20}@N[0-9]{2}|[A-Za-z0-9][A-Za-z0-9._-]{0,79})$',
						},
						{ type: 'integer' },
					],
					description: 'NSID (`12037949754@N01`) or path alias (`bees`).',
				},
			},
			required: ['userId'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found', 'hidden', 'private', 'restricted'],
					description:
						'`found` when the entity exists; `not_found` when it does not exist or was deleted; `hidden` when the owner hides the data (EXIF); `private` when the group or pool is member-only; `restricted` when the group is age-restricted.',
				},
				user: {
					type: 'object',
					nullable: true,
					properties: {
						id: { type: 'string', nullable: true },
						alias: { type: 'string', nullable: true },
						name: { type: 'string', nullable: true },
						realName: { type: 'string', nullable: true },
						location: { type: 'string', nullable: true },
						isPro: { type: 'boolean', nullable: true },
						proTier: { type: 'string', nullable: true },
						createdAt: { type: 'string', nullable: true },
						avatar: {
							type: 'object',
							properties: {
								small: { type: 'string', nullable: true },
								medium: { type: 'string', nullable: true },
								large: { type: 'string', nullable: true },
							},
						},
						profileUrl: { type: 'string', nullable: true },
						photosUrl: { type: 'string', nullable: true },
						description: { type: 'string', nullable: true },
						descriptionText: {
							type: 'string',
							nullable: true,
							description:
								'Profile text as plain text, with markup removed and entities decoded.',
						},
						email: {
							type: 'string',
							nullable: true,
							description:
								'Email address the person typed into their public profile contact field; null when not shown.',
						},
						hometown: { type: 'string', nullable: true },
						city: { type: 'string', nullable: true },
						country: { type: 'string', nullable: true },
						occupation: { type: 'string', nullable: true },
						website: { type: 'string', nullable: true },
						firstName: { type: 'string', nullable: true },
						lastName: { type: 'string', nullable: true },
						social: {
							type: 'object',
							description:
								'Handles typed into the public profile and the URLs for them.',
							properties: {
								facebook: { type: 'string', nullable: true },
								facebookUrl: { type: 'string', nullable: true },
								instagram: { type: 'string', nullable: true },
								instagramUrl: { type: 'string', nullable: true },
								twitter: { type: 'string', nullable: true },
								twitterUrl: { type: 'string', nullable: true },
								tumblr: { type: 'string', nullable: true },
								tumblrUrl: { type: 'string', nullable: true },
								pinterest: { type: 'string', nullable: true },
								pinterestUrl: { type: 'string', nullable: true },
							},
						},
						testimonials: {
							type: 'array',
							items: {
								type: 'object',
								properties: {
									id: { type: 'string' },
									byUser: { $ref: 'flickr.Owner', nullable: true },
									body: { type: 'string', nullable: true },
									createdAt: { type: 'string', nullable: true },
								},
							},
						},
						popularPhotos: { type: 'array', items: { $ref: 'flickr.Photo' } },
						showcaseAlbumId: { type: 'string', nullable: true },
						coverPhoto: { $ref: 'flickr.CoverPhoto', nullable: true },
						counts: {
							type: 'object',
							properties: {
								photos: { type: 'integer', nullable: true },
								followers: { type: 'integer', nullable: true },
								following: { type: 'integer', nullable: true },
								views: { type: 'integer', nullable: true },
								tags: {
									type: 'integer',
									nullable: true,
									description:
										"Tagged photos, as the public profile reports them; this can differ slightly from the user's tag list.",
								},
								geotagged: { type: 'integer', nullable: true },
								favorites: { type: 'integer', nullable: true },
								photosInGroups: { type: 'integer', nullable: true },
							},
						},
					},
				},
				profileAvailable: {
					type: 'boolean',
					description:
						'False when the account was found but the public profile record was not available; profile fields are then null.',
				},
				countsAvailable: {
					type: 'boolean',
					description:
						'False when the follower, following, view and other totals are unavailable; those counts and the related fields are then null or empty.',
				},
			},
		},
	}),
	'flickr.listCommonsInstitutions': () => ({
		vendorId: 'flickr.commons.institutions.list',
		method: 'GET',
		path: '/v1/flickr/commons/institutions',
		fields: [],
		input: { type: 'object', properties: {}, required: [] },
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found', 'hidden', 'private', 'restricted'],
					description:
						'`found` when the entity exists; `not_found` when it does not exist or was deleted; `hidden` when the owner hides the data (EXIF); `private` when the group or pool is member-only; `restricted` when the group is age-restricted.',
				},
				institutions: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							id: { type: 'string' },
							name: { type: 'string', nullable: true },
							launchedAt: { type: 'string', nullable: true },
							urls: {
								type: 'object',
								properties: {
									site: { type: 'string', nullable: true },
									license: { type: 'string', nullable: true },
									flickr: { type: 'string', nullable: true },
								},
							},
						},
					},
				},
			},
		},
	}),
	'flickr.listExplore': () => ({
		vendorId: 'flickr.explore.list',
		method: 'GET',
		path: '/v1/flickr/explore',
		fields: [
			['cursor', 'query', 'cursor'],
			['page', 'query', 'page'],
			['limit', 'query', 'limit'],
			['date', 'query', 'date'],
		],
		input: {
			type: 'object',
			properties: {
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 2048,
					description:
						'Cursor from `page.nextCursor` of the previous response. It only works with the same filters. Send it without `page`; it keeps the page size it was issued with, so `limit` may be sent again and has no effect.',
				},
				page: {
					type: 'integer',
					minimum: 1,
					maximum: 1000000,
					description:
						'Page number, 1-based. Default: 1. A page past the last returns an empty list with `hasMore: false`. Prefer `cursor` when continuing.',
				},
				limit: {
					type: 'integer',
					minimum: 1,
					maximum: 100,
					description: 'Rows per page, 1 to 100. Default: 100.',
				},
				date: {
					type: 'string',
					description:
						'Day, `YYYY-MM-DD`. Explore began in 2004; earlier days are empty. Default: the latest published day, which is yesterday (UTC) once its list is out and the day before until then.',
				},
			},
			required: [],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found', 'hidden', 'private', 'restricted'],
					description:
						'`found` when the entity exists; `not_found` when it does not exist or was deleted; `hidden` when the owner hides the data (EXIF); `private` when the group or pool is member-only; `restricted` when the group is age-restricted.',
				},
				date: {
					type: 'string',
					description:
						'The day of this result. When no `date` was sent, the latest published day.',
				},
				photos: { type: 'array', items: { $ref: 'flickr.Photo' } },
				page: { $ref: 'flickr.Page' },
			},
		},
	}),
	'flickr.listGalleryComments': () => ({
		vendorId: 'flickr.galleries.comments.list',
		method: 'GET',
		path: '/v1/flickr/galleries/{galleryId}/comments',
		fields: [
			['galleryId', 'path', 'galleryId'],
			['cursor', 'query', 'cursor'],
			['page', 'query', 'page'],
			['limit', 'query', 'limit'],
			['labels', 'query', 'labels'],
		],
		input: {
			type: 'object',
			properties: {
				galleryId: {
					anyOf: [
						{ type: 'string', pattern: '^(?:[0-9]+-)?[0-9]{1,20}$' },
						{ type: 'integer' },
					],
					description: 'Gallery id, e.g. `72157716271339617`.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 2048,
					description:
						'Cursor from `page.nextCursor` of the previous response. It only works with the same filters. Send it without `page`; it keeps the page size it was issued with, so `limit` may be sent again and has no effect.',
				},
				page: {
					type: 'integer',
					minimum: 1,
					maximum: 1000000,
					description:
						'Page number, 1-based. Default: 1. A page past the last returns an empty list with `hasMore: false`. Prefer `cursor` when continuing.',
				},
				limit: {
					type: 'integer',
					minimum: 1,
					maximum: 100,
					description: 'Rows per page, 1 to 100. Default: 100.',
				},
				labels: {
					type: 'boolean',
					description:
						'Free AI labels on each row of the list, on by default. Each row gets `labels`: `question`, `complaint`, `purchaseIntent` and `sponsored` (true or false) and `sentiment` (`positive`, `neutral` or `negative`). Labels are model estimates and are never charged. Labels already made come back at once; the answer waits up to 0.7 seconds for new ones, and a row not labelled by then has `labels: null` and is labelled for your next call. Pass `true` to wait up to 2.5 seconds, or `false` to leave them out.',
				},
			},
			required: ['galleryId'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found', 'hidden', 'private', 'restricted'],
					description:
						'`found` when the entity exists; `not_found` when it does not exist or was deleted; `hidden` when the owner hides the data (EXIF); `private` when the group or pool is member-only; `restricted` when the group is age-restricted.',
				},
				galleryId: { type: 'string' },
				comments: { type: 'array', items: { $ref: 'flickr.Comment' } },
				page: { $ref: 'flickr.Page' },
			},
		},
	}),
	'flickr.listGroupDiscussionReplies': () => ({
		vendorId: 'flickr.groups.discussions.replies.list',
		method: 'GET',
		path: '/v1/flickr/groups/{groupId}/discussions/{topicId}/replies',
		fields: [
			['groupId', 'path', 'groupId'],
			['topicId', 'path', 'topicId'],
			['cursor', 'query', 'cursor'],
			['page', 'query', 'page'],
			['limit', 'query', 'limit'],
		],
		input: {
			type: 'object',
			properties: {
				groupId: {
					anyOf: [
						{
							type: 'string',
							minLength: 1,
							maxLength: 80,
							pattern:
								'^(?:[0-9]{1,20}@N[0-9]{2}|[A-Za-z0-9][A-Za-z0-9._-]{0,79})$',
						},
						{ type: 'integer' },
					],
					description:
						'Group NSID (`34427469792@N01`) or path alias (`central`).',
				},
				topicId: {
					anyOf: [
						{ type: 'string', pattern: '^[0-9]{1,20}$' },
						{ type: 'integer' },
					],
					description: 'Discussion topic id, e.g. `72157627531743181`.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 2048,
					description:
						'Cursor from `page.nextCursor` of the previous response. It only works with the same filters. Send it without `page`; it keeps the page size it was issued with, so `limit` may be sent again and has no effect.',
				},
				page: {
					type: 'integer',
					minimum: 1,
					maximum: 1000000,
					description:
						'Page number, 1-based. Default: 1. A page past the last returns an empty list with `hasMore: false`. Prefer `cursor` when continuing.',
				},
				limit: {
					type: 'integer',
					minimum: 1,
					maximum: 100,
					description: 'Rows per page, 1 to 100. Default: 100.',
				},
			},
			required: ['groupId', 'topicId'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found', 'hidden', 'private', 'restricted'],
					description:
						'`found` when the entity exists; `not_found` when it does not exist or was deleted; `hidden` when the owner hides the data (EXIF); `private` when the group or pool is member-only; `restricted` when the group is age-restricted.',
				},
				topic: { $ref: 'flickr.Topic', nullable: true },
				replies: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							id: { type: 'string' },
							message: { type: 'string', nullable: true },
							author: { $ref: 'flickr.Author' },
							createdAt: { type: 'string', nullable: true },
							lastEditAt: { type: 'string', nullable: true },
						},
					},
				},
				page: { $ref: 'flickr.Page' },
			},
		},
	}),
	'flickr.listGroupDiscussions': () => ({
		vendorId: 'flickr.groups.discussions.list',
		method: 'GET',
		path: '/v1/flickr/groups/{groupId}/discussions',
		fields: [
			['groupId', 'path', 'groupId'],
			['cursor', 'query', 'cursor'],
			['page', 'query', 'page'],
			['limit', 'query', 'limit'],
		],
		input: {
			type: 'object',
			properties: {
				groupId: {
					anyOf: [
						{
							type: 'string',
							minLength: 1,
							maxLength: 80,
							pattern:
								'^(?:[0-9]{1,20}@N[0-9]{2}|[A-Za-z0-9][A-Za-z0-9._-]{0,79})$',
						},
						{ type: 'integer' },
					],
					description:
						'Group NSID (`34427469792@N01`) or path alias (`central`).',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 2048,
					description:
						'Cursor from `page.nextCursor` of the previous response. It only works with the same filters. Send it without `page`; it keeps the page size it was issued with, so `limit` may be sent again and has no effect.',
				},
				page: {
					type: 'integer',
					minimum: 1,
					maximum: 1000000,
					description:
						'Page number, 1-based. Default: 1. A page past the last returns an empty list with `hasMore: false`. Prefer `cursor` when continuing.',
				},
				limit: {
					type: 'integer',
					minimum: 1,
					maximum: 100,
					description: 'Rows per page, 1 to 100. Default: 100.',
				},
			},
			required: ['groupId'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found', 'hidden', 'private', 'restricted'],
					description:
						'`found` when the entity exists; `not_found` when it does not exist or was deleted; `hidden` when the owner hides the data (EXIF); `private` when the group or pool is member-only; `restricted` when the group is age-restricted.',
				},
				group: {
					type: 'object',
					nullable: true,
					properties: {
						id: { type: 'string', nullable: true },
						alias: { type: 'string', nullable: true },
						name: { type: 'string', nullable: true },
						memberCount: { type: 'integer', nullable: true },
					},
				},
				topics: { type: 'array', items: { $ref: 'flickr.Topic' } },
				page: { $ref: 'flickr.Page' },
			},
		},
	}),
	'flickr.listGroupPhotos': () => ({
		vendorId: 'flickr.groups.photos.list',
		method: 'GET',
		path: '/v1/flickr/groups/{groupId}/photos',
		fields: [
			['groupId', 'path', 'groupId'],
			['cursor', 'query', 'cursor'],
			['page', 'query', 'page'],
			['limit', 'query', 'limit'],
		],
		input: {
			type: 'object',
			properties: {
				groupId: {
					anyOf: [
						{
							type: 'string',
							minLength: 1,
							maxLength: 80,
							pattern:
								'^(?:[0-9]{1,20}@N[0-9]{2}|[A-Za-z0-9][A-Za-z0-9._-]{0,79})$',
						},
						{ type: 'integer' },
					],
					description:
						'Group NSID (`34427469792@N01`) or path alias (`central`).',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 2048,
					description:
						'Cursor from `page.nextCursor` of the previous response. It only works with the same filters. Send it without `page`; it keeps the page size it was issued with, so `limit` may be sent again and has no effect.',
				},
				page: {
					type: 'integer',
					minimum: 1,
					maximum: 1000000,
					description:
						'Page number, 1-based. Default: 1. A page past the last returns an empty list with `hasMore: false`. Prefer `cursor` when continuing.',
				},
				limit: {
					type: 'integer',
					minimum: 1,
					maximum: 100,
					description: 'Rows per page, 1 to 100. Default: 100.',
				},
			},
			required: ['groupId'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found', 'hidden', 'private', 'restricted'],
					description:
						'`found` when the entity exists; `not_found` when it does not exist or was deleted; `hidden` when the owner hides the data (EXIF); `private` when the group or pool is member-only; `restricted` when the group is age-restricted.',
				},
				group: { $ref: 'flickr.Group', nullable: true },
				photos: { type: 'array', items: { $ref: 'flickr.Photo' } },
				page: { $ref: 'flickr.Page' },
				partial: {
					type: 'boolean',
					description:
						'True when the pool has more items than this endpoint can reach; `page.reachableItems` says how many are reachable.',
				},
			},
		},
	}),
	'flickr.listLatest': () => ({
		vendorId: 'flickr.feed.latest.list',
		method: 'GET',
		path: '/v1/flickr/photos/latest',
		fields: [
			['tags', 'query', 'tags'],
			['tagMode', 'query', 'tagMode'],
			['userId', 'query', 'userId'],
			['language', 'query', 'language'],
		],
		input: {
			type: 'object',
			properties: {
				tags: {
					type: 'string',
					minLength: 1,
					maxLength: 300,
					description: 'Space- or comma-separated tags.',
				},
				tagMode: {
					type: 'string',
					enum: ['all', 'any'],
					description: 'Whether every tag or any tag must match. Default: all.',
				},
				userId: {
					anyOf: [
						{ type: 'string', minLength: 1, maxLength: 300 },
						{ type: 'integer' },
					],
					description:
						'One NSID or a comma-separated list of NSIDs. Path aliases are not accepted by this feed.',
				},
				language: {
					type: 'string',
					minLength: 2,
					maxLength: 20,
					description: 'Feed language, e.g. `ja-jp`.',
				},
			},
			required: [],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found', 'hidden', 'private', 'restricted'],
					description:
						'`found` when the entity exists; `not_found` when it does not exist or was deleted; `hidden` when the owner hides the data (EXIF); `private` when the group or pool is member-only; `restricted` when the group is age-restricted.',
				},
				title: { type: 'string', nullable: true },
				link: { type: 'string', nullable: true },
				modified: { type: 'string', nullable: true },
				items: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							title: { type: 'string', nullable: true },
							link: { type: 'string', nullable: true },
							imageUrl: { type: 'string', nullable: true },
							dateTaken: { type: 'string', nullable: true },
							published: { type: 'string', nullable: true },
							authorName: { type: 'string', nullable: true },
							authorId: { type: 'string', nullable: true },
							tags: { type: 'array', items: { type: 'string' } },
							description: {
								type: 'string',
								nullable: true,
								description:
									'Description as HTML, with the `posted a photo:` line removed.',
							},
						},
					},
				},
			},
		},
	}),
	'flickr.listPhotoComments': () => ({
		vendorId: 'flickr.photos.comments.list',
		method: 'GET',
		path: '/v1/flickr/photos/{photoId}/comments',
		fields: [
			['photoId', 'path', 'photoId'],
			['cursor', 'query', 'cursor'],
			['page', 'query', 'page'],
			['limit', 'query', 'limit'],
			['labels', 'query', 'labels'],
		],
		input: {
			type: 'object',
			properties: {
				photoId: {
					anyOf: [
						{ type: 'string', pattern: '^[0-9]{1,20}$' },
						{ type: 'integer' },
					],
					description: 'Photo id, e.g. `2362225867`.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 2048,
					description:
						'Cursor from `page.nextCursor` of the previous response. It only works with the same filters. Send it without `page`; it keeps the page size it was issued with, so `limit` may be sent again and has no effect.',
				},
				page: {
					type: 'integer',
					minimum: 1,
					maximum: 1000000,
					description:
						'Page number, 1-based. Default: 1. A page past the last returns an empty list with `hasMore: false`. Prefer `cursor` when continuing.',
				},
				limit: {
					type: 'integer',
					minimum: 1,
					maximum: 100,
					description: 'Rows per page, 1 to 100. Default: 100.',
				},
				labels: {
					type: 'boolean',
					description:
						'Free AI labels on each row of the list, on by default. Each row gets `labels`: `question`, `complaint`, `purchaseIntent` and `sponsored` (true or false) and `sentiment` (`positive`, `neutral` or `negative`). Labels are model estimates and are never charged. Labels already made come back at once; the answer waits up to 0.7 seconds for new ones, and a row not labelled by then has `labels: null` and is labelled for your next call. Pass `true` to wait up to 2.5 seconds, or `false` to leave them out.',
				},
			},
			required: ['photoId'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found', 'hidden', 'private', 'restricted'],
					description:
						'`found` when the entity exists; `not_found` when it does not exist or was deleted; `hidden` when the owner hides the data (EXIF); `private` when the group or pool is member-only; `restricted` when the group is age-restricted.',
				},
				photoId: { type: 'string' },
				comments: { type: 'array', items: { $ref: 'flickr.Comment' } },
				page: { $ref: 'flickr.Page' },
			},
		},
	}),
	'flickr.listPhotoFavorites': () => ({
		vendorId: 'flickr.photos.favorites.list',
		method: 'GET',
		path: '/v1/flickr/photos/{photoId}/favorites',
		fields: [
			['photoId', 'path', 'photoId'],
			['cursor', 'query', 'cursor'],
			['page', 'query', 'page'],
			['limit', 'query', 'limit'],
		],
		input: {
			type: 'object',
			properties: {
				photoId: {
					anyOf: [
						{ type: 'string', pattern: '^[0-9]{1,20}$' },
						{ type: 'integer' },
					],
					description: 'Photo id, e.g. `2362225867`.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 2048,
					description:
						'Cursor from `page.nextCursor` of the previous response. It only works with the same filters. Send it without `page`; it keeps the page size it was issued with, so `limit` may be sent again and has no effect.',
				},
				page: {
					type: 'integer',
					minimum: 1,
					maximum: 1000000,
					description:
						'Page number, 1-based. Default: 1. A page past the last returns an empty list with `hasMore: false`. Prefer `cursor` when continuing.',
				},
				limit: {
					type: 'integer',
					minimum: 1,
					maximum: 100,
					description: 'Rows per page, 1 to 100. Default: 100.',
				},
			},
			required: ['photoId'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found', 'hidden', 'private', 'restricted'],
					description:
						'`found` when the entity exists; `not_found` when it does not exist or was deleted; `hidden` when the owner hides the data (EXIF); `private` when the group or pool is member-only; `restricted` when the group is age-restricted.',
				},
				photoId: { type: 'string' },
				people: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							id: { type: 'string' },
							alias: { type: 'string', nullable: true },
							name: { type: 'string', nullable: true },
							realName: { type: 'string', nullable: true },
							location: { type: 'string', nullable: true },
							description: { type: 'string', nullable: true },
							isPro: { type: 'boolean', nullable: true },
							isDeleted: { type: 'boolean', nullable: true },
							photoCount: { type: 'integer', nullable: true },
							favoritedAt: { type: 'string', nullable: true },
							avatar: {
								type: 'object',
								properties: {
									small: { type: 'string', nullable: true },
									medium: { type: 'string', nullable: true },
									large: { type: 'string', nullable: true },
								},
							},
						},
					},
				},
				page: { $ref: 'flickr.Page' },
			},
		},
	}),
	'flickr.listRelatedTags': () => ({
		vendorId: 'flickr.tags.related.list',
		method: 'GET',
		path: '/v1/flickr/tags/{tag}/related',
		fields: [['tag', 'path', 'tag']],
		input: {
			type: 'object',
			properties: {
				tag: {
					type: 'string',
					minLength: 1,
					maxLength: 140,
					pattern: '^[^\\s,?#&]+$',
					description: 'Tag, in any script, e.g. `sunset` or `日本`.',
				},
			},
			required: ['tag'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found', 'hidden', 'private', 'restricted'],
					description:
						'`found` when the entity exists; `not_found` when it does not exist or was deleted; `hidden` when the owner hides the data (EXIF); `private` when the group or pool is member-only; `restricted` when the group is age-restricted.',
				},
				tag: { type: 'string' },
				tags: { type: 'array', items: { type: 'string' } },
			},
		},
	}),
	'flickr.listTagPhotos': () => ({
		vendorId: 'flickr.tags.photos.list',
		method: 'GET',
		path: '/v1/flickr/tags/{tag}/photos',
		fields: [
			['tag', 'path', 'tag'],
			['cursor', 'query', 'cursor'],
			['page', 'query', 'page'],
			['limit', 'query', 'limit'],
		],
		input: {
			type: 'object',
			properties: {
				tag: {
					type: 'string',
					minLength: 1,
					maxLength: 140,
					pattern: '^[^\\s,?#&]+$',
					description: 'Tag, in any script, e.g. `sunset` or `日本`.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 2048,
					description:
						'Cursor from `page.nextCursor` of the previous response. It only works with the same filters. Send it without `page`; it keeps the page size it was issued with, so `limit` may be sent again and has no effect.',
				},
				page: {
					type: 'integer',
					minimum: 1,
					maximum: 1000000,
					description:
						'Page number, 1-based. Default: 1. A page past the last returns an empty list with `hasMore: false`. Prefer `cursor` when continuing.',
				},
				limit: {
					type: 'integer',
					minimum: 1,
					maximum: 100,
					description: 'Rows per page, 1 to 100. Default: 100.',
				},
			},
			required: ['tag'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found', 'hidden', 'private', 'restricted'],
					description:
						'`found` when the entity exists; `not_found` when it does not exist or was deleted; `hidden` when the owner hides the data (EXIF); `private` when the group or pool is member-only; `restricted` when the group is age-restricted.',
				},
				photos: { type: 'array', items: { $ref: 'flickr.Photo' } },
				page: { $ref: 'flickr.Page' },
			},
		},
	}),
	'flickr.listTrendingTags': () => ({
		vendorId: 'flickr.tags.trending.list',
		method: 'GET',
		path: '/v1/flickr/tags/trending',
		fields: [['period', 'query', 'period']],
		input: {
			type: 'object',
			properties: {
				period: {
					type: 'string',
					enum: ['week', 'day', 'all_time'],
					description: 'Trending window. Default: week.',
				},
			},
			required: [],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found', 'hidden', 'private', 'restricted'],
					description:
						'`found` when the entity exists; `not_found` when it does not exist or was deleted; `hidden` when the owner hides the data (EXIF); `private` when the group or pool is member-only; `restricted` when the group is age-restricted.',
				},
				period: { type: 'string', enum: ['week', 'day', 'all_time'] },
				tags: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							name: { type: 'string' },
							photo: { $ref: 'flickr.Photo', nullable: true },
						},
					},
				},
			},
		},
	}),
	'flickr.listUserAlbums': () => ({
		vendorId: 'flickr.users.albums.list',
		method: 'GET',
		path: '/v1/flickr/users/{userId}/albums',
		fields: [
			['userId', 'path', 'userId'],
			['cursor', 'query', 'cursor'],
			['page', 'query', 'page'],
			['limit', 'query', 'limit'],
		],
		input: {
			type: 'object',
			properties: {
				userId: {
					anyOf: [
						{
							type: 'string',
							minLength: 1,
							maxLength: 80,
							pattern:
								'^(?:[0-9]{1,20}@N[0-9]{2}|[A-Za-z0-9][A-Za-z0-9._-]{0,79})$',
						},
						{ type: 'integer' },
					],
					description: 'NSID (`12037949754@N01`) or path alias (`bees`).',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 2048,
					description:
						'Cursor from `page.nextCursor` of the previous response. It only works with the same filters. Send it without `page`; it keeps the page size it was issued with, so `limit` may be sent again and has no effect.',
				},
				page: {
					type: 'integer',
					minimum: 1,
					maximum: 1000000,
					description:
						'Page number, 1-based. Default: 1. A page past the last returns an empty list with `hasMore: false`. Prefer `cursor` when continuing.',
				},
				limit: {
					type: 'integer',
					minimum: 1,
					maximum: 100,
					description: 'Rows per page, 1 to 100. Default: 100.',
				},
			},
			required: ['userId'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found', 'hidden', 'private', 'restricted'],
					description:
						'`found` when the entity exists; `not_found` when it does not exist or was deleted; `hidden` when the owner hides the data (EXIF); `private` when the group or pool is member-only; `restricted` when the group is age-restricted.',
				},
				user: { $ref: 'flickr.Owner', nullable: true },
				albums: { type: 'array', items: { $ref: 'flickr.Album' } },
				page: { $ref: 'flickr.Page' },
			},
		},
	}),
	'flickr.listUserFavorites': () => ({
		vendorId: 'flickr.users.favorites.list',
		method: 'GET',
		path: '/v1/flickr/users/{userId}/favorites',
		fields: [
			['userId', 'path', 'userId'],
			['cursor', 'query', 'cursor'],
			['page', 'query', 'page'],
			['limit', 'query', 'limit'],
		],
		input: {
			type: 'object',
			properties: {
				userId: {
					anyOf: [
						{
							type: 'string',
							minLength: 1,
							maxLength: 80,
							pattern:
								'^(?:[0-9]{1,20}@N[0-9]{2}|[A-Za-z0-9][A-Za-z0-9._-]{0,79})$',
						},
						{ type: 'integer' },
					],
					description: 'NSID (`12037949754@N01`) or path alias (`bees`).',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 2048,
					description:
						'Cursor from `page.nextCursor` of the previous response. It only works with the same filters. Send it without `page`; it keeps the page size it was issued with, so `limit` may be sent again and has no effect.',
				},
				page: {
					type: 'integer',
					minimum: 1,
					maximum: 1000000,
					description:
						'Page number, 1-based. Default: 1. A page past the last returns an empty list with `hasMore: false`. Prefer `cursor` when continuing.',
				},
				limit: {
					type: 'integer',
					minimum: 1,
					maximum: 100,
					description: 'Rows per page, 1 to 100. Default: 100.',
				},
			},
			required: ['userId'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found', 'hidden', 'private', 'restricted'],
					description:
						'`found` when the entity exists; `not_found` when it does not exist or was deleted; `hidden` when the owner hides the data (EXIF); `private` when the group or pool is member-only; `restricted` when the group is age-restricted.',
				},
				photos: { type: 'array', items: { $ref: 'flickr.Photo' } },
				page: { $ref: 'flickr.Page' },
			},
		},
	}),
	'flickr.listUserFollowing': () => ({
		vendorId: 'flickr.users.following.list',
		method: 'GET',
		path: '/v1/flickr/users/{userId}/following',
		fields: [
			['userId', 'path', 'userId'],
			['cursor', 'query', 'cursor'],
			['page', 'query', 'page'],
			['limit', 'query', 'limit'],
		],
		input: {
			type: 'object',
			properties: {
				userId: {
					anyOf: [
						{
							type: 'string',
							minLength: 1,
							maxLength: 80,
							pattern:
								'^(?:[0-9]{1,20}@N[0-9]{2}|[A-Za-z0-9][A-Za-z0-9._-]{0,79})$',
						},
						{ type: 'integer' },
					],
					description: 'NSID (`12037949754@N01`) or path alias (`bees`).',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 2048,
					description:
						'Cursor from `page.nextCursor` of the previous response. It only works with the same filters. Send it without `page`; it keeps the page size it was issued with, so `limit` may be sent again and has no effect.',
				},
				page: {
					type: 'integer',
					minimum: 1,
					maximum: 1000000,
					description:
						'Page number, 1-based. Default: 1. A page past the last returns an empty list with `hasMore: false`. Prefer `cursor` when continuing.',
				},
				limit: {
					type: 'integer',
					minimum: 1,
					maximum: 100,
					description: 'Rows per page, 1 to 100. Default: 100.',
				},
			},
			required: ['userId'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found', 'hidden', 'private', 'restricted'],
					description:
						'`found` when the entity exists; `not_found` when it does not exist or was deleted; `hidden` when the owner hides the data (EXIF); `private` when the group or pool is member-only; `restricted` when the group is age-restricted.',
				},
				people: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							id: { type: 'string' },
							alias: { type: 'string', nullable: true },
							name: { type: 'string', nullable: true },
							isPro: { type: 'boolean', nullable: true },
							ignored: { type: 'boolean', nullable: true },
							avatar: {
								type: 'object',
								properties: {
									small: { type: 'string', nullable: true },
									medium: { type: 'string', nullable: true },
									large: { type: 'string', nullable: true },
								},
							},
						},
					},
				},
				page: { $ref: 'flickr.Page' },
			},
		},
	}),
	'flickr.listUserGalleries': () => ({
		vendorId: 'flickr.users.galleries.list',
		method: 'GET',
		path: '/v1/flickr/users/{userId}/galleries',
		fields: [
			['userId', 'path', 'userId'],
			['cursor', 'query', 'cursor'],
			['page', 'query', 'page'],
			['limit', 'query', 'limit'],
		],
		input: {
			type: 'object',
			properties: {
				userId: {
					anyOf: [
						{
							type: 'string',
							minLength: 1,
							maxLength: 80,
							pattern:
								'^(?:[0-9]{1,20}@N[0-9]{2}|[A-Za-z0-9][A-Za-z0-9._-]{0,79})$',
						},
						{ type: 'integer' },
					],
					description: 'NSID (`12037949754@N01`) or path alias (`bees`).',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 2048,
					description:
						'Cursor from `page.nextCursor` of the previous response. It only works with the same filters. Send it without `page`; it keeps the page size it was issued with, so `limit` may be sent again and has no effect.',
				},
				page: {
					type: 'integer',
					minimum: 1,
					maximum: 1000000,
					description:
						'Page number, 1-based. Default: 1. A page past the last returns an empty list with `hasMore: false`. Prefer `cursor` when continuing.',
				},
				limit: {
					type: 'integer',
					minimum: 1,
					maximum: 100,
					description: 'Rows per page, 1 to 100. Default: 100.',
				},
			},
			required: ['userId'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found', 'hidden', 'private', 'restricted'],
					description:
						'`found` when the entity exists; `not_found` when it does not exist or was deleted; `hidden` when the owner hides the data (EXIF); `private` when the group or pool is member-only; `restricted` when the group is age-restricted.',
				},
				user: { $ref: 'flickr.Owner', nullable: true },
				galleries: { type: 'array', items: { $ref: 'flickr.Gallery' } },
				page: { $ref: 'flickr.Page' },
			},
		},
	}),
	'flickr.listUserGroups': () => ({
		vendorId: 'flickr.users.groups.list',
		method: 'GET',
		path: '/v1/flickr/users/{userId}/groups',
		fields: [['userId', 'path', 'userId']],
		input: {
			type: 'object',
			properties: {
				userId: {
					anyOf: [
						{
							type: 'string',
							minLength: 1,
							maxLength: 80,
							pattern:
								'^(?:[0-9]{1,20}@N[0-9]{2}|[A-Za-z0-9][A-Za-z0-9._-]{0,79})$',
						},
						{ type: 'integer' },
					],
					description: 'NSID (`12037949754@N01`) or path alias (`bees`).',
				},
			},
			required: ['userId'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found', 'hidden', 'private', 'restricted'],
					description:
						'`found` when the entity exists; `not_found` when it does not exist or was deleted; `hidden` when the owner hides the data (EXIF); `private` when the group or pool is member-only; `restricted` when the group is age-restricted.',
				},
				groups: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							id: { type: 'string' },
							name: { type: 'string', nullable: true },
							isAdmin: { type: 'boolean', nullable: true },
							memberCount: { type: 'integer', nullable: true },
							poolCount: { type: 'integer', nullable: true },
							isEighteenPlus: { type: 'boolean', nullable: true },
							invitationOnly: { type: 'boolean', nullable: true },
							iconUrl: { type: 'string', nullable: true },
							coverPhotoUrl: {
								type: 'string',
								nullable: true,
								description:
									'Always null: this list does not include a group cover image.',
							},
						},
					},
				},
			},
		},
	}),
	'flickr.listUserPhotos': () => ({
		vendorId: 'flickr.users.photos.list',
		method: 'GET',
		path: '/v1/flickr/users/{userId}/photos',
		fields: [
			['userId', 'path', 'userId'],
			['cursor', 'query', 'cursor'],
			['page', 'query', 'page'],
			['limit', 'query', 'limit'],
		],
		input: {
			type: 'object',
			properties: {
				userId: {
					anyOf: [
						{
							type: 'string',
							minLength: 1,
							maxLength: 80,
							pattern:
								'^(?:[0-9]{1,20}@N[0-9]{2}|[A-Za-z0-9][A-Za-z0-9._-]{0,79})$',
						},
						{ type: 'integer' },
					],
					description: 'NSID (`12037949754@N01`) or path alias (`bees`).',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 2048,
					description:
						'Cursor from `page.nextCursor` of the previous response. It only works with the same filters. Send it without `page`; it keeps the page size it was issued with, so `limit` may be sent again and has no effect.',
				},
				page: {
					type: 'integer',
					minimum: 1,
					maximum: 1000000,
					description:
						'Page number, 1-based. Default: 1. A page past the last returns an empty list with `hasMore: false`. Prefer `cursor` when continuing.',
				},
				limit: {
					type: 'integer',
					minimum: 1,
					maximum: 100,
					description: 'Rows per page, 1 to 100. Default: 100.',
				},
			},
			required: ['userId'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found', 'hidden', 'private', 'restricted'],
					description:
						'`found` when the entity exists; `not_found` when it does not exist or was deleted; `hidden` when the owner hides the data (EXIF); `private` when the group or pool is member-only; `restricted` when the group is age-restricted.',
				},
				user: { $ref: 'flickr.Owner', nullable: true },
				photos: { type: 'array', items: { $ref: 'flickr.Photo' } },
				page: { $ref: 'flickr.Page' },
			},
		},
	}),
	'flickr.listUserPhotosOf': () => ({
		vendorId: 'flickr.users.photosof.list',
		method: 'GET',
		path: '/v1/flickr/users/{userId}/photos-of',
		fields: [
			['userId', 'path', 'userId'],
			['cursor', 'query', 'cursor'],
			['page', 'query', 'page'],
			['limit', 'query', 'limit'],
		],
		input: {
			type: 'object',
			properties: {
				userId: {
					anyOf: [
						{
							type: 'string',
							minLength: 1,
							maxLength: 80,
							pattern:
								'^(?:[0-9]{1,20}@N[0-9]{2}|[A-Za-z0-9][A-Za-z0-9._-]{0,79})$',
						},
						{ type: 'integer' },
					],
					description: 'NSID (`12037949754@N01`) or path alias (`bees`).',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 2048,
					description:
						'Cursor from `page.nextCursor` of the previous response. It only works with the same filters. Send it without `page`; it keeps the page size it was issued with, so `limit` may be sent again and has no effect.',
				},
				page: {
					type: 'integer',
					minimum: 1,
					maximum: 1000000,
					description:
						'Page number, 1-based. Default: 1. A page past the last returns an empty list with `hasMore: false`. Prefer `cursor` when continuing.',
				},
				limit: {
					type: 'integer',
					minimum: 1,
					maximum: 100,
					description: 'Rows per page, 1 to 100. Default: 100.',
				},
			},
			required: ['userId'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found', 'hidden', 'private', 'restricted'],
					description:
						'`found` when the entity exists; `not_found` when it does not exist or was deleted; `hidden` when the owner hides the data (EXIF); `private` when the group or pool is member-only; `restricted` when the group is age-restricted.',
				},
				photos: { type: 'array', items: { $ref: 'flickr.Photo' } },
				page: { $ref: 'flickr.Page' },
			},
		},
	}),
	'flickr.listUserTags': () => ({
		vendorId: 'flickr.users.tags.list',
		method: 'GET',
		path: '/v1/flickr/users/{userId}/tags',
		fields: [['userId', 'path', 'userId']],
		input: {
			type: 'object',
			properties: {
				userId: {
					anyOf: [
						{
							type: 'string',
							minLength: 1,
							maxLength: 80,
							pattern:
								'^(?:[0-9]{1,20}@N[0-9]{2}|[A-Za-z0-9][A-Za-z0-9._-]{0,79})$',
						},
						{ type: 'integer' },
					],
					description: 'NSID (`12037949754@N01`) or path alias (`bees`).',
				},
			},
			required: ['userId'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found', 'hidden', 'private', 'restricted'],
					description:
						'`found` when the entity exists; `not_found` when it does not exist or was deleted; `hidden` when the owner hides the data (EXIF); `private` when the group or pool is member-only; `restricted` when the group is age-restricted.',
				},
				tags: { type: 'array', items: { type: 'string' } },
			},
		},
	}),
	'flickr.searchGroups': () => ({
		vendorId: 'flickr.groups.search',
		method: 'GET',
		path: '/v1/flickr/groups/search',
		fields: [
			['cursor', 'query', 'cursor'],
			['page', 'query', 'page'],
			['limit', 'query', 'limit'],
			['query', 'query', 'query'],
		],
		input: {
			type: 'object',
			properties: {
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 2048,
					description:
						'Cursor from `page.nextCursor` of the previous response. It only works with the same filters. Send it without `page`; it keeps the page size it was issued with, so `limit` may be sent again and has no effect.',
				},
				page: {
					type: 'integer',
					minimum: 1,
					maximum: 1000000,
					description:
						'Page number, 1-based. Default: 1. A page past the last returns an empty list with `hasMore: false`. Prefer `cursor` when continuing.',
				},
				limit: {
					type: 'integer',
					minimum: 1,
					maximum: 100,
					description: 'Rows per page, 1 to 100. Default: 100.',
				},
				query: {
					type: 'string',
					minLength: 1,
					maxLength: 200,
					description: 'Group name or description text.',
				},
			},
			required: ['query'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found', 'hidden', 'private', 'restricted'],
					description:
						'`found` when the entity exists; `not_found` when it does not exist or was deleted; `hidden` when the owner hides the data (EXIF); `private` when the group or pool is member-only; `restricted` when the group is age-restricted.',
				},
				groups: { type: 'array', items: { $ref: 'flickr.Group' } },
				page: { $ref: 'flickr.Page' },
			},
		},
	}),
	'flickr.searchPhotos': () => ({
		vendorId: 'flickr.photos.search',
		method: 'GET',
		path: '/v1/flickr/photos/search',
		fields: [
			['cursor', 'query', 'cursor'],
			['page', 'query', 'page'],
			['limit', 'query', 'limit'],
			['query', 'query', 'query'],
			['tags', 'query', 'tags'],
			['tagMode', 'query', 'tagMode'],
			['sort', 'query', 'sort'],
			['license', 'query', 'license'],
			['media', 'query', 'media'],
			['uploadedFrom', 'query', 'uploadedFrom'],
			['uploadedTo', 'query', 'uploadedTo'],
			['takenFrom', 'query', 'takenFrom'],
			['takenTo', 'query', 'takenTo'],
			['userId', 'query', 'userId'],
			['latitude', 'query', 'latitude'],
			['longitude', 'query', 'longitude'],
			['radius', 'query', 'radius'],
			['hasGeo', 'query', 'hasGeo'],
		],
		input: {
			type: 'object',
			properties: {
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 2048,
					description:
						'Cursor from `page.nextCursor` of the previous response. It only works with the same filters. Send it without `page`; it keeps the page size it was issued with, so `limit` may be sent again and has no effect.',
				},
				page: {
					type: 'integer',
					minimum: 1,
					maximum: 1000000,
					description:
						'Page number, 1-based. Default: 1. A page past the last returns an empty list with `hasMore: false`. Prefer `cursor` when continuing.',
				},
				limit: {
					type: 'integer',
					minimum: 1,
					maximum: 100,
					description: 'Rows per page, 1 to 100. Default: 100.',
				},
				query: {
					type: 'string',
					minLength: 1,
					maxLength: 300,
					description: 'Free text to match photo titles, descriptions or tags.',
				},
				tags: {
					type: 'string',
					minLength: 1,
					maxLength: 300,
					description: 'Space- or comma-separated tags.',
				},
				tagMode: {
					type: 'string',
					enum: ['all', 'any'],
					description: 'Whether every tag or any tag must match. Default: all.',
				},
				sort: {
					type: 'string',
					enum: [
						'relevance',
						'date-posted-desc',
						'date-taken-asc',
						'date-taken-desc',
						'interestingness-desc',
					],
					description:
						'Order. Default: relevance. For a taken window use `date-taken-asc` or `date-taken-desc`: pages end as soon as the window is passed. Newest-first sorts can repeat a row; `uploadedFrom`/`uploadedTo` give a stable walk.',
				},
				license: {
					type: 'string',
					maxLength: 80,
					description:
						'Licence ids, comma-separated. `0` all rights reserved; `1` to `6` and `11` to `16` Creative Commons; `7` no known copyright; `8` US government work; `9` and `10` public domain.',
				},
				media: {
					type: 'string',
					enum: ['photos', 'videos'],
					description: 'Restrict results to `photos` or `videos`.',
				},
				uploadedFrom: {
					type: 'string',
					maxLength: 40,
					description:
						'Earliest upload time, ISO 8601 or a date. A date-only value means 00:00 UTC on that day.',
				},
				uploadedTo: {
					type: 'string',
					maxLength: 40,
					description:
						'Latest upload time, ISO 8601 or a date. A date-only value means 00:00 UTC on that day; to include the whole day, pass a full time such as `2024-01-31T23:59:59Z`.',
				},
				takenFrom: {
					type: 'string',
					maxLength: 40,
					description:
						'Earliest taken time as in `dates.takenAt`, ISO 8601 or a date (00:00). A time zone or offset is ignored. Before `takenTo`. Pages can hold fewer rows than `limit`; sort by taken date to end paging at the window.',
				},
				takenTo: {
					type: 'string',
					maxLength: 40,
					description:
						'Latest taken time as in `dates.takenAt`, ISO 8601 or a date (00:00; use `2024-01-31T23:59:59` for a whole day). A time zone or offset is ignored. Pages can hold fewer rows than `limit`.',
				},
				userId: {
					anyOf: [
						{
							type: 'string',
							minLength: 1,
							maxLength: 80,
							pattern:
								'^(?:[0-9]{1,20}@N[0-9]{2}|[A-Za-z0-9][A-Za-z0-9._-]{0,79})$',
						},
						{ type: 'integer' },
					],
					description: 'Only this user photos.',
				},
				latitude: {
					type: 'number',
					nullable: true,
					minimum: -90,
					maximum: 90,
					description: 'Latitude for a geo search.',
				},
				longitude: {
					type: 'number',
					nullable: true,
					minimum: -180,
					maximum: 180,
					description: 'Longitude for a geo search.',
				},
				radius: {
					type: 'number',
					minimum: 0,
					maximum: 32,
					exclusiveMinimum: true,
					description: 'Radius in kilometres for a geo search.',
				},
				hasGeo: { type: 'boolean', description: 'Only geotagged photos.' },
			},
			required: [],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found', 'hidden', 'private', 'restricted'],
					description:
						'`found` when the entity exists; `not_found` when it does not exist or was deleted; `hidden` when the owner hides the data (EXIF); `private` when the group or pool is member-only; `restricted` when the group is age-restricted.',
				},
				photos: { type: 'array', items: { $ref: 'flickr.Photo' } },
				page: { $ref: 'flickr.Page' },
			},
		},
	}),
	'flickr.searchUserPhotos': () => ({
		vendorId: 'flickr.users.photos.search',
		method: 'GET',
		path: '/v1/flickr/users/{userId}/photos/search',
		fields: [
			['userId', 'path', 'userId'],
			['cursor', 'query', 'cursor'],
			['page', 'query', 'page'],
			['limit', 'query', 'limit'],
			['tag', 'query', 'tag'],
			['query', 'query', 'query'],
		],
		input: {
			type: 'object',
			properties: {
				userId: {
					anyOf: [
						{
							type: 'string',
							minLength: 1,
							maxLength: 80,
							pattern:
								'^(?:[0-9]{1,20}@N[0-9]{2}|[A-Za-z0-9][A-Za-z0-9._-]{0,79})$',
						},
						{ type: 'integer' },
					],
					description: 'NSID (`12037949754@N01`) or path alias (`bees`).',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 2048,
					description:
						'Cursor from `page.nextCursor` of the previous response. It only works with the same filters. Send it without `page`; it keeps the page size it was issued with, so `limit` may be sent again and has no effect.',
				},
				page: {
					type: 'integer',
					minimum: 1,
					maximum: 1000000,
					description:
						'Page number, 1-based. Default: 1. A page past the last returns an empty list with `hasMore: false`. Prefer `cursor` when continuing.',
				},
				limit: {
					type: 'integer',
					minimum: 1,
					maximum: 100,
					description: 'Rows per page, 1 to 100. Default: 100.',
				},
				tag: {
					type: 'string',
					minLength: 1,
					maxLength: 140,
					pattern: '^[^\\s,?#&]+$',
					description: 'Only photos with this tag.',
				},
				query: {
					type: 'string',
					minLength: 1,
					maxLength: 200,
					description: 'Free-text search within the user photos.',
				},
			},
			required: ['userId'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found', 'hidden', 'private', 'restricted'],
					description:
						'`found` when the entity exists; `not_found` when it does not exist or was deleted; `hidden` when the owner hides the data (EXIF); `private` when the group or pool is member-only; `restricted` when the group is age-restricted.',
				},
				photos: { type: 'array', items: { $ref: 'flickr.Photo' } },
				page: { $ref: 'flickr.Page' },
			},
		},
	}),
	'flickr.searchUsers': () => ({
		vendorId: 'flickr.users.search',
		method: 'GET',
		path: '/v1/flickr/users/search',
		fields: [
			['cursor', 'query', 'cursor'],
			['page', 'query', 'page'],
			['limit', 'query', 'limit'],
			['query', 'query', 'query'],
		],
		input: {
			type: 'object',
			properties: {
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 2048,
					description:
						'Cursor from `page.nextCursor` of the previous response. It only works with the same filters. Send it without `page`; it keeps the page size it was issued with, so `limit` may be sent again and has no effect.',
				},
				page: {
					type: 'integer',
					minimum: 1,
					maximum: 1000000,
					description:
						'Page number, 1-based. Default: 1. A page past the last returns an empty list with `hasMore: false`. Prefer `cursor` when continuing.',
				},
				limit: {
					type: 'integer',
					minimum: 1,
					maximum: 100,
					description: 'Rows per page, 1 to 100. Default: 100.',
				},
				query: {
					type: 'string',
					minLength: 1,
					maxLength: 200,
					description: 'Name or username to search for.',
				},
			},
			required: ['query'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found', 'hidden', 'private', 'restricted'],
					description:
						'`found` when the entity exists; `not_found` when it does not exist or was deleted; `hidden` when the owner hides the data (EXIF); `private` when the group or pool is member-only; `restricted` when the group is age-restricted.',
				},
				people: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							id: { type: 'string' },
							alias: { type: 'string', nullable: true },
							name: { type: 'string', nullable: true },
							realName: { type: 'string', nullable: true },
							joinedAt: { type: 'string', nullable: true },
							hometown: { type: 'string', nullable: true },
							isPro: { type: 'boolean', nullable: true },
							city: { type: 'string', nullable: true },
							country: { type: 'string', nullable: true },
							avatar: {
								type: 'object',
								properties: {
									small: { type: 'string', nullable: true },
									medium: { type: 'string', nullable: true },
									large: { type: 'string', nullable: true },
								},
							},
						},
					},
				},
				page: { $ref: 'flickr.Page' },
			},
		},
	}),
};
export const flickrDefinitions: Record<string, () => unknown> = {
	'flickr.Album': () => ({
		type: 'object',
		properties: {
			id: { type: 'string' },
			url: { type: 'string', nullable: true },
			title: { type: 'string', nullable: true },
			description: { type: 'string', nullable: true },
			owner: { $ref: 'flickr.Owner', nullable: true },
			counts: {
				type: 'object',
				properties: {
					photos: { type: 'integer', nullable: true },
					videos: { type: 'integer', nullable: true },
					publicPhotos: { type: 'integer', nullable: true },
					views: { type: 'integer', nullable: true },
					comments: { type: 'integer', nullable: true },
				},
			},
			sortType: { type: 'string', nullable: true },
			primaryPhotoId: { type: 'string', nullable: true },
			primaryPhotoUrl: {
				type: 'string',
				nullable: true,
				description:
					'Primary photo URL, 150 pixels, when the record carries its secret.',
			},
			createdAt: { type: 'string', nullable: true },
			updatedAt: { type: 'string', nullable: true },
		},
	}),
	'flickr.Author': () => ({
		type: 'object',
		properties: {
			id: { type: 'string', nullable: true },
			alias: { type: 'string', nullable: true },
			name: { type: 'string', nullable: true },
			realName: { type: 'string', nullable: true },
			isPro: { type: 'boolean', nullable: true },
			isDeleted: { type: 'boolean', nullable: true },
			role: { type: 'string', nullable: true },
			avatar: {
				type: 'object',
				properties: {
					small: { type: 'string', nullable: true },
					medium: { type: 'string', nullable: true },
					large: { type: 'string', nullable: true },
				},
			},
		},
	}),
	'flickr.Comment': () => ({
		type: 'object',
		properties: {
			id: { type: 'string' },
			author: { $ref: 'flickr.Author' },
			createdAt: { type: 'string', nullable: true },
			permalink: { type: 'string', nullable: true },
			text: { type: 'string', nullable: true },
			textHtml: { type: 'string', nullable: true },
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
	}),
	'flickr.Count': () => ({
		type: 'object',
		properties: {
			members: { type: 'integer', nullable: true },
			poolPhotos: { type: 'integer', nullable: true },
			topics: { type: 'integer', nullable: true },
		},
	}),
	'flickr.CoverPhoto': () => ({
		type: 'object',
		properties: {
			h: { type: 'string', nullable: true },
			l: { type: 'string', nullable: true },
			s: { type: 'string', nullable: true },
			t: { type: 'string', nullable: true },
		},
	}),
	'flickr.Data': () => ({
		type: 'object',
		properties: {
			lookupStatus: {
				type: 'string',
				enum: ['found', 'not_found', 'hidden', 'private', 'restricted'],
				description:
					'`found` when the entity exists; `not_found` when it does not exist or was deleted; `hidden` when the owner hides the data (EXIF); `private` when the group or pool is member-only; `restricted` when the group is age-restricted.',
			},
			photos: { type: 'array', items: { $ref: 'flickr.Photo' } },
			page: { $ref: 'flickr.Page' },
		},
	}),
	'flickr.Gallery': () => ({
		type: 'object',
		properties: {
			id: { type: 'string' },
			url: { type: 'string', nullable: true },
			title: { type: 'string', nullable: true },
			description: { type: 'string', nullable: true },
			owner: { $ref: 'flickr.Owner', nullable: true },
			counts: {
				type: 'object',
				properties: {
					photos: { type: 'integer', nullable: true },
					videos: { type: 'integer', nullable: true },
					views: { type: 'integer', nullable: true },
					comments: { type: 'integer', nullable: true },
					total: {
						type: 'integer',
						nullable: true,
						description:
							'Items of every kind; null when the list record does not carry a real count.',
					},
				},
			},
			primaryPhotoId: { type: 'string', nullable: true },
			coverPhotos: {
				type: 'array',
				nullable: true,
				items: {
					type: 'object',
					properties: {
						url: { type: 'string', nullable: true },
						width: { type: 'integer', nullable: true },
						height: { type: 'integer', nullable: true },
						isPrimary: { type: 'boolean', nullable: true },
						isVideo: { type: 'boolean', nullable: true },
					},
				},
			},
			createdAt: { type: 'string', nullable: true },
			updatedAt: { type: 'string', nullable: true },
		},
	}),
	'flickr.Group': () => ({
		type: 'object',
		properties: {
			id: { type: 'string' },
			alias: { type: 'string', nullable: true },
			name: { type: 'string', nullable: true },
			description: { type: 'string', nullable: true },
			rules: { type: 'string', nullable: true },
			counts: { $ref: 'flickr.Count' },
			privacy: { type: 'string', nullable: true },
			createdAt: { type: 'string', nullable: true },
			lastActivityAt: { type: 'string', nullable: true },
			isEighteenPlus: { type: 'boolean', nullable: true },
			invitationOnly: { type: 'boolean', nullable: true },
			iconUrl: { type: 'string', nullable: true },
			coverPhoto: { $ref: 'flickr.CoverPhoto', nullable: true },
			classification: { type: 'string', nullable: true },
		},
	}),
	'flickr.Owner': () => ({
		type: 'object',
		properties: {
			id: { type: 'string', nullable: true },
			alias: { type: 'string', nullable: true },
			name: { type: 'string', nullable: true },
			realName: { type: 'string', nullable: true },
			location: { type: 'string', nullable: true },
			isPro: { type: 'boolean', nullable: true },
			proTier: { type: 'string', nullable: true },
			createdAt: { type: 'string', nullable: true },
			avatar: {
				type: 'object',
				properties: {
					small: { type: 'string', nullable: true },
					medium: { type: 'string', nullable: true },
					large: { type: 'string', nullable: true },
				},
			},
			profileUrl: { type: 'string', nullable: true },
			photosUrl: { type: 'string', nullable: true },
		},
	}),
	'flickr.Page': () => ({
		type: 'object',
		properties: {
			page: { type: 'integer' },
			hasMore: { type: 'boolean' },
			nextPage: { type: 'integer', nullable: true },
			nextCursor: { type: 'string', nullable: true },
			totalItems: {
				type: 'integer',
				nullable: true,
				description:
					'Total rows in the whole list; null when no usable total is available, including a page past the end and a photo search with a taken time bound. It can change between calls.',
			},
			reachableItems: {
				type: 'integer',
				nullable: true,
				description:
					'Rows this endpoint can reach. Smaller than `totalItems` where this endpoint stops early. Null when `totalItems` is null.',
			},
			limit: { type: 'integer' },
		},
	}),
	'flickr.Photo': () => ({
		type: 'object',
		properties: {
			id: { type: 'string' },
			url: { type: 'string', nullable: true },
			shortUrl: { type: 'string', nullable: true },
			title: { type: 'string', nullable: true },
			description: { type: 'string', nullable: true },
			mediaType: { type: 'string', nullable: true },
			mediaStatus: { type: 'string', nullable: true },
			contentType: { type: 'integer', nullable: true },
			safetyLevel: { type: 'integer', nullable: true },
			license: {
				type: 'object',
				properties: {
					id: { type: 'integer', nullable: true },
					name: {
						type: 'string',
						nullable: true,
						description:
							'Licence name for ids 0 to 16; null for an id outside that table.',
					},
					url: {
						type: 'string',
						nullable: true,
						description:
							'Licence URL for ids 0 to 16; null for an id outside that table.',
					},
				},
			},
			owner: { $ref: 'flickr.Owner', nullable: true },
			dates: {
				type: 'object',
				properties: {
					takenAt: { type: 'string', nullable: true },
					takenGranularity: { type: 'integer', nullable: true },
					takenUnknown: { type: 'boolean', nullable: true },
					postedAt: { type: 'string', nullable: true },
					lastUpdateAt: { type: 'string', nullable: true },
					addedAt: { type: 'string', nullable: true },
					favoritedAt: { type: 'string', nullable: true },
				},
			},
			counts: {
				type: 'object',
				properties: {
					views: { type: 'integer', nullable: true },
					favorites: { type: 'integer', nullable: true },
					comments: { type: 'integer', nullable: true },
					notes: { type: 'integer', nullable: true },
				},
			},
			dimensions: {
				type: 'object',
				nullable: true,
				properties: {
					original: {
						type: 'object',
						nullable: true,
						properties: {
							width: { type: 'integer', nullable: true },
							height: { type: 'integer', nullable: true },
						},
					},
				},
			},
			sizes: {
				type: 'array',
				description:
					'Every size available, including `o` (the original) where shown.',
				items: {
					type: 'object',
					properties: {
						key: { type: 'string' },
						label: { type: 'string', nullable: true },
						url: { type: 'string', nullable: true },
						width: { type: 'integer', nullable: true },
						height: { type: 'integer', nullable: true },
						media: { type: 'string', nullable: true },
					},
				},
			},
			tags: { type: 'array', items: { type: 'string' } },
			geo: {
				type: 'object',
				nullable: true,
				properties: {
					latitude: { type: 'number', nullable: true },
					longitude: { type: 'number', nullable: true },
					accuracy: { type: 'integer', nullable: true },
					place: {
						type: 'object',
						nullable: true,
						description:
							'Place hierarchy from the full photo record; null on list and search rows, which carry coordinates only.',
						properties: {
							neighbourhood: {
								type: 'object',
								nullable: true,
								properties: {
									name: { type: 'string', nullable: true },
									woeId: { type: 'string', nullable: true },
								},
							},
							locality: {
								type: 'object',
								nullable: true,
								properties: {
									name: { type: 'string', nullable: true },
									woeId: { type: 'string', nullable: true },
								},
							},
							county: {
								type: 'object',
								nullable: true,
								properties: {
									name: { type: 'string', nullable: true },
									woeId: { type: 'string', nullable: true },
								},
							},
							region: {
								type: 'object',
								nullable: true,
								properties: {
									name: { type: 'string', nullable: true },
									woeId: { type: 'string', nullable: true },
								},
							},
							country: {
								type: 'object',
								nullable: true,
								properties: {
									name: { type: 'string', nullable: true },
									woeId: { type: 'string', nullable: true },
								},
							},
							venue: {
								type: 'object',
								nullable: true,
								properties: {
									name: { type: 'string', nullable: true },
									woeId: { type: 'string', nullable: true },
									foursquareId: { type: 'string', nullable: true },
								},
							},
						},
					},
				},
			},
			notes: {
				type: 'array',
				items: {
					type: 'object',
					properties: {
						id: { type: 'string', nullable: true },
						photoId: { type: 'string', nullable: true },
						author: { type: 'string', nullable: true },
						authorName: { type: 'string', nullable: true },
						authorRealName: { type: 'string', nullable: true },
						authorIsPro: { type: 'boolean', nullable: true },
						authorIsDeleted: { type: 'boolean', nullable: true },
						x: { type: 'integer', nullable: true },
						y: { type: 'integer', nullable: true },
						width: { type: 'integer', nullable: true },
						height: { type: 'integer', nullable: true },
						text: { type: 'string', nullable: true },
					},
				},
			},
			video: {
				type: 'object',
				nullable: true,
				properties: {
					ready: { type: 'integer', nullable: true },
					failed: { type: 'integer', nullable: true },
					pending: { type: 'integer', nullable: true },
					durationSeconds: { type: 'integer', nullable: true },
					width: { type: 'integer', nullable: true },
					height: { type: 'integer', nullable: true },
				},
			},
			originalFormat: {
				type: 'string',
				nullable: true,
				description:
					'Original file format, e.g. `jpg`; null when the photo does not show one.',
			},
			rotation: { type: 'integer', nullable: true },
			isPublic: { type: 'boolean', nullable: true },
		},
	}),
	'flickr.Topic': () => ({
		type: 'object',
		properties: {
			id: { type: 'string' },
			subject: { type: 'string', nullable: true },
			message: { type: 'string', nullable: true },
			author: { $ref: 'flickr.Author' },
			replyCount: { type: 'integer', nullable: true },
			isSticky: { type: 'boolean', nullable: true },
			isLocked: { type: 'boolean', nullable: true },
			createdAt: { type: 'string', nullable: true },
			lastPostAt: { type: 'string', nullable: true },
			lastEditAt: { type: 'string', nullable: true },
		},
	}),
};
