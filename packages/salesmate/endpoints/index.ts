import type { CorsairEndpoint } from 'corsair/core';
import { z } from 'zod';
import type { Request } from '../client';
import { send } from '../client';
import type { SalesmateContext } from '../index';

function operation<I extends z.ZodType, O extends z.ZodType>(
	description: string,
	riskLevel: 'read' | 'destructive' | 'write',
	input: I,
	output: O,
	wire: (args: z.output<I>) => Request,
) {
	const endpoint: CorsairEndpoint<
		SalesmateContext,
		z.input<I>,
		z.output<O>
	> = async (ctx, args) => {
		const parsed = input.safeParse(args);
		if (!parsed.success)
			throw new Error(
				'Invalid Salesmate input (' + parsed.error.issues[0]?.code + ')',
			);
		const result = output.safeParse(await send(ctx.key, wire(parsed.data)));
		if (!result.success)
			throw new Error(
				'Unexpected Salesmate response. ' +
					(riskLevel === 'read'
						? 'Check the API version.'
						: 'Check the account before resubmitting.'),
			);
		return result.data;
	};
	return { endpoint, description, riskLevel, input, output };
}

const operations = {
	'user.getActiveUsers': operation(
		'Get Active Users',
		'read',
		z.strictObject({ query: z.strictObject({ status: z.enum(['active']) }) }),
		z.looseObject({
			Status: z.literal('success'),
			Data: z.array(z.looseObject({ id: z.union([z.number(), z.string()]) })),
		}),
		(a) => ({
			method: 'GET',
			path: `/apis/core/v4/users`,
			query: a.query,
			headers: { accessToken: 'fixture', 'x-linkname': 'acme.salesmate.io' },
		}),
	),
	'moduleIds.getModuleIDs': operation(
		'Get Module IDs',
		'read',
		z.strictObject({
			internalName: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z.looseObject({
			Status: z.literal('success'),
			Data: z.union([z.record(z.string(), z.json()), z.array(z.json())]),
		}),
		(a) => ({
			method: 'GET',
			path: `/apis/module/v4/modules/${encodeURIComponent(String(a['internalName']))}`,
			headers: { accessToken: 'fixture', 'x-linkname': 'acme.salesmate.io' },
		}),
	),
	'products.addAProduct': operation(
		'Add a product',
		'write',
		z.strictObject({
			body: z.looseObject({
				name: z.string().min(1),
				sku: z.string().min(1).optional(),
				currency: z.string().min(1).optional(),
				unitPrice: z.int().optional(),
				description: z.string().min(1).optional(),
				isActive: z.boolean().optional(),
				tags: z.string().min(1).optional(),
			}),
		}),
		z.looseObject({
			Status: z.literal('success'),
			Data: z.looseObject({ id: z.union([z.int(), z.string()]) }),
		}),
		(a) => ({
			method: 'POST',
			path: `/apis/v1/products`,
			body: a.body,
			headers: { sessionToken: 'session', 'x-linkname': 'acme' },
		}),
	),
	'products.addProductWithVariant': operation(
		'Add product with variant',
		'write',
		z.strictObject({
			recordId: z.int(),
			body: z.looseObject({
				name: z.string().min(1),
				sku: z.string().min(1).optional(),
				currency: z.string().min(1).optional(),
				unitPrice: z.int().optional(),
				description: z.string().min(1).optional(),
				isActive: z.boolean().optional(),
				tags: z.string().min(1).optional(),
			}),
		}),
		z.looseObject({
			Status: z.literal('success'),
			Data: z.looseObject({ id: z.union([z.int(), z.string()]) }),
		}),
		(a) => ({
			method: 'POST',
			path: `/apis/v1/products/${encodeURIComponent(String(a['recordId']))}/variations`,
			body: a.body,
			headers: { sessionToken: 'session', 'x-linkname': 'acme' },
		}),
	),
	'products.updateAProduct': operation(
		'Update a product',
		'write',
		z.strictObject({
			recordId: z.int(),
			body: z.looseObject({
				name: z.string().min(1),
				sku: z.string().min(1).optional(),
				currency: z.string().min(1).optional(),
				unitPrice: z.int().optional(),
				description: z.string().min(1).optional(),
				isActive: z.boolean().optional(),
				tags: z.string().min(1).optional(),
			}),
		}),
		z.looseObject({
			Status: z.literal('success'),
			Data: z
				.looseObject({ noteId: z.int().optional(), id: z.int().optional() })
				.optional(),
		}),
		(a) => ({
			method: 'PUT',
			path: `/apis/v1/products/${encodeURIComponent(String(a['recordId']))}`,
			body: a.body,
			headers: { sessionToken: 'session', 'x-linkname': 'acme' },
		}),
	),
	'products.searchAProduct': operation(
		'Search a product',
		'read',
		z.strictObject({
			query: z
				.strictObject({
					rows: z.int().min(1).max(250).optional(),
					from: z.int().nonnegative().optional(),
					sortBy: z.string().min(1).optional(),
					sortOrder: z.string().min(1).optional(),
				})
				.optional(),
		}),
		z.looseObject({
			Status: z.literal('success'),
			Data: z.looseObject({ data: z.array(z.record(z.string(), z.json())) }),
		}),
		(a) => ({
			method: 'POST',
			path: `/apis/v3/products/search`,
			query: a.query,
			headers: { sessionToken: 'session', 'x-linkname': 'acme' },
		}),
	),
	'products.deleteAProduct': operation(
		'Delete a product',
		'destructive',
		z.strictObject({ recordId: z.int() }),
		z.looseObject({
			Status: z.literal('success'),
			Data: z
				.looseObject({ noteId: z.int().optional(), id: z.int().optional() })
				.optional(),
		}),
		(a) => ({
			method: 'DELETE',
			path: `/apis/v1/products/${encodeURIComponent(String(a['recordId']))}`,
			headers: { sessionToken: 'session', 'x-linkname': 'acme' },
		}),
	),
	'products.deleteMultipleProductsInBulk': operation(
		'Delete multiple products in bulk',
		'destructive',
		z.strictObject({
			body: z.looseObject({ productIds: z.array(z.int()).min(1) }),
		}),
		z.looseObject({
			Status: z.literal('success'),
			Data: z
				.looseObject({ noteId: z.int().optional(), id: z.int().optional() })
				.optional(),
		}),
		(a) => ({
			method: 'PUT',
			path: `/apis/v1/products/bulkDelete`,
			body: a.body,
			headers: { sessionToken: 'session', 'x-linkname': 'acme' },
		}),
	),
	'lookUpFields.fetchDetailsOfALookupField': operation(
		'Fetch Details of a Lookup Field',
		'read',
		z.strictObject({
			module: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			recordId: z.int(),
			field: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			query: z
				.strictObject({
					fieldsToQuery: z.string().min(1).optional(),
					relation: z.string().min(1).optional(),
				})
				.optional(),
		}),
		z.looseObject({
			Status: z.literal('success'),
			Data: z.union([z.record(z.string(), z.json()), z.array(z.json())]),
		}),
		(a) => ({
			method: 'GET',
			path: `/apis/${encodeURIComponent(String(a['module']))}/v1/${encodeURIComponent(String(a['recordId']))}/lookup-fields/${encodeURIComponent(String(a['field']))}/associated-records`,
			query: a.query,
			headers: { accessToken: 'fixture', 'x-linkname': 'acme.salesmate.io' },
		}),
	),
	'contact.getAContact': operation(
		'Get a Contact',
		'read',
		z.strictObject({ recordId: z.int() }),
		z.looseObject({
			Status: z.literal('success'),
			Data: z.looseObject({ id: z.union([z.int(), z.string()]) }),
		}),
		(a) => ({
			method: 'GET',
			path: `/apis/contact/v4/${encodeURIComponent(String(a['recordId']))}`,
			headers: { accessToken: 'fixture', 'x-linkname': 'acme.salesmate.io' },
		}),
	),
	'contact.addAContact': operation(
		'Add a contact',
		'write',
		z.strictObject({
			body: z.looseObject({
				firstName: z.string().min(1).optional(),
				lastName: z.string().min(1),
				mobile: z.string().min(1).optional(),
				email: z.string().min(1).optional(),
				company: z.int().optional(),
				owner: z.int(),
				website: z.string().min(1).optional(),
				skypeId: z.string().min(1).optional(),
				otherPhone: z.string().min(1).optional(),
				linkedInHandle: z.string().min(1).optional(),
				facebookHandle: z.string().min(1).optional(),
				googlePlusHandle: z.string().min(1).optional(),
				twitterHandle: z.string().min(1).optional(),
				currency: z.string().min(1).optional(),
				billingAddressLine1: z.string().min(1).optional(),
				billingAddressLine2: z.string().min(1).optional(),
				billingCity: z.string().min(1).optional(),
				billingZipCode: z.string().min(1).optional(),
				billingState: z.string().min(1).optional(),
				billingCountry: z.string().min(1).optional(),
				description: z.string().min(1).optional(),
				tags: z.string().min(1).optional(),
			}),
		}),
		z.looseObject({
			Status: z.literal('success'),
			Data: z.looseObject({ id: z.union([z.int(), z.string()]) }),
		}),
		(a) => ({
			method: 'POST',
			path: `/apis/contact/v4`,
			body: a.body,
			headers: { accessToken: 'fixture', 'x-linkname': 'acme.salesmate.io' },
		}),
	),
	'contact.updateAContact': operation(
		'Update a contact',
		'write',
		z.strictObject({
			recordId: z.int(),
			body: z.looseObject({
				firstName: z.string().min(1).optional(),
				lastName: z.string().min(1),
				mobile: z.string().min(1).optional(),
				email: z.string().min(1).optional(),
				company: z.int().optional(),
				designation: z.string().min(1).optional(),
				owner: z.int(),
				website: z.string().min(1).optional(),
				skypeId: z.string().min(1).optional(),
				otherPhone: z.string().min(1).optional(),
				linkedInHandle: z.string().min(1).optional(),
				facebookHandle: z.string().min(1).optional(),
				googlePlusHandle: z.string().min(1).optional(),
				twitterHandle: z.string().min(1).optional(),
				currency: z.string().min(1).optional(),
				billingAddressLine1: z.string().min(1).optional(),
				billingAddressLine2: z.string().min(1).optional(),
				billingCity: z.string().min(1).optional(),
				billingZipCode: z.string().min(1).optional(),
				billingState: z.string().min(1).optional(),
				billingCountry: z.string().min(1).optional(),
				description: z.string().min(1).optional(),
				tags: z.string().min(1).optional(),
			}),
		}),
		z.looseObject({
			Status: z.literal('success'),
			Data: z
				.looseObject({ noteId: z.int().optional(), id: z.int().optional() })
				.optional(),
		}),
		(a) => ({
			method: 'PUT',
			path: `/apis/contact/v4/${encodeURIComponent(String(a['recordId']))}`,
			body: a.body,
			headers: { accessToken: 'fixture', 'x-linkname': 'acme.salesmate.io' },
		}),
	),
	'contact.searchContacts': operation(
		'Search contacts',
		'read',
		z.strictObject({
			query: z
				.strictObject({
					rows: z.int().min(1).max(250).optional(),
					from: z.int().nonnegative().optional(),
				})
				.optional(),
			body: z.looseObject({
				displayingFields: z.array(z.string()).min(1).optional(),
				filterQuery: z.json().optional(),
				sort: z.json().optional(),
				moduleId: z.int().optional(),
				reportType: z.string().min(1).optional(),
				getRecordsCount: z.boolean().optional(),
			}),
		}),
		z.looseObject({
			Status: z.literal('success'),
			Data: z.looseObject({ data: z.array(z.record(z.string(), z.json())) }),
		}),
		(a) => ({
			method: 'POST',
			path: `/apis/contact/v4/search`,
			query: a.query,
			body: a.body,
			headers: { accessToken: 'fixture', 'x-linkname': 'acme.salesmate.io' },
		}),
	),
	'contact.deleteAContact': operation(
		'Delete a contact',
		'destructive',
		z.strictObject({ recordId: z.int() }),
		z.looseObject({
			Status: z.literal('success'),
			Data: z
				.looseObject({ noteId: z.int().optional(), id: z.int().optional() })
				.optional(),
		}),
		(a) => ({
			method: 'DELETE',
			path: `/apis/contact/v4/${encodeURIComponent(String(a['recordId']))}`,
			headers: { accessToken: 'fixture', 'x-linkname': 'acme.salesmate.io' },
		}),
	),
	'company.getACompany': operation(
		'Get a Company',
		'read',
		z.strictObject({ recordId: z.int() }),
		z.looseObject({
			Status: z.literal('success'),
			Data: z.looseObject({ id: z.union([z.int(), z.string()]) }),
		}),
		(a) => ({
			method: 'GET',
			path: `/apis/company/v4/${encodeURIComponent(String(a['recordId']))}`,
			headers: { accessToken: 'fixture', 'x-linkname': 'acme.salesmate.io' },
		}),
	),
	'company.addACompany': operation(
		'Add a company',
		'write',
		z.strictObject({
			body: z.looseObject({
				companySingleLookupCustomField2: z.string().min(1).optional(),
				type: z.string().min(1).optional(),
				companyMultipleLookupCustomField2: z.array(z.json()).min(1).optional(),
				textCustomField8: z.string().min(1).optional(),
				phone: z.string().min(1).optional(),
				textCustomField4: z.string().min(1).optional(),
				textCustomField7: z.string().min(1).optional(),
				owner: z.int(),
				annualRevenue: z.string().min(1).optional(),
				website: z.string().min(1).optional(),
				tags: z.string().min(1).optional(),
				textCustomField3: z.string().min(1).optional(),
				textCustomField1: z.string().min(1).optional(),
				billingAddressLine1: z.string().min(1).optional(),
				billingAddressLine2: z.string().min(1).optional(),
				billingCity: z.string().min(1).optional(),
				billingState: z.string().min(1).optional(),
				billingCountry: z.string().min(1).optional(),
				billingZipCode: z.string().min(1).optional(),
				currency: z.string().min(1).optional(),
				description: z.string().min(1).optional(),
				name: z.string().min(1),
			}),
		}),
		z.looseObject({
			Status: z.literal('success'),
			Data: z.looseObject({ id: z.union([z.int(), z.string()]) }),
		}),
		(a) => ({
			method: 'POST',
			path: `/apis/company/v4`,
			body: a.body,
			headers: { accessToken: 'fixture', 'x-linkname': 'acme.salesmate.io' },
		}),
	),
	'company.updateACompany': operation(
		'Update a company',
		'write',
		z.strictObject({
			recordId: z.int(),
			body: z.looseObject({
				name: z.string().min(1),
				owner: z.int(),
				website: z.string().min(1).optional(),
				phone: z.string().min(1).optional(),
				otherPhone: z.string().min(1).optional(),
				skypeId: z.string().min(1).optional(),
				facebookHandle: z.string().min(1).optional(),
				linkedInHandle: z.string().min(1).optional(),
				twitterHandle: z.string().min(1).optional(),
				googlePlusHandle: z.string().min(1).optional(),
				currency: z.string().min(1).optional(),
				billingAddressLine1: z.string().min(1).optional(),
				billingAddressLine2: z.string().min(1).optional(),
				billingCity: z.string().min(1).optional(),
				billingZipCode: z.string().min(1).optional(),
				billingState: z.string().min(1).optional(),
				billingCountry: z.string().min(1).optional(),
				description: z.string().min(1).optional(),
				tags: z.string().min(1).optional(),
			}),
		}),
		z.looseObject({
			Status: z.literal('success'),
			Data: z
				.looseObject({ noteId: z.int().optional(), id: z.int().optional() })
				.optional(),
		}),
		(a) => ({
			method: 'PUT',
			path: `/apis/company/v4/${encodeURIComponent(String(a['recordId']))}`,
			body: a.body,
			headers: { accessToken: 'fixture', 'x-linkname': 'acme.salesmate.io' },
		}),
	),
	'company.searchACompany': operation(
		'Search a Company',
		'read',
		z.strictObject({
			query: z
				.strictObject({
					rows: z.int().min(1).max(250).optional(),
					from: z.int().nonnegative().optional(),
				})
				.optional(),
			body: z.looseObject({
				displayingFields: z.array(z.string()).min(1).optional(),
				filterQuery: z.json().optional(),
				sort: z.json().optional(),
				moduleId: z.int().optional(),
				reportType: z.string().min(1).optional(),
				getRecordsCount: z.boolean().optional(),
			}),
		}),
		z.looseObject({
			Status: z.literal('success'),
			Data: z.looseObject({ data: z.array(z.record(z.string(), z.json())) }),
		}),
		(a) => ({
			method: 'POST',
			path: `/apis/company/v4/search`,
			query: a.query,
			body: a.body,
			headers: { accessToken: 'fixture', 'x-linkname': 'acme.salesmate.io' },
		}),
	),
	'company.deleteACompany': operation(
		'Delete a company',
		'destructive',
		z.strictObject({ recordId: z.int() }),
		z.looseObject({
			Status: z.literal('success'),
			Data: z
				.looseObject({ noteId: z.int().optional(), id: z.int().optional() })
				.optional(),
		}),
		(a) => ({
			method: 'DELETE',
			path: `/apis/company/v4/${encodeURIComponent(String(a['recordId']))}`,
			headers: { accessToken: 'fixture', 'x-linkname': 'acme.salesmate.io' },
		}),
	),
	'deal.getADeal': operation(
		'Get a deal',
		'read',
		z.strictObject({ recordId: z.int() }),
		z.looseObject({
			Status: z.literal('success'),
			Data: z.looseObject({ id: z.union([z.int(), z.string()]) }),
		}),
		(a) => ({
			method: 'GET',
			path: `/apis/deal/v4/${encodeURIComponent(String(a['recordId']))}`,
			headers: { accessToken: 'fixture', 'x-linkname': 'acme.salesmate.io' },
		}),
	),
	'deal.addADeal': operation(
		'Add a deal',
		'write',
		z.strictObject({
			body: z.looseObject({
				title: z.string().min(1),
				primaryContact: z.int(),
				primaryCompany: z.int().optional(),
				owner: z.int(),
				source: z.string().min(1).optional(),
				dealValue: z.string().min(1).optional(),
				estimatedCloseDate: z.string().min(1).optional(),
				pipeline: z.string().min(1),
				currency: z.string().min(1).optional(),
				status: z.string().min(1),
				priority: z.string().min(1).optional(),
				stage: z.string().min(1),
				description: z.string().min(1).optional(),
				tags: z.string().min(1).optional(),
				followers: z.array(z.json()).min(1).optional(),
				associatedProducts: z.array(z.json()).min(1).optional(),
			}),
		}),
		z.looseObject({
			Status: z.literal('success'),
			Data: z.looseObject({ id: z.union([z.int(), z.string()]) }),
		}),
		(a) => ({
			method: 'POST',
			path: `/apis/deal/v4`,
			body: a.body,
			headers: { accessToken: 'fixture', 'x-linkname': 'acme.salesmate.io' },
		}),
	),
	'deal.updateADeal': operation(
		'Update a deal',
		'write',
		z.strictObject({
			recordId: z.int(),
			body: z.looseObject({
				title: z.string().min(1),
				primaryContact: z.int(),
				primaryCompany: z.int().optional(),
				owner: z.int(),
				source: z.string().min(1).optional(),
				dealValue: z.string().min(1).optional(),
				estimatedCloseDate: z.string().min(1).optional(),
				pipeline: z.string().min(1),
				currency: z.string().min(1).optional(),
				status: z.string().min(1),
				priority: z.string().min(1).optional(),
				stage: z.string().min(1),
				description: z.string().min(1).optional(),
				tags: z.string().min(1).optional(),
				followers: z.array(z.json()).min(1).optional(),
				associatedProducts: z.array(z.json()).min(1).optional(),
			}),
		}),
		z.looseObject({
			Status: z.literal('success'),
			Data: z
				.looseObject({ noteId: z.int().optional(), id: z.int().optional() })
				.optional(),
		}),
		(a) => ({
			method: 'PUT',
			path: `/apis/deal/v4/${encodeURIComponent(String(a['recordId']))}`,
			body: a.body,
			headers: { accessToken: 'fixture', 'x-linkname': 'acme.salesmate.io' },
		}),
	),
	'deal.searchADeal': operation(
		'Search a deal',
		'read',
		z.strictObject({
			query: z
				.strictObject({
					rows: z.int().min(1).max(250).optional(),
					from: z.int().nonnegative().optional(),
				})
				.optional(),
			body: z.looseObject({
				displayingFields: z.array(z.string()).min(1).optional(),
				filterQuery: z.json().optional(),
				sort: z.json().optional(),
				pipeline: z.string().min(1).optional(),
				moduleId: z.int().optional(),
				reportType: z.string().min(1).optional(),
				getRecordsCount: z.boolean().optional(),
			}),
		}),
		z.looseObject({
			Status: z.literal('success'),
			Data: z.looseObject({ data: z.array(z.record(z.string(), z.json())) }),
		}),
		(a) => ({
			method: 'POST',
			path: `/apis/deal/v4/search`,
			query: a.query,
			body: a.body,
			headers: { accessToken: 'fixture', 'x-linkname': 'acme.salesmate.io' },
		}),
	),
	'deal.deleteADeal': operation(
		'Delete a deal',
		'destructive',
		z.strictObject({ recordId: z.int() }),
		z.looseObject({
			Status: z.literal('success'),
			Data: z
				.looseObject({ noteId: z.int().optional(), id: z.int().optional() })
				.optional(),
		}),
		(a) => ({
			method: 'DELETE',
			path: `/apis/deal/v4/${encodeURIComponent(String(a['recordId']))}`,
			headers: { accessToken: 'fixture', 'x-linkname': 'acme.salesmate.io' },
		}),
	),
	'activity.getAnActivity': operation(
		'Get an activity',
		'read',
		z.strictObject({ recordId: z.int() }),
		z.looseObject({
			Status: z.literal('success'),
			Data: z.looseObject({ id: z.union([z.int(), z.string()]) }),
		}),
		(a) => ({
			method: 'GET',
			path: `/apis/activity/v4/${encodeURIComponent(String(a['recordId']))}`,
			headers: { accessToken: 'fixture', 'x-linkname': 'acme.salesmate.io' },
		}),
	),
	'activity.addAnActivity': operation(
		'Add an activity',
		'destructive',
		z.strictObject({
			body: z.looseObject({
				title: z.string().min(1),
				dueDate: z.string().min(1).optional(),
				description: z.string().min(1).optional(),
				type: z.string().min(1).optional(),
				duration: z.int().optional(),
				tags: z.string().min(1).optional(),
				owner: z.int(),
				isCalendarInvite: z.boolean().optional(),
				isCompleted: z.boolean().optional(),
				primaryContact: z.int().optional(),
				followers: z.array(z.json()).min(1).optional(),
			}),
		}),
		z.looseObject({
			Status: z.literal('success'),
			Data: z.looseObject({ id: z.union([z.int(), z.string()]) }),
		}),
		(a) => ({
			method: 'POST',
			path: `/apis/activity/v4`,
			body: a.body,
			headers: { accessToken: 'fixture', 'x-linkname': 'acme.salesmate.io' },
		}),
	),
	'activity.updateAnActivity': operation(
		'Update an activity',
		'destructive',
		z.strictObject({
			recordId: z.int(),
			body: z.looseObject({
				title: z.string().min(1),
				dueDate: z.string().min(1).optional(),
				description: z.string().min(1).optional(),
				type: z.string().min(1).optional(),
				duration: z.int().optional(),
				tags: z.string().min(1).optional(),
				owner: z.int(),
				isCalendarInvite: z.boolean().optional(),
				isCompleted: z.boolean().optional(),
				primaryContact: z.int().optional(),
				followers: z.array(z.json()).min(1).optional(),
			}),
		}),
		z.looseObject({
			Status: z.literal('success'),
			Data: z
				.looseObject({ noteId: z.int().optional(), id: z.int().optional() })
				.optional(),
		}),
		(a) => ({
			method: 'PUT',
			path: `/apis/activity/v4/${encodeURIComponent(String(a['recordId']))}`,
			body: a.body,
			headers: { accessToken: 'fixture', 'x-linkname': 'acme.salesmate.io' },
		}),
	),
	'activity.searchAnActivity': operation(
		'Search an activity',
		'read',
		z.strictObject({
			query: z
				.strictObject({
					rows: z.int().min(1).max(250).optional(),
					from: z.int().nonnegative().optional(),
					viewType: z.string().min(1).optional(),
				})
				.optional(),
			body: z.looseObject({
				displayingFields: z.array(z.string()).min(1).optional(),
				filterQuery: z.json().optional(),
				sort: z.json().optional(),
				moduleId: z.int().optional(),
				reportType: z.string().min(1).optional(),
				getRecordsCount: z.boolean().optional(),
			}),
		}),
		z.looseObject({
			Status: z.literal('success'),
			Data: z.looseObject({ data: z.array(z.record(z.string(), z.json())) }),
		}),
		(a) => ({
			method: 'POST',
			path: `/apis/activity/v4/search`,
			query: a.query,
			body: a.body,
			headers: { accessToken: 'fixture', 'x-linkname': 'acme.salesmate.io' },
		}),
	),
	'activity.deleteAnActivity': operation(
		'Delete an activity',
		'destructive',
		z.strictObject({
			recordId: z.int(),
			query: z.strictObject({ hardDelete: z.boolean().optional() }).optional(),
		}),
		z.looseObject({
			Status: z.literal('success'),
			Data: z
				.looseObject({ noteId: z.int().optional(), id: z.int().optional() })
				.optional(),
		}),
		(a) => ({
			method: 'DELETE',
			path: `/apis/activity/v4/${encodeURIComponent(String(a['recordId']))}`,
			query: a.query,
			headers: { accessToken: 'fixture', 'x-linkname': 'acme.salesmate.io' },
		}),
	),
	'lookUpFields.addUpdateSingleLookupField': operation(
		'Add/Update Single lookup field',
		'write',
		z.strictObject({
			module: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			recordId: z.int(),
			body: z.record(z.string().min(1), z.int()),
		}),
		z.looseObject({
			Status: z.literal('success'),
			Data: z
				.looseObject({ noteId: z.int().optional(), id: z.int().optional() })
				.optional(),
		}),
		(a) => ({
			method: 'PUT',
			path: `/apis/${encodeURIComponent(String(a['module']))}/v4/${encodeURIComponent(String(a['recordId']))}`,
			body: a.body,
			headers: { accessToken: 'fixture', 'x-linkname': 'acme.salesmate.io' },
		}),
	),
	'lookUpFields.addUpdateMultipleLookupField': operation(
		'Add/Update Multiple Lookup field',
		'write',
		z.strictObject({
			module: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			recordId: z.int(),
			body: z.record(
				z.string().min(1),
				z.array(z.object({ id: z.int(), name: z.string() })),
			),
		}),
		z.looseObject({
			Status: z.literal('success'),
			Data: z
				.looseObject({ noteId: z.int().optional(), id: z.int().optional() })
				.optional(),
		}),
		(a) => ({
			method: 'PUT',
			path: `/apis/${encodeURIComponent(String(a['module']))}/v4/${encodeURIComponent(String(a['recordId']))}`,
			body: a.body,
			headers: { accessToken: 'fixture', 'x-linkname': 'acme.salesmate.io' },
		}),
	),
	'contactNotes.addNewNote': operation(
		'add new note',
		'write',
		z.strictObject({
			recordId: z.int(),
			body: z.looseObject({
				note: z.string().min(1),
				attachments: z.array(z.json()).min(1).optional(),
				type: z.string().min(1).optional(),
			}),
		}),
		z.looseObject({
			Status: z.literal('success'),
			Data: z
				.looseObject({ noteId: z.int().optional(), id: z.int().optional() })
				.optional(),
		}),
		(a) => ({
			method: 'POST',
			path: `/apis/contact/v4/modules/1/object/${encodeURIComponent(String(a['recordId']))}/notes`,
			body: a.body,
			headers: { accessToken: 'fixture', 'x-linkname': 'acme.salesmate.io' },
		}),
	),
	'contactNotes.updateNote': operation(
		'Update Note',
		'write',
		z.strictObject({
			recordId: z.int(),
			noteId: z.int(),
			body: z.looseObject({
				note: z.string().min(1),
				attachments: z.array(z.json()).min(1).optional(),
				type: z.string().min(1).optional(),
			}),
		}),
		z.looseObject({
			Status: z.literal('success'),
			Data: z
				.looseObject({ noteId: z.int().optional(), id: z.int().optional() })
				.optional(),
		}),
		(a) => ({
			method: 'PUT',
			path: `/apis/contact/v4/modules/1/object/${encodeURIComponent(String(a['recordId']))}/notes/${encodeURIComponent(String(a['noteId']))}`,
			body: a.body,
			headers: { accessToken: 'fixture', 'x-linkname': 'acme.salesmate.io' },
		}),
	),
	'contactNotes.pinNoteInContact': operation(
		'pin note in contact',
		'write',
		z.strictObject({
			recordId: z.int(),
			noteId: z.int(),
			body: z.strictObject({}),
		}),
		z.looseObject({
			Status: z.literal('success'),
			Data: z
				.looseObject({ noteId: z.int().optional(), id: z.int().optional() })
				.optional(),
		}),
		(a) => ({
			method: 'PATCH',
			path: `/apis/contact/v4/modules/1/object/${encodeURIComponent(String(a['recordId']))}/notes/${encodeURIComponent(String(a['noteId']))}/pin-it`,
			body: a.body,
			headers: { accessToken: 'fixture', 'x-linkname': 'acme.salesmate.io' },
		}),
	),
	'contactNotes.unPinNoteInContact': operation(
		'un-pin note in contact',
		'write',
		z.strictObject({
			objectId: z.int(),
			noteId: z.int(),
			body: z.strictObject({}),
		}),
		z.looseObject({
			Status: z.literal('success'),
			Data: z
				.looseObject({ noteId: z.int().optional(), id: z.int().optional() })
				.optional(),
		}),
		(a) => ({
			method: 'PATCH',
			path: `/apis/contact/v4/modules/1/object/${encodeURIComponent(String(a['objectId']))}/notes/${encodeURIComponent(String(a['noteId']))}/unpin-it`,
			body: a.body,
			headers: { accessToken: 'fixture', 'x-linkname': 'acme.salesmate.io' },
		}),
	),
	'contactNotes.deleteNote': operation(
		'Delete Note',
		'destructive',
		z.strictObject({ recordId: z.int(), noteId: z.int() }),
		z.looseObject({
			Status: z.literal('success'),
			Data: z
				.looseObject({ noteId: z.int().optional(), id: z.int().optional() })
				.optional(),
		}),
		(a) => ({
			method: 'DELETE',
			path: `/apis/contact/v4/modules/1/object/${encodeURIComponent(String(a['recordId']))}/notes/${encodeURIComponent(String(a['noteId']))}`,
			headers: { accessToken: 'fixture', 'x-linkname': 'acme.salesmate.io' },
		}),
	),
	'companyNotes.createNewNote': operation(
		'create new note',
		'write',
		z.strictObject({
			recordId: z.int(),
			body: z.looseObject({
				note: z.string().min(1),
				attachments: z.array(z.json()).min(1).optional(),
				type: z.string().min(1).optional(),
			}),
		}),
		z.looseObject({
			Status: z.literal('success'),
			Data: z
				.looseObject({ noteId: z.int().optional(), id: z.int().optional() })
				.optional(),
		}),
		(a) => ({
			method: 'POST',
			path: `/apis/company/v4/modules/5/object/${encodeURIComponent(String(a['recordId']))}/notes`,
			body: a.body,
			headers: { accessToken: 'fixture', 'x-linkname': 'acme.salesmate.io' },
		}),
	),
	'companyNotes.updateNote': operation(
		'Update note',
		'write',
		z.strictObject({
			recordId: z.int(),
			noteId: z.int(),
			body: z.looseObject({
				note: z.string().min(1),
				attachments: z.array(z.json()).min(1).optional(),
				type: z.string().min(1).optional(),
			}),
		}),
		z.looseObject({
			Status: z.literal('success'),
			Data: z
				.looseObject({ noteId: z.int().optional(), id: z.int().optional() })
				.optional(),
		}),
		(a) => ({
			method: 'PUT',
			path: `/apis/company/v4/modules/5/object/${encodeURIComponent(String(a['recordId']))}/notes/${encodeURIComponent(String(a['noteId']))}`,
			body: a.body,
			headers: { accessToken: 'fixture', 'x-linkname': 'acme.salesmate.io' },
		}),
	),
	'companyNotes.pinNote': operation(
		'pin note',
		'write',
		z.strictObject({
			recordId: z.int(),
			noteId: z.int(),
			body: z.strictObject({}),
		}),
		z.looseObject({
			Status: z.literal('success'),
			Data: z
				.looseObject({ noteId: z.int().optional(), id: z.int().optional() })
				.optional(),
		}),
		(a) => ({
			method: 'PATCH',
			path: `/apis/company/v4/modules/5/object/${encodeURIComponent(String(a['recordId']))}/notes/${encodeURIComponent(String(a['noteId']))}/pin-it`,
			body: a.body,
			headers: { accessToken: 'fixture', 'x-linkname': 'acme.salesmate.io' },
		}),
	),
	'companyNotes.unPinNote': operation(
		'un-pin note',
		'write',
		z.strictObject({
			recordId: z.int(),
			noteId: z.int(),
			body: z.strictObject({}),
		}),
		z.looseObject({
			Status: z.literal('success'),
			Data: z
				.looseObject({ noteId: z.int().optional(), id: z.int().optional() })
				.optional(),
		}),
		(a) => ({
			method: 'PATCH',
			path: `/apis/company/v4/modules/5/object/${encodeURIComponent(String(a['recordId']))}/notes/${encodeURIComponent(String(a['noteId']))}/unpin-it`,
			body: a.body,
			headers: { accessToken: 'fixture', 'x-linkname': 'acme.salesmate.io' },
		}),
	),
	'companyNotes.deleteNote': operation(
		'Delete note',
		'destructive',
		z.strictObject({ recordId: z.int(), noteId: z.int() }),
		z.looseObject({
			Status: z.literal('success'),
			Data: z
				.looseObject({ noteId: z.int().optional(), id: z.int().optional() })
				.optional(),
		}),
		(a) => ({
			method: 'DELETE',
			path: `/apis/company/v4/modules/5/object/${encodeURIComponent(String(a['recordId']))}/notes/${encodeURIComponent(String(a['noteId']))}`,
			headers: { accessToken: 'fixture', 'x-linkname': 'acme.salesmate.io' },
		}),
	),
	'dealNotes.addNewNote': operation(
		'Add new note',
		'write',
		z.strictObject({
			recordId: z.int(),
			body: z.looseObject({
				note: z.string().min(1),
				attachments: z.array(z.json()).min(1).optional(),
				type: z.string().min(1).optional(),
			}),
		}),
		z.looseObject({
			Status: z.literal('success'),
			Data: z
				.looseObject({ noteId: z.int().optional(), id: z.int().optional() })
				.optional(),
		}),
		(a) => ({
			method: 'POST',
			path: `/apis/deal/v4/modules/4/object/${encodeURIComponent(String(a['recordId']))}/notes`,
			body: a.body,
			headers: { accessToken: 'fixture', 'x-linkname': 'acme.salesmate.io' },
		}),
	),
	'dealNotes.updateANote': operation(
		'Update a note',
		'write',
		z.strictObject({
			recordId: z.int(),
			noteId: z.int(),
			body: z.looseObject({
				note: z.string().min(1),
				attachments: z.array(z.json()).min(1).optional(),
				type: z.string().min(1).optional(),
			}),
		}),
		z.looseObject({
			Status: z.literal('success'),
			Data: z
				.looseObject({ noteId: z.int().optional(), id: z.int().optional() })
				.optional(),
		}),
		(a) => ({
			method: 'PUT',
			path: `/apis/deal/v4/modules/4/object/${encodeURIComponent(String(a['recordId']))}/notes/${encodeURIComponent(String(a['noteId']))}`,
			body: a.body,
			headers: { accessToken: 'fixture', 'x-linkname': 'acme.salesmate.io' },
		}),
	),
	'dealNotes.pinANote': operation(
		'Pin a note',
		'write',
		z.strictObject({
			recordId: z.int(),
			noteId: z.int(),
			body: z.strictObject({}),
		}),
		z.looseObject({
			Status: z.literal('success'),
			Data: z
				.looseObject({ noteId: z.int().optional(), id: z.int().optional() })
				.optional(),
		}),
		(a) => ({
			method: 'PATCH',
			path: `/apis/deal/v4/modules/4/object/${encodeURIComponent(String(a['recordId']))}/notes/${encodeURIComponent(String(a['noteId']))}/pin-it`,
			body: a.body,
			headers: { accessToken: 'fixture', 'x-linkname': 'acme.salesmate.io' },
		}),
	),
	'dealNotes.unPinANote': operation(
		'Un-pin a note',
		'write',
		z.strictObject({
			recordId: z.int(),
			noteId: z.int(),
			body: z.strictObject({}),
		}),
		z.looseObject({
			Status: z.literal('success'),
			Data: z
				.looseObject({ noteId: z.int().optional(), id: z.int().optional() })
				.optional(),
		}),
		(a) => ({
			method: 'PATCH',
			path: `/apis/deal/v4/modules/4/object/${encodeURIComponent(String(a['recordId']))}/notes/${encodeURIComponent(String(a['noteId']))}/unpin-it`,
			body: a.body,
			headers: { accessToken: 'fixture', 'x-linkname': 'acme.salesmate.io' },
		}),
	),
	'dealNotes.deleteANote': operation(
		'Delete a note',
		'destructive',
		z.strictObject({ recordId: z.int(), noteId: z.int() }),
		z.looseObject({
			Status: z.literal('success'),
			Data: z
				.looseObject({ noteId: z.int().optional(), id: z.int().optional() })
				.optional(),
		}),
		(a) => ({
			method: 'DELETE',
			path: `/apis/deal/v4/modules/4/object/${encodeURIComponent(String(a['recordId']))}/notes/${encodeURIComponent(String(a['noteId']))}`,
			headers: { accessToken: 'fixture', 'x-linkname': 'acme.salesmate.io' },
		}),
	),
	'activityNotes.addNewNote': operation(
		'Add new Note',
		'write',
		z.strictObject({
			recordId: z.int(),
			body: z.looseObject({
				note: z.string().min(1),
				attachments: z.array(z.json()).min(1).optional(),
				type: z.string().min(1).optional(),
			}),
		}),
		z.looseObject({
			Status: z.literal('success'),
			Data: z
				.looseObject({ noteId: z.int().optional(), id: z.int().optional() })
				.optional(),
		}),
		(a) => ({
			method: 'POST',
			path: `/apis/activity/v4/modules/2/object/${encodeURIComponent(String(a['recordId']))}/notes`,
			body: a.body,
			headers: { accessToken: 'fixture', 'x-linkname': 'acme.salesmate.io' },
		}),
	),
	'activityNotes.updateANote': operation(
		'Update a note',
		'write',
		z.strictObject({
			recordId: z.int(),
			noteId: z.int(),
			body: z.looseObject({
				note: z.string().min(1),
				attachments: z.array(z.json()).min(1).optional(),
				type: z.string().min(1).optional(),
			}),
		}),
		z.looseObject({
			Status: z.literal('success'),
			Data: z
				.looseObject({ noteId: z.int().optional(), id: z.int().optional() })
				.optional(),
		}),
		(a) => ({
			method: 'PUT',
			path: `/apis/activity/v4/modules/2/object/${encodeURIComponent(String(a['recordId']))}/notes/${encodeURIComponent(String(a['noteId']))}`,
			body: a.body,
			headers: { accessToken: 'fixture', 'x-linkname': 'acme.salesmate.io' },
		}),
	),
	'activityNotes.pinANote': operation(
		'Pin a note',
		'write',
		z.strictObject({
			recordId: z.int(),
			noteId: z.int(),
			body: z.strictObject({}),
		}),
		z.looseObject({
			Status: z.literal('success'),
			Data: z
				.looseObject({ noteId: z.int().optional(), id: z.int().optional() })
				.optional(),
		}),
		(a) => ({
			method: 'PATCH',
			path: `/apis/activity/v4/modules/2/object/${encodeURIComponent(String(a['recordId']))}/notes/${encodeURIComponent(String(a['noteId']))}/pin-it`,
			body: a.body,
			headers: { accessToken: 'fixture', 'x-linkname': 'acme.salesmate.io' },
		}),
	),
	'activityNotes.unPinANote': operation(
		'Un-pin a note',
		'write',
		z.strictObject({
			recordId: z.int(),
			noteId: z.int(),
			body: z.strictObject({}),
		}),
		z.looseObject({
			Status: z.literal('success'),
			Data: z
				.looseObject({ noteId: z.int().optional(), id: z.int().optional() })
				.optional(),
		}),
		(a) => ({
			method: 'PATCH',
			path: `/apis/activity/v4/modules/2/object/${encodeURIComponent(String(a['recordId']))}/notes/${encodeURIComponent(String(a['noteId']))}/unpin-it`,
			body: a.body,
			headers: { accessToken: 'fixture', 'x-linkname': 'acme.salesmate.io' },
		}),
	),
	'activityNotes.deleteANote': operation(
		'Delete a note',
		'destructive',
		z.strictObject({ recordId: z.int(), noteId: z.int() }),
		z.looseObject({
			Status: z.literal('success'),
			Data: z
				.looseObject({ noteId: z.int().optional(), id: z.int().optional() })
				.optional(),
		}),
		(a) => ({
			method: 'DELETE',
			path: `/apis/activity/v4/modules/2/object/${encodeURIComponent(String(a['recordId']))}/notes/${encodeURIComponent(String(a['noteId']))}`,
			headers: { accessToken: 'fixture', 'x-linkname': 'acme.salesmate.io' },
		}),
	),
	'customModulesTicketQuotesNote.addNewNote': operation(
		'Add new note',
		'write',
		z.strictObject({
			moduleId: z.int(),
			objectId: z.int(),
			body: z.looseObject({
				note: z.string().min(1),
				attachments: z.array(z.json()).min(1).optional(),
				type: z.string().min(1).optional(),
			}),
		}),
		z.looseObject({
			Status: z.literal('success'),
			Data: z
				.looseObject({ noteId: z.int().optional(), id: z.int().optional() })
				.optional(),
		}),
		(a) => ({
			method: 'POST',
			path: `/apis/module/v4/modules/${encodeURIComponent(String(a['moduleId']))}/objects/${encodeURIComponent(String(a['objectId']))}/notes`,
			body: a.body,
			headers: { accessToken: 'fixture', 'x-linkname': 'acme.salesmate.io' },
		}),
	),
	'customModulesTicketQuotesNote.updateANote': operation(
		'Update a note',
		'write',
		z.strictObject({
			moduleId: z.int(),
			objectId: z.int(),
			noteId: z.int(),
			body: z.looseObject({
				note: z.string().min(1),
				attachments: z.array(z.json()).min(1).optional(),
				type: z.string().min(1).optional(),
			}),
		}),
		z.looseObject({
			Status: z.literal('success'),
			Data: z
				.looseObject({ noteId: z.int().optional(), id: z.int().optional() })
				.optional(),
		}),
		(a) => ({
			method: 'PUT',
			path: `/apis/module/v4/modules/${encodeURIComponent(String(a['moduleId']))}/objects/${encodeURIComponent(String(a['objectId']))}/notes/${encodeURIComponent(String(a['noteId']))}`,
			body: a.body,
			headers: { accessToken: 'fixture', 'x-linkname': 'acme.salesmate.io' },
		}),
	),
	'customModulesTicketQuotesNote.pinANote': operation(
		'Pin a note',
		'write',
		z.strictObject({
			moduleId: z.int(),
			objectId: z.int(),
			noteId: z.int(),
			body: z.strictObject({}),
		}),
		z.looseObject({
			Status: z.literal('success'),
			Data: z
				.looseObject({ noteId: z.int().optional(), id: z.int().optional() })
				.optional(),
		}),
		(a) => ({
			method: 'PATCH',
			path: `/apis/module/v4/modules/${encodeURIComponent(String(a['moduleId']))}/objects/${encodeURIComponent(String(a['objectId']))}/notes/${encodeURIComponent(String(a['noteId']))}/pin-it`,
			body: a.body,
			headers: { accessToken: 'fixture', 'x-linkname': 'acme.salesmate.io' },
		}),
	),
	'customModulesTicketQuotesNote.unPinANote': operation(
		'Un-pin a note',
		'write',
		z.strictObject({
			moduleId: z.int(),
			objectId: z.int(),
			noteId: z.int(),
			body: z.strictObject({}),
		}),
		z.looseObject({
			Status: z.literal('success'),
			Data: z
				.looseObject({ noteId: z.int().optional(), id: z.int().optional() })
				.optional(),
		}),
		(a) => ({
			method: 'PATCH',
			path: `/apis/module/v4/modules/${encodeURIComponent(String(a['moduleId']))}/objects/${encodeURIComponent(String(a['objectId']))}/notes/${encodeURIComponent(String(a['noteId']))}/unpin`,
			body: a.body,
			headers: { accessToken: 'fixture', 'x-linkname': 'acme.salesmate.io' },
		}),
	),
	'customModulesTicketQuotesNote.deleteANote': operation(
		'Delete a note',
		'destructive',
		z.strictObject({ moduleId: z.int(), objectId: z.int(), noteId: z.int() }),
		z.looseObject({
			Status: z.literal('success'),
			Data: z
				.looseObject({ noteId: z.int().optional(), id: z.int().optional() })
				.optional(),
		}),
		(a) => ({
			method: 'DELETE',
			path: `/apis/module/v4/modules/${encodeURIComponent(String(a['moduleId']))}/objects/${encodeURIComponent(String(a['objectId']))}/notes/${encodeURIComponent(String(a['noteId']))}`,
			headers: { accessToken: 'fixture', 'x-linkname': 'acme.salesmate.io' },
		}),
	),
	'notes.getAllNotesOfARecord': operation(
		'Get All Notes of a record',
		'read',
		z.strictObject({ moduleId: z.int(), objectId: z.int() }),
		z.looseObject({
			Status: z.literal('success'),
			Data: z.array(z.looseObject({ id: z.union([z.number(), z.string()]) })),
		}),
		(a) => ({
			method: 'GET',
			path: `/apis/module/v4/modules/${encodeURIComponent(String(a['moduleId']))}/objects/${encodeURIComponent(String(a['objectId']))}/notes`,
			headers: { accessToken: 'fixture', 'x-linkname': 'acme.salesmate.io' },
		}),
	),
	'notes.getNoteAttachment': operation(
		'Get Note Attachment',
		'read',
		z.strictObject({
			moduleId: z.int(),
			objectId: z.int(),
			noteId: z.int(),
			attachmentId: z.int(),
		}),
		z.looseObject({
			Status: z.literal('success'),
			Data: z.looseObject({ url: z.url() }),
		}),
		(a) => ({
			method: 'GET',
			path: `/apis/module/v4/modules/${encodeURIComponent(String(a['moduleId']))}/objects/${encodeURIComponent(String(a['objectId']))}/notes/${encodeURIComponent(String(a['noteId']))}/attachments/${encodeURIComponent(String(a['attachmentId']))}`,
			headers: { accessToken: 'fixture', 'x-linkname': 'acme.salesmate.io' },
		}),
	),
	'notes.getNotesDetailsById': operation(
		'Get notes details by id',
		'read',
		z.strictObject({ moduleId: z.int(), objectId: z.int(), noteId: z.int() }),
		z.looseObject({
			Status: z.literal('success'),
			Data: z.looseObject({ id: z.union([z.int(), z.string()]) }),
		}),
		(a) => ({
			method: 'GET',
			path: `/apis/module/v4/modules/${encodeURIComponent(String(a['moduleId']))}/objects/${encodeURIComponent(String(a['objectId']))}/notes/${encodeURIComponent(String(a['noteId']))}`,
			headers: { accessToken: 'fixture', 'x-linkname': 'acme.salesmate.io' },
		}),
	),
	'customModule.createACustomModuleRecord': operation(
		'Create a Custom Module Record',
		'write',
		z.strictObject({
			moduleId: z.int(),
			body: z.looseObject({
				owner: z.int(),
				tags: z.string().min(1).optional(),
				pipeline: z.string().min(1).optional(),
				stage: z.string().min(1).optional(),
			}),
		}),
		z.looseObject({
			Status: z.literal('success'),
			Data: z.looseObject({ id: z.union([z.int(), z.string()]) }),
		}),
		(a) => ({
			method: 'POST',
			path: `/apis/module/v4/${encodeURIComponent(String(a['moduleId']))}/records`,
			body: a.body,
			headers: { accessToken: 'fixture', 'x-linkname': 'acme.salesmate.io' },
		}),
	),
	'customModule.updateACustomModuleRecord': operation(
		'Update a Custom Module Record',
		'write',
		z.strictObject({
			moduleId: z.int(),
			recordId: z.int(),
			body: z.looseObject({ owner: z.int(), name: z.string().min(1) }),
		}),
		z.looseObject({
			Status: z.literal('success'),
			Data: z
				.looseObject({ noteId: z.int().optional(), id: z.int().optional() })
				.optional(),
		}),
		(a) => ({
			method: 'PUT',
			path: `/apis/module/v4/${encodeURIComponent(String(a['moduleId']))}/records/${encodeURIComponent(String(a['recordId']))}`,
			body: a.body,
			headers: { accessToken: 'fixture', 'x-linkname': 'acme.salesmate.io' },
		}),
	),
	'customModule.getACustomModuleRecordDetails': operation(
		'Get a Custom Module Record Details',
		'read',
		z.strictObject({
			moduleId: z.int(),
			recordId: z.int(),
			query: z
				.strictObject({ fieldsToQuery: z.string().min(1).optional() })
				.optional(),
		}),
		z.looseObject({
			Status: z.literal('success'),
			Data: z.looseObject({ id: z.union([z.int(), z.string()]) }),
		}),
		(a) => ({
			method: 'GET',
			path: `/apis/module/v4/${encodeURIComponent(String(a['moduleId']))}/records/${encodeURIComponent(String(a['recordId']))}`,
			query: a.query,
			headers: { accessToken: 'fixture', 'x-linkname': 'acme.salesmate.io' },
		}),
	),
	'customModule.deleteACustomModuleRecord': operation(
		'Delete a Custom Module Record',
		'destructive',
		z.strictObject({
			moduleId: z.int(),
			recordId: z.int(),
			query: z.strictObject({ hardDelete: z.boolean().optional() }).optional(),
		}),
		z.looseObject({
			Status: z.literal('success'),
			Data: z
				.looseObject({ noteId: z.int().optional(), id: z.int().optional() })
				.optional(),
		}),
		(a) => ({
			method: 'DELETE',
			path: `/apis/module/v4/${encodeURIComponent(String(a['moduleId']))}/records/${encodeURIComponent(String(a['recordId']))}`,
			query: a.query,
			headers: { accessToken: 'fixture', 'x-linkname': 'acme.salesmate.io' },
		}),
	),
	'customModule.searchACustomModuleRecord': operation(
		'Search a Custom Module Record',
		'read',
		z.strictObject({
			query: z
				.strictObject({
					rows: z.int().min(1).max(250).optional(),
					from: z.int().nonnegative().optional(),
				})
				.optional(),
			body: z.looseObject({
				moduleId: z.int(),
				pipeline: z.string().min(1).optional(),
				reportType: z.string().min(1).optional(),
				getRecordsCount: z.boolean().optional(),
				getRecords: z.boolean().optional(),
				displayingFields: z.array(z.string()).min(1).optional(),
				filterQuery: z.json().optional(),
				sort: z.array(z.json()).min(1).optional(),
			}),
		}),
		z.looseObject({
			Status: z.literal('success'),
			Data: z.looseObject({ data: z.array(z.record(z.string(), z.json())) }),
		}),
		(a) => ({
			method: 'POST',
			path: `/apis/module/v4/records/search`,
			query: a.query,
			body: a.body,
			headers: { accessToken: 'fixture', 'x-linkname': 'acme.salesmate.io' },
		}),
	),
};
export const salesmateEndpoints = {
	user: { getActiveUsers: operations['user.getActiveUsers'].endpoint },
	moduleIds: { getModuleIDs: operations['moduleIds.getModuleIDs'].endpoint },
	products: {
		addAProduct: operations['products.addAProduct'].endpoint,
		addProductWithVariant:
			operations['products.addProductWithVariant'].endpoint,
		updateAProduct: operations['products.updateAProduct'].endpoint,
		searchAProduct: operations['products.searchAProduct'].endpoint,
		deleteAProduct: operations['products.deleteAProduct'].endpoint,
		deleteMultipleProductsInBulk:
			operations['products.deleteMultipleProductsInBulk'].endpoint,
	},
	lookUpFields: {
		fetchDetailsOfALookupField:
			operations['lookUpFields.fetchDetailsOfALookupField'].endpoint,
		addUpdateSingleLookupField:
			operations['lookUpFields.addUpdateSingleLookupField'].endpoint,
		addUpdateMultipleLookupField:
			operations['lookUpFields.addUpdateMultipleLookupField'].endpoint,
	},
	contact: {
		getAContact: operations['contact.getAContact'].endpoint,
		addAContact: operations['contact.addAContact'].endpoint,
		updateAContact: operations['contact.updateAContact'].endpoint,
		searchContacts: operations['contact.searchContacts'].endpoint,
		deleteAContact: operations['contact.deleteAContact'].endpoint,
	},
	company: {
		getACompany: operations['company.getACompany'].endpoint,
		addACompany: operations['company.addACompany'].endpoint,
		updateACompany: operations['company.updateACompany'].endpoint,
		searchACompany: operations['company.searchACompany'].endpoint,
		deleteACompany: operations['company.deleteACompany'].endpoint,
	},
	deal: {
		getADeal: operations['deal.getADeal'].endpoint,
		addADeal: operations['deal.addADeal'].endpoint,
		updateADeal: operations['deal.updateADeal'].endpoint,
		searchADeal: operations['deal.searchADeal'].endpoint,
		deleteADeal: operations['deal.deleteADeal'].endpoint,
	},
	activity: {
		getAnActivity: operations['activity.getAnActivity'].endpoint,
		addAnActivity: operations['activity.addAnActivity'].endpoint,
		updateAnActivity: operations['activity.updateAnActivity'].endpoint,
		searchAnActivity: operations['activity.searchAnActivity'].endpoint,
		deleteAnActivity: operations['activity.deleteAnActivity'].endpoint,
	},
	contactNotes: {
		addNewNote: operations['contactNotes.addNewNote'].endpoint,
		updateNote: operations['contactNotes.updateNote'].endpoint,
		pinNoteInContact: operations['contactNotes.pinNoteInContact'].endpoint,
		unPinNoteInContact: operations['contactNotes.unPinNoteInContact'].endpoint,
		deleteNote: operations['contactNotes.deleteNote'].endpoint,
	},
	companyNotes: {
		createNewNote: operations['companyNotes.createNewNote'].endpoint,
		updateNote: operations['companyNotes.updateNote'].endpoint,
		pinNote: operations['companyNotes.pinNote'].endpoint,
		unPinNote: operations['companyNotes.unPinNote'].endpoint,
		deleteNote: operations['companyNotes.deleteNote'].endpoint,
	},
	dealNotes: {
		addNewNote: operations['dealNotes.addNewNote'].endpoint,
		updateANote: operations['dealNotes.updateANote'].endpoint,
		pinANote: operations['dealNotes.pinANote'].endpoint,
		unPinANote: operations['dealNotes.unPinANote'].endpoint,
		deleteANote: operations['dealNotes.deleteANote'].endpoint,
	},
	activityNotes: {
		addNewNote: operations['activityNotes.addNewNote'].endpoint,
		updateANote: operations['activityNotes.updateANote'].endpoint,
		pinANote: operations['activityNotes.pinANote'].endpoint,
		unPinANote: operations['activityNotes.unPinANote'].endpoint,
		deleteANote: operations['activityNotes.deleteANote'].endpoint,
	},
	customModulesTicketQuotesNote: {
		addNewNote: operations['customModulesTicketQuotesNote.addNewNote'].endpoint,
		updateANote:
			operations['customModulesTicketQuotesNote.updateANote'].endpoint,
		pinANote: operations['customModulesTicketQuotesNote.pinANote'].endpoint,
		unPinANote: operations['customModulesTicketQuotesNote.unPinANote'].endpoint,
		deleteANote:
			operations['customModulesTicketQuotesNote.deleteANote'].endpoint,
	},
	notes: {
		getAllNotesOfARecord: operations['notes.getAllNotesOfARecord'].endpoint,
		getNoteAttachment: operations['notes.getNoteAttachment'].endpoint,
		getNotesDetailsById: operations['notes.getNotesDetailsById'].endpoint,
	},
	customModule: {
		createACustomModuleRecord:
			operations['customModule.createACustomModuleRecord'].endpoint,
		updateACustomModuleRecord:
			operations['customModule.updateACustomModuleRecord'].endpoint,
		getACustomModuleRecordDetails:
			operations['customModule.getACustomModuleRecordDetails'].endpoint,
		deleteACustomModuleRecord:
			operations['customModule.deleteACustomModuleRecord'].endpoint,
		searchACustomModuleRecord:
			operations['customModule.searchACustomModuleRecord'].endpoint,
	},
};
type OperationId = keyof typeof operations;
function selectOperations<T>(
	select: (entry: (typeof operations)[OperationId]) => T,
): Record<OperationId, T> {
	return Object.fromEntries(
		Object.entries(operations).map(([name, op]) => [name, select(op)]),
	) as Record<OperationId, T>;
}
export const salesmateEndpointSchemas = selectOperations(
	({ input, output }) => ({
		input,
		output,
	}),
);
export const salesmateEndpointMeta = selectOperations(
	({ riskLevel, description }) => ({
		riskLevel,
		description,
	}),
);

export const salesmateEndpointInputSchemas = selectOperations(
	({ input }) => input,
);
export const salesmateEndpointOutputSchemas = selectOperations(
	({ output }) => output,
);
