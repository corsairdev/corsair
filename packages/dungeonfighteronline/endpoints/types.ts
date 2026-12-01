import { z } from 'zod';

const NonEmptyStringSchema = z.string().min(1);
const PositiveIntegerSchema = z.number().int().positive();
const ServerCharacterInputSchema = z
	.object({
		serverId: NonEmptyStringSchema,
		characterId: NonEmptyStringSchema,
	})
	.strict();

const CharacterSearchInputSchema = z
	.object({
		serverId: NonEmptyStringSchema,
		characterName: NonEmptyStringSchema,
		jobId: NonEmptyStringSchema.optional(),
		jobGrowId: NonEmptyStringSchema.optional(),
		isAllJobGrow: z.boolean().optional(),
		wordType: z.enum(['match', 'full']).optional(),
		limit: PositiveIntegerSchema.max(200).optional(),
	})
	.strict()
	.superRefine((input, ctx) => {
		if (input.jobGrowId !== undefined && input.jobId === undefined) {
			ctx.addIssue({
				code: 'custom',
				path: ['jobId'],
				message: 'jobId is required when jobGrowId is provided',
			});
		}
		if (input.wordType === 'full' && input.characterName.length < 2) {
			ctx.addIssue({
				code: 'custom',
				path: ['characterName'],
				message: 'Full character-name search requires at least 2 characters',
			});
		}
		if (input.wordType === 'full' && input.characterName.length > 12) {
			ctx.addIssue({
				code: 'custom',
				path: ['characterName'],
				message: 'Full character-name search accepts at most 12 characters',
			});
		}
	});

const CharacterFameInputSchema = z
	.object({
		serverId: NonEmptyStringSchema,
		minFame: z.number().int().nonnegative().optional(),
		maxFame: z.number().int().nonnegative().optional(),
		jobId: NonEmptyStringSchema.optional(),
		jobGrowId: NonEmptyStringSchema.optional(),
		isAllJobGrow: z.boolean().optional(),
		isBuff: z.boolean().optional(),
		limit: PositiveIntegerSchema.max(200).optional(),
	})
	.strict()
	.superRefine((input, ctx) => {
		if (input.jobGrowId !== undefined && input.jobId === undefined) {
			ctx.addIssue({
				code: 'custom',
				path: ['jobId'],
				message: 'jobId is required when jobGrowId is provided',
			});
		}
		if (
			input.minFame !== undefined &&
			input.maxFame !== undefined &&
			input.minFame > input.maxFame
		) {
			ctx.addIssue({
				code: 'custom',
				path: ['minFame'],
				message: 'minFame cannot exceed maxFame',
			});
		}
		if (
			input.minFame !== undefined &&
			input.maxFame !== undefined &&
			input.maxFame - input.minFame > 10_000
		) {
			ctx.addIssue({
				code: 'custom',
				path: ['maxFame'],
				message: 'The documented fame search range cannot exceed 10,000',
			});
		}
	});

const ItemSearchInputSchema = z
	.object({
		itemName: z.string().optional(),
		hashtag: z.string().optional(),
		wordType: z.enum(['match', 'front', 'full']).optional(),
		minLevel: z.number().int().nonnegative().optional(),
		maxLevel: z.number().int().nonnegative().optional(),
		rarity: NonEmptyStringSchema.optional(),
		limit: PositiveIntegerSchema.max(30).optional(),
	})
	.strict()
	.superRefine((input, ctx) => {
		if (!input.itemName && !input.hashtag) {
			ctx.addIssue({
				code: 'custom',
				path: ['itemName'],
				message: 'Provide itemName or hashtag',
			});
		}
		if (
			input.minLevel !== undefined &&
			input.maxLevel !== undefined &&
			input.minLevel > input.maxLevel
		) {
			ctx.addIssue({
				code: 'custom',
				path: ['minLevel'],
				message: 'minLevel cannot exceed maxLevel',
			});
		}
	});

const ItemIdsInputSchema = z
	.object({ itemIds: z.array(NonEmptyStringSchema).min(1).max(15) })
	.strict();
const SetSearchInputSchema = z
	.object({
		setItemName: NonEmptyStringSchema,
		limit: PositiveIntegerSchema.max(100).optional(),
		wordType: z.enum(['match', 'front', 'full']).optional(),
	})
	.strict();
const SetIdInputSchema = z.object({ setItemId: NonEmptyStringSchema }).strict();
const JobSkillListInputSchema = z
	.object({ jobId: NonEmptyStringSchema, jobGrowId: NonEmptyStringSchema })
	.strict();
const SkillInputSchema = z
	.object({ jobId: NonEmptyStringSchema, skillId: NonEmptyStringSchema })
	.strict();
