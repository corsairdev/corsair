import type { CorsairEndpoint } from 'corsair/core';
import { z } from 'zod';
import type { Request } from '../client';
import { send } from '../client';
import type { CommercetoolsContext } from '../index';

function operation<I extends z.ZodType, O extends z.ZodType>(
	description: string,
	riskLevel: 'read' | 'destructive' | 'write',
	input: I,
	output: O,
	wire: (args: z.output<I>) => Request,
) {
	const endpoint: CorsairEndpoint<
		CommercetoolsContext,
		z.input<I>,
		z.output<O>
	> = async (ctx, args) => {
		const parsed = input.safeParse(args);
		if (!parsed.success) {
			const issue = parsed.error.issues[0];
			throw new Error('Invalid Commercetools input (' + issue?.code + ')');
		}
		const result = output.safeParse(await send(ctx.key, wire(parsed.data)));
		if (!result.success)
			throw new Error(
				'Unexpected Commercetools response. ' +
					(riskLevel === 'read'
						? 'Check the API version.'
						: 'Check the account before resubmitting.'),
			);
		return result.data;
	};
	return { endpoint, description, riskLevel, input, output };
}
const segment = z
	.string()
	.min(1)
	.refine((v) => v !== '.' && v !== '..' && !/[\x00-\x1f\x7f]/.test(v));

// Receiver URLs, credentials and custom headers must stay out of responses.
const webhookMetadata = z.object({
	id: z.string(),
	version: z.int().nullish(),
	key: z.string().nullish(),
	createdAt: z.string().nullish(),
	lastModifiedAt: z.string().nullish(),
	status: z.string().nullish(),
});
function queryFields(
	prefix: 'var' | 'text',
	fields?: Record<string, string | string[]>,
) {
	return Object.fromEntries(
		Object.entries(fields ?? {}).map(([key, value]) => [
			prefix + '.' + key,
			value,
		]),
	);
}
const operations = {
	'project.get': operation(
		'Get project',
		'read',
		z.strictObject({}),
		z.looseObject({
			key: z.string(),
			version: z.int().nullish(),
			name: z.string().nullish(),
			createdAt: z.string().nullish(),
		}),
		(a) => ({ path: `` }),
	),
	'asAssociate.getByAssociateIdBusinessUnits': operation(
		'Get /as-associate/{associateId}/business-units',
		'read',
		z.strictObject({
			associateId: segment,
			expand: z.array(z.string()).optional(),
			sort: z.array(z.string()).optional(),
			limit: z.number().optional(),
			offset: z.number().optional(),
			withTotal: z.boolean().optional(),
			where: z.array(z.string()).optional(),
			variables: z
				.record(
					z.string().regex(/^[a-zA-Z0-9]+$/),
					z.union([z.string(), z.array(z.string())]),
				)
				.optional(),
		}),
		z.looseObject({
			results: z.array(z.record(z.string(), z.json())),
			count: z.int().nullish(),
			limit: z.int().nullish(),
			offset: z.int().nullish(),
			total: z.int().nullish(),
		}),
		(a) => ({
			path: `/as-associate/${encodeURIComponent(a['associateId'])}/business-units`,
			query: {
				expand: a['expand'],
				sort: a['sort'],
				limit: a['limit'],
				offset: a['offset'],
				withTotal: a['withTotal'],
				where: a['where'],
				...queryFields('var', a.variables),
			},
		}),
	),
	'asAssociate.getByAssociateIdBusinessUnitsById': operation(
		'Get /as-associate/{associateId}/business-units/{ID}',
		'read',
		z.strictObject({
			associateId: segment,
			ID: segment,
			expand: z.array(z.string()).optional(),
		}),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			name: z.string().nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
		}),
		(a) => ({
			path: `/as-associate/${encodeURIComponent(a['associateId'])}/business-units/${encodeURIComponent(a['ID'])}`,
			query: { expand: a['expand'] },
		}),
	),
	'asAssociate.getByAssociateIdBusinessUnitsKeyByKey': operation(
		'Get /as-associate/{associateId}/business-units/key={key}',
		'read',
		z.strictObject({
			associateId: segment,
			key: segment,
			expand: z.array(z.string()).optional(),
		}),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			name: z.string().nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
		}),
		(a) => ({
			path: `/as-associate/${encodeURIComponent(a['associateId'])}/business-units/key=${encodeURIComponent(a['key'])}`,
			query: { expand: a['expand'] },
		}),
	),
	'asAssociate.getByAssociateIdInBusinessUnitKeyByBusinessUnitKeyApprovalFlows':
		operation(
			'Get /as-associate/{associateId}/in-business-unit/key={businessUnitKey}/approval-flows',
			'read',
			z.strictObject({
				associateId: segment,
				businessUnitKey: segment,
				expand: z.array(z.string()).optional(),
				sort: z.array(z.string()).optional(),
				limit: z.number().optional(),
				offset: z.number().optional(),
				withTotal: z.boolean().optional(),
				where: z.array(z.string()).optional(),
				variables: z
					.record(
						z.string().regex(/^[a-zA-Z0-9]+$/),
						z.union([z.string(), z.array(z.string())]),
					)
					.optional(),
			}),
			z.looseObject({
				results: z.array(z.record(z.string(), z.json())),
				count: z.int().nullish(),
				limit: z.int().nullish(),
				offset: z.int().nullish(),
				total: z.int().nullish(),
			}),
			(a) => ({
				path: `/as-associate/${encodeURIComponent(a['associateId'])}/in-business-unit/key=${encodeURIComponent(a['businessUnitKey'])}/approval-flows`,
				query: {
					expand: a['expand'],
					sort: a['sort'],
					limit: a['limit'],
					offset: a['offset'],
					withTotal: a['withTotal'],
					where: a['where'],
					...queryFields('var', a.variables),
				},
			}),
		),
	'asAssociate.getByAssociateIdInBusinessUnitKeyByBusinessUnitKeyApprovalFlowsById':
		operation(
			'Get /as-associate/{associateId}/in-business-unit/key={businessUnitKey}/approval-flows/{ID}',
			'read',
			z.strictObject({
				associateId: segment,
				businessUnitKey: segment,
				ID: segment,
				expand: z.array(z.string()).optional(),
			}),
			z.looseObject({
				id: z.string(),
				version: z.int().nullish(),
				createdAt: z.string().nullish(),
				lastModifiedAt: z.string().nullish(),
			}),
			(a) => ({
				path: `/as-associate/${encodeURIComponent(a['associateId'])}/in-business-unit/key=${encodeURIComponent(a['businessUnitKey'])}/approval-flows/${encodeURIComponent(a['ID'])}`,
				query: { expand: a['expand'] },
			}),
		),
	'asAssociate.getByAssociateIdInBusinessUnitKeyByBusinessUnitKeyApprovalRules':
		operation(
			'Get /as-associate/{associateId}/in-business-unit/key={businessUnitKey}/approval-rules',
			'read',
			z.strictObject({
				associateId: segment,
				businessUnitKey: segment,
				expand: z.array(z.string()).optional(),
				sort: z.array(z.string()).optional(),
				limit: z.number().optional(),
				offset: z.number().optional(),
				withTotal: z.boolean().optional(),
				where: z.array(z.string()).optional(),
				variables: z
					.record(
						z.string().regex(/^[a-zA-Z0-9]+$/),
						z.union([z.string(), z.array(z.string())]),
					)
					.optional(),
			}),
			z.looseObject({
				results: z.array(z.record(z.string(), z.json())),
				count: z.int().nullish(),
				limit: z.int().nullish(),
				offset: z.int().nullish(),
				total: z.int().nullish(),
			}),
			(a) => ({
				path: `/as-associate/${encodeURIComponent(a['associateId'])}/in-business-unit/key=${encodeURIComponent(a['businessUnitKey'])}/approval-rules`,
				query: {
					expand: a['expand'],
					sort: a['sort'],
					limit: a['limit'],
					offset: a['offset'],
					withTotal: a['withTotal'],
					where: a['where'],
					...queryFields('var', a.variables),
				},
			}),
		),
	'asAssociate.getByAssociateIdInBusinessUnitKeyByBusinessUnitKeyApprovalRulesById':
		operation(
			'Get /as-associate/{associateId}/in-business-unit/key={businessUnitKey}/approval-rules/{ID}',
			'read',
			z.strictObject({
				associateId: segment,
				businessUnitKey: segment,
				ID: segment,
				expand: z.array(z.string()).optional(),
			}),
			z.looseObject({
				id: z.string(),
				version: z.int().nullish(),
				name: z.string().nullish(),
				key: z.string().nullish(),
				createdAt: z.string().nullish(),
				lastModifiedAt: z.string().nullish(),
			}),
			(a) => ({
				path: `/as-associate/${encodeURIComponent(a['associateId'])}/in-business-unit/key=${encodeURIComponent(a['businessUnitKey'])}/approval-rules/${encodeURIComponent(a['ID'])}`,
				query: { expand: a['expand'] },
			}),
		),
	'asAssociate.getByAssociateIdInBusinessUnitKeyByBusinessUnitKeyApprovalRulesKeyByKey':
		operation(
			'Get /as-associate/{associateId}/in-business-unit/key={businessUnitKey}/approval-rules/key={key}',
			'read',
			z.strictObject({
				associateId: segment,
				businessUnitKey: segment,
				key: segment,
				expand: z.array(z.string()).optional(),
			}),
			z.looseObject({
				id: z.string(),
				version: z.int().nullish(),
				name: z.string().nullish(),
				key: z.string().nullish(),
				createdAt: z.string().nullish(),
				lastModifiedAt: z.string().nullish(),
			}),
			(a) => ({
				path: `/as-associate/${encodeURIComponent(a['associateId'])}/in-business-unit/key=${encodeURIComponent(a['businessUnitKey'])}/approval-rules/key=${encodeURIComponent(a['key'])}`,
				query: { expand: a['expand'] },
			}),
		),
	'asAssociate.getByAssociateIdInBusinessUnitKeyByBusinessUnitKeyCarts':
		operation(
			'Get /as-associate/{associateId}/in-business-unit/key={businessUnitKey}/carts',
			'read',
			z.strictObject({
				associateId: segment,
				businessUnitKey: segment,
				expand: z.array(z.string()).optional(),
				sort: z.array(z.string()).optional(),
				limit: z.number().optional(),
				offset: z.number().optional(),
				withTotal: z.boolean().optional(),
				where: z.array(z.string()).optional(),
				variables: z
					.record(
						z.string().regex(/^[a-zA-Z0-9]+$/),
						z.union([z.string(), z.array(z.string())]),
					)
					.optional(),
			}),
			z.looseObject({
				results: z.array(z.record(z.string(), z.json())),
				count: z.int().nullish(),
				limit: z.int().nullish(),
				offset: z.int().nullish(),
				total: z.int().nullish(),
			}),
			(a) => ({
				path: `/as-associate/${encodeURIComponent(a['associateId'])}/in-business-unit/key=${encodeURIComponent(a['businessUnitKey'])}/carts`,
				query: {
					expand: a['expand'],
					sort: a['sort'],
					limit: a['limit'],
					offset: a['offset'],
					withTotal: a['withTotal'],
					where: a['where'],
					...queryFields('var', a.variables),
				},
			}),
		),
	'asAssociate.getByAssociateIdInBusinessUnitKeyByBusinessUnitKeyCartsById':
		operation(
			'Get /as-associate/{associateId}/in-business-unit/key={businessUnitKey}/carts/{ID}',
			'read',
			z.strictObject({
				associateId: segment,
				businessUnitKey: segment,
				ID: segment,
				expand: z.array(z.string()).optional(),
			}),
			z.looseObject({
				id: z.string(),
				version: z.int().nullish(),
				key: z.string().nullish(),
				createdAt: z.string().nullish(),
				lastModifiedAt: z.string().nullish(),
				cartState: z.enum(['Active', 'Merged', 'Ordered', 'Frozen']).nullish(),
				totalPrice: z.record(z.string(), z.json()).nullish(),
				customerId: z.string().nullish(),
			}),
			(a) => ({
				path: `/as-associate/${encodeURIComponent(a['associateId'])}/in-business-unit/key=${encodeURIComponent(a['businessUnitKey'])}/carts/${encodeURIComponent(a['ID'])}`,
				query: { expand: a['expand'] },
			}),
		),
	'asAssociate.getByAssociateIdInBusinessUnitKeyByBusinessUnitKeyCartsKeyByKey':
		operation(
			'Get /as-associate/{associateId}/in-business-unit/key={businessUnitKey}/carts/key={key}',
			'read',
			z.strictObject({
				associateId: segment,
				businessUnitKey: segment,
				key: segment,
				expand: z.array(z.string()).optional(),
			}),
			z.looseObject({
				id: z.string(),
				version: z.int().nullish(),
				key: z.string().nullish(),
				createdAt: z.string().nullish(),
				lastModifiedAt: z.string().nullish(),
				cartState: z.enum(['Active', 'Merged', 'Ordered', 'Frozen']).nullish(),
				totalPrice: z.record(z.string(), z.json()).nullish(),
				customerId: z.string().nullish(),
			}),
			(a) => ({
				path: `/as-associate/${encodeURIComponent(a['associateId'])}/in-business-unit/key=${encodeURIComponent(a['businessUnitKey'])}/carts/key=${encodeURIComponent(a['key'])}`,
				query: { expand: a['expand'] },
			}),
		),
	'asAssociate.getByAssociateIdInBusinessUnitKeyByBusinessUnitKeyOrders':
		operation(
			'Get /as-associate/{associateId}/in-business-unit/key={businessUnitKey}/orders',
			'read',
			z.strictObject({
				associateId: segment,
				businessUnitKey: segment,
				expand: z.array(z.string()).optional(),
				sort: z.array(z.string()).optional(),
				limit: z.number().optional(),
				offset: z.number().optional(),
				withTotal: z.boolean().optional(),
				where: z.array(z.string()).optional(),
				variables: z
					.record(
						z.string().regex(/^[a-zA-Z0-9]+$/),
						z.union([z.string(), z.array(z.string())]),
					)
					.optional(),
			}),
			z.looseObject({
				results: z.array(z.record(z.string(), z.json())),
				count: z.int().nullish(),
				limit: z.int().nullish(),
				offset: z.int().nullish(),
				total: z.int().nullish(),
			}),
			(a) => ({
				path: `/as-associate/${encodeURIComponent(a['associateId'])}/in-business-unit/key=${encodeURIComponent(a['businessUnitKey'])}/orders`,
				query: {
					expand: a['expand'],
					sort: a['sort'],
					limit: a['limit'],
					offset: a['offset'],
					withTotal: a['withTotal'],
					where: a['where'],
					...queryFields('var', a.variables),
				},
			}),
		),
	'asAssociate.getByAssociateIdInBusinessUnitKeyByBusinessUnitKeyOrdersById':
		operation(
			'Get /as-associate/{associateId}/in-business-unit/key={businessUnitKey}/orders/{ID}',
			'read',
			z.strictObject({
				associateId: segment,
				businessUnitKey: segment,
				ID: segment,
				expand: z.array(z.string()).optional(),
			}),
			z.looseObject({
				id: z.string(),
				version: z.int().nullish(),
				createdAt: z.string().nullish(),
				lastModifiedAt: z.string().nullish(),
				orderNumber: z.string().nullish(),
				orderState: z
					.enum(['Open', 'Confirmed', 'Complete', 'Cancelled'])
					.nullish(),
				paymentState: z
					.enum(['BalanceDue', 'Failed', 'Pending', 'CreditOwed', 'Paid'])
					.nullish(),
				totalPrice: z.record(z.string(), z.json()).nullish(),
				customerId: z.string().nullish(),
			}),
			(a) => ({
				path: `/as-associate/${encodeURIComponent(a['associateId'])}/in-business-unit/key=${encodeURIComponent(a['businessUnitKey'])}/orders/${encodeURIComponent(a['ID'])}`,
				query: { expand: a['expand'] },
			}),
		),
	'asAssociate.getByAssociateIdInBusinessUnitKeyByBusinessUnitKeyOrdersOrderNumberByOrderNumber':
		operation(
			'Get /as-associate/{associateId}/in-business-unit/key={businessUnitKey}/orders/order-number={orderNumber}',
			'read',
			z.strictObject({
				associateId: segment,
				businessUnitKey: segment,
				orderNumber: segment,
				expand: z.array(z.string()).optional(),
			}),
			z.looseObject({
				id: z.string(),
				version: z.int().nullish(),
				createdAt: z.string().nullish(),
				lastModifiedAt: z.string().nullish(),
				orderNumber: z.string().nullish(),
				orderState: z
					.enum(['Open', 'Confirmed', 'Complete', 'Cancelled'])
					.nullish(),
				paymentState: z
					.enum(['BalanceDue', 'Failed', 'Pending', 'CreditOwed', 'Paid'])
					.nullish(),
				totalPrice: z.record(z.string(), z.json()).nullish(),
				customerId: z.string().nullish(),
			}),
			(a) => ({
				path: `/as-associate/${encodeURIComponent(a['associateId'])}/in-business-unit/key=${encodeURIComponent(a['businessUnitKey'])}/orders/order-number=${encodeURIComponent(a['orderNumber'])}`,
				query: { expand: a['expand'] },
			}),
		),
	'asAssociate.getByAssociateIdInBusinessUnitKeyByBusinessUnitKeyQuoteRequests':
		operation(
			'Get /as-associate/{associateId}/in-business-unit/key={businessUnitKey}/quote-requests',
			'read',
			z.strictObject({
				associateId: segment,
				businessUnitKey: segment,
				expand: z.array(z.string()).optional(),
				sort: z.array(z.string()).optional(),
				limit: z.number().optional(),
				offset: z.number().optional(),
				withTotal: z.boolean().optional(),
				where: z.array(z.string()).optional(),
				variables: z
					.record(
						z.string().regex(/^[a-zA-Z0-9]+$/),
						z.union([z.string(), z.array(z.string())]),
					)
					.optional(),
			}),
			z.looseObject({
				results: z.array(z.record(z.string(), z.json())),
				count: z.int().nullish(),
				limit: z.int().nullish(),
				offset: z.int().nullish(),
				total: z.int().nullish(),
			}),
			(a) => ({
				path: `/as-associate/${encodeURIComponent(a['associateId'])}/in-business-unit/key=${encodeURIComponent(a['businessUnitKey'])}/quote-requests`,
				query: {
					expand: a['expand'],
					sort: a['sort'],
					limit: a['limit'],
					offset: a['offset'],
					withTotal: a['withTotal'],
					where: a['where'],
					...queryFields('var', a.variables),
				},
			}),
		),
	'asAssociate.getByAssociateIdInBusinessUnitKeyByBusinessUnitKeyQuoteRequestsById':
		operation(
			'Get /as-associate/{associateId}/in-business-unit/key={businessUnitKey}/quote-requests/{ID}',
			'read',
			z.strictObject({
				associateId: segment,
				businessUnitKey: segment,
				ID: segment,
				expand: z.array(z.string()).optional(),
			}),
			z.looseObject({
				id: z.string(),
				version: z.int().nullish(),
				key: z.string().nullish(),
				createdAt: z.string().nullish(),
				lastModifiedAt: z.string().nullish(),
				totalPrice: z.record(z.string(), z.json()).nullish(),
			}),
			(a) => ({
				path: `/as-associate/${encodeURIComponent(a['associateId'])}/in-business-unit/key=${encodeURIComponent(a['businessUnitKey'])}/quote-requests/${encodeURIComponent(a['ID'])}`,
				query: { expand: a['expand'] },
			}),
		),
	'asAssociate.getByAssociateIdInBusinessUnitKeyByBusinessUnitKeyQuoteRequestsKeyByKey':
		operation(
			'Get /as-associate/{associateId}/in-business-unit/key={businessUnitKey}/quote-requests/key={key}',
			'read',
			z.strictObject({
				associateId: segment,
				businessUnitKey: segment,
				key: segment,
				expand: z.array(z.string()).optional(),
			}),
			z.looseObject({
				id: z.string(),
				version: z.int().nullish(),
				key: z.string().nullish(),
				createdAt: z.string().nullish(),
				lastModifiedAt: z.string().nullish(),
				totalPrice: z.record(z.string(), z.json()).nullish(),
			}),
			(a) => ({
				path: `/as-associate/${encodeURIComponent(a['associateId'])}/in-business-unit/key=${encodeURIComponent(a['businessUnitKey'])}/quote-requests/key=${encodeURIComponent(a['key'])}`,
				query: { expand: a['expand'] },
			}),
		),
	'asAssociate.getByAssociateIdInBusinessUnitKeyByBusinessUnitKeyQuotes':
		operation(
			'Get /as-associate/{associateId}/in-business-unit/key={businessUnitKey}/quotes',
			'read',
			z.strictObject({
				associateId: segment,
				businessUnitKey: segment,
				expand: z.array(z.string()).optional(),
				sort: z.array(z.string()).optional(),
				limit: z.number().optional(),
				offset: z.number().optional(),
				withTotal: z.boolean().optional(),
				where: z.array(z.string()).optional(),
				variables: z
					.record(
						z.string().regex(/^[a-zA-Z0-9]+$/),
						z.union([z.string(), z.array(z.string())]),
					)
					.optional(),
			}),
			z.looseObject({
				results: z.array(z.record(z.string(), z.json())),
				count: z.int().nullish(),
				limit: z.int().nullish(),
				offset: z.int().nullish(),
				total: z.int().nullish(),
			}),
			(a) => ({
				path: `/as-associate/${encodeURIComponent(a['associateId'])}/in-business-unit/key=${encodeURIComponent(a['businessUnitKey'])}/quotes`,
				query: {
					expand: a['expand'],
					sort: a['sort'],
					limit: a['limit'],
					offset: a['offset'],
					withTotal: a['withTotal'],
					where: a['where'],
					...queryFields('var', a.variables),
				},
			}),
		),
	'asAssociate.getByAssociateIdInBusinessUnitKeyByBusinessUnitKeyQuotesById':
		operation(
			'Get /as-associate/{associateId}/in-business-unit/key={businessUnitKey}/quotes/{ID}',
			'read',
			z.strictObject({
				associateId: segment,
				businessUnitKey: segment,
				ID: segment,
				expand: z.array(z.string()).optional(),
			}),
			z.looseObject({
				id: z.string(),
				version: z.int().nullish(),
				key: z.string().nullish(),
				createdAt: z.string().nullish(),
				lastModifiedAt: z.string().nullish(),
				totalPrice: z.record(z.string(), z.json()).nullish(),
			}),
			(a) => ({
				path: `/as-associate/${encodeURIComponent(a['associateId'])}/in-business-unit/key=${encodeURIComponent(a['businessUnitKey'])}/quotes/${encodeURIComponent(a['ID'])}`,
				query: { expand: a['expand'] },
			}),
		),
	'asAssociate.getByAssociateIdInBusinessUnitKeyByBusinessUnitKeyQuotesKeyByKey':
		operation(
			'Get /as-associate/{associateId}/in-business-unit/key={businessUnitKey}/quotes/key={key}',
			'read',
			z.strictObject({
				associateId: segment,
				businessUnitKey: segment,
				key: segment,
				expand: z.array(z.string()).optional(),
			}),
			z.looseObject({
				id: z.string(),
				version: z.int().nullish(),
				key: z.string().nullish(),
				createdAt: z.string().nullish(),
				lastModifiedAt: z.string().nullish(),
				totalPrice: z.record(z.string(), z.json()).nullish(),
			}),
			(a) => ({
				path: `/as-associate/${encodeURIComponent(a['associateId'])}/in-business-unit/key=${encodeURIComponent(a['businessUnitKey'])}/quotes/key=${encodeURIComponent(a['key'])}`,
				query: { expand: a['expand'] },
			}),
		),
	'asAssociate.getByAssociateIdInBusinessUnitKeyByBusinessUnitKeyShoppingLists':
		operation(
			'Get /as-associate/{associateId}/in-business-unit/key={businessUnitKey}/shopping-lists',
			'read',
			z.strictObject({
				associateId: segment,
				businessUnitKey: segment,
				expand: z.array(z.string()).optional(),
				sort: z.array(z.string()).optional(),
				limit: z.number().optional(),
				offset: z.number().optional(),
				withTotal: z.boolean().optional(),
				where: z.array(z.string()).optional(),
				variables: z
					.record(
						z.string().regex(/^[a-zA-Z0-9]+$/),
						z.union([z.string(), z.array(z.string())]),
					)
					.optional(),
			}),
			z.looseObject({
				results: z.array(z.record(z.string(), z.json())),
				count: z.int().nullish(),
				limit: z.int().nullish(),
				offset: z.int().nullish(),
				total: z.int().nullish(),
			}),
			(a) => ({
				path: `/as-associate/${encodeURIComponent(a['associateId'])}/in-business-unit/key=${encodeURIComponent(a['businessUnitKey'])}/shopping-lists`,
				query: {
					expand: a['expand'],
					sort: a['sort'],
					limit: a['limit'],
					offset: a['offset'],
					withTotal: a['withTotal'],
					where: a['where'],
					...queryFields('var', a.variables),
				},
			}),
		),
	'asAssociate.getByAssociateIdInBusinessUnitKeyByBusinessUnitKeyShoppingListsById':
		operation(
			'Get /as-associate/{associateId}/in-business-unit/key={businessUnitKey}/shopping-lists/{ID}',
			'read',
			z.strictObject({
				associateId: segment,
				businessUnitKey: segment,
				ID: segment,
				expand: z.array(z.string()).optional(),
			}),
			z.looseObject({
				id: z.string(),
				version: z.int().nullish(),
				name: z.record(z.string(), z.json()).nullish(),
				key: z.string().nullish(),
				createdAt: z.string().nullish(),
				lastModifiedAt: z.string().nullish(),
			}),
			(a) => ({
				path: `/as-associate/${encodeURIComponent(a['associateId'])}/in-business-unit/key=${encodeURIComponent(a['businessUnitKey'])}/shopping-lists/${encodeURIComponent(a['ID'])}`,
				query: { expand: a['expand'] },
			}),
		),
	'asAssociate.getByAssociateIdInBusinessUnitKeyByBusinessUnitKeyShoppingListsKeyByKey':
		operation(
			'Get /as-associate/{associateId}/in-business-unit/key={businessUnitKey}/shopping-lists/key={key}',
			'read',
			z.strictObject({
				associateId: segment,
				businessUnitKey: segment,
				key: segment,
				expand: z.array(z.string()).optional(),
			}),
			z.looseObject({
				id: z.string(),
				version: z.int().nullish(),
				name: z.record(z.string(), z.json()).nullish(),
				key: z.string().nullish(),
				createdAt: z.string().nullish(),
				lastModifiedAt: z.string().nullish(),
			}),
			(a) => ({
				path: `/as-associate/${encodeURIComponent(a['associateId'])}/in-business-unit/key=${encodeURIComponent(a['businessUnitKey'])}/shopping-lists/key=${encodeURIComponent(a['key'])}`,
				query: { expand: a['expand'] },
			}),
		),
	'associateRoles.getById': operation(
		'Get /associate-roles/{ID}',
		'read',
		z.strictObject({ ID: segment, expand: z.array(z.string()).optional() }),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			name: z.string().nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
		}),
		(a) => ({
			path: `/associate-roles/${encodeURIComponent(a['ID'])}`,
			query: { expand: a['expand'] },
		}),
	),
	'associateRoles.getKeyByKey': operation(
		'Get /associate-roles/key={key}',
		'read',
		z.strictObject({ key: segment, expand: z.array(z.string()).optional() }),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			name: z.string().nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
		}),
		(a) => ({
			path: `/associate-roles/key=${encodeURIComponent(a['key'])}`,
			query: { expand: a['expand'] },
		}),
	),
	'associateRoles.list': operation(
		'List /associate-roles',
		'read',
		z.strictObject({
			expand: z.array(z.string()).optional(),
			sort: z.array(z.string()).optional(),
			limit: z.number().optional(),
			offset: z.number().optional(),
			withTotal: z.boolean().optional(),
			where: z.array(z.string()).optional(),
			variables: z
				.record(
					z.string().regex(/^[a-zA-Z0-9]+$/),
					z.union([z.string(), z.array(z.string())]),
				)
				.optional(),
		}),
		z.looseObject({
			results: z.array(z.record(z.string(), z.json())),
			count: z.int().nullish(),
			limit: z.int().nullish(),
			offset: z.int().nullish(),
			total: z.int().nullish(),
		}),
		(a) => ({
			path: `/associate-roles`,
			query: {
				expand: a['expand'],
				sort: a['sort'],
				limit: a['limit'],
				offset: a['offset'],
				withTotal: a['withTotal'],
				where: a['where'],
				...queryFields('var', a.variables),
			},
		}),
	),
	'attributeGroups.create': operation(
		'Create /attribute-groups',
		'write',
		z.strictObject({
			expand: z.array(z.string()).optional(),
			body: z.strictObject({
				name: z.record(z.string(), z.json()),
				description: z.record(z.string(), z.json()).optional(),
				attributes: z.array(z.record(z.string(), z.json())),
				key: z.string().optional(),
			}),
		}),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			name: z.record(z.string(), z.json()).nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
		}),
		(a) => ({
			path: `/attribute-groups`,
			query: { expand: a['expand'] },
			method: 'POST',
			body: a.body,
		}),
	),
	'attributeGroups.getById': operation(
		'Get /attribute-groups/{ID}',
		'read',
		z.strictObject({ ID: segment, expand: z.array(z.string()).optional() }),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			name: z.record(z.string(), z.json()).nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
		}),
		(a) => ({
			path: `/attribute-groups/${encodeURIComponent(a['ID'])}`,
			query: { expand: a['expand'] },
		}),
	),
	'attributeGroups.getKeyByKey': operation(
		'Get /attribute-groups/key={key}',
		'read',
		z.strictObject({ key: segment, expand: z.array(z.string()).optional() }),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			name: z.record(z.string(), z.json()).nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
		}),
		(a) => ({
			path: `/attribute-groups/key=${encodeURIComponent(a['key'])}`,
			query: { expand: a['expand'] },
		}),
	),
	'attributeGroups.list': operation(
		'List /attribute-groups',
		'read',
		z.strictObject({
			expand: z.array(z.string()).optional(),
			sort: z.array(z.string()).optional(),
			limit: z.number().optional(),
			offset: z.number().optional(),
			withTotal: z.boolean().optional(),
			where: z.array(z.string()).optional(),
			variables: z
				.record(
					z.string().regex(/^[a-zA-Z0-9]+$/),
					z.union([z.string(), z.array(z.string())]),
				)
				.optional(),
		}),
		z.looseObject({
			results: z.array(z.record(z.string(), z.json())),
			count: z.int().nullish(),
			limit: z.int().nullish(),
			offset: z.int().nullish(),
			total: z.int().nullish(),
		}),
		(a) => ({
			path: `/attribute-groups`,
			query: {
				expand: a['expand'],
				sort: a['sort'],
				limit: a['limit'],
				offset: a['offset'],
				withTotal: a['withTotal'],
				where: a['where'],
				...queryFields('var', a.variables),
			},
		}),
	),
	'businessUnits.getByBusinessUnitIdAssociatesByAssociateId': operation(
		'Get /business-units/{businessUnitId}/associates/{associateId}',
		'read',
		z.strictObject({ businessUnitId: segment, associateId: segment }),
		z.looseObject({ customer: z.record(z.string(), z.json()) }),
		(a) => ({
			path: `/business-units/${encodeURIComponent(a['businessUnitId'])}/associates/${encodeURIComponent(a['associateId'])}`,
		}),
	),
	'businessUnits.getById': operation(
		'Get /business-units/{ID}',
		'read',
		z.strictObject({ ID: segment, expand: z.array(z.string()).optional() }),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			name: z.string().nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
		}),
		(a) => ({
			path: `/business-units/${encodeURIComponent(a['ID'])}`,
			query: { expand: a['expand'] },
		}),
	),
	'businessUnits.getKeyByKey': operation(
		'Get /business-units/key={key}',
		'read',
		z.strictObject({ key: segment, expand: z.array(z.string()).optional() }),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			name: z.string().nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
		}),
		(a) => ({
			path: `/business-units/key=${encodeURIComponent(a['key'])}`,
			query: { expand: a['expand'] },
		}),
	),
	'businessUnits.getKeyByKeyAssociatesByAssociateId': operation(
		'Get /business-units/key={key}/associates/{associateId}',
		'read',
		z.strictObject({ key: segment, associateId: segment }),
		z.looseObject({ customer: z.record(z.string(), z.json()) }),
		(a) => ({
			path: `/business-units/key=${encodeURIComponent(a['key'])}/associates/${encodeURIComponent(a['associateId'])}`,
		}),
	),
	'businessUnits.list': operation(
		'List /business-units',
		'read',
		z.strictObject({
			expand: z.array(z.string()).optional(),
			sort: z.array(z.string()).optional(),
			limit: z.number().optional(),
			offset: z.number().optional(),
			withTotal: z.boolean().optional(),
			where: z.array(z.string()).optional(),
			variables: z
				.record(
					z.string().regex(/^[a-zA-Z0-9]+$/),
					z.union([z.string(), z.array(z.string())]),
				)
				.optional(),
		}),
		z.looseObject({
			results: z.array(z.record(z.string(), z.json())),
			count: z.int().nullish(),
			limit: z.int().nullish(),
			offset: z.int().nullish(),
			total: z.int().nullish(),
		}),
		(a) => ({
			path: `/business-units`,
			query: {
				expand: a['expand'],
				sort: a['sort'],
				limit: a['limit'],
				offset: a['offset'],
				withTotal: a['withTotal'],
				where: a['where'],
				...queryFields('var', a.variables),
			},
		}),
	),
	'businessUnits.listSearchIndexingStatus': operation(
		'List /business-units/search/indexing-status',
		'read',
		z.strictObject({}),
		z.looseObject({
			status: z.enum(['Scheduled', 'Indexing', 'Ready', 'Failed']),
			lastModifiedAt: z.string().nullish(),
		}),
		(a) => ({ path: `/business-units/search/indexing-status` }),
	),
	'businessUnits.search': operation(
		'Search /business-units/search',
		'read',
		z.strictObject({
			body: z.strictObject({
				query: z.record(z.string(), z.json()).optional(),
				sort: z.array(z.record(z.string(), z.json())).optional(),
				limit: z.int().optional(),
				offset: z.int().optional(),
			}),
		}),
		z.looseObject({
			results: z.array(z.record(z.string(), z.json())),
			limit: z.int().nullish(),
			offset: z.int().nullish(),
			total: z.int().nullish(),
		}),
		(a) => ({ path: `/business-units/search`, method: 'POST', body: a.body }),
	),
	'cartDiscounts.getById': operation(
		'Get /cart-discounts/{ID}',
		'read',
		z.strictObject({ ID: segment, expand: z.array(z.string()).optional() }),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			name: z.record(z.string(), z.json()).nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
			isActive: z.boolean().nullish(),
		}),
		(a) => ({
			path: `/cart-discounts/${encodeURIComponent(a['ID'])}`,
			query: { expand: a['expand'] },
		}),
	),
	'cartDiscounts.getKeyByKey': operation(
		'Get /cart-discounts/key={key}',
		'read',
		z.strictObject({ key: segment, expand: z.array(z.string()).optional() }),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			name: z.record(z.string(), z.json()).nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
			isActive: z.boolean().nullish(),
		}),
		(a) => ({
			path: `/cart-discounts/key=${encodeURIComponent(a['key'])}`,
			query: { expand: a['expand'] },
		}),
	),
	'cartDiscounts.list': operation(
		'List /cart-discounts',
		'read',
		z.strictObject({
			expand: z.array(z.string()).optional(),
			sort: z.array(z.string()).optional(),
			limit: z.number().optional(),
			offset: z.number().optional(),
			withTotal: z.boolean().optional(),
			where: z.array(z.string()).optional(),
			variables: z
				.record(
					z.string().regex(/^[a-zA-Z0-9]+$/),
					z.union([z.string(), z.array(z.string())]),
				)
				.optional(),
		}),
		z.looseObject({
			results: z.array(z.record(z.string(), z.json())),
			count: z.int().nullish(),
			limit: z.int().nullish(),
			offset: z.int().nullish(),
			total: z.int().nullish(),
		}),
		(a) => ({
			path: `/cart-discounts`,
			query: {
				expand: a['expand'],
				sort: a['sort'],
				limit: a['limit'],
				offset: a['offset'],
				withTotal: a['withTotal'],
				where: a['where'],
				...queryFields('var', a.variables),
			},
		}),
	),
	'carts.getById': operation(
		'Get /carts/{ID}',
		'read',
		z.strictObject({ ID: segment, expand: z.array(z.string()).optional() }),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
			cartState: z.enum(['Active', 'Merged', 'Ordered', 'Frozen']).nullish(),
			totalPrice: z.record(z.string(), z.json()).nullish(),
			customerId: z.string().nullish(),
		}),
		(a) => ({
			path: `/carts/${encodeURIComponent(a['ID'])}`,
			query: { expand: a['expand'] },
		}),
	),
	'carts.getCustomerIdByCustomerId': operation(
		'Get /carts/customer-id={customerId}',
		'read',
		z.strictObject({
			customerId: segment,
			expand: z.array(z.string()).optional(),
		}),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
			cartState: z.enum(['Active', 'Merged', 'Ordered', 'Frozen']).nullish(),
			totalPrice: z.record(z.string(), z.json()).nullish(),
			customerId: z.string().nullish(),
		}),
		(a) => ({
			path: `/carts/customer-id=${encodeURIComponent(a['customerId'])}`,
			query: { expand: a['expand'] },
		}),
	),
	'carts.getKeyByKey': operation(
		'Get /carts/key={key}',
		'read',
		z.strictObject({ key: segment, expand: z.array(z.string()).optional() }),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
			cartState: z.enum(['Active', 'Merged', 'Ordered', 'Frozen']).nullish(),
			totalPrice: z.record(z.string(), z.json()).nullish(),
			customerId: z.string().nullish(),
		}),
		(a) => ({
			path: `/carts/key=${encodeURIComponent(a['key'])}`,
			query: { expand: a['expand'] },
		}),
	),
	'carts.list': operation(
		'List /carts',
		'read',
		z.strictObject({
			expand: z.array(z.string()).optional(),
			sort: z.array(z.string()).optional(),
			limit: z.number().optional(),
			offset: z.number().optional(),
			withTotal: z.boolean().optional(),
			where: z.array(z.string()).optional(),
			variables: z
				.record(
					z.string().regex(/^[a-zA-Z0-9]+$/),
					z.union([z.string(), z.array(z.string())]),
				)
				.optional(),
		}),
		z.looseObject({
			results: z.array(z.record(z.string(), z.json())),
			count: z.int().nullish(),
			limit: z.int().nullish(),
			offset: z.int().nullish(),
			total: z.int().nullish(),
		}),
		(a) => ({
			path: `/carts`,
			query: {
				expand: a['expand'],
				sort: a['sort'],
				limit: a['limit'],
				offset: a['offset'],
				withTotal: a['withTotal'],
				where: a['where'],
				...queryFields('var', a.variables),
			},
		}),
	),
	'categories.create': operation(
		'Create /categories',
		'write',
		z.strictObject({
			expand: z.array(z.string()).optional(),
			body: z.strictObject({
				name: z.record(z.string(), z.json()),
				slug: z.record(z.string(), z.json()),
				description: z.record(z.string(), z.json()).optional(),
				parent: z.record(z.string(), z.json()).optional(),
				orderHint: z.string().optional(),
				externalId: z.string().optional(),
				metaTitle: z.record(z.string(), z.json()).optional(),
				metaDescription: z.record(z.string(), z.json()).optional(),
				metaKeywords: z.record(z.string(), z.json()).optional(),
				custom: z.record(z.string(), z.json()).optional(),
				assets: z.array(z.record(z.string(), z.json())).optional(),
				key: z.string().optional(),
				stores: z.array(z.record(z.string(), z.json())).optional(),
			}),
		}),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			name: z.record(z.string(), z.json()).nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
		}),
		(a) => ({
			path: `/categories`,
			query: { expand: a['expand'] },
			method: 'POST',
			body: a.body,
		}),
	),
	'categories.getById': operation(
		'Get /categories/{ID}',
		'read',
		z.strictObject({ ID: segment, expand: z.array(z.string()).optional() }),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			name: z.record(z.string(), z.json()).nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
		}),
		(a) => ({
			path: `/categories/${encodeURIComponent(a['ID'])}`,
			query: { expand: a['expand'] },
		}),
	),
	'categories.getKeyByKey': operation(
		'Get /categories/key={key}',
		'read',
		z.strictObject({ key: segment, expand: z.array(z.string()).optional() }),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			name: z.record(z.string(), z.json()).nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
		}),
		(a) => ({
			path: `/categories/key=${encodeURIComponent(a['key'])}`,
			query: { expand: a['expand'] },
		}),
	),
	'categories.list': operation(
		'List /categories',
		'read',
		z.strictObject({
			expand: z.array(z.string()).optional(),
			sort: z.array(z.string()).optional(),
			limit: z.number().optional(),
			offset: z.number().optional(),
			withTotal: z.boolean().optional(),
			where: z.array(z.string()).optional(),
			variables: z
				.record(
					z.string().regex(/^[a-zA-Z0-9]+$/),
					z.union([z.string(), z.array(z.string())]),
				)
				.optional(),
		}),
		z.looseObject({
			results: z.array(z.record(z.string(), z.json())),
			count: z.int().nullish(),
			limit: z.int().nullish(),
			offset: z.int().nullish(),
			total: z.int().nullish(),
		}),
		(a) => ({
			path: `/categories`,
			query: {
				expand: a['expand'],
				sort: a['sort'],
				limit: a['limit'],
				offset: a['offset'],
				withTotal: a['withTotal'],
				where: a['where'],
				...queryFields('var', a.variables),
			},
		}),
	),
	'channels.create': operation(
		'Create /channels',
		'write',
		z.strictObject({
			expand: z.array(z.string()).optional(),
			body: z.strictObject({
				key: z.string(),
				roles: z
					.array(
						z.enum([
							'InventorySupply',
							'ProductDistribution',
							'OrderExport',
							'OrderImport',
							'Primary',
						]),
					)
					.optional(),
				name: z.record(z.string(), z.json()).optional(),
				description: z.record(z.string(), z.json()).optional(),
				address: z.record(z.string(), z.json()).optional(),
				custom: z.record(z.string(), z.json()).optional(),
				geoLocation: z.record(z.string(), z.json()).optional(),
			}),
		}),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			name: z.record(z.string(), z.json()).nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
		}),
		(a) => ({
			path: `/channels`,
			query: { expand: a['expand'] },
			method: 'POST',
			body: a.body,
		}),
	),
	'channels.getById': operation(
		'Get /channels/{ID}',
		'read',
		z.strictObject({ ID: segment, expand: z.array(z.string()).optional() }),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			name: z.record(z.string(), z.json()).nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
		}),
		(a) => ({
			path: `/channels/${encodeURIComponent(a['ID'])}`,
			query: { expand: a['expand'] },
		}),
	),
	'channels.getKeyByKey': operation(
		'Get /channels/key={key}',
		'read',
		z.strictObject({ key: segment, expand: z.array(z.string()).optional() }),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			name: z.record(z.string(), z.json()).nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
		}),
		(a) => ({
			path: `/channels/key=${encodeURIComponent(a['key'])}`,
			query: { expand: a['expand'] },
		}),
	),
	'channels.list': operation(
		'List /channels',
		'read',
		z.strictObject({
			expand: z.array(z.string()).optional(),
			sort: z.array(z.string()).optional(),
			limit: z.number().optional(),
			offset: z.number().optional(),
			withTotal: z.boolean().optional(),
			where: z.array(z.string()).optional(),
			variables: z
				.record(
					z.string().regex(/^[a-zA-Z0-9]+$/),
					z.union([z.string(), z.array(z.string())]),
				)
				.optional(),
		}),
		z.looseObject({
			results: z.array(z.record(z.string(), z.json())),
			count: z.int().nullish(),
			limit: z.int().nullish(),
			offset: z.int().nullish(),
			total: z.int().nullish(),
		}),
		(a) => ({
			path: `/channels`,
			query: {
				expand: a['expand'],
				sort: a['sort'],
				limit: a['limit'],
				offset: a['offset'],
				withTotal: a['withTotal'],
				where: a['where'],
				...queryFields('var', a.variables),
			},
		}),
	),
	'customObjects.create': operation(
		'Create /custom-objects',
		'write',
		z.strictObject({
			expand: z.array(z.string()).optional(),
			body: z.strictObject({
				container: z.string(),
				key: z.string(),
				value: z.record(z.string(), z.json()),
				version: z.int().optional(),
			}),
		}),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
		}),
		(a) => ({
			path: `/custom-objects`,
			query: { expand: a['expand'] },
			method: 'POST',
			body: a.body,
		}),
	),
	'customObjects.getByContainer': operation(
		'Get /custom-objects/{container}',
		'read',
		z.strictObject({
			container: segment,
			sort: z.array(z.string()).optional(),
			where: z.array(z.string()).optional(),
			expand: z.array(z.string()).optional(),
			variables: z
				.record(
					z.string().regex(/^[a-zA-Z0-9]+$/),
					z.union([z.string(), z.array(z.string())]),
				)
				.optional(),
			limit: z.number().optional(),
			offset: z.number().optional(),
			withTotal: z.boolean().optional(),
		}),
		z.looseObject({
			results: z.array(z.record(z.string(), z.json())),
			count: z.int().nullish(),
			limit: z.int().nullish(),
			offset: z.int().nullish(),
			total: z.int().nullish(),
		}),
		(a) => ({
			path: `/custom-objects/${encodeURIComponent(a['container'])}`,
			query: {
				sort: a['sort'],
				where: a['where'],
				expand: a['expand'],
				...queryFields('var', a.variables),
				limit: a['limit'],
				offset: a['offset'],
				withTotal: a['withTotal'],
			},
		}),
	),
	'customObjects.getByContainerByKey': operation(
		'Get /custom-objects/{container}/{key}',
		'read',
		z.strictObject({
			container: segment,
			key: segment,
			expand: z.array(z.string()).optional(),
		}),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
		}),
		(a) => ({
			path: `/custom-objects/${encodeURIComponent(a['container'])}/${encodeURIComponent(a['key'])}`,
			query: { expand: a['expand'] },
		}),
	),
	'customObjects.list': operation(
		'List /custom-objects',
		'read',
		z.strictObject({
			expand: z.array(z.string()).optional(),
			sort: z.array(z.string()).optional(),
			limit: z.number().optional(),
			offset: z.number().optional(),
			withTotal: z.boolean().optional(),
			where: z.array(z.string()).optional(),
			variables: z
				.record(
					z.string().regex(/^[a-zA-Z0-9]+$/),
					z.union([z.string(), z.array(z.string())]),
				)
				.optional(),
		}),
		z.looseObject({
			results: z.array(z.record(z.string(), z.json())),
			count: z.int().nullish(),
			limit: z.int().nullish(),
			offset: z.int().nullish(),
			total: z.int().nullish(),
		}),
		(a) => ({
			path: `/custom-objects`,
			query: {
				expand: a['expand'],
				sort: a['sort'],
				limit: a['limit'],
				offset: a['offset'],
				withTotal: a['withTotal'],
				where: a['where'],
				...queryFields('var', a.variables),
			},
		}),
	),
	'customerGroups.getById': operation(
		'Get /customer-groups/{ID}',
		'read',
		z.strictObject({ ID: segment, expand: z.array(z.string()).optional() }),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			name: z.string().nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
		}),
		(a) => ({
			path: `/customer-groups/${encodeURIComponent(a['ID'])}`,
			query: { expand: a['expand'] },
		}),
	),
	'customerGroups.getKeyByKey': operation(
		'Get /customer-groups/key={key}',
		'read',
		z.strictObject({ key: segment, expand: z.array(z.string()).optional() }),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			name: z.string().nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
		}),
		(a) => ({
			path: `/customer-groups/key=${encodeURIComponent(a['key'])}`,
			query: { expand: a['expand'] },
		}),
	),
	'customerGroups.list': operation(
		'List /customer-groups',
		'read',
		z.strictObject({
			where: z.array(z.string()).optional(),
			expand: z.array(z.string()).optional(),
			sort: z.array(z.string()).optional(),
			limit: z.number().optional(),
			offset: z.number().optional(),
			withTotal: z.boolean().optional(),
			variables: z
				.record(
					z.string().regex(/^[a-zA-Z0-9]+$/),
					z.union([z.string(), z.array(z.string())]),
				)
				.optional(),
		}),
		z.looseObject({
			results: z.array(z.record(z.string(), z.json())),
			count: z.int().nullish(),
			limit: z.int().nullish(),
			offset: z.int().nullish(),
			total: z.int().nullish(),
		}),
		(a) => ({
			path: `/customer-groups`,
			query: {
				where: a['where'],
				expand: a['expand'],
				sort: a['sort'],
				limit: a['limit'],
				offset: a['offset'],
				withTotal: a['withTotal'],
				...queryFields('var', a.variables),
			},
		}),
	),
	'customers.getById': operation(
		'Get /customers/{ID}',
		'read',
		z.strictObject({ ID: segment, expand: z.array(z.string()).optional() }),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
			email: z.string().nullish(),
		}),
		(a) => ({
			path: `/customers/${encodeURIComponent(a['ID'])}`,
			query: { expand: a['expand'] },
		}),
	),
	'customers.getKeyByKey': operation(
		'Get /customers/key={key}',
		'read',
		z.strictObject({ key: segment, expand: z.array(z.string()).optional() }),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
			email: z.string().nullish(),
		}),
		(a) => ({
			path: `/customers/key=${encodeURIComponent(a['key'])}`,
			query: { expand: a['expand'] },
		}),
	),
	'customers.list': operation(
		'List /customers',
		'read',
		z.strictObject({
			expand: z.array(z.string()).optional(),
			sort: z.array(z.string()).optional(),
			limit: z.number().optional(),
			offset: z.number().optional(),
			withTotal: z.boolean().optional(),
			where: z.array(z.string()).optional(),
			variables: z
				.record(
					z.string().regex(/^[a-zA-Z0-9]+$/),
					z.union([z.string(), z.array(z.string())]),
				)
				.optional(),
		}),
		z.looseObject({
			results: z.array(z.record(z.string(), z.json())),
			count: z.int().nullish(),
			limit: z.int().nullish(),
			offset: z.int().nullish(),
			total: z.int().nullish(),
		}),
		(a) => ({
			path: `/customers`,
			query: {
				expand: a['expand'],
				sort: a['sort'],
				limit: a['limit'],
				offset: a['offset'],
				withTotal: a['withTotal'],
				where: a['where'],
				...queryFields('var', a.variables),
			},
		}),
	),
	'customers.listSearchIndexingStatus': operation(
		'List /customers/search/indexing-status',
		'read',
		z.strictObject({}),
		z.looseObject({
			status: z.enum(['Scheduled', 'Indexing', 'Ready', 'Failed']),
			lastModifiedAt: z.string().nullish(),
		}),
		(a) => ({ path: `/customers/search/indexing-status` }),
	),
	'customers.search': operation(
		'Search /customers/search',
		'read',
		z.strictObject({
			body: z.strictObject({
				query: z.record(z.string(), z.json()).optional(),
				sort: z.array(z.record(z.string(), z.json())).optional(),
				limit: z.int().optional(),
				offset: z.int().optional(),
			}),
		}),
		z.looseObject({
			results: z.array(z.record(z.string(), z.json())),
			limit: z.int().nullish(),
			offset: z.int().nullish(),
			total: z.int().nullish(),
		}),
		(a) => ({ path: `/customers/search`, method: 'POST', body: a.body }),
	),
	'discountCodes.getById': operation(
		'Get /discount-codes/{ID}',
		'read',
		z.strictObject({ ID: segment, expand: z.array(z.string()).optional() }),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			name: z.record(z.string(), z.json()).nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
			isActive: z.boolean().nullish(),
		}),
		(a) => ({
			path: `/discount-codes/${encodeURIComponent(a['ID'])}`,
			query: { expand: a['expand'] },
		}),
	),
	'discountCodes.getKeyByKey': operation(
		'Get /discount-codes/key={key}',
		'read',
		z.strictObject({ key: segment, expand: z.array(z.string()).optional() }),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			name: z.record(z.string(), z.json()).nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
			isActive: z.boolean().nullish(),
		}),
		(a) => ({
			path: `/discount-codes/key=${encodeURIComponent(a['key'])}`,
			query: { expand: a['expand'] },
		}),
	),
	'discountCodes.list': operation(
		'List /discount-codes',
		'read',
		z.strictObject({
			expand: z.array(z.string()).optional(),
			sort: z.array(z.string()).optional(),
			limit: z.number().optional(),
			offset: z.number().optional(),
			withTotal: z.boolean().optional(),
			where: z.array(z.string()).optional(),
			variables: z
				.record(
					z.string().regex(/^[a-zA-Z0-9]+$/),
					z.union([z.string(), z.array(z.string())]),
				)
				.optional(),
		}),
		z.looseObject({
			results: z.array(z.record(z.string(), z.json())),
			count: z.int().nullish(),
			limit: z.int().nullish(),
			offset: z.int().nullish(),
			total: z.int().nullish(),
		}),
		(a) => ({
			path: `/discount-codes`,
			query: {
				expand: a['expand'],
				sort: a['sort'],
				limit: a['limit'],
				offset: a['offset'],
				withTotal: a['withTotal'],
				where: a['where'],
				...queryFields('var', a.variables),
			},
		}),
	),
	'discountGroups.getById': operation(
		'Get /discount-groups/{ID}',
		'read',
		z.strictObject({ ID: segment, expand: z.array(z.string()).optional() }),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			name: z.record(z.string(), z.json()).nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
			isActive: z.boolean().nullish(),
		}),
		(a) => ({
			path: `/discount-groups/${encodeURIComponent(a['ID'])}`,
			query: { expand: a['expand'] },
		}),
	),
	'discountGroups.getKeyByKey': operation(
		'Get /discount-groups/key={key}',
		'read',
		z.strictObject({ key: segment, expand: z.array(z.string()).optional() }),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			name: z.record(z.string(), z.json()).nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
			isActive: z.boolean().nullish(),
		}),
		(a) => ({
			path: `/discount-groups/key=${encodeURIComponent(a['key'])}`,
			query: { expand: a['expand'] },
		}),
	),
	'discountGroups.list': operation(
		'List /discount-groups',
		'read',
		z.strictObject({
			expand: z.array(z.string()).optional(),
			sort: z.array(z.string()).optional(),
			limit: z.number().optional(),
			offset: z.number().optional(),
			withTotal: z.boolean().optional(),
			where: z.array(z.string()).optional(),
			variables: z
				.record(
					z.string().regex(/^[a-zA-Z0-9]+$/),
					z.union([z.string(), z.array(z.string())]),
				)
				.optional(),
		}),
		z.looseObject({
			results: z.array(z.record(z.string(), z.json())),
			count: z.int().nullish(),
			limit: z.int().nullish(),
			offset: z.int().nullish(),
			total: z.int().nullish(),
		}),
		(a) => ({
			path: `/discount-groups`,
			query: {
				expand: a['expand'],
				sort: a['sort'],
				limit: a['limit'],
				offset: a['offset'],
				withTotal: a['withTotal'],
				where: a['where'],
				...queryFields('var', a.variables),
			},
		}),
	),
	'inStore.getKeyByStoreKeyBusinessUnits': operation(
		'Get /in-store/key={storeKey}/business-units',
		'read',
		z.strictObject({
			storeKey: segment,
			expand: z.array(z.string()).optional(),
			sort: z.array(z.string()).optional(),
			limit: z.number().optional(),
			offset: z.number().optional(),
			withTotal: z.boolean().optional(),
			where: z.array(z.string()).optional(),
			variables: z
				.record(
					z.string().regex(/^[a-zA-Z0-9]+$/),
					z.union([z.string(), z.array(z.string())]),
				)
				.optional(),
		}),
		z.looseObject({
			results: z.array(z.record(z.string(), z.json())),
			count: z.int().nullish(),
			limit: z.int().nullish(),
			offset: z.int().nullish(),
			total: z.int().nullish(),
		}),
		(a) => ({
			path: `/in-store/key=${encodeURIComponent(a['storeKey'])}/business-units`,
			query: {
				expand: a['expand'],
				sort: a['sort'],
				limit: a['limit'],
				offset: a['offset'],
				withTotal: a['withTotal'],
				where: a['where'],
				...queryFields('var', a.variables),
			},
		}),
	),
	'inStore.getKeyByStoreKeyBusinessUnitsByBusinessUnitIdAssociatesByAssociateId':
		operation(
			'Get /in-store/key={storeKey}/business-units/{businessUnitId}/associates/{associateId}',
			'read',
			z.strictObject({
				storeKey: segment,
				businessUnitId: segment,
				associateId: segment,
			}),
			z.looseObject({ customer: z.record(z.string(), z.json()) }),
			(a) => ({
				path: `/in-store/key=${encodeURIComponent(a['storeKey'])}/business-units/${encodeURIComponent(a['businessUnitId'])}/associates/${encodeURIComponent(a['associateId'])}`,
			}),
		),
	'inStore.getKeyByStoreKeyBusinessUnitsById': operation(
		'Get /in-store/key={storeKey}/business-units/{ID}',
		'read',
		z.strictObject({
			storeKey: segment,
			ID: segment,
			expand: z.array(z.string()).optional(),
		}),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			name: z.string().nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
		}),
		(a) => ({
			path: `/in-store/key=${encodeURIComponent(a['storeKey'])}/business-units/${encodeURIComponent(a['ID'])}`,
			query: { expand: a['expand'] },
		}),
	),
	'inStore.getKeyByStoreKeyBusinessUnitsKeyByKey': operation(
		'Get /in-store/key={storeKey}/business-units/key={key}',
		'read',
		z.strictObject({
			storeKey: segment,
			key: segment,
			expand: z.array(z.string()).optional(),
		}),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			name: z.string().nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
		}),
		(a) => ({
			path: `/in-store/key=${encodeURIComponent(a['storeKey'])}/business-units/key=${encodeURIComponent(a['key'])}`,
			query: { expand: a['expand'] },
		}),
	),
	'inStore.getKeyByStoreKeyBusinessUnitsKeyByKeyAssociatesByAssociateId':
		operation(
			'Get /in-store/key={storeKey}/business-units/key={key}/associates/{associateId}',
			'read',
			z.strictObject({ storeKey: segment, key: segment, associateId: segment }),
			z.looseObject({ customer: z.record(z.string(), z.json()) }),
			(a) => ({
				path: `/in-store/key=${encodeURIComponent(a['storeKey'])}/business-units/key=${encodeURIComponent(a['key'])}/associates/${encodeURIComponent(a['associateId'])}`,
			}),
		),
	'inStore.getKeyByStoreKeyCartDiscounts': operation(
		'Get /in-store/key={storeKey}/cart-discounts',
		'read',
		z.strictObject({
			storeKey: segment,
			expand: z.array(z.string()).optional(),
			sort: z.array(z.string()).optional(),
			limit: z.number().optional(),
			offset: z.number().optional(),
			withTotal: z.boolean().optional(),
			where: z.array(z.string()).optional(),
			variables: z
				.record(
					z.string().regex(/^[a-zA-Z0-9]+$/),
					z.union([z.string(), z.array(z.string())]),
				)
				.optional(),
		}),
		z.looseObject({
			results: z.array(z.record(z.string(), z.json())),
			count: z.int().nullish(),
			limit: z.int().nullish(),
			offset: z.int().nullish(),
			total: z.int().nullish(),
		}),
		(a) => ({
			path: `/in-store/key=${encodeURIComponent(a['storeKey'])}/cart-discounts`,
			query: {
				expand: a['expand'],
				sort: a['sort'],
				limit: a['limit'],
				offset: a['offset'],
				withTotal: a['withTotal'],
				where: a['where'],
				...queryFields('var', a.variables),
			},
		}),
	),
	'inStore.getKeyByStoreKeyCartDiscountsById': operation(
		'Get /in-store/key={storeKey}/cart-discounts/{ID}',
		'read',
		z.strictObject({
			storeKey: segment,
			ID: segment,
			expand: z.array(z.string()).optional(),
		}),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			name: z.record(z.string(), z.json()).nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
			isActive: z.boolean().nullish(),
		}),
		(a) => ({
			path: `/in-store/key=${encodeURIComponent(a['storeKey'])}/cart-discounts/${encodeURIComponent(a['ID'])}`,
			query: { expand: a['expand'] },
		}),
	),
	'inStore.getKeyByStoreKeyCartDiscountsKeyByKey': operation(
		'Get /in-store/key={storeKey}/cart-discounts/key={key}',
		'read',
		z.strictObject({
			storeKey: segment,
			key: segment,
			expand: z.array(z.string()).optional(),
		}),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			name: z.record(z.string(), z.json()).nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
			isActive: z.boolean().nullish(),
		}),
		(a) => ({
			path: `/in-store/key=${encodeURIComponent(a['storeKey'])}/cart-discounts/key=${encodeURIComponent(a['key'])}`,
			query: { expand: a['expand'] },
		}),
	),
	'inStore.getKeyByStoreKeyCarts': operation(
		'Get /in-store/key={storeKey}/carts',
		'read',
		z.strictObject({
			storeKey: segment,
			expand: z.array(z.string()).optional(),
			sort: z.array(z.string()).optional(),
			limit: z.number().optional(),
			offset: z.number().optional(),
			withTotal: z.boolean().optional(),
			where: z.array(z.string()).optional(),
			variables: z
				.record(
					z.string().regex(/^[a-zA-Z0-9]+$/),
					z.union([z.string(), z.array(z.string())]),
				)
				.optional(),
		}),
		z.looseObject({
			results: z.array(z.record(z.string(), z.json())),
			count: z.int().nullish(),
			limit: z.int().nullish(),
			offset: z.int().nullish(),
			total: z.int().nullish(),
		}),
		(a) => ({
			path: `/in-store/key=${encodeURIComponent(a['storeKey'])}/carts`,
			query: {
				expand: a['expand'],
				sort: a['sort'],
				limit: a['limit'],
				offset: a['offset'],
				withTotal: a['withTotal'],
				where: a['where'],
				...queryFields('var', a.variables),
			},
		}),
	),
	'inStore.getKeyByStoreKeyCartsById': operation(
		'Get /in-store/key={storeKey}/carts/{ID}',
		'read',
		z.strictObject({
			storeKey: segment,
			ID: segment,
			expand: z.array(z.string()).optional(),
		}),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
			cartState: z.enum(['Active', 'Merged', 'Ordered', 'Frozen']).nullish(),
			totalPrice: z.record(z.string(), z.json()).nullish(),
			customerId: z.string().nullish(),
		}),
		(a) => ({
			path: `/in-store/key=${encodeURIComponent(a['storeKey'])}/carts/${encodeURIComponent(a['ID'])}`,
			query: { expand: a['expand'] },
		}),
	),
	'inStore.getKeyByStoreKeyCartsCustomerIdByCustomerId': operation(
		'Get /in-store/key={storeKey}/carts/customer-id={customerId}',
		'read',
		z.strictObject({
			storeKey: segment,
			customerId: segment,
			expand: z.array(z.string()).optional(),
		}),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
			cartState: z.enum(['Active', 'Merged', 'Ordered', 'Frozen']).nullish(),
			totalPrice: z.record(z.string(), z.json()).nullish(),
			customerId: z.string().nullish(),
		}),
		(a) => ({
			path: `/in-store/key=${encodeURIComponent(a['storeKey'])}/carts/customer-id=${encodeURIComponent(a['customerId'])}`,
			query: { expand: a['expand'] },
		}),
	),
	'inStore.getKeyByStoreKeyCartsKeyByKey': operation(
		'Get /in-store/key={storeKey}/carts/key={key}',
		'read',
		z.strictObject({
			storeKey: segment,
			key: segment,
			expand: z.array(z.string()).optional(),
		}),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
			cartState: z.enum(['Active', 'Merged', 'Ordered', 'Frozen']).nullish(),
			totalPrice: z.record(z.string(), z.json()).nullish(),
			customerId: z.string().nullish(),
		}),
		(a) => ({
			path: `/in-store/key=${encodeURIComponent(a['storeKey'])}/carts/key=${encodeURIComponent(a['key'])}`,
			query: { expand: a['expand'] },
		}),
	),
	'inStore.getKeyByStoreKeyCategories': operation(
		'Get /in-store/key={storeKey}/categories',
		'read',
		z.strictObject({
			storeKey: segment,
			expand: z.array(z.string()).optional(),
			sort: z.array(z.string()).optional(),
			limit: z.number().optional(),
			offset: z.number().optional(),
			withTotal: z.boolean().optional(),
			where: z.array(z.string()).optional(),
			variables: z
				.record(
					z.string().regex(/^[a-zA-Z0-9]+$/),
					z.union([z.string(), z.array(z.string())]),
				)
				.optional(),
		}),
		z.looseObject({
			results: z.array(z.record(z.string(), z.json())),
			count: z.int().nullish(),
			limit: z.int().nullish(),
			offset: z.int().nullish(),
			total: z.int().nullish(),
		}),
		(a) => ({
			path: `/in-store/key=${encodeURIComponent(a['storeKey'])}/categories`,
			query: {
				expand: a['expand'],
				sort: a['sort'],
				limit: a['limit'],
				offset: a['offset'],
				withTotal: a['withTotal'],
				where: a['where'],
				...queryFields('var', a.variables),
			},
		}),
	),
	'inStore.getKeyByStoreKeyCategoriesById': operation(
		'Get /in-store/key={storeKey}/categories/{ID}',
		'read',
		z.strictObject({
			storeKey: segment,
			ID: segment,
			expand: z.array(z.string()).optional(),
		}),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			name: z.record(z.string(), z.json()).nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
		}),
		(a) => ({
			path: `/in-store/key=${encodeURIComponent(a['storeKey'])}/categories/${encodeURIComponent(a['ID'])}`,
			query: { expand: a['expand'] },
		}),
	),
	'inStore.getKeyByStoreKeyCategoriesKeyByKey': operation(
		'Get /in-store/key={storeKey}/categories/key={key}',
		'read',
		z.strictObject({
			storeKey: segment,
			key: segment,
			expand: z.array(z.string()).optional(),
		}),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			name: z.record(z.string(), z.json()).nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
		}),
		(a) => ({
			path: `/in-store/key=${encodeURIComponent(a['storeKey'])}/categories/key=${encodeURIComponent(a['key'])}`,
			query: { expand: a['expand'] },
		}),
	),
	'inStore.getKeyByStoreKeyCustomers': operation(
		'Get /in-store/key={storeKey}/customers',
		'read',
		z.strictObject({
			storeKey: segment,
			expand: z.array(z.string()).optional(),
			sort: z.array(z.string()).optional(),
			limit: z.number().optional(),
			offset: z.number().optional(),
			withTotal: z.boolean().optional(),
			where: z.array(z.string()).optional(),
			variables: z
				.record(
					z.string().regex(/^[a-zA-Z0-9]+$/),
					z.union([z.string(), z.array(z.string())]),
				)
				.optional(),
		}),
		z.looseObject({
			results: z.array(z.record(z.string(), z.json())),
			count: z.int().nullish(),
			limit: z.int().nullish(),
			offset: z.int().nullish(),
			total: z.int().nullish(),
		}),
		(a) => ({
			path: `/in-store/key=${encodeURIComponent(a['storeKey'])}/customers`,
			query: {
				expand: a['expand'],
				sort: a['sort'],
				limit: a['limit'],
				offset: a['offset'],
				withTotal: a['withTotal'],
				where: a['where'],
				...queryFields('var', a.variables),
			},
		}),
	),
	'inStore.getKeyByStoreKeyCustomersById': operation(
		'Get /in-store/key={storeKey}/customers/{ID}',
		'read',
		z.strictObject({
			storeKey: segment,
			ID: segment,
			expand: z.array(z.string()).optional(),
		}),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
			email: z.string().nullish(),
		}),
		(a) => ({
			path: `/in-store/key=${encodeURIComponent(a['storeKey'])}/customers/${encodeURIComponent(a['ID'])}`,
			query: { expand: a['expand'] },
		}),
	),
	'inStore.getKeyByStoreKeyCustomersKeyByKey': operation(
		'Get /in-store/key={storeKey}/customers/key={key}',
		'read',
		z.strictObject({
			storeKey: segment,
			key: segment,
			expand: z.array(z.string()).optional(),
		}),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
			email: z.string().nullish(),
		}),
		(a) => ({
			path: `/in-store/key=${encodeURIComponent(a['storeKey'])}/customers/key=${encodeURIComponent(a['key'])}`,
			query: { expand: a['expand'] },
		}),
	),
	'inStore.getKeyByStoreKeyDiscountCodes': operation(
		'Get /in-store/key={storeKey}/discount-codes',
		'read',
		z.strictObject({
			storeKey: segment,
			expand: z.array(z.string()).optional(),
			sort: z.array(z.string()).optional(),
			limit: z.number().optional(),
			offset: z.number().optional(),
			withTotal: z.boolean().optional(),
			where: z.array(z.string()).optional(),
			variables: z
				.record(
					z.string().regex(/^[a-zA-Z0-9]+$/),
					z.union([z.string(), z.array(z.string())]),
				)
				.optional(),
		}),
		z.looseObject({
			results: z.array(z.record(z.string(), z.json())),
			count: z.int().nullish(),
			limit: z.int().nullish(),
			offset: z.int().nullish(),
			total: z.int().nullish(),
		}),
		(a) => ({
			path: `/in-store/key=${encodeURIComponent(a['storeKey'])}/discount-codes`,
			query: {
				expand: a['expand'],
				sort: a['sort'],
				limit: a['limit'],
				offset: a['offset'],
				withTotal: a['withTotal'],
				where: a['where'],
				...queryFields('var', a.variables),
			},
		}),
	),
	'inStore.getKeyByStoreKeyDiscountCodesById': operation(
		'Get /in-store/key={storeKey}/discount-codes/{ID}',
		'read',
		z.strictObject({
			storeKey: segment,
			ID: segment,
			expand: z.array(z.string()).optional(),
		}),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			name: z.record(z.string(), z.json()).nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
			isActive: z.boolean().nullish(),
		}),
		(a) => ({
			path: `/in-store/key=${encodeURIComponent(a['storeKey'])}/discount-codes/${encodeURIComponent(a['ID'])}`,
			query: { expand: a['expand'] },
		}),
	),
	'inStore.getKeyByStoreKeyDiscountCodesKeyByKey': operation(
		'Get /in-store/key={storeKey}/discount-codes/key={key}',
		'read',
		z.strictObject({
			storeKey: segment,
			key: segment,
			expand: z.array(z.string()).optional(),
		}),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			name: z.record(z.string(), z.json()).nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
			isActive: z.boolean().nullish(),
		}),
		(a) => ({
			path: `/in-store/key=${encodeURIComponent(a['storeKey'])}/discount-codes/key=${encodeURIComponent(a['key'])}`,
			query: { expand: a['expand'] },
		}),
	),
	'inStore.getKeyByStoreKeyOrders': operation(
		'Get /in-store/key={storeKey}/orders',
		'read',
		z.strictObject({
			storeKey: segment,
			expand: z.array(z.string()).optional(),
			sort: z.array(z.string()).optional(),
			limit: z.number().optional(),
			offset: z.number().optional(),
			withTotal: z.boolean().optional(),
			where: z.array(z.string()).optional(),
			variables: z
				.record(
					z.string().regex(/^[a-zA-Z0-9]+$/),
					z.union([z.string(), z.array(z.string())]),
				)
				.optional(),
		}),
		z.looseObject({
			results: z.array(z.record(z.string(), z.json())),
			count: z.int().nullish(),
			limit: z.int().nullish(),
			offset: z.int().nullish(),
			total: z.int().nullish(),
		}),
		(a) => ({
			path: `/in-store/key=${encodeURIComponent(a['storeKey'])}/orders`,
			query: {
				expand: a['expand'],
				sort: a['sort'],
				limit: a['limit'],
				offset: a['offset'],
				withTotal: a['withTotal'],
				where: a['where'],
				...queryFields('var', a.variables),
			},
		}),
	),
	'inStore.getKeyByStoreKeyOrdersById': operation(
		'Get /in-store/key={storeKey}/orders/{ID}',
		'read',
		z.strictObject({
			storeKey: segment,
			ID: segment,
			expand: z.array(z.string()).optional(),
		}),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
			orderNumber: z.string().nullish(),
			orderState: z
				.enum(['Open', 'Confirmed', 'Complete', 'Cancelled'])
				.nullish(),
			paymentState: z
				.enum(['BalanceDue', 'Failed', 'Pending', 'CreditOwed', 'Paid'])
				.nullish(),
			totalPrice: z.record(z.string(), z.json()).nullish(),
			customerId: z.string().nullish(),
		}),
		(a) => ({
			path: `/in-store/key=${encodeURIComponent(a['storeKey'])}/orders/${encodeURIComponent(a['ID'])}`,
			query: { expand: a['expand'] },
		}),
	),
	'inStore.getKeyByStoreKeyOrdersOrderNumberByOrderNumber': operation(
		'Get /in-store/key={storeKey}/orders/order-number={orderNumber}',
		'read',
		z.strictObject({
			storeKey: segment,
			orderNumber: segment,
			expand: z.array(z.string()).optional(),
		}),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
			orderNumber: z.string().nullish(),
			orderState: z
				.enum(['Open', 'Confirmed', 'Complete', 'Cancelled'])
				.nullish(),
			paymentState: z
				.enum(['BalanceDue', 'Failed', 'Pending', 'CreditOwed', 'Paid'])
				.nullish(),
			totalPrice: z.record(z.string(), z.json()).nullish(),
			customerId: z.string().nullish(),
		}),
		(a) => ({
			path: `/in-store/key=${encodeURIComponent(a['storeKey'])}/orders/order-number=${encodeURIComponent(a['orderNumber'])}`,
			query: { expand: a['expand'] },
		}),
	),
	'inStore.getKeyByStoreKeyProductProjectionsById': operation(
		'Get /in-store/key={storeKey}/product-projections/{ID}',
		'read',
		z.strictObject({
			storeKey: segment,
			ID: segment,
			staged: z.boolean().optional(),
			priceCurrency: z.string().optional(),
			priceCountry: z.string().optional(),
			priceCustomerGroup: z.string().optional(),
			priceCustomerGroupAssignments: z.array(z.string()).optional(),
			priceChannel: z.string().optional(),
			priceRecurrencePolicy: z.string().optional(),
			localeProjection: z.array(z.string()).optional(),
			'filter[attributes]': z.array(z.string()).optional(),
			expand: z.array(z.string()).optional(),
		}),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			name: z.record(z.string(), z.json()).nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
			published: z.boolean().nullish(),
		}),
		(a) => ({
			path: `/in-store/key=${encodeURIComponent(a['storeKey'])}/product-projections/${encodeURIComponent(a['ID'])}`,
			query: {
				staged: a['staged'],
				priceCurrency: a['priceCurrency'],
				priceCountry: a['priceCountry'],
				priceCustomerGroup: a['priceCustomerGroup'],
				priceCustomerGroupAssignments: a['priceCustomerGroupAssignments'],
				priceChannel: a['priceChannel'],
				priceRecurrencePolicy: a['priceRecurrencePolicy'],
				localeProjection: a['localeProjection'],
				'filter[attributes]': a['filter[attributes]'],
				expand: a['expand'],
			},
		}),
	),
	'inStore.getKeyByStoreKeyProductProjectionsByIdVariantAttributes': operation(
		'Get /in-store/key={storeKey}/product-projections/{ID}/variant-attributes',
		'read',
		z.strictObject({
			storeKey: segment,
			ID: segment,
			staged: z.boolean().optional(),
			localeProjection: z.array(z.string()).optional(),
			'filter[attributes]': z.array(z.string()),
			'filter[supplyChannels]': z.array(z.string()).optional(),
		}),
		z.looseObject({ attributes: z.array(z.record(z.string(), z.json())) }),
		(a) => ({
			path: `/in-store/key=${encodeURIComponent(a['storeKey'])}/product-projections/${encodeURIComponent(a['ID'])}/variant-attributes`,
			query: {
				staged: a['staged'],
				localeProjection: a['localeProjection'],
				'filter[attributes]': a['filter[attributes]'],
				'filter[supplyChannels]': a['filter[supplyChannels]'],
			},
		}),
	),
	'inStore.getKeyByStoreKeyProductProjectionsKeyByKey': operation(
		'Get /in-store/key={storeKey}/product-projections/key={key}',
		'read',
		z.strictObject({
			storeKey: segment,
			key: segment,
			staged: z.boolean().optional(),
			priceCurrency: z.string().optional(),
			priceCountry: z.string().optional(),
			priceCustomerGroup: z.string().optional(),
			priceCustomerGroupAssignments: z.array(z.string()).optional(),
			priceChannel: z.string().optional(),
			priceRecurrencePolicy: z.string().optional(),
			localeProjection: z.array(z.string()).optional(),
			'filter[attributes]': z.array(z.string()).optional(),
			expand: z.array(z.string()).optional(),
		}),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			name: z.record(z.string(), z.json()).nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
			published: z.boolean().nullish(),
		}),
		(a) => ({
			path: `/in-store/key=${encodeURIComponent(a['storeKey'])}/product-projections/key=${encodeURIComponent(a['key'])}`,
			query: {
				staged: a['staged'],
				priceCurrency: a['priceCurrency'],
				priceCountry: a['priceCountry'],
				priceCustomerGroup: a['priceCustomerGroup'],
				priceCustomerGroupAssignments: a['priceCustomerGroupAssignments'],
				priceChannel: a['priceChannel'],
				priceRecurrencePolicy: a['priceRecurrencePolicy'],
				localeProjection: a['localeProjection'],
				'filter[attributes]': a['filter[attributes]'],
				expand: a['expand'],
			},
		}),
	),
	'inStore.getKeyByStoreKeyProductProjectionsKeyByKeyVariantAttributes':
		operation(
			'Get /in-store/key={storeKey}/product-projections/key={key}/variant-attributes',
			'read',
			z.strictObject({
				storeKey: segment,
				key: segment,
				staged: z.boolean().optional(),
				localeProjection: z.array(z.string()).optional(),
				'filter[attributes]': z.array(z.string()),
				'filter[supplyChannels]': z.array(z.string()).optional(),
			}),
			z.looseObject({ attributes: z.array(z.record(z.string(), z.json())) }),
			(a) => ({
				path: `/in-store/key=${encodeURIComponent(a['storeKey'])}/product-projections/key=${encodeURIComponent(a['key'])}/variant-attributes`,
				query: {
					staged: a['staged'],
					localeProjection: a['localeProjection'],
					'filter[attributes]': a['filter[attributes]'],
					'filter[supplyChannels]': a['filter[supplyChannels]'],
				},
			}),
		),
	'inStore.getKeyByStoreKeyProductSelectionAssignments': operation(
		'Get /in-store/key={storeKey}/product-selection-assignments',
		'read',
		z.strictObject({
			storeKey: segment,
			limit: z.number().optional(),
			offset: z.number().optional(),
			withTotal: z.boolean().optional(),
			expand: z.array(z.string()).optional(),
			where: z.array(z.string()).optional(),
			variables: z
				.record(
					z.string().regex(/^[a-zA-Z0-9]+$/),
					z.union([z.string(), z.array(z.string())]),
				)
				.optional(),
		}),
		z.looseObject({
			results: z.array(z.record(z.string(), z.json())),
			count: z.int().nullish(),
			limit: z.int().nullish(),
			offset: z.int().nullish(),
			total: z.int().nullish(),
		}),
		(a) => ({
			path: `/in-store/key=${encodeURIComponent(a['storeKey'])}/product-selection-assignments`,
			query: {
				limit: a['limit'],
				offset: a['offset'],
				withTotal: a['withTotal'],
				expand: a['expand'],
				where: a['where'],
				...queryFields('var', a.variables),
			},
		}),
	),
	'inStore.getKeyByStoreKeyProductTailoring': operation(
		'Get /in-store/key={storeKey}/product-tailoring',
		'read',
		z.strictObject({
			storeKey: segment,
			limit: z.number().optional(),
			offset: z.number().optional(),
			withTotal: z.boolean().optional(),
			expand: z.array(z.string()).optional(),
			where: z.array(z.string()).optional(),
			variables: z
				.record(
					z.string().regex(/^[a-zA-Z0-9]+$/),
					z.union([z.string(), z.array(z.string())]),
				)
				.optional(),
			sort: z.array(z.string()).optional(),
		}),
		z.looseObject({
			results: z.array(z.record(z.string(), z.json())),
			count: z.int().nullish(),
			limit: z.int().nullish(),
			offset: z.int().nullish(),
			total: z.int().nullish(),
		}),
		(a) => ({
			path: `/in-store/key=${encodeURIComponent(a['storeKey'])}/product-tailoring`,
			query: {
				limit: a['limit'],
				offset: a['offset'],
				withTotal: a['withTotal'],
				expand: a['expand'],
				where: a['where'],
				...queryFields('var', a.variables),
				sort: a['sort'],
			},
		}),
	),
	'inStore.getKeyByStoreKeyProductsByProductIDProductTailoring': operation(
		'Get /in-store/key={storeKey}/products/{productID}/product-tailoring',
		'read',
		z.strictObject({
			storeKey: segment,
			productID: segment,
			expand: z.array(z.string()).optional(),
		}),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
			published: z.boolean().nullish(),
		}),
		(a) => ({
			path: `/in-store/key=${encodeURIComponent(a['storeKey'])}/products/${encodeURIComponent(a['productID'])}/product-tailoring`,
			query: { expand: a['expand'] },
		}),
	),
	'inStore.getKeyByStoreKeyProductsKeyByProductKeyProductTailoring': operation(
		'Get /in-store/key={storeKey}/products/key={productKey}/product-tailoring',
		'read',
		z.strictObject({
			storeKey: segment,
			productKey: segment,
			expand: z.array(z.string()).optional(),
		}),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
			published: z.boolean().nullish(),
		}),
		(a) => ({
			path: `/in-store/key=${encodeURIComponent(a['storeKey'])}/products/key=${encodeURIComponent(a['productKey'])}/product-tailoring`,
			query: { expand: a['expand'] },
		}),
	),
	'inStore.getKeyByStoreKeyQuoteRequests': operation(
		'Get /in-store/key={storeKey}/quote-requests',
		'read',
		z.strictObject({
			storeKey: segment,
			expand: z.array(z.string()).optional(),
			sort: z.array(z.string()).optional(),
			limit: z.number().optional(),
			offset: z.number().optional(),
			withTotal: z.boolean().optional(),
			where: z.array(z.string()).optional(),
			variables: z
				.record(
					z.string().regex(/^[a-zA-Z0-9]+$/),
					z.union([z.string(), z.array(z.string())]),
				)
				.optional(),
		}),
		z.looseObject({
			results: z.array(z.record(z.string(), z.json())),
			count: z.int().nullish(),
			limit: z.int().nullish(),
			offset: z.int().nullish(),
			total: z.int().nullish(),
		}),
		(a) => ({
			path: `/in-store/key=${encodeURIComponent(a['storeKey'])}/quote-requests`,
			query: {
				expand: a['expand'],
				sort: a['sort'],
				limit: a['limit'],
				offset: a['offset'],
				withTotal: a['withTotal'],
				where: a['where'],
				...queryFields('var', a.variables),
			},
		}),
	),
	'inStore.getKeyByStoreKeyQuoteRequestsById': operation(
		'Get /in-store/key={storeKey}/quote-requests/{ID}',
		'read',
		z.strictObject({
			storeKey: segment,
			ID: segment,
			expand: z.array(z.string()).optional(),
		}),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
			totalPrice: z.record(z.string(), z.json()).nullish(),
		}),
		(a) => ({
			path: `/in-store/key=${encodeURIComponent(a['storeKey'])}/quote-requests/${encodeURIComponent(a['ID'])}`,
			query: { expand: a['expand'] },
		}),
	),
	'inStore.getKeyByStoreKeyQuoteRequestsKeyByKey': operation(
		'Get /in-store/key={storeKey}/quote-requests/key={key}',
		'read',
		z.strictObject({
			storeKey: segment,
			key: segment,
			expand: z.array(z.string()).optional(),
		}),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
			totalPrice: z.record(z.string(), z.json()).nullish(),
		}),
		(a) => ({
			path: `/in-store/key=${encodeURIComponent(a['storeKey'])}/quote-requests/key=${encodeURIComponent(a['key'])}`,
			query: { expand: a['expand'] },
		}),
	),
	'inStore.getKeyByStoreKeyQuotes': operation(
		'Get /in-store/key={storeKey}/quotes',
		'read',
		z.strictObject({
			storeKey: segment,
			expand: z.array(z.string()).optional(),
			sort: z.array(z.string()).optional(),
			limit: z.number().optional(),
			offset: z.number().optional(),
			withTotal: z.boolean().optional(),
			where: z.array(z.string()).optional(),
			variables: z
				.record(
					z.string().regex(/^[a-zA-Z0-9]+$/),
					z.union([z.string(), z.array(z.string())]),
				)
				.optional(),
		}),
		z.looseObject({
			results: z.array(z.record(z.string(), z.json())),
			count: z.int().nullish(),
			limit: z.int().nullish(),
			offset: z.int().nullish(),
			total: z.int().nullish(),
		}),
		(a) => ({
			path: `/in-store/key=${encodeURIComponent(a['storeKey'])}/quotes`,
			query: {
				expand: a['expand'],
				sort: a['sort'],
				limit: a['limit'],
				offset: a['offset'],
				withTotal: a['withTotal'],
				where: a['where'],
				...queryFields('var', a.variables),
			},
		}),
	),
	'inStore.getKeyByStoreKeyQuotesById': operation(
		'Get /in-store/key={storeKey}/quotes/{ID}',
		'read',
		z.strictObject({
			storeKey: segment,
			ID: segment,
			expand: z.array(z.string()).optional(),
		}),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
			totalPrice: z.record(z.string(), z.json()).nullish(),
		}),
		(a) => ({
			path: `/in-store/key=${encodeURIComponent(a['storeKey'])}/quotes/${encodeURIComponent(a['ID'])}`,
			query: { expand: a['expand'] },
		}),
	),
	'inStore.getKeyByStoreKeyQuotesKeyByKey': operation(
		'Get /in-store/key={storeKey}/quotes/key={key}',
		'read',
		z.strictObject({
			storeKey: segment,
			key: segment,
			expand: z.array(z.string()).optional(),
		}),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
			totalPrice: z.record(z.string(), z.json()).nullish(),
		}),
		(a) => ({
			path: `/in-store/key=${encodeURIComponent(a['storeKey'])}/quotes/key=${encodeURIComponent(a['key'])}`,
			query: { expand: a['expand'] },
		}),
	),
	'inStore.getKeyByStoreKeyShippingMethodsMatchingCart': operation(
		'Get /in-store/key={storeKey}/shipping-methods/matching-cart',
		'read',
		z.strictObject({
			storeKey: segment,
			cartId: z.string(),
			expand: z.array(z.string()).optional(),
		}),
		z.looseObject({
			results: z.array(z.record(z.string(), z.json())),
			count: z.int().nullish(),
			limit: z.int().nullish(),
			offset: z.int().nullish(),
			total: z.int().nullish(),
		}),
		(a) => ({
			path: `/in-store/key=${encodeURIComponent(a['storeKey'])}/shipping-methods/matching-cart`,
			query: { cartId: a['cartId'], expand: a['expand'] },
		}),
	),
	'inStore.getKeyByStoreKeyShoppingLists': operation(
		'Get /in-store/key={storeKey}/shopping-lists',
		'read',
		z.strictObject({
			storeKey: segment,
			expand: z.array(z.string()).optional(),
			sort: z.array(z.string()).optional(),
			limit: z.number().optional(),
			offset: z.number().optional(),
			withTotal: z.boolean().optional(),
			where: z.array(z.string()).optional(),
			variables: z
				.record(
					z.string().regex(/^[a-zA-Z0-9]+$/),
					z.union([z.string(), z.array(z.string())]),
				)
				.optional(),
		}),
		z.looseObject({
			results: z.array(z.record(z.string(), z.json())),
			count: z.int().nullish(),
			limit: z.int().nullish(),
			offset: z.int().nullish(),
			total: z.int().nullish(),
		}),
		(a) => ({
			path: `/in-store/key=${encodeURIComponent(a['storeKey'])}/shopping-lists`,
			query: {
				expand: a['expand'],
				sort: a['sort'],
				limit: a['limit'],
				offset: a['offset'],
				withTotal: a['withTotal'],
				where: a['where'],
				...queryFields('var', a.variables),
			},
		}),
	),
	'inStore.getKeyByStoreKeyShoppingListsById': operation(
		'Get /in-store/key={storeKey}/shopping-lists/{ID}',
		'read',
		z.strictObject({
			storeKey: segment,
			ID: segment,
			expand: z.array(z.string()).optional(),
		}),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			name: z.record(z.string(), z.json()).nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
		}),
		(a) => ({
			path: `/in-store/key=${encodeURIComponent(a['storeKey'])}/shopping-lists/${encodeURIComponent(a['ID'])}`,
			query: { expand: a['expand'] },
		}),
	),
	'inStore.getKeyByStoreKeyShoppingListsKeyByKey': operation(
		'Get /in-store/key={storeKey}/shopping-lists/key={key}',
		'read',
		z.strictObject({
			storeKey: segment,
			key: segment,
			expand: z.array(z.string()).optional(),
		}),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			name: z.record(z.string(), z.json()).nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
		}),
		(a) => ({
			path: `/in-store/key=${encodeURIComponent(a['storeKey'])}/shopping-lists/key=${encodeURIComponent(a['key'])}`,
			query: { expand: a['expand'] },
		}),
	),
	'inStore.getKeyByStoreKeyStagedQuotes': operation(
		'Get /in-store/key={storeKey}/staged-quotes',
		'read',
		z.strictObject({
			storeKey: segment,
			expand: z.array(z.string()).optional(),
			sort: z.array(z.string()).optional(),
			limit: z.number().optional(),
			offset: z.number().optional(),
			withTotal: z.boolean().optional(),
			where: z.array(z.string()).optional(),
			variables: z
				.record(
					z.string().regex(/^[a-zA-Z0-9]+$/),
					z.union([z.string(), z.array(z.string())]),
				)
				.optional(),
		}),
		z.looseObject({
			results: z.array(z.record(z.string(), z.json())),
			count: z.int().nullish(),
			limit: z.int().nullish(),
			offset: z.int().nullish(),
			total: z.int().nullish(),
		}),
		(a) => ({
			path: `/in-store/key=${encodeURIComponent(a['storeKey'])}/staged-quotes`,
			query: {
				expand: a['expand'],
				sort: a['sort'],
				limit: a['limit'],
				offset: a['offset'],
				withTotal: a['withTotal'],
				where: a['where'],
				...queryFields('var', a.variables),
			},
		}),
	),
	'inStore.getKeyByStoreKeyStagedQuotesById': operation(
		'Get /in-store/key={storeKey}/staged-quotes/{ID}',
		'read',
		z.strictObject({
			storeKey: segment,
			ID: segment,
			expand: z.array(z.string()).optional(),
		}),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
		}),
		(a) => ({
			path: `/in-store/key=${encodeURIComponent(a['storeKey'])}/staged-quotes/${encodeURIComponent(a['ID'])}`,
			query: { expand: a['expand'] },
		}),
	),
	'inStore.getKeyByStoreKeyStagedQuotesKeyByKey': operation(
		'Get /in-store/key={storeKey}/staged-quotes/key={key}',
		'read',
		z.strictObject({
			storeKey: segment,
			key: segment,
			expand: z.array(z.string()).optional(),
		}),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
		}),
		(a) => ({
			path: `/in-store/key=${encodeURIComponent(a['storeKey'])}/staged-quotes/key=${encodeURIComponent(a['key'])}`,
			query: { expand: a['expand'] },
		}),
	),
	'inStore.getKeyByStoreKeyVariantProjections': operation(
		'Get /in-store/key={storeKey}/variant-projections',
		'read',
		z.strictObject({
			storeKey: segment,
			staged: z.boolean().optional(),
			priceCurrency: z.string().optional(),
			priceCountry: z.string().optional(),
			priceCustomerGroup: z.string().optional(),
			priceCustomerGroupAssignments: z.array(z.string()).optional(),
			priceChannel: z.string().optional(),
			priceRecurrencePolicy: z.string().optional(),
			localeProjection: z.array(z.string()).optional(),
			'filter[attributes]': z.array(z.string()).optional(),
			expand: z.array(z.string()).optional(),
			sort: z.array(z.string()).optional(),
			limit: z.number().optional(),
			offset: z.number().optional(),
			withTotal: z.boolean().optional(),
			where: z.array(z.string()).optional(),
			variables: z
				.record(
					z.string().regex(/^[a-zA-Z0-9]+$/),
					z.union([z.string(), z.array(z.string())]),
				)
				.optional(),
		}),
		z.looseObject({
			results: z.array(z.record(z.string(), z.json())),
			count: z.int().nullish(),
			limit: z.int().nullish(),
			offset: z.int().nullish(),
			total: z.int().nullish(),
		}),
		(a) => ({
			path: `/in-store/key=${encodeURIComponent(a['storeKey'])}/variant-projections`,
			query: {
				staged: a['staged'],
				priceCurrency: a['priceCurrency'],
				priceCountry: a['priceCountry'],
				priceCustomerGroup: a['priceCustomerGroup'],
				priceCustomerGroupAssignments: a['priceCustomerGroupAssignments'],
				priceChannel: a['priceChannel'],
				priceRecurrencePolicy: a['priceRecurrencePolicy'],
				localeProjection: a['localeProjection'],
				'filter[attributes]': a['filter[attributes]'],
				expand: a['expand'],
				sort: a['sort'],
				limit: a['limit'],
				offset: a['offset'],
				withTotal: a['withTotal'],
				where: a['where'],
				...queryFields('var', a.variables),
			},
		}),
	),
	'inStore.getKeyByStoreKeyVariantProjectionsById': operation(
		'Get /in-store/key={storeKey}/variant-projections/{ID}',
		'read',
		z.strictObject({
			storeKey: segment,
			ID: segment,
			staged: z.boolean().optional(),
			priceCurrency: z.string().optional(),
			priceCountry: z.string().optional(),
			priceCustomerGroup: z.string().optional(),
			priceCustomerGroupAssignments: z.array(z.string()).optional(),
			priceChannel: z.string().optional(),
			priceRecurrencePolicy: z.string().optional(),
			localeProjection: z.array(z.string()).optional(),
			'filter[attributes]': z.array(z.string()).optional(),
			expand: z.array(z.string()).optional(),
		}),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			name: z.record(z.string(), z.json()).nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			price: z.record(z.string(), z.json()).nullish(),
		}),
		(a) => ({
			path: `/in-store/key=${encodeURIComponent(a['storeKey'])}/variant-projections/${encodeURIComponent(a['ID'])}`,
			query: {
				staged: a['staged'],
				priceCurrency: a['priceCurrency'],
				priceCountry: a['priceCountry'],
				priceCustomerGroup: a['priceCustomerGroup'],
				priceCustomerGroupAssignments: a['priceCustomerGroupAssignments'],
				priceChannel: a['priceChannel'],
				priceRecurrencePolicy: a['priceRecurrencePolicy'],
				localeProjection: a['localeProjection'],
				'filter[attributes]': a['filter[attributes]'],
				expand: a['expand'],
			},
		}),
	),
	'inStore.getKeyByStoreKeyVariantProjectionsKeyByKey': operation(
		'Get /in-store/key={storeKey}/variant-projections/key={key}',
		'read',
		z.strictObject({
			storeKey: segment,
			key: segment,
			staged: z.boolean().optional(),
			priceCurrency: z.string().optional(),
			priceCountry: z.string().optional(),
			priceCustomerGroup: z.string().optional(),
			priceCustomerGroupAssignments: z.array(z.string()).optional(),
			priceChannel: z.string().optional(),
			priceRecurrencePolicy: z.string().optional(),
			localeProjection: z.array(z.string()).optional(),
			'filter[attributes]': z.array(z.string()).optional(),
			expand: z.array(z.string()).optional(),
		}),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			name: z.record(z.string(), z.json()).nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			price: z.record(z.string(), z.json()).nullish(),
		}),
		(a) => ({
			path: `/in-store/key=${encodeURIComponent(a['storeKey'])}/variant-projections/key=${encodeURIComponent(a['key'])}`,
			query: {
				staged: a['staged'],
				priceCurrency: a['priceCurrency'],
				priceCountry: a['priceCountry'],
				priceCustomerGroup: a['priceCustomerGroup'],
				priceCustomerGroupAssignments: a['priceCustomerGroupAssignments'],
				priceChannel: a['priceChannel'],
				priceRecurrencePolicy: a['priceRecurrencePolicy'],
				localeProjection: a['localeProjection'],
				'filter[attributes]': a['filter[attributes]'],
				expand: a['expand'],
			},
		}),
	),
	'inventory.create': operation(
		'Create /inventory',
		'write',
		z.strictObject({
			expand: z.array(z.string()).optional(),
			body: z.strictObject({
				sku: z.string(),
				key: z.string().optional(),
				supplyChannel: z.record(z.string(), z.json()).optional(),
				quantityOnStock: z.int(),
				minCartQuantity: z.int().optional(),
				maxCartQuantity: z.int().optional(),
				restockableInDays: z.int().optional(),
				expectedDelivery: z.string().optional(),
				reservationExpirationInMinutes: z.int().optional(),
				stockLevels: z.record(z.string(), z.json()).optional(),
				custom: z.record(z.string(), z.json()).optional(),
			}),
		}),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
			quantityOnStock: z.int().nullish(),
			availableQuantity: z.int().nullish(),
		}),
		(a) => ({
			path: `/inventory`,
			query: { expand: a['expand'] },
			method: 'POST',
			body: a.body,
		}),
	),
	'inventory.getById': operation(
		'Get /inventory/{ID}',
		'read',
		z.strictObject({ ID: segment, expand: z.array(z.string()).optional() }),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
			quantityOnStock: z.int().nullish(),
			availableQuantity: z.int().nullish(),
		}),
		(a) => ({
			path: `/inventory/${encodeURIComponent(a['ID'])}`,
			query: { expand: a['expand'] },
		}),
	),
	'inventory.getKeyByKey': operation(
		'Get /inventory/key={key}',
		'read',
		z.strictObject({ key: segment, expand: z.array(z.string()).optional() }),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
			quantityOnStock: z.int().nullish(),
			availableQuantity: z.int().nullish(),
		}),
		(a) => ({
			path: `/inventory/key=${encodeURIComponent(a['key'])}`,
			query: { expand: a['expand'] },
		}),
	),
	'inventory.list': operation(
		'List /inventory',
		'read',
		z.strictObject({
			expand: z.array(z.string()).optional(),
			sort: z.array(z.string()).optional(),
			limit: z.number().optional(),
			offset: z.number().optional(),
			withTotal: z.boolean().optional(),
			where: z.array(z.string()).optional(),
			variables: z
				.record(
					z.string().regex(/^[a-zA-Z0-9]+$/),
					z.union([z.string(), z.array(z.string())]),
				)
				.optional(),
		}),
		z.looseObject({
			results: z.array(z.record(z.string(), z.json())),
			count: z.int().nullish(),
			limit: z.int().nullish(),
			offset: z.int().nullish(),
			total: z.int().nullish(),
		}),
		(a) => ({
			path: `/inventory`,
			query: {
				expand: a['expand'],
				sort: a['sort'],
				limit: a['limit'],
				offset: a['offset'],
				withTotal: a['withTotal'],
				where: a['where'],
				...queryFields('var', a.variables),
			},
		}),
	),
	'messages.getById': operation(
		'Get /messages/{ID}',
		'read',
		z.strictObject({ ID: segment, expand: z.array(z.string()).optional() }),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
		}),
		(a) => ({
			path: `/messages/${encodeURIComponent(a['ID'])}`,
			query: { expand: a['expand'] },
		}),
	),
	'messages.list': operation(
		'List /messages',
		'read',
		z.strictObject({
			expand: z.array(z.string()).optional(),
			sort: z.array(z.string()).optional(),
			limit: z.number().optional(),
			offset: z.number().optional(),
			withTotal: z.boolean().optional(),
			where: z.array(z.string()).optional(),
			variables: z
				.record(
					z.string().regex(/^[a-zA-Z0-9]+$/),
					z.union([z.string(), z.array(z.string())]),
				)
				.optional(),
		}),
		z.looseObject({
			results: z.array(z.record(z.string(), z.json())),
			count: z.int().nullish(),
			limit: z.int().nullish(),
			offset: z.int().nullish(),
			total: z.int().nullish(),
		}),
		(a) => ({
			path: `/messages`,
			query: {
				expand: a['expand'],
				sort: a['sort'],
				limit: a['limit'],
				offset: a['offset'],
				withTotal: a['withTotal'],
				where: a['where'],
				...queryFields('var', a.variables),
			},
		}),
	),
	'orders.getById': operation(
		'Get /orders/{ID}',
		'read',
		z.strictObject({ ID: segment, expand: z.array(z.string()).optional() }),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
			orderNumber: z.string().nullish(),
			orderState: z
				.enum(['Open', 'Confirmed', 'Complete', 'Cancelled'])
				.nullish(),
			paymentState: z
				.enum(['BalanceDue', 'Failed', 'Pending', 'CreditOwed', 'Paid'])
				.nullish(),
			totalPrice: z.record(z.string(), z.json()).nullish(),
			customerId: z.string().nullish(),
		}),
		(a) => ({
			path: `/orders/${encodeURIComponent(a['ID'])}`,
			query: { expand: a['expand'] },
		}),
	),
	'orders.getEditsById': operation(
		'Get /orders/edits/{ID}',
		'read',
		z.strictObject({ ID: segment, expand: z.array(z.string()).optional() }),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
		}),
		(a) => ({
			path: `/orders/edits/${encodeURIComponent(a['ID'])}`,
			query: { expand: a['expand'] },
		}),
	),
	'orders.getEditsKeyByKey': operation(
		'Get /orders/edits/key={key}',
		'read',
		z.strictObject({ key: segment, expand: z.array(z.string()).optional() }),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
		}),
		(a) => ({
			path: `/orders/edits/key=${encodeURIComponent(a['key'])}`,
			query: { expand: a['expand'] },
		}),
	),
	'orders.getOrderNumberByOrderNumber': operation(
		'Get /orders/order-number={orderNumber}',
		'read',
		z.strictObject({
			orderNumber: segment,
			expand: z.array(z.string()).optional(),
		}),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
			orderNumber: z.string().nullish(),
			orderState: z
				.enum(['Open', 'Confirmed', 'Complete', 'Cancelled'])
				.nullish(),
			paymentState: z
				.enum(['BalanceDue', 'Failed', 'Pending', 'CreditOwed', 'Paid'])
				.nullish(),
			totalPrice: z.record(z.string(), z.json()).nullish(),
			customerId: z.string().nullish(),
		}),
		(a) => ({
			path: `/orders/order-number=${encodeURIComponent(a['orderNumber'])}`,
			query: { expand: a['expand'] },
		}),
	),
	'orders.list': operation(
		'List /orders',
		'read',
		z.strictObject({
			expand: z.array(z.string()).optional(),
			sort: z.array(z.string()).optional(),
			limit: z.number().optional(),
			offset: z.number().optional(),
			withTotal: z.boolean().optional(),
			where: z.array(z.string()).optional(),
			variables: z
				.record(
					z.string().regex(/^[a-zA-Z0-9]+$/),
					z.union([z.string(), z.array(z.string())]),
				)
				.optional(),
		}),
		z.looseObject({
			results: z.array(z.record(z.string(), z.json())),
			count: z.int().nullish(),
			limit: z.int().nullish(),
			offset: z.int().nullish(),
			total: z.int().nullish(),
		}),
		(a) => ({
			path: `/orders`,
			query: {
				expand: a['expand'],
				sort: a['sort'],
				limit: a['limit'],
				offset: a['offset'],
				withTotal: a['withTotal'],
				where: a['where'],
				...queryFields('var', a.variables),
			},
		}),
	),
	'orders.listEdits': operation(
		'List /orders/edits',
		'read',
		z.strictObject({
			expand: z.array(z.string()).optional(),
			sort: z.array(z.string()).optional(),
			limit: z.number().optional(),
			offset: z.number().optional(),
			withTotal: z.boolean().optional(),
			where: z.array(z.string()).optional(),
			variables: z
				.record(
					z.string().regex(/^[a-zA-Z0-9]+$/),
					z.union([z.string(), z.array(z.string())]),
				)
				.optional(),
		}),
		z.looseObject({
			results: z.array(z.record(z.string(), z.json())),
			count: z.int().nullish(),
			limit: z.int().nullish(),
			offset: z.int().nullish(),
			total: z.int().nullish(),
		}),
		(a) => ({
			path: `/orders/edits`,
			query: {
				expand: a['expand'],
				sort: a['sort'],
				limit: a['limit'],
				offset: a['offset'],
				withTotal: a['withTotal'],
				where: a['where'],
				...queryFields('var', a.variables),
			},
		}),
	),
	'orders.search': operation(
		'Search /orders/search',
		'read',
		z.strictObject({
			body: z.strictObject({
				query: z.record(z.string(), z.json()),
				sort: z.array(z.record(z.string(), z.json())).optional(),
				limit: z.int().optional(),
				offset: z.int().optional(),
			}),
		}),
		z.looseObject({
			total: z.int(),
			limit: z.int().nullish(),
			offset: z.int().nullish(),
		}),
		(a) => ({ path: `/orders/search`, method: 'POST', body: a.body }),
	),
	'paymentMethods.getById': operation(
		'Get /payment-methods/{ID}',
		'read',
		z.strictObject({ ID: segment, expand: z.array(z.string()).optional() }),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			name: z.record(z.string(), z.json()).nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
		}),
		(a) => ({
			path: `/payment-methods/${encodeURIComponent(a['ID'])}`,
			query: { expand: a['expand'] },
		}),
	),
	'paymentMethods.getKeyByKey': operation(
		'Get /payment-methods/key={key}',
		'read',
		z.strictObject({ key: segment, expand: z.array(z.string()).optional() }),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			name: z.record(z.string(), z.json()).nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
		}),
		(a) => ({
			path: `/payment-methods/key=${encodeURIComponent(a['key'])}`,
			query: { expand: a['expand'] },
		}),
	),
	'paymentMethods.list': operation(
		'List /payment-methods',
		'read',
		z.strictObject({
			expand: z.array(z.string()).optional(),
			sort: z.array(z.string()).optional(),
			limit: z.number().optional(),
			offset: z.number().optional(),
			withTotal: z.boolean().optional(),
			where: z.array(z.string()).optional(),
			variables: z
				.record(
					z.string().regex(/^[a-zA-Z0-9]+$/),
					z.union([z.string(), z.array(z.string())]),
				)
				.optional(),
		}),
		z.looseObject({
			results: z.array(z.record(z.string(), z.json())),
			count: z.int().nullish(),
			limit: z.int().nullish(),
			offset: z.int().nullish(),
			total: z.int().nullish(),
		}),
		(a) => ({
			path: `/payment-methods`,
			query: {
				expand: a['expand'],
				sort: a['sort'],
				limit: a['limit'],
				offset: a['offset'],
				withTotal: a['withTotal'],
				where: a['where'],
				...queryFields('var', a.variables),
			},
		}),
	),
	'payments.getById': operation(
		'Get /payments/{ID}',
		'read',
		z.strictObject({ ID: segment, expand: z.array(z.string()).optional() }),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
		}),
		(a) => ({
			path: `/payments/${encodeURIComponent(a['ID'])}`,
			query: { expand: a['expand'] },
		}),
	),
	'payments.getKeyByKey': operation(
		'Get /payments/key={key}',
		'read',
		z.strictObject({ key: segment, expand: z.array(z.string()).optional() }),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
		}),
		(a) => ({
			path: `/payments/key=${encodeURIComponent(a['key'])}`,
			query: { expand: a['expand'] },
		}),
	),
	'payments.list': operation(
		'List /payments',
		'read',
		z.strictObject({
			expand: z.array(z.string()).optional(),
			sort: z.array(z.string()).optional(),
			limit: z.number().optional(),
			offset: z.number().optional(),
			withTotal: z.boolean().optional(),
			where: z.array(z.string()).optional(),
			variables: z
				.record(
					z.string().regex(/^[a-zA-Z0-9]+$/),
					z.union([z.string(), z.array(z.string())]),
				)
				.optional(),
		}),
		z.looseObject({
			results: z.array(z.record(z.string(), z.json())),
			count: z.int().nullish(),
			limit: z.int().nullish(),
			offset: z.int().nullish(),
			total: z.int().nullish(),
		}),
		(a) => ({
			path: `/payments`,
			query: {
				expand: a['expand'],
				sort: a['sort'],
				limit: a['limit'],
				offset: a['offset'],
				withTotal: a['withTotal'],
				where: a['where'],
				...queryFields('var', a.variables),
			},
		}),
	),
	'productDiscounts.getById': operation(
		'Get /product-discounts/{ID}',
		'read',
		z.strictObject({ ID: segment, expand: z.array(z.string()).optional() }),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			name: z.record(z.string(), z.json()).nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
			isActive: z.boolean().nullish(),
		}),
		(a) => ({
			path: `/product-discounts/${encodeURIComponent(a['ID'])}`,
			query: { expand: a['expand'] },
		}),
	),
	'productDiscounts.getKeyByKey': operation(
		'Get /product-discounts/key={key}',
		'read',
		z.strictObject({ key: segment, expand: z.array(z.string()).optional() }),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			name: z.record(z.string(), z.json()).nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
			isActive: z.boolean().nullish(),
		}),
		(a) => ({
			path: `/product-discounts/key=${encodeURIComponent(a['key'])}`,
			query: { expand: a['expand'] },
		}),
	),
	'productDiscounts.list': operation(
		'List /product-discounts',
		'read',
		z.strictObject({
			expand: z.array(z.string()).optional(),
			sort: z.array(z.string()).optional(),
			limit: z.number().optional(),
			offset: z.number().optional(),
			withTotal: z.boolean().optional(),
			where: z.array(z.string()).optional(),
			variables: z
				.record(
					z.string().regex(/^[a-zA-Z0-9]+$/),
					z.union([z.string(), z.array(z.string())]),
				)
				.optional(),
		}),
		z.looseObject({
			results: z.array(z.record(z.string(), z.json())),
			count: z.int().nullish(),
			limit: z.int().nullish(),
			offset: z.int().nullish(),
			total: z.int().nullish(),
		}),
		(a) => ({
			path: `/product-discounts`,
			query: {
				expand: a['expand'],
				sort: a['sort'],
				limit: a['limit'],
				offset: a['offset'],
				withTotal: a['withTotal'],
				where: a['where'],
				...queryFields('var', a.variables),
			},
		}),
	),
	'productProjections.getById': operation(
		'Get /product-projections/{ID}',
		'read',
		z.strictObject({
			ID: segment,
			staged: z.boolean().optional(),
			priceCurrency: z.string().optional(),
			priceCountry: z.string().optional(),
			priceCustomerGroup: z.string().optional(),
			priceCustomerGroupAssignments: z.array(z.string()).optional(),
			priceChannel: z.string().optional(),
			priceRecurrencePolicy: z.string().optional(),
			localeProjection: z.array(z.string()).optional(),
			storeProjection: z.string().optional(),
			'filter[attributes]': z.array(z.string()).optional(),
			expand: z.array(z.string()).optional(),
		}),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			name: z.record(z.string(), z.json()).nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
			published: z.boolean().nullish(),
		}),
		(a) => ({
			path: `/product-projections/${encodeURIComponent(a['ID'])}`,
			query: {
				staged: a['staged'],
				priceCurrency: a['priceCurrency'],
				priceCountry: a['priceCountry'],
				priceCustomerGroup: a['priceCustomerGroup'],
				priceCustomerGroupAssignments: a['priceCustomerGroupAssignments'],
				priceChannel: a['priceChannel'],
				priceRecurrencePolicy: a['priceRecurrencePolicy'],
				localeProjection: a['localeProjection'],
				storeProjection: a['storeProjection'],
				'filter[attributes]': a['filter[attributes]'],
				expand: a['expand'],
			},
		}),
	),
	'productProjections.getByIdVariantAttributes': operation(
		'Get /product-projections/{ID}/variant-attributes',
		'read',
		z.strictObject({
			ID: segment,
			staged: z.boolean().optional(),
			localeProjection: z.array(z.string()).optional(),
			'filter[attributes]': z.array(z.string()),
			'filter[supplyChannels]': z.array(z.string()).optional(),
		}),
		z.looseObject({ attributes: z.array(z.record(z.string(), z.json())) }),
		(a) => ({
			path: `/product-projections/${encodeURIComponent(a['ID'])}/variant-attributes`,
			query: {
				staged: a['staged'],
				localeProjection: a['localeProjection'],
				'filter[attributes]': a['filter[attributes]'],
				'filter[supplyChannels]': a['filter[supplyChannels]'],
			},
		}),
	),
	'productProjections.getKeyByKey': operation(
		'Get /product-projections/key={key}',
		'read',
		z.strictObject({
			key: segment,
			staged: z.boolean().optional(),
			priceCurrency: z.string().optional(),
			priceCountry: z.string().optional(),
			priceCustomerGroup: z.string().optional(),
			priceCustomerGroupAssignments: z.array(z.string()).optional(),
			priceChannel: z.string().optional(),
			priceRecurrencePolicy: z.string().optional(),
			localeProjection: z.array(z.string()).optional(),
			storeProjection: z.string().optional(),
			'filter[attributes]': z.array(z.string()).optional(),
			expand: z.array(z.string()).optional(),
		}),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			name: z.record(z.string(), z.json()).nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
			published: z.boolean().nullish(),
		}),
		(a) => ({
			path: `/product-projections/key=${encodeURIComponent(a['key'])}`,
			query: {
				staged: a['staged'],
				priceCurrency: a['priceCurrency'],
				priceCountry: a['priceCountry'],
				priceCustomerGroup: a['priceCustomerGroup'],
				priceCustomerGroupAssignments: a['priceCustomerGroupAssignments'],
				priceChannel: a['priceChannel'],
				priceRecurrencePolicy: a['priceRecurrencePolicy'],
				localeProjection: a['localeProjection'],
				storeProjection: a['storeProjection'],
				'filter[attributes]': a['filter[attributes]'],
				expand: a['expand'],
			},
		}),
	),
	'productProjections.getKeyByKeyVariantAttributes': operation(
		'Get /product-projections/key={key}/variant-attributes',
		'read',
		z.strictObject({
			key: segment,
			staged: z.boolean().optional(),
			localeProjection: z.array(z.string()).optional(),
			'filter[attributes]': z.array(z.string()),
			'filter[supplyChannels]': z.array(z.string()).optional(),
		}),
		z.looseObject({ attributes: z.array(z.record(z.string(), z.json())) }),
		(a) => ({
			path: `/product-projections/key=${encodeURIComponent(a['key'])}/variant-attributes`,
			query: {
				staged: a['staged'],
				localeProjection: a['localeProjection'],
				'filter[attributes]': a['filter[attributes]'],
				'filter[supplyChannels]': a['filter[supplyChannels]'],
			},
		}),
	),
	'productProjections.list': operation(
		'List /product-projections',
		'read',
		z.strictObject({
			staged: z.boolean().optional(),
			priceCurrency: z.string().optional(),
			priceCountry: z.string().optional(),
			priceCustomerGroup: z.string().optional(),
			priceCustomerGroupAssignments: z.array(z.string()).optional(),
			priceChannel: z.string().optional(),
			priceRecurrencePolicy: z.string().optional(),
			localeProjection: z.array(z.string()).optional(),
			storeProjection: z.string().optional(),
			'filter[attributes]': z.array(z.string()).optional(),
			expand: z.array(z.string()).optional(),
			sort: z.array(z.string()).optional(),
			limit: z.number().optional(),
			offset: z.number().optional(),
			withTotal: z.boolean().optional(),
			where: z.array(z.string()).optional(),
			variables: z
				.record(
					z.string().regex(/^[a-zA-Z0-9]+$/),
					z.union([z.string(), z.array(z.string())]),
				)
				.optional(),
		}),
		z.looseObject({
			results: z.array(z.record(z.string(), z.json())),
			count: z.int().nullish(),
			limit: z.int().nullish(),
			offset: z.int().nullish(),
			total: z.int().nullish(),
		}),
		(a) => ({
			path: `/product-projections`,
			query: {
				staged: a['staged'],
				priceCurrency: a['priceCurrency'],
				priceCountry: a['priceCountry'],
				priceCustomerGroup: a['priceCustomerGroup'],
				priceCustomerGroupAssignments: a['priceCustomerGroupAssignments'],
				priceChannel: a['priceChannel'],
				priceRecurrencePolicy: a['priceRecurrencePolicy'],
				localeProjection: a['localeProjection'],
				storeProjection: a['storeProjection'],
				'filter[attributes]': a['filter[attributes]'],
				expand: a['expand'],
				sort: a['sort'],
				limit: a['limit'],
				offset: a['offset'],
				withTotal: a['withTotal'],
				where: a['where'],
				...queryFields('var', a.variables),
			},
		}),
	),
	'productProjections.listSearch': operation(
		'List /product-projections/search',
		'read',
		z.strictObject({
			markMatchingVariants: z.boolean().optional(),
			text: z
				.record(
					z.string().regex(/^[a-z]{2}(-[A-Z]{2})?$/),
					z.union([z.string(), z.array(z.string())]),
				)
				.optional(),
			fuzzy: z.boolean().optional(),
			fuzzyLevel: z.number().optional(),
			'filter.query': z.array(z.string()).optional(),
			filter: z.array(z.string()).optional(),
			facet: z.array(z.string()).optional(),
			'filter.facets': z.array(z.string()).optional(),
			expand: z.array(z.string()).optional(),
			sort: z.array(z.string()).optional(),
			limit: z.number().optional(),
			offset: z.number().optional(),
			staged: z.boolean().optional(),
			priceCurrency: z.string().optional(),
			priceCountry: z.string().optional(),
			priceCustomerGroup: z.string().optional(),
			priceCustomerGroupAssignments: z.array(z.string()).optional(),
			priceChannel: z.string().optional(),
			priceRecurrencePolicy: z.string().optional(),
			localeProjection: z.array(z.string()).optional(),
			storeProjection: z.string().optional(),
		}),
		z.looseObject({
			results: z.array(z.record(z.string(), z.json())),
			count: z.int().nullish(),
			limit: z.int().nullish(),
			offset: z.int().nullish(),
			total: z.int().nullish(),
		}),
		(a) => ({
			path: `/product-projections/search`,
			query: {
				markMatchingVariants: a['markMatchingVariants'],
				...queryFields('text', a.text),
				fuzzy: a['fuzzy'],
				fuzzyLevel: a['fuzzyLevel'],
				'filter.query': a['filter.query'],
				filter: a['filter'],
				facet: a['facet'],
				'filter.facets': a['filter.facets'],
				expand: a['expand'],
				sort: a['sort'],
				limit: a['limit'],
				offset: a['offset'],
				staged: a['staged'],
				priceCurrency: a['priceCurrency'],
				priceCountry: a['priceCountry'],
				priceCustomerGroup: a['priceCustomerGroup'],
				priceCustomerGroupAssignments: a['priceCustomerGroupAssignments'],
				priceChannel: a['priceChannel'],
				priceRecurrencePolicy: a['priceRecurrencePolicy'],
				localeProjection: a['localeProjection'],
				storeProjection: a['storeProjection'],
			},
		}),
	),
	'productSelections.create': operation(
		'Create /product-selections',
		'write',
		z.strictObject({
			expand: z.array(z.string()).optional(),
			body: z.strictObject({
				key: z.string().optional(),
				name: z.record(z.string(), z.json()),
				custom: z.record(z.string(), z.json()).optional(),
				type: z.enum(['individual', 'individualExclusion']).optional(),
				mode: z.enum(['Individual', 'IndividualExclusion']).optional(),
			}),
		}),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			name: z.record(z.string(), z.json()).nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
		}),
		(a) => ({
			path: `/product-selections`,
			query: { expand: a['expand'] },
			method: 'POST',
			body: a.body,
		}),
	),
	'productSelections.getById': operation(
		'Get /product-selections/{ID}',
		'read',
		z.strictObject({ ID: segment, expand: z.array(z.string()).optional() }),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			name: z.record(z.string(), z.json()).nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
		}),
		(a) => ({
			path: `/product-selections/${encodeURIComponent(a['ID'])}`,
			query: { expand: a['expand'] },
		}),
	),
	'productSelections.getByIdProducts': operation(
		'Get /product-selections/{ID}/products',
		'read',
		z.strictObject({
			ID: segment,
			where: z.array(z.string()).optional(),
			withTotal: z.boolean().optional(),
			expand: z.array(z.string()).optional(),
			limit: z.number().optional(),
			offset: z.number().optional(),
			sort: z.array(z.string()).optional(),
		}),
		z.looseObject({
			results: z.array(z.record(z.string(), z.json())),
			count: z.int().nullish(),
			limit: z.int().nullish(),
			offset: z.int().nullish(),
			total: z.int().nullish(),
		}),
		(a) => ({
			path: `/product-selections/${encodeURIComponent(a['ID'])}/products`,
			query: {
				where: a['where'],
				withTotal: a['withTotal'],
				expand: a['expand'],
				limit: a['limit'],
				offset: a['offset'],
				sort: a['sort'],
			},
		}),
	),
	'productSelections.getKeyByKey': operation(
		'Get /product-selections/key={key}',
		'read',
		z.strictObject({ key: segment, expand: z.array(z.string()).optional() }),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			name: z.record(z.string(), z.json()).nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
		}),
		(a) => ({
			path: `/product-selections/key=${encodeURIComponent(a['key'])}`,
			query: { expand: a['expand'] },
		}),
	),
	'productSelections.getKeyByKeyProducts': operation(
		'Get /product-selections/key={key}/products',
		'read',
		z.strictObject({
			key: segment,
			where: z.array(z.string()).optional(),
			withTotal: z.boolean().optional(),
			expand: z.array(z.string()).optional(),
			limit: z.number().optional(),
			offset: z.number().optional(),
			sort: z.array(z.string()).optional(),
		}),
		z.looseObject({
			results: z.array(z.record(z.string(), z.json())),
			count: z.int().nullish(),
			limit: z.int().nullish(),
			offset: z.int().nullish(),
			total: z.int().nullish(),
		}),
		(a) => ({
			path: `/product-selections/key=${encodeURIComponent(a['key'])}/products`,
			query: {
				where: a['where'],
				withTotal: a['withTotal'],
				expand: a['expand'],
				limit: a['limit'],
				offset: a['offset'],
				sort: a['sort'],
			},
		}),
	),
	'productSelections.list': operation(
		'List /product-selections',
		'read',
		z.strictObject({
			expand: z.array(z.string()).optional(),
			sort: z.array(z.string()).optional(),
			limit: z.number().optional(),
			offset: z.number().optional(),
			withTotal: z.boolean().optional(),
			where: z.array(z.string()).optional(),
			variables: z
				.record(
					z.string().regex(/^[a-zA-Z0-9]+$/),
					z.union([z.string(), z.array(z.string())]),
				)
				.optional(),
		}),
		z.looseObject({
			results: z.array(z.record(z.string(), z.json())),
			count: z.int().nullish(),
			limit: z.int().nullish(),
			offset: z.int().nullish(),
			total: z.int().nullish(),
		}),
		(a) => ({
			path: `/product-selections`,
			query: {
				expand: a['expand'],
				sort: a['sort'],
				limit: a['limit'],
				offset: a['offset'],
				withTotal: a['withTotal'],
				where: a['where'],
				...queryFields('var', a.variables),
			},
		}),
	),
	'productTailoring.create': operation(
		'Create /product-tailoring',
		'write',
		z.strictObject({
			expand: z.array(z.string()).optional(),
			body: z.strictObject({
				key: z.string().optional(),
				store: z.record(z.string(), z.json()),
				product: z.record(z.string(), z.json()),
				name: z.record(z.string(), z.json()).optional(),
				description: z.record(z.string(), z.json()).optional(),
				metaTitle: z.record(z.string(), z.json()).optional(),
				metaDescription: z.record(z.string(), z.json()).optional(),
				metaKeywords: z.record(z.string(), z.json()).optional(),
				slug: z.record(z.string(), z.json()).optional(),
				publish: z.boolean().optional(),
				variants: z.array(z.record(z.string(), z.json())).optional(),
				attributes: z.array(z.record(z.string(), z.json())).optional(),
			}),
		}),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
			published: z.boolean().nullish(),
		}),
		(a) => ({
			path: `/product-tailoring`,
			query: { expand: a['expand'] },
			method: 'POST',
			body: a.body,
		}),
	),
	'productTailoring.getById': operation(
		'Get /product-tailoring/{ID}',
		'read',
		z.strictObject({ ID: segment, expand: z.array(z.string()).optional() }),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
			published: z.boolean().nullish(),
		}),
		(a) => ({
			path: `/product-tailoring/${encodeURIComponent(a['ID'])}`,
			query: { expand: a['expand'] },
		}),
	),
	'productTailoring.getKeyByKey': operation(
		'Get /product-tailoring/key={key}',
		'read',
		z.strictObject({ key: segment, expand: z.array(z.string()).optional() }),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
			published: z.boolean().nullish(),
		}),
		(a) => ({
			path: `/product-tailoring/key=${encodeURIComponent(a['key'])}`,
			query: { expand: a['expand'] },
		}),
	),
	'productTailoring.list': operation(
		'List /product-tailoring',
		'read',
		z.strictObject({
			withTotal: z.boolean().optional(),
			expand: z.array(z.string()).optional(),
			sort: z.array(z.string()).optional(),
			limit: z.number().optional(),
			offset: z.number().optional(),
			where: z.array(z.string()).optional(),
			variables: z
				.record(
					z.string().regex(/^[a-zA-Z0-9]+$/),
					z.union([z.string(), z.array(z.string())]),
				)
				.optional(),
		}),
		z.looseObject({
			results: z.array(z.record(z.string(), z.json())),
			count: z.int().nullish(),
			limit: z.int().nullish(),
			offset: z.int().nullish(),
			total: z.int().nullish(),
		}),
		(a) => ({
			path: `/product-tailoring`,
			query: {
				withTotal: a['withTotal'],
				expand: a['expand'],
				sort: a['sort'],
				limit: a['limit'],
				offset: a['offset'],
				where: a['where'],
				...queryFields('var', a.variables),
			},
		}),
	),
	'productTypes.create': operation(
		'Create /product-types',
		'write',
		z.strictObject({
			expand: z.array(z.string()).optional(),
			body: z.strictObject({
				key: z.string().optional(),
				name: z.string(),
				description: z.string(),
				attributes: z.array(z.record(z.string(), z.json())).optional(),
			}),
		}),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			name: z.string().nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
		}),
		(a) => ({
			path: `/product-types`,
			query: { expand: a['expand'] },
			method: 'POST',
			body: a.body,
		}),
	),
	'productTypes.getById': operation(
		'Get /product-types/{ID}',
		'read',
		z.strictObject({ ID: segment, expand: z.array(z.string()).optional() }),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			name: z.string().nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
		}),
		(a) => ({
			path: `/product-types/${encodeURIComponent(a['ID'])}`,
			query: { expand: a['expand'] },
		}),
	),
	'productTypes.getKeyByKey': operation(
		'Get /product-types/key={key}',
		'read',
		z.strictObject({ key: segment, expand: z.array(z.string()).optional() }),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			name: z.string().nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
		}),
		(a) => ({
			path: `/product-types/key=${encodeURIComponent(a['key'])}`,
			query: { expand: a['expand'] },
		}),
	),
	'productTypes.list': operation(
		'List /product-types',
		'read',
		z.strictObject({
			expand: z.array(z.string()).optional(),
			sort: z.array(z.string()).optional(),
			limit: z.number().optional(),
			offset: z.number().optional(),
			withTotal: z.boolean().optional(),
			where: z.array(z.string()).optional(),
			variables: z
				.record(
					z.string().regex(/^[a-zA-Z0-9]+$/),
					z.union([z.string(), z.array(z.string())]),
				)
				.optional(),
		}),
		z.looseObject({
			results: z.array(z.record(z.string(), z.json())),
			count: z.int().nullish(),
			limit: z.int().nullish(),
			offset: z.int().nullish(),
			total: z.int().nullish(),
		}),
		(a) => ({
			path: `/product-types`,
			query: {
				expand: a['expand'],
				sort: a['sort'],
				limit: a['limit'],
				offset: a['offset'],
				withTotal: a['withTotal'],
				where: a['where'],
				...queryFields('var', a.variables),
			},
		}),
	),
	'products.create': operation(
		'Create /products',
		'write',
		z.strictObject({
			priceCurrency: z.string().optional(),
			priceCountry: z.string().optional(),
			priceCustomerGroup: z.string().optional(),
			priceCustomerGroupAssignments: z.array(z.string()).optional(),
			priceChannel: z.string().optional(),
			priceRecurrencePolicy: z.string().optional(),
			expand: z.array(z.string()).optional(),
			body: z.strictObject({
				productType: z.record(z.string(), z.json()),
				name: z.record(z.string(), z.json()),
				slug: z.record(z.string(), z.json()),
				key: z.string().optional(),
				description: z.record(z.string(), z.json()).optional(),
				categories: z.array(z.record(z.string(), z.json())).optional(),
				categoryOrderHints: z.record(z.string(), z.json()).optional(),
				metaTitle: z.record(z.string(), z.json()).optional(),
				metaDescription: z.record(z.string(), z.json()).optional(),
				metaKeywords: z.record(z.string(), z.json()).optional(),
				masterVariant: z.record(z.string(), z.json()).optional(),
				variants: z.array(z.record(z.string(), z.json())).optional(),
				taxCategory: z.record(z.string(), z.json()).optional(),
				taxClass: z.string().optional(),
				searchKeywords: z.record(z.string(), z.json()).optional(),
				state: z.record(z.string(), z.json()).optional(),
				publish: z.boolean().optional(),
				priceMode: z.enum(['Embedded', 'Standalone']).optional(),
				attributes: z.array(z.record(z.string(), z.json())).optional(),
			}),
		}),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
		}),
		(a) => ({
			path: `/products`,
			query: {
				priceCurrency: a['priceCurrency'],
				priceCountry: a['priceCountry'],
				priceCustomerGroup: a['priceCustomerGroup'],
				priceCustomerGroupAssignments: a['priceCustomerGroupAssignments'],
				priceChannel: a['priceChannel'],
				priceRecurrencePolicy: a['priceRecurrencePolicy'],
				expand: a['expand'],
			},
			method: 'POST',
			body: a.body,
		}),
	),
	'products.getById': operation(
		'Get /products/{ID}',
		'read',
		z.strictObject({
			ID: segment,
			priceCurrency: z.string().optional(),
			priceCountry: z.string().optional(),
			priceCustomerGroup: z.string().optional(),
			priceCustomerGroupAssignments: z.array(z.string()).optional(),
			priceChannel: z.string().optional(),
			priceRecurrencePolicy: z.string().optional(),
			expand: z.array(z.string()).optional(),
		}),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
		}),
		(a) => ({
			path: `/products/${encodeURIComponent(a['ID'])}`,
			query: {
				priceCurrency: a['priceCurrency'],
				priceCountry: a['priceCountry'],
				priceCustomerGroup: a['priceCustomerGroup'],
				priceCustomerGroupAssignments: a['priceCustomerGroupAssignments'],
				priceChannel: a['priceChannel'],
				priceRecurrencePolicy: a['priceRecurrencePolicy'],
				expand: a['expand'],
			},
		}),
	),
	'products.getByIdProductSelections': operation(
		'Get /products/{ID}/product-selections',
		'read',
		z.strictObject({
			ID: segment,
			withTotal: z.boolean().optional(),
			expand: z.array(z.string()).optional(),
			sort: z.array(z.string()).optional(),
			limit: z.number().optional(),
			offset: z.number().optional(),
			where: z.array(z.string()).optional(),
			variables: z
				.record(
					z.string().regex(/^[a-zA-Z0-9]+$/),
					z.union([z.string(), z.array(z.string())]),
				)
				.optional(),
		}),
		z.looseObject({
			results: z.array(z.record(z.string(), z.json())),
			count: z.int().nullish(),
			limit: z.int().nullish(),
			offset: z.int().nullish(),
			total: z.int().nullish(),
		}),
		(a) => ({
			path: `/products/${encodeURIComponent(a['ID'])}/product-selections`,
			query: {
				withTotal: a['withTotal'],
				expand: a['expand'],
				sort: a['sort'],
				limit: a['limit'],
				offset: a['offset'],
				where: a['where'],
				...queryFields('var', a.variables),
			},
		}),
	),
	'products.getKeyByKey': operation(
		'Get /products/key={key}',
		'read',
		z.strictObject({
			key: segment,
			priceCurrency: z.string().optional(),
			priceCountry: z.string().optional(),
			priceCustomerGroup: z.string().optional(),
			priceCustomerGroupAssignments: z.array(z.string()).optional(),
			priceChannel: z.string().optional(),
			priceRecurrencePolicy: z.string().optional(),
			expand: z.array(z.string()).optional(),
		}),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
		}),
		(a) => ({
			path: `/products/key=${encodeURIComponent(a['key'])}`,
			query: {
				priceCurrency: a['priceCurrency'],
				priceCountry: a['priceCountry'],
				priceCustomerGroup: a['priceCustomerGroup'],
				priceCustomerGroupAssignments: a['priceCustomerGroupAssignments'],
				priceChannel: a['priceChannel'],
				priceRecurrencePolicy: a['priceRecurrencePolicy'],
				expand: a['expand'],
			},
		}),
	),
	'products.getKeyByKeyProductSelections': operation(
		'Get /products/key={key}/product-selections',
		'read',
		z.strictObject({
			key: segment,
			withTotal: z.boolean().optional(),
			expand: z.array(z.string()).optional(),
			sort: z.array(z.string()).optional(),
			limit: z.number().optional(),
			offset: z.number().optional(),
			where: z.array(z.string()).optional(),
			variables: z
				.record(
					z.string().regex(/^[a-zA-Z0-9]+$/),
					z.union([z.string(), z.array(z.string())]),
				)
				.optional(),
		}),
		z.looseObject({
			results: z.array(z.record(z.string(), z.json())),
			count: z.int().nullish(),
			limit: z.int().nullish(),
			offset: z.int().nullish(),
			total: z.int().nullish(),
		}),
		(a) => ({
			path: `/products/key=${encodeURIComponent(a['key'])}/product-selections`,
			query: {
				withTotal: a['withTotal'],
				expand: a['expand'],
				sort: a['sort'],
				limit: a['limit'],
				offset: a['offset'],
				where: a['where'],
				...queryFields('var', a.variables),
			},
		}),
	),
	'products.list': operation(
		'List /products',
		'read',
		z.strictObject({
			where: z.array(z.string()).optional(),
			priceCurrency: z.string().optional(),
			priceCountry: z.string().optional(),
			priceCustomerGroup: z.string().optional(),
			priceCustomerGroupAssignments: z.array(z.string()).optional(),
			priceChannel: z.string().optional(),
			priceRecurrencePolicy: z.string().optional(),
			expand: z.array(z.string()).optional(),
			sort: z.array(z.string()).optional(),
			limit: z.number().optional(),
			offset: z.number().optional(),
			withTotal: z.boolean().optional(),
			variables: z
				.record(
					z.string().regex(/^[a-zA-Z0-9]+$/),
					z.union([z.string(), z.array(z.string())]),
				)
				.optional(),
		}),
		z.looseObject({
			results: z.array(z.record(z.string(), z.json())),
			count: z.int().nullish(),
			limit: z.int().nullish(),
			offset: z.int().nullish(),
			total: z.int().nullish(),
		}),
		(a) => ({
			path: `/products`,
			query: {
				where: a['where'],
				priceCurrency: a['priceCurrency'],
				priceCountry: a['priceCountry'],
				priceCustomerGroup: a['priceCustomerGroup'],
				priceCustomerGroupAssignments: a['priceCustomerGroupAssignments'],
				priceChannel: a['priceChannel'],
				priceRecurrencePolicy: a['priceRecurrencePolicy'],
				expand: a['expand'],
				sort: a['sort'],
				limit: a['limit'],
				offset: a['offset'],
				withTotal: a['withTotal'],
				...queryFields('var', a.variables),
			},
		}),
	),
	'products.search': operation(
		'Search /products/search',
		'read',
		z.strictObject({
			body: z.strictObject({
				query: z.record(z.string(), z.json()).optional(),
				userQuery: z.record(z.string(), z.json()).optional(),
				sort: z.array(z.record(z.string(), z.json())).optional(),
				limit: z.int().optional(),
				offset: z.int().optional(),
				markMatchingVariants: z.boolean().optional(),
				productProjectionParameters: z.record(z.string(), z.json()).optional(),
				facets: z.array(z.record(z.string(), z.json())).optional(),
				postFilter: z.record(z.string(), z.json()).optional(),
			}),
		}),
		z.looseObject({
			results: z.array(z.record(z.string(), z.json())),
			limit: z.int().nullish(),
			offset: z.int().nullish(),
			total: z.int().nullish(),
		}),
		(a) => ({ path: `/products/search`, method: 'POST', body: a.body }),
	),
	'quoteRequests.create': operation(
		'Create /quote-requests',
		'write',
		z.strictObject({
			expand: z.array(z.string()).optional(),
			body: z.strictObject({
				cart: z.record(z.string(), z.json()),
				cartVersion: z.int(),
				key: z.string().optional(),
				comment: z.string().optional(),
				custom: z.record(z.string(), z.json()).optional(),
				state: z.record(z.string(), z.json()).optional(),
				purchaseOrderNumber: z.string().optional(),
			}),
		}),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
			totalPrice: z.record(z.string(), z.json()).nullish(),
		}),
		(a) => ({
			path: `/quote-requests`,
			query: { expand: a['expand'] },
			method: 'POST',
			body: a.body,
		}),
	),
	'quoteRequests.getById': operation(
		'Get /quote-requests/{ID}',
		'read',
		z.strictObject({ ID: segment, expand: z.array(z.string()).optional() }),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
			totalPrice: z.record(z.string(), z.json()).nullish(),
		}),
		(a) => ({
			path: `/quote-requests/${encodeURIComponent(a['ID'])}`,
			query: { expand: a['expand'] },
		}),
	),
	'quoteRequests.getKeyByKey': operation(
		'Get /quote-requests/key={key}',
		'read',
		z.strictObject({ key: segment, expand: z.array(z.string()).optional() }),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
			totalPrice: z.record(z.string(), z.json()).nullish(),
		}),
		(a) => ({
			path: `/quote-requests/key=${encodeURIComponent(a['key'])}`,
			query: { expand: a['expand'] },
		}),
	),
	'quoteRequests.list': operation(
		'List /quote-requests',
		'read',
		z.strictObject({
			expand: z.array(z.string()).optional(),
			sort: z.array(z.string()).optional(),
			limit: z.number().optional(),
			offset: z.number().optional(),
			withTotal: z.boolean().optional(),
			where: z.array(z.string()).optional(),
			variables: z
				.record(
					z.string().regex(/^[a-zA-Z0-9]+$/),
					z.union([z.string(), z.array(z.string())]),
				)
				.optional(),
		}),
		z.looseObject({
			results: z.array(z.record(z.string(), z.json())),
			count: z.int().nullish(),
			limit: z.int().nullish(),
			offset: z.int().nullish(),
			total: z.int().nullish(),
		}),
		(a) => ({
			path: `/quote-requests`,
			query: {
				expand: a['expand'],
				sort: a['sort'],
				limit: a['limit'],
				offset: a['offset'],
				withTotal: a['withTotal'],
				where: a['where'],
				...queryFields('var', a.variables),
			},
		}),
	),
	'quotes.getById': operation(
		'Get /quotes/{ID}',
		'read',
		z.strictObject({ ID: segment, expand: z.array(z.string()).optional() }),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
			totalPrice: z.record(z.string(), z.json()).nullish(),
		}),
		(a) => ({
			path: `/quotes/${encodeURIComponent(a['ID'])}`,
			query: { expand: a['expand'] },
		}),
	),
	'quotes.getKeyByKey': operation(
		'Get /quotes/key={key}',
		'read',
		z.strictObject({ key: segment, expand: z.array(z.string()).optional() }),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
			totalPrice: z.record(z.string(), z.json()).nullish(),
		}),
		(a) => ({
			path: `/quotes/key=${encodeURIComponent(a['key'])}`,
			query: { expand: a['expand'] },
		}),
	),
	'quotes.list': operation(
		'List /quotes',
		'read',
		z.strictObject({
			expand: z.array(z.string()).optional(),
			sort: z.array(z.string()).optional(),
			limit: z.number().optional(),
			offset: z.number().optional(),
			withTotal: z.boolean().optional(),
			where: z.array(z.string()).optional(),
			variables: z
				.record(
					z.string().regex(/^[a-zA-Z0-9]+$/),
					z.union([z.string(), z.array(z.string())]),
				)
				.optional(),
		}),
		z.looseObject({
			results: z.array(z.record(z.string(), z.json())),
			count: z.int().nullish(),
			limit: z.int().nullish(),
			offset: z.int().nullish(),
			total: z.int().nullish(),
		}),
		(a) => ({
			path: `/quotes`,
			query: {
				expand: a['expand'],
				sort: a['sort'],
				limit: a['limit'],
				offset: a['offset'],
				withTotal: a['withTotal'],
				where: a['where'],
				...queryFields('var', a.variables),
			},
		}),
	),
	'recurrencePolicies.getById': operation(
		'Get /recurrence-policies/{ID}',
		'read',
		z.strictObject({ ID: segment, expand: z.array(z.string()).optional() }),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			name: z.record(z.string(), z.json()).nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
		}),
		(a) => ({
			path: `/recurrence-policies/${encodeURIComponent(a['ID'])}`,
			query: { expand: a['expand'] },
		}),
	),
	'recurrencePolicies.getKeyByKey': operation(
		'Get /recurrence-policies/key={key}',
		'read',
		z.strictObject({ key: segment, expand: z.array(z.string()).optional() }),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			name: z.record(z.string(), z.json()).nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
		}),
		(a) => ({
			path: `/recurrence-policies/key=${encodeURIComponent(a['key'])}`,
			query: { expand: a['expand'] },
		}),
	),
	'recurrencePolicies.list': operation(
		'List /recurrence-policies',
		'read',
		z.strictObject({
			expand: z.array(z.string()).optional(),
			sort: z.array(z.string()).optional(),
			limit: z.number().optional(),
			offset: z.number().optional(),
			withTotal: z.boolean().optional(),
			where: z.array(z.string()).optional(),
			variables: z
				.record(
					z.string().regex(/^[a-zA-Z0-9]+$/),
					z.union([z.string(), z.array(z.string())]),
				)
				.optional(),
		}),
		z.looseObject({
			results: z.array(z.record(z.string(), z.json())),
			count: z.int().nullish(),
			limit: z.int().nullish(),
			offset: z.int().nullish(),
			total: z.int().nullish(),
		}),
		(a) => ({
			path: `/recurrence-policies`,
			query: {
				expand: a['expand'],
				sort: a['sort'],
				limit: a['limit'],
				offset: a['offset'],
				withTotal: a['withTotal'],
				where: a['where'],
				...queryFields('var', a.variables),
			},
		}),
	),
	'recurringOrders.getById': operation(
		'Get /recurring-orders/{ID}',
		'read',
		z.strictObject({ ID: segment, expand: z.array(z.string()).optional() }),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
		}),
		(a) => ({
			path: `/recurring-orders/${encodeURIComponent(a['ID'])}`,
			query: { expand: a['expand'] },
		}),
	),
	'recurringOrders.getKeyByKey': operation(
		'Get /recurring-orders/key={key}',
		'read',
		z.strictObject({ key: segment, expand: z.array(z.string()).optional() }),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
		}),
		(a) => ({
			path: `/recurring-orders/key=${encodeURIComponent(a['key'])}`,
			query: { expand: a['expand'] },
		}),
	),
	'recurringOrders.list': operation(
		'List /recurring-orders',
		'read',
		z.strictObject({
			expand: z.array(z.string()).optional(),
			sort: z.array(z.string()).optional(),
			limit: z.number().optional(),
			offset: z.number().optional(),
			withTotal: z.boolean().optional(),
			where: z.array(z.string()).optional(),
			variables: z
				.record(
					z.string().regex(/^[a-zA-Z0-9]+$/),
					z.union([z.string(), z.array(z.string())]),
				)
				.optional(),
		}),
		z.looseObject({
			results: z.array(z.record(z.string(), z.json())),
			count: z.int().nullish(),
			limit: z.int().nullish(),
			offset: z.int().nullish(),
			total: z.int().nullish(),
		}),
		(a) => ({
			path: `/recurring-orders`,
			query: {
				expand: a['expand'],
				sort: a['sort'],
				limit: a['limit'],
				offset: a['offset'],
				withTotal: a['withTotal'],
				where: a['where'],
				...queryFields('var', a.variables),
			},
		}),
	),
	'reviews.create': operation(
		'Create /reviews',
		'write',
		z.strictObject({
			expand: z.array(z.string()).optional(),
			body: z.strictObject({
				key: z.string().optional(),
				uniquenessValue: z.string().optional(),
				locale: z.string().optional(),
				authorName: z.string().optional(),
				title: z.string().optional(),
				text: z.string().optional(),
				target: z.record(z.string(), z.json()).optional(),
				state: z.record(z.string(), z.json()).optional(),
				rating: z.int().optional(),
				customer: z.record(z.string(), z.json()).optional(),
				custom: z.record(z.string(), z.json()).optional(),
			}),
		}),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
		}),
		(a) => ({
			path: `/reviews`,
			query: { expand: a['expand'] },
			method: 'POST',
			body: a.body,
		}),
	),
	'reviews.getById': operation(
		'Get /reviews/{ID}',
		'read',
		z.strictObject({ ID: segment, expand: z.array(z.string()).optional() }),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
		}),
		(a) => ({
			path: `/reviews/${encodeURIComponent(a['ID'])}`,
			query: { expand: a['expand'] },
		}),
	),
	'reviews.getKeyByKey': operation(
		'Get /reviews/key={key}',
		'read',
		z.strictObject({ key: segment, expand: z.array(z.string()).optional() }),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
		}),
		(a) => ({
			path: `/reviews/key=${encodeURIComponent(a['key'])}`,
			query: { expand: a['expand'] },
		}),
	),
	'reviews.list': operation(
		'List /reviews',
		'read',
		z.strictObject({
			expand: z.array(z.string()).optional(),
			sort: z.array(z.string()).optional(),
			limit: z.number().optional(),
			offset: z.number().optional(),
			withTotal: z.boolean().optional(),
			where: z.array(z.string()).optional(),
			variables: z
				.record(
					z.string().regex(/^[a-zA-Z0-9]+$/),
					z.union([z.string(), z.array(z.string())]),
				)
				.optional(),
		}),
		z.looseObject({
			results: z.array(z.record(z.string(), z.json())),
			count: z.int().nullish(),
			limit: z.int().nullish(),
			offset: z.int().nullish(),
			total: z.int().nullish(),
		}),
		(a) => ({
			path: `/reviews`,
			query: {
				expand: a['expand'],
				sort: a['sort'],
				limit: a['limit'],
				offset: a['offset'],
				withTotal: a['withTotal'],
				where: a['where'],
				...queryFields('var', a.variables),
			},
		}),
	),
	'shippingMethods.create': operation(
		'Create /shipping-methods',
		'write',
		z.strictObject({
			expand: z.array(z.string()).optional(),
			body: z.strictObject({
				key: z.string().optional(),
				name: z.string(),
				localizedName: z.record(z.string(), z.json()).optional(),
				description: z.string().optional(),
				localizedDescription: z.record(z.string(), z.json()).optional(),
				taxCategory: z.record(z.string(), z.json()),
				zoneRates: z.array(z.record(z.string(), z.json())),
				active: z.boolean().optional(),
				isDefault: z.boolean(),
				predicate: z.string().optional(),
				custom: z.record(z.string(), z.json()).optional(),
				stores: z.array(z.record(z.string(), z.json())).optional(),
				carrier: z.string().optional(),
			}),
		}),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			name: z.string().nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
		}),
		(a) => ({
			path: `/shipping-methods`,
			query: { expand: a['expand'] },
			method: 'POST',
			body: a.body,
		}),
	),
	'shippingMethods.getById': operation(
		'Get /shipping-methods/{ID}',
		'read',
		z.strictObject({ ID: segment, expand: z.array(z.string()).optional() }),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			name: z.string().nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
		}),
		(a) => ({
			path: `/shipping-methods/${encodeURIComponent(a['ID'])}`,
			query: { expand: a['expand'] },
		}),
	),
	'shippingMethods.getKeyByKey': operation(
		'Get /shipping-methods/key={key}',
		'read',
		z.strictObject({ key: segment, expand: z.array(z.string()).optional() }),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			name: z.string().nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
		}),
		(a) => ({
			path: `/shipping-methods/key=${encodeURIComponent(a['key'])}`,
			query: { expand: a['expand'] },
		}),
	),
	'shippingMethods.list': operation(
		'List /shipping-methods',
		'read',
		z.strictObject({
			expand: z.array(z.string()).optional(),
			sort: z.array(z.string()).optional(),
			limit: z.number().optional(),
			offset: z.number().optional(),
			withTotal: z.boolean().optional(),
			where: z.array(z.string()).optional(),
			variables: z
				.record(
					z.string().regex(/^[a-zA-Z0-9]+$/),
					z.union([z.string(), z.array(z.string())]),
				)
				.optional(),
		}),
		z.looseObject({
			results: z.array(z.record(z.string(), z.json())),
			count: z.int().nullish(),
			limit: z.int().nullish(),
			offset: z.int().nullish(),
			total: z.int().nullish(),
		}),
		(a) => ({
			path: `/shipping-methods`,
			query: {
				expand: a['expand'],
				sort: a['sort'],
				limit: a['limit'],
				offset: a['offset'],
				withTotal: a['withTotal'],
				where: a['where'],
				...queryFields('var', a.variables),
			},
		}),
	),
	'shippingMethods.listMatchingCart': operation(
		'List /shipping-methods/matching-cart',
		'read',
		z.strictObject({
			cartId: z.string(),
			expand: z.array(z.string()).optional(),
		}),
		z.looseObject({
			results: z.array(z.record(z.string(), z.json())),
			count: z.int().nullish(),
			limit: z.int().nullish(),
			offset: z.int().nullish(),
			total: z.int().nullish(),
		}),
		(a) => ({
			path: `/shipping-methods/matching-cart`,
			query: { cartId: a['cartId'], expand: a['expand'] },
		}),
	),
	'shippingMethods.listMatchingCartLocation': operation(
		'List /shipping-methods/matching-cart-location',
		'read',
		z.strictObject({
			country: z.string(),
			state: z.string().optional(),
			cartId: z.string(),
			expand: z.array(z.string()).optional(),
		}),
		z.looseObject({
			results: z.array(z.record(z.string(), z.json())),
			count: z.int().nullish(),
			limit: z.int().nullish(),
			offset: z.int().nullish(),
			total: z.int().nullish(),
		}),
		(a) => ({
			path: `/shipping-methods/matching-cart-location`,
			query: {
				country: a['country'],
				state: a['state'],
				cartId: a['cartId'],
				expand: a['expand'],
			},
		}),
	),
	'shippingMethods.listMatchingLocation': operation(
		'List /shipping-methods/matching-location',
		'read',
		z.strictObject({
			country: z.string(),
			state: z.string().optional(),
			currency: z.string().optional(),
			expand: z.array(z.string()).optional(),
			sort: z.array(z.string()).optional(),
		}),
		z.looseObject({
			results: z.array(z.record(z.string(), z.json())),
			count: z.int().nullish(),
			limit: z.int().nullish(),
			offset: z.int().nullish(),
			total: z.int().nullish(),
		}),
		(a) => ({
			path: `/shipping-methods/matching-location`,
			query: {
				country: a['country'],
				state: a['state'],
				currency: a['currency'],
				expand: a['expand'],
				sort: a['sort'],
			},
		}),
	),
	'shippingMethods.listMatchingOrderedit': operation(
		'List /shipping-methods/matching-orderedit',
		'read',
		z.strictObject({
			orderEditId: z.string(),
			country: z.string(),
			state: z.string().optional(),
		}),
		z.looseObject({
			results: z.array(z.record(z.string(), z.json())),
			count: z.int().nullish(),
			limit: z.int().nullish(),
			offset: z.int().nullish(),
			total: z.int().nullish(),
		}),
		(a) => ({
			path: `/shipping-methods/matching-orderedit`,
			query: {
				orderEditId: a['orderEditId'],
				country: a['country'],
				state: a['state'],
			},
		}),
	),
	'shoppingLists.create': operation(
		'Create /shopping-lists',
		'write',
		z.strictObject({
			expand: z.array(z.string()).optional(),
			body: z.strictObject({
				name: z.record(z.string(), z.json()),
				slug: z.record(z.string(), z.json()).optional(),
				customer: z.record(z.string(), z.json()).optional(),
				key: z.string().optional(),
				description: z.record(z.string(), z.json()).optional(),
				anonymousId: z.string().optional(),
				deleteDaysAfterLastModification: z.int().optional(),
				lineItems: z.array(z.record(z.string(), z.json())).optional(),
				textLineItems: z.array(z.record(z.string(), z.json())).optional(),
				store: z.record(z.string(), z.json()).optional(),
				businessUnit: z.record(z.string(), z.json()).optional(),
				custom: z.record(z.string(), z.json()).optional(),
			}),
		}),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			name: z.record(z.string(), z.json()).nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
		}),
		(a) => ({
			path: `/shopping-lists`,
			query: { expand: a['expand'] },
			method: 'POST',
			body: a.body,
		}),
	),
	'shoppingLists.getById': operation(
		'Get /shopping-lists/{ID}',
		'read',
		z.strictObject({ ID: segment, expand: z.array(z.string()).optional() }),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			name: z.record(z.string(), z.json()).nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
		}),
		(a) => ({
			path: `/shopping-lists/${encodeURIComponent(a['ID'])}`,
			query: { expand: a['expand'] },
		}),
	),
	'shoppingLists.getKeyByKey': operation(
		'Get /shopping-lists/key={key}',
		'read',
		z.strictObject({ key: segment, expand: z.array(z.string()).optional() }),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			name: z.record(z.string(), z.json()).nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
		}),
		(a) => ({
			path: `/shopping-lists/key=${encodeURIComponent(a['key'])}`,
			query: { expand: a['expand'] },
		}),
	),
	'shoppingLists.list': operation(
		'List /shopping-lists',
		'read',
		z.strictObject({
			expand: z.array(z.string()).optional(),
			sort: z.array(z.string()).optional(),
			limit: z.number().optional(),
			offset: z.number().optional(),
			withTotal: z.boolean().optional(),
			where: z.array(z.string()).optional(),
			variables: z
				.record(
					z.string().regex(/^[a-zA-Z0-9]+$/),
					z.union([z.string(), z.array(z.string())]),
				)
				.optional(),
		}),
		z.looseObject({
			results: z.array(z.record(z.string(), z.json())),
			count: z.int().nullish(),
			limit: z.int().nullish(),
			offset: z.int().nullish(),
			total: z.int().nullish(),
		}),
		(a) => ({
			path: `/shopping-lists`,
			query: {
				expand: a['expand'],
				sort: a['sort'],
				limit: a['limit'],
				offset: a['offset'],
				withTotal: a['withTotal'],
				where: a['where'],
				...queryFields('var', a.variables),
			},
		}),
	),
	'stagedQuotes.getById': operation(
		'Get /staged-quotes/{ID}',
		'read',
		z.strictObject({ ID: segment, expand: z.array(z.string()).optional() }),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
		}),
		(a) => ({
			path: `/staged-quotes/${encodeURIComponent(a['ID'])}`,
			query: { expand: a['expand'] },
		}),
	),
	'stagedQuotes.getKeyByKey': operation(
		'Get /staged-quotes/key={key}',
		'read',
		z.strictObject({ key: segment, expand: z.array(z.string()).optional() }),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
		}),
		(a) => ({
			path: `/staged-quotes/key=${encodeURIComponent(a['key'])}`,
			query: { expand: a['expand'] },
		}),
	),
	'stagedQuotes.list': operation(
		'List /staged-quotes',
		'read',
		z.strictObject({
			expand: z.array(z.string()).optional(),
			sort: z.array(z.string()).optional(),
			limit: z.number().optional(),
			offset: z.number().optional(),
			withTotal: z.boolean().optional(),
			where: z.array(z.string()).optional(),
			variables: z
				.record(
					z.string().regex(/^[a-zA-Z0-9]+$/),
					z.union([z.string(), z.array(z.string())]),
				)
				.optional(),
		}),
		z.looseObject({
			results: z.array(z.record(z.string(), z.json())),
			count: z.int().nullish(),
			limit: z.int().nullish(),
			offset: z.int().nullish(),
			total: z.int().nullish(),
		}),
		(a) => ({
			path: `/staged-quotes`,
			query: {
				expand: a['expand'],
				sort: a['sort'],
				limit: a['limit'],
				offset: a['offset'],
				withTotal: a['withTotal'],
				where: a['where'],
				...queryFields('var', a.variables),
			},
		}),
	),
	'standalonePrices.create': operation(
		'Create /standalone-prices',
		'destructive',
		z.strictObject({
			expand: z.array(z.string()).optional(),
			body: z.strictObject({
				key: z.string().optional(),
				sku: z.string(),
				value: z.record(z.string(), z.json()),
				country: z.string().optional(),
				customerGroup: z.record(z.string(), z.json()).optional(),
				channel: z.record(z.string(), z.json()).optional(),
				validFrom: z.string().optional(),
				validUntil: z.string().optional(),
				tiers: z.array(z.record(z.string(), z.json())).optional(),
				discounted: z.record(z.string(), z.json()).optional(),
				custom: z.record(z.string(), z.json()).optional(),
				recurrencePolicy: z.record(z.string(), z.json()).optional(),
				staged: z.record(z.string(), z.json()).optional(),
				active: z.boolean().optional(),
			}),
		}),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
		}),
		(a) => ({
			path: `/standalone-prices`,
			query: { expand: a['expand'] },
			method: 'POST',
			body: a.body,
		}),
	),
	'standalonePrices.getById': operation(
		'Get /standalone-prices/{ID}',
		'read',
		z.strictObject({ ID: segment, expand: z.array(z.string()).optional() }),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
		}),
		(a) => ({
			path: `/standalone-prices/${encodeURIComponent(a['ID'])}`,
			query: { expand: a['expand'] },
		}),
	),
	'standalonePrices.getKeyByKey': operation(
		'Get /standalone-prices/key={key}',
		'read',
		z.strictObject({ key: segment, expand: z.array(z.string()).optional() }),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
		}),
		(a) => ({
			path: `/standalone-prices/key=${encodeURIComponent(a['key'])}`,
			query: { expand: a['expand'] },
		}),
	),
	'standalonePrices.list': operation(
		'List /standalone-prices',
		'read',
		z.strictObject({
			expand: z.array(z.string()).optional(),
			sort: z.array(z.string()).optional(),
			limit: z.number().optional(),
			offset: z.number().optional(),
			withTotal: z.boolean().optional(),
			where: z.array(z.string()).optional(),
			variables: z
				.record(
					z.string().regex(/^[a-zA-Z0-9]+$/),
					z.union([z.string(), z.array(z.string())]),
				)
				.optional(),
		}),
		z.looseObject({
			results: z.array(z.record(z.string(), z.json())),
			count: z.int().nullish(),
			limit: z.int().nullish(),
			offset: z.int().nullish(),
			total: z.int().nullish(),
		}),
		(a) => ({
			path: `/standalone-prices`,
			query: {
				expand: a['expand'],
				sort: a['sort'],
				limit: a['limit'],
				offset: a['offset'],
				withTotal: a['withTotal'],
				where: a['where'],
				...queryFields('var', a.variables),
			},
		}),
	),
	'states.create': operation(
		'Create /states',
		'write',
		z.strictObject({
			expand: z.array(z.string()).optional(),
			body: z.strictObject({
				key: z.string(),
				type: z.enum([
					'OrderState',
					'RecurringOrderState',
					'LineItemState',
					'ProductState',
					'ReviewState',
					'PaymentState',
					'QuoteRequestState',
					'StagedQuoteState',
					'QuoteState',
				]),
				name: z.record(z.string(), z.json()).optional(),
				description: z.record(z.string(), z.json()).optional(),
				initial: z.boolean().optional(),
				roles: z
					.array(z.enum(['ReviewIncludedInStatistics', 'Return']))
					.optional(),
				transitions: z.array(z.record(z.string(), z.json())).optional(),
			}),
		}),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			name: z.record(z.string(), z.json()).nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
		}),
		(a) => ({
			path: `/states`,
			query: { expand: a['expand'] },
			method: 'POST',
			body: a.body,
		}),
	),
	'states.getById': operation(
		'Get /states/{ID}',
		'read',
		z.strictObject({ ID: segment, expand: z.array(z.string()).optional() }),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			name: z.record(z.string(), z.json()).nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
		}),
		(a) => ({
			path: `/states/${encodeURIComponent(a['ID'])}`,
			query: { expand: a['expand'] },
		}),
	),
	'states.getKeyByKey': operation(
		'Get /states/key={key}',
		'read',
		z.strictObject({ key: segment, expand: z.array(z.string()).optional() }),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			name: z.record(z.string(), z.json()).nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
		}),
		(a) => ({
			path: `/states/key=${encodeURIComponent(a['key'])}`,
			query: { expand: a['expand'] },
		}),
	),
	'states.list': operation(
		'List /states',
		'read',
		z.strictObject({
			expand: z.array(z.string()).optional(),
			sort: z.array(z.string()).optional(),
			limit: z.number().optional(),
			offset: z.number().optional(),
			withTotal: z.boolean().optional(),
			where: z.array(z.string()).optional(),
			variables: z
				.record(
					z.string().regex(/^[a-zA-Z0-9]+$/),
					z.union([z.string(), z.array(z.string())]),
				)
				.optional(),
		}),
		z.looseObject({
			results: z.array(z.record(z.string(), z.json())),
			count: z.int().nullish(),
			limit: z.int().nullish(),
			offset: z.int().nullish(),
			total: z.int().nullish(),
		}),
		(a) => ({
			path: `/states`,
			query: {
				expand: a['expand'],
				sort: a['sort'],
				limit: a['limit'],
				offset: a['offset'],
				withTotal: a['withTotal'],
				where: a['where'],
				...queryFields('var', a.variables),
			},
		}),
	),
	'stores.create': operation(
		'Create /stores',
		'write',
		z.strictObject({
			expand: z.array(z.string()).optional(),
			body: z.strictObject({
				key: z.string(),
				name: z.record(z.string(), z.json()).optional(),
				languages: z.array(z.string()).optional(),
				countries: z.array(z.record(z.string(), z.json())).optional(),
				distributionChannels: z
					.array(z.record(z.string(), z.json()))
					.optional(),
				supplyChannels: z.array(z.record(z.string(), z.json())).optional(),
				productSelections: z.array(z.record(z.string(), z.json())).optional(),
				custom: z.record(z.string(), z.json()).optional(),
				storefront: z.record(z.string(), z.json()).optional(),
			}),
		}),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			name: z.record(z.string(), z.json()).nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
		}),
		(a) => ({
			path: `/stores`,
			query: { expand: a['expand'] },
			method: 'POST',
			body: a.body,
		}),
	),
	'stores.getById': operation(
		'Get /stores/{ID}',
		'read',
		z.strictObject({ ID: segment, expand: z.array(z.string()).optional() }),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			name: z.record(z.string(), z.json()).nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
		}),
		(a) => ({
			path: `/stores/${encodeURIComponent(a['ID'])}`,
			query: { expand: a['expand'] },
		}),
	),
	'stores.getKeyByKey': operation(
		'Get /stores/key={key}',
		'read',
		z.strictObject({ key: segment, expand: z.array(z.string()).optional() }),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			name: z.record(z.string(), z.json()).nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
		}),
		(a) => ({
			path: `/stores/key=${encodeURIComponent(a['key'])}`,
			query: { expand: a['expand'] },
		}),
	),
	'stores.list': operation(
		'List /stores',
		'read',
		z.strictObject({
			expand: z.array(z.string()).optional(),
			sort: z.array(z.string()).optional(),
			limit: z.number().optional(),
			offset: z.number().optional(),
			withTotal: z.boolean().optional(),
			where: z.array(z.string()).optional(),
			variables: z
				.record(
					z.string().regex(/^[a-zA-Z0-9]+$/),
					z.union([z.string(), z.array(z.string())]),
				)
				.optional(),
		}),
		z.looseObject({
			results: z.array(z.record(z.string(), z.json())),
			count: z.int().nullish(),
			limit: z.int().nullish(),
			offset: z.int().nullish(),
			total: z.int().nullish(),
		}),
		(a) => ({
			path: `/stores`,
			query: {
				expand: a['expand'],
				sort: a['sort'],
				limit: a['limit'],
				offset: a['offset'],
				withTotal: a['withTotal'],
				where: a['where'],
				...queryFields('var', a.variables),
			},
		}),
	),
	'subscriptions.getById': operation(
		'Get /subscriptions/{ID}',
		'read',
		z.strictObject({ ID: segment }),
		webhookMetadata,
		(a) => ({ path: `/subscriptions/${encodeURIComponent(a['ID'])}` }),
	),
	'subscriptions.getKeyByKey': operation(
		'Get /subscriptions/key={key}',
		'read',
		z.strictObject({ key: segment }),
		webhookMetadata,
		(a) => ({ path: `/subscriptions/key=${encodeURIComponent(a['key'])}` }),
	),
	'subscriptions.list': operation(
		'List /subscriptions',
		'read',
		z.strictObject({
			sort: z.array(z.string()).optional(),
			limit: z.number().optional(),
			offset: z.number().optional(),
			withTotal: z.boolean().optional(),
			where: z.array(z.string()).optional(),
			variables: z
				.record(
					z.string().regex(/^[a-zA-Z0-9]+$/),
					z.union([z.string(), z.array(z.string())]),
				)
				.optional(),
		}),
		z.object({
			results: z.array(webhookMetadata),
			count: z.int().nullish(),
			limit: z.int().nullish(),
			offset: z.int().nullish(),
			total: z.int().nullish(),
		}),
		(a) => ({
			path: `/subscriptions`,
			query: {
				sort: a['sort'],
				limit: a['limit'],
				offset: a['offset'],
				withTotal: a['withTotal'],
				where: a['where'],
				...queryFields('var', a.variables),
			},
		}),
	),
	'taxCategories.create': operation(
		'Create /tax-categories',
		'write',
		z.strictObject({
			expand: z.array(z.string()).optional(),
			body: z.strictObject({
				name: z.string(),
				description: z.string().optional(),
				rates: z.array(z.record(z.string(), z.json())).optional(),
				managedRates: z.array(z.record(z.string(), z.json())).optional(),
				classRates: z.array(z.record(z.string(), z.json())).optional(),
				key: z.string().optional(),
			}),
		}),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			name: z.string().nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
		}),
		(a) => ({
			path: `/tax-categories`,
			query: { expand: a['expand'] },
			method: 'POST',
			body: a.body,
		}),
	),
	'taxCategories.getById': operation(
		'Get /tax-categories/{ID}',
		'read',
		z.strictObject({ ID: segment, expand: z.array(z.string()).optional() }),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			name: z.string().nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
		}),
		(a) => ({
			path: `/tax-categories/${encodeURIComponent(a['ID'])}`,
			query: { expand: a['expand'] },
		}),
	),
	'taxCategories.getKeyByKey': operation(
		'Get /tax-categories/key={key}',
		'read',
		z.strictObject({ key: segment, expand: z.array(z.string()).optional() }),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			name: z.string().nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
		}),
		(a) => ({
			path: `/tax-categories/key=${encodeURIComponent(a['key'])}`,
			query: { expand: a['expand'] },
		}),
	),
	'taxCategories.list': operation(
		'List /tax-categories',
		'read',
		z.strictObject({
			expand: z.array(z.string()).optional(),
			sort: z.array(z.string()).optional(),
			limit: z.number().optional(),
			offset: z.number().optional(),
			withTotal: z.boolean().optional(),
			where: z.array(z.string()).optional(),
			variables: z
				.record(
					z.string().regex(/^[a-zA-Z0-9]+$/),
					z.union([z.string(), z.array(z.string())]),
				)
				.optional(),
		}),
		z.looseObject({
			results: z.array(z.record(z.string(), z.json())),
			count: z.int().nullish(),
			limit: z.int().nullish(),
			offset: z.int().nullish(),
			total: z.int().nullish(),
		}),
		(a) => ({
			path: `/tax-categories`,
			query: {
				expand: a['expand'],
				sort: a['sort'],
				limit: a['limit'],
				offset: a['offset'],
				withTotal: a['withTotal'],
				where: a['where'],
				...queryFields('var', a.variables),
			},
		}),
	),
	'types.create': operation(
		'Create /types',
		'write',
		z.strictObject({
			expand: z.array(z.string()).optional(),
			body: z.strictObject({
				key: z.string(),
				name: z.record(z.string(), z.json()),
				description: z.record(z.string(), z.json()).optional(),
				resourceTypeIds: z.array(
					z.enum([
						'address',
						'asset',
						'approval-flow',
						'approval-rule',
						'associate-role',
						'business-unit',
						'cart-discount',
						'category',
						'channel',
						'customer',
						'customer-group',
						'custom-line-item',
						'discount-code',
						'inventory-entry',
						'line-item',
						'order',
						'order-edit',
						'order-delivery',
						'order-parcel',
						'order-return-item',
						'payment',
						'payment-interface-interaction',
						'payment-method',
						'payment-method-info',
						'product-discount',
						'product-price',
						'product-selection',
						'quote',
						'review',
						'recurring-order',
						'shipping',
						'shipping-method',
						'shopping-list',
						'shopping-list-text-line-item',
						'standalone-price',
						'store',
						'transaction',
					]),
				),
				fieldDefinitions: z.array(z.record(z.string(), z.json())).optional(),
			}),
		}),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			name: z.record(z.string(), z.json()).nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
		}),
		(a) => ({
			path: `/types`,
			query: { expand: a['expand'] },
			method: 'POST',
			body: a.body,
		}),
	),
	'types.getById': operation(
		'Get /types/{ID}',
		'read',
		z.strictObject({ ID: segment, expand: z.array(z.string()).optional() }),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			name: z.record(z.string(), z.json()).nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
		}),
		(a) => ({
			path: `/types/${encodeURIComponent(a['ID'])}`,
			query: { expand: a['expand'] },
		}),
	),
	'types.getKeyByKey': operation(
		'Get /types/key={key}',
		'read',
		z.strictObject({ key: segment, expand: z.array(z.string()).optional() }),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			name: z.record(z.string(), z.json()).nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
		}),
		(a) => ({
			path: `/types/key=${encodeURIComponent(a['key'])}`,
			query: { expand: a['expand'] },
		}),
	),
	'types.list': operation(
		'List /types',
		'read',
		z.strictObject({
			expand: z.array(z.string()).optional(),
			sort: z.array(z.string()).optional(),
			limit: z.number().optional(),
			offset: z.number().optional(),
			withTotal: z.boolean().optional(),
			where: z.array(z.string()).optional(),
			variables: z
				.record(
					z.string().regex(/^[a-zA-Z0-9]+$/),
					z.union([z.string(), z.array(z.string())]),
				)
				.optional(),
		}),
		z.looseObject({
			results: z.array(z.record(z.string(), z.json())),
			count: z.int().nullish(),
			limit: z.int().nullish(),
			offset: z.int().nullish(),
			total: z.int().nullish(),
		}),
		(a) => ({
			path: `/types`,
			query: {
				expand: a['expand'],
				sort: a['sort'],
				limit: a['limit'],
				offset: a['offset'],
				withTotal: a['withTotal'],
				where: a['where'],
				...queryFields('var', a.variables),
			},
		}),
	),
	'variantProjections.getById': operation(
		'Get /variant-projections/{ID}',
		'read',
		z.strictObject({
			ID: segment,
			staged: z.boolean().optional(),
			priceCurrency: z.string().optional(),
			priceCountry: z.string().optional(),
			priceCustomerGroup: z.string().optional(),
			priceCustomerGroupAssignments: z.array(z.string()).optional(),
			priceChannel: z.string().optional(),
			priceRecurrencePolicy: z.string().optional(),
			localeProjection: z.array(z.string()).optional(),
			'filter[attributes]': z.array(z.string()).optional(),
			expand: z.array(z.string()).optional(),
		}),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			name: z.record(z.string(), z.json()).nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			price: z.record(z.string(), z.json()).nullish(),
		}),
		(a) => ({
			path: `/variant-projections/${encodeURIComponent(a['ID'])}`,
			query: {
				staged: a['staged'],
				priceCurrency: a['priceCurrency'],
				priceCountry: a['priceCountry'],
				priceCustomerGroup: a['priceCustomerGroup'],
				priceCustomerGroupAssignments: a['priceCustomerGroupAssignments'],
				priceChannel: a['priceChannel'],
				priceRecurrencePolicy: a['priceRecurrencePolicy'],
				localeProjection: a['localeProjection'],
				'filter[attributes]': a['filter[attributes]'],
				expand: a['expand'],
			},
		}),
	),
	'variantProjections.getKeyByKey': operation(
		'Get /variant-projections/key={key}',
		'read',
		z.strictObject({
			key: segment,
			staged: z.boolean().optional(),
			priceCurrency: z.string().optional(),
			priceCountry: z.string().optional(),
			priceCustomerGroup: z.string().optional(),
			priceCustomerGroupAssignments: z.array(z.string()).optional(),
			priceChannel: z.string().optional(),
			priceRecurrencePolicy: z.string().optional(),
			localeProjection: z.array(z.string()).optional(),
			'filter[attributes]': z.array(z.string()).optional(),
			expand: z.array(z.string()).optional(),
		}),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			name: z.record(z.string(), z.json()).nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			price: z.record(z.string(), z.json()).nullish(),
		}),
		(a) => ({
			path: `/variant-projections/key=${encodeURIComponent(a['key'])}`,
			query: {
				staged: a['staged'],
				priceCurrency: a['priceCurrency'],
				priceCountry: a['priceCountry'],
				priceCustomerGroup: a['priceCustomerGroup'],
				priceCustomerGroupAssignments: a['priceCustomerGroupAssignments'],
				priceChannel: a['priceChannel'],
				priceRecurrencePolicy: a['priceRecurrencePolicy'],
				localeProjection: a['localeProjection'],
				'filter[attributes]': a['filter[attributes]'],
				expand: a['expand'],
			},
		}),
	),
	'variantProjections.list': operation(
		'List /variant-projections',
		'read',
		z.strictObject({
			staged: z.boolean().optional(),
			priceCurrency: z.string().optional(),
			priceCountry: z.string().optional(),
			priceCustomerGroup: z.string().optional(),
			priceCustomerGroupAssignments: z.array(z.string()).optional(),
			priceChannel: z.string().optional(),
			priceRecurrencePolicy: z.string().optional(),
			localeProjection: z.array(z.string()).optional(),
			'filter[attributes]': z.array(z.string()).optional(),
			expand: z.array(z.string()).optional(),
			sort: z.array(z.string()).optional(),
			limit: z.number().optional(),
			offset: z.number().optional(),
			withTotal: z.boolean().optional(),
			where: z.array(z.string()).optional(),
			variables: z
				.record(
					z.string().regex(/^[a-zA-Z0-9]+$/),
					z.union([z.string(), z.array(z.string())]),
				)
				.optional(),
		}),
		z.looseObject({
			results: z.array(z.record(z.string(), z.json())),
			count: z.int().nullish(),
			limit: z.int().nullish(),
			offset: z.int().nullish(),
			total: z.int().nullish(),
		}),
		(a) => ({
			path: `/variant-projections`,
			query: {
				staged: a['staged'],
				priceCurrency: a['priceCurrency'],
				priceCountry: a['priceCountry'],
				priceCustomerGroup: a['priceCustomerGroup'],
				priceCustomerGroupAssignments: a['priceCustomerGroupAssignments'],
				priceChannel: a['priceChannel'],
				priceRecurrencePolicy: a['priceRecurrencePolicy'],
				localeProjection: a['localeProjection'],
				'filter[attributes]': a['filter[attributes]'],
				expand: a['expand'],
				sort: a['sort'],
				limit: a['limit'],
				offset: a['offset'],
				withTotal: a['withTotal'],
				where: a['where'],
				...queryFields('var', a.variables),
			},
		}),
	),
	'variants.create': operation(
		'Create /variants',
		'write',
		z.strictObject({
			expand: z.array(z.string()).optional(),
			body: z.strictObject({
				key: z.string().optional(),
				sku: z.string().optional(),
				product: z.record(z.string(), z.json()),
				publish: z.boolean().optional(),
				taxClass: z.string().optional(),
				images: z.array(z.record(z.string(), z.json())).optional(),
				attributes: z.array(z.record(z.string(), z.json())).optional(),
				assets: z.array(z.record(z.string(), z.json())).optional(),
			}),
		}),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
			published: z.boolean().nullish(),
		}),
		(a) => ({
			path: `/variants`,
			query: { expand: a['expand'] },
			method: 'POST',
			body: a.body,
		}),
	),
	'variants.createBulk': operation(
		'Create /variants/bulk',
		'destructive',
		z.strictObject({
			versionControl: z.string().optional(),
			body: z.strictObject({
				items: z.array(z.record(z.string(), z.json())),
				actions: z.array(z.record(z.string(), z.json())),
			}),
		}),
		z.looseObject({ results: z.array(z.record(z.string(), z.json())) }),
		(a) => ({
			path: `/variants/bulk`,
			query: { versionControl: a['versionControl'] },
			method: 'POST',
			body: a.body,
		}),
	),
	'variants.getById': operation(
		'Get /variants/{ID}',
		'read',
		z.strictObject({ ID: segment, expand: z.array(z.string()).optional() }),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
			published: z.boolean().nullish(),
		}),
		(a) => ({
			path: `/variants/${encodeURIComponent(a['ID'])}`,
			query: { expand: a['expand'] },
		}),
	),
	'variants.getKeyByKey': operation(
		'Get /variants/key={key}',
		'read',
		z.strictObject({ key: segment, expand: z.array(z.string()).optional() }),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
			published: z.boolean().nullish(),
		}),
		(a) => ({
			path: `/variants/key=${encodeURIComponent(a['key'])}`,
			query: { expand: a['expand'] },
		}),
	),
	'variants.list': operation(
		'List /variants',
		'read',
		z.strictObject({
			where: z.array(z.string()).optional(),
			expand: z.array(z.string()).optional(),
			sort: z.array(z.string()).optional(),
			limit: z.number().optional(),
			offset: z.number().optional(),
			withTotal: z.boolean().optional(),
			variables: z
				.record(
					z.string().regex(/^[a-zA-Z0-9]+$/),
					z.union([z.string(), z.array(z.string())]),
				)
				.optional(),
		}),
		z.looseObject({
			results: z.array(z.record(z.string(), z.json())),
			count: z.int().nullish(),
			limit: z.int().nullish(),
			offset: z.int().nullish(),
			total: z.int().nullish(),
		}),
		(a) => ({
			path: `/variants`,
			query: {
				where: a['where'],
				expand: a['expand'],
				sort: a['sort'],
				limit: a['limit'],
				offset: a['offset'],
				withTotal: a['withTotal'],
				...queryFields('var', a.variables),
			},
		}),
	),
	'zones.create': operation(
		'Create /zones',
		'write',
		z.strictObject({
			expand: z.array(z.string()).optional(),
			body: z.strictObject({
				key: z.string().optional(),
				name: z.string(),
				description: z.string().optional(),
				locations: z.array(z.record(z.string(), z.json())).optional(),
			}),
		}),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			name: z.string().nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
		}),
		(a) => ({
			path: `/zones`,
			query: { expand: a['expand'] },
			method: 'POST',
			body: a.body,
		}),
	),
	'zones.getById': operation(
		'Get /zones/{ID}',
		'read',
		z.strictObject({ ID: segment, expand: z.array(z.string()).optional() }),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			name: z.string().nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
		}),
		(a) => ({
			path: `/zones/${encodeURIComponent(a['ID'])}`,
			query: { expand: a['expand'] },
		}),
	),
	'zones.getKeyByKey': operation(
		'Get /zones/key={key}',
		'read',
		z.strictObject({ key: segment, expand: z.array(z.string()).optional() }),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			name: z.string().nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
		}),
		(a) => ({
			path: `/zones/key=${encodeURIComponent(a['key'])}`,
			query: { expand: a['expand'] },
		}),
	),
	'zones.list': operation(
		'List /zones',
		'read',
		z.strictObject({
			expand: z.array(z.string()).optional(),
			sort: z.array(z.string()).optional(),
			limit: z.number().optional(),
			offset: z.number().optional(),
			withTotal: z.boolean().optional(),
			where: z.array(z.string()).optional(),
			variables: z
				.record(
					z.string().regex(/^[a-zA-Z0-9]+$/),
					z.union([z.string(), z.array(z.string())]),
				)
				.optional(),
		}),
		z.looseObject({
			results: z.array(z.record(z.string(), z.json())),
			count: z.int().nullish(),
			limit: z.int().nullish(),
			offset: z.int().nullish(),
			total: z.int().nullish(),
		}),
		(a) => ({
			path: `/zones`,
			query: {
				expand: a['expand'],
				sort: a['sort'],
				limit: a['limit'],
				offset: a['offset'],
				withTotal: a['withTotal'],
				where: a['where'],
				...queryFields('var', a.variables),
			},
		}),
	),
	'asAssociate.deleteByAssociateIdInBusinessUnitKeyByBusinessUnitKeyCartsById':
		operation(
			'Delete /as-associate/{associateId}/in-business-unit/key={businessUnitKey}/carts/{ID}',
			'destructive',
			z.strictObject({
				associateId: segment,
				businessUnitKey: segment,
				ID: segment,
				dataErasure: z.boolean().optional(),
				version: z.number(),
				expand: z.array(z.string()).optional(),
			}),
			z.looseObject({
				id: z.string(),
				version: z.int().nullish(),
				key: z.string().nullish(),
				createdAt: z.string().nullish(),
				lastModifiedAt: z.string().nullish(),
				cartState: z.enum(['Active', 'Merged', 'Ordered', 'Frozen']).nullish(),
				totalPrice: z.record(z.string(), z.json()).nullish(),
				customerId: z.string().nullish(),
			}),
			(a) => ({
				path: `/as-associate/${encodeURIComponent(a['associateId'])}/in-business-unit/key=${encodeURIComponent(a['businessUnitKey'])}/carts/${encodeURIComponent(a['ID'])}`,
				query: {
					dataErasure: a['dataErasure'],
					version: a['version'],
					expand: a['expand'],
				},
				method: 'DELETE',
			}),
		),
	'asAssociate.deleteByAssociateIdInBusinessUnitKeyByBusinessUnitKeyCartsKeyByKey':
		operation(
			'Delete /as-associate/{associateId}/in-business-unit/key={businessUnitKey}/carts/key={key}',
			'destructive',
			z.strictObject({
				associateId: segment,
				businessUnitKey: segment,
				key: segment,
				dataErasure: z.boolean().optional(),
				version: z.number(),
				expand: z.array(z.string()).optional(),
			}),
			z.looseObject({
				id: z.string(),
				version: z.int().nullish(),
				key: z.string().nullish(),
				createdAt: z.string().nullish(),
				lastModifiedAt: z.string().nullish(),
				cartState: z.enum(['Active', 'Merged', 'Ordered', 'Frozen']).nullish(),
				totalPrice: z.record(z.string(), z.json()).nullish(),
				customerId: z.string().nullish(),
			}),
			(a) => ({
				path: `/as-associate/${encodeURIComponent(a['associateId'])}/in-business-unit/key=${encodeURIComponent(a['businessUnitKey'])}/carts/key=${encodeURIComponent(a['key'])}`,
				query: {
					dataErasure: a['dataErasure'],
					version: a['version'],
					expand: a['expand'],
				},
				method: 'DELETE',
			}),
		),
	'asAssociate.deleteByAssociateIdInBusinessUnitKeyByBusinessUnitKeyShoppingListsById':
		operation(
			'Delete /as-associate/{associateId}/in-business-unit/key={businessUnitKey}/shopping-lists/{ID}',
			'destructive',
			z.strictObject({
				associateId: segment,
				businessUnitKey: segment,
				ID: segment,
				expand: z.array(z.string()).optional(),
				dataErasure: z.boolean().optional(),
				version: z.number(),
			}),
			z.looseObject({
				id: z.string(),
				version: z.int().nullish(),
				name: z.record(z.string(), z.json()).nullish(),
				key: z.string().nullish(),
				createdAt: z.string().nullish(),
				lastModifiedAt: z.string().nullish(),
			}),
			(a) => ({
				path: `/as-associate/${encodeURIComponent(a['associateId'])}/in-business-unit/key=${encodeURIComponent(a['businessUnitKey'])}/shopping-lists/${encodeURIComponent(a['ID'])}`,
				query: {
					expand: a['expand'],
					dataErasure: a['dataErasure'],
					version: a['version'],
				},
				method: 'DELETE',
			}),
		),
	'asAssociate.deleteByAssociateIdInBusinessUnitKeyByBusinessUnitKeyShoppingListsKeyByKey':
		operation(
			'Delete /as-associate/{associateId}/in-business-unit/key={businessUnitKey}/shopping-lists/key={key}',
			'destructive',
			z.strictObject({
				associateId: segment,
				businessUnitKey: segment,
				key: segment,
				expand: z.array(z.string()).optional(),
				dataErasure: z.boolean().optional(),
				version: z.number(),
			}),
			z.looseObject({
				id: z.string(),
				version: z.int().nullish(),
				name: z.record(z.string(), z.json()).nullish(),
				key: z.string().nullish(),
				createdAt: z.string().nullish(),
				lastModifiedAt: z.string().nullish(),
			}),
			(a) => ({
				path: `/as-associate/${encodeURIComponent(a['associateId'])}/in-business-unit/key=${encodeURIComponent(a['businessUnitKey'])}/shopping-lists/key=${encodeURIComponent(a['key'])}`,
				query: {
					expand: a['expand'],
					dataErasure: a['dataErasure'],
					version: a['version'],
				},
				method: 'DELETE',
			}),
		),
	'asAssociate.updateByAssociateIdBusinessUnits': operation(
		'Update /as-associate/{associateId}/business-units',
		'destructive',
		z.strictObject({
			associateId: segment,
			expand: z.array(z.string()).optional(),
			body: z.strictObject({
				key: z.string(),
				status: z.enum(['Active', 'Inactive']).optional(),
				stores: z.array(z.record(z.string(), z.json())).optional(),
				storeMode: z.enum(['Explicit', 'FromParent']).optional(),
				unitType: z.enum(['Company', 'Division']),
				parentUnit: z
					.strictObject({
						typeId: z.literal('business-unit'),
						id: z.string().optional(),
						key: z.string().optional(),
					})
					.optional(),
				name: z.string(),
				contactEmail: z.string().optional(),
				associateMode: z.enum(['Explicit', 'ExplicitAndFromParent']).optional(),
				associates: z.array(z.record(z.string(), z.json())).optional(),
				approvalRuleMode: z
					.enum(['Explicit', 'ExplicitAndFromParent'])
					.optional(),
				addresses: z.array(z.record(z.string(), z.json())).optional(),
				shippingAddresses: z.array(z.int()).optional(),
				defaultShippingAddress: z.int().optional(),
				billingAddresses: z.array(z.int()).optional(),
				defaultBillingAddress: z.int().optional(),
				custom: z.record(z.string(), z.json()).optional(),
				customerGroupAssignments: z
					.array(z.record(z.string(), z.json()))
					.optional(),
			}),
		}),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			name: z.string().nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
		}),
		(a) => ({
			path: `/as-associate/${encodeURIComponent(a['associateId'])}/business-units`,
			query: { expand: a['expand'] },
			method: 'POST',
			body: a.body,
		}),
	),
	'asAssociate.updateByAssociateIdBusinessUnitsById': operation(
		'Update /as-associate/{associateId}/business-units/{ID}',
		'destructive',
		z.strictObject({
			associateId: segment,
			ID: segment,
			expand: z.array(z.string()).optional(),
			body: z.strictObject({
				version: z.int(),
				actions: z.array(z.record(z.string(), z.json())),
			}),
		}),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			name: z.string().nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
		}),
		(a) => ({
			path: `/as-associate/${encodeURIComponent(a['associateId'])}/business-units/${encodeURIComponent(a['ID'])}`,
			query: { expand: a['expand'] },
			method: 'POST',
			body: a.body,
		}),
	),
	'asAssociate.updateByAssociateIdBusinessUnitsKeyByKey': operation(
		'Update /as-associate/{associateId}/business-units/key={key}',
		'destructive',
		z.strictObject({
			associateId: segment,
			key: segment,
			expand: z.array(z.string()).optional(),
			body: z.strictObject({
				version: z.int(),
				actions: z.array(z.record(z.string(), z.json())),
			}),
		}),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			name: z.string().nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
		}),
		(a) => ({
			path: `/as-associate/${encodeURIComponent(a['associateId'])}/business-units/key=${encodeURIComponent(a['key'])}`,
			query: { expand: a['expand'] },
			method: 'POST',
			body: a.body,
		}),
	),
	'asAssociate.updateByAssociateIdInBusinessUnitKeyByBusinessUnitKeyApprovalFlowsById':
		operation(
			'Update /as-associate/{associateId}/in-business-unit/key={businessUnitKey}/approval-flows/{ID}',
			'destructive',
			z.strictObject({
				associateId: segment,
				businessUnitKey: segment,
				ID: segment,
				expand: z.array(z.string()).optional(),
				body: z.strictObject({
					version: z.int(),
					actions: z.array(z.record(z.string(), z.json())),
				}),
			}),
			z.looseObject({
				id: z.string(),
				version: z.int().nullish(),
				createdAt: z.string().nullish(),
				lastModifiedAt: z.string().nullish(),
			}),
			(a) => ({
				path: `/as-associate/${encodeURIComponent(a['associateId'])}/in-business-unit/key=${encodeURIComponent(a['businessUnitKey'])}/approval-flows/${encodeURIComponent(a['ID'])}`,
				query: { expand: a['expand'] },
				method: 'POST',
				body: a.body,
			}),
		),
	'asAssociate.updateByAssociateIdInBusinessUnitKeyByBusinessUnitKeyApprovalRules':
		operation(
			'Update /as-associate/{associateId}/in-business-unit/key={businessUnitKey}/approval-rules',
			'destructive',
			z.strictObject({
				associateId: segment,
				businessUnitKey: segment,
				expand: z.array(z.string()).optional(),
				body: z.strictObject({
					key: z.string().optional(),
					name: z.string(),
					description: z.string().optional(),
					status: z.enum(['Active', 'Inactive']),
					predicate: z.string(),
					approvers: z.record(z.string(), z.json()),
					requesters: z.array(z.record(z.string(), z.json())),
				}),
			}),
			z.looseObject({
				id: z.string(),
				version: z.int().nullish(),
				name: z.string().nullish(),
				key: z.string().nullish(),
				createdAt: z.string().nullish(),
				lastModifiedAt: z.string().nullish(),
			}),
			(a) => ({
				path: `/as-associate/${encodeURIComponent(a['associateId'])}/in-business-unit/key=${encodeURIComponent(a['businessUnitKey'])}/approval-rules`,
				query: { expand: a['expand'] },
				method: 'POST',
				body: a.body,
			}),
		),
	'asAssociate.updateByAssociateIdInBusinessUnitKeyByBusinessUnitKeyApprovalRulesById':
		operation(
			'Update /as-associate/{associateId}/in-business-unit/key={businessUnitKey}/approval-rules/{ID}',
			'destructive',
			z.strictObject({
				associateId: segment,
				businessUnitKey: segment,
				ID: segment,
				expand: z.array(z.string()).optional(),
				body: z.strictObject({
					version: z.int(),
					actions: z.array(z.record(z.string(), z.json())),
				}),
			}),
			z.looseObject({
				id: z.string(),
				version: z.int().nullish(),
				name: z.string().nullish(),
				key: z.string().nullish(),
				createdAt: z.string().nullish(),
				lastModifiedAt: z.string().nullish(),
			}),
			(a) => ({
				path: `/as-associate/${encodeURIComponent(a['associateId'])}/in-business-unit/key=${encodeURIComponent(a['businessUnitKey'])}/approval-rules/${encodeURIComponent(a['ID'])}`,
				query: { expand: a['expand'] },
				method: 'POST',
				body: a.body,
			}),
		),
	'asAssociate.updateByAssociateIdInBusinessUnitKeyByBusinessUnitKeyApprovalRulesKeyByKey':
		operation(
			'Update /as-associate/{associateId}/in-business-unit/key={businessUnitKey}/approval-rules/key={key}',
			'destructive',
			z.strictObject({
				associateId: segment,
				businessUnitKey: segment,
				key: segment,
				expand: z.array(z.string()).optional(),
				body: z.strictObject({
					version: z.int(),
					actions: z.array(z.record(z.string(), z.json())),
				}),
			}),
			z.looseObject({
				id: z.string(),
				version: z.int().nullish(),
				name: z.string().nullish(),
				key: z.string().nullish(),
				createdAt: z.string().nullish(),
				lastModifiedAt: z.string().nullish(),
			}),
			(a) => ({
				path: `/as-associate/${encodeURIComponent(a['associateId'])}/in-business-unit/key=${encodeURIComponent(a['businessUnitKey'])}/approval-rules/key=${encodeURIComponent(a['key'])}`,
				query: { expand: a['expand'] },
				method: 'POST',
				body: a.body,
			}),
		),
	'asAssociate.updateByAssociateIdInBusinessUnitKeyByBusinessUnitKeyCarts':
		operation(
			'Update /as-associate/{associateId}/in-business-unit/key={businessUnitKey}/carts',
			'destructive',
			z.strictObject({
				associateId: segment,
				businessUnitKey: segment,
				expand: z.array(z.string()).optional(),
				body: z.strictObject({
					currency: z.string(),
					key: z.string().optional(),
					customerId: z.string().optional(),
					customerEmail: z.string().optional(),
					customerGroup: z.record(z.string(), z.json()).optional(),
					anonymousId: z.string().optional(),
					businessUnit: z.record(z.string(), z.json()).optional(),
					store: z.record(z.string(), z.json()).optional(),
					lineItems: z.array(z.record(z.string(), z.json())).optional(),
					customLineItems: z.array(z.record(z.string(), z.json())).optional(),
					taxMode: z
						.enum(['Platform', 'External', 'ExternalAmount', 'Disabled'])
						.optional(),
					externalTaxRateForShippingMethod: z
						.record(z.string(), z.json())
						.optional(),
					priceRoundingMode: z
						.enum(['HalfEven', 'HalfUp', 'HalfDown'])
						.optional(),
					taxRoundingMode: z
						.enum(['HalfEven', 'HalfUp', 'HalfDown'])
						.optional(),
					taxCalculationMode: z
						.enum(['LineItemLevel', 'UnitPriceLevel'])
						.optional(),
					inventoryMode: z
						.enum(['None', 'TrackOnly', 'ReserveOnOrder', 'ReserveOnCart'])
						.optional(),
					billingAddress: z.record(z.string(), z.json()).optional(),
					shippingAddress: z.record(z.string(), z.json()).optional(),
					shippingMethod: z.record(z.string(), z.json()).optional(),
					shippingRateInput: z.record(z.string(), z.json()).optional(),
					shippingMode: z.enum(['Single', 'Multiple']).optional(),
					customShipping: z.array(z.record(z.string(), z.json())).optional(),
					shipping: z.array(z.record(z.string(), z.json())).optional(),
					itemShippingAddresses: z
						.array(z.record(z.string(), z.json()))
						.optional(),
					discountCodes: z.array(z.string()).optional(),
					directDiscountsIgnoreCartDiscounts: z.boolean().optional(),
					country: z.string().optional(),
					locale: z.string().optional(),
					origin: z
						.enum(['Customer', 'Merchant', 'Quote', 'RecurringOrder'])
						.optional(),
					deleteDaysAfterLastModification: z.int().optional(),
					custom: z.record(z.string(), z.json()).optional(),
					purchaseOrderNumber: z.string().optional(),
				}),
			}),
			z.looseObject({
				id: z.string(),
				version: z.int().nullish(),
				key: z.string().nullish(),
				createdAt: z.string().nullish(),
				lastModifiedAt: z.string().nullish(),
				cartState: z.enum(['Active', 'Merged', 'Ordered', 'Frozen']).nullish(),
				totalPrice: z.record(z.string(), z.json()).nullish(),
				customerId: z.string().nullish(),
			}),
			(a) => ({
				path: `/as-associate/${encodeURIComponent(a['associateId'])}/in-business-unit/key=${encodeURIComponent(a['businessUnitKey'])}/carts`,
				query: { expand: a['expand'] },
				method: 'POST',
				body: a.body,
			}),
		),
	'asAssociate.updateByAssociateIdInBusinessUnitKeyByBusinessUnitKeyCartsById':
		operation(
			'Update /as-associate/{associateId}/in-business-unit/key={businessUnitKey}/carts/{ID}',
			'destructive',
			z.strictObject({
				associateId: segment,
				businessUnitKey: segment,
				ID: segment,
				expand: z.array(z.string()).optional(),
				body: z.strictObject({
					version: z.int(),
					actions: z.array(z.record(z.string(), z.json())),
				}),
			}),
			z.looseObject({
				id: z.string(),
				version: z.int().nullish(),
				key: z.string().nullish(),
				createdAt: z.string().nullish(),
				lastModifiedAt: z.string().nullish(),
				cartState: z.enum(['Active', 'Merged', 'Ordered', 'Frozen']).nullish(),
				totalPrice: z.record(z.string(), z.json()).nullish(),
				customerId: z.string().nullish(),
			}),
			(a) => ({
				path: `/as-associate/${encodeURIComponent(a['associateId'])}/in-business-unit/key=${encodeURIComponent(a['businessUnitKey'])}/carts/${encodeURIComponent(a['ID'])}`,
				query: { expand: a['expand'] },
				method: 'POST',
				body: a.body,
			}),
		),
	'asAssociate.updateByAssociateIdInBusinessUnitKeyByBusinessUnitKeyCartsKeyByKey':
		operation(
			'Update /as-associate/{associateId}/in-business-unit/key={businessUnitKey}/carts/key={key}',
			'destructive',
			z.strictObject({
				associateId: segment,
				businessUnitKey: segment,
				key: segment,
				expand: z.array(z.string()).optional(),
				body: z.strictObject({
					version: z.int(),
					actions: z.array(z.record(z.string(), z.json())),
				}),
			}),
			z.looseObject({
				id: z.string(),
				version: z.int().nullish(),
				key: z.string().nullish(),
				createdAt: z.string().nullish(),
				lastModifiedAt: z.string().nullish(),
				cartState: z.enum(['Active', 'Merged', 'Ordered', 'Frozen']).nullish(),
				totalPrice: z.record(z.string(), z.json()).nullish(),
				customerId: z.string().nullish(),
			}),
			(a) => ({
				path: `/as-associate/${encodeURIComponent(a['associateId'])}/in-business-unit/key=${encodeURIComponent(a['businessUnitKey'])}/carts/key=${encodeURIComponent(a['key'])}`,
				query: { expand: a['expand'] },
				method: 'POST',
				body: a.body,
			}),
		),
	'asAssociate.updateByAssociateIdInBusinessUnitKeyByBusinessUnitKeyCartsReplicate':
		operation(
			'Update /as-associate/{associateId}/in-business-unit/key={businessUnitKey}/carts/replicate',
			'destructive',
			z.strictObject({
				associateId: segment,
				businessUnitKey: segment,
				body: z.strictObject({
					reference: z.record(z.string(), z.json()),
					key: z.string().optional(),
				}),
			}),
			z.looseObject({
				id: z.string(),
				version: z.int().nullish(),
				key: z.string().nullish(),
				createdAt: z.string().nullish(),
				lastModifiedAt: z.string().nullish(),
				cartState: z.enum(['Active', 'Merged', 'Ordered', 'Frozen']).nullish(),
				totalPrice: z.record(z.string(), z.json()).nullish(),
				customerId: z.string().nullish(),
			}),
			(a) => ({
				path: `/as-associate/${encodeURIComponent(a['associateId'])}/in-business-unit/key=${encodeURIComponent(a['businessUnitKey'])}/carts/replicate`,
				method: 'POST',
				body: a.body,
			}),
		),
	'asAssociate.updateByAssociateIdInBusinessUnitKeyByBusinessUnitKeyOrders':
		operation(
			'Update /as-associate/{associateId}/in-business-unit/key={businessUnitKey}/orders',
			'destructive',
			z.strictObject({
				associateId: segment,
				businessUnitKey: segment,
				expand: z.array(z.string()).optional(),
				body: z.strictObject({
					id: z.string().optional(),
					cart: z.record(z.string(), z.json()).optional(),
					version: z.int(),
					orderNumber: z.string().optional(),
					purchaseOrderNumber: z.string().optional(),
					paymentState: z
						.enum(['BalanceDue', 'Failed', 'Pending', 'CreditOwed', 'Paid'])
						.optional(),
					shipmentState: z
						.enum([
							'Shipped',
							'Delivered',
							'Ready',
							'Pending',
							'Delayed',
							'Partial',
							'Backorder',
							'Canceled',
						])
						.optional(),
					orderState: z
						.enum(['Open', 'Confirmed', 'Complete', 'Cancelled'])
						.optional(),
					state: z.record(z.string(), z.json()).optional(),
					custom: z.record(z.string(), z.json()).optional(),
				}),
			}),
			z.looseObject({
				id: z.string(),
				version: z.int().nullish(),
				createdAt: z.string().nullish(),
				lastModifiedAt: z.string().nullish(),
				orderNumber: z.string().nullish(),
				orderState: z
					.enum(['Open', 'Confirmed', 'Complete', 'Cancelled'])
					.nullish(),
				paymentState: z
					.enum(['BalanceDue', 'Failed', 'Pending', 'CreditOwed', 'Paid'])
					.nullish(),
				totalPrice: z.record(z.string(), z.json()).nullish(),
				customerId: z.string().nullish(),
			}),
			(a) => ({
				path: `/as-associate/${encodeURIComponent(a['associateId'])}/in-business-unit/key=${encodeURIComponent(a['businessUnitKey'])}/orders`,
				query: { expand: a['expand'] },
				method: 'POST',
				body: a.body,
			}),
		),
	'asAssociate.updateByAssociateIdInBusinessUnitKeyByBusinessUnitKeyOrdersById':
		operation(
			'Update /as-associate/{associateId}/in-business-unit/key={businessUnitKey}/orders/{ID}',
			'destructive',
			z.strictObject({
				associateId: segment,
				businessUnitKey: segment,
				ID: segment,
				expand: z.array(z.string()).optional(),
				body: z.strictObject({
					version: z.int(),
					actions: z.array(z.record(z.string(), z.json())),
				}),
			}),
			z.looseObject({
				id: z.string(),
				version: z.int().nullish(),
				createdAt: z.string().nullish(),
				lastModifiedAt: z.string().nullish(),
				orderNumber: z.string().nullish(),
				orderState: z
					.enum(['Open', 'Confirmed', 'Complete', 'Cancelled'])
					.nullish(),
				paymentState: z
					.enum(['BalanceDue', 'Failed', 'Pending', 'CreditOwed', 'Paid'])
					.nullish(),
				totalPrice: z.record(z.string(), z.json()).nullish(),
				customerId: z.string().nullish(),
			}),
			(a) => ({
				path: `/as-associate/${encodeURIComponent(a['associateId'])}/in-business-unit/key=${encodeURIComponent(a['businessUnitKey'])}/orders/${encodeURIComponent(a['ID'])}`,
				query: { expand: a['expand'] },
				method: 'POST',
				body: a.body,
			}),
		),
	'asAssociate.updateByAssociateIdInBusinessUnitKeyByBusinessUnitKeyOrdersOrderNumberByOrderNumber':
		operation(
			'Update /as-associate/{associateId}/in-business-unit/key={businessUnitKey}/orders/order-number={orderNumber}',
			'destructive',
			z.strictObject({
				associateId: segment,
				businessUnitKey: segment,
				orderNumber: segment,
				expand: z.array(z.string()).optional(),
				body: z.strictObject({
					version: z.int(),
					actions: z.array(z.record(z.string(), z.json())),
				}),
			}),
			z.looseObject({
				id: z.string(),
				version: z.int().nullish(),
				createdAt: z.string().nullish(),
				lastModifiedAt: z.string().nullish(),
				orderNumber: z.string().nullish(),
				orderState: z
					.enum(['Open', 'Confirmed', 'Complete', 'Cancelled'])
					.nullish(),
				paymentState: z
					.enum(['BalanceDue', 'Failed', 'Pending', 'CreditOwed', 'Paid'])
					.nullish(),
				totalPrice: z.record(z.string(), z.json()).nullish(),
				customerId: z.string().nullish(),
			}),
			(a) => ({
				path: `/as-associate/${encodeURIComponent(a['associateId'])}/in-business-unit/key=${encodeURIComponent(a['businessUnitKey'])}/orders/order-number=${encodeURIComponent(a['orderNumber'])}`,
				query: { expand: a['expand'] },
				method: 'POST',
				body: a.body,
			}),
		),
	'asAssociate.updateByAssociateIdInBusinessUnitKeyByBusinessUnitKeyOrdersQuotes':
		operation(
			'Update /as-associate/{associateId}/in-business-unit/key={businessUnitKey}/orders/quotes',
			'destructive',
			z.strictObject({
				associateId: segment,
				businessUnitKey: segment,
				body: z.strictObject({
					quote: z.record(z.string(), z.json()),
					version: z.int(),
					quoteStateToAccepted: z.boolean().optional(),
					orderNumber: z.string().optional(),
					paymentState: z
						.enum(['BalanceDue', 'Failed', 'Pending', 'CreditOwed', 'Paid'])
						.optional(),
					shipmentState: z
						.enum([
							'Shipped',
							'Delivered',
							'Ready',
							'Pending',
							'Delayed',
							'Partial',
							'Backorder',
							'Canceled',
						])
						.optional(),
					orderState: z
						.enum(['Open', 'Confirmed', 'Complete', 'Cancelled'])
						.optional(),
					state: z.record(z.string(), z.json()).optional(),
				}),
			}),
			z.looseObject({
				id: z.string(),
				version: z.int().nullish(),
				createdAt: z.string().nullish(),
				lastModifiedAt: z.string().nullish(),
				orderNumber: z.string().nullish(),
				orderState: z
					.enum(['Open', 'Confirmed', 'Complete', 'Cancelled'])
					.nullish(),
				paymentState: z
					.enum(['BalanceDue', 'Failed', 'Pending', 'CreditOwed', 'Paid'])
					.nullish(),
				totalPrice: z.record(z.string(), z.json()).nullish(),
				customerId: z.string().nullish(),
			}),
			(a) => ({
				path: `/as-associate/${encodeURIComponent(a['associateId'])}/in-business-unit/key=${encodeURIComponent(a['businessUnitKey'])}/orders/quotes`,
				method: 'POST',
				body: a.body,
			}),
		),
	'asAssociate.updateByAssociateIdInBusinessUnitKeyByBusinessUnitKeyQuoteRequests':
		operation(
			'Update /as-associate/{associateId}/in-business-unit/key={businessUnitKey}/quote-requests',
			'destructive',
			z.strictObject({
				associateId: segment,
				businessUnitKey: segment,
				expand: z.array(z.string()).optional(),
				body: z.strictObject({
					cart: z.record(z.string(), z.json()),
					cartVersion: z.int(),
					key: z.string().optional(),
					comment: z.string().optional(),
					custom: z.record(z.string(), z.json()).optional(),
					state: z.record(z.string(), z.json()).optional(),
					purchaseOrderNumber: z.string().optional(),
				}),
			}),
			z.looseObject({
				id: z.string(),
				version: z.int().nullish(),
				key: z.string().nullish(),
				createdAt: z.string().nullish(),
				lastModifiedAt: z.string().nullish(),
				totalPrice: z.record(z.string(), z.json()).nullish(),
			}),
			(a) => ({
				path: `/as-associate/${encodeURIComponent(a['associateId'])}/in-business-unit/key=${encodeURIComponent(a['businessUnitKey'])}/quote-requests`,
				query: { expand: a['expand'] },
				method: 'POST',
				body: a.body,
			}),
		),
	'asAssociate.updateByAssociateIdInBusinessUnitKeyByBusinessUnitKeyQuoteRequestsById':
		operation(
			'Update /as-associate/{associateId}/in-business-unit/key={businessUnitKey}/quote-requests/{ID}',
			'destructive',
			z.strictObject({
				associateId: segment,
				businessUnitKey: segment,
				ID: segment,
				expand: z.array(z.string()).optional(),
				body: z.strictObject({
					version: z.int(),
					actions: z.array(z.record(z.string(), z.json())),
				}),
			}),
			z.looseObject({
				id: z.string(),
				version: z.int().nullish(),
				key: z.string().nullish(),
				createdAt: z.string().nullish(),
				lastModifiedAt: z.string().nullish(),
				totalPrice: z.record(z.string(), z.json()).nullish(),
			}),
			(a) => ({
				path: `/as-associate/${encodeURIComponent(a['associateId'])}/in-business-unit/key=${encodeURIComponent(a['businessUnitKey'])}/quote-requests/${encodeURIComponent(a['ID'])}`,
				query: { expand: a['expand'] },
				method: 'POST',
				body: a.body,
			}),
		),
	'asAssociate.updateByAssociateIdInBusinessUnitKeyByBusinessUnitKeyQuoteRequestsKeyByKey':
		operation(
			'Update /as-associate/{associateId}/in-business-unit/key={businessUnitKey}/quote-requests/key={key}',
			'destructive',
			z.strictObject({
				associateId: segment,
				businessUnitKey: segment,
				key: segment,
				expand: z.array(z.string()).optional(),
				body: z.strictObject({
					version: z.int(),
					actions: z.array(z.record(z.string(), z.json())),
				}),
			}),
			z.looseObject({
				id: z.string(),
				version: z.int().nullish(),
				key: z.string().nullish(),
				createdAt: z.string().nullish(),
				lastModifiedAt: z.string().nullish(),
				totalPrice: z.record(z.string(), z.json()).nullish(),
			}),
			(a) => ({
				path: `/as-associate/${encodeURIComponent(a['associateId'])}/in-business-unit/key=${encodeURIComponent(a['businessUnitKey'])}/quote-requests/key=${encodeURIComponent(a['key'])}`,
				query: { expand: a['expand'] },
				method: 'POST',
				body: a.body,
			}),
		),
	'asAssociate.updateByAssociateIdInBusinessUnitKeyByBusinessUnitKeyQuotesById':
		operation(
			'Update /as-associate/{associateId}/in-business-unit/key={businessUnitKey}/quotes/{ID}',
			'destructive',
			z.strictObject({
				associateId: segment,
				businessUnitKey: segment,
				ID: segment,
				expand: z.array(z.string()).optional(),
				body: z.strictObject({
					version: z.int(),
					actions: z.array(z.record(z.string(), z.json())),
				}),
			}),
			z.looseObject({
				id: z.string(),
				version: z.int().nullish(),
				key: z.string().nullish(),
				createdAt: z.string().nullish(),
				lastModifiedAt: z.string().nullish(),
				totalPrice: z.record(z.string(), z.json()).nullish(),
			}),
			(a) => ({
				path: `/as-associate/${encodeURIComponent(a['associateId'])}/in-business-unit/key=${encodeURIComponent(a['businessUnitKey'])}/quotes/${encodeURIComponent(a['ID'])}`,
				query: { expand: a['expand'] },
				method: 'POST',
				body: a.body,
			}),
		),
	'asAssociate.updateByAssociateIdInBusinessUnitKeyByBusinessUnitKeyQuotesKeyByKey':
		operation(
			'Update /as-associate/{associateId}/in-business-unit/key={businessUnitKey}/quotes/key={key}',
			'destructive',
			z.strictObject({
				associateId: segment,
				businessUnitKey: segment,
				key: segment,
				expand: z.array(z.string()).optional(),
				body: z.strictObject({
					version: z.int(),
					actions: z.array(z.record(z.string(), z.json())),
				}),
			}),
			z.looseObject({
				id: z.string(),
				version: z.int().nullish(),
				key: z.string().nullish(),
				createdAt: z.string().nullish(),
				lastModifiedAt: z.string().nullish(),
				totalPrice: z.record(z.string(), z.json()).nullish(),
			}),
			(a) => ({
				path: `/as-associate/${encodeURIComponent(a['associateId'])}/in-business-unit/key=${encodeURIComponent(a['businessUnitKey'])}/quotes/key=${encodeURIComponent(a['key'])}`,
				query: { expand: a['expand'] },
				method: 'POST',
				body: a.body,
			}),
		),
	'asAssociate.updateByAssociateIdInBusinessUnitKeyByBusinessUnitKeyShoppingLists':
		operation(
			'Update /as-associate/{associateId}/in-business-unit/key={businessUnitKey}/shopping-lists',
			'destructive',
			z.strictObject({
				associateId: segment,
				businessUnitKey: segment,
				expand: z.array(z.string()).optional(),
				body: z.strictObject({
					name: z.record(z.string(), z.json()),
					slug: z.record(z.string(), z.json()).optional(),
					customer: z.record(z.string(), z.json()).optional(),
					key: z.string().optional(),
					description: z.record(z.string(), z.json()).optional(),
					anonymousId: z.string().optional(),
					deleteDaysAfterLastModification: z.int().optional(),
					lineItems: z.array(z.record(z.string(), z.json())).optional(),
					textLineItems: z.array(z.record(z.string(), z.json())).optional(),
					store: z.record(z.string(), z.json()).optional(),
					businessUnit: z.record(z.string(), z.json()).optional(),
					custom: z.record(z.string(), z.json()).optional(),
				}),
			}),
			z.looseObject({
				id: z.string(),
				version: z.int().nullish(),
				name: z.record(z.string(), z.json()).nullish(),
				key: z.string().nullish(),
				createdAt: z.string().nullish(),
				lastModifiedAt: z.string().nullish(),
			}),
			(a) => ({
				path: `/as-associate/${encodeURIComponent(a['associateId'])}/in-business-unit/key=${encodeURIComponent(a['businessUnitKey'])}/shopping-lists`,
				query: { expand: a['expand'] },
				method: 'POST',
				body: a.body,
			}),
		),
	'asAssociate.updateByAssociateIdInBusinessUnitKeyByBusinessUnitKeyShoppingListsById':
		operation(
			'Update /as-associate/{associateId}/in-business-unit/key={businessUnitKey}/shopping-lists/{ID}',
			'destructive',
			z.strictObject({
				associateId: segment,
				businessUnitKey: segment,
				ID: segment,
				expand: z.array(z.string()).optional(),
				body: z.strictObject({
					version: z.int(),
					actions: z.array(z.record(z.string(), z.json())),
				}),
			}),
			z.looseObject({
				id: z.string(),
				version: z.int().nullish(),
				name: z.record(z.string(), z.json()).nullish(),
				key: z.string().nullish(),
				createdAt: z.string().nullish(),
				lastModifiedAt: z.string().nullish(),
			}),
			(a) => ({
				path: `/as-associate/${encodeURIComponent(a['associateId'])}/in-business-unit/key=${encodeURIComponent(a['businessUnitKey'])}/shopping-lists/${encodeURIComponent(a['ID'])}`,
				query: { expand: a['expand'] },
				method: 'POST',
				body: a.body,
			}),
		),
	'asAssociate.updateByAssociateIdInBusinessUnitKeyByBusinessUnitKeyShoppingListsKeyByKey':
		operation(
			'Update /as-associate/{associateId}/in-business-unit/key={businessUnitKey}/shopping-lists/key={key}',
			'destructive',
			z.strictObject({
				associateId: segment,
				businessUnitKey: segment,
				key: segment,
				expand: z.array(z.string()).optional(),
				body: z.strictObject({
					version: z.int(),
					actions: z.array(z.record(z.string(), z.json())),
				}),
			}),
			z.looseObject({
				id: z.string(),
				version: z.int().nullish(),
				name: z.record(z.string(), z.json()).nullish(),
				key: z.string().nullish(),
				createdAt: z.string().nullish(),
				lastModifiedAt: z.string().nullish(),
			}),
			(a) => ({
				path: `/as-associate/${encodeURIComponent(a['associateId'])}/in-business-unit/key=${encodeURIComponent(a['businessUnitKey'])}/shopping-lists/key=${encodeURIComponent(a['key'])}`,
				query: { expand: a['expand'] },
				method: 'POST',
				body: a.body,
			}),
		),
	'associateRoles.create': operation(
		'Create /associate-roles',
		'destructive',
		z.strictObject({
			expand: z.array(z.string()).optional(),
			body: z.strictObject({
				key: z.string(),
				name: z.string().optional(),
				buyerAssignable: z.boolean().optional(),
				permissions: z
					.array(
						z.enum([
							'AddChildUnits',
							'UpdateAssociates',
							'UpdateBusinessUnitDetails',
							'UpdateParentUnit',
							'ViewMyCarts',
							'ViewOthersCarts',
							'UpdateMyCarts',
							'UpdateOthersCarts',
							'CreateMyCarts',
							'CreateOthersCarts',
							'DeleteMyCarts',
							'DeleteOthersCarts',
							'ViewMyOrders',
							'ViewOthersOrders',
							'UpdateMyOrders',
							'UpdateOthersOrders',
							'CreateMyOrdersFromMyCarts',
							'CreateMyOrdersFromMyQuotes',
							'CreateOrdersFromOthersCarts',
							'CreateOrdersFromOthersQuotes',
							'ViewMyQuotes',
							'ViewOthersQuotes',
							'AcceptMyQuotes',
							'AcceptOthersQuotes',
							'DeclineMyQuotes',
							'DeclineOthersQuotes',
							'RenegotiateMyQuotes',
							'RenegotiateOthersQuotes',
							'ReassignMyQuotes',
							'ReassignOthersQuotes',
							'ViewMyQuoteRequests',
							'ViewOthersQuoteRequests',
							'UpdateMyQuoteRequests',
							'UpdateOthersQuoteRequests',
							'CreateMyQuoteRequestsFromMyCarts',
							'CreateQuoteRequestsFromOthersCarts',
							'CreateApprovalRules',
							'UpdateApprovalRules',
							'UpdateApprovalFlows',
							'ViewMyShoppingLists',
							'ViewOthersShoppingLists',
							'UpdateMyShoppingLists',
							'UpdateOthersShoppingLists',
							'CreateMyShoppingLists',
							'CreateOthersShoppingLists',
							'DeleteMyShoppingLists',
							'DeleteOthersShoppingLists',
						]),
					)
					.optional(),
				custom: z.record(z.string(), z.json()).optional(),
			}),
		}),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			name: z.string().nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
		}),
		(a) => ({
			path: `/associate-roles`,
			query: { expand: a['expand'] },
			method: 'POST',
			body: a.body,
		}),
	),
	'associateRoles.deleteById': operation(
		'Delete /associate-roles/{ID}',
		'destructive',
		z.strictObject({
			ID: segment,
			version: z.number(),
			expand: z.array(z.string()).optional(),
		}),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			name: z.string().nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
		}),
		(a) => ({
			path: `/associate-roles/${encodeURIComponent(a['ID'])}`,
			query: { version: a['version'], expand: a['expand'] },
			method: 'DELETE',
		}),
	),
	'associateRoles.deleteKeyByKey': operation(
		'Delete /associate-roles/key={key}',
		'destructive',
		z.strictObject({
			key: segment,
			version: z.number(),
			expand: z.array(z.string()).optional(),
		}),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			name: z.string().nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
		}),
		(a) => ({
			path: `/associate-roles/key=${encodeURIComponent(a['key'])}`,
			query: { version: a['version'], expand: a['expand'] },
			method: 'DELETE',
		}),
	),
	'associateRoles.updateById': operation(
		'Update /associate-roles/{ID}',
		'destructive',
		z.strictObject({
			ID: segment,
			expand: z.array(z.string()).optional(),
			body: z.strictObject({
				version: z.int(),
				actions: z.array(z.record(z.string(), z.json())),
			}),
		}),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			name: z.string().nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
		}),
		(a) => ({
			path: `/associate-roles/${encodeURIComponent(a['ID'])}`,
			query: { expand: a['expand'] },
			method: 'POST',
			body: a.body,
		}),
	),
	'associateRoles.updateKeyByKey': operation(
		'Update /associate-roles/key={key}',
		'destructive',
		z.strictObject({
			key: segment,
			expand: z.array(z.string()).optional(),
			body: z.strictObject({
				version: z.int(),
				actions: z.array(z.record(z.string(), z.json())),
			}),
		}),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			name: z.string().nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
		}),
		(a) => ({
			path: `/associate-roles/key=${encodeURIComponent(a['key'])}`,
			query: { expand: a['expand'] },
			method: 'POST',
			body: a.body,
		}),
	),
	'attributeGroups.deleteById': operation(
		'Delete /attribute-groups/{ID}',
		'destructive',
		z.strictObject({
			ID: segment,
			version: z.number(),
			expand: z.array(z.string()).optional(),
		}),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			name: z.record(z.string(), z.json()).nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
		}),
		(a) => ({
			path: `/attribute-groups/${encodeURIComponent(a['ID'])}`,
			query: { version: a['version'], expand: a['expand'] },
			method: 'DELETE',
		}),
	),
	'attributeGroups.deleteKeyByKey': operation(
		'Delete /attribute-groups/key={key}',
		'destructive',
		z.strictObject({
			key: segment,
			version: z.number(),
			expand: z.array(z.string()).optional(),
		}),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			name: z.record(z.string(), z.json()).nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
		}),
		(a) => ({
			path: `/attribute-groups/key=${encodeURIComponent(a['key'])}`,
			query: { version: a['version'], expand: a['expand'] },
			method: 'DELETE',
		}),
	),
	'attributeGroups.updateById': operation(
		'Update /attribute-groups/{ID}',
		'destructive',
		z.strictObject({
			ID: segment,
			expand: z.array(z.string()).optional(),
			body: z.strictObject({
				version: z.int(),
				actions: z.array(z.record(z.string(), z.json())),
			}),
		}),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			name: z.record(z.string(), z.json()).nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
		}),
		(a) => ({
			path: `/attribute-groups/${encodeURIComponent(a['ID'])}`,
			query: { expand: a['expand'] },
			method: 'POST',
			body: a.body,
		}),
	),
	'attributeGroups.updateKeyByKey': operation(
		'Update /attribute-groups/key={key}',
		'destructive',
		z.strictObject({
			key: segment,
			expand: z.array(z.string()).optional(),
			body: z.strictObject({
				version: z.int(),
				actions: z.array(z.record(z.string(), z.json())),
			}),
		}),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			name: z.record(z.string(), z.json()).nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
		}),
		(a) => ({
			path: `/attribute-groups/key=${encodeURIComponent(a['key'])}`,
			query: { expand: a['expand'] },
			method: 'POST',
			body: a.body,
		}),
	),
	'businessUnits.create': operation(
		'Create /business-units',
		'destructive',
		z.strictObject({
			expand: z.array(z.string()).optional(),
			body: z.strictObject({
				key: z.string(),
				status: z.enum(['Active', 'Inactive']).optional(),
				stores: z.array(z.record(z.string(), z.json())).optional(),
				storeMode: z.enum(['Explicit', 'FromParent']).optional(),
				unitType: z.enum(['Company', 'Division']),
				parentUnit: z
					.strictObject({
						typeId: z.literal('business-unit'),
						id: z.string().optional(),
						key: z.string().optional(),
					})
					.optional(),
				name: z.string(),
				contactEmail: z.string().optional(),
				associateMode: z.enum(['Explicit', 'ExplicitAndFromParent']).optional(),
				associates: z.array(z.record(z.string(), z.json())).optional(),
				approvalRuleMode: z
					.enum(['Explicit', 'ExplicitAndFromParent'])
					.optional(),
				addresses: z.array(z.record(z.string(), z.json())).optional(),
				shippingAddresses: z.array(z.int()).optional(),
				defaultShippingAddress: z.int().optional(),
				billingAddresses: z.array(z.int()).optional(),
				defaultBillingAddress: z.int().optional(),
				custom: z.record(z.string(), z.json()).optional(),
				customerGroupAssignments: z
					.array(z.record(z.string(), z.json()))
					.optional(),
			}),
		}),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			name: z.string().nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
		}),
		(a) => ({
			path: `/business-units`,
			query: { expand: a['expand'] },
			method: 'POST',
			body: a.body,
		}),
	),
	'businessUnits.deleteById': operation(
		'Delete /business-units/{ID}',
		'destructive',
		z.strictObject({
			ID: segment,
			dataErasure: z.boolean().optional(),
			version: z.number(),
			expand: z.array(z.string()).optional(),
		}),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			name: z.string().nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
		}),
		(a) => ({
			path: `/business-units/${encodeURIComponent(a['ID'])}`,
			query: {
				dataErasure: a['dataErasure'],
				version: a['version'],
				expand: a['expand'],
			},
			method: 'DELETE',
		}),
	),
	'businessUnits.deleteKeyByKey': operation(
		'Delete /business-units/key={key}',
		'destructive',
		z.strictObject({
			key: segment,
			dataErasure: z.boolean().optional(),
			version: z.number(),
			expand: z.array(z.string()).optional(),
		}),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			name: z.string().nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
		}),
		(a) => ({
			path: `/business-units/key=${encodeURIComponent(a['key'])}`,
			query: {
				dataErasure: a['dataErasure'],
				version: a['version'],
				expand: a['expand'],
			},
			method: 'DELETE',
		}),
	),
	'businessUnits.updateById': operation(
		'Update /business-units/{ID}',
		'destructive',
		z.strictObject({
			ID: segment,
			expand: z.array(z.string()).optional(),
			body: z.strictObject({
				version: z.int(),
				actions: z.array(z.record(z.string(), z.json())),
			}),
		}),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			name: z.string().nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
		}),
		(a) => ({
			path: `/business-units/${encodeURIComponent(a['ID'])}`,
			query: { expand: a['expand'] },
			method: 'POST',
			body: a.body,
		}),
	),
	'businessUnits.updateKeyByKey': operation(
		'Update /business-units/key={key}',
		'destructive',
		z.strictObject({
			key: segment,
			expand: z.array(z.string()).optional(),
			body: z.strictObject({
				version: z.int(),
				actions: z.array(z.record(z.string(), z.json())),
			}),
		}),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			name: z.string().nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
		}),
		(a) => ({
			path: `/business-units/key=${encodeURIComponent(a['key'])}`,
			query: { expand: a['expand'] },
			method: 'POST',
			body: a.body,
		}),
	),
	'cartDiscounts.create': operation(
		'Create /cart-discounts',
		'destructive',
		z.strictObject({
			expand: z.array(z.string()).optional(),
			body: z.strictObject({
				name: z.record(z.string(), z.json()),
				key: z.string().optional(),
				description: z.record(z.string(), z.json()).optional(),
				value: z.record(z.string(), z.json()),
				cartPredicate: z.string(),
				target: z.record(z.string(), z.json()).optional(),
				sortOrder: z.string().optional(),
				stores: z.array(z.record(z.string(), z.json())).optional(),
				isActive: z.boolean().optional(),
				validFrom: z.string().optional(),
				validUntil: z.string().optional(),
				requiresDiscountCode: z.boolean().optional(),
				stackingMode: z.enum(['Stacking', 'StopAfterThisDiscount']).optional(),
				custom: z.record(z.string(), z.json()).optional(),
				discountGroup: z.record(z.string(), z.json()).optional(),
				recurringOrderScope: z.record(z.string(), z.json()).optional(),
				participateInBestDealSelection: z.boolean().optional(),
			}),
		}),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			name: z.record(z.string(), z.json()).nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
			isActive: z.boolean().nullish(),
		}),
		(a) => ({
			path: `/cart-discounts`,
			query: { expand: a['expand'] },
			method: 'POST',
			body: a.body,
		}),
	),
	'cartDiscounts.deleteById': operation(
		'Delete /cart-discounts/{ID}',
		'destructive',
		z.strictObject({
			ID: segment,
			version: z.number(),
			expand: z.array(z.string()).optional(),
		}),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			name: z.record(z.string(), z.json()).nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
			isActive: z.boolean().nullish(),
		}),
		(a) => ({
			path: `/cart-discounts/${encodeURIComponent(a['ID'])}`,
			query: { version: a['version'], expand: a['expand'] },
			method: 'DELETE',
		}),
	),
	'cartDiscounts.deleteKeyByKey': operation(
		'Delete /cart-discounts/key={key}',
		'destructive',
		z.strictObject({
			key: segment,
			version: z.number(),
			expand: z.array(z.string()).optional(),
		}),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			name: z.record(z.string(), z.json()).nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
			isActive: z.boolean().nullish(),
		}),
		(a) => ({
			path: `/cart-discounts/key=${encodeURIComponent(a['key'])}`,
			query: { version: a['version'], expand: a['expand'] },
			method: 'DELETE',
		}),
	),
	'cartDiscounts.updateById': operation(
		'Update /cart-discounts/{ID}',
		'destructive',
		z.strictObject({
			ID: segment,
			expand: z.array(z.string()).optional(),
			body: z.strictObject({
				version: z.int(),
				actions: z.array(z.record(z.string(), z.json())),
			}),
		}),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			name: z.record(z.string(), z.json()).nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
			isActive: z.boolean().nullish(),
		}),
		(a) => ({
			path: `/cart-discounts/${encodeURIComponent(a['ID'])}`,
			query: { expand: a['expand'] },
			method: 'POST',
			body: a.body,
		}),
	),
	'cartDiscounts.updateKeyByKey': operation(
		'Update /cart-discounts/key={key}',
		'destructive',
		z.strictObject({
			key: segment,
			expand: z.array(z.string()).optional(),
			body: z.strictObject({
				version: z.int(),
				actions: z.array(z.record(z.string(), z.json())),
			}),
		}),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			name: z.record(z.string(), z.json()).nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
			isActive: z.boolean().nullish(),
		}),
		(a) => ({
			path: `/cart-discounts/key=${encodeURIComponent(a['key'])}`,
			query: { expand: a['expand'] },
			method: 'POST',
			body: a.body,
		}),
	),
	'carts.create': operation(
		'Create /carts',
		'destructive',
		z.strictObject({
			expand: z.array(z.string()).optional(),
			body: z.strictObject({
				currency: z.string(),
				key: z.string().optional(),
				customerId: z.string().optional(),
				customerEmail: z.string().optional(),
				customerGroup: z.record(z.string(), z.json()).optional(),
				anonymousId: z.string().optional(),
				businessUnit: z.record(z.string(), z.json()).optional(),
				store: z.record(z.string(), z.json()).optional(),
				lineItems: z.array(z.record(z.string(), z.json())).optional(),
				customLineItems: z.array(z.record(z.string(), z.json())).optional(),
				taxMode: z
					.enum(['Platform', 'External', 'ExternalAmount', 'Disabled'])
					.optional(),
				externalTaxRateForShippingMethod: z
					.record(z.string(), z.json())
					.optional(),
				priceRoundingMode: z
					.enum(['HalfEven', 'HalfUp', 'HalfDown'])
					.optional(),
				taxRoundingMode: z.enum(['HalfEven', 'HalfUp', 'HalfDown']).optional(),
				taxCalculationMode: z
					.enum(['LineItemLevel', 'UnitPriceLevel'])
					.optional(),
				inventoryMode: z
					.enum(['None', 'TrackOnly', 'ReserveOnOrder', 'ReserveOnCart'])
					.optional(),
				billingAddress: z.record(z.string(), z.json()).optional(),
				shippingAddress: z.record(z.string(), z.json()).optional(),
				shippingMethod: z.record(z.string(), z.json()).optional(),
				shippingRateInput: z.record(z.string(), z.json()).optional(),
				shippingMode: z.enum(['Single', 'Multiple']).optional(),
				customShipping: z.array(z.record(z.string(), z.json())).optional(),
				shipping: z.array(z.record(z.string(), z.json())).optional(),
				itemShippingAddresses: z
					.array(z.record(z.string(), z.json()))
					.optional(),
				discountCodes: z.array(z.string()).optional(),
				directDiscountsIgnoreCartDiscounts: z.boolean().optional(),
				country: z.string().optional(),
				locale: z.string().optional(),
				origin: z
					.enum(['Customer', 'Merchant', 'Quote', 'RecurringOrder'])
					.optional(),
				deleteDaysAfterLastModification: z.int().optional(),
				custom: z.record(z.string(), z.json()).optional(),
				purchaseOrderNumber: z.string().optional(),
			}),
		}),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
			cartState: z.enum(['Active', 'Merged', 'Ordered', 'Frozen']).nullish(),
			totalPrice: z.record(z.string(), z.json()).nullish(),
			customerId: z.string().nullish(),
		}),
		(a) => ({
			path: `/carts`,
			query: { expand: a['expand'] },
			method: 'POST',
			body: a.body,
		}),
	),
	'carts.createReplicate': operation(
		'Create /carts/replicate',
		'destructive',
		z.strictObject({
			body: z.strictObject({
				reference: z.record(z.string(), z.json()),
				key: z.string().optional(),
			}),
		}),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
			cartState: z.enum(['Active', 'Merged', 'Ordered', 'Frozen']).nullish(),
			totalPrice: z.record(z.string(), z.json()).nullish(),
			customerId: z.string().nullish(),
		}),
		(a) => ({ path: `/carts/replicate`, method: 'POST', body: a.body }),
	),
	'carts.deleteById': operation(
		'Delete /carts/{ID}',
		'destructive',
		z.strictObject({
			ID: segment,
			dataErasure: z.boolean().optional(),
			version: z.number(),
			expand: z.array(z.string()).optional(),
		}),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
			cartState: z.enum(['Active', 'Merged', 'Ordered', 'Frozen']).nullish(),
			totalPrice: z.record(z.string(), z.json()).nullish(),
			customerId: z.string().nullish(),
		}),
		(a) => ({
			path: `/carts/${encodeURIComponent(a['ID'])}`,
			query: {
				dataErasure: a['dataErasure'],
				version: a['version'],
				expand: a['expand'],
			},
			method: 'DELETE',
		}),
	),
	'carts.deleteKeyByKey': operation(
		'Delete /carts/key={key}',
		'destructive',
		z.strictObject({
			key: segment,
			dataErasure: z.boolean().optional(),
			version: z.number(),
			expand: z.array(z.string()).optional(),
		}),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
			cartState: z.enum(['Active', 'Merged', 'Ordered', 'Frozen']).nullish(),
			totalPrice: z.record(z.string(), z.json()).nullish(),
			customerId: z.string().nullish(),
		}),
		(a) => ({
			path: `/carts/key=${encodeURIComponent(a['key'])}`,
			query: {
				dataErasure: a['dataErasure'],
				version: a['version'],
				expand: a['expand'],
			},
			method: 'DELETE',
		}),
	),
	'carts.updateById': operation(
		'Update /carts/{ID}',
		'destructive',
		z.strictObject({
			ID: segment,
			expand: z.array(z.string()).optional(),
			body: z.strictObject({
				version: z.int(),
				actions: z.array(z.record(z.string(), z.json())),
			}),
		}),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
			cartState: z.enum(['Active', 'Merged', 'Ordered', 'Frozen']).nullish(),
			totalPrice: z.record(z.string(), z.json()).nullish(),
			customerId: z.string().nullish(),
		}),
		(a) => ({
			path: `/carts/${encodeURIComponent(a['ID'])}`,
			query: { expand: a['expand'] },
			method: 'POST',
			body: a.body,
		}),
	),
	'carts.updateCustomerIdByCustomerIdMerge': operation(
		'Update /carts/customer-id={customerId}/merge',
		'destructive',
		z.strictObject({
			customerId: segment,
			body: z.strictObject({
				anonymousCart: z.record(z.string(), z.json()).optional(),
				mergeMode: z
					.enum(['MergeWithExistingCustomerCart', 'UseAsNewActiveCustomerCart'])
					.optional(),
				updateProductData: z.boolean().optional(),
				anonymousId: z.string().optional(),
			}),
		}),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
			cartState: z.enum(['Active', 'Merged', 'Ordered', 'Frozen']).nullish(),
			totalPrice: z.record(z.string(), z.json()).nullish(),
			customerId: z.string().nullish(),
		}),
		(a) => ({
			path: `/carts/customer-id=${encodeURIComponent(a['customerId'])}/merge`,
			method: 'POST',
			body: a.body,
		}),
	),
	'carts.updateKeyByKey': operation(
		'Update /carts/key={key}',
		'destructive',
		z.strictObject({
			key: segment,
			expand: z.array(z.string()).optional(),
			body: z.strictObject({
				version: z.int(),
				actions: z.array(z.record(z.string(), z.json())),
			}),
		}),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
			cartState: z.enum(['Active', 'Merged', 'Ordered', 'Frozen']).nullish(),
			totalPrice: z.record(z.string(), z.json()).nullish(),
			customerId: z.string().nullish(),
		}),
		(a) => ({
			path: `/carts/key=${encodeURIComponent(a['key'])}`,
			query: { expand: a['expand'] },
			method: 'POST',
			body: a.body,
		}),
	),
	'categories.deleteById': operation(
		'Delete /categories/{ID}',
		'destructive',
		z.strictObject({
			ID: segment,
			version: z.number(),
			expand: z.array(z.string()).optional(),
		}),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			name: z.record(z.string(), z.json()).nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
		}),
		(a) => ({
			path: `/categories/${encodeURIComponent(a['ID'])}`,
			query: { version: a['version'], expand: a['expand'] },
			method: 'DELETE',
		}),
	),
	'categories.deleteKeyByKey': operation(
		'Delete /categories/key={key}',
		'destructive',
		z.strictObject({
			key: segment,
			version: z.number(),
			expand: z.array(z.string()).optional(),
		}),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			name: z.record(z.string(), z.json()).nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
		}),
		(a) => ({
			path: `/categories/key=${encodeURIComponent(a['key'])}`,
			query: { version: a['version'], expand: a['expand'] },
			method: 'DELETE',
		}),
	),
	'categories.updateById': operation(
		'Update /categories/{ID}',
		'destructive',
		z.strictObject({
			ID: segment,
			expand: z.array(z.string()).optional(),
			body: z.strictObject({
				version: z.int(),
				actions: z.array(z.record(z.string(), z.json())),
			}),
		}),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			name: z.record(z.string(), z.json()).nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
		}),
		(a) => ({
			path: `/categories/${encodeURIComponent(a['ID'])}`,
			query: { expand: a['expand'] },
			method: 'POST',
			body: a.body,
		}),
	),
	'categories.updateKeyByKey': operation(
		'Update /categories/key={key}',
		'destructive',
		z.strictObject({
			key: segment,
			expand: z.array(z.string()).optional(),
			body: z.strictObject({
				version: z.int(),
				actions: z.array(z.record(z.string(), z.json())),
			}),
		}),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			name: z.record(z.string(), z.json()).nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
		}),
		(a) => ({
			path: `/categories/key=${encodeURIComponent(a['key'])}`,
			query: { expand: a['expand'] },
			method: 'POST',
			body: a.body,
		}),
	),
	'channels.deleteById': operation(
		'Delete /channels/{ID}',
		'destructive',
		z.strictObject({
			ID: segment,
			version: z.number(),
			expand: z.array(z.string()).optional(),
		}),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			name: z.record(z.string(), z.json()).nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
		}),
		(a) => ({
			path: `/channels/${encodeURIComponent(a['ID'])}`,
			query: { version: a['version'], expand: a['expand'] },
			method: 'DELETE',
		}),
	),
	'channels.deleteKeyByKey': operation(
		'Delete /channels/key={key}',
		'destructive',
		z.strictObject({
			key: segment,
			version: z.number(),
			expand: z.array(z.string()).optional(),
		}),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			name: z.record(z.string(), z.json()).nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
		}),
		(a) => ({
			path: `/channels/key=${encodeURIComponent(a['key'])}`,
			query: { version: a['version'], expand: a['expand'] },
			method: 'DELETE',
		}),
	),
	'channels.updateById': operation(
		'Update /channels/{ID}',
		'destructive',
		z.strictObject({
			ID: segment,
			expand: z.array(z.string()).optional(),
			body: z.strictObject({
				version: z.int(),
				actions: z.array(z.record(z.string(), z.json())),
			}),
		}),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			name: z.record(z.string(), z.json()).nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
		}),
		(a) => ({
			path: `/channels/${encodeURIComponent(a['ID'])}`,
			query: { expand: a['expand'] },
			method: 'POST',
			body: a.body,
		}),
	),
	'channels.updateKeyByKey': operation(
		'Update /channels/key={key}',
		'destructive',
		z.strictObject({
			key: segment,
			expand: z.array(z.string()).optional(),
			body: z.strictObject({
				version: z.int(),
				actions: z.array(z.record(z.string(), z.json())),
			}),
		}),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			name: z.record(z.string(), z.json()).nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
		}),
		(a) => ({
			path: `/channels/key=${encodeURIComponent(a['key'])}`,
			query: { expand: a['expand'] },
			method: 'POST',
			body: a.body,
		}),
	),
	'customObjects.deleteByContainerByKey': operation(
		'Delete /custom-objects/{container}/{key}',
		'destructive',
		z.strictObject({
			container: segment,
			key: segment,
			version: z.number().optional(),
			expand: z.array(z.string()).optional(),
			dataErasure: z.boolean().optional(),
		}),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
		}),
		(a) => ({
			path: `/custom-objects/${encodeURIComponent(a['container'])}/${encodeURIComponent(a['key'])}`,
			query: {
				version: a['version'],
				expand: a['expand'],
				dataErasure: a['dataErasure'],
			},
			method: 'DELETE',
		}),
	),
	'customerGroups.create': operation(
		'Create /customer-groups',
		'destructive',
		z.strictObject({
			expand: z.array(z.string()).optional(),
			body: z.strictObject({
				key: z.string().optional(),
				groupName: z.string(),
				custom: z.record(z.string(), z.json()).optional(),
			}),
		}),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			name: z.string().nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
		}),
		(a) => ({
			path: `/customer-groups`,
			query: { expand: a['expand'] },
			method: 'POST',
			body: a.body,
		}),
	),
	'customerGroups.deleteById': operation(
		'Delete /customer-groups/{ID}',
		'destructive',
		z.strictObject({
			ID: segment,
			version: z.number(),
			expand: z.array(z.string()).optional(),
		}),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			name: z.string().nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
		}),
		(a) => ({
			path: `/customer-groups/${encodeURIComponent(a['ID'])}`,
			query: { version: a['version'], expand: a['expand'] },
			method: 'DELETE',
		}),
	),
	'customerGroups.deleteKeyByKey': operation(
		'Delete /customer-groups/key={key}',
		'destructive',
		z.strictObject({
			key: segment,
			version: z.number(),
			expand: z.array(z.string()).optional(),
		}),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			name: z.string().nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
		}),
		(a) => ({
			path: `/customer-groups/key=${encodeURIComponent(a['key'])}`,
			query: { version: a['version'], expand: a['expand'] },
			method: 'DELETE',
		}),
	),
	'customerGroups.updateById': operation(
		'Update /customer-groups/{ID}',
		'destructive',
		z.strictObject({
			ID: segment,
			expand: z.array(z.string()).optional(),
			body: z.strictObject({
				version: z.int(),
				actions: z.array(z.record(z.string(), z.json())),
			}),
		}),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			name: z.string().nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
		}),
		(a) => ({
			path: `/customer-groups/${encodeURIComponent(a['ID'])}`,
			query: { expand: a['expand'] },
			method: 'POST',
			body: a.body,
		}),
	),
	'customerGroups.updateKeyByKey': operation(
		'Update /customer-groups/key={key}',
		'destructive',
		z.strictObject({
			key: segment,
			expand: z.array(z.string()).optional(),
			body: z.strictObject({
				version: z.int(),
				actions: z.array(z.record(z.string(), z.json())),
			}),
		}),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			name: z.string().nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
		}),
		(a) => ({
			path: `/customer-groups/key=${encodeURIComponent(a['key'])}`,
			query: { expand: a['expand'] },
			method: 'POST',
			body: a.body,
		}),
	),
	'customers.create': operation(
		'Create /customers',
		'destructive',
		z.strictObject({
			expand: z.array(z.string()).optional(),
			body: z.strictObject({
				key: z.string().optional(),
				customerNumber: z.string().optional(),
				externalId: z.string().optional(),
				email: z.string(),
				password: z.string().optional(),
				firstName: z.string().optional(),
				lastName: z.string().optional(),
				middleName: z.string().optional(),
				title: z.string().optional(),
				anonymousCartId: z.string().optional(),
				anonymousCart: z.record(z.string(), z.json()).optional(),
				anonymousId: z.string().optional(),
				dateOfBirth: z.string().optional(),
				companyName: z.string().optional(),
				vatId: z.string().optional(),
				addresses: z.array(z.record(z.string(), z.json())).optional(),
				defaultShippingAddress: z.int().optional(),
				shippingAddresses: z.array(z.int()).optional(),
				defaultBillingAddress: z.int().optional(),
				billingAddresses: z.array(z.int()).optional(),
				isEmailVerified: z.boolean().optional(),
				customerGroup: z.record(z.string(), z.json()).optional(),
				customerGroupAssignments: z
					.array(z.record(z.string(), z.json()))
					.optional(),
				custom: z.record(z.string(), z.json()).optional(),
				locale: z.string().optional(),
				salutation: z.string().optional(),
				stores: z.array(z.record(z.string(), z.json())).optional(),
				authenticationMode: z.enum(['Password', 'ExternalAuth']).optional(),
			}),
		}),
		z.looseObject({
			customer: z.record(z.string(), z.json()),
			cart: z.record(z.string(), z.json()).nullish(),
		}),
		(a) => ({
			path: `/customers`,
			query: { expand: a['expand'] },
			method: 'POST',
			body: a.body,
		}),
	),
	'customers.deleteById': operation(
		'Delete /customers/{ID}',
		'destructive',
		z.strictObject({
			ID: segment,
			dataErasure: z.boolean().optional(),
			version: z.number(),
			expand: z.array(z.string()).optional(),
		}),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
			email: z.string().nullish(),
		}),
		(a) => ({
			path: `/customers/${encodeURIComponent(a['ID'])}`,
			query: {
				dataErasure: a['dataErasure'],
				version: a['version'],
				expand: a['expand'],
			},
			method: 'DELETE',
		}),
	),
	'customers.deleteKeyByKey': operation(
		'Delete /customers/key={key}',
		'destructive',
		z.strictObject({
			key: segment,
			dataErasure: z.boolean().optional(),
			version: z.number(),
			expand: z.array(z.string()).optional(),
		}),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
			email: z.string().nullish(),
		}),
		(a) => ({
			path: `/customers/key=${encodeURIComponent(a['key'])}`,
			query: {
				dataErasure: a['dataErasure'],
				version: a['version'],
				expand: a['expand'],
			},
			method: 'DELETE',
		}),
	),
	'customers.updateById': operation(
		'Update /customers/{ID}',
		'destructive',
		z.strictObject({
			ID: segment,
			expand: z.array(z.string()).optional(),
			body: z.strictObject({
				version: z.int(),
				actions: z.array(z.record(z.string(), z.json())),
			}),
		}),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
			email: z.string().nullish(),
		}),
		(a) => ({
			path: `/customers/${encodeURIComponent(a['ID'])}`,
			query: { expand: a['expand'] },
			method: 'POST',
			body: a.body,
		}),
	),
	'customers.updateKeyByKey': operation(
		'Update /customers/key={key}',
		'destructive',
		z.strictObject({
			key: segment,
			expand: z.array(z.string()).optional(),
			body: z.strictObject({
				version: z.int(),
				actions: z.array(z.record(z.string(), z.json())),
			}),
		}),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
			email: z.string().nullish(),
		}),
		(a) => ({
			path: `/customers/key=${encodeURIComponent(a['key'])}`,
			query: { expand: a['expand'] },
			method: 'POST',
			body: a.body,
		}),
	),
	'discountCodes.create': operation(
		'Create /discount-codes',
		'destructive',
		z.strictObject({
			expand: z.array(z.string()).optional(),
			body: z.strictObject({
				key: z.string().optional(),
				name: z.record(z.string(), z.json()).optional(),
				description: z.record(z.string(), z.json()).optional(),
				code: z.string(),
				cartDiscounts: z.array(z.record(z.string(), z.json())),
				cartPredicate: z.string().optional(),
				isActive: z.boolean().optional(),
				maxApplications: z.int().optional(),
				maxApplicationsPerCustomer: z.int().optional(),
				custom: z.record(z.string(), z.json()).optional(),
				groups: z.array(z.string()).optional(),
				validFrom: z.string().optional(),
				validUntil: z.string().optional(),
			}),
		}),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			name: z.record(z.string(), z.json()).nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
			isActive: z.boolean().nullish(),
		}),
		(a) => ({
			path: `/discount-codes`,
			query: { expand: a['expand'] },
			method: 'POST',
			body: a.body,
		}),
	),
	'discountCodes.deleteById': operation(
		'Delete /discount-codes/{ID}',
		'destructive',
		z.strictObject({
			ID: segment,
			dataErasure: z.boolean().optional(),
			version: z.number(),
			expand: z.array(z.string()).optional(),
		}),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			name: z.record(z.string(), z.json()).nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
			isActive: z.boolean().nullish(),
		}),
		(a) => ({
			path: `/discount-codes/${encodeURIComponent(a['ID'])}`,
			query: {
				dataErasure: a['dataErasure'],
				version: a['version'],
				expand: a['expand'],
			},
			method: 'DELETE',
		}),
	),
	'discountCodes.deleteKeyByKey': operation(
		'Delete /discount-codes/key={key}',
		'destructive',
		z.strictObject({
			key: segment,
			dataErasure: z.boolean().optional(),
			version: z.number(),
			expand: z.array(z.string()).optional(),
		}),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			name: z.record(z.string(), z.json()).nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
			isActive: z.boolean().nullish(),
		}),
		(a) => ({
			path: `/discount-codes/key=${encodeURIComponent(a['key'])}`,
			query: {
				dataErasure: a['dataErasure'],
				version: a['version'],
				expand: a['expand'],
			},
			method: 'DELETE',
		}),
	),
	'discountCodes.updateById': operation(
		'Update /discount-codes/{ID}',
		'destructive',
		z.strictObject({
			ID: segment,
			expand: z.array(z.string()).optional(),
			body: z.strictObject({
				version: z.int(),
				actions: z.array(z.record(z.string(), z.json())),
			}),
		}),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			name: z.record(z.string(), z.json()).nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
			isActive: z.boolean().nullish(),
		}),
		(a) => ({
			path: `/discount-codes/${encodeURIComponent(a['ID'])}`,
			query: { expand: a['expand'] },
			method: 'POST',
			body: a.body,
		}),
	),
	'discountCodes.updateKeyByKey': operation(
		'Update /discount-codes/key={key}',
		'destructive',
		z.strictObject({
			key: segment,
			expand: z.array(z.string()).optional(),
			body: z.strictObject({
				version: z.int(),
				actions: z.array(z.record(z.string(), z.json())),
			}),
		}),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			name: z.record(z.string(), z.json()).nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
			isActive: z.boolean().nullish(),
		}),
		(a) => ({
			path: `/discount-codes/key=${encodeURIComponent(a['key'])}`,
			query: { expand: a['expand'] },
			method: 'POST',
			body: a.body,
		}),
	),
	'discountGroups.create': operation(
		'Create /discount-groups',
		'destructive',
		z.strictObject({
			expand: z.array(z.string()).optional(),
			body: z.strictObject({
				name: z.record(z.string(), z.json()).optional(),
				key: z.string(),
				description: z.record(z.string(), z.json()).optional(),
				sortOrder: z.string(),
				isActive: z.boolean().optional(),
			}),
		}),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			name: z.record(z.string(), z.json()).nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
			isActive: z.boolean().nullish(),
		}),
		(a) => ({
			path: `/discount-groups`,
			query: { expand: a['expand'] },
			method: 'POST',
			body: a.body,
		}),
	),
	'discountGroups.deleteById': operation(
		'Delete /discount-groups/{ID}',
		'destructive',
		z.strictObject({
			ID: segment,
			version: z.number(),
			expand: z.array(z.string()).optional(),
		}),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			name: z.record(z.string(), z.json()).nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
			isActive: z.boolean().nullish(),
		}),
		(a) => ({
			path: `/discount-groups/${encodeURIComponent(a['ID'])}`,
			query: { version: a['version'], expand: a['expand'] },
			method: 'DELETE',
		}),
	),
	'discountGroups.deleteKeyByKey': operation(
		'Delete /discount-groups/key={key}',
		'destructive',
		z.strictObject({
			key: segment,
			version: z.number(),
			expand: z.array(z.string()).optional(),
		}),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			name: z.record(z.string(), z.json()).nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
			isActive: z.boolean().nullish(),
		}),
		(a) => ({
			path: `/discount-groups/key=${encodeURIComponent(a['key'])}`,
			query: { version: a['version'], expand: a['expand'] },
			method: 'DELETE',
		}),
	),
	'discountGroups.updateById': operation(
		'Update /discount-groups/{ID}',
		'destructive',
		z.strictObject({
			ID: segment,
			expand: z.array(z.string()).optional(),
			body: z.strictObject({
				version: z.int(),
				actions: z.array(z.record(z.string(), z.json())),
			}),
		}),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			name: z.record(z.string(), z.json()).nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
			isActive: z.boolean().nullish(),
		}),
		(a) => ({
			path: `/discount-groups/${encodeURIComponent(a['ID'])}`,
			query: { expand: a['expand'] },
			method: 'POST',
			body: a.body,
		}),
	),
	'discountGroups.updateKeyByKey': operation(
		'Update /discount-groups/key={key}',
		'destructive',
		z.strictObject({
			key: segment,
			expand: z.array(z.string()).optional(),
			body: z.strictObject({
				version: z.int(),
				actions: z.array(z.record(z.string(), z.json())),
			}),
		}),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			name: z.record(z.string(), z.json()).nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
			isActive: z.boolean().nullish(),
		}),
		(a) => ({
			path: `/discount-groups/key=${encodeURIComponent(a['key'])}`,
			query: { expand: a['expand'] },
			method: 'POST',
			body: a.body,
		}),
	),
	'inStore.deleteKeyByStoreKeyBusinessUnitsById': operation(
		'Delete /in-store/key={storeKey}/business-units/{ID}',
		'destructive',
		z.strictObject({
			storeKey: segment,
			ID: segment,
			dataErasure: z.boolean().optional(),
			version: z.number(),
			expand: z.array(z.string()).optional(),
		}),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			name: z.string().nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
		}),
		(a) => ({
			path: `/in-store/key=${encodeURIComponent(a['storeKey'])}/business-units/${encodeURIComponent(a['ID'])}`,
			query: {
				dataErasure: a['dataErasure'],
				version: a['version'],
				expand: a['expand'],
			},
			method: 'DELETE',
		}),
	),
	'inStore.deleteKeyByStoreKeyBusinessUnitsKeyByKey': operation(
		'Delete /in-store/key={storeKey}/business-units/key={key}',
		'destructive',
		z.strictObject({
			storeKey: segment,
			key: segment,
			dataErasure: z.boolean().optional(),
			version: z.number(),
			expand: z.array(z.string()).optional(),
		}),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			name: z.string().nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
		}),
		(a) => ({
			path: `/in-store/key=${encodeURIComponent(a['storeKey'])}/business-units/key=${encodeURIComponent(a['key'])}`,
			query: {
				dataErasure: a['dataErasure'],
				version: a['version'],
				expand: a['expand'],
			},
			method: 'DELETE',
		}),
	),
	'inStore.deleteKeyByStoreKeyCartDiscountsById': operation(
		'Delete /in-store/key={storeKey}/cart-discounts/{ID}',
		'destructive',
		z.strictObject({
			storeKey: segment,
			ID: segment,
			version: z.number(),
			expand: z.array(z.string()).optional(),
		}),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			name: z.record(z.string(), z.json()).nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
			isActive: z.boolean().nullish(),
		}),
		(a) => ({
			path: `/in-store/key=${encodeURIComponent(a['storeKey'])}/cart-discounts/${encodeURIComponent(a['ID'])}`,
			query: { version: a['version'], expand: a['expand'] },
			method: 'DELETE',
		}),
	),
	'inStore.deleteKeyByStoreKeyCartDiscountsKeyByKey': operation(
		'Delete /in-store/key={storeKey}/cart-discounts/key={key}',
		'destructive',
		z.strictObject({
			storeKey: segment,
			key: segment,
			version: z.number(),
			expand: z.array(z.string()).optional(),
		}),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			name: z.record(z.string(), z.json()).nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
			isActive: z.boolean().nullish(),
		}),
		(a) => ({
			path: `/in-store/key=${encodeURIComponent(a['storeKey'])}/cart-discounts/key=${encodeURIComponent(a['key'])}`,
			query: { version: a['version'], expand: a['expand'] },
			method: 'DELETE',
		}),
	),
	'inStore.deleteKeyByStoreKeyCartsById': operation(
		'Delete /in-store/key={storeKey}/carts/{ID}',
		'destructive',
		z.strictObject({
			storeKey: segment,
			ID: segment,
			dataErasure: z.boolean().optional(),
			version: z.number(),
			expand: z.array(z.string()).optional(),
		}),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
			cartState: z.enum(['Active', 'Merged', 'Ordered', 'Frozen']).nullish(),
			totalPrice: z.record(z.string(), z.json()).nullish(),
			customerId: z.string().nullish(),
		}),
		(a) => ({
			path: `/in-store/key=${encodeURIComponent(a['storeKey'])}/carts/${encodeURIComponent(a['ID'])}`,
			query: {
				dataErasure: a['dataErasure'],
				version: a['version'],
				expand: a['expand'],
			},
			method: 'DELETE',
		}),
	),
	'inStore.deleteKeyByStoreKeyCartsKeyByKey': operation(
		'Delete /in-store/key={storeKey}/carts/key={key}',
		'destructive',
		z.strictObject({
			storeKey: segment,
			key: segment,
			dataErasure: z.boolean().optional(),
			version: z.number(),
			expand: z.array(z.string()).optional(),
		}),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
			cartState: z.enum(['Active', 'Merged', 'Ordered', 'Frozen']).nullish(),
			totalPrice: z.record(z.string(), z.json()).nullish(),
			customerId: z.string().nullish(),
		}),
		(a) => ({
			path: `/in-store/key=${encodeURIComponent(a['storeKey'])}/carts/key=${encodeURIComponent(a['key'])}`,
			query: {
				dataErasure: a['dataErasure'],
				version: a['version'],
				expand: a['expand'],
			},
			method: 'DELETE',
		}),
	),
	'inStore.deleteKeyByStoreKeyCategoriesById': operation(
		'Delete /in-store/key={storeKey}/categories/{ID}',
		'destructive',
		z.strictObject({
			storeKey: segment,
			ID: segment,
			version: z.number(),
			expand: z.array(z.string()).optional(),
		}),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			name: z.record(z.string(), z.json()).nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
		}),
		(a) => ({
			path: `/in-store/key=${encodeURIComponent(a['storeKey'])}/categories/${encodeURIComponent(a['ID'])}`,
			query: { version: a['version'], expand: a['expand'] },
			method: 'DELETE',
		}),
	),
	'inStore.deleteKeyByStoreKeyCategoriesKeyByKey': operation(
		'Delete /in-store/key={storeKey}/categories/key={key}',
		'destructive',
		z.strictObject({
			storeKey: segment,
			key: segment,
			version: z.number(),
			expand: z.array(z.string()).optional(),
		}),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			name: z.record(z.string(), z.json()).nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
		}),
		(a) => ({
			path: `/in-store/key=${encodeURIComponent(a['storeKey'])}/categories/key=${encodeURIComponent(a['key'])}`,
			query: { version: a['version'], expand: a['expand'] },
			method: 'DELETE',
		}),
	),
	'inStore.deleteKeyByStoreKeyCustomersById': operation(
		'Delete /in-store/key={storeKey}/customers/{ID}',
		'destructive',
		z.strictObject({
			storeKey: segment,
			ID: segment,
			dataErasure: z.boolean().optional(),
			version: z.number(),
			expand: z.array(z.string()).optional(),
		}),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
			email: z.string().nullish(),
		}),
		(a) => ({
			path: `/in-store/key=${encodeURIComponent(a['storeKey'])}/customers/${encodeURIComponent(a['ID'])}`,
			query: {
				dataErasure: a['dataErasure'],
				version: a['version'],
				expand: a['expand'],
			},
			method: 'DELETE',
		}),
	),
	'inStore.deleteKeyByStoreKeyCustomersKeyByKey': operation(
		'Delete /in-store/key={storeKey}/customers/key={key}',
		'destructive',
		z.strictObject({
			storeKey: segment,
			key: segment,
			dataErasure: z.boolean().optional(),
			version: z.number(),
			expand: z.array(z.string()).optional(),
		}),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
			email: z.string().nullish(),
		}),
		(a) => ({
			path: `/in-store/key=${encodeURIComponent(a['storeKey'])}/customers/key=${encodeURIComponent(a['key'])}`,
			query: {
				dataErasure: a['dataErasure'],
				version: a['version'],
				expand: a['expand'],
			},
			method: 'DELETE',
		}),
	),
	'inStore.deleteKeyByStoreKeyOrdersById': operation(
		'Delete /in-store/key={storeKey}/orders/{ID}',
		'destructive',
		z.strictObject({
			storeKey: segment,
			ID: segment,
			dataErasure: z.boolean().optional(),
			version: z.number(),
			expand: z.array(z.string()).optional(),
		}),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
			orderNumber: z.string().nullish(),
			orderState: z
				.enum(['Open', 'Confirmed', 'Complete', 'Cancelled'])
				.nullish(),
			paymentState: z
				.enum(['BalanceDue', 'Failed', 'Pending', 'CreditOwed', 'Paid'])
				.nullish(),
			totalPrice: z.record(z.string(), z.json()).nullish(),
			customerId: z.string().nullish(),
		}),
		(a) => ({
			path: `/in-store/key=${encodeURIComponent(a['storeKey'])}/orders/${encodeURIComponent(a['ID'])}`,
			query: {
				dataErasure: a['dataErasure'],
				version: a['version'],
				expand: a['expand'],
			},
			method: 'DELETE',
		}),
	),
	'inStore.deleteKeyByStoreKeyOrdersOrderNumberByOrderNumber': operation(
		'Delete /in-store/key={storeKey}/orders/order-number={orderNumber}',
		'destructive',
		z.strictObject({
			storeKey: segment,
			orderNumber: segment,
			dataErasure: z.boolean().optional(),
			version: z.number(),
			expand: z.array(z.string()).optional(),
		}),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
			orderNumber: z.string().nullish(),
			orderState: z
				.enum(['Open', 'Confirmed', 'Complete', 'Cancelled'])
				.nullish(),
			paymentState: z
				.enum(['BalanceDue', 'Failed', 'Pending', 'CreditOwed', 'Paid'])
				.nullish(),
			totalPrice: z.record(z.string(), z.json()).nullish(),
			customerId: z.string().nullish(),
		}),
		(a) => ({
			path: `/in-store/key=${encodeURIComponent(a['storeKey'])}/orders/order-number=${encodeURIComponent(a['orderNumber'])}`,
			query: {
				dataErasure: a['dataErasure'],
				version: a['version'],
				expand: a['expand'],
			},
			method: 'DELETE',
		}),
	),
	'inStore.deleteKeyByStoreKeyProductsByProductIDProductTailoring': operation(
		'Delete /in-store/key={storeKey}/products/{productID}/product-tailoring',
		'destructive',
		z.strictObject({
			storeKey: segment,
			productID: segment,
			version: z.number(),
			expand: z.array(z.string()).optional(),
		}),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
			published: z.boolean().nullish(),
		}),
		(a) => ({
			path: `/in-store/key=${encodeURIComponent(a['storeKey'])}/products/${encodeURIComponent(a['productID'])}/product-tailoring`,
			query: { version: a['version'], expand: a['expand'] },
			method: 'DELETE',
		}),
	),
	'inStore.deleteKeyByStoreKeyProductsKeyByProductKeyProductTailoring':
		operation(
			'Delete /in-store/key={storeKey}/products/key={productKey}/product-tailoring',
			'destructive',
			z.strictObject({
				storeKey: segment,
				productKey: segment,
				version: z.number(),
				expand: z.array(z.string()).optional(),
			}),
			z.looseObject({
				id: z.string(),
				version: z.int().nullish(),
				key: z.string().nullish(),
				createdAt: z.string().nullish(),
				lastModifiedAt: z.string().nullish(),
				published: z.boolean().nullish(),
			}),
			(a) => ({
				path: `/in-store/key=${encodeURIComponent(a['storeKey'])}/products/key=${encodeURIComponent(a['productKey'])}/product-tailoring`,
				query: { version: a['version'], expand: a['expand'] },
				method: 'DELETE',
			}),
		),
	'inStore.deleteKeyByStoreKeyQuoteRequestsById': operation(
		'Delete /in-store/key={storeKey}/quote-requests/{ID}',
		'destructive',
		z.strictObject({
			storeKey: segment,
			ID: segment,
			dataErasure: z.boolean().optional(),
			version: z.number(),
			expand: z.array(z.string()).optional(),
		}),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
			totalPrice: z.record(z.string(), z.json()).nullish(),
		}),
		(a) => ({
			path: `/in-store/key=${encodeURIComponent(a['storeKey'])}/quote-requests/${encodeURIComponent(a['ID'])}`,
			query: {
				dataErasure: a['dataErasure'],
				version: a['version'],
				expand: a['expand'],
			},
			method: 'DELETE',
		}),
	),
	'inStore.deleteKeyByStoreKeyQuoteRequestsKeyByKey': operation(
		'Delete /in-store/key={storeKey}/quote-requests/key={key}',
		'destructive',
		z.strictObject({
			storeKey: segment,
			key: segment,
			dataErasure: z.boolean().optional(),
			version: z.number(),
			expand: z.array(z.string()).optional(),
		}),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
			totalPrice: z.record(z.string(), z.json()).nullish(),
		}),
		(a) => ({
			path: `/in-store/key=${encodeURIComponent(a['storeKey'])}/quote-requests/key=${encodeURIComponent(a['key'])}`,
			query: {
				dataErasure: a['dataErasure'],
				version: a['version'],
				expand: a['expand'],
			},
			method: 'DELETE',
		}),
	),
	'inStore.deleteKeyByStoreKeyQuotesById': operation(
		'Delete /in-store/key={storeKey}/quotes/{ID}',
		'destructive',
		z.strictObject({
			storeKey: segment,
			ID: segment,
			dataErasure: z.boolean().optional(),
			version: z.number(),
			expand: z.array(z.string()).optional(),
		}),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
			totalPrice: z.record(z.string(), z.json()).nullish(),
		}),
		(a) => ({
			path: `/in-store/key=${encodeURIComponent(a['storeKey'])}/quotes/${encodeURIComponent(a['ID'])}`,
			query: {
				dataErasure: a['dataErasure'],
				version: a['version'],
				expand: a['expand'],
			},
			method: 'DELETE',
		}),
	),
	'inStore.deleteKeyByStoreKeyQuotesKeyByKey': operation(
		'Delete /in-store/key={storeKey}/quotes/key={key}',
		'destructive',
		z.strictObject({
			storeKey: segment,
			key: segment,
			dataErasure: z.boolean().optional(),
			version: z.number(),
			expand: z.array(z.string()).optional(),
		}),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
			totalPrice: z.record(z.string(), z.json()).nullish(),
		}),
		(a) => ({
			path: `/in-store/key=${encodeURIComponent(a['storeKey'])}/quotes/key=${encodeURIComponent(a['key'])}`,
			query: {
				dataErasure: a['dataErasure'],
				version: a['version'],
				expand: a['expand'],
			},
			method: 'DELETE',
		}),
	),
	'inStore.deleteKeyByStoreKeyShoppingListsById': operation(
		'Delete /in-store/key={storeKey}/shopping-lists/{ID}',
		'destructive',
		z.strictObject({
			storeKey: segment,
			ID: segment,
			expand: z.array(z.string()).optional(),
			dataErasure: z.boolean().optional(),
			version: z.number(),
		}),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			name: z.record(z.string(), z.json()).nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
		}),
		(a) => ({
			path: `/in-store/key=${encodeURIComponent(a['storeKey'])}/shopping-lists/${encodeURIComponent(a['ID'])}`,
			query: {
				expand: a['expand'],
				dataErasure: a['dataErasure'],
				version: a['version'],
			},
			method: 'DELETE',
		}),
	),
	'inStore.deleteKeyByStoreKeyShoppingListsKeyByKey': operation(
		'Delete /in-store/key={storeKey}/shopping-lists/key={key}',
		'destructive',
		z.strictObject({
			storeKey: segment,
			key: segment,
			expand: z.array(z.string()).optional(),
			dataErasure: z.boolean().optional(),
			version: z.number(),
		}),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			name: z.record(z.string(), z.json()).nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
		}),
		(a) => ({
			path: `/in-store/key=${encodeURIComponent(a['storeKey'])}/shopping-lists/key=${encodeURIComponent(a['key'])}`,
			query: {
				expand: a['expand'],
				dataErasure: a['dataErasure'],
				version: a['version'],
			},
			method: 'DELETE',
		}),
	),
	'inStore.deleteKeyByStoreKeyStagedQuotesById': operation(
		'Delete /in-store/key={storeKey}/staged-quotes/{ID}',
		'destructive',
		z.strictObject({
			storeKey: segment,
			ID: segment,
			dataErasure: z.boolean().optional(),
			version: z.number(),
			expand: z.array(z.string()).optional(),
		}),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
		}),
		(a) => ({
			path: `/in-store/key=${encodeURIComponent(a['storeKey'])}/staged-quotes/${encodeURIComponent(a['ID'])}`,
			query: {
				dataErasure: a['dataErasure'],
				version: a['version'],
				expand: a['expand'],
			},
			method: 'DELETE',
		}),
	),
	'inStore.deleteKeyByStoreKeyStagedQuotesKeyByKey': operation(
		'Delete /in-store/key={storeKey}/staged-quotes/key={key}',
		'destructive',
		z.strictObject({
			storeKey: segment,
			key: segment,
			dataErasure: z.boolean().optional(),
			version: z.number(),
			expand: z.array(z.string()).optional(),
		}),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
		}),
		(a) => ({
			path: `/in-store/key=${encodeURIComponent(a['storeKey'])}/staged-quotes/key=${encodeURIComponent(a['key'])}`,
			query: {
				dataErasure: a['dataErasure'],
				version: a['version'],
				expand: a['expand'],
			},
			method: 'DELETE',
		}),
	),
	'inStore.updateKeyByStoreKeyBusinessUnits': operation(
		'Update /in-store/key={storeKey}/business-units',
		'destructive',
		z.strictObject({
			storeKey: segment,
			expand: z.array(z.string()).optional(),
			body: z.strictObject({
				key: z.string(),
				status: z.enum(['Active', 'Inactive']).optional(),
				stores: z.array(z.record(z.string(), z.json())).optional(),
				storeMode: z.enum(['Explicit', 'FromParent']).optional(),
				unitType: z.enum(['Company', 'Division']),
				parentUnit: z
					.strictObject({
						typeId: z.literal('business-unit'),
						id: z.string().optional(),
						key: z.string().optional(),
					})
					.optional(),
				name: z.string(),
				contactEmail: z.string().optional(),
				associateMode: z.enum(['Explicit', 'ExplicitAndFromParent']).optional(),
				associates: z.array(z.record(z.string(), z.json())).optional(),
				approvalRuleMode: z
					.enum(['Explicit', 'ExplicitAndFromParent'])
					.optional(),
				addresses: z.array(z.record(z.string(), z.json())).optional(),
				shippingAddresses: z.array(z.int()).optional(),
				defaultShippingAddress: z.int().optional(),
				billingAddresses: z.array(z.int()).optional(),
				defaultBillingAddress: z.int().optional(),
				custom: z.record(z.string(), z.json()).optional(),
				customerGroupAssignments: z
					.array(z.record(z.string(), z.json()))
					.optional(),
			}),
		}),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			name: z.string().nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
		}),
		(a) => ({
			path: `/in-store/key=${encodeURIComponent(a['storeKey'])}/business-units`,
			query: { expand: a['expand'] },
			method: 'POST',
			body: a.body,
		}),
	),
	'inStore.updateKeyByStoreKeyBusinessUnitsById': operation(
		'Update /in-store/key={storeKey}/business-units/{ID}',
		'destructive',
		z.strictObject({
			storeKey: segment,
			ID: segment,
			expand: z.array(z.string()).optional(),
			body: z.strictObject({
				version: z.int(),
				actions: z.array(z.record(z.string(), z.json())),
			}),
		}),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			name: z.string().nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
		}),
		(a) => ({
			path: `/in-store/key=${encodeURIComponent(a['storeKey'])}/business-units/${encodeURIComponent(a['ID'])}`,
			query: { expand: a['expand'] },
			method: 'POST',
			body: a.body,
		}),
	),
	'inStore.updateKeyByStoreKeyBusinessUnitsKeyByKey': operation(
		'Update /in-store/key={storeKey}/business-units/key={key}',
		'destructive',
		z.strictObject({
			storeKey: segment,
			key: segment,
			expand: z.array(z.string()).optional(),
			body: z.strictObject({
				version: z.int(),
				actions: z.array(z.record(z.string(), z.json())),
			}),
		}),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			name: z.string().nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
		}),
		(a) => ({
			path: `/in-store/key=${encodeURIComponent(a['storeKey'])}/business-units/key=${encodeURIComponent(a['key'])}`,
			query: { expand: a['expand'] },
			method: 'POST',
			body: a.body,
		}),
	),
	'inStore.updateKeyByStoreKeyCartDiscounts': operation(
		'Update /in-store/key={storeKey}/cart-discounts',
		'destructive',
		z.strictObject({
			storeKey: segment,
			expand: z.array(z.string()).optional(),
			body: z.strictObject({
				name: z.record(z.string(), z.json()),
				key: z.string().optional(),
				description: z.record(z.string(), z.json()).optional(),
				value: z.record(z.string(), z.json()),
				cartPredicate: z.string(),
				target: z.record(z.string(), z.json()).optional(),
				sortOrder: z.string().optional(),
				stores: z.array(z.record(z.string(), z.json())).optional(),
				isActive: z.boolean().optional(),
				validFrom: z.string().optional(),
				validUntil: z.string().optional(),
				requiresDiscountCode: z.boolean().optional(),
				stackingMode: z.enum(['Stacking', 'StopAfterThisDiscount']).optional(),
				custom: z.record(z.string(), z.json()).optional(),
				discountGroup: z.record(z.string(), z.json()).optional(),
				recurringOrderScope: z.record(z.string(), z.json()).optional(),
				participateInBestDealSelection: z.boolean().optional(),
			}),
		}),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			name: z.record(z.string(), z.json()).nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
			isActive: z.boolean().nullish(),
		}),
		(a) => ({
			path: `/in-store/key=${encodeURIComponent(a['storeKey'])}/cart-discounts`,
			query: { expand: a['expand'] },
			method: 'POST',
			body: a.body,
		}),
	),
	'inStore.updateKeyByStoreKeyCartDiscountsById': operation(
		'Update /in-store/key={storeKey}/cart-discounts/{ID}',
		'destructive',
		z.strictObject({
			storeKey: segment,
			ID: segment,
			expand: z.array(z.string()).optional(),
			body: z.strictObject({
				version: z.int(),
				actions: z.array(z.record(z.string(), z.json())),
			}),
		}),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			name: z.record(z.string(), z.json()).nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
			isActive: z.boolean().nullish(),
		}),
		(a) => ({
			path: `/in-store/key=${encodeURIComponent(a['storeKey'])}/cart-discounts/${encodeURIComponent(a['ID'])}`,
			query: { expand: a['expand'] },
			method: 'POST',
			body: a.body,
		}),
	),
	'inStore.updateKeyByStoreKeyCartDiscountsKeyByKey': operation(
		'Update /in-store/key={storeKey}/cart-discounts/key={key}',
		'destructive',
		z.strictObject({
			storeKey: segment,
			key: segment,
			expand: z.array(z.string()).optional(),
			body: z.strictObject({
				version: z.int(),
				actions: z.array(z.record(z.string(), z.json())),
			}),
		}),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			name: z.record(z.string(), z.json()).nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
			isActive: z.boolean().nullish(),
		}),
		(a) => ({
			path: `/in-store/key=${encodeURIComponent(a['storeKey'])}/cart-discounts/key=${encodeURIComponent(a['key'])}`,
			query: { expand: a['expand'] },
			method: 'POST',
			body: a.body,
		}),
	),
	'inStore.updateKeyByStoreKeyCarts': operation(
		'Update /in-store/key={storeKey}/carts',
		'destructive',
		z.strictObject({
			storeKey: segment,
			expand: z.array(z.string()).optional(),
			body: z.strictObject({
				currency: z.string(),
				key: z.string().optional(),
				customerId: z.string().optional(),
				customerEmail: z.string().optional(),
				customerGroup: z.record(z.string(), z.json()).optional(),
				anonymousId: z.string().optional(),
				businessUnit: z.record(z.string(), z.json()).optional(),
				store: z.record(z.string(), z.json()).optional(),
				lineItems: z.array(z.record(z.string(), z.json())).optional(),
				customLineItems: z.array(z.record(z.string(), z.json())).optional(),
				taxMode: z
					.enum(['Platform', 'External', 'ExternalAmount', 'Disabled'])
					.optional(),
				externalTaxRateForShippingMethod: z
					.record(z.string(), z.json())
					.optional(),
				priceRoundingMode: z
					.enum(['HalfEven', 'HalfUp', 'HalfDown'])
					.optional(),
				taxRoundingMode: z.enum(['HalfEven', 'HalfUp', 'HalfDown']).optional(),
				taxCalculationMode: z
					.enum(['LineItemLevel', 'UnitPriceLevel'])
					.optional(),
				inventoryMode: z
					.enum(['None', 'TrackOnly', 'ReserveOnOrder', 'ReserveOnCart'])
					.optional(),
				billingAddress: z.record(z.string(), z.json()).optional(),
				shippingAddress: z.record(z.string(), z.json()).optional(),
				shippingMethod: z.record(z.string(), z.json()).optional(),
				shippingRateInput: z.record(z.string(), z.json()).optional(),
				shippingMode: z.enum(['Single', 'Multiple']).optional(),
				customShipping: z.array(z.record(z.string(), z.json())).optional(),
				shipping: z.array(z.record(z.string(), z.json())).optional(),
				itemShippingAddresses: z
					.array(z.record(z.string(), z.json()))
					.optional(),
				discountCodes: z.array(z.string()).optional(),
				directDiscountsIgnoreCartDiscounts: z.boolean().optional(),
				country: z.string().optional(),
				locale: z.string().optional(),
				origin: z
					.enum(['Customer', 'Merchant', 'Quote', 'RecurringOrder'])
					.optional(),
				deleteDaysAfterLastModification: z.int().optional(),
				custom: z.record(z.string(), z.json()).optional(),
				purchaseOrderNumber: z.string().optional(),
			}),
		}),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
			cartState: z.enum(['Active', 'Merged', 'Ordered', 'Frozen']).nullish(),
			totalPrice: z.record(z.string(), z.json()).nullish(),
			customerId: z.string().nullish(),
		}),
		(a) => ({
			path: `/in-store/key=${encodeURIComponent(a['storeKey'])}/carts`,
			query: { expand: a['expand'] },
			method: 'POST',
			body: a.body,
		}),
	),
	'inStore.updateKeyByStoreKeyCartsById': operation(
		'Update /in-store/key={storeKey}/carts/{ID}',
		'destructive',
		z.strictObject({
			storeKey: segment,
			ID: segment,
			expand: z.array(z.string()).optional(),
			body: z.strictObject({
				version: z.int(),
				actions: z.array(z.record(z.string(), z.json())),
			}),
		}),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
			cartState: z.enum(['Active', 'Merged', 'Ordered', 'Frozen']).nullish(),
			totalPrice: z.record(z.string(), z.json()).nullish(),
			customerId: z.string().nullish(),
		}),
		(a) => ({
			path: `/in-store/key=${encodeURIComponent(a['storeKey'])}/carts/${encodeURIComponent(a['ID'])}`,
			query: { expand: a['expand'] },
			method: 'POST',
			body: a.body,
		}),
	),
	'inStore.updateKeyByStoreKeyCartsCustomerIdByCustomerIdMerge': operation(
		'Update /in-store/key={storeKey}/carts/customer-id={customerId}/merge',
		'destructive',
		z.strictObject({
			storeKey: segment,
			customerId: segment,
			body: z.strictObject({
				anonymousCart: z.record(z.string(), z.json()).optional(),
				mergeMode: z
					.enum(['MergeWithExistingCustomerCart', 'UseAsNewActiveCustomerCart'])
					.optional(),
				updateProductData: z.boolean().optional(),
				anonymousId: z.string().optional(),
			}),
		}),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
			cartState: z.enum(['Active', 'Merged', 'Ordered', 'Frozen']).nullish(),
			totalPrice: z.record(z.string(), z.json()).nullish(),
			customerId: z.string().nullish(),
		}),
		(a) => ({
			path: `/in-store/key=${encodeURIComponent(a['storeKey'])}/carts/customer-id=${encodeURIComponent(a['customerId'])}/merge`,
			method: 'POST',
			body: a.body,
		}),
	),
	'inStore.updateKeyByStoreKeyCartsKeyByKey': operation(
		'Update /in-store/key={storeKey}/carts/key={key}',
		'destructive',
		z.strictObject({
			storeKey: segment,
			key: segment,
			expand: z.array(z.string()).optional(),
			body: z.strictObject({
				version: z.int(),
				actions: z.array(z.record(z.string(), z.json())),
			}),
		}),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
			cartState: z.enum(['Active', 'Merged', 'Ordered', 'Frozen']).nullish(),
			totalPrice: z.record(z.string(), z.json()).nullish(),
			customerId: z.string().nullish(),
		}),
		(a) => ({
			path: `/in-store/key=${encodeURIComponent(a['storeKey'])}/carts/key=${encodeURIComponent(a['key'])}`,
			query: { expand: a['expand'] },
			method: 'POST',
			body: a.body,
		}),
	),
	'inStore.updateKeyByStoreKeyCartsReplicate': operation(
		'Update /in-store/key={storeKey}/carts/replicate',
		'destructive',
		z.strictObject({
			storeKey: segment,
			body: z.strictObject({
				reference: z.record(z.string(), z.json()),
				key: z.string().optional(),
			}),
		}),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
			cartState: z.enum(['Active', 'Merged', 'Ordered', 'Frozen']).nullish(),
			totalPrice: z.record(z.string(), z.json()).nullish(),
			customerId: z.string().nullish(),
		}),
		(a) => ({
			path: `/in-store/key=${encodeURIComponent(a['storeKey'])}/carts/replicate`,
			method: 'POST',
			body: a.body,
		}),
	),
	'inStore.updateKeyByStoreKeyCategories': operation(
		'Update /in-store/key={storeKey}/categories',
		'destructive',
		z.strictObject({
			storeKey: segment,
			expand: z.array(z.string()).optional(),
			body: z.strictObject({
				name: z.record(z.string(), z.json()),
				slug: z.record(z.string(), z.json()),
				description: z.record(z.string(), z.json()).optional(),
				parent: z.record(z.string(), z.json()).optional(),
				orderHint: z.string().optional(),
				externalId: z.string().optional(),
				metaTitle: z.record(z.string(), z.json()).optional(),
				metaDescription: z.record(z.string(), z.json()).optional(),
				metaKeywords: z.record(z.string(), z.json()).optional(),
				custom: z.record(z.string(), z.json()).optional(),
				assets: z.array(z.record(z.string(), z.json())).optional(),
				key: z.string().optional(),
				stores: z.array(z.record(z.string(), z.json())).optional(),
			}),
		}),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			name: z.record(z.string(), z.json()).nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
		}),
		(a) => ({
			path: `/in-store/key=${encodeURIComponent(a['storeKey'])}/categories`,
			query: { expand: a['expand'] },
			method: 'POST',
			body: a.body,
		}),
	),
	'inStore.updateKeyByStoreKeyCategoriesById': operation(
		'Update /in-store/key={storeKey}/categories/{ID}',
		'destructive',
		z.strictObject({
			storeKey: segment,
			ID: segment,
			expand: z.array(z.string()).optional(),
			body: z.strictObject({
				version: z.int(),
				actions: z.array(z.record(z.string(), z.json())),
			}),
		}),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			name: z.record(z.string(), z.json()).nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
		}),
		(a) => ({
			path: `/in-store/key=${encodeURIComponent(a['storeKey'])}/categories/${encodeURIComponent(a['ID'])}`,
			query: { expand: a['expand'] },
			method: 'POST',
			body: a.body,
		}),
	),
	'inStore.updateKeyByStoreKeyCategoriesKeyByKey': operation(
		'Update /in-store/key={storeKey}/categories/key={key}',
		'destructive',
		z.strictObject({
			storeKey: segment,
			key: segment,
			expand: z.array(z.string()).optional(),
			body: z.strictObject({
				version: z.int(),
				actions: z.array(z.record(z.string(), z.json())),
			}),
		}),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			name: z.record(z.string(), z.json()).nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
		}),
		(a) => ({
			path: `/in-store/key=${encodeURIComponent(a['storeKey'])}/categories/key=${encodeURIComponent(a['key'])}`,
			query: { expand: a['expand'] },
			method: 'POST',
			body: a.body,
		}),
	),
	'inStore.updateKeyByStoreKeyCustomers': operation(
		'Update /in-store/key={storeKey}/customers',
		'destructive',
		z.strictObject({
			storeKey: segment,
			expand: z.array(z.string()).optional(),
			body: z.strictObject({
				key: z.string().optional(),
				customerNumber: z.string().optional(),
				externalId: z.string().optional(),
				email: z.string(),
				password: z.string().optional(),
				firstName: z.string().optional(),
				lastName: z.string().optional(),
				middleName: z.string().optional(),
				title: z.string().optional(),
				anonymousCartId: z.string().optional(),
				anonymousCart: z.record(z.string(), z.json()).optional(),
				anonymousId: z.string().optional(),
				dateOfBirth: z.string().optional(),
				companyName: z.string().optional(),
				vatId: z.string().optional(),
				addresses: z.array(z.record(z.string(), z.json())).optional(),
				defaultShippingAddress: z.int().optional(),
				shippingAddresses: z.array(z.int()).optional(),
				defaultBillingAddress: z.int().optional(),
				billingAddresses: z.array(z.int()).optional(),
				isEmailVerified: z.boolean().optional(),
				customerGroup: z.record(z.string(), z.json()).optional(),
				customerGroupAssignments: z
					.array(z.record(z.string(), z.json()))
					.optional(),
				custom: z.record(z.string(), z.json()).optional(),
				locale: z.string().optional(),
				salutation: z.string().optional(),
				stores: z.array(z.record(z.string(), z.json())).optional(),
				authenticationMode: z.enum(['Password', 'ExternalAuth']).optional(),
			}),
		}),
		z.looseObject({
			customer: z.record(z.string(), z.json()),
			cart: z.record(z.string(), z.json()).nullish(),
		}),
		(a) => ({
			path: `/in-store/key=${encodeURIComponent(a['storeKey'])}/customers`,
			query: { expand: a['expand'] },
			method: 'POST',
			body: a.body,
		}),
	),
	'inStore.updateKeyByStoreKeyCustomersById': operation(
		'Update /in-store/key={storeKey}/customers/{ID}',
		'destructive',
		z.strictObject({
			storeKey: segment,
			ID: segment,
			expand: z.array(z.string()).optional(),
			body: z.strictObject({
				version: z.int(),
				actions: z.array(z.record(z.string(), z.json())),
			}),
		}),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
			email: z.string().nullish(),
		}),
		(a) => ({
			path: `/in-store/key=${encodeURIComponent(a['storeKey'])}/customers/${encodeURIComponent(a['ID'])}`,
			query: { expand: a['expand'] },
			method: 'POST',
			body: a.body,
		}),
	),
	'inStore.updateKeyByStoreKeyCustomersKeyByKey': operation(
		'Update /in-store/key={storeKey}/customers/key={key}',
		'destructive',
		z.strictObject({
			storeKey: segment,
			key: segment,
			expand: z.array(z.string()).optional(),
			body: z.strictObject({
				version: z.int(),
				actions: z.array(z.record(z.string(), z.json())),
			}),
		}),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
			email: z.string().nullish(),
		}),
		(a) => ({
			path: `/in-store/key=${encodeURIComponent(a['storeKey'])}/customers/key=${encodeURIComponent(a['key'])}`,
			query: { expand: a['expand'] },
			method: 'POST',
			body: a.body,
		}),
	),
	'inStore.updateKeyByStoreKeyOrders': operation(
		'Update /in-store/key={storeKey}/orders',
		'destructive',
		z.strictObject({
			storeKey: segment,
			expand: z.array(z.string()).optional(),
			body: z.strictObject({
				id: z.string().optional(),
				cart: z.record(z.string(), z.json()).optional(),
				version: z.int(),
				orderNumber: z.string().optional(),
				purchaseOrderNumber: z.string().optional(),
				paymentState: z
					.enum(['BalanceDue', 'Failed', 'Pending', 'CreditOwed', 'Paid'])
					.optional(),
				shipmentState: z
					.enum([
						'Shipped',
						'Delivered',
						'Ready',
						'Pending',
						'Delayed',
						'Partial',
						'Backorder',
						'Canceled',
					])
					.optional(),
				orderState: z
					.enum(['Open', 'Confirmed', 'Complete', 'Cancelled'])
					.optional(),
				state: z.record(z.string(), z.json()).optional(),
				custom: z.record(z.string(), z.json()).optional(),
			}),
		}),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
			orderNumber: z.string().nullish(),
			orderState: z
				.enum(['Open', 'Confirmed', 'Complete', 'Cancelled'])
				.nullish(),
			paymentState: z
				.enum(['BalanceDue', 'Failed', 'Pending', 'CreditOwed', 'Paid'])
				.nullish(),
			totalPrice: z.record(z.string(), z.json()).nullish(),
			customerId: z.string().nullish(),
		}),
		(a) => ({
			path: `/in-store/key=${encodeURIComponent(a['storeKey'])}/orders`,
			query: { expand: a['expand'] },
			method: 'POST',
			body: a.body,
		}),
	),
	'inStore.updateKeyByStoreKeyOrdersById': operation(
		'Update /in-store/key={storeKey}/orders/{ID}',
		'destructive',
		z.strictObject({
			storeKey: segment,
			ID: segment,
			expand: z.array(z.string()).optional(),
			body: z.strictObject({
				version: z.int(),
				actions: z.array(z.record(z.string(), z.json())),
			}),
		}),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
			orderNumber: z.string().nullish(),
			orderState: z
				.enum(['Open', 'Confirmed', 'Complete', 'Cancelled'])
				.nullish(),
			paymentState: z
				.enum(['BalanceDue', 'Failed', 'Pending', 'CreditOwed', 'Paid'])
				.nullish(),
			totalPrice: z.record(z.string(), z.json()).nullish(),
			customerId: z.string().nullish(),
		}),
		(a) => ({
			path: `/in-store/key=${encodeURIComponent(a['storeKey'])}/orders/${encodeURIComponent(a['ID'])}`,
			query: { expand: a['expand'] },
			method: 'POST',
			body: a.body,
		}),
	),
	'inStore.updateKeyByStoreKeyOrdersOrderNumberByOrderNumber': operation(
		'Update /in-store/key={storeKey}/orders/order-number={orderNumber}',
		'destructive',
		z.strictObject({
			storeKey: segment,
			orderNumber: segment,
			expand: z.array(z.string()).optional(),
			body: z.strictObject({
				version: z.int(),
				actions: z.array(z.record(z.string(), z.json())),
			}),
		}),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
			orderNumber: z.string().nullish(),
			orderState: z
				.enum(['Open', 'Confirmed', 'Complete', 'Cancelled'])
				.nullish(),
			paymentState: z
				.enum(['BalanceDue', 'Failed', 'Pending', 'CreditOwed', 'Paid'])
				.nullish(),
			totalPrice: z.record(z.string(), z.json()).nullish(),
			customerId: z.string().nullish(),
		}),
		(a) => ({
			path: `/in-store/key=${encodeURIComponent(a['storeKey'])}/orders/order-number=${encodeURIComponent(a['orderNumber'])}`,
			query: { expand: a['expand'] },
			method: 'POST',
			body: a.body,
		}),
	),
	'inStore.updateKeyByStoreKeyOrdersQuotes': operation(
		'Update /in-store/key={storeKey}/orders/quotes',
		'destructive',
		z.strictObject({
			storeKey: segment,
			body: z.strictObject({
				quote: z.record(z.string(), z.json()),
				version: z.int(),
				quoteStateToAccepted: z.boolean().optional(),
				orderNumber: z.string().optional(),
				paymentState: z
					.enum(['BalanceDue', 'Failed', 'Pending', 'CreditOwed', 'Paid'])
					.optional(),
				shipmentState: z
					.enum([
						'Shipped',
						'Delivered',
						'Ready',
						'Pending',
						'Delayed',
						'Partial',
						'Backorder',
						'Canceled',
					])
					.optional(),
				orderState: z
					.enum(['Open', 'Confirmed', 'Complete', 'Cancelled'])
					.optional(),
				state: z.record(z.string(), z.json()).optional(),
			}),
		}),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
			orderNumber: z.string().nullish(),
			orderState: z
				.enum(['Open', 'Confirmed', 'Complete', 'Cancelled'])
				.nullish(),
			paymentState: z
				.enum(['BalanceDue', 'Failed', 'Pending', 'CreditOwed', 'Paid'])
				.nullish(),
			totalPrice: z.record(z.string(), z.json()).nullish(),
			customerId: z.string().nullish(),
		}),
		(a) => ({
			path: `/in-store/key=${encodeURIComponent(a['storeKey'])}/orders/quotes`,
			method: 'POST',
			body: a.body,
		}),
	),
	'inStore.updateKeyByStoreKeyProductTailoring': operation(
		'Update /in-store/key={storeKey}/product-tailoring',
		'destructive',
		z.strictObject({
			storeKey: segment,
			expand: z.array(z.string()).optional(),
			body: z.strictObject({
				key: z.string().optional(),
				product: z.record(z.string(), z.json()),
				name: z.record(z.string(), z.json()).optional(),
				description: z.record(z.string(), z.json()).optional(),
				metaTitle: z.record(z.string(), z.json()).optional(),
				metaDescription: z.record(z.string(), z.json()).optional(),
				metaKeywords: z.record(z.string(), z.json()).optional(),
				slug: z.record(z.string(), z.json()).optional(),
				publish: z.boolean().optional(),
				variants: z.array(z.record(z.string(), z.json())).optional(),
				attributes: z.array(z.record(z.string(), z.json())).optional(),
			}),
		}),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
			published: z.boolean().nullish(),
		}),
		(a) => ({
			path: `/in-store/key=${encodeURIComponent(a['storeKey'])}/product-tailoring`,
			query: { expand: a['expand'] },
			method: 'POST',
			body: a.body,
		}),
	),
	'inStore.updateKeyByStoreKeyProductsByProductIDProductTailoring': operation(
		'Update /in-store/key={storeKey}/products/{productID}/product-tailoring',
		'destructive',
		z.strictObject({
			storeKey: segment,
			productID: segment,
			expand: z.array(z.string()).optional(),
			body: z.strictObject({
				version: z.int(),
				actions: z.array(z.record(z.string(), z.json())),
			}),
		}),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
			published: z.boolean().nullish(),
		}),
		(a) => ({
			path: `/in-store/key=${encodeURIComponent(a['storeKey'])}/products/${encodeURIComponent(a['productID'])}/product-tailoring`,
			query: { expand: a['expand'] },
			method: 'POST',
			body: a.body,
		}),
	),
	'inStore.updateKeyByStoreKeyProductsKeyByProductKeyProductTailoring':
		operation(
			'Update /in-store/key={storeKey}/products/key={productKey}/product-tailoring',
			'destructive',
			z.strictObject({
				storeKey: segment,
				productKey: segment,
				expand: z.array(z.string()).optional(),
				body: z.strictObject({
					version: z.int(),
					actions: z.array(z.record(z.string(), z.json())),
				}),
			}),
			z.looseObject({
				id: z.string(),
				version: z.int().nullish(),
				key: z.string().nullish(),
				createdAt: z.string().nullish(),
				lastModifiedAt: z.string().nullish(),
				published: z.boolean().nullish(),
			}),
			(a) => ({
				path: `/in-store/key=${encodeURIComponent(a['storeKey'])}/products/key=${encodeURIComponent(a['productKey'])}/product-tailoring`,
				query: { expand: a['expand'] },
				method: 'POST',
				body: a.body,
			}),
		),
	'inStore.updateKeyByStoreKeyQuoteRequests': operation(
		'Update /in-store/key={storeKey}/quote-requests',
		'destructive',
		z.strictObject({
			storeKey: segment,
			expand: z.array(z.string()).optional(),
			body: z.strictObject({
				cart: z.record(z.string(), z.json()),
				cartVersion: z.int(),
				key: z.string().optional(),
				comment: z.string().optional(),
				custom: z.record(z.string(), z.json()).optional(),
				state: z.record(z.string(), z.json()).optional(),
				purchaseOrderNumber: z.string().optional(),
			}),
		}),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
			totalPrice: z.record(z.string(), z.json()).nullish(),
		}),
		(a) => ({
			path: `/in-store/key=${encodeURIComponent(a['storeKey'])}/quote-requests`,
			query: { expand: a['expand'] },
			method: 'POST',
			body: a.body,
		}),
	),
	'inStore.updateKeyByStoreKeyQuoteRequestsById': operation(
		'Update /in-store/key={storeKey}/quote-requests/{ID}',
		'destructive',
		z.strictObject({
			storeKey: segment,
			ID: segment,
			expand: z.array(z.string()).optional(),
			body: z.strictObject({
				version: z.int(),
				actions: z.array(z.record(z.string(), z.json())),
			}),
		}),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
			totalPrice: z.record(z.string(), z.json()).nullish(),
		}),
		(a) => ({
			path: `/in-store/key=${encodeURIComponent(a['storeKey'])}/quote-requests/${encodeURIComponent(a['ID'])}`,
			query: { expand: a['expand'] },
			method: 'POST',
			body: a.body,
		}),
	),
	'inStore.updateKeyByStoreKeyQuoteRequestsKeyByKey': operation(
		'Update /in-store/key={storeKey}/quote-requests/key={key}',
		'destructive',
		z.strictObject({
			storeKey: segment,
			key: segment,
			expand: z.array(z.string()).optional(),
			body: z.strictObject({
				version: z.int(),
				actions: z.array(z.record(z.string(), z.json())),
			}),
		}),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
			totalPrice: z.record(z.string(), z.json()).nullish(),
		}),
		(a) => ({
			path: `/in-store/key=${encodeURIComponent(a['storeKey'])}/quote-requests/key=${encodeURIComponent(a['key'])}`,
			query: { expand: a['expand'] },
			method: 'POST',
			body: a.body,
		}),
	),
	'inStore.updateKeyByStoreKeyQuotes': operation(
		'Update /in-store/key={storeKey}/quotes',
		'destructive',
		z.strictObject({
			storeKey: segment,
			expand: z.array(z.string()).optional(),
			body: z.strictObject({
				key: z.string().optional(),
				stagedQuote: z.record(z.string(), z.json()),
				stagedQuoteVersion: z.int(),
				stagedQuoteStateToSent: z.boolean().optional(),
				state: z.record(z.string(), z.json()).optional(),
				custom: z.record(z.string(), z.json()).optional(),
			}),
		}),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
			totalPrice: z.record(z.string(), z.json()).nullish(),
		}),
		(a) => ({
			path: `/in-store/key=${encodeURIComponent(a['storeKey'])}/quotes`,
			query: { expand: a['expand'] },
			method: 'POST',
			body: a.body,
		}),
	),
	'inStore.updateKeyByStoreKeyQuotesById': operation(
		'Update /in-store/key={storeKey}/quotes/{ID}',
		'destructive',
		z.strictObject({
			storeKey: segment,
			ID: segment,
			expand: z.array(z.string()).optional(),
			body: z.strictObject({
				version: z.int(),
				actions: z.array(z.record(z.string(), z.json())),
			}),
		}),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
			totalPrice: z.record(z.string(), z.json()).nullish(),
		}),
		(a) => ({
			path: `/in-store/key=${encodeURIComponent(a['storeKey'])}/quotes/${encodeURIComponent(a['ID'])}`,
			query: { expand: a['expand'] },
			method: 'POST',
			body: a.body,
		}),
	),
	'inStore.updateKeyByStoreKeyQuotesKeyByKey': operation(
		'Update /in-store/key={storeKey}/quotes/key={key}',
		'destructive',
		z.strictObject({
			storeKey: segment,
			key: segment,
			expand: z.array(z.string()).optional(),
			body: z.strictObject({
				version: z.int(),
				actions: z.array(z.record(z.string(), z.json())),
			}),
		}),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
			totalPrice: z.record(z.string(), z.json()).nullish(),
		}),
		(a) => ({
			path: `/in-store/key=${encodeURIComponent(a['storeKey'])}/quotes/key=${encodeURIComponent(a['key'])}`,
			query: { expand: a['expand'] },
			method: 'POST',
			body: a.body,
		}),
	),
	'inStore.updateKeyByStoreKeyShoppingLists': operation(
		'Update /in-store/key={storeKey}/shopping-lists',
		'destructive',
		z.strictObject({
			storeKey: segment,
			expand: z.array(z.string()).optional(),
			body: z.strictObject({
				name: z.record(z.string(), z.json()),
				slug: z.record(z.string(), z.json()).optional(),
				customer: z.record(z.string(), z.json()).optional(),
				key: z.string().optional(),
				description: z.record(z.string(), z.json()).optional(),
				anonymousId: z.string().optional(),
				deleteDaysAfterLastModification: z.int().optional(),
				lineItems: z.array(z.record(z.string(), z.json())).optional(),
				textLineItems: z.array(z.record(z.string(), z.json())).optional(),
				store: z.record(z.string(), z.json()).optional(),
				businessUnit: z.record(z.string(), z.json()).optional(),
				custom: z.record(z.string(), z.json()).optional(),
			}),
		}),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			name: z.record(z.string(), z.json()).nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
		}),
		(a) => ({
			path: `/in-store/key=${encodeURIComponent(a['storeKey'])}/shopping-lists`,
			query: { expand: a['expand'] },
			method: 'POST',
			body: a.body,
		}),
	),
	'inStore.updateKeyByStoreKeyShoppingListsById': operation(
		'Update /in-store/key={storeKey}/shopping-lists/{ID}',
		'destructive',
		z.strictObject({
			storeKey: segment,
			ID: segment,
			expand: z.array(z.string()).optional(),
			body: z.strictObject({
				version: z.int(),
				actions: z.array(z.record(z.string(), z.json())),
			}),
		}),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			name: z.record(z.string(), z.json()).nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
		}),
		(a) => ({
			path: `/in-store/key=${encodeURIComponent(a['storeKey'])}/shopping-lists/${encodeURIComponent(a['ID'])}`,
			query: { expand: a['expand'] },
			method: 'POST',
			body: a.body,
		}),
	),
	'inStore.updateKeyByStoreKeyShoppingListsKeyByKey': operation(
		'Update /in-store/key={storeKey}/shopping-lists/key={key}',
		'destructive',
		z.strictObject({
			storeKey: segment,
			key: segment,
			expand: z.array(z.string()).optional(),
			body: z.strictObject({
				version: z.int(),
				actions: z.array(z.record(z.string(), z.json())),
			}),
		}),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			name: z.record(z.string(), z.json()).nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
		}),
		(a) => ({
			path: `/in-store/key=${encodeURIComponent(a['storeKey'])}/shopping-lists/key=${encodeURIComponent(a['key'])}`,
			query: { expand: a['expand'] },
			method: 'POST',
			body: a.body,
		}),
	),
	'inStore.updateKeyByStoreKeyStagedQuotes': operation(
		'Update /in-store/key={storeKey}/staged-quotes',
		'destructive',
		z.strictObject({
			storeKey: segment,
			expand: z.array(z.string()).optional(),
			body: z.strictObject({
				quoteRequest: z.record(z.string(), z.json()),
				quoteRequestVersion: z.int(),
				quoteRequestStateToAccepted: z.boolean().optional(),
				key: z.string().optional(),
				custom: z.record(z.string(), z.json()).optional(),
				state: z.record(z.string(), z.json()).optional(),
			}),
		}),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
		}),
		(a) => ({
			path: `/in-store/key=${encodeURIComponent(a['storeKey'])}/staged-quotes`,
			query: { expand: a['expand'] },
			method: 'POST',
			body: a.body,
		}),
	),
	'inStore.updateKeyByStoreKeyStagedQuotesById': operation(
		'Update /in-store/key={storeKey}/staged-quotes/{ID}',
		'destructive',
		z.strictObject({
			storeKey: segment,
			ID: segment,
			expand: z.array(z.string()).optional(),
			body: z.strictObject({
				version: z.int(),
				actions: z.array(z.record(z.string(), z.json())),
			}),
		}),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
		}),
		(a) => ({
			path: `/in-store/key=${encodeURIComponent(a['storeKey'])}/staged-quotes/${encodeURIComponent(a['ID'])}`,
			query: { expand: a['expand'] },
			method: 'POST',
			body: a.body,
		}),
	),
	'inStore.updateKeyByStoreKeyStagedQuotesKeyByKey': operation(
		'Update /in-store/key={storeKey}/staged-quotes/key={key}',
		'destructive',
		z.strictObject({
			storeKey: segment,
			key: segment,
			expand: z.array(z.string()).optional(),
			body: z.strictObject({
				version: z.int(),
				actions: z.array(z.record(z.string(), z.json())),
			}),
		}),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
		}),
		(a) => ({
			path: `/in-store/key=${encodeURIComponent(a['storeKey'])}/staged-quotes/key=${encodeURIComponent(a['key'])}`,
			query: { expand: a['expand'] },
			method: 'POST',
			body: a.body,
		}),
	),
	'inventory.deleteById': operation(
		'Delete /inventory/{ID}',
		'destructive',
		z.strictObject({
			ID: segment,
			version: z.number(),
			expand: z.array(z.string()).optional(),
		}),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
			quantityOnStock: z.int().nullish(),
			availableQuantity: z.int().nullish(),
		}),
		(a) => ({
			path: `/inventory/${encodeURIComponent(a['ID'])}`,
			query: { version: a['version'], expand: a['expand'] },
			method: 'DELETE',
		}),
	),
	'inventory.deleteKeyByKey': operation(
		'Delete /inventory/key={key}',
		'destructive',
		z.strictObject({
			key: segment,
			version: z.number(),
			expand: z.array(z.string()).optional(),
		}),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
			quantityOnStock: z.int().nullish(),
			availableQuantity: z.int().nullish(),
		}),
		(a) => ({
			path: `/inventory/key=${encodeURIComponent(a['key'])}`,
			query: { version: a['version'], expand: a['expand'] },
			method: 'DELETE',
		}),
	),
	'inventory.updateById': operation(
		'Update /inventory/{ID}',
		'destructive',
		z.strictObject({
			ID: segment,
			expand: z.array(z.string()).optional(),
			body: z.strictObject({
				version: z.int(),
				actions: z.array(z.record(z.string(), z.json())),
			}),
		}),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
			quantityOnStock: z.int().nullish(),
			availableQuantity: z.int().nullish(),
		}),
		(a) => ({
			path: `/inventory/${encodeURIComponent(a['ID'])}`,
			query: { expand: a['expand'] },
			method: 'POST',
			body: a.body,
		}),
	),
	'inventory.updateKeyByKey': operation(
		'Update /inventory/key={key}',
		'destructive',
		z.strictObject({
			key: segment,
			expand: z.array(z.string()).optional(),
			body: z.strictObject({
				version: z.int(),
				actions: z.array(z.record(z.string(), z.json())),
			}),
		}),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
			quantityOnStock: z.int().nullish(),
			availableQuantity: z.int().nullish(),
		}),
		(a) => ({
			path: `/inventory/key=${encodeURIComponent(a['key'])}`,
			query: { expand: a['expand'] },
			method: 'POST',
			body: a.body,
		}),
	),
	'orders.create': operation(
		'Create /orders',
		'destructive',
		z.strictObject({
			expand: z.array(z.string()).optional(),
			body: z.strictObject({
				id: z.string().optional(),
				cart: z.record(z.string(), z.json()).optional(),
				version: z.int(),
				orderNumber: z.string().optional(),
				purchaseOrderNumber: z.string().optional(),
				paymentState: z
					.enum(['BalanceDue', 'Failed', 'Pending', 'CreditOwed', 'Paid'])
					.optional(),
				shipmentState: z
					.enum([
						'Shipped',
						'Delivered',
						'Ready',
						'Pending',
						'Delayed',
						'Partial',
						'Backorder',
						'Canceled',
					])
					.optional(),
				orderState: z
					.enum(['Open', 'Confirmed', 'Complete', 'Cancelled'])
					.optional(),
				state: z.record(z.string(), z.json()).optional(),
				custom: z.record(z.string(), z.json()).optional(),
			}),
		}),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
			orderNumber: z.string().nullish(),
			orderState: z
				.enum(['Open', 'Confirmed', 'Complete', 'Cancelled'])
				.nullish(),
			paymentState: z
				.enum(['BalanceDue', 'Failed', 'Pending', 'CreditOwed', 'Paid'])
				.nullish(),
			totalPrice: z.record(z.string(), z.json()).nullish(),
			customerId: z.string().nullish(),
		}),
		(a) => ({
			path: `/orders`,
			query: { expand: a['expand'] },
			method: 'POST',
			body: a.body,
		}),
	),
	'orders.createEdits': operation(
		'Create /orders/edits',
		'destructive',
		z.strictObject({
			expand: z.array(z.string()).optional(),
			body: z.strictObject({
				key: z.string().optional(),
				resource: z.record(z.string(), z.json()),
				stagedActions: z.array(z.record(z.string(), z.json())).optional(),
				custom: z.record(z.string(), z.json()).optional(),
				comment: z.string().optional(),
				dryRun: z.boolean().optional(),
			}),
		}),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
		}),
		(a) => ({
			path: `/orders/edits`,
			query: { expand: a['expand'] },
			method: 'POST',
			body: a.body,
		}),
	),
	'orders.createImport': operation(
		'Create /orders/import',
		'destructive',
		z.strictObject({
			body: z.strictObject({
				orderNumber: z.string().optional(),
				purchaseOrderNumber: z.string().optional(),
				customerId: z.string().optional(),
				customerEmail: z.string().optional(),
				customerGroup: z.record(z.string(), z.json()).optional(),
				businessUnit: z.record(z.string(), z.json()).optional(),
				store: z.record(z.string(), z.json()).optional(),
				lineItems: z.array(z.record(z.string(), z.json())).optional(),
				customLineItems: z.array(z.record(z.string(), z.json())).optional(),
				totalPrice: z.record(z.string(), z.json()),
				taxedPrice: z.record(z.string(), z.json()).optional(),
				priceRoundingMode: z
					.enum(['HalfEven', 'HalfUp', 'HalfDown'])
					.optional(),
				taxRoundingMode: z.enum(['HalfEven', 'HalfUp', 'HalfDown']).optional(),
				taxCalculationMode: z
					.enum(['LineItemLevel', 'UnitPriceLevel'])
					.optional(),
				inventoryMode: z
					.enum(['None', 'TrackOnly', 'ReserveOnOrder', 'ReserveOnCart'])
					.optional(),
				billingAddress: z.record(z.string(), z.json()).optional(),
				shippingAddress: z.record(z.string(), z.json()).optional(),
				itemShippingAddresses: z
					.array(z.record(z.string(), z.json()))
					.optional(),
				shippingInfo: z.record(z.string(), z.json()).optional(),
				paymentInfo: z.record(z.string(), z.json()).optional(),
				paymentState: z
					.enum(['BalanceDue', 'Failed', 'Pending', 'CreditOwed', 'Paid'])
					.optional(),
				shipmentState: z
					.enum([
						'Shipped',
						'Delivered',
						'Ready',
						'Pending',
						'Delayed',
						'Partial',
						'Backorder',
						'Canceled',
					])
					.optional(),
				orderState: z
					.enum(['Open', 'Confirmed', 'Complete', 'Cancelled'])
					.optional(),
				state: z.record(z.string(), z.json()).optional(),
				country: z.string().optional(),
				origin: z
					.enum(['Customer', 'Merchant', 'Quote', 'RecurringOrder'])
					.optional(),
				completedAt: z.string().optional(),
				custom: z.record(z.string(), z.json()).optional(),
			}),
		}),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
			orderNumber: z.string().nullish(),
			orderState: z
				.enum(['Open', 'Confirmed', 'Complete', 'Cancelled'])
				.nullish(),
			paymentState: z
				.enum(['BalanceDue', 'Failed', 'Pending', 'CreditOwed', 'Paid'])
				.nullish(),
			totalPrice: z.record(z.string(), z.json()).nullish(),
			customerId: z.string().nullish(),
		}),
		(a) => ({ path: `/orders/import`, method: 'POST', body: a.body }),
	),
	'orders.createQuotes': operation(
		'Create /orders/quotes',
		'destructive',
		z.strictObject({
			body: z.strictObject({
				quote: z.record(z.string(), z.json()),
				version: z.int(),
				quoteStateToAccepted: z.boolean().optional(),
				orderNumber: z.string().optional(),
				paymentState: z
					.enum(['BalanceDue', 'Failed', 'Pending', 'CreditOwed', 'Paid'])
					.optional(),
				shipmentState: z
					.enum([
						'Shipped',
						'Delivered',
						'Ready',
						'Pending',
						'Delayed',
						'Partial',
						'Backorder',
						'Canceled',
					])
					.optional(),
				orderState: z
					.enum(['Open', 'Confirmed', 'Complete', 'Cancelled'])
					.optional(),
				state: z.record(z.string(), z.json()).optional(),
			}),
		}),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
			orderNumber: z.string().nullish(),
			orderState: z
				.enum(['Open', 'Confirmed', 'Complete', 'Cancelled'])
				.nullish(),
			paymentState: z
				.enum(['BalanceDue', 'Failed', 'Pending', 'CreditOwed', 'Paid'])
				.nullish(),
			totalPrice: z.record(z.string(), z.json()).nullish(),
			customerId: z.string().nullish(),
		}),
		(a) => ({ path: `/orders/quotes`, method: 'POST', body: a.body }),
	),
	'orders.deleteById': operation(
		'Delete /orders/{ID}',
		'destructive',
		z.strictObject({
			ID: segment,
			dataErasure: z.boolean().optional(),
			version: z.number(),
			expand: z.array(z.string()).optional(),
		}),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
			orderNumber: z.string().nullish(),
			orderState: z
				.enum(['Open', 'Confirmed', 'Complete', 'Cancelled'])
				.nullish(),
			paymentState: z
				.enum(['BalanceDue', 'Failed', 'Pending', 'CreditOwed', 'Paid'])
				.nullish(),
			totalPrice: z.record(z.string(), z.json()).nullish(),
			customerId: z.string().nullish(),
		}),
		(a) => ({
			path: `/orders/${encodeURIComponent(a['ID'])}`,
			query: {
				dataErasure: a['dataErasure'],
				version: a['version'],
				expand: a['expand'],
			},
			method: 'DELETE',
		}),
	),
	'orders.deleteEditsById': operation(
		'Delete /orders/edits/{ID}',
		'destructive',
		z.strictObject({
			ID: segment,
			version: z.number(),
			expand: z.array(z.string()).optional(),
		}),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
		}),
		(a) => ({
			path: `/orders/edits/${encodeURIComponent(a['ID'])}`,
			query: { version: a['version'], expand: a['expand'] },
			method: 'DELETE',
		}),
	),
	'orders.deleteEditsKeyByKey': operation(
		'Delete /orders/edits/key={key}',
		'destructive',
		z.strictObject({
			key: segment,
			version: z.number(),
			expand: z.array(z.string()).optional(),
		}),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
		}),
		(a) => ({
			path: `/orders/edits/key=${encodeURIComponent(a['key'])}`,
			query: { version: a['version'], expand: a['expand'] },
			method: 'DELETE',
		}),
	),
	'orders.deleteOrderNumberByOrderNumber': operation(
		'Delete /orders/order-number={orderNumber}',
		'destructive',
		z.strictObject({
			orderNumber: segment,
			dataErasure: z.boolean().optional(),
			version: z.number(),
			expand: z.array(z.string()).optional(),
		}),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
			orderNumber: z.string().nullish(),
			orderState: z
				.enum(['Open', 'Confirmed', 'Complete', 'Cancelled'])
				.nullish(),
			paymentState: z
				.enum(['BalanceDue', 'Failed', 'Pending', 'CreditOwed', 'Paid'])
				.nullish(),
			totalPrice: z.record(z.string(), z.json()).nullish(),
			customerId: z.string().nullish(),
		}),
		(a) => ({
			path: `/orders/order-number=${encodeURIComponent(a['orderNumber'])}`,
			query: {
				dataErasure: a['dataErasure'],
				version: a['version'],
				expand: a['expand'],
			},
			method: 'DELETE',
		}),
	),
	'orders.updateById': operation(
		'Update /orders/{ID}',
		'destructive',
		z.strictObject({
			ID: segment,
			expand: z.array(z.string()).optional(),
			body: z.strictObject({
				version: z.int(),
				actions: z.array(z.record(z.string(), z.json())),
			}),
		}),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
			orderNumber: z.string().nullish(),
			orderState: z
				.enum(['Open', 'Confirmed', 'Complete', 'Cancelled'])
				.nullish(),
			paymentState: z
				.enum(['BalanceDue', 'Failed', 'Pending', 'CreditOwed', 'Paid'])
				.nullish(),
			totalPrice: z.record(z.string(), z.json()).nullish(),
			customerId: z.string().nullish(),
		}),
		(a) => ({
			path: `/orders/${encodeURIComponent(a['ID'])}`,
			query: { expand: a['expand'] },
			method: 'POST',
			body: a.body,
		}),
	),
	'orders.updateEditsById': operation(
		'Update /orders/edits/{ID}',
		'destructive',
		z.strictObject({
			ID: segment,
			expand: z.array(z.string()).optional(),
			body: z.strictObject({
				version: z.int(),
				actions: z.array(z.record(z.string(), z.json())),
				dryRun: z.boolean().optional(),
			}),
		}),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
		}),
		(a) => ({
			path: `/orders/edits/${encodeURIComponent(a['ID'])}`,
			query: { expand: a['expand'] },
			method: 'POST',
			body: a.body,
		}),
	),
	'orders.updateEditsByIdApply': operation(
		'Update /orders/edits/{ID}/apply',
		'destructive',
		z.strictObject({
			ID: segment,
			body: z.strictObject({ editVersion: z.int(), resourceVersion: z.int() }),
		}),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
		}),
		(a) => ({
			path: `/orders/edits/${encodeURIComponent(a['ID'])}/apply`,
			method: 'POST',
			body: a.body,
		}),
	),
	'orders.updateEditsKeyByKey': operation(
		'Update /orders/edits/key={key}',
		'destructive',
		z.strictObject({
			key: segment,
			expand: z.array(z.string()).optional(),
			body: z.strictObject({
				version: z.int(),
				actions: z.array(z.record(z.string(), z.json())),
				dryRun: z.boolean().optional(),
			}),
		}),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
		}),
		(a) => ({
			path: `/orders/edits/key=${encodeURIComponent(a['key'])}`,
			query: { expand: a['expand'] },
			method: 'POST',
			body: a.body,
		}),
	),
	'orders.updateOrderNumberByOrderNumber': operation(
		'Update /orders/order-number={orderNumber}',
		'destructive',
		z.strictObject({
			orderNumber: segment,
			expand: z.array(z.string()).optional(),
			body: z.strictObject({
				version: z.int(),
				actions: z.array(z.record(z.string(), z.json())),
			}),
		}),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
			orderNumber: z.string().nullish(),
			orderState: z
				.enum(['Open', 'Confirmed', 'Complete', 'Cancelled'])
				.nullish(),
			paymentState: z
				.enum(['BalanceDue', 'Failed', 'Pending', 'CreditOwed', 'Paid'])
				.nullish(),
			totalPrice: z.record(z.string(), z.json()).nullish(),
			customerId: z.string().nullish(),
		}),
		(a) => ({
			path: `/orders/order-number=${encodeURIComponent(a['orderNumber'])}`,
			query: { expand: a['expand'] },
			method: 'POST',
			body: a.body,
		}),
	),
	'paymentMethods.create': operation(
		'Create /payment-methods',
		'destructive',
		z.strictObject({
			expand: z.array(z.string()).optional(),
			body: z.strictObject({
				key: z.string().optional(),
				name: z.record(z.string(), z.json()).optional(),
				customer: z.record(z.string(), z.json()).optional(),
				businessUnit: z.record(z.string(), z.json()).optional(),
				method: z.string().optional(),
				paymentInterface: z.string().optional(),
				interfaceAccount: z.string().optional(),
				token: z.record(z.string(), z.json()).optional(),
				paymentMethodStatus: z.enum(['Active', 'Inactive']).optional(),
				default: z.boolean().optional(),
				custom: z.record(z.string(), z.json()).optional(),
			}),
		}),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			name: z.record(z.string(), z.json()).nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
		}),
		(a) => ({
			path: `/payment-methods`,
			query: { expand: a['expand'] },
			method: 'POST',
			body: a.body,
		}),
	),
	'paymentMethods.deleteById': operation(
		'Delete /payment-methods/{ID}',
		'destructive',
		z.strictObject({
			ID: segment,
			version: z.number(),
			expand: z.array(z.string()).optional(),
		}),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			name: z.record(z.string(), z.json()).nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
		}),
		(a) => ({
			path: `/payment-methods/${encodeURIComponent(a['ID'])}`,
			query: { version: a['version'], expand: a['expand'] },
			method: 'DELETE',
		}),
	),
	'paymentMethods.deleteKeyByKey': operation(
		'Delete /payment-methods/key={key}',
		'destructive',
		z.strictObject({
			key: segment,
			version: z.number(),
			expand: z.array(z.string()).optional(),
		}),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			name: z.record(z.string(), z.json()).nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
		}),
		(a) => ({
			path: `/payment-methods/key=${encodeURIComponent(a['key'])}`,
			query: { version: a['version'], expand: a['expand'] },
			method: 'DELETE',
		}),
	),
	'paymentMethods.updateById': operation(
		'Update /payment-methods/{ID}',
		'destructive',
		z.strictObject({
			ID: segment,
			expand: z.array(z.string()).optional(),
			body: z.strictObject({
				version: z.int(),
				actions: z.array(z.record(z.string(), z.json())),
			}),
		}),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			name: z.record(z.string(), z.json()).nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
		}),
		(a) => ({
			path: `/payment-methods/${encodeURIComponent(a['ID'])}`,
			query: { expand: a['expand'] },
			method: 'POST',
			body: a.body,
		}),
	),
	'paymentMethods.updateKeyByKey': operation(
		'Update /payment-methods/key={key}',
		'destructive',
		z.strictObject({
			key: segment,
			expand: z.array(z.string()).optional(),
			body: z.strictObject({
				version: z.int(),
				actions: z.array(z.record(z.string(), z.json())),
			}),
		}),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			name: z.record(z.string(), z.json()).nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
		}),
		(a) => ({
			path: `/payment-methods/key=${encodeURIComponent(a['key'])}`,
			query: { expand: a['expand'] },
			method: 'POST',
			body: a.body,
		}),
	),
	'payments.create': operation(
		'Create /payments',
		'destructive',
		z.strictObject({
			expand: z.array(z.string()).optional(),
			body: z.strictObject({
				customer: z.record(z.string(), z.json()).optional(),
				anonymousId: z.string().optional(),
				externalId: z.string().optional(),
				interfaceId: z.string().optional(),
				amountPlanned: z.record(z.string(), z.json()),
				amountAuthorized: z.record(z.string(), z.json()).optional(),
				authorizedUntil: z.string().optional(),
				amountPaid: z.record(z.string(), z.json()).optional(),
				amountRefunded: z.record(z.string(), z.json()).optional(),
				paymentMethodInfo: z.record(z.string(), z.json()).optional(),
				paymentStatus: z.record(z.string(), z.json()).optional(),
				transactions: z.array(z.record(z.string(), z.json())).optional(),
				interfaceInteractions: z
					.array(z.record(z.string(), z.json()))
					.optional(),
				custom: z.record(z.string(), z.json()).optional(),
				key: z.string().optional(),
			}),
		}),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
		}),
		(a) => ({
			path: `/payments`,
			query: { expand: a['expand'] },
			method: 'POST',
			body: a.body,
		}),
	),
	'payments.deleteById': operation(
		'Delete /payments/{ID}',
		'destructive',
		z.strictObject({
			ID: segment,
			dataErasure: z.boolean().optional(),
			version: z.number(),
			expand: z.array(z.string()).optional(),
		}),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
		}),
		(a) => ({
			path: `/payments/${encodeURIComponent(a['ID'])}`,
			query: {
				dataErasure: a['dataErasure'],
				version: a['version'],
				expand: a['expand'],
			},
			method: 'DELETE',
		}),
	),
	'payments.deleteKeyByKey': operation(
		'Delete /payments/key={key}',
		'destructive',
		z.strictObject({
			key: segment,
			dataErasure: z.boolean().optional(),
			version: z.number(),
			expand: z.array(z.string()).optional(),
		}),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
		}),
		(a) => ({
			path: `/payments/key=${encodeURIComponent(a['key'])}`,
			query: {
				dataErasure: a['dataErasure'],
				version: a['version'],
				expand: a['expand'],
			},
			method: 'DELETE',
		}),
	),
	'payments.updateById': operation(
		'Update /payments/{ID}',
		'destructive',
		z.strictObject({
			ID: segment,
			expand: z.array(z.string()).optional(),
			body: z.strictObject({
				version: z.int(),
				actions: z.array(z.record(z.string(), z.json())),
			}),
		}),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
		}),
		(a) => ({
			path: `/payments/${encodeURIComponent(a['ID'])}`,
			query: { expand: a['expand'] },
			method: 'POST',
			body: a.body,
		}),
	),
	'payments.updateKeyByKey': operation(
		'Update /payments/key={key}',
		'destructive',
		z.strictObject({
			key: segment,
			expand: z.array(z.string()).optional(),
			body: z.strictObject({
				version: z.int(),
				actions: z.array(z.record(z.string(), z.json())),
			}),
		}),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
		}),
		(a) => ({
			path: `/payments/key=${encodeURIComponent(a['key'])}`,
			query: { expand: a['expand'] },
			method: 'POST',
			body: a.body,
		}),
	),
	'productDiscounts.create': operation(
		'Create /product-discounts',
		'destructive',
		z.strictObject({
			expand: z.array(z.string()).optional(),
			body: z.strictObject({
				name: z.record(z.string(), z.json()),
				key: z.string().optional(),
				description: z.record(z.string(), z.json()).optional(),
				value: z.record(z.string(), z.json()),
				predicate: z.string(),
				sortOrder: z.string(),
				isActive: z.boolean(),
				validFrom: z.string().optional(),
				validUntil: z.string().optional(),
				custom: z.record(z.string(), z.json()).optional(),
			}),
		}),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			name: z.record(z.string(), z.json()).nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
			isActive: z.boolean().nullish(),
		}),
		(a) => ({
			path: `/product-discounts`,
			query: { expand: a['expand'] },
			method: 'POST',
			body: a.body,
		}),
	),
	'productDiscounts.createMatching': operation(
		'Create /product-discounts/matching',
		'destructive',
		z.strictObject({
			body: z.strictObject({
				productId: z.string(),
				variantId: z.int(),
				staged: z.boolean(),
				price: z.record(z.string(), z.json()),
			}),
		}),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			name: z.record(z.string(), z.json()).nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
			isActive: z.boolean().nullish(),
		}),
		(a) => ({
			path: `/product-discounts/matching`,
			method: 'POST',
			body: a.body,
		}),
	),
	'productDiscounts.deleteById': operation(
		'Delete /product-discounts/{ID}',
		'destructive',
		z.strictObject({
			ID: segment,
			version: z.number(),
			expand: z.array(z.string()).optional(),
		}),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			name: z.record(z.string(), z.json()).nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
			isActive: z.boolean().nullish(),
		}),
		(a) => ({
			path: `/product-discounts/${encodeURIComponent(a['ID'])}`,
			query: { version: a['version'], expand: a['expand'] },
			method: 'DELETE',
		}),
	),
	'productDiscounts.deleteKeyByKey': operation(
		'Delete /product-discounts/key={key}',
		'destructive',
		z.strictObject({
			key: segment,
			version: z.number(),
			expand: z.array(z.string()).optional(),
		}),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			name: z.record(z.string(), z.json()).nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
			isActive: z.boolean().nullish(),
		}),
		(a) => ({
			path: `/product-discounts/key=${encodeURIComponent(a['key'])}`,
			query: { version: a['version'], expand: a['expand'] },
			method: 'DELETE',
		}),
	),
	'productDiscounts.updateById': operation(
		'Update /product-discounts/{ID}',
		'destructive',
		z.strictObject({
			ID: segment,
			expand: z.array(z.string()).optional(),
			body: z.strictObject({
				version: z.int(),
				actions: z.array(z.record(z.string(), z.json())),
			}),
		}),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			name: z.record(z.string(), z.json()).nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
			isActive: z.boolean().nullish(),
		}),
		(a) => ({
			path: `/product-discounts/${encodeURIComponent(a['ID'])}`,
			query: { expand: a['expand'] },
			method: 'POST',
			body: a.body,
		}),
	),
	'productDiscounts.updateKeyByKey': operation(
		'Update /product-discounts/key={key}',
		'destructive',
		z.strictObject({
			key: segment,
			expand: z.array(z.string()).optional(),
			body: z.strictObject({
				version: z.int(),
				actions: z.array(z.record(z.string(), z.json())),
			}),
		}),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			name: z.record(z.string(), z.json()).nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
			isActive: z.boolean().nullish(),
		}),
		(a) => ({
			path: `/product-discounts/key=${encodeURIComponent(a['key'])}`,
			query: { expand: a['expand'] },
			method: 'POST',
			body: a.body,
		}),
	),
	'productSelections.deleteById': operation(
		'Delete /product-selections/{ID}',
		'destructive',
		z.strictObject({
			ID: segment,
			version: z.number(),
			expand: z.array(z.string()).optional(),
		}),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			name: z.record(z.string(), z.json()).nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
		}),
		(a) => ({
			path: `/product-selections/${encodeURIComponent(a['ID'])}`,
			query: { version: a['version'], expand: a['expand'] },
			method: 'DELETE',
		}),
	),
	'productSelections.deleteKeyByKey': operation(
		'Delete /product-selections/key={key}',
		'destructive',
		z.strictObject({
			key: segment,
			version: z.number(),
			expand: z.array(z.string()).optional(),
		}),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			name: z.record(z.string(), z.json()).nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
		}),
		(a) => ({
			path: `/product-selections/key=${encodeURIComponent(a['key'])}`,
			query: { version: a['version'], expand: a['expand'] },
			method: 'DELETE',
		}),
	),
	'productSelections.updateById': operation(
		'Update /product-selections/{ID}',
		'destructive',
		z.strictObject({
			ID: segment,
			expand: z.array(z.string()).optional(),
			body: z.strictObject({
				version: z.int(),
				actions: z.array(z.record(z.string(), z.json())),
			}),
		}),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			name: z.record(z.string(), z.json()).nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
		}),
		(a) => ({
			path: `/product-selections/${encodeURIComponent(a['ID'])}`,
			query: { expand: a['expand'] },
			method: 'POST',
			body: a.body,
		}),
	),
	'productSelections.updateKeyByKey': operation(
		'Update /product-selections/key={key}',
		'destructive',
		z.strictObject({
			key: segment,
			expand: z.array(z.string()).optional(),
			body: z.strictObject({
				version: z.int(),
				actions: z.array(z.record(z.string(), z.json())),
			}),
		}),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			name: z.record(z.string(), z.json()).nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
		}),
		(a) => ({
			path: `/product-selections/key=${encodeURIComponent(a['key'])}`,
			query: { expand: a['expand'] },
			method: 'POST',
			body: a.body,
		}),
	),
	'productTailoring.deleteById': operation(
		'Delete /product-tailoring/{ID}',
		'destructive',
		z.strictObject({
			ID: segment,
			version: z.number(),
			expand: z.array(z.string()).optional(),
		}),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
			published: z.boolean().nullish(),
		}),
		(a) => ({
			path: `/product-tailoring/${encodeURIComponent(a['ID'])}`,
			query: { version: a['version'], expand: a['expand'] },
			method: 'DELETE',
		}),
	),
	'productTailoring.deleteKeyByKey': operation(
		'Delete /product-tailoring/key={key}',
		'destructive',
		z.strictObject({
			key: segment,
			version: z.number(),
			expand: z.array(z.string()).optional(),
		}),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
			published: z.boolean().nullish(),
		}),
		(a) => ({
			path: `/product-tailoring/key=${encodeURIComponent(a['key'])}`,
			query: { version: a['version'], expand: a['expand'] },
			method: 'DELETE',
		}),
	),
	'productTailoring.updateById': operation(
		'Update /product-tailoring/{ID}',
		'destructive',
		z.strictObject({
			ID: segment,
			expand: z.array(z.string()).optional(),
			body: z.strictObject({
				version: z.int(),
				actions: z.array(z.record(z.string(), z.json())),
			}),
		}),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
			published: z.boolean().nullish(),
		}),
		(a) => ({
			path: `/product-tailoring/${encodeURIComponent(a['ID'])}`,
			query: { expand: a['expand'] },
			method: 'POST',
			body: a.body,
		}),
	),
	'productTailoring.updateKeyByKey': operation(
		'Update /product-tailoring/key={key}',
		'destructive',
		z.strictObject({
			key: segment,
			expand: z.array(z.string()).optional(),
			body: z.strictObject({
				version: z.int(),
				actions: z.array(z.record(z.string(), z.json())),
			}),
		}),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
			published: z.boolean().nullish(),
		}),
		(a) => ({
			path: `/product-tailoring/key=${encodeURIComponent(a['key'])}`,
			query: { expand: a['expand'] },
			method: 'POST',
			body: a.body,
		}),
	),
	'productTypes.deleteById': operation(
		'Delete /product-types/{ID}',
		'destructive',
		z.strictObject({
			ID: segment,
			version: z.number(),
			expand: z.array(z.string()).optional(),
		}),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			name: z.string().nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
		}),
		(a) => ({
			path: `/product-types/${encodeURIComponent(a['ID'])}`,
			query: { version: a['version'], expand: a['expand'] },
			method: 'DELETE',
		}),
	),
	'productTypes.deleteKeyByKey': operation(
		'Delete /product-types/key={key}',
		'destructive',
		z.strictObject({
			key: segment,
			version: z.number(),
			expand: z.array(z.string()).optional(),
		}),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			name: z.string().nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
		}),
		(a) => ({
			path: `/product-types/key=${encodeURIComponent(a['key'])}`,
			query: { version: a['version'], expand: a['expand'] },
			method: 'DELETE',
		}),
	),
	'productTypes.updateById': operation(
		'Update /product-types/{ID}',
		'destructive',
		z.strictObject({
			ID: segment,
			expand: z.array(z.string()).optional(),
			body: z.strictObject({
				version: z.int(),
				actions: z.array(z.record(z.string(), z.json())),
			}),
		}),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			name: z.string().nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
		}),
		(a) => ({
			path: `/product-types/${encodeURIComponent(a['ID'])}`,
			query: { expand: a['expand'] },
			method: 'POST',
			body: a.body,
		}),
	),
	'productTypes.updateKeyByKey': operation(
		'Update /product-types/key={key}',
		'destructive',
		z.strictObject({
			key: segment,
			expand: z.array(z.string()).optional(),
			body: z.strictObject({
				version: z.int(),
				actions: z.array(z.record(z.string(), z.json())),
			}),
		}),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			name: z.string().nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
		}),
		(a) => ({
			path: `/product-types/key=${encodeURIComponent(a['key'])}`,
			query: { expand: a['expand'] },
			method: 'POST',
			body: a.body,
		}),
	),
	'products.deleteById': operation(
		'Delete /products/{ID}',
		'destructive',
		z.strictObject({
			ID: segment,
			priceCurrency: z.string().optional(),
			priceCountry: z.string().optional(),
			priceCustomerGroup: z.string().optional(),
			priceCustomerGroupAssignments: z.array(z.string()).optional(),
			priceChannel: z.string().optional(),
			priceRecurrencePolicy: z.string().optional(),
			version: z.number(),
			expand: z.array(z.string()).optional(),
		}),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
		}),
		(a) => ({
			path: `/products/${encodeURIComponent(a['ID'])}`,
			query: {
				priceCurrency: a['priceCurrency'],
				priceCountry: a['priceCountry'],
				priceCustomerGroup: a['priceCustomerGroup'],
				priceCustomerGroupAssignments: a['priceCustomerGroupAssignments'],
				priceChannel: a['priceChannel'],
				priceRecurrencePolicy: a['priceRecurrencePolicy'],
				version: a['version'],
				expand: a['expand'],
			},
			method: 'DELETE',
		}),
	),
	'products.deleteKeyByKey': operation(
		'Delete /products/key={key}',
		'destructive',
		z.strictObject({
			key: segment,
			priceCurrency: z.string().optional(),
			priceCountry: z.string().optional(),
			priceCustomerGroup: z.string().optional(),
			priceCustomerGroupAssignments: z.array(z.string()).optional(),
			priceChannel: z.string().optional(),
			priceRecurrencePolicy: z.string().optional(),
			version: z.number(),
			expand: z.array(z.string()).optional(),
		}),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
		}),
		(a) => ({
			path: `/products/key=${encodeURIComponent(a['key'])}`,
			query: {
				priceCurrency: a['priceCurrency'],
				priceCountry: a['priceCountry'],
				priceCustomerGroup: a['priceCustomerGroup'],
				priceCustomerGroupAssignments: a['priceCustomerGroupAssignments'],
				priceChannel: a['priceChannel'],
				priceRecurrencePolicy: a['priceRecurrencePolicy'],
				version: a['version'],
				expand: a['expand'],
			},
			method: 'DELETE',
		}),
	),
	'products.updateById': operation(
		'Update /products/{ID}',
		'destructive',
		z.strictObject({
			ID: segment,
			priceCurrency: z.string().optional(),
			priceCountry: z.string().optional(),
			priceCustomerGroup: z.string().optional(),
			priceCustomerGroupAssignments: z.array(z.string()).optional(),
			priceChannel: z.string().optional(),
			priceRecurrencePolicy: z.string().optional(),
			expand: z.array(z.string()).optional(),
			body: z.strictObject({
				version: z.int(),
				actions: z.array(z.record(z.string(), z.json())),
			}),
		}),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
		}),
		(a) => ({
			path: `/products/${encodeURIComponent(a['ID'])}`,
			query: {
				priceCurrency: a['priceCurrency'],
				priceCountry: a['priceCountry'],
				priceCustomerGroup: a['priceCustomerGroup'],
				priceCustomerGroupAssignments: a['priceCustomerGroupAssignments'],
				priceChannel: a['priceChannel'],
				priceRecurrencePolicy: a['priceRecurrencePolicy'],
				expand: a['expand'],
			},
			method: 'POST',
			body: a.body,
		}),
	),
	'products.updateKeyByKey': operation(
		'Update /products/key={key}',
		'destructive',
		z.strictObject({
			key: segment,
			priceCurrency: z.string().optional(),
			priceCountry: z.string().optional(),
			priceCustomerGroup: z.string().optional(),
			priceCustomerGroupAssignments: z.array(z.string()).optional(),
			priceChannel: z.string().optional(),
			priceRecurrencePolicy: z.string().optional(),
			expand: z.array(z.string()).optional(),
			body: z.strictObject({
				version: z.int(),
				actions: z.array(z.record(z.string(), z.json())),
			}),
		}),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
		}),
		(a) => ({
			path: `/products/key=${encodeURIComponent(a['key'])}`,
			query: {
				priceCurrency: a['priceCurrency'],
				priceCountry: a['priceCountry'],
				priceCustomerGroup: a['priceCustomerGroup'],
				priceCustomerGroupAssignments: a['priceCustomerGroupAssignments'],
				priceChannel: a['priceChannel'],
				priceRecurrencePolicy: a['priceRecurrencePolicy'],
				expand: a['expand'],
			},
			method: 'POST',
			body: a.body,
		}),
	),
	'project.update': operation(
		'Update project',
		'destructive',
		z.strictObject({
			body: z.strictObject({
				version: z.int(),
				actions: z.array(z.record(z.string(), z.json())),
			}),
		}),
		z.looseObject({
			key: z.string(),
			version: z.int().nullish(),
			name: z.string().nullish(),
			createdAt: z.string().nullish(),
		}),
		(a) => ({ path: ``, method: 'POST', body: a.body }),
	),
	'quoteRequests.deleteById': operation(
		'Delete /quote-requests/{ID}',
		'destructive',
		z.strictObject({
			ID: segment,
			dataErasure: z.boolean().optional(),
			version: z.number(),
			expand: z.array(z.string()).optional(),
		}),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
			totalPrice: z.record(z.string(), z.json()).nullish(),
		}),
		(a) => ({
			path: `/quote-requests/${encodeURIComponent(a['ID'])}`,
			query: {
				dataErasure: a['dataErasure'],
				version: a['version'],
				expand: a['expand'],
			},
			method: 'DELETE',
		}),
	),
	'quoteRequests.deleteKeyByKey': operation(
		'Delete /quote-requests/key={key}',
		'destructive',
		z.strictObject({
			key: segment,
			dataErasure: z.boolean().optional(),
			version: z.number(),
			expand: z.array(z.string()).optional(),
		}),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
			totalPrice: z.record(z.string(), z.json()).nullish(),
		}),
		(a) => ({
			path: `/quote-requests/key=${encodeURIComponent(a['key'])}`,
			query: {
				dataErasure: a['dataErasure'],
				version: a['version'],
				expand: a['expand'],
			},
			method: 'DELETE',
		}),
	),
	'quoteRequests.updateById': operation(
		'Update /quote-requests/{ID}',
		'destructive',
		z.strictObject({
			ID: segment,
			expand: z.array(z.string()).optional(),
			body: z.strictObject({
				version: z.int(),
				actions: z.array(z.record(z.string(), z.json())),
			}),
		}),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
			totalPrice: z.record(z.string(), z.json()).nullish(),
		}),
		(a) => ({
			path: `/quote-requests/${encodeURIComponent(a['ID'])}`,
			query: { expand: a['expand'] },
			method: 'POST',
			body: a.body,
		}),
	),
	'quoteRequests.updateKeyByKey': operation(
		'Update /quote-requests/key={key}',
		'destructive',
		z.strictObject({
			key: segment,
			expand: z.array(z.string()).optional(),
			body: z.strictObject({
				version: z.int(),
				actions: z.array(z.record(z.string(), z.json())),
			}),
		}),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
			totalPrice: z.record(z.string(), z.json()).nullish(),
		}),
		(a) => ({
			path: `/quote-requests/key=${encodeURIComponent(a['key'])}`,
			query: { expand: a['expand'] },
			method: 'POST',
			body: a.body,
		}),
	),
	'quotes.create': operation(
		'Create /quotes',
		'destructive',
		z.strictObject({
			expand: z.array(z.string()).optional(),
			body: z.strictObject({
				key: z.string().optional(),
				stagedQuote: z.record(z.string(), z.json()),
				stagedQuoteVersion: z.int(),
				stagedQuoteStateToSent: z.boolean().optional(),
				state: z.record(z.string(), z.json()).optional(),
				custom: z.record(z.string(), z.json()).optional(),
			}),
		}),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
			totalPrice: z.record(z.string(), z.json()).nullish(),
		}),
		(a) => ({
			path: `/quotes`,
			query: { expand: a['expand'] },
			method: 'POST',
			body: a.body,
		}),
	),
	'quotes.deleteById': operation(
		'Delete /quotes/{ID}',
		'destructive',
		z.strictObject({
			ID: segment,
			dataErasure: z.boolean().optional(),
			version: z.number(),
			expand: z.array(z.string()).optional(),
		}),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
			totalPrice: z.record(z.string(), z.json()).nullish(),
		}),
		(a) => ({
			path: `/quotes/${encodeURIComponent(a['ID'])}`,
			query: {
				dataErasure: a['dataErasure'],
				version: a['version'],
				expand: a['expand'],
			},
			method: 'DELETE',
		}),
	),
	'quotes.deleteKeyByKey': operation(
		'Delete /quotes/key={key}',
		'destructive',
		z.strictObject({
			key: segment,
			dataErasure: z.boolean().optional(),
			version: z.number(),
			expand: z.array(z.string()).optional(),
		}),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
			totalPrice: z.record(z.string(), z.json()).nullish(),
		}),
		(a) => ({
			path: `/quotes/key=${encodeURIComponent(a['key'])}`,
			query: {
				dataErasure: a['dataErasure'],
				version: a['version'],
				expand: a['expand'],
			},
			method: 'DELETE',
		}),
	),
	'quotes.updateById': operation(
		'Update /quotes/{ID}',
		'destructive',
		z.strictObject({
			ID: segment,
			expand: z.array(z.string()).optional(),
			body: z.strictObject({
				version: z.int(),
				actions: z.array(z.record(z.string(), z.json())),
			}),
		}),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
			totalPrice: z.record(z.string(), z.json()).nullish(),
		}),
		(a) => ({
			path: `/quotes/${encodeURIComponent(a['ID'])}`,
			query: { expand: a['expand'] },
			method: 'POST',
			body: a.body,
		}),
	),
	'quotes.updateKeyByKey': operation(
		'Update /quotes/key={key}',
		'destructive',
		z.strictObject({
			key: segment,
			expand: z.array(z.string()).optional(),
			body: z.strictObject({
				version: z.int(),
				actions: z.array(z.record(z.string(), z.json())),
			}),
		}),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
			totalPrice: z.record(z.string(), z.json()).nullish(),
		}),
		(a) => ({
			path: `/quotes/key=${encodeURIComponent(a['key'])}`,
			query: { expand: a['expand'] },
			method: 'POST',
			body: a.body,
		}),
	),
	'recurrencePolicies.create': operation(
		'Create /recurrence-policies',
		'destructive',
		z.strictObject({
			expand: z.array(z.string()).optional(),
			body: z.strictObject({
				key: z.string(),
				name: z.record(z.string(), z.json()).optional(),
				description: z.record(z.string(), z.json()).optional(),
				schedule: z.record(z.string(), z.json()),
				minDaysBetweenOrders: z.int().optional(),
			}),
		}),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			name: z.record(z.string(), z.json()).nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
		}),
		(a) => ({
			path: `/recurrence-policies`,
			query: { expand: a['expand'] },
			method: 'POST',
			body: a.body,
		}),
	),
	'recurrencePolicies.deleteById': operation(
		'Delete /recurrence-policies/{ID}',
		'destructive',
		z.strictObject({
			ID: segment,
			version: z.number(),
			expand: z.array(z.string()).optional(),
		}),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			name: z.record(z.string(), z.json()).nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
		}),
		(a) => ({
			path: `/recurrence-policies/${encodeURIComponent(a['ID'])}`,
			query: { version: a['version'], expand: a['expand'] },
			method: 'DELETE',
		}),
	),
	'recurrencePolicies.deleteKeyByKey': operation(
		'Delete /recurrence-policies/key={key}',
		'destructive',
		z.strictObject({
			key: segment,
			version: z.number(),
			expand: z.array(z.string()).optional(),
		}),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			name: z.record(z.string(), z.json()).nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
		}),
		(a) => ({
			path: `/recurrence-policies/key=${encodeURIComponent(a['key'])}`,
			query: { version: a['version'], expand: a['expand'] },
			method: 'DELETE',
		}),
	),
	'recurrencePolicies.updateById': operation(
		'Update /recurrence-policies/{ID}',
		'destructive',
		z.strictObject({
			ID: segment,
			expand: z.array(z.string()).optional(),
			body: z.strictObject({
				version: z.int(),
				actions: z.array(z.record(z.string(), z.json())),
			}),
		}),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			name: z.record(z.string(), z.json()).nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
		}),
		(a) => ({
			path: `/recurrence-policies/${encodeURIComponent(a['ID'])}`,
			query: { expand: a['expand'] },
			method: 'POST',
			body: a.body,
		}),
	),
	'recurrencePolicies.updateKeyByKey': operation(
		'Update /recurrence-policies/key={key}',
		'destructive',
		z.strictObject({
			key: segment,
			expand: z.array(z.string()).optional(),
			body: z.strictObject({
				version: z.int(),
				actions: z.array(z.record(z.string(), z.json())),
			}),
		}),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			name: z.record(z.string(), z.json()).nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
		}),
		(a) => ({
			path: `/recurrence-policies/key=${encodeURIComponent(a['key'])}`,
			query: { expand: a['expand'] },
			method: 'POST',
			body: a.body,
		}),
	),
	'recurringOrders.create': operation(
		'Create /recurring-orders',
		'destructive',
		z.strictObject({
			expand: z.array(z.string()).optional(),
			body: z.strictObject({
				key: z.string().optional(),
				cart: z.record(z.string(), z.json()),
				cartVersion: z.int(),
				startsAt: z.string().optional(),
				expiresAt: z.string().optional(),
				state: z.record(z.string(), z.json()).optional(),
				custom: z.record(z.string(), z.json()).optional(),
			}),
		}),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
		}),
		(a) => ({
			path: `/recurring-orders`,
			query: { expand: a['expand'] },
			method: 'POST',
			body: a.body,
		}),
	),
	'recurringOrders.deleteById': operation(
		'Delete /recurring-orders/{ID}',
		'destructive',
		z.strictObject({
			ID: segment,
			dataErasure: z.boolean().optional(),
			version: z.number(),
			expand: z.array(z.string()).optional(),
		}),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
		}),
		(a) => ({
			path: `/recurring-orders/${encodeURIComponent(a['ID'])}`,
			query: {
				dataErasure: a['dataErasure'],
				version: a['version'],
				expand: a['expand'],
			},
			method: 'DELETE',
		}),
	),
	'recurringOrders.deleteKeyByKey': operation(
		'Delete /recurring-orders/key={key}',
		'destructive',
		z.strictObject({
			key: segment,
			dataErasure: z.boolean().optional(),
			version: z.number(),
			expand: z.array(z.string()).optional(),
		}),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
		}),
		(a) => ({
			path: `/recurring-orders/key=${encodeURIComponent(a['key'])}`,
			query: {
				dataErasure: a['dataErasure'],
				version: a['version'],
				expand: a['expand'],
			},
			method: 'DELETE',
		}),
	),
	'recurringOrders.updateById': operation(
		'Update /recurring-orders/{ID}',
		'destructive',
		z.strictObject({
			ID: segment,
			expand: z.array(z.string()).optional(),
			body: z.strictObject({
				version: z.int(),
				actions: z.array(z.record(z.string(), z.json())),
			}),
		}),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
		}),
		(a) => ({
			path: `/recurring-orders/${encodeURIComponent(a['ID'])}`,
			query: { expand: a['expand'] },
			method: 'POST',
			body: a.body,
		}),
	),
	'recurringOrders.updateKeyByKey': operation(
		'Update /recurring-orders/key={key}',
		'destructive',
		z.strictObject({
			key: segment,
			expand: z.array(z.string()).optional(),
			body: z.strictObject({
				version: z.int(),
				actions: z.array(z.record(z.string(), z.json())),
			}),
		}),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
		}),
		(a) => ({
			path: `/recurring-orders/key=${encodeURIComponent(a['key'])}`,
			query: { expand: a['expand'] },
			method: 'POST',
			body: a.body,
		}),
	),
	'reviews.deleteById': operation(
		'Delete /reviews/{ID}',
		'destructive',
		z.strictObject({
			ID: segment,
			dataErasure: z.boolean().optional(),
			version: z.number(),
			expand: z.array(z.string()).optional(),
		}),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
		}),
		(a) => ({
			path: `/reviews/${encodeURIComponent(a['ID'])}`,
			query: {
				dataErasure: a['dataErasure'],
				version: a['version'],
				expand: a['expand'],
			},
			method: 'DELETE',
		}),
	),
	'reviews.deleteKeyByKey': operation(
		'Delete /reviews/key={key}',
		'destructive',
		z.strictObject({
			key: segment,
			dataErasure: z.boolean().optional(),
			version: z.number(),
			expand: z.array(z.string()).optional(),
		}),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
		}),
		(a) => ({
			path: `/reviews/key=${encodeURIComponent(a['key'])}`,
			query: {
				dataErasure: a['dataErasure'],
				version: a['version'],
				expand: a['expand'],
			},
			method: 'DELETE',
		}),
	),
	'reviews.updateById': operation(
		'Update /reviews/{ID}',
		'destructive',
		z.strictObject({
			ID: segment,
			expand: z.array(z.string()).optional(),
			body: z.strictObject({
				version: z.int(),
				actions: z.array(z.record(z.string(), z.json())),
			}),
		}),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
		}),
		(a) => ({
			path: `/reviews/${encodeURIComponent(a['ID'])}`,
			query: { expand: a['expand'] },
			method: 'POST',
			body: a.body,
		}),
	),
	'reviews.updateKeyByKey': operation(
		'Update /reviews/key={key}',
		'destructive',
		z.strictObject({
			key: segment,
			expand: z.array(z.string()).optional(),
			body: z.strictObject({
				version: z.int(),
				actions: z.array(z.record(z.string(), z.json())),
			}),
		}),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
		}),
		(a) => ({
			path: `/reviews/key=${encodeURIComponent(a['key'])}`,
			query: { expand: a['expand'] },
			method: 'POST',
			body: a.body,
		}),
	),
	'shippingMethods.deleteById': operation(
		'Delete /shipping-methods/{ID}',
		'destructive',
		z.strictObject({
			ID: segment,
			version: z.number(),
			expand: z.array(z.string()).optional(),
		}),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			name: z.string().nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
		}),
		(a) => ({
			path: `/shipping-methods/${encodeURIComponent(a['ID'])}`,
			query: { version: a['version'], expand: a['expand'] },
			method: 'DELETE',
		}),
	),
	'shippingMethods.deleteKeyByKey': operation(
		'Delete /shipping-methods/key={key}',
		'destructive',
		z.strictObject({
			key: segment,
			version: z.number(),
			expand: z.array(z.string()).optional(),
		}),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			name: z.string().nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
		}),
		(a) => ({
			path: `/shipping-methods/key=${encodeURIComponent(a['key'])}`,
			query: { version: a['version'], expand: a['expand'] },
			method: 'DELETE',
		}),
	),
	'shippingMethods.updateById': operation(
		'Update /shipping-methods/{ID}',
		'destructive',
		z.strictObject({
			ID: segment,
			expand: z.array(z.string()).optional(),
			body: z.strictObject({
				version: z.int(),
				actions: z.array(z.record(z.string(), z.json())),
			}),
		}),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			name: z.string().nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
		}),
		(a) => ({
			path: `/shipping-methods/${encodeURIComponent(a['ID'])}`,
			query: { expand: a['expand'] },
			method: 'POST',
			body: a.body,
		}),
	),
	'shippingMethods.updateKeyByKey': operation(
		'Update /shipping-methods/key={key}',
		'destructive',
		z.strictObject({
			key: segment,
			expand: z.array(z.string()).optional(),
			body: z.strictObject({
				version: z.int(),
				actions: z.array(z.record(z.string(), z.json())),
			}),
		}),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			name: z.string().nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
		}),
		(a) => ({
			path: `/shipping-methods/key=${encodeURIComponent(a['key'])}`,
			query: { expand: a['expand'] },
			method: 'POST',
			body: a.body,
		}),
	),
	'shoppingLists.deleteById': operation(
		'Delete /shopping-lists/{ID}',
		'destructive',
		z.strictObject({
			ID: segment,
			expand: z.array(z.string()).optional(),
			dataErasure: z.boolean().optional(),
			version: z.number(),
		}),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			name: z.record(z.string(), z.json()).nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
		}),
		(a) => ({
			path: `/shopping-lists/${encodeURIComponent(a['ID'])}`,
			query: {
				expand: a['expand'],
				dataErasure: a['dataErasure'],
				version: a['version'],
			},
			method: 'DELETE',
		}),
	),
	'shoppingLists.deleteKeyByKey': operation(
		'Delete /shopping-lists/key={key}',
		'destructive',
		z.strictObject({
			key: segment,
			expand: z.array(z.string()).optional(),
			dataErasure: z.boolean().optional(),
			version: z.number(),
		}),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			name: z.record(z.string(), z.json()).nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
		}),
		(a) => ({
			path: `/shopping-lists/key=${encodeURIComponent(a['key'])}`,
			query: {
				expand: a['expand'],
				dataErasure: a['dataErasure'],
				version: a['version'],
			},
			method: 'DELETE',
		}),
	),
	'shoppingLists.updateById': operation(
		'Update /shopping-lists/{ID}',
		'destructive',
		z.strictObject({
			ID: segment,
			expand: z.array(z.string()).optional(),
			body: z.strictObject({
				version: z.int(),
				actions: z.array(z.record(z.string(), z.json())),
			}),
		}),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			name: z.record(z.string(), z.json()).nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
		}),
		(a) => ({
			path: `/shopping-lists/${encodeURIComponent(a['ID'])}`,
			query: { expand: a['expand'] },
			method: 'POST',
			body: a.body,
		}),
	),
	'shoppingLists.updateKeyByKey': operation(
		'Update /shopping-lists/key={key}',
		'destructive',
		z.strictObject({
			key: segment,
			expand: z.array(z.string()).optional(),
			body: z.strictObject({
				version: z.int(),
				actions: z.array(z.record(z.string(), z.json())),
			}),
		}),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			name: z.record(z.string(), z.json()).nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
		}),
		(a) => ({
			path: `/shopping-lists/key=${encodeURIComponent(a['key'])}`,
			query: { expand: a['expand'] },
			method: 'POST',
			body: a.body,
		}),
	),
	'stagedQuotes.create': operation(
		'Create /staged-quotes',
		'destructive',
		z.strictObject({
			expand: z.array(z.string()).optional(),
			body: z.strictObject({
				quoteRequest: z.record(z.string(), z.json()),
				quoteRequestVersion: z.int(),
				quoteRequestStateToAccepted: z.boolean().optional(),
				key: z.string().optional(),
				custom: z.record(z.string(), z.json()).optional(),
				state: z.record(z.string(), z.json()).optional(),
			}),
		}),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
		}),
		(a) => ({
			path: `/staged-quotes`,
			query: { expand: a['expand'] },
			method: 'POST',
			body: a.body,
		}),
	),
	'stagedQuotes.deleteById': operation(
		'Delete /staged-quotes/{ID}',
		'destructive',
		z.strictObject({
			ID: segment,
			dataErasure: z.boolean().optional(),
			version: z.number(),
			expand: z.array(z.string()).optional(),
		}),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
		}),
		(a) => ({
			path: `/staged-quotes/${encodeURIComponent(a['ID'])}`,
			query: {
				dataErasure: a['dataErasure'],
				version: a['version'],
				expand: a['expand'],
			},
			method: 'DELETE',
		}),
	),
	'stagedQuotes.deleteKeyByKey': operation(
		'Delete /staged-quotes/key={key}',
		'destructive',
		z.strictObject({
			key: segment,
			dataErasure: z.boolean().optional(),
			version: z.number(),
			expand: z.array(z.string()).optional(),
		}),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
		}),
		(a) => ({
			path: `/staged-quotes/key=${encodeURIComponent(a['key'])}`,
			query: {
				dataErasure: a['dataErasure'],
				version: a['version'],
				expand: a['expand'],
			},
			method: 'DELETE',
		}),
	),
	'stagedQuotes.updateById': operation(
		'Update /staged-quotes/{ID}',
		'destructive',
		z.strictObject({
			ID: segment,
			expand: z.array(z.string()).optional(),
			body: z.strictObject({
				version: z.int(),
				actions: z.array(z.record(z.string(), z.json())),
			}),
		}),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
		}),
		(a) => ({
			path: `/staged-quotes/${encodeURIComponent(a['ID'])}`,
			query: { expand: a['expand'] },
			method: 'POST',
			body: a.body,
		}),
	),
	'stagedQuotes.updateKeyByKey': operation(
		'Update /staged-quotes/key={key}',
		'destructive',
		z.strictObject({
			key: segment,
			expand: z.array(z.string()).optional(),
			body: z.strictObject({
				version: z.int(),
				actions: z.array(z.record(z.string(), z.json())),
			}),
		}),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
		}),
		(a) => ({
			path: `/staged-quotes/key=${encodeURIComponent(a['key'])}`,
			query: { expand: a['expand'] },
			method: 'POST',
			body: a.body,
		}),
	),
	'standalonePrices.deleteById': operation(
		'Delete /standalone-prices/{ID}',
		'destructive',
		z.strictObject({
			ID: segment,
			version: z.number(),
			expand: z.array(z.string()).optional(),
		}),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
		}),
		(a) => ({
			path: `/standalone-prices/${encodeURIComponent(a['ID'])}`,
			query: { version: a['version'], expand: a['expand'] },
			method: 'DELETE',
		}),
	),
	'standalonePrices.deleteKeyByKey': operation(
		'Delete /standalone-prices/key={key}',
		'destructive',
		z.strictObject({
			key: segment,
			version: z.number(),
			expand: z.array(z.string()).optional(),
		}),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
		}),
		(a) => ({
			path: `/standalone-prices/key=${encodeURIComponent(a['key'])}`,
			query: { version: a['version'], expand: a['expand'] },
			method: 'DELETE',
		}),
	),
	'standalonePrices.updateById': operation(
		'Update /standalone-prices/{ID}',
		'destructive',
		z.strictObject({
			ID: segment,
			expand: z.array(z.string()).optional(),
			body: z.strictObject({
				version: z.int(),
				actions: z.array(z.record(z.string(), z.json())),
			}),
		}),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
		}),
		(a) => ({
			path: `/standalone-prices/${encodeURIComponent(a['ID'])}`,
			query: { expand: a['expand'] },
			method: 'POST',
			body: a.body,
		}),
	),
	'standalonePrices.updateKeyByKey': operation(
		'Update /standalone-prices/key={key}',
		'destructive',
		z.strictObject({
			key: segment,
			expand: z.array(z.string()).optional(),
			body: z.strictObject({
				version: z.int(),
				actions: z.array(z.record(z.string(), z.json())),
			}),
		}),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
		}),
		(a) => ({
			path: `/standalone-prices/key=${encodeURIComponent(a['key'])}`,
			query: { expand: a['expand'] },
			method: 'POST',
			body: a.body,
		}),
	),
	'states.deleteById': operation(
		'Delete /states/{ID}',
		'destructive',
		z.strictObject({
			ID: segment,
			version: z.number(),
			expand: z.array(z.string()).optional(),
		}),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			name: z.record(z.string(), z.json()).nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
		}),
		(a) => ({
			path: `/states/${encodeURIComponent(a['ID'])}`,
			query: { version: a['version'], expand: a['expand'] },
			method: 'DELETE',
		}),
	),
	'states.deleteKeyByKey': operation(
		'Delete /states/key={key}',
		'destructive',
		z.strictObject({
			key: segment,
			version: z.number(),
			expand: z.array(z.string()).optional(),
		}),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			name: z.record(z.string(), z.json()).nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
		}),
		(a) => ({
			path: `/states/key=${encodeURIComponent(a['key'])}`,
			query: { version: a['version'], expand: a['expand'] },
			method: 'DELETE',
		}),
	),
	'states.updateById': operation(
		'Update /states/{ID}',
		'destructive',
		z.strictObject({
			ID: segment,
			expand: z.array(z.string()).optional(),
			body: z.strictObject({
				version: z.int(),
				actions: z.array(z.record(z.string(), z.json())),
			}),
		}),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			name: z.record(z.string(), z.json()).nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
		}),
		(a) => ({
			path: `/states/${encodeURIComponent(a['ID'])}`,
			query: { expand: a['expand'] },
			method: 'POST',
			body: a.body,
		}),
	),
	'states.updateKeyByKey': operation(
		'Update /states/key={key}',
		'destructive',
		z.strictObject({
			key: segment,
			expand: z.array(z.string()).optional(),
			body: z.strictObject({
				version: z.int(),
				actions: z.array(z.record(z.string(), z.json())),
			}),
		}),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			name: z.record(z.string(), z.json()).nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
		}),
		(a) => ({
			path: `/states/key=${encodeURIComponent(a['key'])}`,
			query: { expand: a['expand'] },
			method: 'POST',
			body: a.body,
		}),
	),
	'stores.deleteById': operation(
		'Delete /stores/{ID}',
		'destructive',
		z.strictObject({
			ID: segment,
			version: z.number(),
			expand: z.array(z.string()).optional(),
		}),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			name: z.record(z.string(), z.json()).nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
		}),
		(a) => ({
			path: `/stores/${encodeURIComponent(a['ID'])}`,
			query: { version: a['version'], expand: a['expand'] },
			method: 'DELETE',
		}),
	),
	'stores.deleteKeyByKey': operation(
		'Delete /stores/key={key}',
		'destructive',
		z.strictObject({
			key: segment,
			version: z.number(),
			expand: z.array(z.string()).optional(),
		}),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			name: z.record(z.string(), z.json()).nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
		}),
		(a) => ({
			path: `/stores/key=${encodeURIComponent(a['key'])}`,
			query: { version: a['version'], expand: a['expand'] },
			method: 'DELETE',
		}),
	),
	'stores.updateById': operation(
		'Update /stores/{ID}',
		'destructive',
		z.strictObject({
			ID: segment,
			expand: z.array(z.string()).optional(),
			body: z.strictObject({
				version: z.int(),
				actions: z.array(z.record(z.string(), z.json())),
			}),
		}),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			name: z.record(z.string(), z.json()).nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
		}),
		(a) => ({
			path: `/stores/${encodeURIComponent(a['ID'])}`,
			query: { expand: a['expand'] },
			method: 'POST',
			body: a.body,
		}),
	),
	'stores.updateKeyByKey': operation(
		'Update /stores/key={key}',
		'destructive',
		z.strictObject({
			key: segment,
			expand: z.array(z.string()).optional(),
			body: z.strictObject({
				version: z.int(),
				actions: z.array(z.record(z.string(), z.json())),
			}),
		}),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			name: z.record(z.string(), z.json()).nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
		}),
		(a) => ({
			path: `/stores/key=${encodeURIComponent(a['key'])}`,
			query: { expand: a['expand'] },
			method: 'POST',
			body: a.body,
		}),
	),
	'subscriptions.create': operation(
		'Create /subscriptions',
		'destructive',
		z.strictObject({
			body: z.strictObject({
				destination: z.record(z.string(), z.json()),
				key: z.string().optional(),
				messages: z.array(z.record(z.string(), z.json())).optional(),
				changes: z.array(z.record(z.string(), z.json())).optional(),
				events: z.array(z.record(z.string(), z.json())).optional(),
				format: z.record(z.string(), z.json()).optional(),
			}),
		}),
		webhookMetadata,
		(a) => ({ path: `/subscriptions`, method: 'POST', body: a.body }),
	),
	'subscriptions.deleteById': operation(
		'Delete /subscriptions/{ID}',
		'destructive',
		z.strictObject({ ID: segment, version: z.number() }),
		webhookMetadata,
		(a) => ({
			path: `/subscriptions/${encodeURIComponent(a['ID'])}`,
			query: { version: a['version'] },
			method: 'DELETE',
		}),
	),
	'subscriptions.deleteKeyByKey': operation(
		'Delete /subscriptions/key={key}',
		'destructive',
		z.strictObject({ key: segment, version: z.number() }),
		webhookMetadata,
		(a) => ({
			path: `/subscriptions/key=${encodeURIComponent(a['key'])}`,
			query: { version: a['version'] },
			method: 'DELETE',
		}),
	),
	'subscriptions.updateById': operation(
		'Update /subscriptions/{ID}',
		'destructive',
		z.strictObject({
			ID: segment,
			body: z.strictObject({
				version: z.int(),
				actions: z.array(z.record(z.string(), z.json())),
			}),
		}),
		webhookMetadata,
		(a) => ({
			path: `/subscriptions/${encodeURIComponent(a['ID'])}`,
			method: 'POST',
			body: a.body,
		}),
	),
	'subscriptions.updateKeyByKey': operation(
		'Update /subscriptions/key={key}',
		'destructive',
		z.strictObject({
			key: segment,
			body: z.strictObject({
				version: z.int(),
				actions: z.array(z.record(z.string(), z.json())),
			}),
		}),
		webhookMetadata,
		(a) => ({
			path: `/subscriptions/key=${encodeURIComponent(a['key'])}`,
			method: 'POST',
			body: a.body,
		}),
	),
	'taxCategories.deleteById': operation(
		'Delete /tax-categories/{ID}',
		'destructive',
		z.strictObject({
			ID: segment,
			version: z.number(),
			expand: z.array(z.string()).optional(),
		}),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			name: z.string().nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
		}),
		(a) => ({
			path: `/tax-categories/${encodeURIComponent(a['ID'])}`,
			query: { version: a['version'], expand: a['expand'] },
			method: 'DELETE',
		}),
	),
	'taxCategories.deleteKeyByKey': operation(
		'Delete /tax-categories/key={key}',
		'destructive',
		z.strictObject({
			key: segment,
			version: z.number(),
			expand: z.array(z.string()).optional(),
		}),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			name: z.string().nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
		}),
		(a) => ({
			path: `/tax-categories/key=${encodeURIComponent(a['key'])}`,
			query: { version: a['version'], expand: a['expand'] },
			method: 'DELETE',
		}),
	),
	'taxCategories.updateById': operation(
		'Update /tax-categories/{ID}',
		'destructive',
		z.strictObject({
			ID: segment,
			expand: z.array(z.string()).optional(),
			body: z.strictObject({
				version: z.int(),
				actions: z.array(z.record(z.string(), z.json())),
			}),
		}),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			name: z.string().nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
		}),
		(a) => ({
			path: `/tax-categories/${encodeURIComponent(a['ID'])}`,
			query: { expand: a['expand'] },
			method: 'POST',
			body: a.body,
		}),
	),
	'taxCategories.updateKeyByKey': operation(
		'Update /tax-categories/key={key}',
		'destructive',
		z.strictObject({
			key: segment,
			expand: z.array(z.string()).optional(),
			body: z.strictObject({
				version: z.int(),
				actions: z.array(z.record(z.string(), z.json())),
			}),
		}),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			name: z.string().nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
		}),
		(a) => ({
			path: `/tax-categories/key=${encodeURIComponent(a['key'])}`,
			query: { expand: a['expand'] },
			method: 'POST',
			body: a.body,
		}),
	),
	'types.deleteById': operation(
		'Delete /types/{ID}',
		'destructive',
		z.strictObject({
			ID: segment,
			version: z.number(),
			expand: z.array(z.string()).optional(),
		}),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			name: z.record(z.string(), z.json()).nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
		}),
		(a) => ({
			path: `/types/${encodeURIComponent(a['ID'])}`,
			query: { version: a['version'], expand: a['expand'] },
			method: 'DELETE',
		}),
	),
	'types.deleteKeyByKey': operation(
		'Delete /types/key={key}',
		'destructive',
		z.strictObject({
			key: segment,
			version: z.number(),
			expand: z.array(z.string()).optional(),
		}),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			name: z.record(z.string(), z.json()).nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
		}),
		(a) => ({
			path: `/types/key=${encodeURIComponent(a['key'])}`,
			query: { version: a['version'], expand: a['expand'] },
			method: 'DELETE',
		}),
	),
	'types.updateById': operation(
		'Update /types/{ID}',
		'destructive',
		z.strictObject({
			ID: segment,
			expand: z.array(z.string()).optional(),
			body: z.strictObject({
				version: z.int(),
				actions: z.array(z.record(z.string(), z.json())),
			}),
		}),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			name: z.record(z.string(), z.json()).nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
		}),
		(a) => ({
			path: `/types/${encodeURIComponent(a['ID'])}`,
			query: { expand: a['expand'] },
			method: 'POST',
			body: a.body,
		}),
	),
	'types.updateKeyByKey': operation(
		'Update /types/key={key}',
		'destructive',
		z.strictObject({
			key: segment,
			expand: z.array(z.string()).optional(),
			body: z.strictObject({
				version: z.int(),
				actions: z.array(z.record(z.string(), z.json())),
			}),
		}),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			name: z.record(z.string(), z.json()).nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
		}),
		(a) => ({
			path: `/types/key=${encodeURIComponent(a['key'])}`,
			query: { expand: a['expand'] },
			method: 'POST',
			body: a.body,
		}),
	),
	'variants.deleteById': operation(
		'Delete /variants/{ID}',
		'destructive',
		z.strictObject({
			ID: segment,
			version: z.number(),
			expand: z.array(z.string()).optional(),
		}),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
			published: z.boolean().nullish(),
		}),
		(a) => ({
			path: `/variants/${encodeURIComponent(a['ID'])}`,
			query: { version: a['version'], expand: a['expand'] },
			method: 'DELETE',
		}),
	),
	'variants.deleteKeyByKey': operation(
		'Delete /variants/key={key}',
		'destructive',
		z.strictObject({
			key: segment,
			version: z.number(),
			expand: z.array(z.string()).optional(),
		}),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
			published: z.boolean().nullish(),
		}),
		(a) => ({
			path: `/variants/key=${encodeURIComponent(a['key'])}`,
			query: { version: a['version'], expand: a['expand'] },
			method: 'DELETE',
		}),
	),
	'variants.updateById': operation(
		'Update /variants/{ID}',
		'destructive',
		z.strictObject({
			ID: segment,
			expand: z.array(z.string()).optional(),
			body: z.strictObject({
				version: z.int(),
				actions: z.array(z.record(z.string(), z.json())),
			}),
		}),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
			published: z.boolean().nullish(),
		}),
		(a) => ({
			path: `/variants/${encodeURIComponent(a['ID'])}`,
			query: { expand: a['expand'] },
			method: 'POST',
			body: a.body,
		}),
	),
	'variants.updateKeyByKey': operation(
		'Update /variants/key={key}',
		'destructive',
		z.strictObject({
			key: segment,
			expand: z.array(z.string()).optional(),
			body: z.strictObject({
				version: z.int(),
				actions: z.array(z.record(z.string(), z.json())),
			}),
		}),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
			published: z.boolean().nullish(),
		}),
		(a) => ({
			path: `/variants/key=${encodeURIComponent(a['key'])}`,
			query: { expand: a['expand'] },
			method: 'POST',
			body: a.body,
		}),
	),
	'zones.deleteById': operation(
		'Delete /zones/{ID}',
		'destructive',
		z.strictObject({
			ID: segment,
			version: z.number(),
			expand: z.array(z.string()).optional(),
		}),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			name: z.string().nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
		}),
		(a) => ({
			path: `/zones/${encodeURIComponent(a['ID'])}`,
			query: { version: a['version'], expand: a['expand'] },
			method: 'DELETE',
		}),
	),
	'zones.deleteKeyByKey': operation(
		'Delete /zones/key={key}',
		'destructive',
		z.strictObject({
			key: segment,
			version: z.number(),
			expand: z.array(z.string()).optional(),
		}),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			name: z.string().nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
		}),
		(a) => ({
			path: `/zones/key=${encodeURIComponent(a['key'])}`,
			query: { version: a['version'], expand: a['expand'] },
			method: 'DELETE',
		}),
	),
	'zones.updateById': operation(
		'Update /zones/{ID}',
		'destructive',
		z.strictObject({
			ID: segment,
			expand: z.array(z.string()).optional(),
			body: z.strictObject({
				version: z.int(),
				actions: z.array(z.record(z.string(), z.json())),
			}),
		}),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			name: z.string().nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
		}),
		(a) => ({
			path: `/zones/${encodeURIComponent(a['ID'])}`,
			query: { expand: a['expand'] },
			method: 'POST',
			body: a.body,
		}),
	),
	'zones.updateKeyByKey': operation(
		'Update /zones/key={key}',
		'destructive',
		z.strictObject({
			key: segment,
			expand: z.array(z.string()).optional(),
			body: z.strictObject({
				version: z.int(),
				actions: z.array(z.record(z.string(), z.json())),
			}),
		}),
		z.looseObject({
			id: z.string(),
			version: z.int().nullish(),
			name: z.string().nullish(),
			key: z.string().nullish(),
			createdAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
		}),
		(a) => ({
			path: `/zones/key=${encodeURIComponent(a['key'])}`,
			query: { expand: a['expand'] },
			method: 'POST',
			body: a.body,
		}),
	),
};
export const commercetoolsEndpoints = {
	project: {
		get: operations['project.get'].endpoint,
		update: operations['project.update'].endpoint,
	},
	asAssociate: {
		getByAssociateIdBusinessUnits:
			operations['asAssociate.getByAssociateIdBusinessUnits'].endpoint,
		getByAssociateIdBusinessUnitsById:
			operations['asAssociate.getByAssociateIdBusinessUnitsById'].endpoint,
		getByAssociateIdBusinessUnitsKeyByKey:
			operations['asAssociate.getByAssociateIdBusinessUnitsKeyByKey'].endpoint,
		getByAssociateIdInBusinessUnitKeyByBusinessUnitKeyApprovalFlows:
			operations[
				'asAssociate.getByAssociateIdInBusinessUnitKeyByBusinessUnitKeyApprovalFlows'
			].endpoint,
		getByAssociateIdInBusinessUnitKeyByBusinessUnitKeyApprovalFlowsById:
			operations[
				'asAssociate.getByAssociateIdInBusinessUnitKeyByBusinessUnitKeyApprovalFlowsById'
			].endpoint,
		getByAssociateIdInBusinessUnitKeyByBusinessUnitKeyApprovalRules:
			operations[
				'asAssociate.getByAssociateIdInBusinessUnitKeyByBusinessUnitKeyApprovalRules'
			].endpoint,
		getByAssociateIdInBusinessUnitKeyByBusinessUnitKeyApprovalRulesById:
			operations[
				'asAssociate.getByAssociateIdInBusinessUnitKeyByBusinessUnitKeyApprovalRulesById'
			].endpoint,
		getByAssociateIdInBusinessUnitKeyByBusinessUnitKeyApprovalRulesKeyByKey:
			operations[
				'asAssociate.getByAssociateIdInBusinessUnitKeyByBusinessUnitKeyApprovalRulesKeyByKey'
			].endpoint,
		getByAssociateIdInBusinessUnitKeyByBusinessUnitKeyCarts:
			operations[
				'asAssociate.getByAssociateIdInBusinessUnitKeyByBusinessUnitKeyCarts'
			].endpoint,
		getByAssociateIdInBusinessUnitKeyByBusinessUnitKeyCartsById:
			operations[
				'asAssociate.getByAssociateIdInBusinessUnitKeyByBusinessUnitKeyCartsById'
			].endpoint,
		getByAssociateIdInBusinessUnitKeyByBusinessUnitKeyCartsKeyByKey:
			operations[
				'asAssociate.getByAssociateIdInBusinessUnitKeyByBusinessUnitKeyCartsKeyByKey'
			].endpoint,
		getByAssociateIdInBusinessUnitKeyByBusinessUnitKeyOrders:
			operations[
				'asAssociate.getByAssociateIdInBusinessUnitKeyByBusinessUnitKeyOrders'
			].endpoint,
		getByAssociateIdInBusinessUnitKeyByBusinessUnitKeyOrdersById:
			operations[
				'asAssociate.getByAssociateIdInBusinessUnitKeyByBusinessUnitKeyOrdersById'
			].endpoint,
		getByAssociateIdInBusinessUnitKeyByBusinessUnitKeyOrdersOrderNumberByOrderNumber:
			operations[
				'asAssociate.getByAssociateIdInBusinessUnitKeyByBusinessUnitKeyOrdersOrderNumberByOrderNumber'
			].endpoint,
		getByAssociateIdInBusinessUnitKeyByBusinessUnitKeyQuoteRequests:
			operations[
				'asAssociate.getByAssociateIdInBusinessUnitKeyByBusinessUnitKeyQuoteRequests'
			].endpoint,
		getByAssociateIdInBusinessUnitKeyByBusinessUnitKeyQuoteRequestsById:
			operations[
				'asAssociate.getByAssociateIdInBusinessUnitKeyByBusinessUnitKeyQuoteRequestsById'
			].endpoint,
		getByAssociateIdInBusinessUnitKeyByBusinessUnitKeyQuoteRequestsKeyByKey:
			operations[
				'asAssociate.getByAssociateIdInBusinessUnitKeyByBusinessUnitKeyQuoteRequestsKeyByKey'
			].endpoint,
		getByAssociateIdInBusinessUnitKeyByBusinessUnitKeyQuotes:
			operations[
				'asAssociate.getByAssociateIdInBusinessUnitKeyByBusinessUnitKeyQuotes'
			].endpoint,
		getByAssociateIdInBusinessUnitKeyByBusinessUnitKeyQuotesById:
			operations[
				'asAssociate.getByAssociateIdInBusinessUnitKeyByBusinessUnitKeyQuotesById'
			].endpoint,
		getByAssociateIdInBusinessUnitKeyByBusinessUnitKeyQuotesKeyByKey:
			operations[
				'asAssociate.getByAssociateIdInBusinessUnitKeyByBusinessUnitKeyQuotesKeyByKey'
			].endpoint,
		getByAssociateIdInBusinessUnitKeyByBusinessUnitKeyShoppingLists:
			operations[
				'asAssociate.getByAssociateIdInBusinessUnitKeyByBusinessUnitKeyShoppingLists'
			].endpoint,
		getByAssociateIdInBusinessUnitKeyByBusinessUnitKeyShoppingListsById:
			operations[
				'asAssociate.getByAssociateIdInBusinessUnitKeyByBusinessUnitKeyShoppingListsById'
			].endpoint,
		getByAssociateIdInBusinessUnitKeyByBusinessUnitKeyShoppingListsKeyByKey:
			operations[
				'asAssociate.getByAssociateIdInBusinessUnitKeyByBusinessUnitKeyShoppingListsKeyByKey'
			].endpoint,
		deleteByAssociateIdInBusinessUnitKeyByBusinessUnitKeyCartsById:
			operations[
				'asAssociate.deleteByAssociateIdInBusinessUnitKeyByBusinessUnitKeyCartsById'
			].endpoint,
		deleteByAssociateIdInBusinessUnitKeyByBusinessUnitKeyCartsKeyByKey:
			operations[
				'asAssociate.deleteByAssociateIdInBusinessUnitKeyByBusinessUnitKeyCartsKeyByKey'
			].endpoint,
		deleteByAssociateIdInBusinessUnitKeyByBusinessUnitKeyShoppingListsById:
			operations[
				'asAssociate.deleteByAssociateIdInBusinessUnitKeyByBusinessUnitKeyShoppingListsById'
			].endpoint,
		deleteByAssociateIdInBusinessUnitKeyByBusinessUnitKeyShoppingListsKeyByKey:
			operations[
				'asAssociate.deleteByAssociateIdInBusinessUnitKeyByBusinessUnitKeyShoppingListsKeyByKey'
			].endpoint,
		updateByAssociateIdBusinessUnits:
			operations['asAssociate.updateByAssociateIdBusinessUnits'].endpoint,
		updateByAssociateIdBusinessUnitsById:
			operations['asAssociate.updateByAssociateIdBusinessUnitsById'].endpoint,
		updateByAssociateIdBusinessUnitsKeyByKey:
			operations['asAssociate.updateByAssociateIdBusinessUnitsKeyByKey']
				.endpoint,
		updateByAssociateIdInBusinessUnitKeyByBusinessUnitKeyApprovalFlowsById:
			operations[
				'asAssociate.updateByAssociateIdInBusinessUnitKeyByBusinessUnitKeyApprovalFlowsById'
			].endpoint,
		updateByAssociateIdInBusinessUnitKeyByBusinessUnitKeyApprovalRules:
			operations[
				'asAssociate.updateByAssociateIdInBusinessUnitKeyByBusinessUnitKeyApprovalRules'
			].endpoint,
		updateByAssociateIdInBusinessUnitKeyByBusinessUnitKeyApprovalRulesById:
			operations[
				'asAssociate.updateByAssociateIdInBusinessUnitKeyByBusinessUnitKeyApprovalRulesById'
			].endpoint,
		updateByAssociateIdInBusinessUnitKeyByBusinessUnitKeyApprovalRulesKeyByKey:
			operations[
				'asAssociate.updateByAssociateIdInBusinessUnitKeyByBusinessUnitKeyApprovalRulesKeyByKey'
			].endpoint,
		updateByAssociateIdInBusinessUnitKeyByBusinessUnitKeyCarts:
			operations[
				'asAssociate.updateByAssociateIdInBusinessUnitKeyByBusinessUnitKeyCarts'
			].endpoint,
		updateByAssociateIdInBusinessUnitKeyByBusinessUnitKeyCartsById:
			operations[
				'asAssociate.updateByAssociateIdInBusinessUnitKeyByBusinessUnitKeyCartsById'
			].endpoint,
		updateByAssociateIdInBusinessUnitKeyByBusinessUnitKeyCartsKeyByKey:
			operations[
				'asAssociate.updateByAssociateIdInBusinessUnitKeyByBusinessUnitKeyCartsKeyByKey'
			].endpoint,
		updateByAssociateIdInBusinessUnitKeyByBusinessUnitKeyCartsReplicate:
			operations[
				'asAssociate.updateByAssociateIdInBusinessUnitKeyByBusinessUnitKeyCartsReplicate'
			].endpoint,
		updateByAssociateIdInBusinessUnitKeyByBusinessUnitKeyOrders:
			operations[
				'asAssociate.updateByAssociateIdInBusinessUnitKeyByBusinessUnitKeyOrders'
			].endpoint,
		updateByAssociateIdInBusinessUnitKeyByBusinessUnitKeyOrdersById:
			operations[
				'asAssociate.updateByAssociateIdInBusinessUnitKeyByBusinessUnitKeyOrdersById'
			].endpoint,
		updateByAssociateIdInBusinessUnitKeyByBusinessUnitKeyOrdersOrderNumberByOrderNumber:
			operations[
				'asAssociate.updateByAssociateIdInBusinessUnitKeyByBusinessUnitKeyOrdersOrderNumberByOrderNumber'
			].endpoint,
		updateByAssociateIdInBusinessUnitKeyByBusinessUnitKeyOrdersQuotes:
			operations[
				'asAssociate.updateByAssociateIdInBusinessUnitKeyByBusinessUnitKeyOrdersQuotes'
			].endpoint,
		updateByAssociateIdInBusinessUnitKeyByBusinessUnitKeyQuoteRequests:
			operations[
				'asAssociate.updateByAssociateIdInBusinessUnitKeyByBusinessUnitKeyQuoteRequests'
			].endpoint,
		updateByAssociateIdInBusinessUnitKeyByBusinessUnitKeyQuoteRequestsById:
			operations[
				'asAssociate.updateByAssociateIdInBusinessUnitKeyByBusinessUnitKeyQuoteRequestsById'
			].endpoint,
		updateByAssociateIdInBusinessUnitKeyByBusinessUnitKeyQuoteRequestsKeyByKey:
			operations[
				'asAssociate.updateByAssociateIdInBusinessUnitKeyByBusinessUnitKeyQuoteRequestsKeyByKey'
			].endpoint,
		updateByAssociateIdInBusinessUnitKeyByBusinessUnitKeyQuotesById:
			operations[
				'asAssociate.updateByAssociateIdInBusinessUnitKeyByBusinessUnitKeyQuotesById'
			].endpoint,
		updateByAssociateIdInBusinessUnitKeyByBusinessUnitKeyQuotesKeyByKey:
			operations[
				'asAssociate.updateByAssociateIdInBusinessUnitKeyByBusinessUnitKeyQuotesKeyByKey'
			].endpoint,
		updateByAssociateIdInBusinessUnitKeyByBusinessUnitKeyShoppingLists:
			operations[
				'asAssociate.updateByAssociateIdInBusinessUnitKeyByBusinessUnitKeyShoppingLists'
			].endpoint,
		updateByAssociateIdInBusinessUnitKeyByBusinessUnitKeyShoppingListsById:
			operations[
				'asAssociate.updateByAssociateIdInBusinessUnitKeyByBusinessUnitKeyShoppingListsById'
			].endpoint,
		updateByAssociateIdInBusinessUnitKeyByBusinessUnitKeyShoppingListsKeyByKey:
			operations[
				'asAssociate.updateByAssociateIdInBusinessUnitKeyByBusinessUnitKeyShoppingListsKeyByKey'
			].endpoint,
	},
	associateRoles: {
		getById: operations['associateRoles.getById'].endpoint,
		getKeyByKey: operations['associateRoles.getKeyByKey'].endpoint,
		list: operations['associateRoles.list'].endpoint,
		create: operations['associateRoles.create'].endpoint,
		deleteById: operations['associateRoles.deleteById'].endpoint,
		deleteKeyByKey: operations['associateRoles.deleteKeyByKey'].endpoint,
		updateById: operations['associateRoles.updateById'].endpoint,
		updateKeyByKey: operations['associateRoles.updateKeyByKey'].endpoint,
	},
	attributeGroups: {
		create: operations['attributeGroups.create'].endpoint,
		getById: operations['attributeGroups.getById'].endpoint,
		getKeyByKey: operations['attributeGroups.getKeyByKey'].endpoint,
		list: operations['attributeGroups.list'].endpoint,
		deleteById: operations['attributeGroups.deleteById'].endpoint,
		deleteKeyByKey: operations['attributeGroups.deleteKeyByKey'].endpoint,
		updateById: operations['attributeGroups.updateById'].endpoint,
		updateKeyByKey: operations['attributeGroups.updateKeyByKey'].endpoint,
	},
	businessUnits: {
		getByBusinessUnitIdAssociatesByAssociateId:
			operations['businessUnits.getByBusinessUnitIdAssociatesByAssociateId']
				.endpoint,
		getById: operations['businessUnits.getById'].endpoint,
		getKeyByKey: operations['businessUnits.getKeyByKey'].endpoint,
		getKeyByKeyAssociatesByAssociateId:
			operations['businessUnits.getKeyByKeyAssociatesByAssociateId'].endpoint,
		list: operations['businessUnits.list'].endpoint,
		listSearchIndexingStatus:
			operations['businessUnits.listSearchIndexingStatus'].endpoint,
		search: operations['businessUnits.search'].endpoint,
		create: operations['businessUnits.create'].endpoint,
		deleteById: operations['businessUnits.deleteById'].endpoint,
		deleteKeyByKey: operations['businessUnits.deleteKeyByKey'].endpoint,
		updateById: operations['businessUnits.updateById'].endpoint,
		updateKeyByKey: operations['businessUnits.updateKeyByKey'].endpoint,
	},
	cartDiscounts: {
		getById: operations['cartDiscounts.getById'].endpoint,
		getKeyByKey: operations['cartDiscounts.getKeyByKey'].endpoint,
		list: operations['cartDiscounts.list'].endpoint,
		create: operations['cartDiscounts.create'].endpoint,
		deleteById: operations['cartDiscounts.deleteById'].endpoint,
		deleteKeyByKey: operations['cartDiscounts.deleteKeyByKey'].endpoint,
		updateById: operations['cartDiscounts.updateById'].endpoint,
		updateKeyByKey: operations['cartDiscounts.updateKeyByKey'].endpoint,
	},
	carts: {
		getById: operations['carts.getById'].endpoint,
		getCustomerIdByCustomerId:
			operations['carts.getCustomerIdByCustomerId'].endpoint,
		getKeyByKey: operations['carts.getKeyByKey'].endpoint,
		list: operations['carts.list'].endpoint,
		create: operations['carts.create'].endpoint,
		createReplicate: operations['carts.createReplicate'].endpoint,
		deleteById: operations['carts.deleteById'].endpoint,
		deleteKeyByKey: operations['carts.deleteKeyByKey'].endpoint,
		updateById: operations['carts.updateById'].endpoint,
		updateCustomerIdByCustomerIdMerge:
			operations['carts.updateCustomerIdByCustomerIdMerge'].endpoint,
		updateKeyByKey: operations['carts.updateKeyByKey'].endpoint,
	},
	categories: {
		create: operations['categories.create'].endpoint,
		getById: operations['categories.getById'].endpoint,
		getKeyByKey: operations['categories.getKeyByKey'].endpoint,
		list: operations['categories.list'].endpoint,
		deleteById: operations['categories.deleteById'].endpoint,
		deleteKeyByKey: operations['categories.deleteKeyByKey'].endpoint,
		updateById: operations['categories.updateById'].endpoint,
		updateKeyByKey: operations['categories.updateKeyByKey'].endpoint,
	},
	channels: {
		create: operations['channels.create'].endpoint,
		getById: operations['channels.getById'].endpoint,
		getKeyByKey: operations['channels.getKeyByKey'].endpoint,
		list: operations['channels.list'].endpoint,
		deleteById: operations['channels.deleteById'].endpoint,
		deleteKeyByKey: operations['channels.deleteKeyByKey'].endpoint,
		updateById: operations['channels.updateById'].endpoint,
		updateKeyByKey: operations['channels.updateKeyByKey'].endpoint,
	},
	customObjects: {
		create: operations['customObjects.create'].endpoint,
		getByContainer: operations['customObjects.getByContainer'].endpoint,
		getByContainerByKey:
			operations['customObjects.getByContainerByKey'].endpoint,
		list: operations['customObjects.list'].endpoint,
		deleteByContainerByKey:
			operations['customObjects.deleteByContainerByKey'].endpoint,
	},
	customerGroups: {
		getById: operations['customerGroups.getById'].endpoint,
		getKeyByKey: operations['customerGroups.getKeyByKey'].endpoint,
		list: operations['customerGroups.list'].endpoint,
		create: operations['customerGroups.create'].endpoint,
		deleteById: operations['customerGroups.deleteById'].endpoint,
		deleteKeyByKey: operations['customerGroups.deleteKeyByKey'].endpoint,
		updateById: operations['customerGroups.updateById'].endpoint,
		updateKeyByKey: operations['customerGroups.updateKeyByKey'].endpoint,
	},
	customers: {
		getById: operations['customers.getById'].endpoint,
		getKeyByKey: operations['customers.getKeyByKey'].endpoint,
		list: operations['customers.list'].endpoint,
		listSearchIndexingStatus:
			operations['customers.listSearchIndexingStatus'].endpoint,
		search: operations['customers.search'].endpoint,
		create: operations['customers.create'].endpoint,
		deleteById: operations['customers.deleteById'].endpoint,
		deleteKeyByKey: operations['customers.deleteKeyByKey'].endpoint,
		updateById: operations['customers.updateById'].endpoint,
		updateKeyByKey: operations['customers.updateKeyByKey'].endpoint,
	},
	discountCodes: {
		getById: operations['discountCodes.getById'].endpoint,
		getKeyByKey: operations['discountCodes.getKeyByKey'].endpoint,
		list: operations['discountCodes.list'].endpoint,
		create: operations['discountCodes.create'].endpoint,
		deleteById: operations['discountCodes.deleteById'].endpoint,
		deleteKeyByKey: operations['discountCodes.deleteKeyByKey'].endpoint,
		updateById: operations['discountCodes.updateById'].endpoint,
		updateKeyByKey: operations['discountCodes.updateKeyByKey'].endpoint,
	},
	discountGroups: {
		getById: operations['discountGroups.getById'].endpoint,
		getKeyByKey: operations['discountGroups.getKeyByKey'].endpoint,
		list: operations['discountGroups.list'].endpoint,
		create: operations['discountGroups.create'].endpoint,
		deleteById: operations['discountGroups.deleteById'].endpoint,
		deleteKeyByKey: operations['discountGroups.deleteKeyByKey'].endpoint,
		updateById: operations['discountGroups.updateById'].endpoint,
		updateKeyByKey: operations['discountGroups.updateKeyByKey'].endpoint,
	},
	inStore: {
		getKeyByStoreKeyBusinessUnits:
			operations['inStore.getKeyByStoreKeyBusinessUnits'].endpoint,
		getKeyByStoreKeyBusinessUnitsByBusinessUnitIdAssociatesByAssociateId:
			operations[
				'inStore.getKeyByStoreKeyBusinessUnitsByBusinessUnitIdAssociatesByAssociateId'
			].endpoint,
		getKeyByStoreKeyBusinessUnitsById:
			operations['inStore.getKeyByStoreKeyBusinessUnitsById'].endpoint,
		getKeyByStoreKeyBusinessUnitsKeyByKey:
			operations['inStore.getKeyByStoreKeyBusinessUnitsKeyByKey'].endpoint,
		getKeyByStoreKeyBusinessUnitsKeyByKeyAssociatesByAssociateId:
			operations[
				'inStore.getKeyByStoreKeyBusinessUnitsKeyByKeyAssociatesByAssociateId'
			].endpoint,
		getKeyByStoreKeyCartDiscounts:
			operations['inStore.getKeyByStoreKeyCartDiscounts'].endpoint,
		getKeyByStoreKeyCartDiscountsById:
			operations['inStore.getKeyByStoreKeyCartDiscountsById'].endpoint,
		getKeyByStoreKeyCartDiscountsKeyByKey:
			operations['inStore.getKeyByStoreKeyCartDiscountsKeyByKey'].endpoint,
		getKeyByStoreKeyCarts: operations['inStore.getKeyByStoreKeyCarts'].endpoint,
		getKeyByStoreKeyCartsById:
			operations['inStore.getKeyByStoreKeyCartsById'].endpoint,
		getKeyByStoreKeyCartsCustomerIdByCustomerId:
			operations['inStore.getKeyByStoreKeyCartsCustomerIdByCustomerId']
				.endpoint,
		getKeyByStoreKeyCartsKeyByKey:
			operations['inStore.getKeyByStoreKeyCartsKeyByKey'].endpoint,
		getKeyByStoreKeyCategories:
			operations['inStore.getKeyByStoreKeyCategories'].endpoint,
		getKeyByStoreKeyCategoriesById:
			operations['inStore.getKeyByStoreKeyCategoriesById'].endpoint,
		getKeyByStoreKeyCategoriesKeyByKey:
			operations['inStore.getKeyByStoreKeyCategoriesKeyByKey'].endpoint,
		getKeyByStoreKeyCustomers:
			operations['inStore.getKeyByStoreKeyCustomers'].endpoint,
		getKeyByStoreKeyCustomersById:
			operations['inStore.getKeyByStoreKeyCustomersById'].endpoint,
		getKeyByStoreKeyCustomersKeyByKey:
			operations['inStore.getKeyByStoreKeyCustomersKeyByKey'].endpoint,
		getKeyByStoreKeyDiscountCodes:
			operations['inStore.getKeyByStoreKeyDiscountCodes'].endpoint,
		getKeyByStoreKeyDiscountCodesById:
			operations['inStore.getKeyByStoreKeyDiscountCodesById'].endpoint,
		getKeyByStoreKeyDiscountCodesKeyByKey:
			operations['inStore.getKeyByStoreKeyDiscountCodesKeyByKey'].endpoint,
		getKeyByStoreKeyOrders:
			operations['inStore.getKeyByStoreKeyOrders'].endpoint,
		getKeyByStoreKeyOrdersById:
			operations['inStore.getKeyByStoreKeyOrdersById'].endpoint,
		getKeyByStoreKeyOrdersOrderNumberByOrderNumber:
			operations['inStore.getKeyByStoreKeyOrdersOrderNumberByOrderNumber']
				.endpoint,
		getKeyByStoreKeyProductProjectionsById:
			operations['inStore.getKeyByStoreKeyProductProjectionsById'].endpoint,
		getKeyByStoreKeyProductProjectionsByIdVariantAttributes:
			operations[
				'inStore.getKeyByStoreKeyProductProjectionsByIdVariantAttributes'
			].endpoint,
		getKeyByStoreKeyProductProjectionsKeyByKey:
			operations['inStore.getKeyByStoreKeyProductProjectionsKeyByKey'].endpoint,
		getKeyByStoreKeyProductProjectionsKeyByKeyVariantAttributes:
			operations[
				'inStore.getKeyByStoreKeyProductProjectionsKeyByKeyVariantAttributes'
			].endpoint,
		getKeyByStoreKeyProductSelectionAssignments:
			operations['inStore.getKeyByStoreKeyProductSelectionAssignments']
				.endpoint,
		getKeyByStoreKeyProductTailoring:
			operations['inStore.getKeyByStoreKeyProductTailoring'].endpoint,
		getKeyByStoreKeyProductsByProductIDProductTailoring:
			operations['inStore.getKeyByStoreKeyProductsByProductIDProductTailoring']
				.endpoint,
		getKeyByStoreKeyProductsKeyByProductKeyProductTailoring:
			operations[
				'inStore.getKeyByStoreKeyProductsKeyByProductKeyProductTailoring'
			].endpoint,
		getKeyByStoreKeyQuoteRequests:
			operations['inStore.getKeyByStoreKeyQuoteRequests'].endpoint,
		getKeyByStoreKeyQuoteRequestsById:
			operations['inStore.getKeyByStoreKeyQuoteRequestsById'].endpoint,
		getKeyByStoreKeyQuoteRequestsKeyByKey:
			operations['inStore.getKeyByStoreKeyQuoteRequestsKeyByKey'].endpoint,
		getKeyByStoreKeyQuotes:
			operations['inStore.getKeyByStoreKeyQuotes'].endpoint,
		getKeyByStoreKeyQuotesById:
			operations['inStore.getKeyByStoreKeyQuotesById'].endpoint,
		getKeyByStoreKeyQuotesKeyByKey:
			operations['inStore.getKeyByStoreKeyQuotesKeyByKey'].endpoint,
		getKeyByStoreKeyShippingMethodsMatchingCart:
			operations['inStore.getKeyByStoreKeyShippingMethodsMatchingCart']
				.endpoint,
		getKeyByStoreKeyShoppingLists:
			operations['inStore.getKeyByStoreKeyShoppingLists'].endpoint,
		getKeyByStoreKeyShoppingListsById:
			operations['inStore.getKeyByStoreKeyShoppingListsById'].endpoint,
		getKeyByStoreKeyShoppingListsKeyByKey:
			operations['inStore.getKeyByStoreKeyShoppingListsKeyByKey'].endpoint,
		getKeyByStoreKeyStagedQuotes:
			operations['inStore.getKeyByStoreKeyStagedQuotes'].endpoint,
		getKeyByStoreKeyStagedQuotesById:
			operations['inStore.getKeyByStoreKeyStagedQuotesById'].endpoint,
		getKeyByStoreKeyStagedQuotesKeyByKey:
			operations['inStore.getKeyByStoreKeyStagedQuotesKeyByKey'].endpoint,
		getKeyByStoreKeyVariantProjections:
			operations['inStore.getKeyByStoreKeyVariantProjections'].endpoint,
		getKeyByStoreKeyVariantProjectionsById:
			operations['inStore.getKeyByStoreKeyVariantProjectionsById'].endpoint,
		getKeyByStoreKeyVariantProjectionsKeyByKey:
			operations['inStore.getKeyByStoreKeyVariantProjectionsKeyByKey'].endpoint,
		deleteKeyByStoreKeyBusinessUnitsById:
			operations['inStore.deleteKeyByStoreKeyBusinessUnitsById'].endpoint,
		deleteKeyByStoreKeyBusinessUnitsKeyByKey:
			operations['inStore.deleteKeyByStoreKeyBusinessUnitsKeyByKey'].endpoint,
		deleteKeyByStoreKeyCartDiscountsById:
			operations['inStore.deleteKeyByStoreKeyCartDiscountsById'].endpoint,
		deleteKeyByStoreKeyCartDiscountsKeyByKey:
			operations['inStore.deleteKeyByStoreKeyCartDiscountsKeyByKey'].endpoint,
		deleteKeyByStoreKeyCartsById:
			operations['inStore.deleteKeyByStoreKeyCartsById'].endpoint,
		deleteKeyByStoreKeyCartsKeyByKey:
			operations['inStore.deleteKeyByStoreKeyCartsKeyByKey'].endpoint,
		deleteKeyByStoreKeyCategoriesById:
			operations['inStore.deleteKeyByStoreKeyCategoriesById'].endpoint,
		deleteKeyByStoreKeyCategoriesKeyByKey:
			operations['inStore.deleteKeyByStoreKeyCategoriesKeyByKey'].endpoint,
		deleteKeyByStoreKeyCustomersById:
			operations['inStore.deleteKeyByStoreKeyCustomersById'].endpoint,
		deleteKeyByStoreKeyCustomersKeyByKey:
			operations['inStore.deleteKeyByStoreKeyCustomersKeyByKey'].endpoint,
		deleteKeyByStoreKeyOrdersById:
			operations['inStore.deleteKeyByStoreKeyOrdersById'].endpoint,
		deleteKeyByStoreKeyOrdersOrderNumberByOrderNumber:
			operations['inStore.deleteKeyByStoreKeyOrdersOrderNumberByOrderNumber']
				.endpoint,
		deleteKeyByStoreKeyProductsByProductIDProductTailoring:
			operations[
				'inStore.deleteKeyByStoreKeyProductsByProductIDProductTailoring'
			].endpoint,
		deleteKeyByStoreKeyProductsKeyByProductKeyProductTailoring:
			operations[
				'inStore.deleteKeyByStoreKeyProductsKeyByProductKeyProductTailoring'
			].endpoint,
		deleteKeyByStoreKeyQuoteRequestsById:
			operations['inStore.deleteKeyByStoreKeyQuoteRequestsById'].endpoint,
		deleteKeyByStoreKeyQuoteRequestsKeyByKey:
			operations['inStore.deleteKeyByStoreKeyQuoteRequestsKeyByKey'].endpoint,
		deleteKeyByStoreKeyQuotesById:
			operations['inStore.deleteKeyByStoreKeyQuotesById'].endpoint,
		deleteKeyByStoreKeyQuotesKeyByKey:
			operations['inStore.deleteKeyByStoreKeyQuotesKeyByKey'].endpoint,
		deleteKeyByStoreKeyShoppingListsById:
			operations['inStore.deleteKeyByStoreKeyShoppingListsById'].endpoint,
		deleteKeyByStoreKeyShoppingListsKeyByKey:
			operations['inStore.deleteKeyByStoreKeyShoppingListsKeyByKey'].endpoint,
		deleteKeyByStoreKeyStagedQuotesById:
			operations['inStore.deleteKeyByStoreKeyStagedQuotesById'].endpoint,
		deleteKeyByStoreKeyStagedQuotesKeyByKey:
			operations['inStore.deleteKeyByStoreKeyStagedQuotesKeyByKey'].endpoint,
		updateKeyByStoreKeyBusinessUnits:
			operations['inStore.updateKeyByStoreKeyBusinessUnits'].endpoint,
		updateKeyByStoreKeyBusinessUnitsById:
			operations['inStore.updateKeyByStoreKeyBusinessUnitsById'].endpoint,
		updateKeyByStoreKeyBusinessUnitsKeyByKey:
			operations['inStore.updateKeyByStoreKeyBusinessUnitsKeyByKey'].endpoint,
		updateKeyByStoreKeyCartDiscounts:
			operations['inStore.updateKeyByStoreKeyCartDiscounts'].endpoint,
		updateKeyByStoreKeyCartDiscountsById:
			operations['inStore.updateKeyByStoreKeyCartDiscountsById'].endpoint,
		updateKeyByStoreKeyCartDiscountsKeyByKey:
			operations['inStore.updateKeyByStoreKeyCartDiscountsKeyByKey'].endpoint,
		updateKeyByStoreKeyCarts:
			operations['inStore.updateKeyByStoreKeyCarts'].endpoint,
		updateKeyByStoreKeyCartsById:
			operations['inStore.updateKeyByStoreKeyCartsById'].endpoint,
		updateKeyByStoreKeyCartsCustomerIdByCustomerIdMerge:
			operations['inStore.updateKeyByStoreKeyCartsCustomerIdByCustomerIdMerge']
				.endpoint,
		updateKeyByStoreKeyCartsKeyByKey:
			operations['inStore.updateKeyByStoreKeyCartsKeyByKey'].endpoint,
		updateKeyByStoreKeyCartsReplicate:
			operations['inStore.updateKeyByStoreKeyCartsReplicate'].endpoint,
		updateKeyByStoreKeyCategories:
			operations['inStore.updateKeyByStoreKeyCategories'].endpoint,
		updateKeyByStoreKeyCategoriesById:
			operations['inStore.updateKeyByStoreKeyCategoriesById'].endpoint,
		updateKeyByStoreKeyCategoriesKeyByKey:
			operations['inStore.updateKeyByStoreKeyCategoriesKeyByKey'].endpoint,
		updateKeyByStoreKeyCustomers:
			operations['inStore.updateKeyByStoreKeyCustomers'].endpoint,
		updateKeyByStoreKeyCustomersById:
			operations['inStore.updateKeyByStoreKeyCustomersById'].endpoint,
		updateKeyByStoreKeyCustomersKeyByKey:
			operations['inStore.updateKeyByStoreKeyCustomersKeyByKey'].endpoint,
		updateKeyByStoreKeyOrders:
			operations['inStore.updateKeyByStoreKeyOrders'].endpoint,
		updateKeyByStoreKeyOrdersById:
			operations['inStore.updateKeyByStoreKeyOrdersById'].endpoint,
		updateKeyByStoreKeyOrdersOrderNumberByOrderNumber:
			operations['inStore.updateKeyByStoreKeyOrdersOrderNumberByOrderNumber']
				.endpoint,
		updateKeyByStoreKeyOrdersQuotes:
			operations['inStore.updateKeyByStoreKeyOrdersQuotes'].endpoint,
		updateKeyByStoreKeyProductTailoring:
			operations['inStore.updateKeyByStoreKeyProductTailoring'].endpoint,
		updateKeyByStoreKeyProductsByProductIDProductTailoring:
			operations[
				'inStore.updateKeyByStoreKeyProductsByProductIDProductTailoring'
			].endpoint,
		updateKeyByStoreKeyProductsKeyByProductKeyProductTailoring:
			operations[
				'inStore.updateKeyByStoreKeyProductsKeyByProductKeyProductTailoring'
			].endpoint,
		updateKeyByStoreKeyQuoteRequests:
			operations['inStore.updateKeyByStoreKeyQuoteRequests'].endpoint,
		updateKeyByStoreKeyQuoteRequestsById:
			operations['inStore.updateKeyByStoreKeyQuoteRequestsById'].endpoint,
		updateKeyByStoreKeyQuoteRequestsKeyByKey:
			operations['inStore.updateKeyByStoreKeyQuoteRequestsKeyByKey'].endpoint,
		updateKeyByStoreKeyQuotes:
			operations['inStore.updateKeyByStoreKeyQuotes'].endpoint,
		updateKeyByStoreKeyQuotesById:
			operations['inStore.updateKeyByStoreKeyQuotesById'].endpoint,
		updateKeyByStoreKeyQuotesKeyByKey:
			operations['inStore.updateKeyByStoreKeyQuotesKeyByKey'].endpoint,
		updateKeyByStoreKeyShoppingLists:
			operations['inStore.updateKeyByStoreKeyShoppingLists'].endpoint,
		updateKeyByStoreKeyShoppingListsById:
			operations['inStore.updateKeyByStoreKeyShoppingListsById'].endpoint,
		updateKeyByStoreKeyShoppingListsKeyByKey:
			operations['inStore.updateKeyByStoreKeyShoppingListsKeyByKey'].endpoint,
		updateKeyByStoreKeyStagedQuotes:
			operations['inStore.updateKeyByStoreKeyStagedQuotes'].endpoint,
		updateKeyByStoreKeyStagedQuotesById:
			operations['inStore.updateKeyByStoreKeyStagedQuotesById'].endpoint,
		updateKeyByStoreKeyStagedQuotesKeyByKey:
			operations['inStore.updateKeyByStoreKeyStagedQuotesKeyByKey'].endpoint,
	},
	inventory: {
		create: operations['inventory.create'].endpoint,
		getById: operations['inventory.getById'].endpoint,
		getKeyByKey: operations['inventory.getKeyByKey'].endpoint,
		list: operations['inventory.list'].endpoint,
		deleteById: operations['inventory.deleteById'].endpoint,
		deleteKeyByKey: operations['inventory.deleteKeyByKey'].endpoint,
		updateById: operations['inventory.updateById'].endpoint,
		updateKeyByKey: operations['inventory.updateKeyByKey'].endpoint,
	},
	messages: {
		getById: operations['messages.getById'].endpoint,
		list: operations['messages.list'].endpoint,
	},
	orders: {
		getById: operations['orders.getById'].endpoint,
		getEditsById: operations['orders.getEditsById'].endpoint,
		getEditsKeyByKey: operations['orders.getEditsKeyByKey'].endpoint,
		getOrderNumberByOrderNumber:
			operations['orders.getOrderNumberByOrderNumber'].endpoint,
		list: operations['orders.list'].endpoint,
		listEdits: operations['orders.listEdits'].endpoint,
		search: operations['orders.search'].endpoint,
		create: operations['orders.create'].endpoint,
		createEdits: operations['orders.createEdits'].endpoint,
		createImport: operations['orders.createImport'].endpoint,
		createQuotes: operations['orders.createQuotes'].endpoint,
		deleteById: operations['orders.deleteById'].endpoint,
		deleteEditsById: operations['orders.deleteEditsById'].endpoint,
		deleteEditsKeyByKey: operations['orders.deleteEditsKeyByKey'].endpoint,
		deleteOrderNumberByOrderNumber:
			operations['orders.deleteOrderNumberByOrderNumber'].endpoint,
		updateById: operations['orders.updateById'].endpoint,
		updateEditsById: operations['orders.updateEditsById'].endpoint,
		updateEditsByIdApply: operations['orders.updateEditsByIdApply'].endpoint,
		updateEditsKeyByKey: operations['orders.updateEditsKeyByKey'].endpoint,
		updateOrderNumberByOrderNumber:
			operations['orders.updateOrderNumberByOrderNumber'].endpoint,
	},
	paymentMethods: {
		getById: operations['paymentMethods.getById'].endpoint,
		getKeyByKey: operations['paymentMethods.getKeyByKey'].endpoint,
		list: operations['paymentMethods.list'].endpoint,
		create: operations['paymentMethods.create'].endpoint,
		deleteById: operations['paymentMethods.deleteById'].endpoint,
		deleteKeyByKey: operations['paymentMethods.deleteKeyByKey'].endpoint,
		updateById: operations['paymentMethods.updateById'].endpoint,
		updateKeyByKey: operations['paymentMethods.updateKeyByKey'].endpoint,
	},
	payments: {
		getById: operations['payments.getById'].endpoint,
		getKeyByKey: operations['payments.getKeyByKey'].endpoint,
		list: operations['payments.list'].endpoint,
		create: operations['payments.create'].endpoint,
		deleteById: operations['payments.deleteById'].endpoint,
		deleteKeyByKey: operations['payments.deleteKeyByKey'].endpoint,
		updateById: operations['payments.updateById'].endpoint,
		updateKeyByKey: operations['payments.updateKeyByKey'].endpoint,
	},
	productDiscounts: {
		getById: operations['productDiscounts.getById'].endpoint,
		getKeyByKey: operations['productDiscounts.getKeyByKey'].endpoint,
		list: operations['productDiscounts.list'].endpoint,
		create: operations['productDiscounts.create'].endpoint,
		createMatching: operations['productDiscounts.createMatching'].endpoint,
		deleteById: operations['productDiscounts.deleteById'].endpoint,
		deleteKeyByKey: operations['productDiscounts.deleteKeyByKey'].endpoint,
		updateById: operations['productDiscounts.updateById'].endpoint,
		updateKeyByKey: operations['productDiscounts.updateKeyByKey'].endpoint,
	},
	productProjections: {
		getById: operations['productProjections.getById'].endpoint,
		getByIdVariantAttributes:
			operations['productProjections.getByIdVariantAttributes'].endpoint,
		getKeyByKey: operations['productProjections.getKeyByKey'].endpoint,
		getKeyByKeyVariantAttributes:
			operations['productProjections.getKeyByKeyVariantAttributes'].endpoint,
		list: operations['productProjections.list'].endpoint,
		listSearch: operations['productProjections.listSearch'].endpoint,
	},
	productSelections: {
		create: operations['productSelections.create'].endpoint,
		getById: operations['productSelections.getById'].endpoint,
		getByIdProducts: operations['productSelections.getByIdProducts'].endpoint,
		getKeyByKey: operations['productSelections.getKeyByKey'].endpoint,
		getKeyByKeyProducts:
			operations['productSelections.getKeyByKeyProducts'].endpoint,
		list: operations['productSelections.list'].endpoint,
		deleteById: operations['productSelections.deleteById'].endpoint,
		deleteKeyByKey: operations['productSelections.deleteKeyByKey'].endpoint,
		updateById: operations['productSelections.updateById'].endpoint,
		updateKeyByKey: operations['productSelections.updateKeyByKey'].endpoint,
	},
	productTailoring: {
		create: operations['productTailoring.create'].endpoint,
		getById: operations['productTailoring.getById'].endpoint,
		getKeyByKey: operations['productTailoring.getKeyByKey'].endpoint,
		list: operations['productTailoring.list'].endpoint,
		deleteById: operations['productTailoring.deleteById'].endpoint,
		deleteKeyByKey: operations['productTailoring.deleteKeyByKey'].endpoint,
		updateById: operations['productTailoring.updateById'].endpoint,
		updateKeyByKey: operations['productTailoring.updateKeyByKey'].endpoint,
	},
	productTypes: {
		create: operations['productTypes.create'].endpoint,
		getById: operations['productTypes.getById'].endpoint,
		getKeyByKey: operations['productTypes.getKeyByKey'].endpoint,
		list: operations['productTypes.list'].endpoint,
		deleteById: operations['productTypes.deleteById'].endpoint,
		deleteKeyByKey: operations['productTypes.deleteKeyByKey'].endpoint,
		updateById: operations['productTypes.updateById'].endpoint,
		updateKeyByKey: operations['productTypes.updateKeyByKey'].endpoint,
	},
	products: {
		create: operations['products.create'].endpoint,
		getById: operations['products.getById'].endpoint,
		getByIdProductSelections:
			operations['products.getByIdProductSelections'].endpoint,
		getKeyByKey: operations['products.getKeyByKey'].endpoint,
		getKeyByKeyProductSelections:
			operations['products.getKeyByKeyProductSelections'].endpoint,
		list: operations['products.list'].endpoint,
		search: operations['products.search'].endpoint,
		deleteById: operations['products.deleteById'].endpoint,
		deleteKeyByKey: operations['products.deleteKeyByKey'].endpoint,
		updateById: operations['products.updateById'].endpoint,
		updateKeyByKey: operations['products.updateKeyByKey'].endpoint,
	},
	quoteRequests: {
		create: operations['quoteRequests.create'].endpoint,
		getById: operations['quoteRequests.getById'].endpoint,
		getKeyByKey: operations['quoteRequests.getKeyByKey'].endpoint,
		list: operations['quoteRequests.list'].endpoint,
		deleteById: operations['quoteRequests.deleteById'].endpoint,
		deleteKeyByKey: operations['quoteRequests.deleteKeyByKey'].endpoint,
		updateById: operations['quoteRequests.updateById'].endpoint,
		updateKeyByKey: operations['quoteRequests.updateKeyByKey'].endpoint,
	},
	quotes: {
		getById: operations['quotes.getById'].endpoint,
		getKeyByKey: operations['quotes.getKeyByKey'].endpoint,
		list: operations['quotes.list'].endpoint,
		create: operations['quotes.create'].endpoint,
		deleteById: operations['quotes.deleteById'].endpoint,
		deleteKeyByKey: operations['quotes.deleteKeyByKey'].endpoint,
		updateById: operations['quotes.updateById'].endpoint,
		updateKeyByKey: operations['quotes.updateKeyByKey'].endpoint,
	},
	recurrencePolicies: {
		getById: operations['recurrencePolicies.getById'].endpoint,
		getKeyByKey: operations['recurrencePolicies.getKeyByKey'].endpoint,
		list: operations['recurrencePolicies.list'].endpoint,
		create: operations['recurrencePolicies.create'].endpoint,
		deleteById: operations['recurrencePolicies.deleteById'].endpoint,
		deleteKeyByKey: operations['recurrencePolicies.deleteKeyByKey'].endpoint,
		updateById: operations['recurrencePolicies.updateById'].endpoint,
		updateKeyByKey: operations['recurrencePolicies.updateKeyByKey'].endpoint,
	},
	recurringOrders: {
		getById: operations['recurringOrders.getById'].endpoint,
		getKeyByKey: operations['recurringOrders.getKeyByKey'].endpoint,
		list: operations['recurringOrders.list'].endpoint,
		create: operations['recurringOrders.create'].endpoint,
		deleteById: operations['recurringOrders.deleteById'].endpoint,
		deleteKeyByKey: operations['recurringOrders.deleteKeyByKey'].endpoint,
		updateById: operations['recurringOrders.updateById'].endpoint,
		updateKeyByKey: operations['recurringOrders.updateKeyByKey'].endpoint,
	},
	reviews: {
		create: operations['reviews.create'].endpoint,
		getById: operations['reviews.getById'].endpoint,
		getKeyByKey: operations['reviews.getKeyByKey'].endpoint,
		list: operations['reviews.list'].endpoint,
		deleteById: operations['reviews.deleteById'].endpoint,
		deleteKeyByKey: operations['reviews.deleteKeyByKey'].endpoint,
		updateById: operations['reviews.updateById'].endpoint,
		updateKeyByKey: operations['reviews.updateKeyByKey'].endpoint,
	},
	shippingMethods: {
		create: operations['shippingMethods.create'].endpoint,
		getById: operations['shippingMethods.getById'].endpoint,
		getKeyByKey: operations['shippingMethods.getKeyByKey'].endpoint,
		list: operations['shippingMethods.list'].endpoint,
		listMatchingCart: operations['shippingMethods.listMatchingCart'].endpoint,
		listMatchingCartLocation:
			operations['shippingMethods.listMatchingCartLocation'].endpoint,
		listMatchingLocation:
			operations['shippingMethods.listMatchingLocation'].endpoint,
		listMatchingOrderedit:
			operations['shippingMethods.listMatchingOrderedit'].endpoint,
		deleteById: operations['shippingMethods.deleteById'].endpoint,
		deleteKeyByKey: operations['shippingMethods.deleteKeyByKey'].endpoint,
		updateById: operations['shippingMethods.updateById'].endpoint,
		updateKeyByKey: operations['shippingMethods.updateKeyByKey'].endpoint,
	},
	shoppingLists: {
		create: operations['shoppingLists.create'].endpoint,
		getById: operations['shoppingLists.getById'].endpoint,
		getKeyByKey: operations['shoppingLists.getKeyByKey'].endpoint,
		list: operations['shoppingLists.list'].endpoint,
		deleteById: operations['shoppingLists.deleteById'].endpoint,
		deleteKeyByKey: operations['shoppingLists.deleteKeyByKey'].endpoint,
		updateById: operations['shoppingLists.updateById'].endpoint,
		updateKeyByKey: operations['shoppingLists.updateKeyByKey'].endpoint,
	},
	stagedQuotes: {
		getById: operations['stagedQuotes.getById'].endpoint,
		getKeyByKey: operations['stagedQuotes.getKeyByKey'].endpoint,
		list: operations['stagedQuotes.list'].endpoint,
		create: operations['stagedQuotes.create'].endpoint,
		deleteById: operations['stagedQuotes.deleteById'].endpoint,
		deleteKeyByKey: operations['stagedQuotes.deleteKeyByKey'].endpoint,
		updateById: operations['stagedQuotes.updateById'].endpoint,
		updateKeyByKey: operations['stagedQuotes.updateKeyByKey'].endpoint,
	},
	standalonePrices: {
		create: operations['standalonePrices.create'].endpoint,
		getById: operations['standalonePrices.getById'].endpoint,
		getKeyByKey: operations['standalonePrices.getKeyByKey'].endpoint,
		list: operations['standalonePrices.list'].endpoint,
		deleteById: operations['standalonePrices.deleteById'].endpoint,
		deleteKeyByKey: operations['standalonePrices.deleteKeyByKey'].endpoint,
		updateById: operations['standalonePrices.updateById'].endpoint,
		updateKeyByKey: operations['standalonePrices.updateKeyByKey'].endpoint,
	},
	states: {
		create: operations['states.create'].endpoint,
		getById: operations['states.getById'].endpoint,
		getKeyByKey: operations['states.getKeyByKey'].endpoint,
		list: operations['states.list'].endpoint,
		deleteById: operations['states.deleteById'].endpoint,
		deleteKeyByKey: operations['states.deleteKeyByKey'].endpoint,
		updateById: operations['states.updateById'].endpoint,
		updateKeyByKey: operations['states.updateKeyByKey'].endpoint,
	},
	stores: {
		create: operations['stores.create'].endpoint,
		getById: operations['stores.getById'].endpoint,
		getKeyByKey: operations['stores.getKeyByKey'].endpoint,
		list: operations['stores.list'].endpoint,
		deleteById: operations['stores.deleteById'].endpoint,
		deleteKeyByKey: operations['stores.deleteKeyByKey'].endpoint,
		updateById: operations['stores.updateById'].endpoint,
		updateKeyByKey: operations['stores.updateKeyByKey'].endpoint,
	},
	subscriptions: {
		getById: operations['subscriptions.getById'].endpoint,
		getKeyByKey: operations['subscriptions.getKeyByKey'].endpoint,
		list: operations['subscriptions.list'].endpoint,
		create: operations['subscriptions.create'].endpoint,
		deleteById: operations['subscriptions.deleteById'].endpoint,
		deleteKeyByKey: operations['subscriptions.deleteKeyByKey'].endpoint,
		updateById: operations['subscriptions.updateById'].endpoint,
		updateKeyByKey: operations['subscriptions.updateKeyByKey'].endpoint,
	},
	taxCategories: {
		create: operations['taxCategories.create'].endpoint,
		getById: operations['taxCategories.getById'].endpoint,
		getKeyByKey: operations['taxCategories.getKeyByKey'].endpoint,
		list: operations['taxCategories.list'].endpoint,
		deleteById: operations['taxCategories.deleteById'].endpoint,
		deleteKeyByKey: operations['taxCategories.deleteKeyByKey'].endpoint,
		updateById: operations['taxCategories.updateById'].endpoint,
		updateKeyByKey: operations['taxCategories.updateKeyByKey'].endpoint,
	},
	types: {
		create: operations['types.create'].endpoint,
		getById: operations['types.getById'].endpoint,
		getKeyByKey: operations['types.getKeyByKey'].endpoint,
		list: operations['types.list'].endpoint,
		deleteById: operations['types.deleteById'].endpoint,
		deleteKeyByKey: operations['types.deleteKeyByKey'].endpoint,
		updateById: operations['types.updateById'].endpoint,
		updateKeyByKey: operations['types.updateKeyByKey'].endpoint,
	},
	variantProjections: {
		getById: operations['variantProjections.getById'].endpoint,
		getKeyByKey: operations['variantProjections.getKeyByKey'].endpoint,
		list: operations['variantProjections.list'].endpoint,
	},
	variants: {
		create: operations['variants.create'].endpoint,
		createBulk: operations['variants.createBulk'].endpoint,
		getById: operations['variants.getById'].endpoint,
		getKeyByKey: operations['variants.getKeyByKey'].endpoint,
		list: operations['variants.list'].endpoint,
		deleteById: operations['variants.deleteById'].endpoint,
		deleteKeyByKey: operations['variants.deleteKeyByKey'].endpoint,
		updateById: operations['variants.updateById'].endpoint,
		updateKeyByKey: operations['variants.updateKeyByKey'].endpoint,
	},
	zones: {
		create: operations['zones.create'].endpoint,
		getById: operations['zones.getById'].endpoint,
		getKeyByKey: operations['zones.getKeyByKey'].endpoint,
		list: operations['zones.list'].endpoint,
		deleteById: operations['zones.deleteById'].endpoint,
		deleteKeyByKey: operations['zones.deleteKeyByKey'].endpoint,
		updateById: operations['zones.updateById'].endpoint,
		updateKeyByKey: operations['zones.updateKeyByKey'].endpoint,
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
export const commercetoolsEndpointSchemas = selectOperations(
	({ input, output }) => ({
		input,
		output,
	}),
);
export const commercetoolsEndpointMeta = selectOperations(
	({ riskLevel, description }) => ({
		riskLevel,
		description,
	}),
);

export const commercetoolsEndpointInputSchemas = selectOperations(
	({ input }) => input,
);
export const commercetoolsEndpointOutputSchemas = selectOperations(
	({ output }) => output,
);
