// Generated with endpoints/operation-types.ts from Leewou's OpenAPI spec:
// one entry per operation in leewou-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { leewouSchemaEntry } from './openapi-schema';
import { createLeewouOperation as op } from './operations';

export const leewouEndpointsNested = {
	account: {
		get: op('account.get'),
		getBilling: op('account.getBilling'),
		getCredits: op('account.getCredits'),
		getUsage: op('account.getUsage'),
		listRequests: op('account.listRequests'),
	},
	analyses: {
		analyzePurchaseIntent: op('analyses.analyzePurchaseIntent'),
		compareAudiences: op('analyses.compareAudiences'),
		estimateReach: op('analyses.estimateReach'),
		findBrandCollaborations: op('analyses.findBrandCollaborations'),
		findByEmail: op('analyses.findByEmail'),
		getJob: op('analyses.getJob'),
	},
	creators: {
		downloadReport: op('creators.downloadReport'),
		getContacts: op('creators.getContacts'),
		getProfile: op('creators.getProfile'),
		getReport: op('creators.getReport'),
		lookup: op('creators.lookup'),
		search: op('creators.search'),
	},
	dictionaries: {
		listBrands: op('dictionaries.listBrands'),
		listCategories: op('dictionaries.listCategories'),
		listHashtags: op('dictionaries.listHashtags'),
		listInterests: op('dictionaries.listInterests'),
		listLanguages: op('dictionaries.listLanguages'),
		listLocations: op('dictionaries.listLocations'),
		listTopics: op('dictionaries.listTopics'),
	},
	exports: {
		download: op('exports.download'),
		get: op('exports.get'),
		start: op('exports.start'),
	},
	lists: {
		addCreators: op('lists.addCreators'),
		create: op('lists.create'),
		delete: op('lists.delete'),
		get: op('lists.get'),
		list: op('lists.list'),
		listCreators: op('lists.listCreators'),
		removeCreator: op('lists.removeCreator'),
		rename: op('lists.rename'),
	},
	live: {
		getAudio: op('live.getAudio'),
		getHashtag: op('live.getHashtag'),
		getLinkInBio: op('live.getLinkInBio'),
		getPlaylist: op('live.getPlaylist'),
		getPost: op('live.getPost'),
		getSponsors: op('live.getSponsors'),
		getTranscript: op('live.getTranscript'),
		listChannelPlaylists: op('live.listChannelPlaylists'),
		listComments: op('live.listComments'),
		listPosts: op('live.listPosts'),
		listReplies: op('live.listReplies'),
		listTrending: op('live.listTrending'),
		searchAccounts: op('live.searchAccounts'),
	},
	service: {
		getStatus: op('service.getStatus'),
	},
} as const;

