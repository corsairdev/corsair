import { z } from 'zod';

export const integer = z.int().nonnegative();
const numberOrString = z.union([z.number(), z.string()]);
export const identifier = z.union([
	integer,
	z.string().regex(/^[A-Za-z0-9_$~-]+$/),
]);
export const targetAccountId = z.string().trim().min(1);
export const form = z.strictObject({ formId: identifier });
export const entry = form.extend({ entryId: identifier });
export const formRecord = z.looseObject({
	Id: numberOrString,
	Name: z.string(),
	InternalName: z.string().nullish(),
});
export const schema = z
	.looseObject({
		$schema: z.string().optional(),
		title: z.string().optional(),
		type: z.union([z.string(), z.array(z.string())]).optional(),
		// Each form defines its own nested JSON Schema, including extension keywords.
		properties: z.record(z.string(), z.unknown()).optional(),
		required: z.array(z.string()).optional(),
		definitions: z.record(z.string(), z.unknown()).optional(),
	})
	.refine((v) =>
		Boolean(v.properties || v.$schema || v.type || v.definitions || v.$ref),
	);
const timestamp = z.iso.datetime({ offset: true });
export const availabilityInput = form
	.extend({
		targetAccountId,
		Start: timestamp.optional(),
		End: timestamp.optional(),
		Message: z.string().optional(),
	})
	.refine(
		({ Start, End, Message }) =>
			Start !== undefined || End !== undefined || Message !== undefined,
	)
	.refine(
		({ Start, End }) => !Start || !End || Date.parse(Start) < Date.parse(End),
	);
export const availability = z
	.looseObject({
		AvailabilityStart: z.string().nullable().optional(),
		AvailabilityEnd: z.string().nullable().optional(),
		NotAvailableMessage: z.string().nullable().optional(),
	})
	.refine(
		(v) =>
			'AvailabilityStart' in v ||
			'AvailabilityEnd' in v ||
			'NotAvailableMessage' in v,
	);

export const entryInput = z
	.object({
		Entry: z
			.object({
				Action: z.string().min(1).optional(),
				Role: z.string().min(1).optional(),
			})
			.catchall(z.json())
			.optional(),
	})
	.catchall(z.json())
	.refine((v) => Object.values(v).some((field) => field !== undefined));
const item = z.looseObject({
	Amount: numberOrString.nullish(),
	Name: z.string().nullish(),
	Description: z.string().nullish(),
});
const order = z.looseObject({
	Id: numberOrString.nullish(),
	AmountDue: numberOrString.nullish(),
	AmountPaid: numberOrString.nullish(),
	OrderAmount: numberOrString.nullish(),
	PaymentStatus: z.string().nullish(),
	PaymentMethod: z.string().nullish(),
	Fees: z.array(item).nullish(),
	LineItems: z.array(item).nullish(),
});
export const entryRecord = z.looseObject({
	Id: numberOrString,
	Entry: z
		.looseObject({
			DateCreated: z.string().nullish(),
			DateSubmitted: z.string().nullish(),
			DateUpdated: z.string().nullish(),
			Number: numberOrString.nullish(),
			Timestamp: z.string().nullish(),
			User: z
				.looseObject({
					Name: z.string().nullish(),
					Email: z.string().nullish(),
				})
				.nullish(),
			Action: z.string().nullish(),
			Role: z.string().nullish(),
			Status: z.string().nullish(),
			Order: order.nullish(),
		})
		.nullish(),
});

// Only this non-secret reference and the expected digest enter the approval arguments.
export const file = z.strictObject({
	ref: z.uuid(),
	sha256: z.string().regex(/^[a-f0-9]{64}$/),
});
export const storedFile = z.strictObject({
	expiresAt: z.number().int().positive(),
	filename: z
		.string()
		.min(1)
		.max(255)
		.regex(/^[^/\\\r\n"]+$/),
	base64: z.base64().min(1),
	contentType: z
		.string()
		.regex(/^[\w.+-]+\/[\w.+-]+$/)
		.optional(),
});
export const fileRecord = z.looseObject({
	Id: numberOrString,
	Name: z.string(),
	ContentType: z.string().nullish(),
	Size: numberOrString.nullish(),
});
export const download = fileRecord.extend({ Content: z.string() });
export const importInput = form.extend({
	targetAccountId,
	file,
	ImportMode: z.enum(['CreateNew', 'UpdateExisting', 'SyncEntries']),
	Email: z.email().optional(),
	MatchEntriesUsing: z.string().min(1).optional(),
});
export const importRecord = z.looseObject({
	Id: identifier,
	Status: z.string(),
	SuccessfulEntries: numberOrString.nullish(),
	UnsuccessfulEntries: numberOrString.nullish(),
	TotalEntries: numberOrString.nullish(),
});

export const view = z.strictObject({ formId: integer, viewId: integer });
export const viewEntry = z.looseObject({
	Id: numberOrString,
	'@odata.id': z.string().optional(),
});
export function collection<T extends z.ZodType>(record: T) {
	return z.looseObject({
		value: z.array(record),
		'@odata.context': z.string().optional(),
		'@odata.count': numberOrString.optional(),
		'@odata.nextLink': z.string().optional(),
	});
}
