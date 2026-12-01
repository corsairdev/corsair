import type { DungeonFighterOnlineEndpoints } from '..';
import { NEOPLE_KOREA_API_BASE } from '../client';
import {
	executeDungeonFighterOnlineGet,
	requireKoreanApiRegion,
} from './helpers';
import { DungeonFighterOnlineEndpointInputSchemas } from './types';

export const searchCharacters: DungeonFighterOnlineEndpoints['charactersSearch'] =
	async (ctx, input) => {
		const parsedInput =
			DungeonFighterOnlineEndpointInputSchemas.charactersSearch.parse(input);
		if (
			ctx.options.region !== 'korea' &&
			parsedInput.limit !== undefined &&
			parsedInput.limit > 50
		) {
			throw new Error('The Global character-search limit cannot exceed 50');
		}
		if (
			ctx.options.region !== 'korea' &&
			parsedInput.wordType === 'full' &&
			parsedInput.characterName.length < 4
		) {
			throw new Error(
				'Global full character-name search requires at least 4 characters',
			);
		}
		return executeDungeonFighterOnlineGet(
			ctx,
			'charactersSearch',
			'dungeonfighteronline.characters.search',
			`/df/servers/${encodeURIComponent(parsedInput.serverId)}/characters`,
			{
				characterName: parsedInput.characterName,
				jobId: parsedInput.jobId,
				jobGrowId: parsedInput.jobGrowId,
				isAllJobGrow: parsedInput.isAllJobGrow,
				wordType: parsedInput.wordType,
				limit: parsedInput.limit,
			},
		);
	};

export const getCharacter: DungeonFighterOnlineEndpoints['charactersGet'] =
	async (ctx, input) => {
		const parsedInput =
			DungeonFighterOnlineEndpointInputSchemas.charactersGet.parse(input);
		return executeDungeonFighterOnlineGet(
			ctx,
			'charactersGet',
			'dungeonfighteronline.characters.get',
			`/df/servers/${encodeURIComponent(parsedInput.serverId)}/characters/${encodeURIComponent(parsedInput.characterId)}`,
		);
	};

export const getCharacterStatus: DungeonFighterOnlineEndpoints['charactersStatus'] =
	async (ctx, input) => {
		const parsedInput =
			DungeonFighterOnlineEndpointInputSchemas.charactersStatus.parse(input);
		return executeDungeonFighterOnlineGet(
			ctx,
			'charactersStatus',
			'dungeonfighteronline.characters.status',
			`/df/servers/${encodeURIComponent(parsedInput.serverId)}/characters/${encodeURIComponent(parsedInput.characterId)}/status`,
		);
	};

export const getCharacterEquipment: DungeonFighterOnlineEndpoints['charactersEquipment'] =
	async (ctx, input) => {
		const parsedInput =
			DungeonFighterOnlineEndpointInputSchemas.charactersEquipment.parse(input);
		return executeDungeonFighterOnlineGet(
			ctx,
			'charactersEquipment',
			'dungeonfighteronline.characters.equipment',
			`/df/servers/${encodeURIComponent(parsedInput.serverId)}/characters/${encodeURIComponent(parsedInput.characterId)}/equip/equipment`,
		);
	};

export const getCharacterAvatar: DungeonFighterOnlineEndpoints['charactersAvatar'] =
	async (ctx, input) => {
		const parsedInput =
			DungeonFighterOnlineEndpointInputSchemas.charactersAvatar.parse(input);
		return executeDungeonFighterOnlineGet(
			ctx,
			'charactersAvatar',
			'dungeonfighteronline.characters.avatar',
			`/df/servers/${encodeURIComponent(parsedInput.serverId)}/characters/${encodeURIComponent(parsedInput.characterId)}/equip/avatar`,
		);
	};

export const getCharacterCreature: DungeonFighterOnlineEndpoints['charactersCreature'] =
	async (ctx, input) => {
		const parsedInput =
			DungeonFighterOnlineEndpointInputSchemas.charactersCreature.parse(input);
		return executeDungeonFighterOnlineGet(
			ctx,
			'charactersCreature',
			'dungeonfighteronline.characters.creature',
			`/df/servers/${encodeURIComponent(parsedInput.serverId)}/characters/${encodeURIComponent(parsedInput.characterId)}/equip/creature`,
		);
	};

export const getCharacterOath: DungeonFighterOnlineEndpoints['charactersOath'] =
	async (ctx, input) => {
		const parsedInput =
			DungeonFighterOnlineEndpointInputSchemas.charactersOath.parse(input);
		return executeDungeonFighterOnlineGet(
			ctx,
			'charactersOath',
			'dungeonfighteronline.characters.oath',
			`/df/servers/${encodeURIComponent(parsedInput.serverId)}/characters/${encodeURIComponent(parsedInput.characterId)}/equip/oath`,
		);
	};

