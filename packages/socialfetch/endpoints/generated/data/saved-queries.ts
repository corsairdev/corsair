// Generated from https://www.socialfetch.dev/openapi.json. Edit the generator, not this file.
// Built on first use, one entry at a time. `unknown`: TypeScript widens literals this
// large and then rejects them, so manifest.ts gives them their type and a test checks each.
export const savedQueriesOperations: Record<string, () => unknown> = {
	'savedQueries.addCompetitors': () => ({
		vendorId: 'saved_queries.competitors.create',
		method: 'POST',
		path: '/v1/saved-queries/{id}/competitors',
		fields: [
			['id', 'path', 'id'],
			['competitors', 'body', 'competitors'],
			['sentiment', 'body', 'sentiment'],
			['insights', 'body', 'insights'],
			['dryRun', 'body', 'dryRun'],
		],
		input: {
			type: 'object',
			properties: {
				id: {
					anyOf: [{ type: 'string', minLength: 1 }, { type: 'integer' }],
					description: "The saved query's id.",
				},
				competitors: {
					type: 'array',
					minItems: 1,
					maxItems: 9,
					items: {
						type: 'object',
						required: ['name'],
						additionalProperties: false,
						description: 'A competitor to track beside the brand.',
						properties: {
							name: {
								type: 'string',
								minLength: 1,
								maxLength: 80,
								description:
									"The competitor's name, such as `Notion`. It names the topic and its query finds it.",
							},
							terms: {
								type: 'array',
								maxItems: 10,
								description:
									'Up to 10 other words or phrases for it: spellings, product names, hashtags (`#notionapp`). Any of them finds a post.',
								items: { type: 'string', minLength: 1, maxLength: 80 },
							},
							handles: {
								type: 'array',
								maxItems: 5,
								description:
									'Up to 5 of its accounts, with or without the `@`: posts that mention them are found.',
								items: { type: 'string', minLength: 1, maxLength: 80 },
							},
							query: {
								type: 'string',
								minLength: 1,
								maxLength: 8192,
								description:
									"Its own query, in Social Fetch syntax, in place of the one built from its name, terms and handles. The brand's languages aren't added to it.",
							},
						},
					},
				},
				sentiment: {
					type: 'boolean',
					description:
						"Give the competitors' new posts a sentiment estimate, so share of voice can be split by it. Default true.",
				},
				insights: {
					type: 'object',
					nullable: true,
					required: ['about'],
					additionalProperties: false,
					description:
						"Insights for the competitors, as on a topic. Default null (off): it costs more and share of voice doesn't need it.",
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
				dryRun: {
					type: 'boolean',
					description:
						'Only say what would be made and what it could cost, without making anything. Default false.',
				},
			},
			required: ['competitors', 'id'],
		},
		output: {
			type: 'object',
			properties: {
				brandId: { type: 'string' },
				created: { type: 'boolean' },
				competitors: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							name: { type: 'string' },
							query: { type: 'string' },
							maxCreditsPerMonth: {
								type: 'integer',
								description:
									"The most its runs could charge in a month at the brand's schedule and caps, before sentiment and insights. Most months spend far less: each run reads only what's new.",
							},
							savedQuery: { $ref: 'savedQueries.SavedQuery', nullable: true },
						},
					},
				},
				maxCreditsPerMonth: { type: 'integer' },
			},
		},
	}),
	'savedQueries.addMatchNote': () => ({
		vendorId: 'saved_queries.matches.notes.create',
		method: 'POST',
		path: '/v1/saved-queries/{id}/matches/notes',
		fields: [
			['id', 'path', 'id'],
			['mentionKey', 'body', 'mentionKey'],
			['body', 'body', 'body'],
		],
		input: {
			type: 'object',
			properties: {
				id: {
					anyOf: [{ type: 'string', minLength: 1 }, { type: 'integer' }],
					description: "The saved query's id.",
				},
				mentionKey: {
					type: 'string',
					minLength: 1,
					maxLength: 500,
					description: "A match's `mention.key`, such as `twitter:1863…`.",
				},
				body: {
					type: 'string',
					minLength: 1,
					maxLength: 1000,
					description:
						'The note, plain text up to 1,000 characters. A match has at most 100.',
				},
			},
			required: ['body', 'id', 'mentionKey'],
		},
		output: {
			type: 'object',
			properties: { note: { $ref: 'savedQueries.Note' } },
		},
	}),
	'savedQueries.compareStats': () => ({
		vendorId: 'saved_queries.stats.compare',
		method: 'GET',
		path: '/v1/saved-queries/stats/compare',
		fields: [
			['ids', 'query', 'ids', 'repeat'],
			['days', 'query', 'days'],
			['hours', 'query', 'hours'],
			['now', 'query', 'now'],
		],
		input: {
			type: 'object',
			properties: {
				ids: {
					anyOf: [
						{
							type: 'array',
							minItems: 2,
							maxItems: 10,
							items: {
								anyOf: [{ type: 'string', minLength: 1 }, { type: 'integer' }],
							},
						},
						{ type: 'string', minLength: 1 },
					],
					description:
						'2 to 10 saved query ids of this workspace, comma-separated (`sq_a,sq_b`) or repeated. A repeated id counts once.',
				},
				days: {
					type: 'integer',
					minimum: 1,
					maximum: 90,
					description:
						'UTC days to count, today (the day of `now`) included, from 1 to 90. Default 30.',
				},
				hours: {
					type: 'integer',
					minimum: 1,
					maximum: 24,
					description:
						'Count the last `hours` whole UTC hours instead of days, from 1 to 24, the hour of `now` included: `hours=24` is the last 24 hours. Sent, it replaces `days`, and `hourly` lists each hour.',
				},
				now: {
					type: 'string',
					description:
						"The window's last day is this time's UTC day, ISO 8601. Default: now. Send the same value to read the same window again.",
				},
			},
			required: ['ids'],
		},
		output: {
			type: 'object',
			properties: {
				window: {
					type: 'object',
					properties: {
						days: { type: 'integer' },
						from: { type: 'string' },
						to: {
							type: 'string',
							description:
								'The midnight after the last day, UTC, ISO 8601 (not included).',
						},
						hours: {
							type: 'integer',
							nullable: true,
							description:
								"Whole UTC hours in the window when it's counted in hours (`hours` was sent), else null. `days` is then the UTC days it touches.",
						},
					},
				},
				previous: {
					type: 'object',
					description:
						'The window just before this one, as long as this one has run so far (to now), to say what changed like for like.',
					properties: {
						from: { type: 'string' },
						to: { type: 'string' },
						posts: { type: 'integer' },
					},
				},
				posts: {
					type: 'integer',
					description:
						"All the compared queries' posts in the window: the sum of theirs, so a post two queries matched counts twice.",
				},
				queries: {
					type: 'array',
					description:
						'Each query, in the order the ids were sent. Everything here counts the same posts: those posted in the window.',
					items: {
						type: 'object',
						properties: {
							savedQueryId: { type: 'string' },
							name: { type: 'string' },
							posts: {
								type: 'integer',
								description:
									"Its posts in the window, by when they were posted. Posts the platform gave no time for aren't counted.",
							},
							stories: {
								type: 'integer',
								description:
									'Of those, the stories: a post and its reposts and near-copies (`duplicateOf`) count once.',
							},
							share: {
								type: 'number',
								description:
									"This query's posts over all the compared queries' posts, from 0 to 1; 0 when none has any. While any has posts, the shares add up to 1, to within rounding.",
							},
							settings: {
								type: 'object',
								description:
									"Its switches as they are now. A post found while one was off has none of it, so a zero with the switch off isn't a count.",
								properties: {
									sentiment: { type: 'boolean' },
									insights: { type: 'boolean' },
								},
							},
							sentiment: {
								$ref: 'savedQueries.Sentiment',
								description:
									"Its posts by sentiment: a person's, where one was set, else the estimate. They add up to `posts`.",
							},
							insights: {
								type: 'object',
								properties: {
									judged: { type: 'integer' },
									unrelated: {
										type: 'integer',
										description:
											"Of those, posts not about the query (a person's relevance, where one was set, else the estimate). The rest are relevant; `posts` less `judged` weren't checked.",
									},
									needsReply: { type: 'integer' },
									risk: { type: 'integer' },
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
										posts: { type: 'integer' },
									},
								},
							},
							languages: {
								type: 'array',
								description:
									"Up to 5 languages its posts are in, most first; ties by code. Posts with no language aren't counted.",
								items: {
									type: 'object',
									properties: {
										language: { type: 'string' },
										posts: { type: 'integer' },
									},
								},
							},
							countries: {
								type: 'array',
								description:
									"Up to 8 countries its posts come from, most first; ties by code. Few posts can be placed (see `countries` on the saved query); posts with no country aren't counted.",
								items: {
									type: 'object',
									properties: {
										country: { type: 'string' },
										posts: { type: 'integer' },
									},
								},
							},
							previous: {
								type: 'object',
								properties: {
									posts: { type: 'integer' },
									sentiment: {
										$ref: 'savedQueries.Sentiment',
										description:
											"Its posts by sentiment: a person's, where one was set, else the estimate. They add up to `posts`.",
									},
								},
							},
						},
					},
				},
				daily: {
					type: 'array',
					description:
						"Every day in the window, oldest first, with zeros for a day without posts. Counted in hours, each day counts only the window's posts.",
					items: {
						type: 'object',
						properties: {
							day: { type: 'string' },
							posts: { type: 'integer' },
							queries: {
								type: 'array',
								items: { $ref: 'savedQueries.Querie' },
							},
						},
					},
				},
				hourly: {
					type: 'array',
					description:
						"Every hour in the window, oldest first, with zeros for an hour without posts, when it's counted in hours; else empty.",
					items: {
						type: 'object',
						properties: {
							hour: {
								type: 'string',
								description:
									"The hour's start, UTC, ISO 8601 (`2026-11-07T08:00:00.000Z`).",
							},
							posts: { type: 'integer' },
							queries: {
								type: 'array',
								items: { $ref: 'savedQueries.Querie' },
							},
						},
					},
				},
			},
		},
	}),
	'savedQueries.create': () => ({
		vendorId: 'saved_queries.create',
		method: 'POST',
		path: '/v1/saved-queries',
		fields: [
			['name', 'body', 'name'],
			['query', 'body', 'query'],
			['syntax', 'body', 'syntax'],
			['platforms', 'body', 'platforms'],
			['maxCreditsPerRun', 'body', 'maxCreditsPerRun'],
			['cadenceMinutes', 'body', 'cadenceMinutes'],
			['monthlyCreditCap', 'body', 'monthlyCreditCap'],
			['webhookEndpointId', 'body', 'webhookEndpointId'],
			['alertThreshold', 'body', 'alertThreshold'],
			['spikeSensitivity', 'body', 'spikeSensitivity'],
			['summaryLanguage', 'body', 'summaryLanguage'],
			['negativeSpikeAlert', 'body', 'negativeSpikeAlert'],
			['alertDailyCap', 'body', 'alertDailyCap'],
			['briefing', 'body', 'briefing'],
			['briefingTime', 'body', 'briefingTime'],
			['noise', 'body', 'noise'],
			['sentiment', 'body', 'sentiment'],
			['lookUpFollowers', 'body', 'lookUpFollowers'],
			['insights', 'body', 'insights'],
			['spokenVideos', 'body', 'spokenVideos'],
			['pageCheckPages', 'body', 'pageCheckPages'],
			['brief', 'body', 'brief'],
			['platformSearches', 'body', 'platformSearches'],
			['countries', 'body', 'countries'],
			['unknownCountry', 'body', 'unknownCountry'],
			['excludeAuthors', 'body', 'excludeAuthors'],
			['lookBack', 'body', 'lookBack'],
			['runNow', 'body', 'runNow'],
		],
		input: {
			type: 'object',
			properties: {
				name: {
					type: 'string',
					minLength: 1,
					maxLength: 120,
					description:
						'A name for the query, shown in the dashboard and in alerts.',
				},
				query: {
					type: 'string',
					minLength: 1,
					maxLength: 8192,
					description:
						'The Boolean query. Check it for free first with `query.validate`.',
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
					maxItems: 18,
					description:
						'Platforms to search. Empty means the eight social platforms a search covers when it names none (`twitter`, `reddit`, `youtube`, `tiktok`, `linkedin`, `instagram`, `threads`, `hackernews`); news, web, forums, podcasts and Facebook are searched only when named.',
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
				maxCreditsPerRun: {
					type: 'integer',
					minimum: 1,
					maximum: 10000,
					description:
						"The most one run may charge, held while it runs as with `query.search`; what isn't used is given back.",
				},
				cadenceMinutes: {
					type: 'integer',
					minimum: 15,
					maximum: 10080,
					description:
						'Minutes between scheduled runs, from 15 to 10080 (a week).',
				},
				monthlyCreditCap: {
					type: 'integer',
					nullable: true,
					minimum: 1,
					description:
						"The most all its runs may charge in a calendar month (UTC). Null for no cap beyond each run's.",
				},
				webhookEndpointId: {
					anyOf: [
						{ type: 'string', nullable: true, minLength: 1 },
						{ type: 'integer' },
					],
					description:
						'A webhook endpoint of this workspace to send new matches to (event `saved_query.matches`), spikes (event `saved_query.spike`: far more posts in 24 hours than its usual day), volume alerts (event `saved_query.threshold`), briefings (event `saved_query.briefing`) and the alerts of its views saved in the app (event `saved_query.view`).',
				},
				alertThreshold: {
					type: 'object',
					nullable: true,
					required: ['posts', 'window'],
					additionalProperties: false,
					description:
						"A volume alert: when a run brings the posts it found in the trailing `window` to at least `posts`, it sends the `saved_query.threshold` webhook event, at most once a window. The first run of a query or of a new wording doesn't alert (it finds the backlog). Null for none.",
					properties: {
						posts: {
							type: 'integer',
							minimum: 1,
							maximum: 1000000,
							description:
								'Alert when it has found at least this many posts in the window.',
						},
						window: {
							type: 'string',
							enum: ['hour', 'day'],
							description:
								'The trailing hour or day the posts are counted over, by when they were found. The query must run at least that often: an `hour` window needs `cadenceMinutes` of 60 or less, a `day` window 1440 or less.',
						},
					},
				},
				spikeSensitivity: {
					type: 'string',
					enum: ['low', 'normal', 'high'],
					description:
						'How readily the spike alert fires, and which days its chart marks. `normal` (the default): at least 20 posts in 24 hours, 3 standard deviations above the usual day and twice it. `low`: at least 40 posts, 4 standard deviations and 3 times the usual day. `high`: at least 10 posts, 2 standard deviations and 1.5 times the usual day. The usual day is the mean of the 14 full UTC days before.',
				},
				summaryLanguage: {
					type: 'string',
					enum: [
						'en',
						'es',
						'fr',
						'de',
						'it',
						'pt',
						'nl',
						'sv',
						'da',
						'no',
						'fi',
						'pl',
						'cs',
						'ro',
						'hu',
						'el',
						'tr',
						'ru',
						'uk',
						'ar',
						'he',
						'hi',
						'id',
						'th',
						'vi',
						'ja',
						'ko',
						'zh',
					],
					description:
						"The language its summary's written text is in, as an ISO 639-1 code such as `en`, `es` or `tr`: the stories and causes AI writes for its daily or weekly summary. In the Listening app, posts in other languages can be shown in it too. Numbers and post text are left as they are. Default `en`.",
				},
				negativeSpikeAlert: {
					type: 'boolean',
					description:
						'Alert when negative posts jump: in 24 hours, at least 10 posts with negative sentiment, and a negative share at least 20 points above the share over the 14 full UTC days before (which must hold at least 20 posts with a sentiment). Sent as the `saved_query.spike` event with `kind` `negative`, at most once a day. Needs `sentiment` on. Default false.',
				},
				alertDailyCap: {
					type: 'integer',
					minimum: 1,
					maximum: 20,
					description:
						'The most alert notifications (spike, negative-sentiment spike and volume alerts together) it sends a UTC day, to its webhook and by email. An alert past it is still recorded on the saved query but not sent, and the next one sent says how many were held back (`heldBack`). Default 3.',
				},
				briefing: {
					type: 'string',
					nullable: true,
					enum: ['daily', 'weekly', null],
					description:
						"A briefing on what it found: `daily` covers the day before (UTC) and comes at 08:00 UTC; `weekly` covers Monday to Sunday and comes on Monday at 08:00 UTC. It counts the posts, the change on the period before, the stories, each platform's posts, the loudest voices and the 5 most engaged posts, is shown on the query in the Listening app, and is sent to its webhook endpoint as the `saved_query.briefing` event. Only for an active query that ran in the period without failing. Null for none, the default.",
				},
				briefingTime: {
					type: 'object',
					nullable: true,
					required: ['hour', 'timeZone'],
					additionalProperties: false,
					description:
						'When its briefing comes, and the time zone its days are in: a `daily` one covers the day before in that zone and comes at `hour`; a `weekly` one covers Monday to Sunday there and comes on Monday at `hour`. Null for 08:00 over UTC days, the default.',
					properties: {
						hour: {
							type: 'integer',
							minimum: 0,
							maximum: 23,
							description: 'The hour it comes, 0 to 23, in `timeZone`.',
						},
						timeZone: {
							type: 'string',
							minLength: 1,
							maxLength: 64,
							description:
								'An IANA time zone, such as `Europe/London` or `America/New_York`.',
						},
					},
				},
				noise: {
					type: 'array',
					maxItems: 5,
					description:
						"Kinds of post its runs leave out: `jobs` (job ads and job seekers' posts), `giveaways` (giveaway and contest entry posts), `crypto-spam` (crypto promotion and money scams), `spam` (spam and bots), `copies` (reposts and near-identical copies of a post the topic already has). Checked on each post after it's found, so a run costs the same. Empty, the default, leaves everything in.",
					items: {
						type: 'string',
						enum: ['jobs', 'giveaways', 'crypto-spam', 'spam', 'copies'],
						description:
							"`jobs`: job ads and job seekers' posts; `giveaways`: giveaway and contest entry posts; `crypto-spam`: crypto promotion and money scams; `spam`: spam and bots (follow-for-follow, sellers' DMs, escort and backlink ads, link spam, hashtag stuffing, and an unverified account posting the same text 3 or more times in the search); `copies`: reposts and near-identical copies of another post in the result, keeping each story's earliest post.",
					},
				},
				sentiment: {
					type: 'boolean',
					description:
						"Give each new match a sentiment estimate (positive, neutral or negative), for 1 credit per 10 matches given one, on top of each run's maxCreditsPerRun but within monthlyCreditCap when one is set. Only matches given one are charged. A match keeps its sentiment: it's never estimated or charged again. Default false.",
				},
				lookUpFollowers: {
					type: 'boolean',
					description:
						"Look up followers for top accounts: each run looks up the follower counts of up to 10 of its busiest accounts on YouTube, Threads and Bluesky, whose posts don't carry them, so reach counts them. 1 credit an account looked up, so at most 10 credits a run, on top of maxCreditsPerRun but within monthlyCreditCap when one is set. A count is reused for 7 days before the account is looked up again. Default false.",
				},
				insights: {
					type: 'object',
					nullable: true,
					required: ['about'],
					additionalProperties: false,
					description:
						"Judge each new match: is it about what the query is about, what is it (a complaint, question, praise, buying, promotion or news), does it need a reply, is it a risk, and up to 3 yes/no questions of your own. 1 credit per 10 matches given them, on top of each run's maxCreditsPerRun but within monthlyCreditCap when one is set. A match keeps its insights: it's never judged or charged again. Matches not about it are still kept and returned; filter with `relevance`. With insights, alerts and spikes count only matches that aren't `unrelated`. Not available for zero-retention workspaces.",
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
				spokenVideos: {
					type: 'integer',
					nullable: true,
					minimum: 1,
					maximum: 25,
					description:
						"Find spoken mentions: each run reads the transcripts of up to this many of the YouTube and TikTok videos it found (the most reach first, matched or not, 5 is a good start) and matches the query against what's said. A video it keeps gets the lines that say it (`spoken` on the match); a video only its speech matches is kept too, with `spoken.transcriptOnly`. Up to 5 credits a video, on top of each run's maxCreditsPerRun but within monthlyCreditCap when one is set. A video is read once: never again in later runs. Null or absent for off.",
				},
				pageCheckPages: {
					type: 'integer',
					nullable: true,
					minimum: 1,
					maximum: 30,
					description:
						"Read the web pages it finds: each run reads up to this many (new pages first, by search rank; 10 is a good start) and confirms the query is in each page's main text. A page gets the lines that say it, its own dates and, for a list, where the brand is in it (`page` on the match); a page that doesn't say it is marked `not_found` and left out of web counts. 1 credit a page, 1 more for one that links to a site the query names; a page that can't be read is free. On top of each run's maxCreditsPerRun but within monthlyCreditCap when one is set.",
				},
				brief: {
					type: 'string',
					nullable: true,
					minLength: 10,
					maxLength: 500,
					description:
						'What a relevant match is, in your own words (up to 500 characters), such as "People asking which project management tool to use for a small team. Not job ads or template sellers." Each run\'s new matches are judged against it by AI: relevant or not, with a short reason (`judgement` on each match). Free: a run judges up to 10 new matches for every credit it charges, and keeps any beyond that unjudged. Matches judged not relevant are still kept and returned; filter with `judgement`. A match keeps its judgement when the brief changes. Null or absent for none.',
				},
				platformSearches: {
					type: 'object',
					nullable: true,
					additionalProperties: false,
					description:
						'Searches each run makes on a platform instead of those planned from the query, by platform (`platformSearches` on `query.search`). Null for none: every platform searched as planned.',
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
						"Countries its runs keep posts from, as two-letter ISO 3166-1 codes such as `GB` (`countries` on `query.search`). Few posts can be placed: X's by the author's profile location, TikTok's by the video's region, Instagram's by a tagged place; other platforms give no country. With one country, YouTube and TikTok are searched for it. Empty, the default: anywhere.",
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
						"With `countries`: `keep`, the default, keeps posts whose country isn't known; `exclude` leaves them out, and with them every post from a platform that gives no country.",
				},
				excludeAuthors: {
					type: 'array',
					maxItems: 200,
					description:
						'Accounts whose posts its runs leave out, such as your own, put on its exclude list as `author` entries (`savedQueries.listExclusions`, where you change them later): `@handle` on every platform, or `platform:handle` on one, such as `x:socialfetch`.',
					items: {
						type: 'string',
						minLength: 1,
						maxLength: 200,
						pattern: '^(?:[A-Za-z]+\\s*:\\s*)?@*[^\\s:/]+$',
					},
				},
				lookBack: {
					type: 'object',
					nullable: true,
					required: ['days'],
					additionalProperties: false,
					description:
						"Load past posts on its first run: 7 or 30 days back, with that run's own credit cap. Null or absent: the first run takes the newest posts each platform has.",
					properties: {
						days: {
							description:
								'How many days back to search: 7 or 30. Each platform reaches back as far as its search allows (X, Threads, Bluesky, Google News and Stack Overflow from the date; Reddit, YouTube, TikTok, LinkedIn, Instagram, Hacker News and web for the past week or month; Substack and Spotify by relevance only), within its pages and `maxCredits`.',
							anyOf: [
								{ type: 'number', enum: [7] },
								{ type: 'number', enum: [30] },
							],
						},
						maxCredits: {
							type: 'integer',
							minimum: 1,
							maximum: 1000,
							description:
								"The most the run that loads it may charge, in place of `maxCreditsPerRun` when it's more, and never past what's left of `monthlyCreditCap`. Held while it runs; what isn't used is given back. Default 200, at most 1000.",
						},
					},
				},
				runNow: {
					type: 'boolean',
					description:
						'Run it once straight away rather than at its first scheduled time. Default true.',
				},
			},
			required: ['cadenceMinutes', 'maxCreditsPerRun', 'name', 'query'],
		},
		output: {
			type: 'object',
			properties: {
				id: { type: 'string' },
				name: { type: 'string' },
				query: { type: 'string' },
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
				normalizedQuery: { type: 'string' },
				versionId: { type: 'string' },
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
				maxCreditsPerRun: { type: 'integer' },
				cadenceMinutes: { type: 'integer' },
				monthlyCreditCap: { type: 'integer', nullable: true },
				spentThisMonth: { type: 'integer' },
				status: {
					type: 'string',
					enum: ['active', 'paused', 'capped', 'broken'],
					description:
						"`active` runs on its schedule; `paused` doesn't; `capped` has spent its monthly credit cap and runs again next month, or when the cap is raised; `broken` stopped after its runs kept failing (see `statusReason`).",
				},
				statusReason: { type: 'string', nullable: true },
				nextRunAt: { type: 'string', nullable: true },
				lastRunAt: { type: 'string', nullable: true },
				webhookEndpointId: { type: 'string', nullable: true },
				alertThreshold: {
					type: 'object',
					nullable: true,
					additionalProperties: false,
					description:
						'A volume alert: when a run brings the posts it found in the trailing `window` to at least `posts`, it sends the `saved_query.threshold` webhook event, at most once a window.',
					properties: {
						posts: {
							type: 'integer',
							description:
								'Alert when it has found at least this many posts in the window.',
						},
						window: {
							type: 'string',
							enum: ['hour', 'day'],
							description:
								'The trailing hour or day the posts are counted over, by when they were found. The query must run at least that often: an `hour` window needs `cadenceMinutes` of 60 or less, a `day` window 1440 or less.',
						},
					},
				},
				spikeSensitivity: {
					type: 'string',
					enum: ['low', 'normal', 'high'],
					description:
						'How readily the spike alert fires, and which days its chart marks. `normal` (the default): at least 20 posts in 24 hours, 3 standard deviations above the usual day and twice it.',
				},
				summaryLanguage: {
					type: 'string',
					enum: [
						'en',
						'es',
						'fr',
						'de',
						'it',
						'pt',
						'nl',
						'sv',
						'da',
						'no',
						'fi',
						'pl',
						'cs',
						'ro',
						'hu',
						'el',
						'tr',
						'ru',
						'uk',
						'ar',
						'he',
						'hi',
						'id',
						'th',
						'vi',
						'ja',
						'ko',
						'zh',
					],
					description:
						"The language its summary's written text is in, as an ISO 639-1 code such as `en`, `es` or `tr`: the stories and causes AI writes for its daily or weekly summary. In the Listening app, posts in other languages can be shown in it too.",
				},
				negativeSpikeAlert: {
					type: 'boolean',
					description:
						'Alert when negative posts jump: in 24 hours, at least 10 posts with negative sentiment, and a negative share at least 20 points above the share over the 14 full UTC days before (which must hold at least 20 posts with a sentiment).',
				},
				alertDailyCap: {
					type: 'integer',
					description:
						'The most alert notifications (spike, negative-sentiment spike and volume alerts together) it sends a UTC day, to its webhook and by email.',
				},
				briefing: {
					type: 'string',
					nullable: true,
					enum: ['daily', 'weekly', null],
					description:
						'A briefing on what it found: `daily` covers the day before (UTC) and comes at 08:00 UTC; `weekly` covers Monday to Sunday and comes on Monday at 08:00 UTC.',
				},
				briefingTime: {
					type: 'object',
					nullable: true,
					additionalProperties: false,
					description:
						'When its briefing comes, and the time zone its days are in: a `daily` one covers the day before in that zone and comes at `hour`; a `weekly` one covers Monday to Sunday there and comes on Monday at `hour`.',
					properties: {
						hour: { type: 'integer' },
						timeZone: {
							type: 'string',
							description:
								'An IANA time zone, such as `Europe/London` or `America/New_York`.',
						},
					},
				},
				noise: {
					type: 'array',
					description:
						"Kinds of post its runs leave out: `jobs` (job ads and job seekers' posts), `giveaways` (giveaway and contest entry posts), `crypto-spam` (crypto promotion and money scams), `spam` (spam and bots), `copies` (reposts and near-identical…",
					items: {
						type: 'string',
						enum: ['jobs', 'giveaways', 'crypto-spam', 'spam', 'copies'],
						description:
							"`jobs`: job ads and job seekers' posts; `giveaways`: giveaway and contest entry posts; `crypto-spam`: crypto promotion and money scams;",
					},
				},
				sentiment: {
					type: 'boolean',
					description:
						"Give each new match a sentiment estimate (positive, neutral or negative), for 1 credit per 10 matches given one, on top of each run's maxCreditsPerRun but within monthlyCreditCap when one is set. Only matches given one are charged.",
				},
				lookUpFollowers: {
					type: 'boolean',
					description:
						"Look up followers for top accounts: each run looks up the follower counts of up to 10 of its busiest accounts on YouTube, Threads and Bluesky, whose posts don't carry them, so reach counts them.",
				},
				insights: {
					type: 'object',
					nullable: true,
					additionalProperties: false,
					description:
						'Judge each new match: is it about what the query is about, what is it (a complaint, question, praise, buying, promotion or news), does it need a reply, is it a risk, and up to 3 yes/no questions of your own.',
					properties: {
						about: {
							type: 'string',
							description:
								'What the topic is about, in a few words: the name and what it is, so posts using the word another way can be told apart. For example "Notion, the note-taking app" or "Jaguar, the car brand".',
						},
						questions: {
							type: 'array',
							description:
								'Up to 3 yes/no questions of your own, asked of every post, such as "Does the post mention sizing or fit?". Each post\'s answers come back in `insights.answers`, in this order.',
							items: { type: 'string' },
						},
					},
				},
				spokenVideos: {
					type: 'integer',
					nullable: true,
					description:
						"Find spoken mentions: each run reads the transcripts of up to this many of the YouTube and TikTok videos it found (the most reach first, matched or not, 5 is a good start) and matches the query against what's said.",
				},
				pageCheckPages: {
					type: 'integer',
					nullable: true,
					description:
						"Read the web pages it finds: each run reads up to this many (new pages first, by search rank; 10 is a good start) and confirms the query is in each page's main text.",
				},
				brief: {
					type: 'string',
					nullable: true,
					description:
						'What a relevant match is, in your own words (up to 500 characters), such as "People asking which project management tool to use for a small team.',
				},
				platformSearches: {
					type: 'object',
					nullable: true,
					additionalProperties: false,
					description:
						'Searches each run makes on a platform instead of those planned from the query, by platform (`platformSearches` on `query.search`). Null for none: every platform searched as planned.',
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
				countries: {
					type: 'array',
					description:
						"Countries its runs keep posts from, as two-letter ISO 3166-1 codes such as `GB` (`countries` on `query.search`). Few posts can be placed: X's by the author's profile location, TikTok's by the video's region, Instagram's by a tagged place;",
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
						"With `countries`: `keep`, the default, keeps posts whose country isn't known; `exclude` leaves them out, and with them every post from a platform that gives no country.",
				},
				ownAccounts: {
					type: 'array',
					description:
						'The brand\'s own accounts ("This is us"), as `platform:handle` with the platform as posts name it (`twitter:exampleco`, `youtube:exampleco`; `x:` and `bsky:` are read as `twitter:` and `bluesky:`), at most 50.',
					items: { type: 'string' },
				},
				ownSites: {
					type: 'array',
					description:
						"The brand's own websites, beyond those the query names, as domains (`example.com`, `blog.example.com`), at most 50. A site covers its subdomains. The app counts their pages as the brand's own, not as reviews or mentions.",
					items: { type: 'string' },
				},
				lookBack: {
					type: 'object',
					nullable: true,
					description:
						'Past posts asked for and not loaded yet: the next run searches this far back. Null when none is waiting (`savedQueries.getLookBack` says how far the last one reached).',
					properties: {
						days: { type: 'integer' },
						maxCredits: { type: 'integer' },
						requestedAt: { type: 'string' },
					},
				},
				matchCount: { type: 'integer' },
				exclusionCount: {
					type: 'integer',
					description:
						'Entries on its exclude list (`savedQueries.listExclusions`).',
				},
				competitorOf: {
					type: 'string',
					nullable: true,
					description:
						"The saved query it's a competitor of (its brand), or null. A brand's competitors are those with its id here (`savedQueries.addCompetitors`).",
				},
				creditsWait: {
					type: 'object',
					nullable: true,
					description:
						"Set while it's waiting for credits: its runs are skipped because the balance can't cover `maxCreditsPerRun`. It isn't marked `broken` for this, and it restarts by itself once the balance covers a run;",
					properties: {
						since: {
							type: 'string',
							description:
								"When its runs started being refused because the balance couldn't cover one, ISO 8601.",
						},
						lastRanAt: {
							type: 'string',
							nullable: true,
							description:
								'When its last run that searched finished, ISO 8601; null if none has.',
						},
					},
				},
				createdAt: { type: 'string' },
				updatedAt: { type: 'string' },
			},
		},
	}),
	'savedQueries.delete': () => ({
		vendorId: 'saved_queries.delete',
		method: 'DELETE',
		path: '/v1/saved-queries/{id}',
		fields: [
			['id', 'path', 'id'],
			['competitors', 'query', 'competitors'],
		],
		input: {
			type: 'object',
			properties: {
				id: {
					anyOf: [{ type: 'string', minLength: 1 }, { type: 'integer' }],
					description: "The saved query's id.",
				},
				competitors: {
					type: 'string',
					enum: ['keep', 'delete'],
					description:
						'For a brand with competitors: `keep` (the default) keeps them as saved queries of their own; `delete` deletes them too, with their matches.',
				},
			},
			required: ['id'],
		},
		output: {
			type: 'object',
			properties: {
				deleted: { type: 'boolean', enum: [true] },
				id: { type: 'string' },
				deletedCompetitors: {
					type: 'array',
					description:
						'Ids of its competitors deleted with it, with `competitors=delete`.',
					items: { type: 'string' },
				},
			},
		},
	}),
	'savedQueries.get': () => ({
		vendorId: 'saved_queries.get',
		method: 'GET',
		path: '/v1/saved-queries/{id}',
		fields: [['id', 'path', 'id']],
		input: {
			type: 'object',
			properties: {
				id: {
					anyOf: [{ type: 'string', minLength: 1 }, { type: 'integer' }],
					description: "The saved query's id.",
				},
			},
			required: ['id'],
		},
		output: {
			type: 'object',
			properties: {
				id: { type: 'string' },
				name: { type: 'string' },
				query: { type: 'string' },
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
				normalizedQuery: { type: 'string' },
				versionId: { type: 'string' },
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
				maxCreditsPerRun: { type: 'integer' },
				cadenceMinutes: { type: 'integer' },
				monthlyCreditCap: { type: 'integer', nullable: true },
				spentThisMonth: { type: 'integer' },
				status: {
					type: 'string',
					enum: ['active', 'paused', 'capped', 'broken'],
					description:
						"`active` runs on its schedule; `paused` doesn't; `capped` has spent its monthly credit cap and runs again next month, or when the cap is raised; `broken` stopped after its runs kept failing (see `statusReason`).",
				},
				statusReason: { type: 'string', nullable: true },
				nextRunAt: { type: 'string', nullable: true },
				lastRunAt: { type: 'string', nullable: true },
				webhookEndpointId: { type: 'string', nullable: true },
				alertThreshold: {
					type: 'object',
					nullable: true,
					additionalProperties: false,
					description:
						'A volume alert: when a run brings the posts it found in the trailing `window` to at least `posts`, it sends the `saved_query.threshold` webhook event, at most once a window.',
					properties: {
						posts: {
							type: 'integer',
							description:
								'Alert when it has found at least this many posts in the window.',
						},
						window: {
							type: 'string',
							enum: ['hour', 'day'],
							description:
								'The trailing hour or day the posts are counted over, by when they were found. The query must run at least that often: an `hour` window needs `cadenceMinutes` of 60 or less, a `day` window 1440 or less.',
						},
					},
				},
				spikeSensitivity: {
					type: 'string',
					enum: ['low', 'normal', 'high'],
					description:
						'How readily the spike alert fires, and which days its chart marks. `normal` (the default): at least 20 posts in 24 hours, 3 standard deviations above the usual day and twice it.',
				},
				summaryLanguage: {
					type: 'string',
					enum: [
						'en',
						'es',
						'fr',
						'de',
						'it',
						'pt',
						'nl',
						'sv',
						'da',
						'no',
						'fi',
						'pl',
						'cs',
						'ro',
						'hu',
						'el',
						'tr',
						'ru',
						'uk',
						'ar',
						'he',
						'hi',
						'id',
						'th',
						'vi',
						'ja',
						'ko',
						'zh',
					],
					description:
						"The language its summary's written text is in, as an ISO 639-1 code such as `en`, `es` or `tr`: the stories and causes AI writes for its daily or weekly summary. In the Listening app, posts in other languages can be shown in it too.",
				},
				negativeSpikeAlert: {
					type: 'boolean',
					description:
						'Alert when negative posts jump: in 24 hours, at least 10 posts with negative sentiment, and a negative share at least 20 points above the share over the 14 full UTC days before (which must hold at least 20 posts with a sentiment).',
				},
				alertDailyCap: {
					type: 'integer',
					description:
						'The most alert notifications (spike, negative-sentiment spike and volume alerts together) it sends a UTC day, to its webhook and by email.',
				},
				briefing: {
					type: 'string',
					nullable: true,
					enum: ['daily', 'weekly', null],
					description:
						'A briefing on what it found: `daily` covers the day before (UTC) and comes at 08:00 UTC; `weekly` covers Monday to Sunday and comes on Monday at 08:00 UTC.',
				},
				briefingTime: {
					type: 'object',
					nullable: true,
					additionalProperties: false,
					description:
						'When its briefing comes, and the time zone its days are in: a `daily` one covers the day before in that zone and comes at `hour`; a `weekly` one covers Monday to Sunday there and comes on Monday at `hour`.',
					properties: {
						hour: { type: 'integer' },
						timeZone: {
							type: 'string',
							description:
								'An IANA time zone, such as `Europe/London` or `America/New_York`.',
						},
					},
				},
				noise: {
					type: 'array',
					description:
						"Kinds of post its runs leave out: `jobs` (job ads and job seekers' posts), `giveaways` (giveaway and contest entry posts), `crypto-spam` (crypto promotion and money scams), `spam` (spam and bots), `copies` (reposts and near-identical…",
					items: {
						type: 'string',
						enum: ['jobs', 'giveaways', 'crypto-spam', 'spam', 'copies'],
						description:
							"`jobs`: job ads and job seekers' posts; `giveaways`: giveaway and contest entry posts; `crypto-spam`: crypto promotion and money scams;",
					},
				},
				sentiment: {
					type: 'boolean',
					description:
						"Give each new match a sentiment estimate (positive, neutral or negative), for 1 credit per 10 matches given one, on top of each run's maxCreditsPerRun but within monthlyCreditCap when one is set. Only matches given one are charged.",
				},
				lookUpFollowers: {
					type: 'boolean',
					description:
						"Look up followers for top accounts: each run looks up the follower counts of up to 10 of its busiest accounts on YouTube, Threads and Bluesky, whose posts don't carry them, so reach counts them.",
				},
				insights: {
					type: 'object',
					nullable: true,
					additionalProperties: false,
					description:
						'Judge each new match: is it about what the query is about, what is it (a complaint, question, praise, buying, promotion or news), does it need a reply, is it a risk, and up to 3 yes/no questions of your own.',
					properties: {
						about: {
							type: 'string',
							description:
								'What the topic is about, in a few words: the name and what it is, so posts using the word another way can be told apart. For example "Notion, the note-taking app" or "Jaguar, the car brand".',
						},
						questions: {
							type: 'array',
							description:
								'Up to 3 yes/no questions of your own, asked of every post, such as "Does the post mention sizing or fit?". Each post\'s answers come back in `insights.answers`, in this order.',
							items: { type: 'string' },
						},
					},
				},
				spokenVideos: {
					type: 'integer',
					nullable: true,
					description:
						"Find spoken mentions: each run reads the transcripts of up to this many of the YouTube and TikTok videos it found (the most reach first, matched or not, 5 is a good start) and matches the query against what's said.",
				},
				pageCheckPages: {
					type: 'integer',
					nullable: true,
					description:
						"Read the web pages it finds: each run reads up to this many (new pages first, by search rank; 10 is a good start) and confirms the query is in each page's main text.",
				},
				brief: {
					type: 'string',
					nullable: true,
					description:
						'What a relevant match is, in your own words (up to 500 characters), such as "People asking which project management tool to use for a small team.',
				},
				platformSearches: {
					type: 'object',
					nullable: true,
					additionalProperties: false,
					description:
						'Searches each run makes on a platform instead of those planned from the query, by platform (`platformSearches` on `query.search`). Null for none: every platform searched as planned.',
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
				countries: {
					type: 'array',
					description:
						"Countries its runs keep posts from, as two-letter ISO 3166-1 codes such as `GB` (`countries` on `query.search`). Few posts can be placed: X's by the author's profile location, TikTok's by the video's region, Instagram's by a tagged place;",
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
						"With `countries`: `keep`, the default, keeps posts whose country isn't known; `exclude` leaves them out, and with them every post from a platform that gives no country.",
				},
				ownAccounts: {
					type: 'array',
					description:
						'The brand\'s own accounts ("This is us"), as `platform:handle` with the platform as posts name it (`twitter:exampleco`, `youtube:exampleco`; `x:` and `bsky:` are read as `twitter:` and `bluesky:`), at most 50.',
					items: { type: 'string' },
				},
				ownSites: {
					type: 'array',
					description:
						"The brand's own websites, beyond those the query names, as domains (`example.com`, `blog.example.com`), at most 50. A site covers its subdomains. The app counts their pages as the brand's own, not as reviews or mentions.",
					items: { type: 'string' },
				},
				lookBack: {
					type: 'object',
					nullable: true,
					description:
						'Past posts asked for and not loaded yet: the next run searches this far back. Null when none is waiting (`savedQueries.getLookBack` says how far the last one reached).',
					properties: {
						days: { type: 'integer' },
						maxCredits: { type: 'integer' },
						requestedAt: { type: 'string' },
					},
				},
				matchCount: { type: 'integer' },
				exclusionCount: {
					type: 'integer',
					description:
						'Entries on its exclude list (`savedQueries.listExclusions`).',
				},
				competitorOf: {
					type: 'string',
					nullable: true,
					description:
						"The saved query it's a competitor of (its brand), or null. A brand's competitors are those with its id here (`savedQueries.addCompetitors`).",
				},
				creditsWait: {
					type: 'object',
					nullable: true,
					description:
						"Set while it's waiting for credits: its runs are skipped because the balance can't cover `maxCreditsPerRun`. It isn't marked `broken` for this, and it restarts by itself once the balance covers a run;",
					properties: {
						since: {
							type: 'string',
							description:
								"When its runs started being refused because the balance couldn't cover one, ISO 8601.",
						},
						lastRanAt: {
							type: 'string',
							nullable: true,
							description:
								'When its last run that searched finished, ISO 8601; null if none has.',
						},
					},
				},
				createdAt: { type: 'string' },
				updatedAt: { type: 'string' },
			},
		},
	}),
	'savedQueries.getCheck': () => ({
		vendorId: 'saved_queries.check.get',
		method: 'GET',
		path: '/v1/saved-queries/{id}/check',
		fields: [['id', 'path', 'id']],
		input: {
			type: 'object',
			properties: {
				id: {
					anyOf: [{ type: 'string', minLength: 1 }, { type: 'integer' }],
					description: "The saved query's id.",
				},
			},
			required: ['id'],
		},
		output: {
			type: 'object',
			properties: {
				estimate: {
					type: 'object',
					properties: {
						posts: {
							type: 'integer',
							description:
								"Kept posts a check would judge now, newest first: those without the query's sentiment or insights, with text, not on its exclude list, at most 2000.",
						},
						unchecked: {
							type: 'integer',
							description:
								"Every kept post with text that lacks one of them and isn't on the exclude list, whatever the cap: more than `posts` means another check is needed after this one.",
						},
						sentiment: {
							type: 'object',
							nullable: true,
							description:
								'Sentiment, at 1 credit per 10 posts given one; null when the query has sentiment off.',
							properties: {
								posts: { type: 'integer' },
								credits: { type: 'integer' },
							},
						},
						insights: {
							type: 'object',
							nullable: true,
							description:
								'Insights, at 1 credit per 10 posts given them; null when the query has insights off.',
							properties: {
								posts: { type: 'integer' },
								credits: { type: 'integer' },
							},
						},
						credits: {
							type: 'integer',
							description:
								"The most the check costs: both together, and never more than `capRoom`. Posts the model doesn't answer for aren't charged.",
						},
						capRoom: {
							type: 'integer',
							nullable: true,
							description:
								"Credits left under the query's monthly cap this month (null with no cap). A check stops there.",
						},
						paused: {
							type: 'boolean',
							description:
								"Whether the query is paused. A paused query's posts can't be checked: resume it first.",
						},
					},
				},
				check: { $ref: 'savedQueries.Check', nullable: true },
			},
		},
	}),
	'savedQueries.getLookBack': () => ({
		vendorId: 'saved_queries.look_back.get',
		method: 'GET',
		path: '/v1/saved-queries/{id}/look-back',
		fields: [['id', 'path', 'id']],
		input: {
			type: 'object',
			properties: {
				id: {
					anyOf: [{ type: 'string', minLength: 1 }, { type: 'integer' }],
					description: "The saved query's id.",
				},
			},
			required: ['id'],
		},
		output: {
			type: 'object',
			properties: {
				pending: {
					type: 'object',
					nullable: true,
					description:
						'Past posts asked for and not loaded yet: the next run searches this far back. Null when none is waiting (`savedQueries.getLookBack` says how far the last one reached).',
					properties: {
						days: { type: 'integer' },
						maxCredits: { type: 'integer' },
						requestedAt: { type: 'string' },
					},
				},
				last: {
					type: 'object',
					nullable: true,
					properties: {
						runId: { type: 'string' },
						days: { type: 'integer' },
						status: {
							type: 'string',
							enum: ['running', 'succeeded', 'partial', 'failed'],
						},
						startedAt: { type: 'string' },
						finishedAt: { type: 'string', nullable: true },
						creditsCharged: { type: 'integer' },
						posts: { type: 'integer' },
						olderPosts: {
							type: 'integer',
							description:
								'Posts it kept too that were posted before the days it read (a platform gave them with the rest), not counted in `posts`. Absent when there were none.',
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
									posts: { type: 'integer' },
									oldestPostedAt: {
										type: 'string',
										nullable: true,
										description:
											'The oldest of them, ISO 8601; null with none, or none with a time.',
									},
									reachedDays: {
										type: 'integer',
										nullable: true,
										description:
											'Days back it covered: the whole window when its search ran out of results, else as far as its oldest post. Null when it stopped before any dated post.',
									},
									full: { type: 'boolean' },
									note: {
										type: 'string',
										description:
											'One short line, such as "X reached 30 days" or "Reddit reached 12 of 30 days".',
									},
								},
							},
						},
					},
				},
				history: {
					$ref: 'savedQueries.History',
					nullable: true,
					description:
						'Its newest history import (90 days or 12 months, W76); null before any.',
				},
				historyOptions: {
					type: 'array',
					description:
						"What a history import would cost now, for each length not yet loaded; empty while one can't be asked for (`historyNote` says why).",
					items: {
						type: 'object',
						description:
							"A history import's estimate, from the first run's measured posts a day on each platform.",
						properties: {
							days: { type: 'integer' },
							creditsLow: { type: 'integer' },
							creditsHigh: { type: 'integer' },
							maxCredits: {
								type: 'integer',
								description:
									"The ceiling it would be asked with: the estimate's high end, at most 5000 and never past what's left of `monthlyCreditCap` after a usual run.",
							},
							fits: {
								type: 'boolean',
								description:
									"Whether the whole estimate fits under that ceiling; when it doesn't, it stops at the ceiling with the newest months read.",
							},
						},
					},
				},
				historyNote: {
					type: 'string',
					nullable: true,
					description:
						'Why a history import can\'t be asked for now, such as "Its first run is still reading."; null when it can.',
				},
			},
		},
	}),
	'savedQueries.getPdfReport': () => ({
		vendorId: 'saved_queries.pdf_report.get',
		method: 'GET',
		path: '/v1/saved-queries/{id}/pdf-report',
		fields: [['id', 'path', 'id']],
		input: {
			type: 'object',
			properties: {
				id: {
					anyOf: [{ type: 'string', minLength: 1 }, { type: 'integer' }],
					description: "The saved query's id.",
				},
			},
			required: ['id'],
		},
		output: {
			type: 'object',
			properties: {
				every: {
					type: 'string',
					nullable: true,
					enum: ['week', 'month', null],
					description:
						'`week`: Mondays, covering the last 7 days. `month`: the 1st, covering the last 30 days. Both at 08:00 UTC. Null: off.',
				},
				nextAt: { type: 'string', nullable: true },
				lastSentAt: { type: 'string', nullable: true },
				recipients: {
					type: 'integer',
					description:
						'Email recipients it goes to: confirmed, getting the summary, not bounced.',
				},
				channels: {
					type: 'integer',
					description:
						'Slack and Teams channels it goes to: on, getting the summary.',
				},
			},
		},
	}),
	'savedQueries.getStats': () => ({
		vendorId: 'saved_queries.stats.get',
		method: 'GET',
		path: '/v1/saved-queries/{id}/stats',
		fields: [
			['id', 'path', 'id'],
			['days', 'query', 'days'],
			['now', 'query', 'now'],
			['authorsBy', 'query', 'authorsBy'],
			['terms', 'query', 'terms'],
		],
		input: {
			type: 'object',
			properties: {
				id: {
					anyOf: [{ type: 'string', minLength: 1 }, { type: 'integer' }],
					description: "The saved query's id.",
				},
				days: {
					type: 'integer',
					minimum: 1,
					maximum: 90,
					description:
						'UTC days to count, today (the day of `now`) included, from 1 to 90. Default 30.',
				},
				now: {
					type: 'string',
					description:
						"The window's last day is this time's UTC day, ISO 8601. Default: now. Send the same value to read the same window again.",
				},
				authorsBy: {
					type: 'string',
					enum: ['posts', 'reach', 'engagement'],
					description:
						'How `topAuthors` is ranked: `posts` (default), the most posts; `reach`, the most followers (accounts without a follower count last); `engagement`, the most likes, comments and shares on their posts. Ties by posts, then handle.',
				},
				terms: {
					type: 'boolean',
					description:
						"`true` to add `terms`: the words and hashtags the window's relevant posts use most, and how many posts used each in the window before (N478). Off by default, as it reads the posts' text.",
				},
			},
			required: ['id'],
		},
		output: {
			type: 'object',
			properties: {
				savedQueryId: { type: 'string' },
				window: {
					type: 'object',
					properties: {
						days: { type: 'integer' },
						from: { type: 'string' },
						to: {
							type: 'string',
							description:
								'The midnight after the last day, UTC, ISO 8601 (not included).',
						},
					},
				},
				totals: {
					type: 'object',
					description:
						"Posts and stories first found in the window, on every platform, dated or not. `posts` is the sum of `platforms`' posts.",
					properties: {
						posts: { type: 'integer' },
						stories: {
							type: 'integer',
							description:
								"Stories: a post and its reposts and near-copies (`duplicateOf`) count once, even when the post they repeat isn't counted here (posted before the window, say). A story on several days or platforms counts once on each.",
						},
						spoken: {
							type: 'integer',
							description:
								'Of `posts`, the videos whose transcript says the query (spoken mentions, `spokenVideos`). 0 when none were read.',
						},
					},
				},
				daily: {
					type: 'array',
					description:
						'Every day in the window, oldest first, with zeros for a day without posts. A post is on the day it was posted; a post the platform gave no time for is on no day.',
					items: {
						type: 'object',
						properties: {
							day: { type: 'string' },
							posts: { type: 'integer' },
							stories: {
								type: 'integer',
								description:
									"Stories: a post and its reposts and near-copies (`duplicateOf`) count once, even when the post they repeat isn't counted here (posted before the window, say). A story on several days or platforms counts once on each.",
							},
							platforms: {
								type: 'array',
								description:
									"The day's posts by platform; platforms with none are left out.",
								items: { $ref: 'savedQueries.Platform' },
							},
						},
					},
				},
				platforms: {
					type: 'array',
					description:
						"Each platform's posts first found in the window, dated or not, most first.",
					items: { $ref: 'savedQueries.Platform' },
				},
				sentiment: {
					$ref: 'savedQueries.Sentiment',
					description:
						"Posts first found in the window by sentiment: a person's, where one was set, else the estimate.",
				},
				insights: {
					type: 'object',
					description:
						'Posts first found in the window, by their insights; zeros when insights are off.',
					properties: {
						judged: { type: 'integer' },
						unrelated: {
							type: 'integer',
							description:
								"Posts not about the query (a person's relevance, where one was set, else the estimate).",
						},
						needsReply: { type: 'integer' },
						risk: { type: 'integer' },
						kinds: {
							type: 'object',
							properties: {
								complaint: { type: 'integer' },
								question: { type: 'integer' },
								praise: { type: 'integer' },
								buying: { type: 'integer' },
								promotion: { type: 'integer' },
								news: { type: 'integer' },
							},
						},
						emotions: {
							type: 'object',
							description:
								"Relevant posts by the feeling insights read in them (N479); posts with no clear feeling, or judged before emotions were added, aren't counted.",
							properties: {
								joy: { type: 'integer' },
								anger: { type: 'integer' },
								sadness: { type: 'integer' },
								fear: { type: 'integer' },
								surprise: { type: 'integer' },
							},
						},
						answers: {
							type: 'array',
							description:
								"Each of the query's own questions, with the posts answered yes.",
							items: {
								type: 'object',
								properties: {
									question: { type: 'string' },
									yes: { type: 'integer' },
								},
							},
						},
					},
				},
				topAuthors: {
					type: 'array',
					description:
						'Up to 10 accounts heard from in the window (by when posted, or found when undated), ranked by `authorsBy` (the most posts by default), most first; ties by posts, then handle.',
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
							handle: { type: 'string' },
							name: { type: 'string', nullable: true },
							posts: { type: 'integer' },
							stories: {
								type: 'integer',
								description:
									"Stories: a post and its reposts and near-copies (`duplicateOf`) count once, even when the post they repeat isn't counted here (posted before the window, say). A story on several days or platforms counts once on each.",
							},
							followers: {
								type: 'number',
								nullable: true,
								description:
									"The account's followers: the most any of its posts in the window gave. Null where the platform gives none with a post (only X, TikTok, Instagram and LinkedIn do) and it wasn't looked up (lookUpFollowers, YouTube, Threads and Bluesky).",
							},
							verified: {
								type: 'boolean',
								nullable: true,
								description:
									"True when one of its posts marked the account verified; null when the platform doesn't say.",
							},
							engagement: {
								type: 'number',
								description:
									'Likes, comments and shares on its posts in the window, where the platform gave them.',
							},
						},
					},
				},
				reach: {
					type: 'object',
					description:
						'Estimated potential reach over the window (by when posted, or found when undated).',
					properties: {
						estimate: {
							type: 'number',
							description:
								'Estimated potential reach: the followers of every account heard from in the window summed, each account once (its largest count). An estimate, not people reached: followers overlap and few see every post.',
						},
						accounts: { type: 'integer' },
						counted: {
							type: 'integer',
							description:
								'Of them, those with a follower count, whose followers the estimate sums. Only X, TikTok, Instagram and LinkedIn give followers with a post;',
						},
						platforms: {
							type: 'array',
							description:
								'The platforms that add to the estimate, most followers first.',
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
									accounts: { type: 'integer' },
									counted: { type: 'integer' },
									followers: { type: 'number' },
								},
							},
						},
					},
				},
				engagement: {
					type: 'object',
					description:
						"Likes, comments, shares and views on the window's posts (by when posted, or found when undated), summed where platforms gave them, as each post's metrics were when it was last seen.",
					properties: {
						likes: { type: 'number' },
						comments: { type: 'number' },
						shares: { type: 'number' },
						total: { type: 'number' },
						views: { type: 'number' },
					},
				},
				countries: {
					type: 'array',
					description:
						'Posts heard from in the window (by when posted, or found when undated) by country, most first, those with no country known last.',
					items: {
						type: 'object',
						properties: {
							country: {
								type: 'string',
								nullable: true,
								description:
									'ISO 3166-1 alpha-2, in capitals (`GB`); null for posts with no country known.',
							},
							posts: { type: 'integer' },
						},
					},
				},
				topSites: {
					type: 'array',
					description:
						"Up to 10 sites the posts in the window link to most (a post's `links`, beyond its own link), most first; ties by domain. Only http and https links to a named host count (not an IP address). A post linking to a site twice counts once.",
					items: {
						type: 'object',
						properties: {
							domain: {
								type: 'string',
								description:
									"A linked site: the link's host, lower case, without `www.`, a port or a trailing dot. An international name is as the link wrote it, so its own letters and its `xn--` form count apart.",
							},
							posts: { type: 'integer' },
							stories: {
								type: 'integer',
								description:
									"Stories: a post and its reposts and near-copies (`duplicateOf`) count once, even when the post they repeat isn't counted here (posted before the window, say). A story on several days or platforms counts once on each.",
							},
						},
					},
				},
				terms: {
					type: 'object',
					description:
						"With `terms=true` only: the window's trending terms and hashtags (N478), against the window before it, as long.",
					properties: {
						window: {
							type: 'object',
							properties: {
								from: { type: 'string', nullable: true },
								to: { type: 'string' },
							},
						},
						terms: {
							type: 'array',
							description:
								"Up to 10 words: rising ones first, by how far they rose, then the most used. Common words and the query's own words are left out.",
							items: { $ref: 'savedQueries.Term' },
						},
						hashtags: { type: 'array', items: { $ref: 'savedQueries.Term' } },
						posts: { type: 'integer' },
						read: { type: 'integer' },
						previousPosts: { type: 'integer', nullable: true },
					},
				},
				web: {
					type: 'object',
					nullable: true,
					description:
						"Where the brand is mentioned on the web and the lists it's missing from, from its page check (`pageCheckPages`). Null when the topic keeps no web pages.",
					properties: {
						read: {
							type: 'object',
							description:
								'Pages read, by what their last read found: `notFound` pages only had the query in a search snippet or a sidebar, and are left out of every other count.',
							properties: {
								confirmed: { type: 'integer' },
								notFound: { type: 'integer' },
								unreadable: { type: 'integer' },
							},
						},
						unread: {
							type: 'object',
							description:
								"Web posts the topic keeps that the page check hasn't read (it's off, or they were over its cap).",
							properties: {
								pages: { type: 'integer' },
								byKind: {
									type: 'array',
									description:
										'By page kind (`listicle`, `comparison`, `review`, `blog`, `news`, `forum`, `docs`, `directory`, `other`; `page` when unknown), most first.',
									items: {
										type: 'object',
										properties: {
											kind: { type: 'string' },
											count: { type: 'integer' },
										},
									},
								},
							},
						},
						byKind: {
							type: 'array',
							items: {
								type: 'object',
								properties: {
									kind: { type: 'string' },
									count: { type: 'integer' },
								},
							},
						},
						lists: {
							type: 'object',
							properties: {
								in: { type: 'integer' },
								missing: { type: 'integer' },
								averagePosition: {
									type: 'number',
									nullable: true,
									description:
										"The brand's average place in the lists it's in, to one decimal; null when in none.",
								},
							},
						},
						listsIn: {
							type: 'array',
							items: {
								$ref: 'savedQueries.ListsIn',
								description:
									'A list page (a listicle or a comparison) the page check read.',
							},
						},
						listsMissing: {
							type: 'array',
							description:
								"Up to 50 lists that don't name the brand but name its competitors (or that its own search found), those naming most competitors first: the lists to ask to be added to.",
							items: {
								$ref: 'savedQueries.ListsIn',
								description:
									'A list page (a listicle or a comparison) the page check read.',
							},
						},
						others: {
							type: 'array',
							description:
								'Up to 30 other pages that mention it (articles, reviews, news, forums, docs), newest read first.',
							items: {
								type: 'object',
								properties: {
									url: { type: 'string' },
									pageUrl: { type: 'string' },
									title: { type: 'string', nullable: true },
									site: { type: 'string' },
									kind: { type: 'string', nullable: true },
									quote: { type: 'string', nullable: true },
									publishedAt: { type: 'string', nullable: true },
									linksToYou: {
										type: 'string',
										nullable: true,
										enum: ['follow', 'nofollow', 'linked', 'none', null],
										description:
											'How the page links to a site the query names: `follow`, `nofollow`, `linked` (kind unknown) or `none`; null when the query names no site.',
									},
									checkedAt: { type: 'string' },
								},
							},
						},
						competitors: {
							type: 'array',
							description:
								"Each of the topic's competitor topics, by lists that name it.",
							items: {
								type: 'object',
								properties: {
									name: { type: 'string' },
									lists: { type: 'integer' },
									ahead: {
										type: 'integer',
										description:
											"Of those, lists where it's above the brand, or where the brand isn't listed.",
									},
								},
							},
						},
						links: {
							type: 'object',
							description:
								"Confirmed pages by how they link to the brand's site; all zero when the query names no site.",
							properties: {
								follow: { type: 'integer' },
								nofollow: { type: 'integer' },
								linked: { type: 'integer' },
								none: { type: 'integer' },
							},
						},
						change: {
							type: 'object',
							description:
								"What changed in the window, from each page's last read against the one before.",
							properties: {
								newPages: { type: 'integer' },
								newLists: { type: 'integer' },
								movedUp: { type: 'integer' },
								movedDown: { type: 'integer' },
								dropped: { type: 'integer' },
							},
						},
						lastCheckedAt: { type: 'string', nullable: true },
					},
				},
			},
		},
	}),
	'savedQueries.list': () => ({
		vendorId: 'saved_queries.list',
		method: 'GET',
		path: '/v1/saved-queries',
		fields: [],
		input: { type: 'object', properties: {}, required: [] },
		output: {
			type: 'object',
			properties: {
				savedQueries: {
					type: 'array',
					items: { $ref: 'savedQueries.SavedQuery' },
				},
			},
		},
	}),
	'savedQueries.listChannels': () => ({
		vendorId: 'saved_queries.channels.list',
		method: 'GET',
		path: '/v1/saved-queries/{id}/channels',
		fields: [['id', 'path', 'id']],
		input: {
			type: 'object',
			properties: {
				id: {
					anyOf: [{ type: 'string', minLength: 1 }, { type: 'integer' }],
					description: "The saved query's id.",
				},
			},
			required: ['id'],
		},
		output: {
			type: 'object',
			properties: {
				channels: { type: 'array', items: { $ref: 'savedQueries.Channel' } },
				limit: { type: 'integer' },
			},
		},
	}),
	'savedQueries.listExclusions': () => ({
		vendorId: 'saved_queries.exclusions.list',
		method: 'GET',
		path: '/v1/saved-queries/{id}/exclusions',
		fields: [
			['id', 'path', 'id'],
			['kind', 'query', 'kind'],
			['limit', 'query', 'limit'],
			['cursor', 'query', 'cursor'],
		],
		input: {
			type: 'object',
			properties: {
				id: {
					anyOf: [{ type: 'string', minLength: 1 }, { type: 'integer' }],
					description: "The saved query's id.",
				},
				kind: {
					type: 'string',
					enum: ['author', 'domain', 'community', 'keyword'],
					description:
						"`author`: an account's handle, with or without the `@`, on any platform, or `platform:handle` on one only (`x:socialfetch`; stored as `twitter:socialfetch`). `domain`: a site the post links to, its subdomains included (`example.com` also leaves out `shop.example.com`). `community`: a subreddit, channel or group, by name (`r/` optional). `keyword`: a word or phrase in the post's title or text, as whole words, ignoring case.",
				},
				limit: {
					type: 'integer',
					minimum: 1,
					maximum: 1000,
					description: 'Entries a page, up to 1000. Default 100.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					description:
						'The `nextCursor` of the previous page, with the same `kind`.',
				},
			},
			required: ['id'],
		},
		output: {
			type: 'object',
			properties: {
				exclusions: {
					type: 'array',
					items: {
						type: 'object',
						additionalProperties: false,
						properties: {
							kind: {
								type: 'string',
								enum: ['author', 'domain', 'community', 'keyword'],
								description:
									"`author`: an account's handle, with or without the `@`, on any platform, or `platform:handle` on one only (`x:socialfetch`; stored as `twitter:socialfetch`).",
							},
							value: {
								type: 'string',
								description:
									'The handle, site, community or keyword. Stored lower case, without a leading `@`, `r/`, `www.` or link scheme.',
							},
						},
					},
				},
				counts: {
					type: 'object',
					properties: {
						author: { type: 'integer' },
						domain: { type: 'integer' },
						community: { type: 'integer' },
						keyword: { type: 'integer' },
					},
				},
				page: {
					$ref: 'savedQueries.Page',
					description:
						'Pagination state: pass `page.nextCursor` as `cursor` for the next page.',
				},
			},
		},
	}),
	'savedQueries.listMatchNotes': () => ({
		vendorId: 'saved_queries.matches.notes.list',
		method: 'GET',
		path: '/v1/saved-queries/{id}/matches/notes',
		fields: [
			['id', 'path', 'id'],
			['mentionKey', 'query', 'mentionKey'],
		],
		input: {
			type: 'object',
			properties: {
				id: {
					anyOf: [{ type: 'string', minLength: 1 }, { type: 'integer' }],
					description: "The saved query's id.",
				},
				mentionKey: {
					type: 'string',
					minLength: 1,
					maxLength: 500,
					description: "A match's `mention.key`, such as `twitter:1863…`.",
				},
			},
			required: ['id', 'mentionKey'],
		},
		output: {
			type: 'object',
			properties: {
				status: { type: 'string', enum: ['open', 'in_progress', 'done'] },
				assignee: { $ref: 'savedQueries.Author', nullable: true },
				notes: { type: 'array', items: { $ref: 'savedQueries.Note' } },
				activity: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							kind: {
								type: 'string',
								enum: ['assigned', 'unassigned', 'status', 'note'],
								description:
									'`assigned` (to `subject`), `unassigned` (from `subject`), `status` (to `status`) or `note` (a note added).',
							},
							actor: { $ref: 'savedQueries.Author', nullable: true },
							subject: { $ref: 'savedQueries.Author', nullable: true },
							status: {
								type: 'string',
								nullable: true,
								enum: ['open', 'in_progress', 'done', null],
							},
							reason: {
								type: 'string',
								nullable: true,
								enum: ['member_left', null],
								description:
									"Why, when it wasn't a teammate's choice: `member_left` on an `unassigned` when its assignee left the workspace, which unassigns their posts that aren't done. Otherwise null.",
							},
							at: { type: 'string' },
						},
					},
				},
			},
		},
	}),
	'savedQueries.listMatches': () => ({
		vendorId: 'saved_queries.matches.list',
		method: 'GET',
		path: '/v1/saved-queries/{id}/matches',
		fields: [
			['id', 'path', 'id'],
			['since', 'query', 'since'],
			['until', 'query', 'until'],
			['postedSince', 'query', 'postedSince'],
			['postedUntil', 'query', 'postedUntil'],
			['platform', 'query', 'platform'],
			['review', 'query', 'review'],
			['reviewSite', 'query', 'reviewSite'],
			['pageKind', 'query', 'pageKind'],
			['sentiment', 'query', 'sentiment'],
			['relevance', 'query', 'relevance'],
			['attention', 'query', 'attention'],
			['kind', 'query', 'kind'],
			['emotion', 'query', 'emotion'],
			['spoken', 'query', 'spoken'],
			['pageCheck', 'query', 'pageCheck'],
			['judgement', 'query', 'judgement'],
			['author', 'query', 'author'],
			['community', 'query', 'community'],
			['site', 'query', 'site'],
			['tag', 'query', 'tag'],
			['triage', 'query', 'triage'],
			['assignee', 'query', 'assignee'],
			['language', 'query', 'language'],
			['country', 'query', 'country'],
			['question', 'query', 'question'],
			['q', 'query', 'q'],
			['sort', 'query', 'sort'],
			['limit', 'query', 'limit'],
			['cursor', 'query', 'cursor'],
		],
		input: {
			type: 'object',
			properties: {
				id: {
					anyOf: [{ type: 'string', minLength: 1 }, { type: 'integer' }],
					description: "The saved query's id.",
				},
				since: {
					type: 'string',
					description: 'Only matches first seen at or after this time.',
				},
				until: {
					type: 'string',
					description: 'Only matches first seen before this time.',
				},
				postedSince: {
					type: 'string',
					description:
						'Only matches posted at or after this time (or first seen then, when the platform gave no time).',
				},
				postedUntil: {
					type: 'string',
					description:
						'Only matches posted before this time (or first seen before it, when the platform gave no time).',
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
						"A platform to search: `twitter` (X), `reddit`, `youtube`, `tiktok`, `linkedin`, `instagram` (hashtags only), `threads` (one short page, so it can miss posts), `mastodon` (hashtags only, from mastodon.social's view of the network), `bluesky` (the query's own Boolean, in Bluesky's post search), `hackernews`, `facebook` (the Pages the query names, and posts web search has indexed, often days old), `google_news` (news headlines, from Google News, and DuckDuckGo News when Google News finds few;",
				},
				review: {
					type: 'string',
					enum: ['only', 'none'],
					description:
						"`only`: only reviews read from the saved query's review pages. `none`: no reviews. Omit for both.",
				},
				reviewSite: {
					type: 'string',
					enum: [
						'trustpilot',
						'g2',
						'app_store',
						'google_play',
						'tripadvisor',
						'yelp',
						'steam',
						'product_hunt',
					],
					description: 'Only reviews from this review site.',
				},
				pageKind: {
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
						"Only web pages of this kind (`mention.page.kind`), such as `listicle` or `comparison`. Pages stored before page kinds were read count as `other` until a run finds them again. Other platforms' posts never match.",
				},
				sentiment: {
					type: 'string',
					enum: ['positive', 'neutral', 'negative'],
					description:
						"Only matches with this sentiment (a person's, where one was set, else the estimate).",
				},
				relevance: {
					type: 'string',
					enum: [
						'relevant',
						'relevant_checked',
						'about',
						'passing',
						'unrelated',
						'unchecked',
					],
					description:
						"Only matches with this relevance (a person's, where one was set, else the estimate); `relevant` is anything but `unrelated`. A person's relevance counts on any match, insights or not; matches without either count as relevant. `unchecked`: while the query has insights on, matches with text that have no insights yet and no relevance set by a person (check them with `savedQueries.startCheck`). `relevant_checked`: `relevant` without the `unchecked` ones.",
				},
				attention: {
					type: 'string',
					enum: ['needs_reply', 'risk'],
					description:
						'Only matches insights flagged as needing a reply, or as a risk.',
				},
				kind: {
					type: 'string',
					enum: [
						'complaint',
						'question',
						'praise',
						'buying',
						'promotion',
						'news',
					],
					description: 'Only matches insights judged to be this kind of post.',
				},
				emotion: {
					type: 'string',
					enum: ['joy', 'anger', 'sadness', 'fear', 'surprise'],
					description:
						'Only relevant matches insights judged to show this feeling (N479): `joy`, `anger`, `sadness`, `fear` or `surprise`.',
				},
				spoken: {
					type: 'string',
					enum: ['only'],
					description:
						'`only`: only videos whose transcript says the query (`spoken` with lines), with spoken mentions on.',
				},
				pageCheck: {
					type: 'string',
					enum: ['confirmed', 'not_found', 'unreadable'],
					description:
						"Only web pages the page check read and found to say the query (`confirmed`), found not to (`not_found`) or couldn't read (`unreadable`).",
				},
				judgement: {
					type: 'string',
					enum: ['relevant', 'irrelevant'],
					description:
						'Only matches judged against the brief as `relevant` (or not judged), or `irrelevant` (judged not to fit it).',
				},
				author: {
					type: 'string',
					minLength: 1,
					maxLength: 200,
					description:
						'Only posts by this author: their handle as the post gives it (`author.handle`), without the `@`. Pair with `platform` when the same handle could be on several.',
				},
				community: {
					type: 'string',
					minLength: 1,
					maxLength: 200,
					description:
						'Only posts made in this community (a subreddit, group or channel) as the post names it (`community.name`), without `r/`, ignoring case. Pair with `platform` when the same name could be on several.',
				},
				site: {
					type: 'string',
					minLength: 1,
					maxLength: 200,
					description:
						'Only posts that link to this site: a domain as the sources list gives it (`example.com`, `www.` left out), so the list holds the posts its count counts.',
				},
				tag: {
					type: 'string',
					minLength: 1,
					maxLength: 200,
					description:
						"Only posts with this tag: a tag's `id`, as a match's `tags` gives it.",
				},
				triage: {
					type: 'string',
					enum: ['open', 'unread', 'in_progress', 'done'],
					description:
						'Only posts in this state, as teammates left them: `open`, not done (status `open` or `in_progress`); `unread`, not done and never opened; `in_progress`, status `in_progress`; `done`, status `done`. Every post without it.',
				},
				assignee: {
					type: 'string',
					minLength: 1,
					maxLength: 200,
					description:
						"Only posts assigned to this workspace member (their user id, as a match's `assignee.id` gives it), `me` for the caller's own (the person signed in, or the API key's creator), or `none` for posts no one is assigned.",
				},
				language: {
					type: 'string',
					description:
						'Only posts in this language, as `language` gives it (`es`, or `es-mx`); `es` also matches `es-mx` and other regional forms.',
				},
				country: {
					type: 'string',
					description:
						'Only posts from this country, as `country` gives it: an ISO 3166-1 alpha-2 code such as `GB`, any case. `unknown`: only posts with no country known (most platforms name none).',
				},
				question: {
					type: 'string',
					minLength: 1,
					maxLength: 200,
					description:
						"Only relevant matches whose insights answered yes to this question: one of the query's own insights questions, word for word.",
				},
				q: {
					type: 'string',
					minLength: 1,
					maxLength: 200,
					description:
						'Only posts whose title or text contains this, ignoring case.',
				},
				sort: {
					type: 'string',
					enum: ['posted', 'found', 'reach', 'engagement'],
					description:
						"`posted` (default): the newest posts first, by when they were posted (or found, when the platform gave no time). `found`: the most recently found first, for keeping a copy in step. `reach`: the most estimated reach first (`reach.estimate`), posts without one last. `engagement`: the most likes, comments and shares together first (`metrics`), a count the platform didn't give as none.",
				},
				limit: {
					type: 'integer',
					minimum: 1,
					maximum: 100,
					description: 'Matches a page, up to 100. Default 50.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					description:
						'The `nextCursor` of the previous page, with the same `sort`.',
				},
			},
			required: ['id'],
		},
		output: {
			type: 'object',
			properties: {
				matches: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							mention: {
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
									unevaluableFields: {
										type: 'array',
										items: { type: 'string' },
									},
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
												enum: [
													'joy',
													'anger',
													'sadness',
													'fear',
													'surprise',
													null,
												],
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
							judgement: {
								type: 'object',
								nullable: true,
								description:
									"How AI judged it against the query's brief when it was first found; null when the query had no brief then, or it wasn't judged (no text, the run's free judging was used up, or the model didn't answer in time).",
								properties: {
									relevant: { type: 'boolean' },
									reason: {
										type: 'string',
										description:
											'Why, in a few words, written by AI from the post and the brief.',
									},
								},
							},
							versionId: { type: 'string' },
							runId: { type: 'string' },
							firstSeenAt: { type: 'string' },
							lastSeenAt: { type: 'string' },
							tags: {
								type: 'array',
								description:
									"Its tags, by name: set by a teammate in the app, or by one of the query's auto-tag rules.",
								items: {
									type: 'object',
									properties: {
										id: { type: 'string' },
										name: { type: 'string' },
										colour: {
											type: 'string',
											enum: [
												'slate',
												'red',
												'amber',
												'green',
												'teal',
												'blue',
												'violet',
												'pink',
											],
										},
									},
								},
							},
							readAt: {
								type: 'string',
								nullable: true,
								description:
									"When a teammate first opened or acted on it in the app; null while it's unread.",
							},
							doneAt: {
								type: 'string',
								nullable: true,
								description:
									"When a teammate marked it done in the app; null while it's open.",
							},
							status: {
								type: 'string',
								enum: ['open', 'in_progress', 'done'],
								description:
									'Where teammates are with it: `open`, `in_progress` or `done` (`done` exactly while `doneAt` is set).',
							},
							assignee: { $ref: 'savedQueries.Author', nullable: true },
							assignmentUnseen: {
								type: 'boolean',
								description:
									"Whether its assignee hasn't opened it since it was assigned to them: the app marks these in Assigned to me, as it marks unread posts. False when no one is assigned.",
							},
							notes: {
								type: 'integer',
								description:
									'How many internal notes teammates left on it (read them with `savedQueries.listMatchNotes`).',
							},
							review: {
								type: 'object',
								nullable: true,
								description:
									"When it's a review read from one of the saved query's review pages: its site and rating. Null for other posts. Its `mention.platform` is then the review site.",
								properties: {
									site: {
										type: 'string',
										enum: [
											'trustpilot',
											'g2',
											'app_store',
											'google_play',
											'tripadvisor',
											'yelp',
											'steam',
											'product_hunt',
										],
										description:
											'The review site: `trustpilot`, `g2`, `app_store`, `google_play`, `tripadvisor`, `yelp`, `steam` or `product_hunt`.',
									},
									reviewPageId: { type: 'string' },
									rating: {
										type: 'number',
										nullable: true,
										description:
											'Stars, 1 to 5 (G2 in halves); null where the site has none (Steam).',
									},
									recommended: { type: 'boolean', nullable: true },
								},
							},
						},
					},
				},
				total: {
					type: 'integer',
					nullable: true,
					description:
						'Matches these filters find across every page, on the first page (without `cursor`); null on later pages.',
				},
				page: {
					$ref: 'savedQueries.Page',
					description:
						'Pagination state: pass `page.nextCursor` as `cursor` for the next page.',
				},
			},
		},
	}),
	'savedQueries.listMembers': () => ({
		vendorId: 'saved_queries.members.list',
		method: 'GET',
		path: '/v1/saved-queries/members',
		fields: [],
		input: { type: 'object', properties: {}, required: [] },
		output: {
			type: 'object',
			properties: {
				members: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							id: {
								type: 'string',
								description:
									'Their user id: send it as `assignee` to assign them posts, or filter matches by it.',
							},
							name: {
								type: 'string',
								description:
									"Their name as the workspace shows it, as a match's `assignee.name` gives it.",
							},
						},
					},
				},
			},
		},
	}),
	'savedQueries.listRecipients': () => ({
		vendorId: 'saved_queries.recipients.list',
		method: 'GET',
		path: '/v1/saved-queries/{id}/recipients',
		fields: [['id', 'path', 'id']],
		input: {
			type: 'object',
			properties: {
				id: {
					anyOf: [{ type: 'string', minLength: 1 }, { type: 'integer' }],
					description: "The saved query's id.",
				},
			},
			required: ['id'],
		},
		output: {
			type: 'object',
			properties: {
				recipients: {
					type: 'array',
					items: { $ref: 'savedQueries.Recipient' },
				},
				limit: { type: 'integer' },
			},
		},
	}),
	'savedQueries.listReviewPages': () => ({
		vendorId: 'saved_queries.review_pages.list',
		method: 'GET',
		path: '/v1/saved-queries/{id}/review-pages',
		fields: [['id', 'path', 'id']],
		input: {
			type: 'object',
			properties: {
				id: {
					anyOf: [{ type: 'string', minLength: 1 }, { type: 'integer' }],
					description: "The saved query's id.",
				},
			},
			required: ['id'],
		},
		output: {
			type: 'object',
			properties: {
				reviewPages: {
					type: 'array',
					items: { $ref: 'savedQueries.ReviewPage' },
				},
			},
		},
	}),
	'savedQueries.listRuns': () => ({
		vendorId: 'saved_queries.runs.list',
		method: 'GET',
		path: '/v1/saved-queries/{id}/runs',
		fields: [
			['id', 'path', 'id'],
			['limit', 'query', 'limit'],
			['cursor', 'query', 'cursor'],
		],
		input: {
			type: 'object',
			properties: {
				id: {
					anyOf: [{ type: 'string', minLength: 1 }, { type: 'integer' }],
					description: "The saved query's id.",
				},
				limit: {
					type: 'integer',
					minimum: 1,
					maximum: 100,
					description: 'Runs a page, up to 100. Default 20.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 200,
					description: 'The `nextCursor` of the previous page, for older runs.',
				},
			},
			required: ['id'],
		},
		output: {
			type: 'object',
			properties: {
				runs: { type: 'array', items: { $ref: 'savedQueries.Runs' } },
				page: {
					$ref: 'savedQueries.Page',
					description:
						'Pagination state: pass `page.nextCursor` as `cursor` for the next page of older runs.',
				},
			},
		},
	}),
	'savedQueries.listSources': () => ({
		vendorId: 'saved_queries.sources.get',
		method: 'GET',
		path: '/v1/saved-queries/{id}/sources',
		fields: [
			['id', 'path', 'id'],
			['judgement', 'query', 'judgement'],
			['postedSince', 'query', 'postedSince'],
			['limit', 'query', 'limit'],
			['q', 'query', 'q'],
			['sort', 'query', 'sort'],
			['order', 'query', 'order'],
			['list', 'query', 'list'],
			['cursor', 'query', 'cursor'],
		],
		input: {
			type: 'object',
			properties: {
				id: {
					anyOf: [{ type: 'string', minLength: 1 }, { type: 'integer' }],
					description: "The saved query's id.",
				},
				judgement: {
					type: 'string',
					enum: ['relevant', 'irrelevant'],
					description:
						'Count only matches judged `relevant` against the brief (or not judged), or only those judged `irrelevant`. Default: every match.',
				},
				postedSince: {
					type: 'string',
					description:
						'Count only matches posted at or after this time (or first seen then, when the platform gave no time). Default: every match it keeps.',
				},
				limit: {
					type: 'integer',
					minimum: 1,
					maximum: 200,
					description:
						'Accounts and communities to list, each, up to 200. Default 50.',
				},
				q: {
					type: 'string',
					minLength: 1,
					maxLength: 100,
					description:
						'Keep only accounts whose handle or name holds this text, communities whose name does, and sites whose domain does, whatever the case. It searches every source, not only the first page. Default: all of them.',
				},
				sort: {
					type: 'string',
					enum: ['posts', 'followers', 'reach', 'last', 'mood', 'name'],
					description:
						"What each list is ordered by: `posts` (matches), `followers` or `reach` (an account's followers, its potential reach; the same order), `last` (its newest match), `mood` (the share of its matches that read as negative) or `name`. A source without the value comes last. Communities and sites have no followers, so `followers` and `reach` order them by `posts`. Default `posts`.",
				},
				order: {
					type: 'string',
					enum: ['asc', 'desc'],
					description:
						'Smallest or oldest first (`asc`) or largest or newest first (`desc`). Default `asc` for `name`, `desc` otherwise.',
				},
				list: {
					type: 'string',
					enum: ['authors', 'communities', 'sites'],
					description:
						'Read only this list; the other two come back empty with a null total. Default: all three.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					description:
						'A value from `nextCursors`, to read the next page of that list (only that list is read). Send it with the same `q`, `sort`, `order`, `judgement` and `postedSince`.',
				},
			},
			required: ['id'],
		},
		output: {
			type: 'object',
			properties: {
				savedQueryId: { type: 'string' },
				authors: {
					type: 'array',
					description:
						'A page of the accounts, in `sort` order (the most matches first by default); ties by matches, then handle. A YouTube channel is its account.',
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
							handle: { type: 'string' },
							name: { type: 'string', nullable: true },
							matches: { type: 'integer' },
							irrelevant: { type: 'integer' },
							followers: {
								type: 'number',
								nullable: true,
								description:
									'Its followers, the most any of those matches gave; null where its platform gives none.',
							},
							verified: { type: 'boolean' },
							sentiment: {
								type: 'object',
								description:
									"Of those matches, how many read as each sentiment. They add up to fewer than `matches` when some have no sentiment (the query's sentiment is off, or they were kept before it was on).",
								properties: {
									positive: { type: 'integer' },
									neutral: { type: 'integer' },
									negative: { type: 'integer' },
								},
							},
							lastPostedAt: {
								type: 'string',
								nullable: true,
								description:
									'When the newest of those matches was posted (or first seen, when the platform gave no time), ISO 8601 in UTC.',
							},
						},
					},
				},
				communities: {
					type: 'array',
					description:
						"A page of the subreddits, groups and other communities posted in, in `sort` order (the most matches first by default); ties by matches, then name. A post outside any community isn't counted.",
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
							name: { type: 'string' },
							matches: { type: 'integer' },
							irrelevant: { type: 'integer' },
							sentiment: {
								type: 'object',
								description:
									"Of those matches, how many read as each sentiment. They add up to fewer than `matches` when some have no sentiment (the query's sentiment is off, or they were kept before it was on).",
								properties: {
									positive: { type: 'integer' },
									neutral: { type: 'integer' },
									negative: { type: 'integer' },
								},
							},
							lastPostedAt: {
								type: 'string',
								nullable: true,
								description:
									'When the newest of those matches was posted (or first seen, when the platform gave no time), ISO 8601 in UTC.',
							},
						},
					},
				},
				sites: {
					type: 'array',
					description:
						"A page of the sites its matches link to, in `sort` order (the most matches first by default); ties by matches, then domain. A match's own URL isn't counted, only links in it.",
					items: {
						type: 'object',
						properties: {
							domain: { type: 'string' },
							matches: { type: 'integer' },
							irrelevant: { type: 'integer' },
							sentiment: {
								type: 'object',
								description:
									"Of those matches, how many read as each sentiment. They add up to fewer than `matches` when some have no sentiment (the query's sentiment is off, or they were kept before it was on).",
								properties: {
									positive: { type: 'integer' },
									neutral: { type: 'integer' },
									negative: { type: 'integer' },
								},
							},
							lastPostedAt: {
								type: 'string',
								nullable: true,
								description:
									'When the newest of those matches was posted (or first seen, when the platform gave no time), ISO 8601 in UTC.',
							},
						},
					},
				},
				totals: {
					type: 'object',
					description:
						"How many accounts, communities and sites there are in all (those `q` keeps, when given), across every page. Null for a list that wasn't read.",
					properties: {
						authors: { type: 'integer', nullable: true },
						communities: { type: 'integer', nullable: true },
						sites: { type: 'integer', nullable: true },
					},
				},
				nextCursors: {
					type: 'object',
					description:
						"For each list, the `cursor` that reads its next page; null when this page is its last, or the list wasn't read.",
					properties: {
						authors: { type: 'string', nullable: true },
						communities: { type: 'string', nullable: true },
						sites: { type: 'string', nullable: true },
					},
				},
			},
		},
	}),
	'savedQueries.run': () => ({
		vendorId: 'saved_queries.run',
		method: 'POST',
		path: '/v1/saved-queries/{id}/run',
		fields: [['id', 'path', 'id']],
		input: {
			type: 'object',
			properties: {
				id: {
					anyOf: [{ type: 'string', minLength: 1 }, { type: 'integer' }],
					description: "The saved query's id.",
				},
			},
			required: ['id'],
		},
		output: {
			type: 'object',
			properties: {
				id: { type: 'string' },
				versionId: { type: 'string' },
				trigger: { type: 'string', enum: ['schedule', 'manual'] },
				status: {
					type: 'string',
					enum: ['running', 'succeeded', 'partial', 'failed'],
					description:
						'`succeeded`: every platform searched as far as the plan went; `partial`: some stopped short (time, credits, a failure), and what finished was kept; `failed`: nothing could be searched.',
				},
				startedAt: { type: 'string' },
				finishedAt: { type: 'string', nullable: true },
				creditsCharged: { type: 'integer' },
				matchesFound: {
					type: 'integer',
					description:
						'Unique posts the run matched and stored, after duplicates merge. It can be lower than the total of `platforms[].matched`, which counts a post once for every search that found it.',
				},
				matchesNew: { type: 'integer' },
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
				lookBackDays: {
					type: 'integer',
					nullable: true,
					description:
						'Days back it searched to load past posts (`lookBack`); null for a usual run, which searches from a day before the last.',
				},
				maxCredits: {
					type: 'integer',
					nullable: true,
					description:
						"The most its search could charge, as it was claimed: the query's `maxCreditsPerRun`, or a look-back's own limit, held to what was left of `monthlyCreditCap`. Null for a run from before it was kept.",
				},
				error: { type: 'string', nullable: true },
				errorCode: {
					type: 'string',
					nullable: true,
					enum: [
						'insufficient_credits',
						'api_key_limit',
						'api_key_revoked',
						'all_platforms_failed',
						'results_not_kept',
						'did_not_finish',
						'query_changed',
						'query_stopped',
						'workspace_inactive',
						'zero_retention',
						null,
					],
					description:
						"Why it failed, as a code (see `error` for the words). Null when it didn't fail, or for a reason with no code.",
				},
			},
		},
	}),
	'savedQueries.setPdfReport': () => ({
		vendorId: 'saved_queries.pdf_report.update',
		method: 'POST',
		path: '/v1/saved-queries/{id}/pdf-report',
		fields: [
			['id', 'path', 'id'],
			['every', 'body', 'every'],
		],
		input: {
			type: 'object',
			properties: {
				id: {
					anyOf: [{ type: 'string', minLength: 1 }, { type: 'integer' }],
					description: "The saved query's id.",
				},
				every: {
					type: 'string',
					nullable: true,
					enum: ['week', 'month', null],
					description: '`week`, `month`, or null to turn it off.',
				},
			},
			required: ['every', 'id'],
		},
		output: {
			type: 'object',
			properties: {
				every: {
					type: 'string',
					nullable: true,
					enum: ['week', 'month', null],
					description:
						'`week`: Mondays, covering the last 7 days. `month`: the 1st, covering the last 30 days. Both at 08:00 UTC. Null: off.',
				},
				nextAt: { type: 'string', nullable: true },
				lastSentAt: { type: 'string', nullable: true },
				recipients: {
					type: 'integer',
					description:
						'Email recipients it goes to: confirmed, getting the summary, not bounced.',
				},
				channels: {
					type: 'integer',
					description:
						'Slack and Teams channels it goes to: on, getting the summary.',
				},
			},
		},
	}),
	'savedQueries.startCheck': () => ({
		vendorId: 'saved_queries.check',
		method: 'POST',
		path: '/v1/saved-queries/{id}/check',
		fields: [['id', 'path', 'id']],
		input: {
			type: 'object',
			properties: {
				id: {
					anyOf: [{ type: 'string', minLength: 1 }, { type: 'integer' }],
					description: "The saved query's id.",
				},
			},
			required: ['id'],
		},
		output: {
			type: 'object',
			properties: {
				id: { type: 'string' },
				status: {
					type: 'string',
					enum: ['running', 'done', 'stopped', 'failed'],
					description:
						"`running` until every post it set out to check has been read; `stopped` when the balance, the API key's monthly limit or the query's monthly cap ran out first, someone stopped it, or the query was paused (see `reason`);",
				},
				reason: {
					type: 'string',
					nullable: true,
					enum: [
						'balance',
						'key_budget',
						'cap',
						'zero_retention',
						'key_revoked',
						'unavailable',
						'expired',
						'stopped',
						'paused',
						'workspace_inactive',
						'attempts',
						'max_credits',
						null,
					],
					description:
						"Why it stopped or failed: `balance`, `key_budget` (the API key's monthly limit), `cap` (the query's monthly credit cap), `zero_retention`, `key_revoked`, `unavailable` (no model just now), `expired` (it didn't finish), `stopped` (someone…",
				},
				sentiment: { type: 'boolean' },
				insights: { type: 'boolean' },
				total: { type: 'integer' },
				processed: { type: 'integer' },
				checked: {
					type: 'integer',
					description:
						"Posts it gave a sentiment or insights. A post the model didn't answer for in time isn't charged, and stays unchecked.",
				},
				creditsCharged: {
					type: 'integer',
					description:
						"What it has charged: each batch for the posts it gave a sentiment or insights, in the same write that keeps them. A batch that wasn't kept charged nothing.",
				},
				startedAt: { type: 'string' },
				finishedAt: { type: 'string', nullable: true },
			},
		},
	}),
	'savedQueries.startLookBack': () => ({
		vendorId: 'saved_queries.look_back.create',
		method: 'POST',
		path: '/v1/saved-queries/{id}/look-back',
		fields: [
			['id', 'path', 'id'],
			['days', 'body', 'days'],
			['maxCredits', 'body', 'maxCredits'],
		],
		input: {
			type: 'object',
			properties: {
				id: {
					anyOf: [{ type: 'string', minLength: 1 }, { type: 'integer' }],
					description: "The saved query's id.",
				},
				days: {
					description:
						"How many days back to search: 7 or 30, read by the next run; or 90 or 365, a history import read in the background after the first run, a week at a time where the platform takes exact dates (X, Bluesky, Google News, Threads, Stack Overflow, Hacker News) and in one wide read elsewhere (Reddit, YouTube, TikTok, LinkedIn, Instagram, web and the rest; Substack and Spotify can't be searched by date). History never alerts, counts as new or goes in an email, and its webhook events say `lookBack: true`.",
					anyOf: [
						{ type: 'number', enum: [7] },
						{ type: 'number', enum: [30] },
						{ type: 'number', enum: [90] },
						{ type: 'number', enum: [365] },
					],
				},
				maxCredits: {
					type: 'integer',
					minimum: 1,
					maximum: 5000,
					description:
						"The most it may charge in all, searches, sentiment and insights included, and never past what's left of `monthlyCreditCap`. Only what's read is charged. For 7 or 30 days: default 200, at most 1000. For 90 or 365: default the estimate's high end (`historyOptions` on GET), at most 5000.",
				},
			},
			required: ['days', 'id'],
		},
		output: {
			type: 'object',
			properties: {
				pending: {
					type: 'object',
					nullable: true,
					description:
						'Past posts asked for and not loaded yet: the next run searches this far back. Null when none is waiting (`savedQueries.getLookBack` says how far the last one reached).',
					properties: {
						days: { type: 'integer' },
						maxCredits: { type: 'integer' },
						requestedAt: { type: 'string' },
					},
				},
				run: {
					$ref: 'savedQueries.Runs',
					nullable: true,
					description:
						'The run it started, still running; null when a run was already going, so the next one loads it, and for a history import.',
				},
				history: {
					$ref: 'savedQueries.History',
					nullable: true,
					description:
						'The history import it started (90 or 365 days, W76); null for 7 or 30 days.',
				},
			},
		},
	}),
	'savedQueries.stopCheck': () => ({
		vendorId: 'saved_queries.check.stop',
		method: 'POST',
		path: '/v1/saved-queries/{id}/check/stop',
		fields: [['id', 'path', 'id']],
		input: {
			type: 'object',
			properties: {
				id: {
					anyOf: [{ type: 'string', minLength: 1 }, { type: 'integer' }],
					description: "The saved query's id.",
				},
			},
			required: ['id'],
		},
		output: {
			type: 'object',
			properties: {
				id: { type: 'string' },
				status: {
					type: 'string',
					enum: ['running', 'done', 'stopped', 'failed'],
					description:
						"`running` until every post it set out to check has been read; `stopped` when the balance, the API key's monthly limit or the query's monthly cap ran out first, someone stopped it, or the query was paused (see `reason`);",
				},
				reason: {
					type: 'string',
					nullable: true,
					enum: [
						'balance',
						'key_budget',
						'cap',
						'zero_retention',
						'key_revoked',
						'unavailable',
						'expired',
						'stopped',
						'paused',
						'workspace_inactive',
						'attempts',
						'max_credits',
						null,
					],
					description:
						"Why it stopped or failed: `balance`, `key_budget` (the API key's monthly limit), `cap` (the query's monthly credit cap), `zero_retention`, `key_revoked`, `unavailable` (no model just now), `expired` (it didn't finish), `stopped` (someone…",
				},
				sentiment: { type: 'boolean' },
				insights: { type: 'boolean' },
				total: { type: 'integer' },
				processed: { type: 'integer' },
				checked: {
					type: 'integer',
					description:
						"Posts it gave a sentiment or insights. A post the model didn't answer for in time isn't charged, and stays unchecked.",
				},
				creditsCharged: {
					type: 'integer',
					description:
						"What it has charged: each batch for the posts it gave a sentiment or insights, in the same write that keeps them. A batch that wasn't kept charged nothing.",
				},
				startedAt: { type: 'string' },
				finishedAt: { type: 'string', nullable: true },
			},
		},
	}),
	'savedQueries.stopLookBack': () => ({
		vendorId: 'saved_queries.look_back.stop',
		method: 'POST',
		path: '/v1/saved-queries/{id}/look-back/stop',
		fields: [['id', 'path', 'id']],
		input: {
			type: 'object',
			properties: {
				id: {
					anyOf: [{ type: 'string', minLength: 1 }, { type: 'integer' }],
					description: "The saved query's id.",
				},
			},
			required: ['id'],
		},
		output: {
			type: 'object',
			properties: {
				history: {
					$ref: 'savedQueries.History',
					nullable: true,
					description:
						'Its newest history import, `stopped` when one was running; null before any.',
				},
			},
		},
	}),
	'savedQueries.update': () => ({
		vendorId: 'saved_queries.update',
		method: 'PATCH',
		path: '/v1/saved-queries/{id}',
		fields: [
			['id', 'path', 'id'],
			['name', 'body', 'name'],
			['query', 'body', 'query'],
			['syntax', 'body', 'syntax'],
			['platforms', 'body', 'platforms'],
			['maxCreditsPerRun', 'body', 'maxCreditsPerRun'],
			['cadenceMinutes', 'body', 'cadenceMinutes'],
			['monthlyCreditCap', 'body', 'monthlyCreditCap'],
			['webhookEndpointId', 'body', 'webhookEndpointId'],
			['alertThreshold', 'body', 'alertThreshold'],
			['spikeSensitivity', 'body', 'spikeSensitivity'],
			['summaryLanguage', 'body', 'summaryLanguage'],
			['negativeSpikeAlert', 'body', 'negativeSpikeAlert'],
			['alertDailyCap', 'body', 'alertDailyCap'],
			['briefing', 'body', 'briefing'],
			['briefingTime', 'body', 'briefingTime'],
			['noise', 'body', 'noise'],
			['sentiment', 'body', 'sentiment'],
			['lookUpFollowers', 'body', 'lookUpFollowers'],
			['insights', 'body', 'insights'],
			['spokenVideos', 'body', 'spokenVideos'],
			['pageCheckPages', 'body', 'pageCheckPages'],
			['brief', 'body', 'brief'],
			['platformSearches', 'body', 'platformSearches'],
			['countries', 'body', 'countries'],
			['unknownCountry', 'body', 'unknownCountry'],
			['ownAccounts', 'body', 'ownAccounts'],
			['ownSites', 'body', 'ownSites'],
			['status', 'body', 'status'],
			['competitorOf', 'body', 'competitorOf'],
		],
		input: {
			type: 'object',
			properties: {
				id: {
					anyOf: [{ type: 'string', minLength: 1 }, { type: 'integer' }],
					description: "The saved query's id.",
				},
				name: {
					type: 'string',
					minLength: 1,
					maxLength: 120,
					description:
						'A name for the query, shown in the dashboard and in alerts.',
				},
				query: {
					type: 'string',
					minLength: 1,
					maxLength: 8192,
					description:
						'The Boolean query. Check it for free first with `query.validate`.',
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
					maxItems: 18,
					description:
						'Platforms to search. Empty means the eight social platforms a search covers when it names none (`twitter`, `reddit`, `youtube`, `tiktok`, `linkedin`, `instagram`, `threads`, `hackernews`); news, web, forums, podcasts and Facebook are searched only when named.',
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
				maxCreditsPerRun: {
					type: 'integer',
					minimum: 1,
					maximum: 10000,
					description:
						"The most one run may charge, held while it runs as with `query.search`; what isn't used is given back.",
				},
				cadenceMinutes: {
					type: 'integer',
					minimum: 15,
					maximum: 10080,
					description:
						'Minutes between scheduled runs, from 15 to 10080 (a week).',
				},
				monthlyCreditCap: {
					type: 'integer',
					nullable: true,
					minimum: 1,
					description:
						"The most all its runs may charge in a calendar month (UTC). Null for no cap beyond each run's.",
				},
				webhookEndpointId: {
					anyOf: [
						{ type: 'string', nullable: true, minLength: 1 },
						{ type: 'integer' },
					],
				},
				alertThreshold: {
					type: 'object',
					nullable: true,
					required: ['posts', 'window'],
					additionalProperties: false,
					description:
						"A volume alert: when a run brings the posts it found in the trailing `window` to at least `posts`, it sends the `saved_query.threshold` webhook event, at most once a window. The first run of a query or of a new wording doesn't alert (it finds the backlog). Null for none.",
					properties: {
						posts: {
							type: 'integer',
							minimum: 1,
							maximum: 1000000,
							description:
								'Alert when it has found at least this many posts in the window.',
						},
						window: {
							type: 'string',
							enum: ['hour', 'day'],
							description:
								'The trailing hour or day the posts are counted over, by when they were found. The query must run at least that often: an `hour` window needs `cadenceMinutes` of 60 or less, a `day` window 1440 or less.',
						},
					},
				},
				spikeSensitivity: {
					type: 'string',
					enum: ['low', 'normal', 'high'],
					description:
						'How readily the spike alert fires, and which days its chart marks. `normal` (the default): at least 20 posts in 24 hours, 3 standard deviations above the usual day and twice it. `low`: at least 40 posts, 4 standard deviations and 3 times the usual day. `high`: at least 10 posts, 2 standard deviations and 1.5 times the usual day. The usual day is the mean of the 14 full UTC days before.',
				},
				summaryLanguage: {
					type: 'string',
					enum: [
						'en',
						'es',
						'fr',
						'de',
						'it',
						'pt',
						'nl',
						'sv',
						'da',
						'no',
						'fi',
						'pl',
						'cs',
						'ro',
						'hu',
						'el',
						'tr',
						'ru',
						'uk',
						'ar',
						'he',
						'hi',
						'id',
						'th',
						'vi',
						'ja',
						'ko',
						'zh',
					],
					description:
						"The language its summary's written text is in, as an ISO 639-1 code such as `en`, `es` or `tr`: the stories and causes AI writes for its daily or weekly summary. In the Listening app, posts in other languages can be shown in it too. Numbers and post text are left as they are. Default `en`.",
				},
				negativeSpikeAlert: {
					type: 'boolean',
					description:
						'Alert when negative posts jump: in 24 hours, at least 10 posts with negative sentiment, and a negative share at least 20 points above the share over the 14 full UTC days before (which must hold at least 20 posts with a sentiment). Sent as the `saved_query.spike` event with `kind` `negative`, at most once a day. Needs `sentiment` on. Default false.',
				},
				alertDailyCap: {
					type: 'integer',
					minimum: 1,
					maximum: 20,
					description:
						'The most alert notifications (spike, negative-sentiment spike and volume alerts together) it sends a UTC day, to its webhook and by email. An alert past it is still recorded on the saved query but not sent, and the next one sent says how many were held back (`heldBack`). Default 3.',
				},
				briefing: {
					type: 'string',
					nullable: true,
					enum: ['daily', 'weekly', null],
					description:
						"A briefing on what it found: `daily` covers the day before (UTC) and comes at 08:00 UTC; `weekly` covers Monday to Sunday and comes on Monday at 08:00 UTC. It counts the posts, the change on the period before, the stories, each platform's posts, the loudest voices and the 5 most engaged posts, is shown on the query in the Listening app, and is sent to its webhook endpoint as the `saved_query.briefing` event. Only for an active query that ran in the period without failing. Null for none, the default.",
				},
				briefingTime: {
					type: 'object',
					nullable: true,
					required: ['hour', 'timeZone'],
					additionalProperties: false,
					description:
						'When its briefing comes, and the time zone its days are in: a `daily` one covers the day before in that zone and comes at `hour`; a `weekly` one covers Monday to Sunday there and comes on Monday at `hour`. Null for 08:00 over UTC days, the default.',
					properties: {
						hour: {
							type: 'integer',
							minimum: 0,
							maximum: 23,
							description: 'The hour it comes, 0 to 23, in `timeZone`.',
						},
						timeZone: {
							type: 'string',
							minLength: 1,
							maxLength: 64,
							description:
								'An IANA time zone, such as `Europe/London` or `America/New_York`.',
						},
					},
				},
				noise: {
					type: 'array',
					maxItems: 5,
					description:
						"Kinds of post its runs leave out: `jobs` (job ads and job seekers' posts), `giveaways` (giveaway and contest entry posts), `crypto-spam` (crypto promotion and money scams), `spam` (spam and bots), `copies` (reposts and near-identical copies of a post the topic already has). Checked on each post after it's found, so a run costs the same. Empty, the default, leaves everything in.",
					items: {
						type: 'string',
						enum: ['jobs', 'giveaways', 'crypto-spam', 'spam', 'copies'],
						description:
							"`jobs`: job ads and job seekers' posts; `giveaways`: giveaway and contest entry posts; `crypto-spam`: crypto promotion and money scams; `spam`: spam and bots (follow-for-follow, sellers' DMs, escort and backlink ads, link spam, hashtag stuffing, and an unverified account posting the same text 3 or more times in the search); `copies`: reposts and near-identical copies of another post in the result, keeping each story's earliest post.",
					},
				},
				sentiment: {
					type: 'boolean',
					description:
						"Give each new match a sentiment estimate (positive, neutral or negative), for 1 credit per 10 matches given one, on top of each run's maxCreditsPerRun but within monthlyCreditCap when one is set. Only matches given one are charged. A match keeps its sentiment: it's never estimated or charged again. Default false.",
				},
				lookUpFollowers: {
					type: 'boolean',
					description:
						"Look up followers for top accounts: each run looks up the follower counts of up to 10 of its busiest accounts on YouTube, Threads and Bluesky, whose posts don't carry them, so reach counts them. 1 credit an account looked up, so at most 10 credits a run, on top of maxCreditsPerRun but within monthlyCreditCap when one is set. A count is reused for 7 days before the account is looked up again. Default false.",
				},
				insights: {
					type: 'object',
					nullable: true,
					required: ['about'],
					additionalProperties: false,
					description:
						"Judge each new match: is it about what the query is about, what is it (a complaint, question, praise, buying, promotion or news), does it need a reply, is it a risk, and up to 3 yes/no questions of your own. 1 credit per 10 matches given them, on top of each run's maxCreditsPerRun but within monthlyCreditCap when one is set. A match keeps its insights: it's never judged or charged again. Matches not about it are still kept and returned; filter with `relevance`. With insights, alerts and spikes count only matches that aren't `unrelated`. Not available for zero-retention workspaces.",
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
				spokenVideos: {
					type: 'integer',
					nullable: true,
					minimum: 1,
					maximum: 25,
					description:
						"Find spoken mentions: each run reads the transcripts of up to this many of the YouTube and TikTok videos it found (the most reach first, matched or not, 5 is a good start) and matches the query against what's said. A video it keeps gets the lines that say it (`spoken` on the match); a video only its speech matches is kept too, with `spoken.transcriptOnly`. Up to 5 credits a video, on top of each run's maxCreditsPerRun but within monthlyCreditCap when one is set. A video is read once: never again in later runs. Null or absent for off.",
				},
				pageCheckPages: {
					type: 'integer',
					nullable: true,
					minimum: 1,
					maximum: 30,
					description:
						"Read the web pages it finds: each run reads up to this many (new pages first, by search rank; 10 is a good start) and confirms the query is in each page's main text. A page gets the lines that say it, its own dates and, for a list, where the brand is in it (`page` on the match); a page that doesn't say it is marked `not_found` and left out of web counts. 1 credit a page, 1 more for one that links to a site the query names; a page that can't be read is free. On top of each run's maxCreditsPerRun but within monthlyCreditCap when one is set.",
				},
				brief: {
					type: 'string',
					nullable: true,
					minLength: 10,
					maxLength: 500,
					description:
						'What a relevant match is, in your own words (up to 500 characters), such as "People asking which project management tool to use for a small team. Not job ads or template sellers." Each run\'s new matches are judged against it by AI: relevant or not, with a short reason (`judgement` on each match). Free: a run judges up to 10 new matches for every credit it charges, and keeps any beyond that unjudged. Matches judged not relevant are still kept and returned; filter with `judgement`. A match keeps its judgement when the brief changes. Null or absent for none.',
				},
				platformSearches: {
					type: 'object',
					nullable: true,
					additionalProperties: false,
					description:
						'Searches each run makes on a platform instead of those planned from the query, by platform (`platformSearches` on `query.search`). Null for none: every platform searched as planned.',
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
						"Countries its runs keep posts from, as two-letter ISO 3166-1 codes such as `GB` (`countries` on `query.search`). Few posts can be placed: X's by the author's profile location, TikTok's by the video's region, Instagram's by a tagged place; other platforms give no country. With one country, YouTube and TikTok are searched for it. Empty, the default: anywhere.",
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
						"With `countries`: `keep`, the default, keeps posts whose country isn't known; `exclude` leaves them out, and with them every post from a platform that gives no country.",
				},
				ownAccounts: {
					type: 'array',
					maxItems: 50,
					description:
						'The brand\'s own accounts ("This is us"), as `platform:handle` with the platform as posts name it (`twitter:exampleco`, `youtube:exampleco`; `x:` and `bsky:` are read as `twitter:` and `bluesky:`), at most 50. The app leaves their posts out of reply suggestions and calls them yours on the accounts map; they still count everywhere else. Compared without case and without `@`, and each kept once. Setting it replaces the list; an empty list clears it.',
					items: { type: 'string', maxLength: 200 },
				},
				ownSites: {
					type: 'array',
					maxItems: 50,
					description:
						"The brand's own websites, beyond those the query names, as domains (`example.com`, `blog.example.com`), at most 50. A site covers its subdomains. The app counts their pages as the brand's own, not as reviews or mentions. Read as hosts in lower case without a scheme, `www.` or a path, and each kept once. Setting it replaces the list; an empty list clears it.",
					items: { type: 'string', maxLength: 200 },
				},
				status: {
					type: 'string',
					enum: ['active', 'paused'],
					description:
						'Pause or resume it. Resuming a `capped` or `broken` query tries again. Pausing a brand pauses its active competitors, and resuming it resumes those it paused.',
				},
				competitorOf: {
					type: 'string',
					nullable: true,
					minLength: 1,
					description:
						"Make it a competitor of another saved query (its brand), by id, so the brand's share of voice includes it; null to unlink it. A brand has at most 9 competitors, a competitor has none of its own, and a query with competitors can't become one.",
				},
			},
			required: ['id'],
		},
		output: {
			type: 'object',
			properties: {
				id: { type: 'string' },
				name: { type: 'string' },
				query: { type: 'string' },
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
				normalizedQuery: { type: 'string' },
				versionId: { type: 'string' },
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
				maxCreditsPerRun: { type: 'integer' },
				cadenceMinutes: { type: 'integer' },
				monthlyCreditCap: { type: 'integer', nullable: true },
				spentThisMonth: { type: 'integer' },
				status: {
					type: 'string',
					enum: ['active', 'paused', 'capped', 'broken'],
					description:
						"`active` runs on its schedule; `paused` doesn't; `capped` has spent its monthly credit cap and runs again next month, or when the cap is raised; `broken` stopped after its runs kept failing (see `statusReason`).",
				},
				statusReason: { type: 'string', nullable: true },
				nextRunAt: { type: 'string', nullable: true },
				lastRunAt: { type: 'string', nullable: true },
				webhookEndpointId: { type: 'string', nullable: true },
				alertThreshold: {
					type: 'object',
					nullable: true,
					additionalProperties: false,
					description:
						'A volume alert: when a run brings the posts it found in the trailing `window` to at least `posts`, it sends the `saved_query.threshold` webhook event, at most once a window.',
					properties: {
						posts: {
							type: 'integer',
							description:
								'Alert when it has found at least this many posts in the window.',
						},
						window: {
							type: 'string',
							enum: ['hour', 'day'],
							description:
								'The trailing hour or day the posts are counted over, by when they were found. The query must run at least that often: an `hour` window needs `cadenceMinutes` of 60 or less, a `day` window 1440 or less.',
						},
					},
				},
				spikeSensitivity: {
					type: 'string',
					enum: ['low', 'normal', 'high'],
					description:
						'How readily the spike alert fires, and which days its chart marks. `normal` (the default): at least 20 posts in 24 hours, 3 standard deviations above the usual day and twice it.',
				},
				summaryLanguage: {
					type: 'string',
					enum: [
						'en',
						'es',
						'fr',
						'de',
						'it',
						'pt',
						'nl',
						'sv',
						'da',
						'no',
						'fi',
						'pl',
						'cs',
						'ro',
						'hu',
						'el',
						'tr',
						'ru',
						'uk',
						'ar',
						'he',
						'hi',
						'id',
						'th',
						'vi',
						'ja',
						'ko',
						'zh',
					],
					description:
						"The language its summary's written text is in, as an ISO 639-1 code such as `en`, `es` or `tr`: the stories and causes AI writes for its daily or weekly summary. In the Listening app, posts in other languages can be shown in it too.",
				},
				negativeSpikeAlert: {
					type: 'boolean',
					description:
						'Alert when negative posts jump: in 24 hours, at least 10 posts with negative sentiment, and a negative share at least 20 points above the share over the 14 full UTC days before (which must hold at least 20 posts with a sentiment).',
				},
				alertDailyCap: {
					type: 'integer',
					description:
						'The most alert notifications (spike, negative-sentiment spike and volume alerts together) it sends a UTC day, to its webhook and by email.',
				},
				briefing: {
					type: 'string',
					nullable: true,
					enum: ['daily', 'weekly', null],
					description:
						'A briefing on what it found: `daily` covers the day before (UTC) and comes at 08:00 UTC; `weekly` covers Monday to Sunday and comes on Monday at 08:00 UTC.',
				},
				briefingTime: {
					type: 'object',
					nullable: true,
					additionalProperties: false,
					description:
						'When its briefing comes, and the time zone its days are in: a `daily` one covers the day before in that zone and comes at `hour`; a `weekly` one covers Monday to Sunday there and comes on Monday at `hour`.',
					properties: {
						hour: { type: 'integer' },
						timeZone: {
							type: 'string',
							description:
								'An IANA time zone, such as `Europe/London` or `America/New_York`.',
						},
					},
				},
				noise: {
					type: 'array',
					description:
						"Kinds of post its runs leave out: `jobs` (job ads and job seekers' posts), `giveaways` (giveaway and contest entry posts), `crypto-spam` (crypto promotion and money scams), `spam` (spam and bots), `copies` (reposts and near-identical…",
					items: {
						type: 'string',
						enum: ['jobs', 'giveaways', 'crypto-spam', 'spam', 'copies'],
						description:
							"`jobs`: job ads and job seekers' posts; `giveaways`: giveaway and contest entry posts; `crypto-spam`: crypto promotion and money scams;",
					},
				},
				sentiment: {
					type: 'boolean',
					description:
						"Give each new match a sentiment estimate (positive, neutral or negative), for 1 credit per 10 matches given one, on top of each run's maxCreditsPerRun but within monthlyCreditCap when one is set. Only matches given one are charged.",
				},
				lookUpFollowers: {
					type: 'boolean',
					description:
						"Look up followers for top accounts: each run looks up the follower counts of up to 10 of its busiest accounts on YouTube, Threads and Bluesky, whose posts don't carry them, so reach counts them.",
				},
				insights: {
					type: 'object',
					nullable: true,
					additionalProperties: false,
					description:
						'Judge each new match: is it about what the query is about, what is it (a complaint, question, praise, buying, promotion or news), does it need a reply, is it a risk, and up to 3 yes/no questions of your own.',
					properties: {
						about: {
							type: 'string',
							description:
								'What the topic is about, in a few words: the name and what it is, so posts using the word another way can be told apart. For example "Notion, the note-taking app" or "Jaguar, the car brand".',
						},
						questions: {
							type: 'array',
							description:
								'Up to 3 yes/no questions of your own, asked of every post, such as "Does the post mention sizing or fit?". Each post\'s answers come back in `insights.answers`, in this order.',
							items: { type: 'string' },
						},
					},
				},
				spokenVideos: {
					type: 'integer',
					nullable: true,
					description:
						"Find spoken mentions: each run reads the transcripts of up to this many of the YouTube and TikTok videos it found (the most reach first, matched or not, 5 is a good start) and matches the query against what's said.",
				},
				pageCheckPages: {
					type: 'integer',
					nullable: true,
					description:
						"Read the web pages it finds: each run reads up to this many (new pages first, by search rank; 10 is a good start) and confirms the query is in each page's main text.",
				},
				brief: {
					type: 'string',
					nullable: true,
					description:
						'What a relevant match is, in your own words (up to 500 characters), such as "People asking which project management tool to use for a small team.',
				},
				platformSearches: {
					type: 'object',
					nullable: true,
					additionalProperties: false,
					description:
						'Searches each run makes on a platform instead of those planned from the query, by platform (`platformSearches` on `query.search`). Null for none: every platform searched as planned.',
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
				countries: {
					type: 'array',
					description:
						"Countries its runs keep posts from, as two-letter ISO 3166-1 codes such as `GB` (`countries` on `query.search`). Few posts can be placed: X's by the author's profile location, TikTok's by the video's region, Instagram's by a tagged place;",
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
						"With `countries`: `keep`, the default, keeps posts whose country isn't known; `exclude` leaves them out, and with them every post from a platform that gives no country.",
				},
				ownAccounts: {
					type: 'array',
					description:
						'The brand\'s own accounts ("This is us"), as `platform:handle` with the platform as posts name it (`twitter:exampleco`, `youtube:exampleco`; `x:` and `bsky:` are read as `twitter:` and `bluesky:`), at most 50.',
					items: { type: 'string' },
				},
				ownSites: {
					type: 'array',
					description:
						"The brand's own websites, beyond those the query names, as domains (`example.com`, `blog.example.com`), at most 50. A site covers its subdomains. The app counts their pages as the brand's own, not as reviews or mentions.",
					items: { type: 'string' },
				},
				lookBack: {
					type: 'object',
					nullable: true,
					description:
						'Past posts asked for and not loaded yet: the next run searches this far back. Null when none is waiting (`savedQueries.getLookBack` says how far the last one reached).',
					properties: {
						days: { type: 'integer' },
						maxCredits: { type: 'integer' },
						requestedAt: { type: 'string' },
					},
				},
				matchCount: { type: 'integer' },
				exclusionCount: {
					type: 'integer',
					description:
						'Entries on its exclude list (`savedQueries.listExclusions`).',
				},
				competitorOf: {
					type: 'string',
					nullable: true,
					description:
						"The saved query it's a competitor of (its brand), or null. A brand's competitors are those with its id here (`savedQueries.addCompetitors`).",
				},
				creditsWait: {
					type: 'object',
					nullable: true,
					description:
						"Set while it's waiting for credits: its runs are skipped because the balance can't cover `maxCreditsPerRun`. It isn't marked `broken` for this, and it restarts by itself once the balance covers a run;",
					properties: {
						since: {
							type: 'string',
							description:
								"When its runs started being refused because the balance couldn't cover one, ISO 8601.",
						},
						lastRanAt: {
							type: 'string',
							nullable: true,
							description:
								'When its last run that searched finished, ISO 8601; null if none has.',
						},
					},
				},
				createdAt: { type: 'string' },
				updatedAt: { type: 'string' },
			},
		},
	}),
	'savedQueries.updateChannels': () => ({
		vendorId: 'saved_queries.channels.update',
		method: 'POST',
		path: '/v1/saved-queries/{id}/channels',
		fields: [
			['id', 'path', 'id'],
			['add', 'body', 'add'],
			['update', 'body', 'update'],
			['remove', 'body', 'remove'],
		],
		input: {
			type: 'object',
			properties: {
				id: {
					anyOf: [{ type: 'string', minLength: 1 }, { type: 'integer' }],
					description: "The saved query's id.",
				},
				add: {
					type: 'array',
					maxItems: 5,
					description:
						'Channels to add, by webhook URL. One already on the list takes the choices sent. The list holds at most 5; a change past that is refused whole.',
					items: {
						type: 'object',
						required: ['url'],
						additionalProperties: false,
						properties: {
							url: {
								type: 'string',
								maxLength: 2048,
								description:
									"The channel's incoming-webhook URL: Slack's `https://hooks.slack.com/services/…`, or a Teams channel's Workflows webhook (`…logic.azure.com/workflows/…` or `…environment.api.powerplatform.com/…`) or incoming webhook connector (`….webhook.office.com/webhookb2/…`). Anything else is refused.",
							},
							name: {
								type: 'string',
								maxLength: 80,
								description:
									'A name to tell channels apart, such as "#brand-alerts", up to 80 characters. Empty clears it.',
							},
							summary: {
								type: 'boolean',
								description: 'Post the summary to it. Default true.',
							},
							alerts: {
								type: 'boolean',
								description: 'Post the alerts to it. Default true.',
							},
						},
					},
				},
				update: {
					type: 'array',
					maxItems: 5,
					description:
						'Channels whose name or choices change, by id. One not on the list is ignored.',
					items: {
						type: 'object',
						required: ['id'],
						additionalProperties: false,
						properties: {
							id: {
								anyOf: [{ type: 'string', minLength: 1 }, { type: 'integer' }],
								description: "The channel's id.",
							},
							name: {
								type: 'string',
								maxLength: 80,
								description:
									'A name to tell channels apart, such as "#brand-alerts", up to 80 characters. Empty clears it.',
							},
							summary: { type: 'boolean' },
							alerts: { type: 'boolean' },
							enabled: {
								type: 'boolean',
								description:
									'`true` turns a channel that failures turned off back on, and clears its failures. `false` changes nothing: a channel is removed with `remove`.',
							},
						},
					},
				},
				remove: {
					type: 'array',
					maxItems: 5,
					description:
						'Channels to take off the list, by id. One not on it is ignored.',
					items: { type: 'string', minLength: 1 },
				},
			},
			required: ['id'],
		},
		output: {
			type: 'object',
			properties: {
				added: { type: 'integer' },
				updated: { type: 'integer' },
				removed: { type: 'integer' },
				channels: { type: 'array', items: { $ref: 'savedQueries.Channel' } },
				limit: { type: 'integer' },
			},
		},
	}),
	'savedQueries.updateExclusions': () => ({
		vendorId: 'saved_queries.exclusions.update',
		method: 'POST',
		path: '/v1/saved-queries/{id}/exclusions',
		fields: [
			['id', 'path', 'id'],
			['add', 'body', 'add'],
			['remove', 'body', 'remove'],
		],
		input: {
			type: 'object',
			properties: {
				id: {
					anyOf: [{ type: 'string', minLength: 1 }, { type: 'integer' }],
					description: "The saved query's id.",
				},
				add: {
					type: 'array',
					maxItems: 5000,
					description:
						'Entries to add, up to 5000. One already on the list is left as it is. The list holds at most 50000.',
					items: {
						type: 'object',
						required: ['kind', 'value'],
						additionalProperties: false,
						description: "An entry on a saved query's exclude list.",
						properties: {
							kind: {
								type: 'string',
								enum: ['author', 'domain', 'community', 'keyword'],
								description:
									"`author`: an account's handle, with or without the `@`, on any platform, or `platform:handle` on one only (`x:socialfetch`; stored as `twitter:socialfetch`). `domain`: a site the post links to, its subdomains included (`example.com` also leaves out `shop.example.com`). `community`: a subreddit, channel or group, by name (`r/` optional). `keyword`: a word or phrase in the post's title or text, as whole words, ignoring case.",
							},
							value: {
								type: 'string',
								minLength: 1,
								maxLength: 200,
								description:
									'The handle, site, community or keyword. Stored lower case, without a leading `@`, `r/`, `www.` or link scheme.',
							},
						},
					},
				},
				remove: {
					type: 'array',
					maxItems: 5000,
					description:
						'Entries to remove, up to 5000. One not on the list is ignored.',
					items: {
						type: 'object',
						required: ['kind', 'value'],
						additionalProperties: false,
						description: "An entry on a saved query's exclude list.",
						properties: {
							kind: {
								type: 'string',
								enum: ['author', 'domain', 'community', 'keyword'],
								description:
									"`author`: an account's handle, with or without the `@`, on any platform, or `platform:handle` on one only (`x:socialfetch`; stored as `twitter:socialfetch`). `domain`: a site the post links to, its subdomains included (`example.com` also leaves out `shop.example.com`). `community`: a subreddit, channel or group, by name (`r/` optional). `keyword`: a word or phrase in the post's title or text, as whole words, ignoring case.",
							},
							value: {
								type: 'string',
								minLength: 1,
								maxLength: 200,
								description:
									'The handle, site, community or keyword. Stored lower case, without a leading `@`, `r/`, `www.` or link scheme.',
							},
						},
					},
				},
			},
			required: ['id'],
		},
		output: {
			type: 'object',
			properties: {
				added: { type: 'integer' },
				removed: { type: 'integer' },
				counts: {
					type: 'object',
					properties: {
						author: { type: 'integer' },
						domain: { type: 'integer' },
						community: { type: 'integer' },
						keyword: { type: 'integer' },
					},
				},
			},
		},
	}),
	'savedQueries.updateMatchWorkflow': () => ({
		vendorId: 'saved_queries.matches.workflow',
		method: 'POST',
		path: '/v1/saved-queries/{id}/matches/workflow',
		fields: [
			['id', 'path', 'id'],
			['mentionKeys', 'body', 'mentionKeys'],
			['assignee', 'body', 'assignee'],
			['status', 'body', 'status'],
		],
		input: {
			type: 'object',
			properties: {
				id: {
					anyOf: [{ type: 'string', minLength: 1 }, { type: 'integer' }],
					description: "The saved query's id.",
				},
				mentionKeys: {
					type: 'array',
					minItems: 1,
					maxItems: 100,
					description:
						"The matches to change, by `mention.key`, up to 100. A key the saved query hasn't kept is ignored.",
					items: {
						type: 'string',
						minLength: 1,
						maxLength: 500,
						description: "A match's `mention.key`, such as `twitter:1863…`.",
					},
				},
				assignee: {
					type: 'string',
					nullable: true,
					minLength: 1,
					maxLength: 200,
					description:
						"Who to assign them to: a workspace member's user id (as a match's `assignee.id` gives it), `me` for the API key's creator, or null to unassign them. Omit to leave assignments as they are. A member assigned posts by someone else gets one email for the change.",
				},
				status: {
					type: 'string',
					enum: ['open', 'in_progress', 'done'],
					description:
						"Their new status: `open`, `in_progress` or `done`. `done` is the app's Done. Omit to leave it as it is.",
				},
			},
			required: ['id', 'mentionKeys'],
		},
		output: {
			type: 'object',
			properties: {
				matches: { type: 'integer' },
				assigned: {
					type: 'integer',
					description:
						'Of those, how many changed assignee (0 when `assignee` was omitted).',
				},
				statusChanged: {
					type: 'integer',
					description:
						'Of those, how many changed status (0 when `status` was omitted).',
				},
			},
		},
	}),
	'savedQueries.updateRecipients': () => ({
		vendorId: 'saved_queries.recipients.update',
		method: 'POST',
		path: '/v1/saved-queries/{id}/recipients',
		fields: [
			['id', 'path', 'id'],
			['add', 'body', 'add'],
			['update', 'body', 'update'],
			['remove', 'body', 'remove'],
		],
		input: {
			type: 'object',
			properties: {
				id: {
					anyOf: [{ type: 'string', minLength: 1 }, { type: 'integer' }],
					description: "The saved query's id.",
				},
				add: {
					type: 'array',
					maxItems: 10,
					description:
						"Addresses to add, with what each gets. One already on the list keeps its status and takes the choices sent; a pending one is sent its confirmation again (a reminder) once a day has passed. One that unsubscribed is sent a new confirmation. One that declined is added but never emailed. Each address outside the workspace gets at most 2 confirmations for a topic, 1 a day and 3 in 30 days from all workspaces, and a workspace sends at most 20 a day and 100 in 30 days; a change that would pass one is refused whole (429, or 400 once a topic's two are spent). The list holds at most 10.",
					items: {
						type: 'object',
						required: ['email'],
						additionalProperties: false,
						properties: {
							email: {
								type: 'string',
								maxLength: 254,
								pattern:
									'^[^\\s@<>(),;:"[\\]]+@[^\\s@<>(),;:"[\\]]+\\.[^\\s@<>(),;:"[\\].]+$',
								description: 'An email address. Stored trimmed and lower case.',
							},
							summary: {
								type: 'boolean',
								description: 'Send it the summary. Default true when adding.',
							},
							alerts: {
								type: 'boolean',
								description: 'Send it the alerts. Default true when adding.',
							},
						},
					},
				},
				update: {
					type: 'array',
					maxItems: 10,
					description:
						'Addresses on the list whose choices change. One not on the list is ignored.',
					items: {
						type: 'object',
						required: ['email'],
						additionalProperties: false,
						properties: {
							email: {
								type: 'string',
								maxLength: 254,
								pattern:
									'^[^\\s@<>(),;:"[\\]]+@[^\\s@<>(),;:"[\\]]+\\.[^\\s@<>(),;:"[\\].]+$',
								description: 'An email address. Stored trimmed and lower case.',
							},
							summary: {
								type: 'boolean',
								description: 'Send it the summary. Default true when adding.',
							},
							alerts: {
								type: 'boolean',
								description: 'Send it the alerts. Default true when adding.',
							},
						},
					},
				},
				remove: {
					type: 'array',
					maxItems: 10,
					description:
						'Addresses to take off the list. One not on it is ignored.',
					items: {
						type: 'string',
						maxLength: 254,
						pattern:
							'^[^\\s@<>(),;:"[\\]]+@[^\\s@<>(),;:"[\\]]+\\.[^\\s@<>(),;:"[\\].]+$',
						description: 'An email address. Stored trimmed and lower case.',
					},
				},
			},
			required: ['id'],
		},
		output: {
			type: 'object',
			properties: {
				added: { type: 'integer' },
				updated: { type: 'integer' },
				removed: { type: 'integer' },
				confirmationsSent: { type: 'integer' },
				recipients: {
					type: 'array',
					items: { $ref: 'savedQueries.Recipient' },
				},
				limit: { type: 'integer' },
			},
		},
	}),
	'savedQueries.updateReviewPages': () => ({
		vendorId: 'saved_queries.review_pages.update',
		method: 'POST',
		path: '/v1/saved-queries/{id}/review-pages',
		fields: [
			['id', 'path', 'id'],
			['add', 'body', 'add'],
			['remove', 'body', 'remove'],
		],
		input: {
			type: 'object',
			properties: {
				id: {
					anyOf: [{ type: 'string', minLength: 1 }, { type: 'integer' }],
					description: "The saved query's id.",
				},
				add: {
					type: 'array',
					maxItems: 20,
					description:
						'Review page URLs to follow, such as `https://www.trustpilot.com/review/example.com`, `https://www.g2.com/products/slack/reviews`, an App Store or Google Play app page, a Tripadvisor hotel, restaurant or attraction page, `https://www.yelp.com/biz/…`, `https://store.steampowered.com/app/…` or `https://www.producthunt.com/products/…`. One already followed is left as it is. A saved query follows at most 20.',
					items: { type: 'string', minLength: 1, maxLength: 2000 },
				},
				remove: {
					type: 'array',
					maxItems: 20,
					description:
						"Ids of review pages to stop following. Reviews already kept stay. An id it doesn't follow is ignored.",
					items: { type: 'string', minLength: 1 },
				},
			},
			required: ['id'],
		},
		output: {
			type: 'object',
			properties: {
				added: { type: 'array', items: { $ref: 'savedQueries.ReviewPage' } },
				removed: { type: 'integer' },
				reviewPages: {
					type: 'array',
					items: { $ref: 'savedQueries.ReviewPage' },
				},
			},
		},
	}),
};
export const savedQueriesDefinitions: Record<string, () => unknown> = {
	'savedQueries.Author': () => ({
		type: 'object',
		properties: {
			id: { type: 'string' },
			name: {
				type: 'string',
				description:
					"Their name as the workspace shows it; `Former member` once they've left it.",
			},
		},
	}),
	'savedQueries.Channel': () => ({
		type: 'object',
		properties: {
			id: { type: 'string' },
			kind: { type: 'string', enum: ['slack', 'teams'] },
			name: { type: 'string', nullable: true },
			url: {
				type: 'string',
				description:
					"Its webhook URL, masked: the host and the last four characters. The whole URL is never shown again after it's added.",
			},
			summary: {
				type: 'boolean',
				description:
					"Whether it gets the daily or weekly summary (`briefing`), and the scheduled PDF report's link.",
			},
			alerts: {
				type: 'boolean',
				description:
					'Whether it gets the alerts: spike, negative spike, volume (`alertThreshold`) and saved views with an alert.',
			},
			status: {
				type: 'string',
				enum: ['active', 'disabled'],
				description:
					'`active`, or `disabled` after 5 failed deliveries in a row. Turn it on again with `update` and `enabled: true`.',
			},
			consecutiveFailures: { type: 'integer' },
			lastError: {
				type: 'string',
				nullable: true,
				description:
					'What the last failed delivery got back (`404 no_service`, `timeout`), or null.',
			},
			lastFailedAt: { type: 'string', nullable: true },
			lastDeliveredAt: { type: 'string', nullable: true },
			disabledAt: { type: 'string', nullable: true },
			createdAt: { type: 'string' },
		},
	}),
	'savedQueries.Check': () => ({
		type: 'object',
		properties: {
			id: { type: 'string' },
			status: {
				type: 'string',
				enum: ['running', 'done', 'stopped', 'failed'],
				description:
					"`running` until every post it set out to check has been read; `stopped` when the balance, the API key's monthly limit or the query's monthly cap ran out first, someone stopped it, or the query was paused (see `reason`);",
			},
			reason: {
				type: 'string',
				nullable: true,
				enum: [
					'balance',
					'key_budget',
					'cap',
					'zero_retention',
					'key_revoked',
					'unavailable',
					'expired',
					'stopped',
					'paused',
					'workspace_inactive',
					'attempts',
					'max_credits',
					null,
				],
				description:
					"Why it stopped or failed: `balance`, `key_budget` (the API key's monthly limit), `cap` (the query's monthly credit cap), `zero_retention`, `key_revoked`, `unavailable` (no model just now), `expired` (it didn't finish), `stopped` (someone…",
			},
			sentiment: { type: 'boolean' },
			insights: { type: 'boolean' },
			total: { type: 'integer' },
			processed: { type: 'integer' },
			checked: {
				type: 'integer',
				description:
					"Posts it gave a sentiment or insights. A post the model didn't answer for in time isn't charged, and stays unchecked.",
			},
			creditsCharged: {
				type: 'integer',
				description:
					"What it has charged: each batch for the posts it gave a sentiment or insights, in the same write that keeps them. A batch that wasn't kept charged nothing.",
			},
			startedAt: { type: 'string' },
			finishedAt: { type: 'string', nullable: true },
		},
	}),
	'savedQueries.Data': () => ({
		type: 'object',
		properties: {
			every: {
				type: 'string',
				nullable: true,
				enum: ['week', 'month', null],
				description:
					'`week`: Mondays, covering the last 7 days. `month`: the 1st, covering the last 30 days. Both at 08:00 UTC. Null: off.',
			},
			nextAt: { type: 'string', nullable: true },
			lastSentAt: { type: 'string', nullable: true },
			recipients: {
				type: 'integer',
				description:
					'Email recipients it goes to: confirmed, getting the summary, not bounced.',
			},
			channels: {
				type: 'integer',
				description:
					'Slack and Teams channels it goes to: on, getting the summary.',
			},
		},
	}),
	'savedQueries.History': () => ({
		type: 'object',
		properties: {
			id: { type: 'string' },
			days: { type: 'integer' },
			status: {
				type: 'string',
				enum: ['running', 'stopped', 'done', 'at_limit'],
				description:
					"`running`: reading, a pass about a minute; `stopped`: stopped by a person; `done`: every window read or tried; `at_limit`: it reached its `maxCredits` or what's left of `monthlyCreditCap` first.",
			},
			reason: {
				type: 'string',
				nullable: true,
				enum: ['ceiling', 'month', 'balance', 'passes', null],
				description:
					'Why an `at_limit` import stopped: `ceiling`, its `maxCredits`; `month`, the monthly cap; `balance`, the credit balance; `passes`, its most passes. Null otherwise.',
			},
			requestedAt: { type: 'string' },
			finishedAt: { type: 'string', nullable: true },
			since: { type: 'string' },
			until: {
				type: 'string',
				description:
					"Where it starts reading back from, ISO 8601: where the topic's first run started, so it never reads the time live runs cover.",
			},
			readBackTo: {
				type: 'string',
				nullable: true,
				description:
					'How far back the platforms read a week at a time have got so far, ISO 8601; null before the first week, or with none of them.',
			},
			maxCredits: { type: 'integer' },
			creditsCharged: {
				type: 'integer',
				description:
					'What it has charged so far, sentiment and insights included.',
			},
			passes: { type: 'integer' },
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
						text: {
							type: 'string',
							description:
								'How far it reached, in one line: "Read back to 3 Aug", "Read back to 3 Aug so far", "Newest 200 posts from the past year", "Can\'t be searched by date". Days a platform couldn\'t be read after every try are said, never left out.',
						},
						full: { type: 'boolean' },
					},
				},
			},
		},
	}),
	'savedQueries.ListsIn': () => ({
		type: 'object',
		properties: {
			url: { type: 'string' },
			pageUrl: { type: 'string' },
			title: { type: 'string', nullable: true },
			site: { type: 'string' },
			kind: { type: 'string', nullable: true },
			position: {
				type: 'integer',
				nullable: true,
				description:
					"Where the brand is in the list, 1 for first; null when the list doesn't name it.",
			},
			listSize: { type: 'integer' },
			previousPosition: {
				type: 'integer',
				nullable: true,
				description:
					"Its place at the page's read before; null when it wasn't listed then or there was none.",
			},
			listedBefore: { type: 'boolean' },
			readBefore: { type: 'boolean' },
			competitors: {
				type: 'array',
				description:
					"The topic's competitors the list names, and where, first first.",
				items: {
					type: 'object',
					properties: {
						name: { type: 'string' },
						position: { type: 'integer' },
					},
				},
			},
			linksToYou: {
				type: 'string',
				nullable: true,
				enum: ['follow', 'nofollow', 'linked', 'none', null],
				description:
					'How the page links to a site the query names: `follow`, `nofollow`, `linked` (kind unknown) or `none`; null when the query names no site.',
			},
			mentioned: {
				type: 'boolean',
				description:
					'Whether the page names the brand in its text, listed or not: a missing list that names it is a ready ask to be added.',
			},
			source: {
				type: 'string',
				enum: ['topic', 'competitor'],
				description:
					"`topic`: the topic's own search found it; `competitor`: a competitor topic's did.",
			},
			checkedAt: { type: 'string' },
			firstCheckedAt: { type: 'string' },
		},
	}),
	'savedQueries.Note': () => ({
		type: 'object',
		properties: {
			id: { type: 'string' },
			author: {
				$ref: 'savedQueries.Author',
				nullable: true,
				description:
					'Who wrote it; null for an API key no person made, or an account since deleted.',
			},
			body: { type: 'string' },
			createdAt: { type: 'string' },
			updatedAt: { type: 'string' },
		},
	}),
	'savedQueries.Page': () => ({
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
	'savedQueries.Platform': () => ({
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
			posts: { type: 'integer' },
			stories: {
				type: 'integer',
				description:
					"Stories: a post and its reposts and near-copies (`duplicateOf`) count once, even when the post they repeat isn't counted here (posted before the window, say). A story on several days or platforms counts once on each.",
			},
		},
	}),
	'savedQueries.Querie': () => ({
		type: 'object',
		properties: {
			savedQueryId: { type: 'string' },
			posts: { type: 'integer' },
			share: {
				type: 'number',
				description:
					"This query's posts over all the compared queries' posts, from 0 to 1; 0 when none has any. While any has posts, the shares add up to 1, to within rounding.",
			},
		},
	}),
	'savedQueries.Recipient': () => ({
		type: 'object',
		properties: {
			id: { type: 'string' },
			email: { type: 'string' },
			summary: {
				type: 'boolean',
				description:
					'Whether it gets the daily or weekly summary, when the saved query has one (`briefing`).',
			},
			alerts: {
				type: 'boolean',
				description:
					'Whether it gets the spike alert and the volume alert, when the saved query has one (`alertThreshold`). At most one alert email a window: a spike a day, a volume alert an hour or a day.',
			},
			status: {
				type: 'string',
				enum: ['pending', 'confirmed', 'unsubscribed', 'declined'],
				description:
					"`pending`: a confirmation email went to the address and nothing else is sent until it's confirmed. `confirmed`: it gets what `summary` and `alerts` say. `unsubscribed`: the address used an email's unsubscribe link;",
			},
			confirmedAt: { type: 'string', nullable: true },
			bouncedAt: {
				type: 'string',
				nullable: true,
				description:
					"When an email to it bounced or was refused (ISO 8601), or null. Nothing more is sent to it until it's added again.",
			},
			createdAt: { type: 'string' },
		},
	}),
	'savedQueries.ReviewPage': () => ({
		type: 'object',
		properties: {
			id: { type: 'string' },
			site: {
				type: 'string',
				enum: [
					'trustpilot',
					'g2',
					'app_store',
					'google_play',
					'tripadvisor',
					'yelp',
					'steam',
					'product_hunt',
				],
				description:
					'The review site: `trustpilot`, `g2`, `app_store`, `google_play`, `tripadvisor`, `yelp`, `steam` or `product_hunt`.',
			},
			url: { type: 'string' },
			externalId: {
				type: 'string',
				description:
					"What the site's reviews are read by: a domain (Trustpilot), slug (G2, Product Hunt), app id (App Store, Google Play, Steam), location id (Tripadvisor) or business alias (Yelp).",
			},
			country: {
				type: 'string',
				nullable: true,
				description:
					'The storefront its reviews are read from (App Store, Google Play), two letters; null elsewhere.',
			},
			language: { type: 'string', nullable: true },
			label: {
				type: 'string',
				description:
					"What it's called: from its URL when added, then the site's own name once a run has read it.",
			},
			addedAt: { type: 'string' },
			lastSeenAt: {
				type: 'string',
				nullable: true,
				description:
					'The newest review time a run has kept; null until a run reads it. Each run reads reviews newer than this; the first looks back 30 days, at most 50 reviews.',
			},
			lastFetchedAt: { type: 'string', nullable: true },
			lastError: {
				type: 'string',
				nullable: true,
				description:
					'Why the last read failed, such as `not_found`; null when it worked.',
			},
		},
	}),
	'savedQueries.Runs': () => ({
		type: 'object',
		properties: {
			id: { type: 'string' },
			versionId: { type: 'string' },
			trigger: { type: 'string', enum: ['schedule', 'manual'] },
			status: {
				type: 'string',
				enum: ['running', 'succeeded', 'partial', 'failed'],
				description:
					'`succeeded`: every platform searched as far as the plan went; `partial`: some stopped short (time, credits, a failure), and what finished was kept; `failed`: nothing could be searched.',
			},
			startedAt: { type: 'string' },
			finishedAt: { type: 'string', nullable: true },
			creditsCharged: { type: 'integer' },
			matchesFound: {
				type: 'integer',
				description:
					'Unique posts the run matched and stored, after duplicates merge. It can be lower than the total of `platforms[].matched`, which counts a post once for every search that found it.',
			},
			matchesNew: { type: 'integer' },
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
			lookBackDays: {
				type: 'integer',
				nullable: true,
				description:
					'Days back it searched to load past posts (`lookBack`); null for a usual run, which searches from a day before the last.',
			},
			maxCredits: {
				type: 'integer',
				nullable: true,
				description:
					"The most its search could charge, as it was claimed: the query's `maxCreditsPerRun`, or a look-back's own limit, held to what was left of `monthlyCreditCap`. Null for a run from before it was kept.",
			},
			error: { type: 'string', nullable: true },
			errorCode: {
				type: 'string',
				nullable: true,
				enum: [
					'insufficient_credits',
					'api_key_limit',
					'api_key_revoked',
					'all_platforms_failed',
					'results_not_kept',
					'did_not_finish',
					'query_changed',
					'query_stopped',
					'workspace_inactive',
					'zero_retention',
					null,
				],
				description:
					"Why it failed, as a code (see `error` for the words). Null when it didn't fail, or for a reason with no code.",
			},
		},
	}),
	'savedQueries.SavedQuery': () => ({
		type: 'object',
		properties: {
			id: { type: 'string' },
			name: { type: 'string' },
			query: { type: 'string' },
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
			normalizedQuery: { type: 'string' },
			versionId: { type: 'string' },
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
			maxCreditsPerRun: { type: 'integer' },
			cadenceMinutes: { type: 'integer' },
			monthlyCreditCap: { type: 'integer', nullable: true },
			spentThisMonth: { type: 'integer' },
			status: {
				type: 'string',
				enum: ['active', 'paused', 'capped', 'broken'],
				description:
					"`active` runs on its schedule; `paused` doesn't; `capped` has spent its monthly credit cap and runs again next month, or when the cap is raised; `broken` stopped after its runs kept failing (see `statusReason`).",
			},
			statusReason: { type: 'string', nullable: true },
			nextRunAt: { type: 'string', nullable: true },
			lastRunAt: { type: 'string', nullable: true },
			webhookEndpointId: { type: 'string', nullable: true },
			alertThreshold: {
				type: 'object',
				nullable: true,
				additionalProperties: false,
				description:
					'A volume alert: when a run brings the posts it found in the trailing `window` to at least `posts`, it sends the `saved_query.threshold` webhook event, at most once a window.',
				properties: {
					posts: {
						type: 'integer',
						description:
							'Alert when it has found at least this many posts in the window.',
					},
					window: {
						type: 'string',
						enum: ['hour', 'day'],
						description:
							'The trailing hour or day the posts are counted over, by when they were found. The query must run at least that often: an `hour` window needs `cadenceMinutes` of 60 or less, a `day` window 1440 or less.',
					},
				},
			},
			spikeSensitivity: {
				type: 'string',
				enum: ['low', 'normal', 'high'],
				description:
					'How readily the spike alert fires, and which days its chart marks. `normal` (the default): at least 20 posts in 24 hours, 3 standard deviations above the usual day and twice it.',
			},
			summaryLanguage: {
				type: 'string',
				enum: [
					'en',
					'es',
					'fr',
					'de',
					'it',
					'pt',
					'nl',
					'sv',
					'da',
					'no',
					'fi',
					'pl',
					'cs',
					'ro',
					'hu',
					'el',
					'tr',
					'ru',
					'uk',
					'ar',
					'he',
					'hi',
					'id',
					'th',
					'vi',
					'ja',
					'ko',
					'zh',
				],
				description:
					"The language its summary's written text is in, as an ISO 639-1 code such as `en`, `es` or `tr`: the stories and causes AI writes for its daily or weekly summary. In the Listening app, posts in other languages can be shown in it too.",
			},
			negativeSpikeAlert: {
				type: 'boolean',
				description:
					'Alert when negative posts jump: in 24 hours, at least 10 posts with negative sentiment, and a negative share at least 20 points above the share over the 14 full UTC days before (which must hold at least 20 posts with a sentiment).',
			},
			alertDailyCap: {
				type: 'integer',
				description:
					'The most alert notifications (spike, negative-sentiment spike and volume alerts together) it sends a UTC day, to its webhook and by email.',
			},
			briefing: {
				type: 'string',
				nullable: true,
				enum: ['daily', 'weekly', null],
				description:
					'A briefing on what it found: `daily` covers the day before (UTC) and comes at 08:00 UTC; `weekly` covers Monday to Sunday and comes on Monday at 08:00 UTC.',
			},
			briefingTime: {
				type: 'object',
				nullable: true,
				additionalProperties: false,
				description:
					'When its briefing comes, and the time zone its days are in: a `daily` one covers the day before in that zone and comes at `hour`; a `weekly` one covers Monday to Sunday there and comes on Monday at `hour`.',
				properties: {
					hour: { type: 'integer' },
					timeZone: {
						type: 'string',
						description:
							'An IANA time zone, such as `Europe/London` or `America/New_York`.',
					},
				},
			},
			noise: {
				type: 'array',
				description:
					"Kinds of post its runs leave out: `jobs` (job ads and job seekers' posts), `giveaways` (giveaway and contest entry posts), `crypto-spam` (crypto promotion and money scams), `spam` (spam and bots), `copies` (reposts and near-identical…",
				items: {
					type: 'string',
					enum: ['jobs', 'giveaways', 'crypto-spam', 'spam', 'copies'],
					description:
						"`jobs`: job ads and job seekers' posts; `giveaways`: giveaway and contest entry posts; `crypto-spam`: crypto promotion and money scams;",
				},
			},
			sentiment: {
				type: 'boolean',
				description:
					"Give each new match a sentiment estimate (positive, neutral or negative), for 1 credit per 10 matches given one, on top of each run's maxCreditsPerRun but within monthlyCreditCap when one is set. Only matches given one are charged.",
			},
			lookUpFollowers: {
				type: 'boolean',
				description:
					"Look up followers for top accounts: each run looks up the follower counts of up to 10 of its busiest accounts on YouTube, Threads and Bluesky, whose posts don't carry them, so reach counts them.",
			},
			insights: {
				type: 'object',
				nullable: true,
				additionalProperties: false,
				description:
					'Judge each new match: is it about what the query is about, what is it (a complaint, question, praise, buying, promotion or news), does it need a reply, is it a risk, and up to 3 yes/no questions of your own.',
				properties: {
					about: {
						type: 'string',
						description:
							'What the topic is about, in a few words: the name and what it is, so posts using the word another way can be told apart. For example "Notion, the note-taking app" or "Jaguar, the car brand".',
					},
					questions: {
						type: 'array',
						description:
							'Up to 3 yes/no questions of your own, asked of every post, such as "Does the post mention sizing or fit?". Each post\'s answers come back in `insights.answers`, in this order.',
						items: { type: 'string' },
					},
				},
			},
			spokenVideos: {
				type: 'integer',
				nullable: true,
				description:
					"Find spoken mentions: each run reads the transcripts of up to this many of the YouTube and TikTok videos it found (the most reach first, matched or not, 5 is a good start) and matches the query against what's said.",
			},
			pageCheckPages: {
				type: 'integer',
				nullable: true,
				description:
					"Read the web pages it finds: each run reads up to this many (new pages first, by search rank; 10 is a good start) and confirms the query is in each page's main text.",
			},
			brief: {
				type: 'string',
				nullable: true,
				description:
					'What a relevant match is, in your own words (up to 500 characters), such as "People asking which project management tool to use for a small team.',
			},
			platformSearches: {
				type: 'object',
				nullable: true,
				additionalProperties: false,
				description:
					'Searches each run makes on a platform instead of those planned from the query, by platform (`platformSearches` on `query.search`). Null for none: every platform searched as planned.',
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
			countries: {
				type: 'array',
				description:
					"Countries its runs keep posts from, as two-letter ISO 3166-1 codes such as `GB` (`countries` on `query.search`). Few posts can be placed: X's by the author's profile location, TikTok's by the video's region, Instagram's by a tagged place;",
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
					"With `countries`: `keep`, the default, keeps posts whose country isn't known; `exclude` leaves them out, and with them every post from a platform that gives no country.",
			},
			ownAccounts: {
				type: 'array',
				description:
					'The brand\'s own accounts ("This is us"), as `platform:handle` with the platform as posts name it (`twitter:exampleco`, `youtube:exampleco`; `x:` and `bsky:` are read as `twitter:` and `bluesky:`), at most 50.',
				items: { type: 'string' },
			},
			ownSites: {
				type: 'array',
				description:
					"The brand's own websites, beyond those the query names, as domains (`example.com`, `blog.example.com`), at most 50. A site covers its subdomains. The app counts their pages as the brand's own, not as reviews or mentions.",
				items: { type: 'string' },
			},
			lookBack: {
				type: 'object',
				nullable: true,
				description:
					'Past posts asked for and not loaded yet: the next run searches this far back. Null when none is waiting (`savedQueries.getLookBack` says how far the last one reached).',
				properties: {
					days: { type: 'integer' },
					maxCredits: { type: 'integer' },
					requestedAt: { type: 'string' },
				},
			},
			matchCount: { type: 'integer' },
			exclusionCount: {
				type: 'integer',
				description:
					'Entries on its exclude list (`savedQueries.listExclusions`).',
			},
			competitorOf: {
				type: 'string',
				nullable: true,
				description:
					"The saved query it's a competitor of (its brand), or null. A brand's competitors are those with its id here (`savedQueries.addCompetitors`).",
			},
			creditsWait: {
				type: 'object',
				nullable: true,
				description:
					"Set while it's waiting for credits: its runs are skipped because the balance can't cover `maxCreditsPerRun`. It isn't marked `broken` for this, and it restarts by itself once the balance covers a run;",
				properties: {
					since: {
						type: 'string',
						description:
							"When its runs started being refused because the balance couldn't cover one, ISO 8601.",
					},
					lastRanAt: {
						type: 'string',
						nullable: true,
						description:
							'When its last run that searched finished, ISO 8601; null if none has.',
					},
				},
			},
			createdAt: { type: 'string' },
			updatedAt: { type: 'string' },
		},
	}),
	'savedQueries.Sentiment': () => ({
		type: 'object',
		properties: {
			positive: { type: 'integer' },
			neutral: { type: 'integer' },
			negative: { type: 'integer' },
			none: {
				type: 'integer',
				description:
					"Posts with no sentiment: found while it was off, left out when a run's credits didn't cover them, or where it couldn't be worked out.",
			},
		},
	}),
	'savedQueries.Term': () => ({
		type: 'object',
		properties: {
			term: {
				type: 'string',
				description:
					'A word, in lower case, or a hashtag with its `#`. Filter the posts by it with `q`.',
			},
			posts: { type: 'integer' },
			previous: {
				type: 'integer',
				nullable: true,
				description:
					'Posts that used it in the window before, as long; null for all time.',
			},
			rising: {
				type: 'boolean',
				description:
					"It's used in a clearly larger share of posts than in the window before.",
			},
		},
	}),
};
