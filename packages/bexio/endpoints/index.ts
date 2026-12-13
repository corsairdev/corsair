import type { CorsairEndpoint } from 'corsair/core';
import { z } from 'zod';
import type { RequestArgs } from '../client';
import { send } from '../client';
import type { BexioContext } from '../index';

function operation<I extends z.ZodType<RequestArgs>, O extends z.ZodType>(
	id: string,
	method: 'GET',
	path: string,
	input: I,
	output: O,
	description: string,
) {
	const endpoint: CorsairEndpoint<
		BexioContext,
		z.input<I>,
		z.output<O>
	> = async (ctx, raw) => {
		const parsed = input.safeParse(raw);
		if (!parsed.success) {
			const issue = parsed.error.issues[0];
			const field = issue?.path[0];
			const detail =
				issue?.code === 'unrecognized_keys' ? 'unknown fields' : issue?.message;
			throw new Error(
				`Invalid Bexio ${id} ${String(field ?? 'input')}: ${detail}`,
			);
		}
		const response = await send(ctx.key, method, path, parsed.data);
		const result = output.safeParse(response);
		if (!result.success) throw new Error(`Invalid Bexio ${id} response`);
		return result.data;
	};
	return { endpoint, input, output, description, riskLevel: 'read' as const };
}

const id = z.int().positive();
const page = {
	limit: id.max(2000).optional(),
	offset: z.int().nonnegative().optional(),
};
const address = {
	id,
	street_name: z.string().nullish(),
	house_number: z.string().nullish(),
	address_addition: z.string().nullish(),
	postcode: z.string().nullish(),
	city: z.string().nullish(),
	country_id: z.int().nullish(),
};
const contact = z.object({
	...address,
	nr: z.string().nullish(),
	contact_type_id: id,
	name_1: z.string(),
	name_2: z.string().nullish(),
	salutation_id: z.int().nullish(),
	salutation_form: z.int().nullish(),
	title_id: z.int().nullish(),
	birthday: z.string().nullish(),
	address: z.string().nullish(),
	mail: z.string().nullish(),
	mail_second: z.string().nullish(),
	phone_fixed: z.string().nullish(),
	phone_fixed_second: z.string().nullish(),
	phone_mobile: z.string().nullish(),
	fax: z.string().nullish(),
	url: z.string().nullish(),
	skype_name: z.string().nullish(),
	remarks: z.string().nullish(),
	contact_group_ids: z.string().nullish(),
	contact_branch_ids: z.string().nullish(),
	language_id: z.int().nullish(),
	owner_id: z.int(),
	user_id: z.int(),
	updated_at: z.string().optional(),
	is_lead: z.boolean().optional(),
});
const additional = z.object({
	...address,
	name: z.string().nullish(),
	name_addition: z.string().nullish(),
	subject: z.string().nullish(),
});
const relation = z.object({
	id,
	contact_id: id.nullable(),
	contact_sub_id: id.nullable(),
	description: z.string().nullish(),
	updated_at: z.string().optional(),
});

const operations = {
	'contacts.list': operation(
		'contacts.list',
		'GET',
		'/2.0/contact',
		z.strictObject({
			...page,
			show_archived: z.boolean().optional(),
			order_by: z
				.string()
				.regex(
					/^(?:id|nr|name_1|updated_at)(?:_(?:asc|desc))?(?:,(?:id|nr|name_1|updated_at)(?:_(?:asc|desc))?)*$/,
				)
				.optional(),
		}),
		z.array(contact),
		'List contacts by offset or select archived contacts only.',
	),
	'contacts.get': operation(
		'contacts.get',
		'GET',
		'/2.0/contact/{contact_id}',
		z.strictObject({ contact_id: id, show_archived: z.boolean().optional() }),
		contact.extend({ profile_image: z.string().optional() }),
		'Read one contact by numeric ID.',
	),
	'addresses.list': operation(
		'addresses.list',
		'GET',
		'/2.0/contact/{contact_id}/additional_address',
		z.strictObject({ contact_id: id, ...page }),
		z.array(additional),
		'List additional addresses for a contact.',
	),
	'addresses.get': operation(
		'addresses.get',
		'GET',
		'/2.0/contact/{contact_id}/additional_address/{additional_address_id}',
		z.strictObject({ contact_id: id, additional_address_id: id }),
		additional,
		'Read an additional address by contact and address ID.',
	),
	'relations.list': operation(
		'relations.list',
		'GET',
		'/2.0/contact_relation',
		z.strictObject({ ...page }),
		z.array(relation),
		'Page through relationships between contacts.',
	),
	'relations.get': operation(
		'relations.get',
		'GET',
		'/2.0/contact_relation/{contact_relation_id}',
		z.strictObject({ contact_relation_id: id }),
		relation,
		'Read the two contact IDs in a relationship.',
	),
};
export const bexioEndpoints = {
	contacts: {
		list: operations['contacts.list'].endpoint,
		get: operations['contacts.get'].endpoint,
	},
	addresses: {
		list: operations['addresses.list'].endpoint,
		get: operations['addresses.get'].endpoint,
	},
	relations: {
		list: operations['relations.list'].endpoint,
		get: operations['relations.get'].endpoint,
	},
};
type Operations = typeof operations;
type OperationId = keyof Operations;
// Object.fromEntries loses the relationship between each ID and its field.
// Each projection keeps the original ID and reads only from that operation.
function project<K extends keyof Operations[OperationId]>(field: K) {
	return Object.fromEntries(
		Object.entries(operations).map(([name, op]) => [name, op[field]]),
	) as {
		[Id in OperationId]: Operations[Id][K];
	};
}
// Preserve each ID's exact input/output pair after Object.fromEntries widens the keys.
export const bexioEndpointSchemas = Object.fromEntries(
	Object.entries(operations).map(([name, { input, output }]) => [
		name,
		{ input, output },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'input' | 'output'> };
// The same one-to-one projection preserves the risk and description for each ID.
export const bexioEndpointMeta = Object.fromEntries(
	Object.entries(operations).map(([name, { riskLevel, description }]) => [
		name,
		{ riskLevel, description },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'riskLevel' | 'description'> };
export const bexioEndpointInputSchemas = project('input');
export const bexioEndpointOutputSchemas = project('output');
