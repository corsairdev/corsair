// Generated from https://www.socialfetch.dev/openapi.json. Edit the generator, not this file.
import type { AccountInputs, AccountOutputs } from './types/account';
import type { AirbnbInputs, AirbnbOutputs } from './types/airbnb';
import type { AmazonInputs, AmazonOutputs } from './types/amazon';
import type {
	AppleAppStoreInputs,
	AppleAppStoreOutputs,
} from './types/apple-app-store';
import type { AppleMusicInputs, AppleMusicOutputs } from './types/apple-music';
import type { BehanceInputs, BehanceOutputs } from './types/behance';
import type { BingInputs, BingOutputs } from './types/bing';
import type { BlueskyInputs, BlueskyOutputs } from './types/bluesky';
import type { BookingInputs, BookingOutputs } from './types/booking';
import type { CompositesInputs, CompositesOutputs } from './types/composites';
import type { CosmosInputs, CosmosOutputs } from './types/cosmos';
import type {
	DailymotionInputs,
	DailymotionOutputs,
} from './types/dailymotion';
import type { DeezerInputs, DeezerOutputs } from './types/deezer';
import type { DevToInputs, DevToOutputs } from './types/dev-to';
import type { DiscordInputs, DiscordOutputs } from './types/discord';
import type { DouyinInputs, DouyinOutputs } from './types/douyin';
import type { DribbbleInputs, DribbbleOutputs } from './types/dribbble';
import type { DuckDuckGoInputs, DuckDuckGoOutputs } from './types/duck-duck-go';
import type { EconomyInputs, EconomyOutputs } from './types/economy';
import type { EtsyInputs, EtsyOutputs } from './types/etsy';
import type { FacebookInputs, FacebookOutputs } from './types/facebook';
import type { FandomInputs, FandomOutputs } from './types/fandom';
import type { FlickrInputs, FlickrOutputs } from './types/flickr';
import type { G2Inputs, G2Outputs } from './types/g2';
import type { GabInputs, GabOutputs } from './types/gab';
import type { GithubInputs, GithubOutputs } from './types/github';
import type { GoodreadsInputs, GoodreadsOutputs } from './types/goodreads';
import type { GoogleInputs, GoogleOutputs } from './types/google';
import type { GoogleMapsInputs, GoogleMapsOutputs } from './types/google-maps';
import type { GoogleNewsInputs, GoogleNewsOutputs } from './types/google-news';
import type { GooglePlayInputs, GooglePlayOutputs } from './types/google-play';
import type {
	GoogleShoppingInputs,
	GoogleShoppingOutputs,
} from './types/google-shopping';
import type {
	GoogleTrendsInputs,
	GoogleTrendsOutputs,
} from './types/google-trends';
import type { GumroadInputs, GumroadOutputs } from './types/gumroad';
import type { GumtreeInputs, GumtreeOutputs } from './types/gumtree';
import type { HackerNewsInputs, HackerNewsOutputs } from './types/hacker-news';
import type { HmInputs, HmOutputs } from './types/hm';
import type { HomeDepotInputs, HomeDepotOutputs } from './types/home-depot';
import type {
	HuggingFaceInputs,
	HuggingFaceOutputs,
} from './types/hugging-face';
import type { InstagramInputs, InstagramOutputs } from './types/instagram';
import type { JobsInputs, JobsOutputs } from './types/jobs';
import type { KickInputs, KickOutputs } from './types/kick';
import type { KlarnaInputs, KlarnaOutputs } from './types/klarna';
import type { KoFiInputs, KoFiOutputs } from './types/ko-fi';
import type { KohlsInputs, KohlsOutputs } from './types/kohls';
import type { KomiInputs, KomiOutputs } from './types/komi';
import type { KwaiInputs, KwaiOutputs } from './types/kwai';
import type { LemmyInputs, LemmyOutputs } from './types/lemmy';
import type { LetterboxdInputs, LetterboxdOutputs } from './types/letterboxd';
import type { LinkedinInputs, LinkedinOutputs } from './types/linkedin';
import type {
	LinkedinDataInputs,
	LinkedinDataOutputs,
} from './types/linkedin-data';
import type { LinkmeInputs, LinkmeOutputs } from './types/linkme';
import type { LinktreeInputs, LinktreeOutputs } from './types/linktree';
import type { LnkBioInputs, LnkBioOutputs } from './types/lnk-bio';
import type { MastodonInputs, MastodonOutputs } from './types/mastodon';
import type { MediumInputs, MediumOutputs } from './types/medium';
import type { MonitorsInputs, MonitorsOutputs } from './types/monitors';
import type {
	MyAnimeListInputs,
	MyAnimeListOutputs,
} from './types/my-anime-list';
import type { NaverInputs, NaverOutputs } from './types/naver';
import type { NpmInputs, NpmOutputs } from './types/npm';
import type { PillarInputs, PillarOutputs } from './types/pillar';
import type { PinterestInputs, PinterestOutputs } from './types/pinterest';
import type { PolymarketInputs, PolymarketOutputs } from './types/polymarket';
import type {
	ProductHuntInputs,
	ProductHuntOutputs,
} from './types/product-hunt';
import type { QueryInputs, QueryOutputs } from './types/query';
import type { RedditInputs, RedditOutputs } from './types/reddit';
import type { RumbleInputs, RumbleOutputs } from './types/rumble';
import type {
	SavedQueriesInputs,
	SavedQueriesOutputs,
} from './types/saved-queries';
import type { SephoraInputs, SephoraOutputs } from './types/sephora';
import type { ShopifyInputs, ShopifyOutputs } from './types/shopify';
import type { SnapchatInputs, SnapchatOutputs } from './types/snapchat';
import type { SoundCloudInputs, SoundCloudOutputs } from './types/sound-cloud';
import type { SpotifyInputs, SpotifyOutputs } from './types/spotify';
import type {
	StackOverflowInputs,
	StackOverflowOutputs,
} from './types/stack-overflow';
import type { StanStoreInputs, StanStoreOutputs } from './types/stan-store';
import type { SteamInputs, SteamOutputs } from './types/steam';
import type { SubstackInputs, SubstackOutputs } from './types/substack';
import type { TelegramInputs, TelegramOutputs } from './types/telegram';
import type { ThreadsInputs, ThreadsOutputs } from './types/threads';
import type { TiktokInputs, TiktokOutputs } from './types/tiktok';
import type {
	TripadvisorInputs,
	TripadvisorOutputs,
} from './types/tripadvisor';
import type { TrustpilotInputs, TrustpilotOutputs } from './types/trustpilot';
import type {
	TruthSocialInputs,
	TruthSocialOutputs,
} from './types/truth-social';
import type { TwitchInputs, TwitchOutputs } from './types/twitch';
import type { TwitterInputs, TwitterOutputs } from './types/twitter';
import type { VimeoInputs, VimeoOutputs } from './types/vimeo';
import type { WalmartInputs, WalmartOutputs } from './types/walmart';
import type { WebInputs, WebOutputs } from './types/web';
import type {
	WebhookDeliveriesInputs,
	WebhookDeliveriesOutputs,
} from './types/webhook-deliveries';
import type {
	WebhookEndpointsInputs,
	WebhookEndpointsOutputs,
} from './types/webhook-endpoints';
import type { WeiboInputs, WeiboOutputs } from './types/weibo';
import type { WikipediaInputs, WikipediaOutputs } from './types/wikipedia';
import type {
	XiaohongshuInputs,
	XiaohongshuOutputs,
} from './types/xiaohongshu';
import type { XingInputs, XingOutputs } from './types/xing';
import type {
	YahooFinanceInputs,
	YahooFinanceOutputs,
} from './types/yahoo-finance';
import type { YelpInputs, YelpOutputs } from './types/yelp';
import type { YoutubeInputs, YoutubeOutputs } from './types/youtube';
export type SocialfetchEndpointInputs = AccountInputs &
	AirbnbInputs &
	AmazonInputs &
	AppleAppStoreInputs &
	AppleMusicInputs &
	BehanceInputs &
	BingInputs &
	BlueskyInputs &
	BookingInputs &
	CompositesInputs &
	CosmosInputs &
	DailymotionInputs &
	DeezerInputs &
	DevToInputs &
	DiscordInputs &
	DouyinInputs &
	DribbbleInputs &
	DuckDuckGoInputs &
	EconomyInputs &
	EtsyInputs &
	FacebookInputs &
	FandomInputs &
	FlickrInputs &
	G2Inputs &
	GabInputs &
	GithubInputs &
	GoodreadsInputs &
	GoogleInputs &
	GoogleMapsInputs &
	GoogleNewsInputs &
	GooglePlayInputs &
	GoogleShoppingInputs &
	GoogleTrendsInputs &
	GumroadInputs &
	GumtreeInputs &
	HackerNewsInputs &
	HmInputs &
	HomeDepotInputs &
	HuggingFaceInputs &
	InstagramInputs &
	JobsInputs &
	KickInputs &
	KlarnaInputs &
	KoFiInputs &
	KohlsInputs &
	KomiInputs &
	KwaiInputs &
	LemmyInputs &
	LetterboxdInputs &
	LinkedinInputs &
	LinkedinDataInputs &
	LinkmeInputs &
	LinktreeInputs &
	LnkBioInputs &
	MastodonInputs &
	MediumInputs &
	MonitorsInputs &
	MyAnimeListInputs &
	NaverInputs &
	NpmInputs &
	PillarInputs &
	PinterestInputs &
	PolymarketInputs &
	ProductHuntInputs &
	QueryInputs &
	RedditInputs &
	RumbleInputs &
	SavedQueriesInputs &
	SephoraInputs &
	ShopifyInputs &
	SnapchatInputs &
	SoundCloudInputs &
	SpotifyInputs &
	StackOverflowInputs &
	StanStoreInputs &
	SteamInputs &
	SubstackInputs &
	TelegramInputs &
	ThreadsInputs &
	TiktokInputs &
	TripadvisorInputs &
	TrustpilotInputs &
	TruthSocialInputs &
	TwitchInputs &
	TwitterInputs &
	VimeoInputs &
	WalmartInputs &
	WebInputs &
	WebhookDeliveriesInputs &
	WebhookEndpointsInputs &
	WeiboInputs &
	WikipediaInputs &
	XiaohongshuInputs &
	XingInputs &
	YahooFinanceInputs &
	YelpInputs &
	YoutubeInputs;
