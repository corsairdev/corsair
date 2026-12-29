import { z } from 'zod';

const countryCode = z.string().regex(/^[A-Za-z]{2}$/);
const country = z.strictObject({ countryCode });
const details = z.looseObject({
	countryCode,
	commonName: z.string(),
	nativeName: z.string(),
	officialName: z.string(),
	region: z.string(),
});
const holiday = z.looseObject({
	date: z.iso.date(),
	countryCode,
	name: z.string(),
	nationalHoliday: z.boolean().optional(),
	subdivisionCodes: z.array(z.string()).nullish(),
	holidayTypes: z.array(z.string()),
});

export const NagerDateEndpointInputSchemas = {
	'holidays.list': z.strictObject({
		countryCode,
		year: z.int().min(1).max(9999),
	}),
	'holidays.next': country,
	'holidays.isToday': z.strictObject({
		isoCode: z.string().regex(/^[A-Za-z]{2}(?:-[A-Za-z0-9]{1,3})?$/),
		offset: z.int().min(-12).max(12).optional(),
	}),
	'countries.list': z.strictObject({}),
	'countries.get': country,
	'service.version': z.strictObject({}),
} as const;
export const NagerDateEndpointOutputSchemas = {
	'holidays.list': z.array(holiday),
	'holidays.next': z.array(holiday),
	'holidays.isToday': z.object({ isHoliday: z.boolean() }),
	'countries.list': z.array(z.looseObject({ countryCode, name: z.string() })),
	'countries.get': details.extend({ borders: z.array(details).nullish() }),
	'service.version': z.looseObject({ name: z.string(), version: z.string() }),
} as const satisfies Record<
	keyof typeof NagerDateEndpointInputSchemas,
	z.ZodType
>;
export type NagerDateOperation = keyof typeof NagerDateEndpointInputSchemas;
export type NagerDateEndpointInputs = {
	[K in NagerDateOperation]: z.input<(typeof NagerDateEndpointInputSchemas)[K]>;
};
export type NagerDateEndpointOutputs = {
	[K in NagerDateOperation]: z.output<
		(typeof NagerDateEndpointOutputSchemas)[K]
	>;
};
