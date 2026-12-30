// Generated from https://www.socialfetch.dev/openapi.json. Edit the generator, not this file.
// `unknown`: see the note in data/. manifest.ts gives each entry its type.
import { accountDefinitions, accountOperations } from './data/account';
import { airbnbDefinitions, airbnbOperations } from './data/airbnb';
import { amazonDefinitions, amazonOperations } from './data/amazon';
import {
	appleAppStoreDefinitions,
	appleAppStoreOperations,
} from './data/apple-app-store';
import {
	appleMusicDefinitions,
	appleMusicOperations,
} from './data/apple-music';
import { behanceDefinitions, behanceOperations } from './data/behance';
import { bingDefinitions, bingOperations } from './data/bing';
import { blueskyDefinitions, blueskyOperations } from './data/bluesky';
import { bookingDefinitions, bookingOperations } from './data/booking';
import { compositesDefinitions, compositesOperations } from './data/composites';
import { cosmosDefinitions, cosmosOperations } from './data/cosmos';
import {
	dailymotionDefinitions,
	dailymotionOperations,
} from './data/dailymotion';
import { deezerDefinitions, deezerOperations } from './data/deezer';
import { devToDefinitions, devToOperations } from './data/dev-to';
import { discordDefinitions, discordOperations } from './data/discord';
import { douyinDefinitions, douyinOperations } from './data/douyin';
import { dribbbleDefinitions, dribbbleOperations } from './data/dribbble';
import {
	duckDuckGoDefinitions,
	duckDuckGoOperations,
} from './data/duck-duck-go';
import { economyDefinitions, economyOperations } from './data/economy';
import { etsyDefinitions, etsyOperations } from './data/etsy';
import { facebookDefinitions, facebookOperations } from './data/facebook';
import { fandomDefinitions, fandomOperations } from './data/fandom';
import { flickrDefinitions, flickrOperations } from './data/flickr';
import { g2Definitions, g2Operations } from './data/g2';
import { gabDefinitions, gabOperations } from './data/gab';
import { githubDefinitions, githubOperations } from './data/github';
import { goodreadsDefinitions, goodreadsOperations } from './data/goodreads';
import { googleDefinitions, googleOperations } from './data/google';
import {
	googleMapsDefinitions,
	googleMapsOperations,
} from './data/google-maps';
import {
	googleNewsDefinitions,
	googleNewsOperations,
} from './data/google-news';
import {
	googlePlayDefinitions,
	googlePlayOperations,
} from './data/google-play';
import {
	googleShoppingDefinitions,
	googleShoppingOperations,
} from './data/google-shopping';
import {
	googleTrendsDefinitions,
	googleTrendsOperations,
} from './data/google-trends';
import { gumroadDefinitions, gumroadOperations } from './data/gumroad';
import { gumtreeDefinitions, gumtreeOperations } from './data/gumtree';
import {
	hackerNewsDefinitions,
	hackerNewsOperations,
} from './data/hacker-news';
import { hmDefinitions, hmOperations } from './data/hm';
import { homeDepotDefinitions, homeDepotOperations } from './data/home-depot';
import {
	huggingFaceDefinitions,
	huggingFaceOperations,
} from './data/hugging-face';
import { instagramDefinitions, instagramOperations } from './data/instagram';
import { jobsDefinitions, jobsOperations } from './data/jobs';
import { kickDefinitions, kickOperations } from './data/kick';
import { klarnaDefinitions, klarnaOperations } from './data/klarna';
import { koFiDefinitions, koFiOperations } from './data/ko-fi';
import { kohlsDefinitions, kohlsOperations } from './data/kohls';
import { komiDefinitions, komiOperations } from './data/komi';
import { kwaiDefinitions, kwaiOperations } from './data/kwai';
import { lemmyDefinitions, lemmyOperations } from './data/lemmy';
import { letterboxdDefinitions, letterboxdOperations } from './data/letterboxd';
import { linkedinDefinitions, linkedinOperations } from './data/linkedin';
import {
	linkedinDataDefinitions,
	linkedinDataOperations,
} from './data/linkedin-data';
import { linkmeDefinitions, linkmeOperations } from './data/linkme';
import { linktreeDefinitions, linktreeOperations } from './data/linktree';
import { lnkBioDefinitions, lnkBioOperations } from './data/lnk-bio';
import { mastodonDefinitions, mastodonOperations } from './data/mastodon';
import { mediumDefinitions, mediumOperations } from './data/medium';
import { monitorsDefinitions, monitorsOperations } from './data/monitors';
import {
	myAnimeListDefinitions,
	myAnimeListOperations,
} from './data/my-anime-list';
import { naverDefinitions, naverOperations } from './data/naver';
import { npmDefinitions, npmOperations } from './data/npm';
import { pillarDefinitions, pillarOperations } from './data/pillar';
import { pinterestDefinitions, pinterestOperations } from './data/pinterest';
import { polymarketDefinitions, polymarketOperations } from './data/polymarket';
import {
	productHuntDefinitions,
	productHuntOperations,
} from './data/product-hunt';
import { queryDefinitions, queryOperations } from './data/query';
import { redditDefinitions, redditOperations } from './data/reddit';
import { rumbleDefinitions, rumbleOperations } from './data/rumble';
import {
	savedQueriesDefinitions,
	savedQueriesOperations,
} from './data/saved-queries';
import { sephoraDefinitions, sephoraOperations } from './data/sephora';
import { shopifyDefinitions, shopifyOperations } from './data/shopify';
import { snapchatDefinitions, snapchatOperations } from './data/snapchat';
import {
	soundCloudDefinitions,
	soundCloudOperations,
} from './data/sound-cloud';
import { spotifyDefinitions, spotifyOperations } from './data/spotify';
import {
	stackOverflowDefinitions,
	stackOverflowOperations,
} from './data/stack-overflow';
import { stanStoreDefinitions, stanStoreOperations } from './data/stan-store';
import { steamDefinitions, steamOperations } from './data/steam';
import { substackDefinitions, substackOperations } from './data/substack';
import { telegramDefinitions, telegramOperations } from './data/telegram';
import { threadsDefinitions, threadsOperations } from './data/threads';
import { tiktokDefinitions, tiktokOperations } from './data/tiktok';
import {
	tripadvisorDefinitions,
	tripadvisorOperations,
} from './data/tripadvisor';
import { trustpilotDefinitions, trustpilotOperations } from './data/trustpilot';
import {
	truthSocialDefinitions,
	truthSocialOperations,
} from './data/truth-social';
import { twitchDefinitions, twitchOperations } from './data/twitch';
import { twitterDefinitions, twitterOperations } from './data/twitter';
import { vimeoDefinitions, vimeoOperations } from './data/vimeo';
import { walmartDefinitions, walmartOperations } from './data/walmart';
import { webDefinitions, webOperations } from './data/web';
import {
	webhookDeliveriesDefinitions,
	webhookDeliveriesOperations,
} from './data/webhook-deliveries';
import {
	webhookEndpointsDefinitions,
	webhookEndpointsOperations,
} from './data/webhook-endpoints';
import { weiboDefinitions, weiboOperations } from './data/weibo';
import { wikipediaDefinitions, wikipediaOperations } from './data/wikipedia';
import {
	xiaohongshuDefinitions,
	xiaohongshuOperations,
} from './data/xiaohongshu';
import { xingDefinitions, xingOperations } from './data/xing';
import {
	yahooFinanceDefinitions,
	yahooFinanceOperations,
} from './data/yahoo-finance';
import { yelpDefinitions, yelpOperations } from './data/yelp';
import { youtubeDefinitions, youtubeOperations } from './data/youtube';
export const operationData: Record<string, () => unknown> = {
	...accountOperations,
	...airbnbOperations,
	...amazonOperations,
	...appleAppStoreOperations,
	...appleMusicOperations,
	...behanceOperations,
	...bingOperations,
	...blueskyOperations,
	...bookingOperations,
	...compositesOperations,
	...cosmosOperations,
	...dailymotionOperations,
	...deezerOperations,
	...devToOperations,
	...discordOperations,
	...douyinOperations,
	...dribbbleOperations,
	...duckDuckGoOperations,
	...economyOperations,
	...etsyOperations,
	...facebookOperations,
	...fandomOperations,
	...flickrOperations,
	...g2Operations,
	...gabOperations,
	...githubOperations,
	...goodreadsOperations,
	...googleOperations,
	...googleMapsOperations,
	...googleNewsOperations,
	...googlePlayOperations,
	...googleShoppingOperations,
	...googleTrendsOperations,
	...gumroadOperations,
	...gumtreeOperations,
	...hackerNewsOperations,
	...hmOperations,
	...homeDepotOperations,
	...huggingFaceOperations,
	...instagramOperations,
	...jobsOperations,
	...kickOperations,
	...klarnaOperations,
	...koFiOperations,
	...kohlsOperations,
	...komiOperations,
	...kwaiOperations,
	...lemmyOperations,
	...letterboxdOperations,
	...linkedinOperations,
	...linkedinDataOperations,
	...linkmeOperations,
	...linktreeOperations,
	...lnkBioOperations,
	...mastodonOperations,
	...mediumOperations,
	...monitorsOperations,
	...myAnimeListOperations,
	...naverOperations,
	...npmOperations,
	...pillarOperations,
	...pinterestOperations,
	...polymarketOperations,
	...productHuntOperations,
	...queryOperations,
	...redditOperations,
	...rumbleOperations,
	...savedQueriesOperations,
	...sephoraOperations,
	...shopifyOperations,
	...snapchatOperations,
	...soundCloudOperations,
	...spotifyOperations,
	...stackOverflowOperations,
	...stanStoreOperations,
	...steamOperations,
	...substackOperations,
	...telegramOperations,
	...threadsOperations,
	...tiktokOperations,
	...tripadvisorOperations,
	...trustpilotOperations,
	...truthSocialOperations,
	...twitchOperations,
	...twitterOperations,
	...vimeoOperations,
	...walmartOperations,
	...webOperations,
	...webhookDeliveriesOperations,
	...webhookEndpointsOperations,
	...weiboOperations,
	...wikipediaOperations,
	...xiaohongshuOperations,
	...xingOperations,
	...yahooFinanceOperations,
	...yelpOperations,
	...youtubeOperations,
};
export const definitionData: Record<string, () => unknown> = {
	...accountDefinitions,
	...airbnbDefinitions,
	...amazonDefinitions,
	...appleAppStoreDefinitions,
	...appleMusicDefinitions,
	...behanceDefinitions,
	...bingDefinitions,
	...blueskyDefinitions,
	...bookingDefinitions,
	...compositesDefinitions,
	...cosmosDefinitions,
	...dailymotionDefinitions,
	...deezerDefinitions,
	...devToDefinitions,
	...discordDefinitions,
	...douyinDefinitions,
	...dribbbleDefinitions,
	...duckDuckGoDefinitions,
	...economyDefinitions,
	...etsyDefinitions,
	...facebookDefinitions,
	...fandomDefinitions,
	...flickrDefinitions,
	...g2Definitions,
	...gabDefinitions,
	...githubDefinitions,
	...goodreadsDefinitions,
	...googleDefinitions,
	...googleMapsDefinitions,
	...googleNewsDefinitions,
	...googlePlayDefinitions,
	...googleShoppingDefinitions,
	...googleTrendsDefinitions,
	...gumroadDefinitions,
	...gumtreeDefinitions,
	...hackerNewsDefinitions,
	...hmDefinitions,
	...homeDepotDefinitions,
	...huggingFaceDefinitions,
	...instagramDefinitions,
	...jobsDefinitions,
	...kickDefinitions,
	...klarnaDefinitions,
	...koFiDefinitions,
	...kohlsDefinitions,
	...komiDefinitions,
	...kwaiDefinitions,
	...lemmyDefinitions,
	...letterboxdDefinitions,
	...linkedinDefinitions,
	...linkedinDataDefinitions,
	...linkmeDefinitions,
	...linktreeDefinitions,
	...lnkBioDefinitions,
	...mastodonDefinitions,
	...mediumDefinitions,
	...monitorsDefinitions,
	...myAnimeListDefinitions,
	...naverDefinitions,
	...npmDefinitions,
	...pillarDefinitions,
	...pinterestDefinitions,
	...polymarketDefinitions,
	...productHuntDefinitions,
	...queryDefinitions,
	...redditDefinitions,
	...rumbleDefinitions,
	...savedQueriesDefinitions,
	...sephoraDefinitions,
	...shopifyDefinitions,
	...snapchatDefinitions,
	...soundCloudDefinitions,
	...spotifyDefinitions,
	...stackOverflowDefinitions,
	...stanStoreDefinitions,
	...steamDefinitions,
	...substackDefinitions,
	...telegramDefinitions,
	...threadsDefinitions,
	...tiktokDefinitions,
	...tripadvisorDefinitions,
	...trustpilotDefinitions,
	...truthSocialDefinitions,
	...twitchDefinitions,
	...twitterDefinitions,
	...vimeoDefinitions,
	...walmartDefinitions,
	...webDefinitions,
	...webhookDeliveriesDefinitions,
	...webhookEndpointsDefinitions,
	...weiboDefinitions,
	...wikipediaDefinitions,
	...xiaohongshuDefinitions,
	...xingDefinitions,
	...yahooFinanceDefinitions,
	...yelpDefinitions,
	...youtubeDefinitions,
};