export type SocialfetchEndpointOutputs = AccountOutputs &
	AirbnbOutputs &
	AmazonOutputs &
	AppleAppStoreOutputs &
	AppleMusicOutputs &
	BehanceOutputs &
	BingOutputs &
	BlueskyOutputs &
	BookingOutputs &
	CompositesOutputs &
	CosmosOutputs &
	DailymotionOutputs &
	DeezerOutputs &
	DevToOutputs &
	DiscordOutputs &
	DouyinOutputs &
	DribbbleOutputs &
	DuckDuckGoOutputs &
	EconomyOutputs &
	EtsyOutputs &
	FacebookOutputs &
	FandomOutputs &
	FlickrOutputs &
	G2Outputs &
	GabOutputs &
	GithubOutputs &
	GoodreadsOutputs &
	GoogleOutputs &
	GoogleMapsOutputs &
	GoogleNewsOutputs &
	GooglePlayOutputs &
	GoogleShoppingOutputs &
	GoogleTrendsOutputs &
	GumroadOutputs &
	GumtreeOutputs &
	HackerNewsOutputs &
	HmOutputs &
	HomeDepotOutputs &
	HuggingFaceOutputs &
	InstagramOutputs &
	JobsOutputs &
	KickOutputs &
	KlarnaOutputs &
	KoFiOutputs &
	KohlsOutputs &
	KomiOutputs &
	KwaiOutputs &
	LemmyOutputs &
	LetterboxdOutputs &
	LinkedinOutputs &
	LinkedinDataOutputs &
	LinkmeOutputs &
	LinktreeOutputs &
	LnkBioOutputs &
	MastodonOutputs &
	MediumOutputs &
	MonitorsOutputs &
	MyAnimeListOutputs &
	NaverOutputs &
	NpmOutputs &
	PillarOutputs &
	PinterestOutputs &
	PolymarketOutputs &
	ProductHuntOutputs &
	QueryOutputs &
	RedditOutputs &
	RumbleOutputs &
	SavedQueriesOutputs &
	SephoraOutputs &
	ShopifyOutputs &
	SnapchatOutputs &
	SoundCloudOutputs &
	SpotifyOutputs &
	StackOverflowOutputs &
	StanStoreOutputs &
	SteamOutputs &
	SubstackOutputs &
	TelegramOutputs &
	ThreadsOutputs &
	TiktokOutputs &
	TripadvisorOutputs &
	TrustpilotOutputs &
	TruthSocialOutputs &
	TwitchOutputs &
	TwitterOutputs &
	VimeoOutputs &
	WalmartOutputs &
	WebOutputs &
	WebhookDeliveriesOutputs &
	WebhookEndpointsOutputs &
	WeiboOutputs &
	WikipediaOutputs &
	XiaohongshuOutputs &
	XingOutputs &
	YahooFinanceOutputs &
	YelpOutputs &
	YoutubeOutputs;
export type SocialfetchOperationId = keyof SocialfetchEndpointInputs;
