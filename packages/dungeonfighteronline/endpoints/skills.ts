import type { DungeonFighterOnlineEndpoints } from '..';
import { NEOPLE_MULTI_SKILL_API_BASE } from '../client';
import { executeDungeonFighterOnlineGet } from './helpers';
import { DungeonFighterOnlineEndpointInputSchemas } from './types';

export const listSkills: DungeonFighterOnlineEndpoints['skillsList'] = async (
	ctx,
	input,
) => {
	const parsedInput =
		DungeonFighterOnlineEndpointInputSchemas.skillsList.parse(input);
	return executeDungeonFighterOnlineGet(
		ctx,
		'skillsList',
		'dungeonfighteronline.skills.list',
		`/df/skills/${encodeURIComponent(parsedInput.jobId)}`,
		{ jobGrowId: parsedInput.jobGrowId },
	);
};

export const getSkill: DungeonFighterOnlineEndpoints['skillsGet'] = async (
	ctx,
	input,
) => {
	const parsedInput =
		DungeonFighterOnlineEndpointInputSchemas.skillsGet.parse(input);
	return executeDungeonFighterOnlineGet(
		ctx,
		'skillsGet',
		'dungeonfighteronline.skills.get',
		`/df/skills/${encodeURIComponent(parsedInput.jobId)}/${encodeURIComponent(parsedInput.skillId)}`,
	);
};

export const getMultipleSkills: DungeonFighterOnlineEndpoints['skillsMulti'] =
	async (ctx, input) => {
		const parsedInput =
			DungeonFighterOnlineEndpointInputSchemas.skillsMulti.parse(input);
		return executeDungeonFighterOnlineGet(
			ctx,
			'skillsMulti',
			'dungeonfighteronline.skills.multi',
			`/df/multi/skills/${encodeURIComponent(parsedInput.jobId)}`,
			{ skillIds: parsedInput.skillIds.join(',') },
			NEOPLE_MULTI_SKILL_API_BASE,
		);
	};