const MultiSkillInputSchema = z
	.object({
		jobId: NonEmptyStringSchema,
		skillIds: z.array(NonEmptyStringSchema).min(1).max(10),
	})
	.strict();
const EmptyInputSchema = z.object({}).strict();
const ItemIdInputSchema = z.object({ itemId: NonEmptyStringSchema }).strict();
const CharacterTimelineInputSchema = z
	.object({
		serverId: NonEmptyStringSchema,
		characterId: NonEmptyStringSchema,
		startDate: NonEmptyStringSchema.optional(),
		endDate: NonEmptyStringSchema.optional(),
		limit: PositiveIntegerSchema.max(100).optional(),
		code: NonEmptyStringSchema.optional(),
		next: NonEmptyStringSchema.optional(),
	})
	.strict()
	.superRefine((input, ctx) => {
		if ((input.startDate === undefined) !== (input.endDate === undefined)) {
			ctx.addIssue({
				code: 'custom',
				path: [input.startDate === undefined ? 'startDate' : 'endDate'],
				message: 'startDate and endDate must be provided together',
			});
		}
		if (input.startDate !== undefined && input.endDate !== undefined) {
			const start = parseTimelineDate(input.startDate);
			const end = parseTimelineDate(input.endDate);
			if (start === undefined || end === undefined || start > end) {
				ctx.addIssue({
					code: 'custom',
					path: ['startDate'],
					message:
						'Use a valid documented date range with startDate before endDate',
				});
			} else if (end - start > 90 * 24 * 60 * 60 * 1000) {
				ctx.addIssue({
					code: 'custom',
					path: ['endDate'],
					message: 'Timeline date ranges cannot exceed 90 days',
				});
			}
		}
	});

function parseTimelineDate(value: string): number | undefined {
	const compact = /^(\d{4})(\d{2})(\d{2})T(\d{2})(\d{2})$/.exec(value);
	if (compact) {
		const year = Number(compact[1]);
		const month = Number(compact[2]);
		const day = Number(compact[3]);
		const hour = Number(compact[4]);
		const minute = Number(compact[5]);
		return isValidTimelineParts(year, month, day, hour, minute, 0)
			? Date.UTC(year, month - 1, day, hour, minute)
			: undefined;
	}
	const dateParts =
		/^(\d{4})-(\d{2})-(\d{2})(?:[ T](\d{2}):(\d{2})(?::(\d{2}))?)?/.exec(value);
	if (dateParts) {
		const year = Number(dateParts[1]);
		const month = Number(dateParts[2]);
		const day = Number(dateParts[3]);
		const hour = Number(dateParts[4] ?? '0');
		const minute = Number(dateParts[5] ?? '0');
		const second = Number(dateParts[6] ?? '0');
		if (!isValidTimelineParts(year, month, day, hour, minute, second)) {
			return undefined;
		}
	}
	const normalized = value.includes(' ') ? value.replace(' ', 'T') : value;
	const withUtc = /(?:Z|[+-]\d{2}:?\d{2})$/i.test(normalized)
		? normalized
		: `${normalized}Z`;
	const parsed = Date.parse(withUtc);
	return Number.isNaN(parsed) ? undefined : parsed;
}

function isValidTimelineParts(
	year: number,
	month: number,
	day: number,
	hour: number,
	minute: number,
	second: number,
): boolean {
	const date = new Date(Date.UTC(year, month - 1, day));
	return (
		date.getUTCFullYear() === year &&
		date.getUTCMonth() === month - 1 &&
		date.getUTCDate() === day &&
		hour >= 0 &&
		hour <= 23 &&
		minute >= 0 &&
		minute <= 59 &&
		second >= 0 &&
		second <= 59
	);
}

const AuctionSortSchema = z
	.object({
		unitPrice: z.enum(['asc', 'desc']).optional(),
		reinforce: z.enum(['asc', 'desc']).optional(),
		auctionNo: z.enum(['asc', 'desc']).optional(),
	})
	.strict();

