import { z } from 'zod';
import type { RouteId } from './routes';

const id = z.union([z.number().int(), z.string().min(1)]);
const text = z.string().nullish();
const count = z.number().int().positive();
const when = z
	.string()
	.min(1)
	.optional()
	.describe('ISO 8601 date or time, for example 2026-11-09T09:30:08Z. UTC.');

const printJobStatus = z.enum([
	'CREATED',
	'REJECTED',
	'UNPAID',
	'PAYMENT_IN_PROGRESS',
	'PRODUCTION_READY',
	'PRODUCTION_DELAYED',
	'IN_PRODUCTION',
	'ERROR',
	'SHIPPED',
	'DELIVERED',
	'CANCELED',
]);
const shippingLevel = z
	.enum([
		'MAIL',
		'PRIORITY_MAIL',
		'GROUND_HD',
		'GROUND_BUS',
		'GROUND',
		'EXPEDITED',
		'EXPRESS',
	])
	.describe(
		'MAIL is the slowest and may have no tracking, EXPRESS the fastest. shipping.listOptions shows which ones reach the address.',
	);
const podPackageId = z
	.string()
	.min(1)
	.describe(
		'The book format: Trim.Ink.Quality.Binding.Paper.Finish, for example 0600X0900.BW.STD.PB.060UW444.MXX for a 6x9 inch black-and-white paperback. Lulu stops accepting the old 27-character form without dots on 1 February 2027.',
	);
const fileUrl = z
	.string()
	.min(1)
	.describe(
		'A link to the PDF that anyone can open. It must work until Lulu has checked the file.',
	);
const topics = z
	.array(z.enum(['PRINT_JOB_STATUS_CHANGED']))
	.min(1)
	.describe('PRINT_JOB_STATUS_CHANGED is the only topic Lulu has.');
const pages = {
	page: count.optional().describe('Page to return, from 1.'),
	page_size: count.optional().describe('Rows per page, 100 unless set.'),
};
const filters = {
	...pages,
	created_after: when,
	created_before: when,
	modified_after: when,
	modified_before: when,
	status: printJobStatus.optional(),
	id: id.optional(),
	ordering: z
		.string()
		.min(1)
		.optional()
		.describe(
			'Field to sort by, with a leading - for newest or highest first.',
		),
};
const person = {
	name: text.describe('Full name, up to 35 characters.'),
	organization: text.describe('Required when there is no name.'),
	is_business: z.boolean().optional(),
	street2: text,
	phone_number: text.describe(
		'8 to 20 characters. Carriers need it. The number in the Lulu account is used when it is left out.',
	),
};
const stateCode = text.describe(
	'State or province code of 2 or 3 letters. Required for some countries, such as the US, Canada, Australia and Mexico.',
);
const country = z
	.string()
	.length(2)
	.describe('Two-letter country code, for example US.');
const address = {
	...person,
	title: z.enum(['MR', 'MISS', 'MRS', 'MS', 'DR']).nullish(),
	street1: z.string().min(1).describe('Up to 30 characters.'),
	city: z.string().min(1).describe('Up to 30 characters.'),
	postcode: text.describe('Required for most countries.'),
	state_code: stateCode,
	country_code: country,
	email: text.describe(
		'Used by the carrier. The email in the Lulu account is used when it is left out.',
	),
};
const basket = z
	.array(
		z.strictObject({
			page_count: count,
			pod_package_id: podPackageId,
			quantity: count,
		}),
	)
	.min(1);
const sourceObject = z.strictObject({
	source_url: fileUrl,
	// Lulu's spec and its published example spell the checksum differently.
	source_md5_sum: z.string().optional(),
	source_md5sum: z.string().optional(),
});
const source = z.union([fileUrl, sourceObject]);
const lineItem = z
	.strictObject({
		title: z.string().min(1).max(255).describe('The title on the cover.'),
		quantity: count,
		external_id: z.string().optional().describe('Your own reference.'),
		printable_id: z
			.string()
			.min(1)
			.optional()
			.describe(
				'Reorders a book that Lulu already has. printJobs.get returns it on each line item.',
			),
		interior: source.optional(),
		cover: source.optional(),
		pod_package_id: podPackageId.optional(),
		printable_normalization: z
			.strictObject({
				interior: sourceObject,
				cover: sourceObject,
				pod_package_id: podPackageId,
				foil_stamp_title_text: z.string().optional(),
				foil_stamp_author_text: z.string().optional(),
			})
			.optional()
			.describe(
				'The long form of interior, cover and pod_package_id. Use it for foil text on the spine of a linen book, 42 characters in total.',
			),
	})
	.refine(
		(item) =>
			[
				item.printable_id,
				item.printable_normalization,
				item.interior ?? item.cover ?? item.pod_package_id,
			].filter((value) => value !== undefined).length === 1 &&
			(item.interior === undefined) === (item.cover === undefined) &&
			(item.interior === undefined) === (item.pod_package_id === undefined),
		{
			message:
				'Give a printable_id, or interior, cover and pod_package_id, or printable_normalization',
		},
	);

const byId = z.strictObject({ id });

