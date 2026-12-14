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
	description: z.string().nullish(),
});
const relation = z.object({
	id,
	contact_id: id.nullable(),
	contact_sub_id: id.nullable(),
	description: z.string().nullish(),
	updated_at: z.string().optional(),
});

function mutation<
	// Each operation supplies its own Zod schema, so field types vary by operation.
	I extends z.ZodType<Record<string, unknown>>,
	O extends z.ZodType,
>(
	id: string,
	method: 'POST' | 'PUT' | 'PATCH' | 'DELETE',
	path: string,
	input: I,
	output: O,
	riskLevel: 'write' | 'destructive',
	description: string,
) {
	const endpoint: CorsairEndpoint<
		BexioContext,
		z.input<I>,
		z.output<O>
	> = async (ctx, raw) => {
		const result = input.safeParse(raw);
		if (!result.success) throw new Error('Invalid Bexio ' + id + ' input');
		const params: Record<string, string> = {};
		// Keep the schema-validated values intact while separating path parameters from the body.
		const fields: Record<string, unknown> = {};
		for (const [field, value] of Object.entries(result.data)) {
			if (path.includes('{' + field + '}')) {
				const part = String(value);
				if (!part || part === '.' || part === '..')
					throw new Error('Invalid Bexio ' + id + ' path');
				params[field] = part;
			} else if (value !== undefined) fields[field] = value;
		}
		const payload = Object.keys(fields).length ? fields : undefined;
		const response = await send(ctx.key, method, path, params, payload);
		const parsed = output.safeParse(response);
		if (!parsed.success) throw new Error('Invalid Bexio ' + id + ' response');
		return parsed.data;
	};
	return { endpoint, input, output, riskLevel, description };
}

const text = z.string().trim().min(1);
const addressFields = {
	street_name: text.nullish(),
	house_number: text.nullish(),
	address_addition: text.nullish(),
	postcode: text.nullish(),
	city: text.nullish(),
	country_id: id.nullish(),
};
// bexio uses an empty string to clear optional phone numbers and email addresses.
const email = z.union([z.email(), z.literal('')]).nullish();
const contactFields = {
	nr: z.union([z.string().regex(/^\d+$/), z.int().nonnegative()]).nullish(),
	salutation_form: z.int().nullish(),
	fax: z.string().nullish(),
	url: z.string().nullish(),
	skype_name: z.string().nullish(),
	...addressFields,
	contact_type_id: z.union([z.literal(1), z.literal(2)]),
	name_1: text,
	name_2: text.nullish(),
	user_id: id,
	owner_id: id,
	mail: email,
	mail_second: email,
	phone_fixed: z.string().nullish(),
	phone_mobile: z.string().nullish(),
	phone_fixed_second: z.string().nullish(),
	language_id: id.nullish(),
	remarks: z.string().nullish(),
	birthday: z.iso.date().nullish(),
	salutation_id: id.nullish(),
	title_id: id.nullish(),
	contact_group_ids: text.nullish(),
	contact_branch_ids: text.nullish(),
};
const addressInput = {
	...addressFields,
	name: text.optional(),
	name_addition: text.nullish(),
	subject: text.nullish(),
	description: text.nullish(),
};
const relationFields = {
	contact_id: id.nullable(),
	contact_sub_id: id.nullable(),
	description: text.nullish(),
};
const acknowledged = z.object({ success: z.literal(true) });

const operations = {
	'contacts.create': mutation(
		'contacts.create',
		'POST',
		'/2.0/contact',
		z.strictObject({ ...contactFields }),
		contact,
		'write',
		'Create a bexio contact.',
	),
	'contacts.update': mutation(
		'contacts.update',
		'POST',
		'/2.0/contact/{contact_id}',
		z.strictObject({ ...contactFields, contact_id: id }),
		contact,
		'write',
		'Update a bexio contact.',
	),
	'contacts.delete': mutation(
		'contacts.delete',
		'DELETE',
		'/2.0/contact/{contact_id}',
		z.strictObject({ contact_id: id }),
		acknowledged,
		'destructive',
		'Delete a contact.',
	),
	'addresses.create': mutation(
		'addresses.create',
		'POST',
		'/2.0/contact/{contact_id}/additional_address',
		z
			.strictObject({ ...addressInput, contact_id: id })
			.refine((v) =>
				Object.entries(v).some(
					([key, value]) =>
						!['contact_id', 'additional_address_id'].includes(key) &&
						value !== undefined,
				),
			),
		additional,
		'write',
		'Create a bexio additional address.',
	),
	'addresses.update': mutation(
		'addresses.update',
		'POST',
		'/2.0/contact/{contact_id}/additional_address/{additional_address_id}',
		z
			.strictObject({
				...addressInput,
				contact_id: id,
				additional_address_id: id,
			})
			.refine((v) =>
				Object.entries(v).some(
					([key, value]) =>
						!['contact_id', 'additional_address_id'].includes(key) &&
						value !== undefined,
				),
			),
		additional,
		'write',
		'Update a bexio additional address.',
	),
	'addresses.delete': mutation(
		'addresses.delete',
		'DELETE',
		'/2.0/contact/{contact_id}/additional_address/{additional_address_id}',
		z.strictObject({ contact_id: id, additional_address_id: id }),
		acknowledged,
		'destructive',
		'Delete an additional address.',
	),
	'relations.create': mutation(
		'relations.create',
		'POST',
		'/2.0/contact_relation',
		z.strictObject({ ...relationFields }),
		z.union([relation, contact]),
		'write',
		'Create a bexio relationship.',
	),
	'relations.update': mutation(
		'relations.update',
		'POST',
		'/2.0/contact_relation/{contact_relation_id}',
		z.strictObject({ ...relationFields, contact_relation_id: id }),
		relation,
		'write',
		'Update a bexio relationship.',
	),
	'relations.delete': mutation(
		'relations.delete',
		'DELETE',
		'/2.0/contact_relation/{contact_relation_id}',
		z.strictObject({ contact_relation_id: id }),
		acknowledged,
		'destructive',
		'Delete a relationship.',
	),
	'contacts.restore': mutation(
		'contacts.restore',
		'PATCH',
		'/2.0/contact/{contact_id}/restore',
		z.strictObject({ contact_id: id }),
		acknowledged,
		'write',
		'Restore an archived contact.',
	),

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
		create: operations['contacts.create'].endpoint,
		update: operations['contacts.update'].endpoint,
		delete: operations['contacts.delete'].endpoint,
		restore: operations['contacts.restore'].endpoint,
		list: operations['contacts.list'].endpoint,
		get: operations['contacts.get'].endpoint,
	},
	addresses: {
		create: operations['addresses.create'].endpoint,
		update: operations['addresses.update'].endpoint,
		delete: operations['addresses.delete'].endpoint,
		list: operations['addresses.list'].endpoint,
		get: operations['addresses.get'].endpoint,
	},
	relations: {
		create: operations['relations.create'].endpoint,
		update: operations['relations.update'].endpoint,
		delete: operations['relations.delete'].endpoint,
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