const AuctionSearchInputSchema = z
	.object({
		itemId: NonEmptyStringSchema.optional(),
		itemName: NonEmptyStringSchema.optional(),
		itemIds: z.array(NonEmptyStringSchema).min(1).max(10).optional(),
		wordType: z.enum(['match', 'front', 'full']).optional(),
		wordShort: z.boolean().optional(),
		limit: PositiveIntegerSchema.max(400).optional(),
		sort: AuctionSortSchema.optional(),
		minLevel: z.number().int().nonnegative().optional(),
		maxLevel: z.number().int().nonnegative().optional(),
		rarity: NonEmptyStringSchema.optional(),
		reinforceTypeId: NonEmptyStringSchema.optional(),
		minReinforce: z.number().int().nonnegative().optional(),
		maxReinforce: z.number().int().nonnegative().optional(),
		minRefine: z.number().int().nonnegative().optional(),
		maxRefine: z.number().int().nonnegative().optional(),
		minFame: z.number().int().nonnegative().optional(),
		maxFame: z.number().int().nonnegative().optional(),
	})
	.strict()
	.superRefine((input, ctx) => {
		if (!input.itemId && !input.itemName && input.itemIds === undefined) {
			ctx.addIssue({
				code: 'custom',
				path: ['itemId'],
				message: 'Provide itemId, itemName, or itemIds',
			});
		}
		for (const [minimumKey, maximumKey] of [
			['minLevel', 'maxLevel'],
			['minReinforce', 'maxReinforce'],
			['minRefine', 'maxRefine'],
			['minFame', 'maxFame'],
		] as const) {
			const minimum = input[minimumKey];
			const maximum = input[maximumKey];
			if (minimum !== undefined && maximum !== undefined && minimum > maximum) {
				ctx.addIssue({
					code: 'custom',
					path: [minimumKey],
					message: `${minimumKey} cannot exceed ${maximumKey}`,
				});
			}
		}
	});

const AuctionSoldSearchInputSchema = z
	.object({
		itemId: NonEmptyStringSchema.optional(),
		itemName: NonEmptyStringSchema.optional(),
		itemIds: z.array(NonEmptyStringSchema).min(1).max(10).optional(),
		wordType: z.enum(['match', 'front', 'full']).optional(),
		wordShort: z.boolean().optional(),
		limit: PositiveIntegerSchema.max(100).optional(),
	})
	.strict()
	.superRefine((input, ctx) => {
		if (!input.itemId && !input.itemName && input.itemIds === undefined) {
			ctx.addIssue({
				code: 'custom',
				path: ['itemId'],
				message: 'Provide itemId, itemName, or itemIds',
			});
		}
	});

const AuctionNumberInputSchema = z
	.object({ auctionNo: PositiveIntegerSchema })
	.strict();
const AvatarMarketSearchInputSchema = z
	.object({
		limit: PositiveIntegerSchema.max(50).optional(),
		sort: z
			.object({
				price: z.enum(['asc', 'desc']).optional(),
				goodsNo: z.enum(['asc', 'desc']).optional(),
			})
			.strict()
			.optional(),
		hashtag: z.string().optional(),
		title: z.string().optional(),
		wordType: z.enum(['match', 'front', 'full']).optional(),
		jobId: NonEmptyStringSchema.optional(),
		emblemCode: z.number().int().optional(),
		avatarSet: z.boolean().optional(),
		avatarRarity: NonEmptyStringSchema.optional(),
		minPrice: z.number().int().nonnegative().optional(),
		maxPrice: z.number().int().nonnegative().optional(),
		minAvatarCount: z.number().int().nonnegative().optional(),
		maxAvatarCount: z.number().int().nonnegative().optional(),
	})
	.strict()
	.superRefine((input, ctx) => {
		if (
			input.minPrice !== undefined &&
			input.maxPrice !== undefined &&
			input.minPrice > input.maxPrice
		) {
			ctx.addIssue({
				code: 'custom',
				path: ['minPrice'],
				message: 'minPrice cannot exceed maxPrice',
			});
		}
		if (
			input.minAvatarCount !== undefined &&
			input.maxAvatarCount !== undefined &&
			input.minAvatarCount > input.maxAvatarCount
		) {
			ctx.addIssue({
				code: 'custom',
				path: ['minAvatarCount'],
				message: 'minAvatarCount cannot exceed maxAvatarCount',
			});
		}
	});

const GoodsNumberInputSchema = z
	.object({ goodsNo: PositiveIntegerSchema })
	.strict();
const AvatarMarketHashtagInputSchema = z
	.object({ hashtagType: z.enum(['category', 'mood']).optional() })
	.strict();
const SetItemIdsInputSchema = z
	.object({ setItemIds: z.array(NonEmptyStringSchema).min(1).max(15) })
	.strict();

// Neople's official API Docs show endpoint request fields, but render response
// previews only after an application is selected. `unknown` because the docs
// publish no closed response shape; validate the JSON object and preserve fields.
export const DungeonFighterOnlineResponseSchema = z.record(
	z.string(),
	z.unknown(),
);
export type DungeonFighterOnlineResponse = z.infer<
	typeof DungeonFighterOnlineResponseSchema
>;