export const luluEndpointInputSchemas = {
	'printJobs.list': z.strictObject({
		...filters,
		order_id: id.optional(),
		exclude_line_items: z
			.boolean()
			.optional()
			.describe('Leave out the books of each job for a shorter reply.'),
		search: z.string().min(1).optional(),
	}),
	'printJobs.get': byId,
	'printJobs.getStatus': byId,
	'printJobs.getCosts': byId,
	'printJobs.getStatistics': z.strictObject(filters),
	'printJobs.calculateCost': z.strictObject({
		line_items: basket,
		shipping_address: z.strictObject({
			...address,
			phone_number: z
				.string()
				.min(1)
				.describe('8 to 20 characters. Lulu gives no price without it.'),
		}),
		shipping_option: shippingLevel,
	}),
	'printJobs.create': z.strictObject({
		contact_email: z
			.string()
			.min(1)
			.describe(
				'Who Lulu asks about this job: usually the shop owner, not the reader.',
			),
		line_items: z.array(lineItem).min(1),
		shipping_address: z.strictObject({
			...address,
			recipient_tax_id: text.describe(
				'Required for addresses in Brazil, Chile and Mexico.',
			),
		}),
		shipping_level: shippingLevel,
		production_delay: z
			.number()
			.int()
			.min(60)
			.max(2880)
			.optional()
			.describe(
				'Minutes before printing starts, 60 to 2880. The job can still be canceled in this time.',
			),
		external_id: z
			.string()
			.optional()
			.describe('Your own reference, such as an order number.'),
	}),
	'printJobs.cancel': byId,
	'shipping.listOptions': z.strictObject({
		line_items: basket,
		shipping_address: z.strictObject({
			...person,
			country,
			state: stateCode,
			city: text,
			postcode: text,
			street1: text,
			is_postbox: z.boolean().optional(),
		}),
		currency: z
			.enum(['AUD', 'CAD', 'EUR', 'GBP', 'USD'])
			.optional()
			.describe('USD unless set.'),
	}),
	'files.validateInterior': z.strictObject({
		source_url: fileUrl,
		pod_package_id: podPackageId
			.optional()
			.describe(
				'The book format to check the file against. Without it Lulu checks the file alone and lists the formats it fits.',
			),
	}),
	'files.getInteriorValidation': byId,
	'files.calculateCoverDimensions': z.strictObject({
		pod_package_id: podPackageId,
		interior_page_count: count,
		unit: z
			.enum(['pt', 'mm', 'inch'])
			.optional()
			.describe('Points unless set.'),
	}),
	'files.validateCover': z.strictObject({
		source_url: fileUrl,
		pod_package_id: podPackageId,
		interior_page_count: count,
	}),
	'files.getCoverValidation': byId,
	'webhooks.list': z.strictObject(pages),
	'webhooks.get': byId,
	'webhooks.create': z.strictObject({ topics, url: z.string().min(1) }),
	'webhooks.update': z.strictObject({
		id,
		topics: topics.optional(),
		url: z.string().min(1).optional(),
		is_active: z.boolean().optional(),
	}),
	'webhooks.delete': byId,
	'webhooks.sendTest': z.strictObject({
		id,
		topic: z.enum(['PRINT_JOB_STATUS_CHANGED']),
	}),
	'webhooks.listSubmissions': z.strictObject({
		...pages,
		created_after: when,
		created_before: when,
		is_success: z.boolean().optional(),
		response_code: id.optional(),
		webhook_id: z.string().min(1).optional(),
	}),
} satisfies Record<RouteId, z.ZodType>;