export const leewouEndpointSchemas = {
	'account.get': leewouSchemaEntry('account.get'),
	'account.getBilling': leewouSchemaEntry('account.getBilling'),
	'account.getCredits': leewouSchemaEntry('account.getCredits'),
	'account.getUsage': leewouSchemaEntry('account.getUsage'),
	'account.listRequests': leewouSchemaEntry('account.listRequests'),
	'analyses.analyzePurchaseIntent': leewouSchemaEntry(
		'analyses.analyzePurchaseIntent',
	),
	'analyses.compareAudiences': leewouSchemaEntry('analyses.compareAudiences'),
	'analyses.estimateReach': leewouSchemaEntry('analyses.estimateReach'),
	'analyses.findBrandCollaborations': leewouSchemaEntry(
		'analyses.findBrandCollaborations',
	),
	'analyses.findByEmail': leewouSchemaEntry('analyses.findByEmail'),
	'analyses.getJob': leewouSchemaEntry('analyses.getJob'),
	'creators.downloadReport': leewouSchemaEntry('creators.downloadReport'),
	'creators.getContacts': leewouSchemaEntry('creators.getContacts'),
	'creators.getProfile': leewouSchemaEntry('creators.getProfile'),
	'creators.getReport': leewouSchemaEntry('creators.getReport'),
	'creators.lookup': leewouSchemaEntry('creators.lookup'),
	'creators.search': leewouSchemaEntry('creators.search'),
	'dictionaries.listBrands': leewouSchemaEntry('dictionaries.listBrands'),
	'dictionaries.listCategories': leewouSchemaEntry(
		'dictionaries.listCategories',
	),
	'dictionaries.listHashtags': leewouSchemaEntry('dictionaries.listHashtags'),
	'dictionaries.listInterests': leewouSchemaEntry('dictionaries.listInterests'),
	'dictionaries.listLanguages': leewouSchemaEntry('dictionaries.listLanguages'),
	'dictionaries.listLocations': leewouSchemaEntry('dictionaries.listLocations'),
	'dictionaries.listTopics': leewouSchemaEntry('dictionaries.listTopics'),
	'exports.download': leewouSchemaEntry('exports.download'),
	'exports.get': leewouSchemaEntry('exports.get'),
	'exports.start': leewouSchemaEntry('exports.start'),
	'lists.addCreators': leewouSchemaEntry('lists.addCreators'),
	'lists.create': leewouSchemaEntry('lists.create'),
	'lists.delete': leewouSchemaEntry('lists.delete'),
	'lists.get': leewouSchemaEntry('lists.get'),
	'lists.list': leewouSchemaEntry('lists.list'),
	'lists.listCreators': leewouSchemaEntry('lists.listCreators'),
	'lists.removeCreator': leewouSchemaEntry('lists.removeCreator'),
	'lists.rename': leewouSchemaEntry('lists.rename'),
	'live.getAudio': leewouSchemaEntry('live.getAudio'),
	'live.getHashtag': leewouSchemaEntry('live.getHashtag'),
	'live.getLinkInBio': leewouSchemaEntry('live.getLinkInBio'),
	'live.getPlaylist': leewouSchemaEntry('live.getPlaylist'),
	'live.getPost': leewouSchemaEntry('live.getPost'),
	'live.getSponsors': leewouSchemaEntry('live.getSponsors'),
	'live.getTranscript': leewouSchemaEntry('live.getTranscript'),
	'live.listChannelPlaylists': leewouSchemaEntry('live.listChannelPlaylists'),
	'live.listComments': leewouSchemaEntry('live.listComments'),
	'live.listPosts': leewouSchemaEntry('live.listPosts'),
	'live.listReplies': leewouSchemaEntry('live.listReplies'),
	'live.listTrending': leewouSchemaEntry('live.listTrending'),
	'live.searchAccounts': leewouSchemaEntry('live.searchAccounts'),
	'service.getStatus': leewouSchemaEntry('service.getStatus'),
} satisfies RequiredPluginEndpointSchemas<typeof leewouEndpointsNested>;