export const DungeonFighterOnlineEndpointInputSchemas = {
	serversGet: EmptyInputSchema,
	charactersSearch: CharacterSearchInputSchema,
	charactersGet: ServerCharacterInputSchema,
	charactersTimeline: CharacterTimelineInputSchema,
	charactersStatus: ServerCharacterInputSchema,
	charactersEquipment: ServerCharacterInputSchema,
	charactersAvatar: ServerCharacterInputSchema,
	charactersCreature: ServerCharacterInputSchema,
	charactersOath: ServerCharacterInputSchema,
	charactersMistAssimilation: ServerCharacterInputSchema,
	charactersSkillStyle: ServerCharacterInputSchema,
	charactersBuffEquipment: ServerCharacterInputSchema,
	charactersBuffAvatar: ServerCharacterInputSchema,
	charactersBuffCreature: ServerCharacterInputSchema,
	charactersFame: CharacterFameInputSchema,
	itemsSearch: ItemSearchInputSchema,
	itemsGet: ItemIdInputSchema,
	itemsShop: ItemIdInputSchema,
	itemsObtain: ItemIdInputSchema,
	itemsMulti: ItemIdsInputSchema,
	itemsHashtags: EmptyInputSchema,
	setsSearch: SetSearchInputSchema,
	setsGet: SetIdInputSchema,
	setsMulti: SetItemIdsInputSchema,
	jobsList: EmptyInputSchema,
	skillsList: JobSkillListInputSchema,
	skillsGet: SkillInputSchema,
	skillsMulti: MultiSkillInputSchema,
	auctionSearch: AuctionSearchInputSchema,
	auctionGet: AuctionNumberInputSchema,
	auctionSoldSearch: AuctionSoldSearchInputSchema,
	avatarMarketSearch: AvatarMarketSearchInputSchema,
	avatarMarketGet: GoodsNumberInputSchema,
	avatarMarketSoldSearch: AvatarMarketSearchInputSchema,
	avatarMarketGetSold: GoodsNumberInputSchema,
	avatarMarketHashtags: AvatarMarketHashtagInputSchema,
} as const;

type InferSchemas<T extends Record<string, z.ZodType>> = {
	[K in keyof T]: z.infer<T[K]>;
};

export type DungeonFighterOnlineEndpointInputs = InferSchemas<
	typeof DungeonFighterOnlineEndpointInputSchemas
>;

export type DungeonFighterOnlineEndpointOutputs = {
	[K in keyof typeof DungeonFighterOnlineEndpointInputSchemas]: DungeonFighterOnlineResponse;
};

export const DungeonFighterOnlineEndpointOutputSchemas = {
	serversGet: DungeonFighterOnlineResponseSchema,
	charactersSearch: DungeonFighterOnlineResponseSchema,
	charactersGet: DungeonFighterOnlineResponseSchema,
	charactersTimeline: DungeonFighterOnlineResponseSchema,
	charactersStatus: DungeonFighterOnlineResponseSchema,
	charactersEquipment: DungeonFighterOnlineResponseSchema,
	charactersAvatar: DungeonFighterOnlineResponseSchema,
	charactersCreature: DungeonFighterOnlineResponseSchema,
	charactersOath: DungeonFighterOnlineResponseSchema,
	charactersMistAssimilation: DungeonFighterOnlineResponseSchema,
	charactersSkillStyle: DungeonFighterOnlineResponseSchema,
	charactersBuffEquipment: DungeonFighterOnlineResponseSchema,
	charactersBuffAvatar: DungeonFighterOnlineResponseSchema,
	charactersBuffCreature: DungeonFighterOnlineResponseSchema,
	charactersFame: DungeonFighterOnlineResponseSchema,
	itemsSearch: DungeonFighterOnlineResponseSchema,
	itemsGet: DungeonFighterOnlineResponseSchema,
	itemsShop: DungeonFighterOnlineResponseSchema,
	itemsObtain: DungeonFighterOnlineResponseSchema,
	itemsMulti: DungeonFighterOnlineResponseSchema,
	itemsHashtags: DungeonFighterOnlineResponseSchema,
	setsSearch: DungeonFighterOnlineResponseSchema,
	setsGet: DungeonFighterOnlineResponseSchema,
	setsMulti: DungeonFighterOnlineResponseSchema,
	jobsList: DungeonFighterOnlineResponseSchema,
	skillsList: DungeonFighterOnlineResponseSchema,
	skillsGet: DungeonFighterOnlineResponseSchema,
	skillsMulti: DungeonFighterOnlineResponseSchema,
	auctionSearch: DungeonFighterOnlineResponseSchema,
	auctionGet: DungeonFighterOnlineResponseSchema,
	auctionSoldSearch: DungeonFighterOnlineResponseSchema,
	avatarMarketSearch: DungeonFighterOnlineResponseSchema,
	avatarMarketGet: DungeonFighterOnlineResponseSchema,
	avatarMarketSoldSearch: DungeonFighterOnlineResponseSchema,
	avatarMarketGetSold: DungeonFighterOnlineResponseSchema,
	avatarMarketHashtags: DungeonFighterOnlineResponseSchema,
} as const satisfies Record<
	keyof DungeonFighterOnlineEndpointInputs,
	typeof DungeonFighterOnlineResponseSchema
>;
