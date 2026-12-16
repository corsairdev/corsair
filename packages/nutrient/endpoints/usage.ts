import { z } from 'zod';
import type { NutrientOperationId } from './operation-types';

export const nutrientUsageShape = {
	usage: z
		.object({
			requestCostCredits: z
				.number()
				.optional()
				.describe('Credits charged by Nutrient for this request.'),
			remainingCredits: z
				.number()
				.optional()
				.describe('Legacy account credits left after this request.'),
			requestCostUsd: z
				.number()
				.optional()
				.describe('Amount Nutrient charged for this request in USD.'),
			balanceUsd: z
				.number()
				.optional()
				.describe('Balance reported by Nutrient after this request in USD.'),
		})
		.optional(),
};
export type NutrientRequestUsage = NonNullable<
	z.infer<typeof nutrientUsageShape.usage>
>;

export const nutrientUsageOperations = new Set<NutrientOperationId>([
	'accessibility.validate',
	'builds.start',
	'processor.convertToPdf',
	'processor.htmlToPdf',
	'processor.markdownToPdf',
	'processor.ocr',
	'processor.populateTemplate',
	'processor.redact',
	'processor.redactSensitive',
	'processor.sign',
	'processor.watermark',
	'translations.start',
]);

export function readNutrientRequestUsage(
	headers: Headers,
): NutrientRequestUsage | undefined {
	const names = {
		requestCostCredits: 'x-pspdfkit-request-cost',
		remainingCredits: 'x-pspdfkit-remaining-credits',
		requestCostUsd: 'x-nutrient-request-cost-usd',
		balanceUsd: 'x-nutrient-balance-usd',
	} as const;
	const values: NutrientRequestUsage = {};
	for (const [field, header] of Object.entries(names)) {
		const text = headers.get(header)?.trim();
		if (!text) continue;
		const value = Number(text);
		if (Number.isFinite(value))
			values[field as keyof NutrientRequestUsage] = value;
	}
	return Object.keys(values).length > 0 ? values : undefined;
}
