import {
	getCharacter,
	getCharacterAvatar,
	getCharacterBuffAvatar,
	getCharacterBuffCreature,
	getCharacterBuffEquipment,
	getCharacterCreature,
	getCharacterEquipment,
	getCharacterMistAssimilation,
	getCharacterOath,
	getCharacterSkillStyle,
	getCharacterStatus,
	getCharacterTimeline,
	searchCharacters,
	searchCharactersByFame,
} from './characters';
import {
	getItem,
	getItemHashtags,
	getItemObtainInfo,
	getItemShop,
	getMultipleItems,
	searchItems,
} from './items';
import { listJobs } from './jobs';
import {
	getAuctionItem,
	getAvatarMarketHashtags,
	getAvatarMarketListing,
	getAvatarMarketSoldListing,
	searchAuction,
	searchAuctionSold,
	searchAvatarMarket,
	searchAvatarMarketSold,
} from './markets';
import { getServers } from './servers';
import { getMultipleSets, getSet, searchSets } from './sets';
import { getMultipleSkills, getSkill, listSkills } from './skills';

export const Servers = { get: getServers };
export const Characters = {
	search: searchCharacters,
	get: getCharacter,
	timeline: getCharacterTimeline,
	status: getCharacterStatus,
	equipment: getCharacterEquipment,
	avatar: getCharacterAvatar,
	creature: getCharacterCreature,
	oath: getCharacterOath,
	mistAssimilation: getCharacterMistAssimilation,
	skillStyle: getCharacterSkillStyle,
	buffEquipment: getCharacterBuffEquipment,
	buffAvatar: getCharacterBuffAvatar,
	buffCreature: getCharacterBuffCreature,
	fame: searchCharactersByFame,
};
export const Items = {
	search: searchItems,
	get: getItem,
	shop: getItemShop,
	obtain: getItemObtainInfo,
	multi: getMultipleItems,
	hashtags: getItemHashtags,
};
export const Sets = { search: searchSets, get: getSet, multi: getMultipleSets };
export const Jobs = { list: listJobs };
export const Skills = {
	list: listSkills,
	get: getSkill,
	multi: getMultipleSkills,
};
export const Auction = {
	search: searchAuction,
	get: getAuctionItem,
	soldSearch: searchAuctionSold,
};
export const AvatarMarket = {
	search: searchAvatarMarket,
	get: getAvatarMarketListing,
	soldSearch: searchAvatarMarketSold,
	getSold: getAvatarMarketSoldListing,
	hashtags: getAvatarMarketHashtags,
};

export * from './types';
