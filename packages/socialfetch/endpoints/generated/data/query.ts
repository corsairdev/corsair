// Generated from https://www.socialfetch.dev/openapi.json. Edit the generator, not this file.
// Built on first use, one entry at a time. `unknown`: TypeScript widens literals this
// large and then rejects them, so manifest.ts gives them their type and a test checks each.
export const queryOperations: Record<string, () => unknown> = {
	'query.ask': () => ({
		vendorId: 'nl.ask.post',
		method: 'POST',
		path: '/v1/ask',
		fields: [['query', 'body', 'query']],
		input: {
			type: 'object',
			properties: {
				query: {
					type: 'string',
					minLength: 1,
					maxLength: 500,
					description:
						'Natural-language question to route to a public API lookup.',
				},
			},
			required: ['query'],
		},
		output: {
			type: 'object',
			properties: {
				query: { type: 'string' },
				routedOperation: {
					type: 'object',
					description:
						'Resolved public API operation for the natural-language request.',
					properties: {
						operationId: { type: 'string' },
						method: { type: 'string' },
						path: { type: 'string' },
						params: { type: 'object', additionalProperties: true },
					},
				},
				lookup: {
					type: 'object',
					description:
						'Nested lookup response from the routed public API operation.',
					properties: {
						data: {
							nullable: true,
							description:
								'Success payload from the routed lookup. Shape depends on the resolved operation.',
						},
						meta: {
							type: 'object',
							properties: {
								requestId: { type: 'string' },
								creditsCharged: { type: 'number' },
								version: { type: 'string', enum: ['v1'] },
							},
						},
					},
				},
			},
		},
	}),
	'query.search': () => ({
		vendorId: 'query.search.post',
		method: 'POST',
		path: '/v1/query/search',
		fields: [
			['idempotencyKey', 'header', 'idempotency-key'],
			['query', 'body', 'query'],
			['syntax', 'body', 'syntax'],
			['platforms', 'body', 'platforms'],
			['since', 'body', 'since'],
			['until', 'body', 'until'],
			['maxCredits', 'body', 'maxCredits'],
			['maxTotalCredits', 'body', 'maxTotalCredits'],
			['strict', 'body', 'strict'],
			['sentiment', 'body', 'sentiment'],
			['insights', 'body', 'insights'],
			['spoken', 'body', 'spoken'],
			['pages', 'body', 'pages'],
			['noise', 'body', 'noise'],
			['platformSearches', 'body', 'platformSearches'],
			['plainLanguage', 'body', 'plainLanguage'],
			['countries', 'body', 'countries'],
			['unknownCountry', 'body', 'unknownCountry'],
			['excludeAuthors', 'body', 'excludeAuthors'],
			['resume', 'body', 'resume'],
		],
		input: {
			type: 'object',
			properties: {
				idempotencyKey: {
					type: 'string',
					pattern: '^[\\x21-\\x7e]{1,255}$',
					description:
						'A key you choose for this search, such as a UUID. A retry with the same key and body returns the first response without charging again, for 24 hours.',
				},
				query: {
					type: 'string',
					minLength: 1,
					maxLength: 8192,
					description:
						'The Boolean query. Check it for free first with `query.validate`. With `plainLanguage`, a question in plain words instead.',
				},
				syntax: {
					type: 'string',
					enum: [
						'native',
						'x',
						'onclusive',
						'talkwalker',
						'brandwatch',
						'meltwater',
					],
					description:
						"Syntax the query is written in: `native` (Social Fetch's Boolean language), or another tool's to import: `x` (X search), `onclusive`, `talkwalker`, `brandwatch` (also Cision Social Listening) or `meltwater`.",
				},
				platforms: {
					type: 'array',
					minItems: 1,
					maxItems: 18,
					description:
						'Platforms to search. When omitted, the eight social platforms: `twitter`, `reddit`, `youtube`, `tiktok`, `linkedin`, `instagram`, `threads` and `hackernews`.',
					items: {
						type: 'string',
						enum: [
							'twitter',
							'reddit',
							'youtube',
							'tiktok',
							'linkedin',
							'instagram',
							'threads',
							'mastodon',
							'bluesky',
							'hackernews',
							'facebook',
							'google_news',
							'web',
							'dev_to',
							'substack',
							'stack_overflow',
							'lemmy',
							'spotify',
						],
						description:
							"A platform to search: `twitter` (X), `reddit`, `youtube`, `tiktok`, `linkedin`, `instagram` (hashtags only), `threads` (one short page, so it can miss posts), `mastodon` (hashtags only, from mastodon.social's view of the network), `bluesky` (the query's own Boolean, in Bluesky's post search), `hackernews`, `facebook` (the Pages the query names, and posts web search has indexed, often days old), `google_news` (news headlines, from Google News, and DuckDuckGo News when Google News finds few;",
					},
				},
				since: {
					type: 'string',
					description:
						'Earliest post time. Overrides a date in an imported query. Web pages (`web`) are kept when dated up to 7 days before it: search engines index a page days after the date they give it.',
				},
				until: {
					type: 'string',
					description:
						'Latest post time, not before `since`. Overrides a date in an imported query.',
				},
				maxCredits: {
					type: 'integer',
					minimum: 1,
					maximum: 10000,
					description:
						"The most this search's searches may charge, shared between the platforms, Google News's publisher links included: a hard limit. Unused credits aren't charged. Sentiment, insights, plainLanguage and spoken are charged on top, unless `maxTotalCredits` is sent.",
				},
				maxTotalCredits: {
					type: 'integer',
					minimum: 1,
					maximum: 20000,
					description:
						"The most the whole request may charge: the searches and every option charged on top of `maxCredits` (sentiment, insights, plainLanguage, spoken). A hard limit: `meta.creditsCharged` never passes it, and posts it can't cover come back without the option, with a warning. At least `maxCredits` (plus plainLanguage's price when that's asked for). Left out, the options are limited only by your balance.",
				},
				strict: {
					type: 'boolean',
					description:
						"Drop posts whose match can't be confirmed (`outcome: unknown`). Default false.",
				},
				sentiment: {
					type: 'boolean',
					description:
						"Label each post positive, neutral or negative, for 1 credit per 10 posts labelled, on top of maxCredits. Skipped, uncharged, when the balance can't cover it. Default false.",
				},
				insights: {
					type: 'object',
					required: ['about'],
					additionalProperties: false,
					description:
						"Judge each post's relevance, kind, need for a reply and risk, plus up to 3 yes/no questions of your own, for 1 credit per 10 posts judged, on top of maxCredits. Not available with zero data retention.",
					properties: {
						about: {
							type: 'string',
							minLength: 2,
							maxLength: 200,
							description:
								'What the topic is about, in a few words: the name and what it is, so posts using the word another way can be told apart. For example "Notion, the note-taking app" or "Jaguar, the car brand".',
						},
						questions: {
							type: 'array',
							maxItems: 3,
							description:
								'Up to 3 yes/no questions of your own, asked of every post, such as "Does the post mention sizing or fit?". Each post\'s answers come back in `insights.answers`, in this order.',
							items: { type: 'string', minLength: 5, maxLength: 200 },
						},
					},
				},
				spoken: {
					type: 'object',
					description:
						"Find spoken mentions: read the transcripts of the top YouTube and TikTok videos found (matched or not) and match the query against what's said, for up to 5 credits a video, on top of maxCredits. A video with no transcript on YouTube is free. Skipped, uncharged, when the balance can't cover it.",
					properties: {
						maxVideos: {
							type: 'integer',
							minimum: 1,
							maximum: 25,
							description:
								'How many videos to read, the ones with the most reach first. Default 5, at most 25.',
						},
					},
				},
				pages: {
					type: 'object',
					description:
						"Read the web pages found (platform `web`) and confirm the query is in each page's main text, for 1 credit a page and 1 more for one that links to a site the query names (to say follow or nofollow), on top of maxCredits. A page that can't be read (blocked, too heavy) is free. Skipped, uncharged, when the balance can't cover it.",
					properties: {
						maxPages: {
							type: 'integer',
							minimum: 1,
							maximum: 30,
							description:
								'How many web pages to read, the best-ranked new ones first. Default 10, at most 30.',
						},
					},
				},
				noise: {
					type: 'array',
					maxItems: 5,
					description:
						"Kinds of post to drop from the matches, such as job ads. Doesn't change what's searched or charged; counts are in `filtered`.",
					items: {
						type: 'string',
						enum: ['jobs', 'giveaways', 'crypto-spam', 'spam', 'copies'],
						description:
							"`jobs`: job ads and job seekers' posts; `giveaways`: giveaway and contest entry posts; `crypto-spam`: crypto promotion and money scams; `spam`: spam and bots (follow-for-follow, sellers' DMs, escort and backlink ads, link spam, hashtag stuffing, and an unverified account posting the same text 3 or more times in the search); `copies`: reposts and near-identical copies of another post in the result, keeping each story's earliest post.",
					},
				},
				platformSearches: {
					type: 'object',
					additionalProperties: false,
					description:
						'Your own searches for a platform, replacing the planned ones. Posts are still checked against the whole query.',
					properties: {
						twitter: {
							type: 'array',
							minItems: 1,
							maxItems: 10,
							description:
								'Searches for this platform, in its own syntax (Instagram and Mastodon: hashtags).',
							items: { type: 'string', minLength: 1, maxLength: 200 },
						},
						reddit: {
							type: 'array',
							minItems: 1,
							maxItems: 10,
							description:
								'Searches for this platform, in its own syntax (Instagram and Mastodon: hashtags).',
							items: { type: 'string', minLength: 1, maxLength: 200 },
						},
						youtube: {
							type: 'array',
							minItems: 1,
							maxItems: 10,
							description:
								'Searches for this platform, in its own syntax (Instagram and Mastodon: hashtags).',
							items: { type: 'string', minLength: 1, maxLength: 200 },
						},
						tiktok: {
							type: 'array',
							minItems: 1,
							maxItems: 10,
							description:
								'Searches for this platform, in its own syntax (Instagram and Mastodon: hashtags).',
							items: { type: 'string', minLength: 1, maxLength: 200 },
						},
						linkedin: {
							type: 'array',
							minItems: 1,
							maxItems: 10,
							description:
								'Searches for this platform, in its own syntax (Instagram and Mastodon: hashtags).',
							items: { type: 'string', minLength: 1, maxLength: 200 },
						},
						instagram: {
							type: 'array',
							minItems: 1,
							maxItems: 10,
							description:
								'Searches for this platform, in its own syntax (Instagram and Mastodon: hashtags).',
							items: { type: 'string', minLength: 1, maxLength: 200 },
						},
						threads: {
							type: 'array',
							minItems: 1,
							maxItems: 10,
							description:
								'Searches for this platform, in its own syntax (Instagram and Mastodon: hashtags).',
							items: { type: 'string', minLength: 1, maxLength: 200 },
						},
						mastodon: {
							type: 'array',
							minItems: 1,
							maxItems: 10,
							description:
								'Searches for this platform, in its own syntax (Instagram and Mastodon: hashtags).',
							items: { type: 'string', minLength: 1, maxLength: 200 },
						},
						bluesky: {
							type: 'array',
							minItems: 1,
							maxItems: 10,
							description:
								'Searches for this platform, in its own syntax (Instagram and Mastodon: hashtags).',
							items: { type: 'string', minLength: 1, maxLength: 200 },
						},
						hackernews: {
							type: 'array',
							minItems: 1,
							maxItems: 10,
							description:
								'Searches for this platform, in its own syntax (Instagram and Mastodon: hashtags).',
							items: { type: 'string', minLength: 1, maxLength: 200 },
						},
						google_news: {
							type: 'array',
							minItems: 1,
							maxItems: 10,
							description:
								'Searches for this platform, in its own syntax (Instagram and Mastodon: hashtags).',
							items: { type: 'string', minLength: 1, maxLength: 200 },
						},
						web: {
							type: 'array',
							minItems: 1,
							maxItems: 10,
							description:
								'Searches for this platform, in its own syntax (Instagram and Mastodon: hashtags).',
							items: { type: 'string', minLength: 1, maxLength: 200 },
						},
						dev_to: {
							type: 'array',
							minItems: 1,
							maxItems: 10,
							description:
								'Searches for this platform, in its own syntax (Instagram and Mastodon: hashtags).',
							items: { type: 'string', minLength: 1, maxLength: 200 },
						},
						substack: {
							type: 'array',
							minItems: 1,
							maxItems: 10,
							description:
								'Searches for this platform, in its own syntax (Instagram and Mastodon: hashtags).',
							items: { type: 'string', minLength: 1, maxLength: 200 },
						},
						stack_overflow: {
							type: 'array',
							minItems: 1,
							maxItems: 10,
							description:
								'Searches for this platform, in its own syntax (Instagram and Mastodon: hashtags).',
							items: { type: 'string', minLength: 1, maxLength: 200 },
						},
						lemmy: {
							type: 'array',
							minItems: 1,
							maxItems: 10,
							description:
								'Searches for this platform, in its own syntax (Instagram and Mastodon: hashtags).',
							items: { type: 'string', minLength: 1, maxLength: 200 },
						},
						spotify: {
							type: 'array',
							minItems: 1,
							maxItems: 10,
							description:
								'Searches for this platform, in its own syntax (Instagram and Mastodon: hashtags).',
							items: { type: 'string', minLength: 1, maxLength: 200 },
						},
					},
				},
				plainLanguage: {
					type: 'object',
					additionalProperties: false,
					description:
						'Read `query` as a question in plain words, such as "what are people saying about Notion\'s new pricing?", up to 500 characters. The query is written for you (see `plan`), posts are ranked by how well they answer the question (`relevance`), and grouped into `themes`. 10 credits on top of maxCredits, only when the posts are ranked. Can\'t be used with `syntax` other than `native`.',
					properties: {
						enrich: {
							type: 'integer',
							minimum: 0,
							maximum: 5,
							description:
								"How many of the best Reddit, Hacker News and YouTube posts have their comments or transcript read, so they're ranked on what's said under them too. Each read bills at its endpoint's normal rate, inside maxCredits. Default 3; 0 reads none.",
						},
					},
				},
				countries: {
					type: 'array',
					maxItems: 30,
					description:
						"Countries the posts must come from, as two-letter ISO 3166-1 codes in capitals, such as `GB` (not `UK`) or `US`. A post placed in another country is left out. Few posts can be placed: X's are placed by the author's profile location where it names one country, TikTok's by the region TikTok gives each video, Instagram's by a tagged place; Reddit, YouTube, LinkedIn, Threads, Hacker News and Facebook give no country. With one country, YouTube and TikTok are also searched for it. Empty or absent: anywhere.",
					items: {
						type: 'string',
						enum: [
							'AD',
							'AE',
							'AF',
							'AG',
							'AI',
							'AL',
							'AM',
							'AO',
							'AQ',
							'AR',
							'AS',
							'AT',
							'AU',
							'AW',
							'AX',
							'AZ',
							'BA',
							'BB',
							'BD',
							'BE',
							'BF',
							'BG',
							'BH',
							'BI',
							'BJ',
							'BL',
							'BM',
							'BN',
							'BO',
							'BQ',
							'BR',
							'BS',
							'BT',
							'BV',
							'BW',
							'BY',
							'BZ',
							'CA',
							'CC',
							'CD',
							'CF',
							'CG',
							'CH',
							'CI',
							'CK',
							'CL',
							'CM',
							'CN',
							'CO',
							'CR',
							'CU',
							'CV',
							'CW',
							'CX',
							'CY',
							'CZ',
							'DE',
							'DJ',
							'DK',
							'DM',
							'DO',
							'DZ',
							'EC',
							'EE',
							'EG',
							'EH',
							'ER',
							'ES',
							'ET',
							'FI',
							'FJ',
							'FK',
							'FM',
							'FO',
							'FR',
							'GA',
							'GB',
							'GD',
							'GE',
							'GF',
							'GG',
							'GH',
							'GI',
							'GL',
							'GM',
							'GN',
							'GP',
							'GQ',
							'GR',
							'GS',
							'GT',
							'GU',
							'GW',
							'GY',
							'HK',
							'HM',
							'HN',
							'HR',
							'HT',
							'HU',
							'ID',
							'IE',
							'IL',
							'IM',
							'IN',
							'IO',
							'IQ',
							'IR',
							'IS',
							'IT',
							'JE',
							'JM',
							'JO',
							'JP',
							'KE',
							'KG',
							'KH',
							'KI',
							'KM',
							'KN',
							'KP',
							'KR',
							'KW',
							'KY',
							'KZ',
							'LA',
							'LB',
							'LC',
							'LI',
							'LK',
							'LR',
							'LS',
							'LT',
							'LU',
							'LV',
							'LY',
							'MA',
							'MC',
							'MD',
							'ME',
							'MF',
							'MG',
							'MH',
							'MK',
							'ML',
							'MM',
							'MN',
							'MO',
							'MP',
							'MQ',
							'MR',
							'MS',
							'MT',
							'MU',
							'MV',
							'MW',
							'MX',
							'MY',
							'MZ',
							'NA',
							'NC',
							'NE',
							'NF',
							'NG',
							'NI',
							'NL',
							'NO',
							'NP',
							'NR',
							'NU',
							'NZ',
							'OM',
							'PA',
							'PE',
							'PF',
							'PG',
							'PH',
							'PK',
							'PL',
							'PM',
							'PN',
							'PR',
							'PS',
							'PT',
							'PW',
							'PY',
							'QA',
							'RE',
							'RO',
							'RS',
							'RU',
							'RW',
							'SA',
							'SB',
							'SC',
							'SD',
							'SE',
							'SG',
							'SH',
							'SI',
							'SJ',
							'SK',
							'SL',
							'SM',
							'SN',
							'SO',
							'SR',
							'SS',
							'ST',
							'SV',
							'SX',
							'SY',
							'SZ',
							'TC',
							'TD',
							'TF',
							'TG',
							'TH',
							'TJ',
							'TK',
							'TL',
							'TM',
							'TN',
							'TO',
							'TR',
							'TT',
							'TV',
							'TW',
							'TZ',
							'UA',
							'UG',
							'UM',
							'US',
							'UY',
							'UZ',
							'VA',
							'VC',
							'VE',
							'VG',
							'VI',
							'VN',
							'VU',
							'WF',
							'WS',
							'XK',
							'YE',
							'YT',
							'ZA',
							'ZM',
							'ZW',
						],
					},
				},
				unknownCountry: {
					type: 'string',
					enum: ['keep', 'exclude'],
					description:
						"With `countries`: `keep` (the default) keeps posts whose country isn't known, marked `countryMatch: unknown`; `exclude` leaves them out, which leaves out every post from a platform that gives no country.",
				},
				excludeAuthors: {
					type: 'array',
					maxItems: 200,
					description:
						'Accounts whose posts are left out, such as your own: `@handle` (the `@` is optional) on every platform, or `platform:handle` on one (`x:`, `twitter:`, `reddit:`, `youtube:`, `tiktok:`, `linkedin:`, `instagram:`, `threads:`, `hackernews:`, `facebook:`, `mastodon:`, `bluesky:` or `bsky:`; a Bluesky account named without its domain, such as `@acme`, also leaves out `acme.bsky.social`; a Mastodon account without its server, such as `@ada` or `mastodon:ada`, is left out on every server, and `mastodon:ada@fosstodon.org` only on that one). Compared without case.',
					items: {
						type: 'string',
						minLength: 1,
						maxLength: 200,
						pattern: '^(?:[A-Za-z]+\\s*:\\s*)?@*[^\\s:/]+$',
					},
				},
				resume: {
					type: 'string',
					minLength: 1,
					maxLength: 20000,
					description:
						'Carries on an earlier search that `maxCredits` stopped: the `resume.token` from its response, sent with the same `query`, `platforms` and other options. Only the searches it stopped run, each from its next page, so this call charges for the further pages and never for the first ones again. The response holds only the posts these pages found that no earlier response of the search returned, so none is given sentiment or insights twice: add them to the earlier ones. The token is signed for the query and your workspace, so send it unchanged, and always the newest one.',
				},
			},
			required: ['idempotencyKey', 'maxCredits', 'query'],
		},
		output: {
			type: 'object',
			properties: {
				normalizedQuery: { type: 'string' },
				mentions: {
					type: 'array',
					description:
						'What the query matched, across platforms. A post found twice is listed once; a repost or near-copy of another post is listed too, naming it in `duplicateOf`.',
					items: {
						type: 'object',
						properties: {
							key: {
								type: 'string',
								description:
									'`platform:id`, unique across platforms, such as `twitter:123`.',
							},
							platform: {
								type: 'string',
								enum: [
									'twitter',
									'reddit',
									'youtube',
									'tiktok',
									'linkedin',
									'instagram',
									'threads',
									'mastodon',
									'bluesky',
									'hackernews',
									'facebook',
									'google_news',
									'web',
									'dev_to',
									'substack',
									'stack_overflow',
									'lemmy',
									'spotify',
								],
								description:
									"A platform to search: `twitter` (X), `reddit`, `youtube`, `tiktok`, `linkedin`, `instagram` (hashtags only), `threads` (one short page, so it can miss posts), `mastodon` (hashtags only, from mastodon.social's view of the network),…",
							},
							id: { type: 'string' },
							url: { type: 'string', nullable: true },
							title: {
								type: 'string',
								nullable: true,
								description:
									"A separate title (a Reddit post's); null when the platform has none.",
							},
							texts: {
								type: 'array',
								description:
									'Each text field, the main one first. Fields are matched one at a time, so a phrase never runs from one into the next.',
								items: {
									type: 'object',
									properties: {
										field: { type: 'string' },
										text: { type: 'string' },
									},
								},
							},
							text: { type: 'string' },
							evaluatedFields: { type: 'array', items: { type: 'string' } },
							createdAt: { type: 'string', nullable: true },
							createdAtIsEstimate: {
								type: 'boolean',
								description:
									'True when the platform gave the time only roughly ("3 days ago"), so a date window can be off.',
							},
							author: {
								type: 'object',
								nullable: true,
								properties: {
									id: { type: 'string', nullable: true },
									handle: { type: 'string', nullable: true },
									name: { type: 'string', nullable: true },
									followers: { type: 'number', nullable: true },
									verified: { type: 'boolean', nullable: true },
									bot: {
										type: 'boolean',
										description:
											"True when the platform marks the account as automated: Mastodon's and Lemmy's bot flag, X's automated label. Absent when the platform doesn't say.",
									},
								},
							},
							community: {
								type: 'object',
								nullable: true,
								properties: {
									id: { type: 'string', nullable: true },
									name: { type: 'string', nullable: true },
								},
							},
							language: { type: 'string', nullable: true },
							languageIsDetected: {
								type: 'boolean',
								description:
									"True when the language was detected from the text, because the platform didn't give one.",
							},
							country: {
								type: 'string',
								nullable: true,
								description:
									"Where it comes from, a two-letter ISO 3166-1 code such as `GB`; null when the platform gives nothing that names one country. X: the author's profile location. TikTok: the video's region. Instagram: a tagged place. Never guessed.",
							},
							countryMatch: {
								type: 'string',
								enum: ['known', 'unknown'],
								description:
									"Only when the search named `countries`: `known`, its country is one of them; `unknown`, its country isn't known and it was kept (`unknownCountry: keep`).",
							},
							types: {
								type: 'array',
								nullable: true,
								description:
									"Every type the post is (a reply can also quote); null when the platform doesn't say.",
								items: { type: 'string' },
							},
							thread: {
								type: 'object',
								properties: {
									parentId: { type: 'string', nullable: true },
									conversationId: { type: 'string', nullable: true },
									quotedId: { type: 'string', nullable: true },
									repostedId: { type: 'string', nullable: true },
								},
							},
							metrics: {
								type: 'object',
								properties: {
									likes: { type: 'number', nullable: true },
									views: { type: 'number', nullable: true },
									comments: { type: 'number', nullable: true },
									shares: { type: 'number', nullable: true },
								},
							},
							reach: {
								type: 'object',
								nullable: true,
								properties: {
									estimate: { type: 'number' },
									basis: {
										type: 'string',
										enum: ['views', 'followers', 'community-members'],
									},
								},
							},
							hashtags: { type: 'array', items: { type: 'string' } },
							mentions: { type: 'array', items: { type: 'string' } },
							links: { type: 'array', items: { type: 'string' } },
							matchedFrom: {
								type: 'array',
								description:
									'Which of our operations found it, such as `twitter.search.list`.',
								items: { type: 'string' },
							},
							outcome: {
								type: 'string',
								enum: ['match', 'unknown'],
								description:
									"`unknown` when the match depends on something the platform didn't return (see `unevaluableFields`).",
							},
							matchedTerms: { type: 'array', items: { type: 'string' } },
							unevaluableFields: { type: 'array', items: { type: 'string' } },
							categories: { type: 'array', items: { type: 'string' } },
							uncertainCategories: {
								type: 'array',
								description:
									"Categories that depend on something the platform didn't return.",
								items: { type: 'string' },
							},
							duplicateOf: {
								type: 'object',
								nullable: true,
								description:
									"The post this one repeats, and why; null for a story's first or only post. Nothing is left out: group a post under the one it names to show each story once.",
								properties: {
									key: {
										type: 'string',
										description:
											'The `key` of the post it repeats, the earliest the search found. Follow it: it may not be in this list or page.',
									},
									reason: {
										type: 'string',
										enum: ['repost', 'near-duplicate'],
										description:
											'`repost`: it reposts that post (or the same post as it); `near-duplicate`: its text is all but the same, such as a syndicated or copied post, on any platform.',
									},
								},
							},
							sentiment: {
								type: 'object',
								description:
									'The feeling the post expresses, when sentiment was asked for and the post got one.',
								properties: {
									label: {
										type: 'string',
										enum: ['positive', 'neutral', 'negative'],
									},
									source: {
										type: 'string',
										enum: ['estimate', 'manual'],
										description:
											"`estimate`: worked out automatically from the post's text, so it can be wrong; `manual`: set by a person.",
									},
								},
							},
							insights: {
								type: 'object',
								description:
									'How the post was judged, when insights were asked for and the post got them.',
								properties: {
									relevance: {
										type: 'string',
										enum: ['about', 'passing', 'unrelated'],
										description:
											'`about`: the post is about the topic; `passing`: the topic is named but the post is mainly about something else; `unrelated`: another meaning of the word, a tag on an unrelated post, or spam.',
									},
									kind: {
										type: 'string',
										nullable: true,
										enum: [
											'complaint',
											'question',
											'praise',
											'buying',
											'promotion',
											'news',
											null,
										],
										description:
											"What the post does about the topic, when it's relevant and clear: a complaint (or a problem the author had), a question, praise, buying (wants to buy or just bought), promotion (an ad, sponsored or affiliate post, or the brand's own…",
									},
									emotion: {
										type: 'string',
										nullable: true,
										enum: ['joy', 'anger', 'sadness', 'fear', 'surprise', null],
										description:
											"The main feeling the author shows, when the post is relevant and it's clear: joy, anger (disgust included), sadness, fear or surprise; null for none or not sure. Missing on posts judged before emotions were added (18 Dec 2026).",
									},
									needsReply: {
										type: 'boolean',
										description:
											"The topic's team should probably reply: the author reports a problem or asks something they could answer.",
									},
									risk: {
										type: 'boolean',
										description:
											"The post could hurt the topic's reputation if it spread: allegations, safety or security problems, outages, scandal, boycott calls, or a serious failure.",
									},
									answers: {
										type: 'array',
										description:
											'Your own questions, in the order asked, each answered yes or no.',
										items: {
											type: 'object',
											properties: {
												question: { type: 'string' },
												yes: { type: 'boolean' },
											},
										},
									},
									scores: {
										type: 'object',
										description:
											'The probabilities behind `relevance`, `needsReply` and `risk`, from 0 to 1, if you want your own bar. `unrelated` is at least 0.7 when relevance is unrelated; a reply needs 0.7 and a risk 0.6.',
										properties: {
											unrelated: { type: 'number' },
											needsReply: { type: 'number' },
											risk: { type: 'number' },
										},
									},
									source: {
										type: 'string',
										enum: ['estimate', 'manual'],
										description:
											"`estimate`: judged automatically from the post's text, so it can be wrong; `manual`: a person set its relevance.",
									},
								},
							},
							spoken: {
								type: 'object',
								description:
									"Only when spoken mentions were asked for and the video's transcript was read: what's said in it that matches.",
								properties: {
									snippets: {
										type: 'array',
										description:
											"Up to three lines of the transcript that say the query. Empty: the transcript was read and doesn't say it.",
										items: {
											type: 'object',
											properties: {
												text: { type: 'string' },
												startMs: {
													type: 'integer',
													nullable: true,
													description:
														'Where in the video it starts, in milliseconds; null when the transcript has no timings.',
												},
											},
										},
									},
									transcriptOnly: {
										type: 'boolean',
										description:
											"True when the post's title and caption don't match the query and only what's said in it does.",
									},
								},
							},
							page: {
								type: 'object',
								description:
									'Only on posts from `web`: what kind of page it is, from its address and title, and where the search ranked it; once the page check (`pageCheckPages`) reads the page, also what it found there.',
								properties: {
									kind: {
										type: 'string',
										enum: [
											'listicle',
											'comparison',
											'review',
											'directory',
											'blog',
											'news',
											'docs',
											'forum',
											'other',
										],
										description:
											'What kind of web page it is, from its address and title: `listicle` (a list such as "17 best scraping APIs"), `comparison` ("A vs B", "alternatives to A"), `review` (a review or ratings page), `directory` (a site that lists products, such…',
									},
									listSize: {
										type: 'integer',
										nullable: true,
										description:
											'For a `listicle`, how many items its title says it has ("17 best …" is 17); null when the title gives no number, and for other kinds.',
									},
									searchRank: {
										type: 'integer',
										nullable: true,
										description:
											"Where the web search ranked the page for the query, from 1 (the first result). An estimate, as results a page are about 10. Null when it isn't known.",
									},
									own: {
										type: 'boolean',
										description:
											"True when the page is on a site the query names as a website (`acme.com` in the query): the brand's own page rather than a mention of it. The app leaves these out of its page counts. Absent otherwise.",
									},
									checked: {
										type: 'string',
										enum: ['confirmed', 'not_found', 'unreadable'],
										description:
											"Only when the page was read: `confirmed`, the query is in its main text; `not_found`, it isn't (the search engine's snippet or a sidebar named it), so the page is left out of web counts;",
									},
									checkedAt: { type: 'string' },
									quotes: {
										type: 'array',
										description:
											"Up to two lines of the page's main text that say the query, each up to 240 characters.",
										items: { type: 'string' },
									},
									publishedAt: {
										type: 'string',
										nullable: true,
										description:
											"When the page says it was published, from its own metadata, ISO 8601; null when it doesn't say.",
									},
									updatedAt: {
										type: 'string',
										nullable: true,
										description:
											"When the page says it was last updated, ISO 8601; null when it doesn't say.",
									},
									byline: {
										type: 'string',
										nullable: true,
										description:
											"The page's author, from its metadata; null when it names none.",
									},
									siteName: { type: 'string', nullable: true },
									canonicalUrl: {
										type: 'string',
										nullable: true,
										description:
											'The address the page names as its own: a syndicated copy points to the original.',
									},
									position: {
										type: 'integer',
										nullable: true,
										description:
											"For a list page that was read: where in it the query's brand is, 1 for first; null when the list doesn't name it.",
									},
									items: {
										type: 'array',
										description:
											"For a list page that was read: its items' names in rank order (at most 60).",
										items: { type: 'string' },
									},
									linksToYou: {
										type: 'string',
										nullable: true,
										enum: ['follow', 'nofollow', 'linked', 'none', null],
										description:
											'Whether the page links to a site the query names: `follow`, `nofollow` (`nofollow`, `ugc` or `sponsored` on every such link), `linked` (it links, the kind unknown) or `none`. Null when the query names no site.',
									},
								},
							},
							relevance: {
								type: 'integer',
								description:
									'With `plainLanguage`: how well the post answers the question, 0 (not at all) to 3 (directly), estimated automatically. Posts come back best first; a post not ranked has none.',
							},
						},
					},
				},
				filtered: {
					type: 'object',
					description:
						'How many matches each requested `noise` preset left out, each post once (zero when it left out none). Empty when none were requested.',
					properties: {
						jobs: { type: 'integer' },
						giveaways: { type: 'integer' },
						'crypto-spam': { type: 'integer' },
						spam: { type: 'integer' },
						copies: { type: 'integer' },
					},
				},
				platforms: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							platform: {
								type: 'string',
								enum: [
									'twitter',
									'reddit',
									'youtube',
									'tiktok',
									'linkedin',
									'instagram',
									'threads',
									'mastodon',
									'bluesky',
									'hackernews',
									'facebook',
									'google_news',
									'web',
									'dev_to',
									'substack',
									'stack_overflow',
									'lemmy',
									'spotify',
								],
								description:
									"A platform to search: `twitter` (X), `reddit`, `youtube`, `tiktok`, `linkedin`, `instagram` (hashtags only), `threads` (one short page, so it can miss posts), `mastodon` (hashtags only, from mastodon.social's view of the network),…",
							},
							status: {
								type: 'string',
								enum: [
									'exhausted',
									'capped',
									'budget',
									'deadline',
									'unsearchable',
									'failed',
									'interrupted',
								],
								description:
									"How far it got: `exhausted`, every search ran to its last page; `capped`, the platform's own limit on pages stopped it; `budget`, `maxCredits` did; `deadline`, the search ran out of time (what finished is returned);",
							},
							coverage: {
								type: 'string',
								enum: ['full', 'partial', 'none'],
								description:
									"`full`: every part of the query was searched; `partial`: some can't be (see notes); `none`: nothing could.",
							},
							notes: { type: 'array', items: { type: 'string' } },
							searchTerms: { type: 'array', items: { type: 'string' } },
							fetched: { type: 'integer' },
							matched: {
								type: 'integer',
								description:
									'Posts the query matched and kept, not counting those left out by `noise` (`filtered`), `excludeAuthors` or `countries`. Counted before duplicates merge: a post that more than one search on the platform found counts once for each, so…',
							},
							filtered: {
								type: 'integer',
								description:
									"Posts the query matched that the request's `noise` presets left out.",
							},
							excludedByAuthor: {
								type: 'integer',
								description:
									'Matches left out because their author is in `excludeAuthors`.',
							},
							excludedByCountry: {
								type: 'integer',
								description:
									'Matches left out by `countries`: placed in another country, or of unknown country with `unknownCountry: exclude`.',
							},
							withCountry: {
								type: 'integer',
								description:
									'Posts read whose country is known: how far `countries` can be trusted on this platform.',
							},
							creditsCharged: {
								type: 'integer',
								description:
									'Credits this platform charged, its publisher links included on `google_news` (`linkCredits`).',
							},
							creditsPerPage: {
								type: 'integer',
								description:
									"Credits one page of this platform's search costs: 1 on most, 5 on `linkedin`. A platform's share of `maxCredits` is always whole pages. Absent on `facebook`, which is read a credit a call.",
							},
							creditsToInclude: {
								type: 'integer',
								description:
									'Present when `maxCredits` left this platform without a page though it had something to search (`status` is `budget`, nothing fetched): the smallest `maxCredits` that would have searched it, with these platforms sharing it.',
							},
							linkCredits: {
								type: 'integer',
								description:
									"On `google_news`: of `creditsCharged`, what the publishers' links for its Google News articles cost, a credit per 10 articles, paid from what the searches left of `maxCredits`. Absent when none were resolved.",
							},
							errors: {
								type: 'object',
								additionalProperties: { type: 'integer' },
							},
							unevaluableFields: { type: 'array', items: { type: 'string' } },
						},
					},
				},
				warnings: { type: 'array', items: { type: 'string' } },
				plan: {
					type: 'object',
					properties: {
						question: { type: 'string' },
						query: {
							type: 'string',
							description:
								'The Boolean query written for it, which every post was checked against.',
						},
						source: {
							type: 'string',
							enum: ['planner', 'fallback'],
							description:
								"`planner`: written automatically from the question, so it can miss a name or a sense; `fallback`: the planner wasn't available, so the question's least common words were searched together.",
						},
						note: {
							type: 'string',
							nullable: true,
							description:
								'What the planner assumed, in a sentence or two; may be null.',
						},
						reads: {
							type: 'object',
							properties: {
								posts: { type: 'integer' },
								creditsCharged: {
									type: 'integer',
									description:
										"What the reads charged, at their endpoints' rates, inside maxCredits.",
								},
							},
						},
					},
				},
				themes: {
					type: 'array',
					description:
						"What people are saying, as themes of the posts that answer the question, the largest first. Empty when the posts couldn't be ranked.",
					items: {
						type: 'object',
						properties: {
							label: { type: 'string' },
							summary: {
								type: 'string',
								description:
									'One or two sentences on what they say, written automatically from the posts, so it can be wrong.',
							},
							keys: {
								type: 'array',
								description:
									'The `key` of each post in the theme, the most telling first. A post is in one theme at most.',
								items: { type: 'string' },
							},
						},
					},
				},
				credits: {
					type: 'object',
					description:
						'What this search charged, part by part, against the limits it was sent. Absent on a response stored before the field existed.',
					properties: {
						searches: {
							type: 'integer',
							description:
								"What was charged within `maxCredits`: the searches, Google News's publisher links, and what plainLanguage read under the best posts. Never more than `maxCredits`.",
						},
						newsLinks: { type: 'integer' },
						sentiment: { type: 'integer' },
						insights: { type: 'integer' },
						spoken: {
							type: 'integer',
							description:
								'What reading video transcripts charged, on top of `maxCredits`.',
						},
						pages: {
							type: 'integer',
							description:
								'What reading web pages charged (the page check), on top of `maxCredits`.',
						},
						plainLanguage: { type: 'integer' },
						extras: {
							type: 'integer',
							description:
								'Everything charged on top of `maxCredits`: `sentiment`, `insights`, `spoken`, `pages` and `plainLanguage` together. Zero when none was asked for.',
						},
						total: {
							type: 'integer',
							description:
								'`searches` plus `extras`: what `meta.creditsCharged` says. Never more than `maxTotalCredits` when that was sent.',
						},
						maxCredits: { type: 'integer' },
						maxTotalCredits: {
							type: 'integer',
							nullable: true,
							description:
								'The limit the whole request was held to, or null when none was sent.',
						},
					},
				},
				resume: {
					type: 'object',
					description:
						"Present when `maxCredits` stopped a platform that had more to read and the search can carry on from there. Facebook and Google News are searched from the start instead, so they're never named here.",
					properties: {
						token: {
							type: 'string',
							description:
								"Send it back as `resume` with the same request to read on. Opaque: don't parse it.",
						},
						platforms: {
							type: 'array',
							items: {
								type: 'string',
								enum: [
									'twitter',
									'reddit',
									'youtube',
									'tiktok',
									'linkedin',
									'instagram',
									'threads',
									'mastodon',
									'bluesky',
									'hackernews',
									'facebook',
									'google_news',
									'web',
									'dev_to',
									'substack',
									'stack_overflow',
									'lemmy',
									'spotify',
								],
								description:
									"A platform to search: `twitter` (X), `reddit`, `youtube`, `tiktok`, `linkedin`, `instagram` (hashtags only), `threads` (one short page, so it can miss posts), `mastodon` (hashtags only, from mastodon.social's view of the network),…",
							},
						},
					},
				},
			},
		},
	}),
	'query.suggest': () => ({
		vendorId: 'query.suggest.post',
		method: 'POST',
		path: '/v1/query/suggest',
		fields: [
			['brief', 'body', 'brief'],
			['examples', 'body', 'examples'],
			['languages', 'body', 'languages'],
			['platforms', 'body', 'platforms'],
			['previousQuery', 'body', 'previousQuery'],
			['explainIn', 'body', 'explainIn'],
			['maxCredits', 'body', 'maxCredits'],
		],
		input: {
			type: 'object',
			properties: {
				brief: {
					type: 'string',
					maxLength: 2000,
					description:
						'What to monitor, in plain words and any language: brands, people, topics, places, what to leave out. With `previousQuery`, the change to make to that query, such as `also exclude job ads`.',
				},
				examples: {
					type: 'object',
					description:
						'Example posts, to check the query against and to help write it.',
					properties: {
						shouldMatch: {
							type: 'array',
							maxItems: 5,
							description: 'Posts the query should find.',
							items: { type: 'string', minLength: 1, maxLength: 1000 },
						},
						shouldNotMatch: {
							type: 'array',
							maxItems: 5,
							description: 'Posts the query should leave out.',
							items: { type: 'string', minLength: 1, maxLength: 1000 },
						},
					},
				},
				languages: {
					type: 'array',
					maxItems: 10,
					description:
						'Languages the posts should be in, as two-letter ISO 639-1 codes. Any language when omitted.',
					items: { type: 'string', pattern: '^[a-z]{2}$' },
				},
				platforms: {
					type: 'array',
					maxItems: 20,
					description: 'Platforms to plan for. Every platform when omitted.',
					items: {
						type: 'string',
						enum: [
							'twitter',
							'reddit',
							'youtube',
							'tiktok',
							'linkedin',
							'threads',
							'instagram',
							'mastodon',
							'bluesky',
							'hackernews',
							'facebook',
							'google_news',
							'web',
							'dev_to',
							'substack',
							'stack_overflow',
							'lemmy',
							'spotify',
						],
						description: 'A platform a query can search.',
					},
				},
				previousQuery: {
					type: 'string',
					minLength: 1,
					maxLength: 8192,
					description:
						"A query in Social Fetch's syntax to refine as `brief` asks, instead of writing a new one.",
				},
				explainIn: {
					type: 'string',
					enum: ['en', 'es'],
					description:
						'Language of the explanation, the note and the refusal: `en` (default) or `es`.',
				},
				maxCredits: {
					type: 'integer',
					minimum: 1,
					maximum: 10000,
					description:
						'Credits a search would be allowed, for the plan and its estimate. Default 100.',
				},
			},
			required: ['brief'],
		},
		output: {
			type: 'object',
			properties: {
				status: { type: 'string', enum: ['suggested', 'refused'] },
				refusal: {
					type: 'object',
					nullable: true,
					properties: {
						reason: {
							type: 'string',
							enum: ['not_a_brief', 'no_valid_query', 'unusable_answer'],
							description:
								"`not_a_brief`: the description names no posts to monitor. `no_valid_query`: no query that reads correctly could be written for it. `unusable_answer`: the answer couldn't be used.",
						},
						message: { type: 'string' },
					},
				},
				query: {
					type: 'string',
					nullable: true,
					description:
						'The suggested query, as written. Review it before searching with it.',
				},
				normalizedQuery: {
					type: 'string',
					nullable: true,
					description:
						'The query with every operator explicit. It always parses back to the same query.',
				},
				explanation: {
					type: 'string',
					nullable: true,
					description:
						'What the query finds, in plain language. Written from the query itself, so it always says what the query does.',
				},
				platformSearches: {
					type: 'object',
					additionalProperties: false,
					description:
						"Searches suggested for a platform where what's planned from the query would search badly (Instagram's hashtags, say), by platform, to send as `platformSearches`. Absent when the plan needs none. Written by AI.",
					properties: {
						twitter: {
							type: 'array',
							description:
								'Searches for this platform, in its own syntax (Instagram and Mastodon: hashtags).',
							items: { type: 'string' },
						},
						reddit: {
							type: 'array',
							description:
								'Searches for this platform, in its own syntax (Instagram and Mastodon: hashtags).',
							items: { type: 'string' },
						},
						youtube: {
							type: 'array',
							description:
								'Searches for this platform, in its own syntax (Instagram and Mastodon: hashtags).',
							items: { type: 'string' },
						},
						tiktok: {
							type: 'array',
							description:
								'Searches for this platform, in its own syntax (Instagram and Mastodon: hashtags).',
							items: { type: 'string' },
						},
						linkedin: {
							type: 'array',
							description:
								'Searches for this platform, in its own syntax (Instagram and Mastodon: hashtags).',
							items: { type: 'string' },
						},
						instagram: {
							type: 'array',
							description:
								'Searches for this platform, in its own syntax (Instagram and Mastodon: hashtags).',
							items: { type: 'string' },
						},
						threads: {
							type: 'array',
							description:
								'Searches for this platform, in its own syntax (Instagram and Mastodon: hashtags).',
							items: { type: 'string' },
						},
						mastodon: {
							type: 'array',
							description:
								'Searches for this platform, in its own syntax (Instagram and Mastodon: hashtags).',
							items: { type: 'string' },
						},
						bluesky: {
							type: 'array',
							description:
								'Searches for this platform, in its own syntax (Instagram and Mastodon: hashtags).',
							items: { type: 'string' },
						},
						hackernews: {
							type: 'array',
							description:
								'Searches for this platform, in its own syntax (Instagram and Mastodon: hashtags).',
							items: { type: 'string' },
						},
						google_news: {
							type: 'array',
							description:
								'Searches for this platform, in its own syntax (Instagram and Mastodon: hashtags).',
							items: { type: 'string' },
						},
						web: {
							type: 'array',
							description:
								'Searches for this platform, in its own syntax (Instagram and Mastodon: hashtags).',
							items: { type: 'string' },
						},
						dev_to: {
							type: 'array',
							description:
								'Searches for this platform, in its own syntax (Instagram and Mastodon: hashtags).',
							items: { type: 'string' },
						},
						substack: {
							type: 'array',
							description:
								'Searches for this platform, in its own syntax (Instagram and Mastodon: hashtags).',
							items: { type: 'string' },
						},
						stack_overflow: {
							type: 'array',
							description:
								'Searches for this platform, in its own syntax (Instagram and Mastodon: hashtags).',
							items: { type: 'string' },
						},
						lemmy: {
							type: 'array',
							description:
								'Searches for this platform, in its own syntax (Instagram and Mastodon: hashtags).',
							items: { type: 'string' },
						},
						spotify: {
							type: 'array',
							description:
								'Searches for this platform, in its own syntax (Instagram and Mastodon: hashtags).',
							items: { type: 'string' },
						},
					},
				},
				note: {
					type: 'string',
					nullable: true,
					description:
						'A short note on the choices made, such as names or exclusions added. Written by AI.',
				},
				examples: {
					type: 'object',
					properties: {
						shouldMatch: {
							type: 'array',
							items: { $ref: 'query.ShouldMatch' },
						},
						shouldNotMatch: {
							type: 'array',
							items: { $ref: 'query.ShouldMatch' },
						},
					},
				},
				platforms: { type: 'array', items: { $ref: 'query.Platform' } },
				estimatedCredits: { type: 'integer' },
				warnings: { type: 'array', items: { type: 'string' } },
				aiGenerated: {
					type: 'boolean',
					enum: [true],
					description:
						'Always true: the query was written by AI. Nothing runs until you search with it.',
				},
			},
		},
	}),
	'query.validate': () => ({
		vendorId: 'query.validate.post',
		method: 'POST',
		path: '/v1/query/validate',
		fields: [
			['query', 'body', 'query'],
			['syntax', 'body', 'syntax'],
			['platforms', 'body', 'platforms'],
			['since', 'body', 'since'],
			['until', 'body', 'until'],
			['maxCredits', 'body', 'maxCredits'],
			['language', 'body', 'language'],
			['platformSearches', 'body', 'platformSearches'],
			['countries', 'body', 'countries'],
			['unknownCountry', 'body', 'unknownCountry'],
		],
		input: {
			type: 'object',
			properties: {
				query: {
					type: 'string',
					minLength: 1,
					maxLength: 8192,
					description: 'The Boolean query to check.',
				},
				syntax: {
					type: 'string',
					enum: [
						'native',
						'x',
						'onclusive',
						'talkwalker',
						'brandwatch',
						'meltwater',
						'auto',
					],
					description:
						"Syntax the query is written in: `native` (Social Fetch's Boolean language), another tool's to import (`x`, `onclusive`, `talkwalker`, `brandwatch` or `meltwater`), or `auto` to detect it from the query. With `auto`, `detected` says which was used and why.",
				},
				platforms: {
					type: 'array',
					maxItems: 20,
					description:
						'Platforms to plan for. When omitted, the social platforms: `twitter`, `reddit`, `youtube`, `tiktok`, `linkedin`, `threads`, `instagram`, `hackernews` and `facebook`.',
					items: {
						type: 'string',
						enum: [
							'twitter',
							'reddit',
							'youtube',
							'tiktok',
							'linkedin',
							'threads',
							'instagram',
							'mastodon',
							'bluesky',
							'hackernews',
							'facebook',
							'google_news',
							'web',
							'dev_to',
							'substack',
							'stack_overflow',
							'lemmy',
							'spotify',
						],
						description: 'A platform a query can search.',
					},
				},
				since: {
					type: 'string',
					description:
						'Earliest post time. Overrides a date in an imported query.',
				},
				until: {
					type: 'string',
					description:
						'Latest post time, not before `since`. Overrides a date in an imported query.',
				},
				maxCredits: {
					type: 'integer',
					minimum: 1,
					maximum: 10000,
					description:
						'Credits a search would be allowed, which shapes the plan and estimate. Default 100.',
				},
				language: {
					type: 'string',
					enum: ['en', 'es'],
					description: 'Language of the explanation: `en` (default) or `es`.',
				},
				platformSearches: {
					type: 'object',
					additionalProperties: false,
					description:
						'Your own searches for a platform, planned as search would run them.',
					properties: {
						twitter: {
							type: 'array',
							minItems: 1,
							maxItems: 10,
							description:
								'Searches for this platform, in its own syntax (Instagram and Mastodon: hashtags).',
							items: { type: 'string', minLength: 1, maxLength: 200 },
						},
						reddit: {
							type: 'array',
							minItems: 1,
							maxItems: 10,
							description:
								'Searches for this platform, in its own syntax (Instagram and Mastodon: hashtags).',
							items: { type: 'string', minLength: 1, maxLength: 200 },
						},
						youtube: {
							type: 'array',
							minItems: 1,
							maxItems: 10,
							description:
								'Searches for this platform, in its own syntax (Instagram and Mastodon: hashtags).',
							items: { type: 'string', minLength: 1, maxLength: 200 },
						},
						tiktok: {
							type: 'array',
							minItems: 1,
							maxItems: 10,
							description:
								'Searches for this platform, in its own syntax (Instagram and Mastodon: hashtags).',
							items: { type: 'string', minLength: 1, maxLength: 200 },
						},
						linkedin: {
							type: 'array',
							minItems: 1,
							maxItems: 10,
							description:
								'Searches for this platform, in its own syntax (Instagram and Mastodon: hashtags).',
							items: { type: 'string', minLength: 1, maxLength: 200 },
						},
						instagram: {
							type: 'array',
							minItems: 1,
							maxItems: 10,
							description:
								'Searches for this platform, in its own syntax (Instagram and Mastodon: hashtags).',
							items: { type: 'string', minLength: 1, maxLength: 200 },
						},
						threads: {
							type: 'array',
							minItems: 1,
							maxItems: 10,
							description:
								'Searches for this platform, in its own syntax (Instagram and Mastodon: hashtags).',
							items: { type: 'string', minLength: 1, maxLength: 200 },
						},
						mastodon: {
							type: 'array',
							minItems: 1,
							maxItems: 10,
							description:
								'Searches for this platform, in its own syntax (Instagram and Mastodon: hashtags).',
							items: { type: 'string', minLength: 1, maxLength: 200 },
						},
						bluesky: {
							type: 'array',
							minItems: 1,
							maxItems: 10,
							description:
								'Searches for this platform, in its own syntax (Instagram and Mastodon: hashtags).',
							items: { type: 'string', minLength: 1, maxLength: 200 },
						},
						hackernews: {
							type: 'array',
							minItems: 1,
							maxItems: 10,
							description:
								'Searches for this platform, in its own syntax (Instagram and Mastodon: hashtags).',
							items: { type: 'string', minLength: 1, maxLength: 200 },
						},
						google_news: {
							type: 'array',
							minItems: 1,
							maxItems: 10,
							description:
								'Searches for this platform, in its own syntax (Instagram and Mastodon: hashtags).',
							items: { type: 'string', minLength: 1, maxLength: 200 },
						},
						web: {
							type: 'array',
							minItems: 1,
							maxItems: 10,
							description:
								'Searches for this platform, in its own syntax (Instagram and Mastodon: hashtags).',
							items: { type: 'string', minLength: 1, maxLength: 200 },
						},
						dev_to: {
							type: 'array',
							minItems: 1,
							maxItems: 10,
							description:
								'Searches for this platform, in its own syntax (Instagram and Mastodon: hashtags).',
							items: { type: 'string', minLength: 1, maxLength: 200 },
						},
						substack: {
							type: 'array',
							minItems: 1,
							maxItems: 10,
							description:
								'Searches for this platform, in its own syntax (Instagram and Mastodon: hashtags).',
							items: { type: 'string', minLength: 1, maxLength: 200 },
						},
						stack_overflow: {
							type: 'array',
							minItems: 1,
							maxItems: 10,
							description:
								'Searches for this platform, in its own syntax (Instagram and Mastodon: hashtags).',
							items: { type: 'string', minLength: 1, maxLength: 200 },
						},
						lemmy: {
							type: 'array',
							minItems: 1,
							maxItems: 10,
							description:
								'Searches for this platform, in its own syntax (Instagram and Mastodon: hashtags).',
							items: { type: 'string', minLength: 1, maxLength: 200 },
						},
						spotify: {
							type: 'array',
							minItems: 1,
							maxItems: 10,
							description:
								'Searches for this platform, in its own syntax (Instagram and Mastodon: hashtags).',
							items: { type: 'string', minLength: 1, maxLength: 200 },
						},
					},
				},
				countries: {
					type: 'array',
					maxItems: 30,
					description:
						"Countries the posts must come from, as on `query.search`: each platform's notes say how its posts are placed, and YouTube and TikTok are planned for the country when there's one.",
					items: {
						type: 'string',
						enum: [
							'AD',
							'AE',
							'AF',
							'AG',
							'AI',
							'AL',
							'AM',
							'AO',
							'AQ',
							'AR',
							'AS',
							'AT',
							'AU',
							'AW',
							'AX',
							'AZ',
							'BA',
							'BB',
							'BD',
							'BE',
							'BF',
							'BG',
							'BH',
							'BI',
							'BJ',
							'BL',
							'BM',
							'BN',
							'BO',
							'BQ',
							'BR',
							'BS',
							'BT',
							'BV',
							'BW',
							'BY',
							'BZ',
							'CA',
							'CC',
							'CD',
							'CF',
							'CG',
							'CH',
							'CI',
							'CK',
							'CL',
							'CM',
							'CN',
							'CO',
							'CR',
							'CU',
							'CV',
							'CW',
							'CX',
							'CY',
							'CZ',
							'DE',
							'DJ',
							'DK',
							'DM',
							'DO',
							'DZ',
							'EC',
							'EE',
							'EG',
							'EH',
							'ER',
							'ES',
							'ET',
							'FI',
							'FJ',
							'FK',
							'FM',
							'FO',
							'FR',
							'GA',
							'GB',
							'GD',
							'GE',
							'GF',
							'GG',
							'GH',
							'GI',
							'GL',
							'GM',
							'GN',
							'GP',
							'GQ',
							'GR',
							'GS',
							'GT',
							'GU',
							'GW',
							'GY',
							'HK',
							'HM',
							'HN',
							'HR',
							'HT',
							'HU',
							'ID',
							'IE',
							'IL',
							'IM',
							'IN',
							'IO',
							'IQ',
							'IR',
							'IS',
							'IT',
							'JE',
							'JM',
							'JO',
							'JP',
							'KE',
							'KG',
							'KH',
							'KI',
							'KM',
							'KN',
							'KP',
							'KR',
							'KW',
							'KY',
							'KZ',
							'LA',
							'LB',
							'LC',
							'LI',
							'LK',
							'LR',
							'LS',
							'LT',
							'LU',
							'LV',
							'LY',
							'MA',
							'MC',
							'MD',
							'ME',
							'MF',
							'MG',
							'MH',
							'MK',
							'ML',
							'MM',
							'MN',
							'MO',
							'MP',
							'MQ',
							'MR',
							'MS',
							'MT',
							'MU',
							'MV',
							'MW',
							'MX',
							'MY',
							'MZ',
							'NA',
							'NC',
							'NE',
							'NF',
							'NG',
							'NI',
							'NL',
							'NO',
							'NP',
							'NR',
							'NU',
							'NZ',
							'OM',
							'PA',
							'PE',
							'PF',
							'PG',
							'PH',
							'PK',
							'PL',
							'PM',
							'PN',
							'PR',
							'PS',
							'PT',
							'PW',
							'PY',
							'QA',
							'RE',
							'RO',
							'RS',
							'RU',
							'RW',
							'SA',
							'SB',
							'SC',
							'SD',
							'SE',
							'SG',
							'SH',
							'SI',
							'SJ',
							'SK',
							'SL',
							'SM',
							'SN',
							'SO',
							'SR',
							'SS',
							'ST',
							'SV',
							'SX',
							'SY',
							'SZ',
							'TC',
							'TD',
							'TF',
							'TG',
							'TH',
							'TJ',
							'TK',
							'TL',
							'TM',
							'TN',
							'TO',
							'TR',
							'TT',
							'TV',
							'TW',
							'TZ',
							'UA',
							'UG',
							'UM',
							'US',
							'UY',
							'UZ',
							'VA',
							'VC',
							'VE',
							'VG',
							'VI',
							'VN',
							'VU',
							'WF',
							'WS',
							'XK',
							'YE',
							'YT',
							'ZA',
							'ZM',
							'ZW',
						],
					},
				},
				unknownCountry: {
					type: 'string',
					enum: ['keep', 'exclude'],
					description:
						"With `countries`: `keep` (the default) keeps posts whose country isn't known, marked `countryMatch: unknown`; `exclude` leaves them out, which leaves out every post from a platform that gives no country.",
				},
			},
			required: ['query'],
		},
		output: {
			type: 'object',
			properties: {
				valid: { type: 'boolean' },
				error: {
					type: 'object',
					nullable: true,
					properties: {
						reason: { type: 'string' },
						message: { type: 'string' },
						start: { type: 'integer' },
						end: { type: 'integer' },
					},
				},
				normalizedQuery: {
					type: 'string',
					nullable: true,
					description:
						"The query in Social Fetch's syntax, with every operator explicit. It always parses back to the same query.",
				},
				explanation: { type: 'string', nullable: true },
				detected: {
					type: 'object',
					nullable: true,
					description:
						'With `syntax: auto`, the syntax the query was read in and why; null otherwise. Send that syntax to search with it.',
					properties: {
						syntax: {
							type: 'string',
							enum: [
								'native',
								'x',
								'onclusive',
								'talkwalker',
								'brandwatch',
								'meltwater',
							],
							description:
								"Syntax the query is written in: `native` (Social Fetch's Boolean language), or another tool's to import: `x` (X search), `onclusive`, `talkwalker`, `brandwatch` (also Cision Social Listening) or `meltwater`.",
						},
						marks: {
							type: 'array',
							description:
								'What gave the syntax away, as written in the query, such as `NEAR/2f`; empty when nothing did.',
							items: { type: 'string' },
						},
					},
				},
				import: {
					type: 'object',
					nullable: true,
					description:
						'How an imported query carried over; null for native queries.',
					properties: {
						syntax: {
							type: 'string',
							enum: ['x', 'onclusive', 'talkwalker', 'brandwatch', 'meltwater'],
							description:
								"Another tool's syntax: `x` (X search), `onclusive`, `talkwalker`, `brandwatch` (also Cision Social Listening) or `meltwater`.",
						},
						fidelity: {
							type: 'string',
							enum: ['exact', 'approximate', 'partial'],
						},
						clauses: {
							type: 'array',
							items: {
								type: 'object',
								description:
									"One clause of an imported query that didn't carry over word for word.",
								properties: {
									start: { type: 'integer' },
									end: { type: 'integer' },
									text: { type: 'string' },
									status: {
										type: 'string',
										enum: [
											'exact',
											'equivalent',
											'approximated',
											'unsupported',
										],
									},
									note: { type: 'string' },
									translatedTo: { type: 'string' },
								},
							},
						},
						since: { type: 'string', nullable: true },
						until: {
							type: 'string',
							nullable: true,
							description:
								"Where the imported query's dates end (X's until:), as an ISO time. A date alone covers its whole day: until:2026-12-01 is 2026-12-01T23:59:59.999Z.",
						},
					},
				},
				platforms: { type: 'array', items: { $ref: 'query.Platform' } },
				estimatedCredits: {
					type: 'integer',
					description:
						'At most what a search with these settings would charge: never more than `maxCredits`, publisher links (`linkCredits`) included.',
				},
				linkCredits: {
					type: 'integer',
					description:
						'Of `estimatedCredits`, what publisher links for Google News articles could take from what the searches leave of `maxCredits`, never on top of it: a credit per 10 articles kept, at most 10 a Google News page searched.',
				},
				warnings: { type: 'array', items: { type: 'string' } },
				breadth: {
					type: 'object',
					nullable: true,
					description:
						'How widely used the words the query searches are, from word frequencies: a free guide to how much it will find and how much of that will be about something else. Not a count of posts. Null when the query has nothing to search for;',
					properties: {
						level: {
							type: 'string',
							enum: ['narrow', 'medium', 'broad'],
							description:
								'`broad`: it searches an everyday word, so expect a lot of posts, many about other things; `medium`: a word in common use; `narrow`: none of its words is among the most used, which says little either way (a name, a phrase or an account…',
						},
						commonWords: {
							type: 'array',
							description:
								'The words and hashtags it searches that are in common use, most used first, at most three. Empty when none are.',
							items: { type: 'string' },
						},
					},
				},
			},
		},
	}),
};
export const queryDefinitions: Record<string, () => unknown> = {
	'query.Platform': () => ({
		type: 'object',
		properties: {
			platform: {
				type: 'string',
				enum: [
					'twitter',
					'reddit',
					'youtube',
					'tiktok',
					'linkedin',
					'threads',
					'instagram',
					'mastodon',
					'bluesky',
					'hackernews',
					'facebook',
					'google_news',
					'web',
					'dev_to',
					'substack',
					'stack_overflow',
					'lemmy',
					'spotify',
				],
			},
			coverage: {
				type: 'string',
				enum: ['full', 'partial', 'none'],
				description:
					"`full`: every part of the query can be searched; `partial`: some can't (see notes); `none`: nothing can.",
			},
			notes: { type: 'array', items: { type: 'string' } },
			searchTerms: { type: 'array', items: { type: 'string' } },
			estimatedCredits: {
				type: 'integer',
				description:
					'At most what this platform would charge: its share of `maxCredits`, or less when its searches need fewer. On `google_news`, `linkCredits` included.',
			},
			creditsPerPage: {
				type: 'integer',
				description:
					"Credits one page of this platform's search costs: 1 on most, 5 on `linkedin`. A platform's share of `maxCredits` is always whole pages. Absent on `facebook`, which is read a credit a call.",
			},
			creditsToInclude: {
				type: 'integer',
				description:
					'Present when `maxCredits` leaves this platform without a page though it has something to search: the smallest `maxCredits` that would search it, with these platforms sharing it.',
			},
			linkCredits: {
				type: 'integer',
				description:
					'On `google_news`: of `estimatedCredits`, what its publisher links could take from what the searches leave of `maxCredits`, never on top of it. Links cost a credit per 10 articles kept.',
			},
			custom: {
				type: 'boolean',
				description:
					'True when `searchTerms` are the searches chosen in `platformSearches`, not those planned from the query. Absent otherwise.',
			},
		},
	}),
	'query.ShouldMatch': () => ({
		type: 'object',
		properties: {
			outcome: {
				type: 'string',
				enum: ['match', 'no-match', 'unknown'],
				description:
					"Whether the query finds the post. `unknown`: it depends on something the text alone doesn't show, such as who wrote it.",
			},
			agrees: {
				type: 'boolean',
				description:
					'Whether the outcome is the one the post was given for. `unknown` never agrees.',
			},
			matchedTerms: { type: 'array', items: { type: 'string' } },
			unevaluableFields: { type: 'array', items: { type: 'string' } },
		},
	}),
};