// Outputs name the fields Lulu documents and keep the rest. Its examples
// disagree with its own types in places (numbers for strings, one object for a
// list), so both are accepted.
const amount = z.union([z.string(), z.number()]).nullish();
const number = z.union([z.number(), z.string()]).nullish();
const cost = z.looseObject({
	tax_rate: amount,
	total_cost_excl_tax: amount,
	total_cost_incl_tax: amount,
	total_tax: amount,
});
const costs = z.looseObject({
	currency: text,
	line_item_costs: z
		.array(
			cost.extend({
				line_item_id: id.nullish(),
				line_item_external_id: text,
				quantity: number,
				cost_excl_discounts: amount,
				total_cost_excl_discounts: amount,
				discounts: z
					.array(z.looseObject({ amount, description: text }))
					.nullish(),
			}),
		)
		.nullish(),
	shipping_cost: cost.nullish(),
	fulfillment_cost: cost.nullish(),
	fees: z
		.array(cost.extend({ currency: text, fee_type: text, sku: text }))
		.nullish(),
	total_cost_excl_tax: amount,
	total_cost_incl_tax: amount,
	total_discount_amount: amount,
	total_tax: amount,
});
const warning = z.looseObject({
	type: text,
	code: text,
	path: text,
	message: text,
});
const shippingAddress = z.looseObject({
	name: text,
	organization: text,
	street1: text,
	street2: text,
	city: text,
	postcode: number,
	state_code: text,
	country_code: text,
	// Cost calculations name these two differently.
	state: text,
	country: text,
	phone_number: text,
	email: text,
	warnings: z.union([z.array(warning), warning]).nullish(),
	suggested_address: z
		.looseObject({
			street1: text,
			street2: text,
			city: text,
			postcode: number,
			state_code: text,
			country_code: text,
		})
		.nullish(),
});
const file = z.looseObject({
	source_url: text,
	page_count: number,
	normalized_file: z
		.looseObject({ file_id: id.nullish(), filename: text })
		.nullish(),
});
const line = z.looseObject({
	id: id.nullish(),
	external_id: text,
	title: text,
	quantity: number,
	page_count: number,
	pod_package_id: text,
	printable_id: text,
	printable_normalization: z
		.looseObject({
			pod_package_id: text,
			interior: file.nullish(),
			cover: file.nullish(),
		})
		.nullish(),
	// Lulu calls messages "a map of status related messages / data" and leaves its keys open.
	status: z
		.looseObject({
			name: text,
			messages: z.record(z.string(), z.unknown()).nullish(),
		})
		.nullish(),
	tracking_id: text,
	tracking_urls: z.union([z.array(z.string()), z.string()]).nullish(),
});
const status = z.looseObject({
	name: z.string(),
	message: text,
	changed: text,
	line_item_statuses: z
		.array(
			z.looseObject({
				line_item_id: id.nullish(),
				name: text,
				// An open map, as on the line items above.
				messages: z.record(z.string(), z.unknown()).nullish(),
			}),
		)
		.nullish(),
});
const printJob = z.looseObject({
	id,
	external_id: text,
	order_id: id.nullish(),
	contact_email: text,
	status: status.nullish(),
	line_items: z.array(line).nullish(),
	costs: costs.nullish(),
	shipping_address: shippingAddress.nullish(),
	shipping_level: text,
	estimated_shipping_dates: z
		.looseObject({
			dispatch_min: text,
			dispatch_max: text,
			arrival_min: text,
			arrival_max: text,
		})
		.nullish(),
	production_delay: number,
	production_due_time: text,
	parent_job_id: id.nullish(),
	child_job_ids: z.array(id).nullish(),
	date_created: text,
	date_modified: text,
	tax_country: text,
});
const list = <T extends z.ZodType>(row: T) =>
	z.looseObject({
		count: z.number().int().nullish(),
		next: text,
		previous: text,
		results: z.array(row),
	});
const statistic = z.looseObject({ status: z.string(), count: z.number() });
const webhook = z.looseObject({
	id: z.string(),
	url: z.string(),
	topics: z.array(z.string()),
	is_active: z.boolean(),
});
const check = z.looseObject({
	id,
	source_url: text,
	status: text.describe('Empty until Lulu starts the check.'),
	page_count: number,
	errors: z
		.union([z.array(z.string()), z.string()])
		.nullish()
		.describe('What is wrong with the file.'),
});
const interiorCheck = check.extend({
	valid_pod_package_ids: z.array(z.string()).nullish(),
});

export const luluEndpointOutputSchemas = {
	'printJobs.list': list(printJob),
	'printJobs.get': printJob,
	'printJobs.getStatus': status,
	'printJobs.getCosts': costs.required({ total_cost_incl_tax: true }),
	'printJobs.getStatistics': z.union([
		z.array(statistic),
		list(statistic),
		statistic,
	]),
	'printJobs.calculateCost': costs
		.required({ total_cost_incl_tax: true })
		.extend({ shipping_address: shippingAddress.nullish() }),
	'printJobs.create': printJob,
	'printJobs.cancel': status,
	'shipping.listOptions': z.array(
		z.looseObject({
			id: id.nullish(),
			level: z.string(),
			cost_excl_tax: amount,
			currency: text,
			min_delivery_date: text,
			max_delivery_date: text,
			min_dispatch_date: text,
			max_dispatch_date: text,
			total_days_min: number,
			total_days_max: number,
			transit_time: number,
			traceable: z.boolean().nullish(),
			business_only: z.boolean().nullish(),
			home_only: z.boolean().nullish(),
			postbox_ok: z.boolean().nullish(),
		}),
	),
	'files.validateInterior': interiorCheck,
	'files.getInteriorValidation': interiorCheck,
	'files.calculateCoverDimensions': z.looseObject({
		width: z.union([z.string(), z.number()]),
		height: z.union([z.string(), z.number()]),
		unit: z.string(),
	}),
	'files.validateCover': check,
	'files.getCoverValidation': check,
	'webhooks.list': list(webhook),
	'webhooks.get': webhook,
	'webhooks.create': webhook,
	'webhooks.update': webhook,
	'webhooks.delete': z.null(),
	'webhooks.sendTest': z.string(),
	'webhooks.listSubmissions': list(
		z.looseObject({
			topic: text,
			is_success: z.boolean().nullish(),
			response_code: number,
			attempts: number,
			date_created: text,
			date_modified: text,
			// The payload is the body Lulu sent, whose shape depends on the topic.
			payload: z.unknown().optional(),
			webhook: webhook.nullish(),
		}),
	),
} satisfies Record<RouteId, z.ZodType>;