export const leewouEndpointMeta = {
	'account.get': {
		riskLevel: 'read',
		description:
			'Read the workspace and API-key metadata, the workspace plan and published limits for the key.',
	},
	'account.getBilling': {
		riskLevel: 'read',
		description:
			"How the workspace pays for API calls. For accounts billed monthly (postpaid): your rates, the credit limit, the current billing period's calls, credits and amount (in total and by day), and past invoices with their status. Amounts exclude tax. Free.",
	},
	'account.getCredits': {
		riskLevel: 'read',
		description:
			'Read the available and reserved API credits and grants in the connected workspace.',
	},
	'account.getUsage': {
		riskLevel: 'read',
		description:
			"Requests and credits by day and by endpoint, for any date range up to 400 days, for the whole workspace or one key. Credits come from the billing ledger, so jobs and exports count at their final cost and refunds are taken off. Days are UTC; today's request counts can lag by about 10 seconds. For each request on its own, use GET /v1/account/requests.",
	},
	'account.listRequests': {
		riskLevel: 'read',
		description:
			"Every request made with the workspace's keys, newest first: when, which endpoint, the status and error code, what it cost, how long it took and where it came from. Kept 400 days. Page with `starting_after` (the `next_cursor` of the page before). Free. Continue with the provider cursor. The result includes the source IP and user agent for each request.",
	},
	'analyses.analyzePurchaseIntent': {
		riskLevel: 'destructive',
		description:
			"Reads the comments on a sample of the creator's posts and reports how many show intent to buy (asking for a price, a link, where to buy), their sentiment, and sample comments. Slow by nature: about 5 minutes even for small creators, 10 minutes or more for large ones, so this answers 202 with the job at once (unless you send `Prefer: wait=N`); poll the job every 30 seconds or so. Runs as a job: if it finishes within the wait time (default 30 s; set `Prefer: wait=N` up to 50, or `Prefer: respond-async` to return at once) you get 200 with the result; otherwise 202 with the job, a `Location` header and `Retry-After`, and you poll `GET /v1/jobs/{id}`. The same request from your workspace within the reuse window returns the earlier job instead of running again. Cost: 150 credits.",
	},
	'analyses.compareAudiences': {
		riskLevel: 'destructive',
		description:
			"How much 2 to 10 creators on one platform share their followers: each creator's unique and overlapping share, and the combined reach with shared followers counted once. Use it to avoid paying twice for the same people. Creators without audience data are listed in `skipped`. Usually 2 to 30 seconds. Runs as a job: if it finishes within the wait time (default 30 s; set `Prefer: wait=N` up to 50, or `Prefer: respond-async` to return at once) you get 200 with the result; otherwise 202 with the job, a `Location` header and `Retry-After`, and you poll `GET /v1/jobs/{id}`. The same request from your workspace within the reuse window returns the earlier job instead of running again. Cost: 40 per creator compared (creators without audience data are free) credits.",
	},
	'analyses.estimateReach': {
		riskLevel: 'destructive',
		description:
			'Instagram only. The estimated reach and impressions of one new reel, post or story by this creator, from their recent performance. A model estimate for planning, not a measurement; estimates for the same creator can vary by a few percent from one run to the next. Usually 3 to 10 seconds. Runs as a job: if it finishes within the wait time (default 30 s; set `Prefer: wait=N` up to 50, or `Prefer: respond-async` to return at once) you get 200 with the result; otherwise 202 with the job, a `Location` header and `Retry-After`, and you poll `GET /v1/jobs/{id}`. The same request from your workspace within the reuse window returns the earlier job instead of running again. Cost: 10 credits.',
	},
	'analyses.findBrandCollaborations': {
		riskLevel: 'destructive',
		description:
			"Two directions. With `brand`: recent public posts that tag, hashtag or mention the brand, newest first (a few can be older), and the creators behind them: who is talking about a brand right now. Usually 5 to 60 seconds, a few minutes for very popular brands. With `creator`: the brands in the creator's sponsored posts, from their report (answers like a report: immediately when cached, else in seconds). `ad_disclosure` flags posts whose caption carries #ad, #sponsored and the like. Runs as a job: if it finishes within the wait time (default 30 s; set `Prefer: wait=N` up to 50, or `Prefer: respond-async` to return at once) you get 200 with the result; otherwise 202 with the job, a `Location` header and `Retry-After`, and you poll `GET /v1/jobs/{id}`. The same request from your workspace within the reuse window returns the earlier job instead of running again. Cost: 20 (a brand search that finds no post is free) credits.",
	},
	'analyses.findByEmail': {
		riskLevel: 'destructive',
		description:
			'Reverse lookup: the Instagram, TikTok and YouTube profiles linked to up to 25 email addresses (a contact list, CRM or signup list). One email can match profiles on several platforms. Usually a few seconds. Runs as a job: if it finishes within the wait time (default 30 s; set `Prefer: wait=N` up to 50, or `Prefer: respond-async` to return at once) you get 200 with the result; otherwise 202 with the job, a `Location` header and `Retry-After`, and you poll `GET /v1/jobs/{id}`. The same request from your workspace within the reuse window returns the earlier job instead of running again. Cost: 4 per matched email credits.',
	},
	'analyses.getJob': {
		riskLevel: 'read',
		description:
			'The current state of a job started by one of the analysis endpoints. While `status` is `processing`, poll again after the `Retry-After` seconds. Completed jobs keep their result for 30 days. Only jobs from your own workspace are visible. Recheck a processing job after Retry-After. A finished job has a result or failure code.',
	},
	'creators.downloadReport': {
		riskLevel: 'read',
		description:
			'The creator report as the same branded PDF the app exports (profile, performance, growth, content and the full audience breakdown). Answers the PDF file itself. Takes 5 to 20 seconds; a report not in the index yet is computed first, as for POST /v1/creators/report. Cost: 65 (free if the report was paid for in the last 30 days) credits. The API returns PDF bytes. The report can include private workspace data.',
	},
	'creators.getContacts': {
		riskLevel: 'read',
		description:
			"Public contact details for one creator: emails, phone numbers and other channels (other social profiles, Linktree...). Empty arrays when the creator lists none; a handle that doesn't exist also answers empty arrays, and either way the call costs nothing. Cost: 16 when at least one contact is found, else free credits.",
	},
	'creators.getProfile': {
		riskLevel: 'read',
		description:
			"The creator's current public profile, read live from the platform: name, bio, picture, followers, following, posts, verification, links. Fast (about a second) and light: use it to check a handle, show a creator card or refresh follower counts. Audience and engagement data are in the report. The same profile asked again within 10 minutes is answered from cache (`X-Cache: HIT`). Cost: 2 credits.",
	},
	'creators.getReport': {
		riskLevel: 'read',
		description:
			'Full analytics for one creator: profile, stats, engagement benchmark, growth history, estimated pricing, content (hashtags, mentions, topics, top/recent/sponsored posts), lookalikes, and the audience breakdown of followers and of engagers (likers on Instagram, commenters on YouTube; none on TikTok). Every list is complete. Use `sections` to return less, or `format: "summary"` for a compact digest (a few thousand tokens) made for AI agents. A report fresh in our index answers immediately; otherwise it is computed (usually seconds). A creator analysed for the first time (or being refreshed) answers 503 `data_collecting`: the report takes about 20 minutes, the request starts it, and nothing is charged until it\'s ready; retry after Retry-After. Send `Prefer: respond-async` to get 202 with `status: "preparing"` instead (also free), for clients that treat every 5xx as a failure. What\'s included, by platform (measured over real reports; ✓ = nearly always, ~ = most creators, – = not on this platform): | Section | Instagram | TikTok | YouTube | |---|---|---|---| | stats: followers, posts, likes, comments, engagement rate | ✓ | ✓ | ✓ | | stats: views / reel plays / shares / saves | reel plays, shares | views, shares, saves | views | | engagement_benchmark, growth (7 months), pricing | ✓ | ✓ | ✓ | | pricing.model / pricing.estimated_gmv | – / ~ | ✓ / ~ | ✓ / – | | content_mix, interests, brand_affinity | ✓ | – | – | | hashtags, mentions | ✓ | ✓ | – | | topics, similar_creators | ✓ | ~ | ~ | | posts.top / recent | up to 20 | up to 10 | up to 10 | | posts.sponsored | when any | when any | – | | audience: countries, genders, ages, languages, notable | ✓ | ✓ | ✓ | | audience: credibility, follower types, cities, states, interests, brands, ethnicities | ✓ | – | – | | engagers | likers, ~ | – (null) | commenters: countries, genders, ages, languages, notable | | gender / age_group of the creator | ~ (inferred) | ~ | ~ | Lists can be empty and single values null when a creator has no data for them; the field descriptions below give the detail. A report can come from data collected while an account was public: POST /v1/creators/profile says whether it is private now (`is_private`). Cost: 65 (free again for the same creator for 30 days, PDF included) credits. A preparation response means the report is not ready. Wait the number of seconds in retry_after_seconds before requesting the report again.',
	},
	'creators.lookup': {
		riskLevel: 'read',
		description:
			'Typeahead over the index: creators whose handle or name starts with the query. Useful to pick a seed for `similar_to`.',
	},
	'creators.search': {
		riskLevel: 'destructive',
		description:
			'Find creators on one platform (`platform`) with filters on the creator, their content and their audience. Returns one page of creators and the total number of matches; page through up to 10,000 results. Locations, interests and brands accept ids or names; topics must be tags from the topics endpoint. Rows say how they matched the audience and growth filters (`match`; null when no such filter applies). Best practices 1. Searching by words: put them in `filters.content.keywords`. Keywords reach every creator who has used the words in a caption, and the default sort (keyword relevance) puts the creators who post about them most at the top, so the first pages are the strongest. Add `filters.creator.followers.min` (e.g. 10000) to skip very small accounts, and raise it (e.g. 50000) for bigger creators in the niche while keeping that sort. `sort.by: followers` ranks every account that has mentioned the words, so large general pages (news, entertainment) lead: use it when reach matters more than focus. 2. Topics: start with one broad tag from `GET /v1/dictionaries/topics`, then narrow with bio, location or hashtags. Several tags blend into one narrower topic. 3. Outside English-speaking markets, use the local language for topics and words: in France, `voyage` finds far more travel creators than `travel`. 4. For who someone is (dentist, mum, runner, UGC creator), `filters.creator.bio` is the most precise filter. 5. Search the creator\'s niche, not your product: for a protein powder, look for fitness creators. 6. Hashtags, caption keywords and interests cast a wide net: good for sizing a market. For a shortlist, rely on topics and bio. 7. Micro and mid-size creators: a page sorted by followers starts at the top of the range, so set `followers.max` (e.g. 150000) with an `engagement_rate.min`, or search one follower band at a time. In small markets, keep the follower floor low (1,000 to 5,000). 8. Leave brand pages out on Instagram with `filters.creator.account_types: ["personal", "creator"]`. 9. Creators for a country\'s audience: use `filters.audience.locations`, e.g. `[{"location": "United Kingdom", "min_share": 0.3}]`. YouTube audiences are spread wider, so 0.2 to 0.3 suits it. Audience filters read the creator\'s followers; set `filters.audience.source` to `followers_or_engagers` to also match creators whose likers (Instagram) or commenters (YouTube) pass, which finds more. 10. `filters.creator.locations` is where the creator says they are based. On YouTube it is the country the channel owner set, so it also returns channels set to that country that post for audiences elsewhere. Add `audience.locations` when the audience matters. 11. Engagement rate is per follower on Instagram and per view on TikTok and YouTube: compare it within one platform. 12. Lookalikes: seed `similar_to` with a well-known creator, or with a brand\'s own paid creators (find them with `POST /v1/brands/collaborations`). 13. Shortlist with search, decide with `POST /v1/creators/report`: it holds the complete audience breakdown, credibility and sponsored posts. Cost: 1 per creator returned (an empty page is free) credits.',
	},
	'dictionaries.listBrands': {
		riskLevel: 'read',
		description:
			'Brands by name, with the ids filters.creator.brands and sponsored_brands accept (Instagram).',
	},
	'dictionaries.listCategories': {
		riskLevel: 'read',
		description:
			'Instagram account categories (the label under a profile\'s name, like "Fitness Trainer" or "Makeup Artist") containing a word, for filters.creator.category. Without a query, the most common ones.',
	},
	'dictionaries.listHashtags': {
		riskLevel: 'read',
		description:
			"Hashtags close to a word, most literal match first (exact, then starting with it, then containing it), for filters.content.hashtags and exclude_hashtags: the same suggestions as the app's Hashtags filter. Instagram and TikTok (YouTube search has no hashtag filter: use content.keywords or topics).",
	},
	'dictionaries.listInterests': {
		riskLevel: 'read',
		description:
			'The interest categories used by filters.creator.interests and filters.audience.interests (Instagram).',
	},
	'dictionaries.listLanguages': {
		riskLevel: 'read',
		description:
			'Languages creators post in on this platform, most common first, with their ISO 639-1 codes.',
	},
	'dictionaries.listLocations': {
		riskLevel: 'read',
		description:
			'Countries, regions and cities by name, with the ids search accepts. TikTok and YouTube match countries only, so only countries are returned there.',
	},
	'dictionaries.listTopics': {
		riskLevel: 'read',
		description:
			'Topic tags close to a word, for filters.content.topics. Vocabularies differ per platform ("beauty" exists on Instagram but not on TikTok), so look tags up on the platform you search.',
	},
	'exports.download': {
		riskLevel: 'read',
		description:
			"The export file (CSV or Excel) of a completed export, while it hasn't expired (`export_expired`). Read the completed file through the same workspace key. The API returns CSV or Excel bytes.",
	},
	'exports.get': {
		riskLevel: 'read',
		description:
			"An export's progress; `download_url` once it is completed. Check progress by export ID and call exports.download only once the export is completed.",
	},
	'exports.start': {
		riskLevel: 'destructive',
		description:
			"Start a CSV or Excel export of a list: each creator's profile and metrics, labels, status and notes, and the emails your workspace has for them (unlocked or added in the app: the Email column is empty otherwise), the same file the app exports. Social profile columns (Instagram, YouTube, TikTok, X, Linktree…) come with the audience columns. For a creator's public contact details use POST /v1/creators/contacts. Poll GET /v1/lists/{listId}/exports/{exportId} until `status` is `completed`, then download `download_url`. Audience columns are optional (up to 50 creators). Paid in API credits when the export finishes: 2 per creator, plus 80 per creator with audience columns unless you paid for that creator's report in the last 30 days. The most it can cost is held when it starts (`insufficient_credits` if your balance can't cover it); a failed export costs nothing. Cost: 2 per creator exported, plus 65 per creator with audience columns (free for creators whose report you paid for in the last 30 days); charged when the export finishes, nothing if it fails credits.",
	},
	'lists.addCreators': {
		riskLevel: 'destructive',
		description:
			"Add up to 50 creators by handle or profile link. Each is looked up on its platform first; creators already in the list, on another platform than the list's, or not found come back in `skipped` with the reason.",
	},
	'lists.create': {
		riskLevel: 'write',
		description:
			'A new creator list in your workspace. Names are unique per workspace; the plan limits how many lists a workspace has (`limit_reached`).',
	},
	'lists.delete': {
		riskLevel: 'destructive',
		description:
			"Delete a list (for everyone in the workspace, app included). Its creators leave the workspace's All Creators view unless they are in another list; their status, labels and notes are kept and come back if they are saved to a list again. Exports made from the list stay downloadable until they expire.",
	},
	'lists.get': {
		riskLevel: 'read',
		description:
			'Get a list for the connected workspace and return the documented API result.',
	},
	'lists.list': {
		riskLevel: 'read',
		description:
			"Your workspace's creator lists (the same as in the app), newest first.",
	},
	'lists.listCreators': {
		riskLevel: 'read',
		description:
			'The creators in a list with the details saved in the app: profile snapshot, outreach status, labels, notes, and unlocked or added emails.',
	},
	'lists.removeCreator': {
		riskLevel: 'destructive',
		description:
			"Remove one entry (its `id` from the list's creators). Like deleting a list, a creator in no other list leaves All Creators, keeping its status, labels and notes for when it is saved again.",
	},
	'lists.rename': {
		riskLevel: 'write',
		description: "Change a list's name or description.",
	},
	'live.getAudio': {
		riskLevel: 'destructive',
		description:
			"A sound's details and the posts that use it (Instagram reels audio, TikTok music), from the sound's link or id. Cost: 2 credits.",
	},
	'live.getHashtag': {
		riskLevel: 'destructive',
		description:
			'Recent public posts using a hashtag on Instagram, TikTok or YouTube. To find hashtags themselves, use GET /v1/dictionaries/hashtags. Later pages can repeat a few posts from earlier ones: dedupe on `id`. Cost: 2 credits.',
	},
	'live.getLinkInBio': {
		riskLevel: 'read',
		description:
			"A creator's Linktree, Komi, Pillar, lnk.bio or Linkme page, read in one shape: emails, phone numbers, social accounts (with handles you can pass to the creator endpoints), and the other links and products on the page. Find the page in a profile's `links` (POST /v1/creators/profile) or contacts. Cost: 2 credits.",
	},
	'live.getPlaylist': {
		riskLevel: 'destructive',
		description:
			"The videos in a YouTube playlist, with the playlist's title, owner and size on the first page. Cost: 2 credits.",
	},
	'live.getPost': {
		riskLevel: 'read',
		description:
			'A single post, reel, video or short from its link, with fresh stats, media, caption and (for videos) a download link when the platform exposes one. Cost: 2 credits.',
	},
	'live.getSponsors': {
		riskLevel: 'read',
		description:
			"Whether a YouTube video or Short declares a paid promotion (YouTube's own label), and which brands it appears to promote, inferred from the description, its links, promo codes and what is said, each with a confidence and the evidence. Can take up to 50 seconds on long videos (the transcript is checked). Cost: 4 credits.",
	},
	'live.getTranscript': {
		riskLevel: 'read',
		description:
			'What is said in a video, reel or short, as text and as timed lines when available. 404 `not_found` when a video has no speech or captions. Cost: 4 credits.',
	},
	'live.listChannelPlaylists': {
		riskLevel: 'destructive',
		description:
			"The playlists on a YouTube channel's Playlists tab: title, link, thumbnail and number of videos. Read a playlist's videos with POST /v1/live/playlist. Cost: 2 credits.",
	},
	'live.listComments': {
		riskLevel: 'destructive',
		description:
			"Comments on a post, reel, video or short. Order: `top` (the platform's ranking) or `newest`; by default newest on Instagram, top on TikTok and YouTube. `sort` in the answer says which order you got, and later pages keep it. Each comment carries `replies_ref` to read its replies. A platform's top order can change between calls. Cost: 2 credits.",
	},
	'live.listPosts': {
		riskLevel: 'destructive',
		description:
			"The creator's latest posts, read live: Instagram posts, reels, tagged posts or stories; TikTok videos; YouTube videos, shorts or lives. Every post comes with its stats, media and caption. Page sizes vary with the platform and type (1 to about 50 posts): follow `next_cursor`. An empty page still costs its credits. Cost: 2 credits.",
	},
	'live.listReplies': {
		riskLevel: 'destructive',
		description:
			"Replies to one comment: pass the comment's `replies_ref` (all platforms), or the post `url` with `comment_id` (Instagram, TikTok). Cost: 2 credits.",
	},
	'live.listTrending': {
		riskLevel: 'destructive',
		description:
			'What is popular right now. TikTok: the For You feed read from a country (`region`, default US). Instagram: popular reels from the last 7 days, most played first. YouTube: trending Shorts. Each call returns a fresh batch of about 12 (Instagram, TikTok) or 48 (YouTube Shorts) posts that can overlap with the last one; there are no further pages. Cost: 2 credits.',
	},
	'live.searchAccounts': {
		riskLevel: 'destructive',
		description:
			"Accounts matching a name or keyword, live from the platform's own search (YouTube: channels). For filtered creator discovery use POST /v1/creators/search. Cost: 2 credits.",
	},
	'service.getStatus': {
		riskLevel: 'read',
		description: 'Check whether Leewou reports its API as operational.',
	},
} as const satisfies RequiredPluginEndpointMeta<typeof leewouEndpointsNested>;