export const getCharacterMistAssimilation: DungeonFighterOnlineEndpoints['charactersMistAssimilation'] =
	async (ctx, input) => {
		const parsedInput =
			DungeonFighterOnlineEndpointInputSchemas.charactersMistAssimilation.parse(
				input,
			);
		return executeDungeonFighterOnlineGet(
			ctx,
			'charactersMistAssimilation',
			'dungeonfighteronline.characters.mistAssimilation',
			`/df/servers/${encodeURIComponent(parsedInput.serverId)}/characters/${encodeURIComponent(parsedInput.characterId)}/equip/mist-assimilation`,
		);
	};

export const getCharacterSkillStyle: DungeonFighterOnlineEndpoints['charactersSkillStyle'] =
	async (ctx, input) => {
		const parsedInput =
			DungeonFighterOnlineEndpointInputSchemas.charactersSkillStyle.parse(
				input,
			);
		return executeDungeonFighterOnlineGet(
			ctx,
			'charactersSkillStyle',
			'dungeonfighteronline.characters.skillStyle',
			`/df/servers/${encodeURIComponent(parsedInput.serverId)}/characters/${encodeURIComponent(parsedInput.characterId)}/skill/style`,
		);
	};

export const getCharacterBuffEquipment: DungeonFighterOnlineEndpoints['charactersBuffEquipment'] =
	async (ctx, input) => {
		const parsedInput =
			DungeonFighterOnlineEndpointInputSchemas.charactersBuffEquipment.parse(
				input,
			);
		return executeDungeonFighterOnlineGet(
			ctx,
			'charactersBuffEquipment',
			'dungeonfighteronline.characters.buffEquipment',
			`/df/servers/${encodeURIComponent(parsedInput.serverId)}/characters/${encodeURIComponent(parsedInput.characterId)}/skill/buff/equip/equipment`,
		);
	};

export const getCharacterBuffAvatar: DungeonFighterOnlineEndpoints['charactersBuffAvatar'] =
	async (ctx, input) => {
		const parsedInput =
			DungeonFighterOnlineEndpointInputSchemas.charactersBuffAvatar.parse(
				input,
			);
		return executeDungeonFighterOnlineGet(
			ctx,
			'charactersBuffAvatar',
			'dungeonfighteronline.characters.buffAvatar',
			`/df/servers/${encodeURIComponent(parsedInput.serverId)}/characters/${encodeURIComponent(parsedInput.characterId)}/skill/buff/equip/avatar`,
		);
	};

export const getCharacterBuffCreature: DungeonFighterOnlineEndpoints['charactersBuffCreature'] =
	async (ctx, input) => {
		const parsedInput =
			DungeonFighterOnlineEndpointInputSchemas.charactersBuffCreature.parse(
				input,
			);
		return executeDungeonFighterOnlineGet(
			ctx,
			'charactersBuffCreature',
			'dungeonfighteronline.characters.buffCreature',
			`/df/servers/${encodeURIComponent(parsedInput.serverId)}/characters/${encodeURIComponent(parsedInput.characterId)}/skill/buff/equip/creature`,
		);
	};

export const searchCharactersByFame: DungeonFighterOnlineEndpoints['charactersFame'] =
	async (ctx, input) => {
		const parsedInput =
			DungeonFighterOnlineEndpointInputSchemas.charactersFame.parse(input);
		if (
			ctx.options.region === 'korea' &&
			parsedInput.minFame !== undefined &&
			parsedInput.maxFame !== undefined &&
			parsedInput.maxFame - parsedInput.minFame > 2_000
		) {
			throw new Error('The Korean fame-search range cannot exceed 2,000');
		}
		return executeDungeonFighterOnlineGet(
			ctx,
			'charactersFame',
			'dungeonfighteronline.characters.fame',
			`/df/servers/${encodeURIComponent(parsedInput.serverId)}/characters-fame`,
			{
				minFame: parsedInput.minFame,
				maxFame: parsedInput.maxFame,
				jobId: parsedInput.jobId,
				jobGrowId: parsedInput.jobGrowId,
				isAllJobGrow: parsedInput.isAllJobGrow,
				isBuff: parsedInput.isBuff,
				limit: parsedInput.limit,
			},
		);
	};

export const getCharacterTimeline: DungeonFighterOnlineEndpoints['charactersTimeline'] =
	async (ctx, input) => {
		requireKoreanApiRegion(ctx);
		const parsedInput =
			DungeonFighterOnlineEndpointInputSchemas.charactersTimeline.parse(input);
		return executeDungeonFighterOnlineGet(
			ctx,
			'charactersTimeline',
			'dungeonfighteronline.characters.timeline',
			`/df/servers/${encodeURIComponent(parsedInput.serverId)}/characters/${encodeURIComponent(parsedInput.characterId)}/timeline`,
			{
				startDate: parsedInput.startDate,
				endDate: parsedInput.endDate,
				limit: parsedInput.limit,
				code: parsedInput.code,
				next: parsedInput.next,
			},
			NEOPLE_KOREA_API_BASE,
		);
	};
