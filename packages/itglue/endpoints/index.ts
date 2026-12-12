import type { CorsairEndpoint } from 'corsair/core';
import { z } from 'zod';
import {
	regionOf,
	responseBytes,
	scrubOutput,
	send,
	storedValue,
} from '../client';
import type { ItglueContext } from '../index';

const acknowledgement = z.object({
	ok: z.literal(true),
	status: z.number(),
	responseVerified: z.literal(false).optional(),
	response: z.unknown().optional(),
});
type Request = Parameters<typeof send>[1];
type Risk = 'read' | 'write' | 'destructive';

function actionableIssues(
	issues: readonly z.core.$ZodIssue[],
): z.core.$ZodIssue[] {
	return issues.flatMap((issue) => {
		if (issue.code !== 'invalid_union') return [issue];
		const nested = issue.errors
			.flat()
			.filter(
				(entry) => entry.code === 'unrecognized_keys' || entry.path.length > 0,
			);
		return nested.length
			? actionableIssues(nested).map((entry) => ({
					...entry,
					path: [...issue.path, ...entry.path],
				}))
			: [issue];
	});
}

function issueSummary(error: z.ZodError) {
	return actionableIssues(error.issues)
		.slice(0, 5)
		.map((issue) => {
			// Unknown input keys and keys in caller-defined JSON are arbitrary text.
			const path = issue.path.filter(
				(part) =>
					typeof part === 'number' || /^[a-z_\[\]-]{1,64}$/.test(String(part)),
			);
			return `${path.join('.') || 'input'}: ${issue.code === 'unrecognized_keys' ? 'contains unknown fields' : issue.message}`;
		})
		.join(', ');
}

async function decode(response: Response): Promise<unknown> {
	const bytes = await responseBytes(response);
	const text = Buffer.from(bytes).toString('utf8');
	return text.trim() ? JSON.parse(text) : undefined;
}

function operation<Input extends z.ZodType, Output extends z.ZodType>(
	id: string,
	riskLevel: Risk,
	description: string,
	input: Input,
	documented: Output,
	wire: (input: z.output<Input>) => Request,
) {
	const output = z.union([documented, acknowledgement]);
	const endpoint: CorsairEndpoint<
		ItglueContext,
		z.input<Input>,
		z.output<Output> | z.output<typeof acknowledgement>
	> = async (ctx, raw) => {
		const valid = input.safeParse(raw ?? {});
		if (!valid.success)
			throw new Error(
				`Invalid IT Glue input for ${id}. ${issueSummary(valid.error)}`,
			);
		const savedRegion = await storedValue(() => ctx.keys?.get_region?.());
		const region =
			savedRegion ||
			((ctx.tenantId ?? 'default') === 'default'
				? ctx.options.region
				: undefined);
		const request = wire(valid.data);
		const response = await send(
			{ key: ctx.key, region: regionOf(region) },
			request,
		);
		let data: unknown;
		let readable = true;
		try {
			const decoded = await decode(response);
			data = scrubOutput(decoded, [ctx.key]);
		} catch (error) {
			if (riskLevel === 'read') {
				const reason =
					error instanceof Error &&
					error.message === 'IT Glue response exceeds the 25 MiB limit'
						? error.message
						: 'The IT Glue response could not be decoded';
				throw new Error(reason);
			}
			readable = false;
		}
		const parsed = documented.safeParse(data);
		const accepted = { ok: true as const, status: response.status };
		let result: z.output<Output> | z.output<typeof acknowledgement>;
		if (parsed.success) {
			result = parsed.data;
		} else if (
			data === undefined &&
			readable &&
			response.status === 204 &&
			Object.is(documented, acknowledgement)
		) {
			result = accepted;
		} else if (riskLevel !== 'read') {
			result = {
				...accepted,
				responseVerified: false,
				...(data === undefined
					? {}
					: { response: scrubOutput(data, [ctx.key], true) }),
			};
		} else if (data === undefined) {
			throw new Error(`IT Glue ${id} returned an empty response body`);
		} else {
			throw new Error(
				`IT Glue ${id} response did not match its documented schema. ${issueSummary(parsed.error)}`,
			);
		}

		return result;
	};
	return { endpoint, input, output, riskLevel, description };
}

const id = z.int().positive();
const pageNumber = z.int().positive();
const pageSize = z.int().min(1).max(1000);
const resource = z.looseObject({
	id: z.union([z.string(), z.number()]).nullish(),
	type: z.string().nullish(),
	attributes: z.looseObject({}).nullish(),
});
const listResult = z.looseObject({
	data: z.array(resource),
	links: z
		.looseObject({
			first: z.string().nullish(),
			prev: z.string().nullish(),
			next: z.string().nullish(),
			last: z.string().nullish(),
		})
		.nullish(),
	meta: z
		.looseObject({
			'total-count': z.number().nullish(),
			'total-pages': z.number().nullish(),
		})
		.nullish(),
});
const entityResult = z.looseObject({ data: resource });

function commaSeparated(choices: string[]) {
	const allowed = new Set(choices);
	return z
		.string()
		.refine(
			(value) => value.split(',').every((item) => allowed.has(item)),
			`Use comma-separated values from ${choices.join(', ')}`,
		);
}

function query(values: Record<string, string | number | boolean | undefined>) {
	const { id: _id, ...params } = values;
	return params;
}

function deleteBody(type: string, ids: number[]) {
	return { data: ids.map((id) => ({ type, attributes: { id } })) };
}

const operations = {
	'configurationStatuses.list': operation(
		'configurationStatuses.list',
		'read',
		'Returns a list of the configuration statuses in your account.',
		z.strictObject({
			'filter[name]': z.string().optional(),
			sort: commaSeparated([
				'name',
				'id',
				'created_at',
				'updated_at',
				'-name',
				'-id',
				'-created_at',
				'-updated_at',
			]).optional(),
			'page[number]': pageNumber.optional(),
			'page[size]': pageSize.optional(),
		}),
		listResult,
		(input) => ({
			method: 'GET',
			path: '/configuration_statuses',
			query: query(input),
		}),
	),
	'configurationStatuses.get': operation(
		'configurationStatuses.get',
		'read',
		'Returns the details of an existing configuration status.',
		z.strictObject({ id: id }),
		entityResult,
		(input) => ({
			method: 'GET',
			path: `/configuration_statuses/${input.id}`,
			errorPath: '/configuration_statuses/:id',
		}),
	),
	'configurationStatuses.create': operation(
		'configurationStatuses.create',
		'write',
		'Creates a new configuration status in your account. Returns the created object if successful.',
		z.strictObject({
			data: z.strictObject({
				type: z.literal('configuration_statuses'),
				attributes: z.strictObject({ name: z.string() }),
			}),
		}),
		entityResult,
		(input) => ({
			method: 'POST',
			path: '/configuration_statuses',
			body: { data: input.data },
		}),
	),
	'configurationStatuses.update': operation(
		'configurationStatuses.update',
		'write',
		'Updates a configuration status in your account. Returns 422 Bad Request error if trying to update an externally synced record.',
		z.strictObject({
			id: id,
			data: z.strictObject({
				type: z.literal('configuration_statuses'),
				attributes: z.strictObject({ name: z.string() }),
			}),
		}),
		entityResult,
		(input) => ({
			method: 'PATCH',
			path: `/configuration_statuses/${input.id}`,
			errorPath: '/configuration_statuses/:id',
			body: { data: input.data },
		}),
	),
	'configurationTypes.list': operation(
		'configurationTypes.list',
		'read',
		'Returns a list of configuration types in your account.',
		z.strictObject({
			'filter[name]': z.string().optional(),
			sort: commaSeparated([
				'name',
				'id',
				'created_at',
				'updated_at',
				'-name',
				'-id',
				'-created_at',
				'-updated_at',
			]).optional(),
			'page[number]': pageNumber.optional(),
			'page[size]': pageSize.optional(),
		}),
		listResult,
		(input) => ({
			method: 'GET',
			path: '/configuration_types',
			query: query(input),
		}),
	),
	'configurationTypes.get': operation(
		'configurationTypes.get',
		'read',
		'Returns the details of an existing configuration type.',
		z.strictObject({ id: id }),
		entityResult,
		(input) => ({
			method: 'GET',
			path: `/configuration_types/${input.id}`,
			errorPath: '/configuration_types/:id',
		}),
	),
	'configurationTypes.create': operation(
		'configurationTypes.create',
		'write',
		'Creates a new configuration type in your account. Returns the created object if successful.',
		z.strictObject({
			data: z.strictObject({
				type: z.literal('configuration_types'),
				attributes: z.strictObject({ name: z.string() }),
			}),
		}),
		entityResult,
		(input) => ({
			method: 'POST',
			path: '/configuration_types',
			body: { data: input.data },
		}),
	),
	'configurationTypes.update': operation(
		'configurationTypes.update',
		'write',
		'Updates a configuration type in your account. Returns 422 Bad Request error if trying to update an externally synced record.',
		z.strictObject({
			id: id,
			data: z.strictObject({
				type: z.literal('configuration_types'),
				attributes: z.strictObject({ name: z.string() }),
			}),
		}),
		entityResult,
		(input) => ({
			method: 'PATCH',
			path: `/configuration_types/${input.id}`,
			errorPath: '/configuration_types/:id',
			body: { data: input.data },
		}),
	),
	'configurationTypes.delete': operation(
		'configurationTypes.delete',
		'destructive',
		'Delete the given configuration type. Returns 204 if successful. Configuration types actively synced with an adapter cannot be deleted (423). Configuration types referenced by one or more configurations cannot be deleted (422); the error reports how many configurations still use the type.',
		z.strictObject({ id: id }),
		acknowledgement,
		(input) => ({
			method: 'DELETE',
			path: `/configuration_types/${input.id}`,
			errorPath: '/configuration_types/:id',
		}),
	),
	'configurations.list': operation(
		'configurations.list',
		'read',
		'Returns a list of configurations across the account. Use filter[organization_id] to select one organization.',
		z.strictObject({
			'filter[id]': id.optional(),
			'filter[name]': z.string().optional(),
			'filter[organization_id]': id.optional(),
			'filter[configuration_type_id]': id.optional(),
			'filter[configuration_status_id]': id.optional(),
			'filter[contact_id]': id.optional(),
			'filter[serial_number]': z.string().optional(),
			'filter[mac_address]': z.string().optional(),
			'filter[asset_tag]': z.string().optional(),
			'filter[psa_id]': z.string().optional(),
			'filter[psa_integration_type]': z
				.enum([
					'manage',
					'autotask',
					'tigerpaw',
					'kaseya-bms',
					'pulseway-psa',
					'vorex',
				])
				.optional(),
			'filter[rmm_id]': z.string().optional(),
			'filter[rmm_integration_type]': z
				.enum([
					'addigy',
					'aem',
					'atera',
					'auvik',
					'managed-workplace',
					'continuum',
					'jamf-pro',
					'kaseya-vsa',
					'automate',
					'log-me-in',
					'msp-rmm',
					'meraki',
					'msp-n-central',
					'ninja-rmm',
					'panorama9',
					'pulseway-rmm',
					'syncro',
					'watchman-monitoring',
					'office365',
					'vsa-x',
				])
				.optional(),
			'filter[archived]': z.union([z.boolean(), z.literal([0, 1])]).optional(),
			sort: commaSeparated([
				'name',
				'id',
				'created_at',
				'updated_at',
				'-name',
				'-id',
				'-created_at',
				'-updated_at',
			]).optional(),
			'page[number]': pageNumber.optional(),
			'page[size]': pageSize.optional(),
			include: commaSeparated([
				'adapters_resources',
				'configuration_interfaces',
				'rmm_records',
				'tickets',
				'dnet_fa_remote_assets',
				'user_resource_accesses',
				'group_resource_accesses',
			]).optional(),
		}),
		listResult,
		(input) => ({
			method: 'GET',
			path: '/configurations',
			query: query(input),
		}),
	),
	'configurations.get': operation(
		'configurations.get',
		'read',
		'Returns the details of an existing configuration.',
		z.strictObject({
			id: id,
			include: commaSeparated([
				'adapters_resources',
				'configuration_interfaces',
				'rmm_records',
				'rmm_adapters_resources',
				'tickets',
				'adapters_resources_errors',
				'rmm_adapters_resources_errors',
				'active_network_glue_network_devices',
				'to_configuration_connections',
				'from_configuration_connections',
				'dnet_fa_remote_assets',
				'user_resource_accesses',
				'group_resource_accesses',
				'recent_versions',
				'related_items',
				'authorized_users',
			]).optional(),
		}),
		entityResult,
		(input) => ({
			method: 'GET',
			path: `/configurations/${input.id}`,
			errorPath: '/configurations/:id',
			query: query(input),
		}),
	),
	'configurations.create': operation(
		'configurations.create',
		'destructive',
		'Creates a configuration under the organization specified in the ID parameter. Returns the created object if successful.',
		z.strictObject({
			data: z.strictObject({
				type: z.literal('configurations'),
				attributes: z.strictObject({
					'organization-id': id,
					'configuration-type-id': id,
					'configuration-status-id': id.nullable().optional(),
					'location-id': id.nullable().optional(),
					'contact-id': id.nullable().optional(),
					'manufacturer-id': id.nullable().optional(),
					'model-id': id.nullable().optional(),
					'operating-system-id': id.nullable().optional(),
					'operating-system-notes': z.string().nullable().optional(),
					name: z.string(),
					notes: z.string().nullable().optional(),
					hostname: z.string().nullable().optional(),
					'primary-ip': z.string().nullable().optional(),
					'mac-address': z.string().max(17).nullable().optional(),
					'default-gateway': z.string().nullable().optional(),
					'serial-number': z.string().nullable().optional(),
					'asset-tag': z.string().nullable().optional(),
					position: z.string().nullable().optional(),
					'installed-by': z.string().nullable().optional(),
					'purchased-by': z.string().nullable().optional(),
					'purchased-at': z.string().nullable().optional(),
					'warranty-expires-at': z.string().nullable().optional(),
					'mitp-device-expiration-date': z.string().nullable().optional(),
					'mitp-end-of-life-date': z.string().nullable().optional(),
					'installed-at': z.string().nullable().optional(),
					restricted: z
						.union([z.boolean(), z.literal([0, 1])])
						.nullable()
						.optional(),
					archived: z
						.union([z.boolean(), z.literal([0, 1])])
						.nullable()
						.optional(),
				}),
				relationships: z
					.strictObject({
						'configuration-interfaces': z
							.strictObject({
								data: z
									.array(
										z.strictObject({
											type: z.literal('configuration_interfaces'),
											attributes: z
												.strictObject({
													name: z.string().optional(),
													'ip-address': z.string().optional(),
													'mac-address': z.string().optional(),
													primary: z
														.union([z.boolean(), z.literal([0, 1])])
														.optional(),
													notes: z.string().optional(),
												})
												.optional(),
										}),
									)
									.optional(),
							})
							.optional(),
					})
					.optional(),
			}),
		}),
		entityResult,
		(input) => ({
			method: 'POST',
			path: '/configurations',
			body: { data: input.data },
		}),
	),
	'configurations.update': operation(
		'configurations.update',
		'destructive',
		'Updates the details of an existing configuration. Returns 422 Unprocessable Entity error if any relationships are present in the request. Returns 422 Unprocessable Entity error if trying to update an externally synced record on attributes other than: archived, asset_tag, notes, purchased_at, restricted, serial_number, warranty_expires_at, mitp_device_expiration_date, mitp_end_of_life_date',
		z.strictObject({
			id: id,
			data: z.strictObject({
				type: z.literal('configurations'),
				attributes: z.strictObject({
					'organization-id': id.optional(),
					'configuration-type-id': id.optional(),
					'configuration-status-id': id.nullable().optional(),
					'location-id': id.nullable().optional(),
					'contact-id': id.nullable().optional(),
					'manufacturer-id': id.nullable().optional(),
					'model-id': id.nullable().optional(),
					'operating-system-id': id.nullable().optional(),
					'operating-system-notes': z.string().nullable().optional(),
					name: z.string().optional(),
					notes: z.string().nullable().optional(),
					hostname: z.string().nullable().optional(),
					'primary-ip': z.string().nullable().optional(),
					'mac-address': z.string().max(17).nullable().optional(),
					'default-gateway': z.string().nullable().optional(),
					'serial-number': z.string().nullable().optional(),
					'asset-tag': z.string().nullable().optional(),
					position: z.string().nullable().optional(),
					'installed-by': z.string().nullable().optional(),
					'purchased-by': z.string().nullable().optional(),
					'purchased-at': z.string().nullable().optional(),
					'warranty-expires-at': z.string().nullable().optional(),
					'mitp-device-expiration-date': z.string().nullable().optional(),
					'mitp-end-of-life-date': z.string().nullable().optional(),
					'installed-at': z.string().nullable().optional(),
					restricted: z
						.union([z.boolean(), z.literal([0, 1])])
						.nullable()
						.optional(),
					archived: z
						.union([z.boolean(), z.literal([0, 1])])
						.nullable()
						.optional(),
				}),
			}),
		}),
		entityResult,
		(input) => ({
			method: 'PATCH',
			path: `/configurations/${input.id}`,
			errorPath: '/configurations/:id',
			body: { data: input.data },
		}),
	),
	'configurations.deleteMany': operation(
		'configurations.deleteMany',
		'destructive',
		'Deletes one or more specified configurations. Returns the deleted configurations and a 200 status code if successful. Select up to 100 records by explicit ID.',
		z.strictObject({ ids: z.array(id).min(1).max(100) }),
		listResult,
		(input) => ({
			method: 'DELETE',
			path: '/configurations',
			body: deleteBody('configurations', input.ids),
		}),
	),
	'contactTypes.list': operation(
		'contactTypes.list',
		'read',
		'Returns a list of contact types in your account.',
		z.strictObject({
			'filter[name]': z.string().optional(),
			sort: commaSeparated([
				'name',
				'id',
				'created_at',
				'updated_at',
				'-name',
				'-id',
				'-created_at',
				'-updated_at',
			]).optional(),
			'page[number]': pageNumber.optional(),
			'page[size]': pageSize.optional(),
		}),
		listResult,
		(input) => ({ method: 'GET', path: '/contact_types', query: query(input) }),
	),
	'contactTypes.get': operation(
		'contactTypes.get',
		'read',
		'Returns the details of an existing contact type.',
		z.strictObject({ id: id }),
		entityResult,
		(input) => ({
			method: 'GET',
			path: `/contact_types/${input.id}`,
			errorPath: '/contact_types/:id',
		}),
	),
	'contactTypes.create': operation(
		'contactTypes.create',
		'write',
		'Creates a new contact type in your account. Returns the created object if successful.',
		z.strictObject({
			data: z.strictObject({
				type: z.literal('contact_types'),
				attributes: z.strictObject({ name: z.string() }),
			}),
		}),
		entityResult,
		(input) => ({
			method: 'POST',
			path: '/contact_types',
			body: { data: input.data },
		}),
	),
	'contactTypes.update': operation(
		'contactTypes.update',
		'write',
		'Updates a contact type in your account. Returns 422 Bad Request error if trying to update an externally synced record.',
		z.strictObject({
			id: id,
			data: z.strictObject({
				type: z.literal('contact_types'),
				attributes: z.strictObject({ name: z.string() }),
			}),
		}),
		entityResult,
		(input) => ({
			method: 'PATCH',
			path: `/contact_types/${input.id}`,
			errorPath: '/contact_types/:id',
			body: { data: input.data },
		}),
	),
	'contactTypes.delete': operation(
		'contactTypes.delete',
		'destructive',
		'Destroys a single contact type by its ID. Returns a 204 status code if successful.',
		z.strictObject({ id: id }),
		acknowledgement,
		(input) => ({
			method: 'DELETE',
			path: `/contact_types/${input.id}`,
			errorPath: '/contact_types/:id',
		}),
	),
	'contacts.list': operation(
		'contacts.list',
		'read',
		'Returns a list of contacts across the account. Use filter[organization_id] to select one organization.',
		z.strictObject({
			'filter[id]': id.optional(),
			'filter[first_name]': z.string().optional(),
			'filter[last_name]': z.string().optional(),
			'filter[title]': z.string().optional(),
			'filter[contact_type_id]': id.optional(),
			'filter[important]': z.union([z.boolean(), z.literal([0, 1])]).optional(),
			'filter[primary_email]': z.string().optional(),
			'filter[organization_id]': id.optional(),
			'filter[psa_id]': z.string().optional(),
			'filter[psa_integration_type]': z
				.enum([
					'manage',
					'autotask',
					'tigerpaw',
					'kaseya-bms',
					'pulseway-psa',
					'vorex',
				])
				.optional(),
			sort: commaSeparated([
				'first_name',
				'last_name',
				'id',
				'created_at',
				'updated_at',
				'-first_name',
				'-last_name',
				'-id',
				'-created_at',
				'-updated_at',
			]).optional(),
			'page[number]': pageNumber.optional(),
			'page[size]': pageSize.optional(),
			include: commaSeparated([
				'adapters_resources',
				'location',
				'tickets',
				'distinct_remote_contacts',
				'user_resource_accesses',
				'group_resource_accesses',
			]).optional(),
		}),
		listResult,
		(input) => ({ method: 'GET', path: '/contacts', query: query(input) }),
	),
	'contacts.get': operation(
		'contacts.get',
		'read',
		'Returns the details of an existing contact.',
		z.strictObject({
			id: id,
			include: commaSeparated([
				'adapters_resources',
				'location',
				'tickets',
				'distinct_remote_contacts',
				'user_resource_accesses',
				'group_resource_accesses',
				'recent_versions',
				'related_items',
				'authorized_users',
			]).optional(),
		}),
		entityResult,
		(input) => ({
			method: 'GET',
			path: `/contacts/${input.id}`,
			errorPath: '/contacts/:id',
			query: query(input),
		}),
	),
	'contacts.create': operation(
		'contacts.create',
		'destructive',
		'Creates a contact under the organization specified in the organization_id parameter. Returns the created object if successful.',
		z.strictObject({
			data: z.strictObject({
				type: z.literal('contacts'),
				attributes: z.strictObject({
					'organization-id': id,
					'contact-type-id': id.nullable().optional(),
					'location-id': id.nullable().optional(),
					'first-name': z.string().nullable().optional(),
					'last-name': z.string().nullable().optional(),
					title: z.string().nullable().optional(),
					important: z
						.union([z.boolean(), z.literal([0, 1])])
						.nullable()
						.optional(),
					notes: z.string().nullable().optional(),
					restricted: z
						.union([z.boolean(), z.literal([0, 1])])
						.nullable()
						.optional(),
				}),
				'contact-emails': z
					.array(
						z.strictObject({
							value: z.email(),
							'label-name': z.string(),
							primary: z.boolean().optional(),
						}),
					)
					.optional(),
				'contact-phones': z
					.array(
						z.strictObject({
							value: z.string(),
							'label-name': z.string(),
							extension: z.string().optional(),
							primary: z.boolean().optional(),
							'label-type': z.enum(['phone', 'fax']).optional(),
						}),
					)
					.optional(),
			}),
		}),
		entityResult,
		(input) => ({
			method: 'POST',
			path: '/contacts',
			body: { data: input.data },
		}),
	),
	'contacts.update': operation(
		'contacts.update',
		'destructive',
		'Updates the details of an existing contact. Returns 422 Bad Request error if trying to update an externally synced record.',
		z.strictObject({
			id: id,
			data: z.strictObject({
				type: z.literal('contacts'),
				attributes: z.strictObject({
					'organization-id': id.optional(),
					'contact-type-id': id.nullable().optional(),
					'location-id': id.nullable().optional(),
					'first-name': z.string().nullable().optional(),
					'last-name': z.string().nullable().optional(),
					title: z.string().nullable().optional(),
					important: z
						.union([z.boolean(), z.literal([0, 1])])
						.nullable()
						.optional(),
					notes: z.string().nullable().optional(),
					restricted: z
						.union([z.boolean(), z.literal([0, 1])])
						.nullable()
						.optional(),
				}),
				'contact-emails': z
					.array(
						z.strictObject({
							value: z.email(),
							'label-name': z.string(),
							primary: z.boolean().optional(),
						}),
					)
					.optional(),
				'contact-phones': z
					.array(
						z.strictObject({
							value: z.string(),
							'label-name': z.string(),
							extension: z.string().optional(),
							primary: z.boolean().optional(),
							'label-type': z.enum(['phone', 'fax']).optional(),
						}),
					)
					.optional(),
			}),
		}),
		entityResult,
		(input) => ({
			method: 'PATCH',
			path: `/contacts/${input.id}`,
			errorPath: '/contacts/:id',
			body: { data: input.data },
		}),
	),
	'contacts.deleteMany': operation(
		'contacts.deleteMany',
		'destructive',
		'Deletes one or more specified contacts. Returns the deleted contacts and a 200 status code if successful. Select up to 100 records by explicit ID.',
		z.strictObject({ ids: z.array(id).min(1).max(100) }),
		listResult,
		(input) => ({
			method: 'DELETE',
			path: '/contacts',
			body: deleteBody('contacts', input.ids),
		}),
	),
	'countries.list': operation(
		'countries.list',
		'read',
		'Returns a list of supported countries.',
		z.strictObject({
			'filter[name]': z.string().optional(),
			'filter[iso]': z.string().optional(),
			sort: commaSeparated([
				'name',
				'id',
				'created_at',
				'updated_at',
				'-name',
				'-id',
				'-created_at',
				'-updated_at',
			]).optional(),
			'page[number]': pageNumber.optional(),
			'page[size]': pageSize.optional(),
		}),
		listResult,
		(input) => ({ method: 'GET', path: '/countries', query: query(input) }),
	),
	'countries.get': operation(
		'countries.get',
		'read',
		'Returns the details of one of the supported countries.',
		z.strictObject({ id: id }),
		entityResult,
		(input) => ({
			method: 'GET',
			path: `/countries/${input.id}`,
			errorPath: '/countries/:id',
		}),
	),
	'domains.list': operation(
		'domains.list',
		'read',
		'Returns a list of domains across the account. Use filter[organization_id] to select one organization.',
		z.strictObject({
			'filter[id]': id.optional(),
			'filter[organization_id]': id.optional(),
			sort: commaSeparated([
				'created_at',
				'updated_at',
				'-created_at',
				'-updated_at',
			]).optional(),
			'page[number]': pageNumber.optional(),
			'page[size]': pageSize.optional(),
			include: commaSeparated([
				'user_resource_accesses',
				'group_resource_accesses',
			]).optional(),
		}),
		listResult,
		(input) => ({ method: 'GET', path: '/domains', query: query(input) }),
	),
	'expirations.list': operation(
		'expirations.list',
		'read',
		'Returns a list of expirations across the account. Use filter[organization_id] to select one organization.',
		z.strictObject({
			'filter[id]': id.optional(),
			'filter[resource_id]': id.optional(),
			'filter[resource_name]': z.string().optional(),
			'filter[resource_type_name]': z.string().optional(),
			'filter[description]': z.string().optional(),
			'filter[expiration_date]': z.string().optional(),
			'filter[organization_id]': id.optional(),
			'filter[range][expiration_date]': z.string().optional(),
			sort: commaSeparated([
				'id',
				'organization_id',
				'expiration_date',
				'created_at',
				'updated_at',
				'-id',
				'-organization_id',
				'-expiration_date',
				'-created_at',
				'-updated_at',
			]).optional(),
			'page[number]': pageNumber.optional(),
			'page[size]': pageSize.optional(),
		}),
		listResult,
		(input) => ({ method: 'GET', path: '/expirations', query: query(input) }),
	),
	'expirations.get': operation(
		'expirations.get',
		'read',
		'Returns a single expiration with the given ID or a single expiration for a specified organization.',
		z.strictObject({ id: id }),
		entityResult,
		(input) => ({
			method: 'GET',
			path: `/expirations/${input.id}`,
			errorPath: '/expirations/:id',
		}),
	),
	'locations.list': operation(
		'locations.list',
		'read',
		'Returns a list of locations across the account. Use filter[organization_id] to select one organization.',
		z.strictObject({
			'filter[id]': id.optional(),
			'filter[name]': z.string().optional(),
			'filter[city]': z.string().optional(),
			'filter[region_id]': id.optional(),
			'filter[country_id]': id.optional(),
			'filter[organization_id]': id.optional(),
			'filter[psa_id]': z.string().optional(),
			'filter[psa_integration_type]': z
				.enum([
					'manage',
					'autotask',
					'tigerpaw',
					'kaseya-bms',
					'pulseway-psa',
					'vorex',
				])
				.optional(),
			sort: commaSeparated([
				'name',
				'id',
				'primary',
				'created_at',
				'updated_at',
				'-name',
				'-id',
				'-primary',
				'-created_at',
				'-updated_at',
			]).optional(),
			'page[number]': pageNumber.optional(),
			'page[size]': pageSize.optional(),
			include: commaSeparated([
				'adapters_resources',
				'user_resource_accesses',
				'group_resource_accesses',
			]).optional(),
		}),
		listResult,
		(input) => ({ method: 'GET', path: '/locations', query: query(input) }),
	),
	'locations.get': operation(
		'locations.get',
		'read',
		'Returns the details of an existing location.',
		z.strictObject({
			id: id,
			include: commaSeparated([
				'adapters_resources',
				'user_resource_accesses',
				'group_resource_accesses',
				'recent_versions',
				'related_items',
				'authorized_users',
			]).optional(),
		}),
		entityResult,
		(input) => ({
			method: 'GET',
			path: `/locations/${input.id}`,
			errorPath: '/locations/:id',
			query: query(input),
		}),
	),
	'locations.create': operation(
		'locations.create',
		'destructive',
		'Creates a new location under the specified organization. The :organization_id is specified in the URL or in the request body for `/locations` route. Returns a 201 status on success; the created object is returned the response body.',
		z.strictObject({
			data: z.strictObject({
				type: z.literal('locations'),
				attributes: z.strictObject({
					'organization-id': id,
					name: z.string(),
					primary: z
						.union([z.boolean(), z.literal([0, 1])])
						.nullable()
						.optional(),
					'address-1': z.string().nullable().optional(),
					'address-2': z.string().nullable().optional(),
					city: z.string().nullable().optional(),
					'postal-code': z.string().nullable().optional(),
					'region-id': id.nullable().optional(),
					'country-id': id.nullable().optional(),
					phone: z.string().nullable().optional(),
					fax: z.string().nullable().optional(),
					notes: z.string().nullable().optional(),
					restricted: z
						.union([z.boolean(), z.literal([0, 1])])
						.nullable()
						.optional(),
				}),
			}),
		}),
		entityResult,
		(input) => ({
			method: 'POST',
			path: '/locations',
			body: { data: input.data },
		}),
	),
	'locations.update': operation(
		'locations.update',
		'destructive',
		'Updates the details of an existing location. Returns 422 Bad Request error if trying to update an externally synced record.',
		z.strictObject({
			id: id,
			data: z.strictObject({
				type: z.literal('locations'),
				attributes: z.strictObject({
					'organization-id': id.optional(),
					name: z.string().optional(),
					primary: z
						.union([z.boolean(), z.literal([0, 1])])
						.nullable()
						.optional(),
					'address-1': z.string().nullable().optional(),
					'address-2': z.string().nullable().optional(),
					city: z.string().nullable().optional(),
					'postal-code': z.string().nullable().optional(),
					'region-id': id.nullable().optional(),
					'country-id': id.nullable().optional(),
					phone: z.string().nullable().optional(),
					fax: z.string().nullable().optional(),
					notes: z.string().nullable().optional(),
					restricted: z
						.union([z.boolean(), z.literal([0, 1])])
						.nullable()
						.optional(),
				}),
			}),
		}),
		entityResult,
		(input) => ({
			method: 'PATCH',
			path: `/locations/${input.id}`,
			errorPath: '/locations/:id',
			body: { data: input.data },
		}),
	),
	'locations.deleteMany': operation(
		'locations.deleteMany',
		'destructive',
		'Deletes one or more specified locations. Returns the deleted locations and a 200 status code if successful. Select up to 100 records by explicit ID.',
		z.strictObject({ ids: z.array(id).min(1).max(100) }),
		listResult,
		(input) => ({
			method: 'DELETE',
			path: '/locations',
			body: deleteBody('locations', input.ids),
		}),
	),
	'manufacturers.list': operation(
		'manufacturers.list',
		'read',
		'Returns a list of the manufacturer names in your account.',
		z.strictObject({
			'filter[name]': z.string().optional(),
			sort: commaSeparated([
				'name',
				'id',
				'created_at',
				'updated_at',
				'-name',
				'-id',
				'-created_at',
				'-updated_at',
			]).optional(),
			'page[number]': pageNumber.optional(),
			'page[size]': pageSize.optional(),
		}),
		listResult,
		(input) => ({ method: 'GET', path: '/manufacturers', query: query(input) }),
	),
	'manufacturers.get': operation(
		'manufacturers.get',
		'read',
		'Returns the details of an existing manufacturer name.',
		z.strictObject({ id: id }),
		entityResult,
		(input) => ({
			method: 'GET',
			path: `/manufacturers/${input.id}`,
			errorPath: '/manufacturers/:id',
		}),
	),
	'manufacturers.create': operation(
		'manufacturers.create',
		'write',
		'Creates a new manufacturer name. Returns the created object if successful.',
		z.strictObject({
			data: z.strictObject({
				type: z.literal('manufacturers'),
				attributes: z.strictObject({ name: z.string() }),
			}),
		}),
		entityResult,
		(input) => ({
			method: 'POST',
			path: '/manufacturers',
			body: { data: input.data },
		}),
	),
	'manufacturers.update': operation(
		'manufacturers.update',
		'write',
		'Updates an existing manufacturer name. Returns 422 Bad Request error if trying to update an externally synced record.',
		z.strictObject({
			id: id,
			data: z.strictObject({
				type: z.literal('manufacturers'),
				attributes: z.strictObject({ name: z.string() }),
			}),
		}),
		entityResult,
		(input) => ({
			method: 'PATCH',
			path: `/manufacturers/${input.id}`,
			errorPath: '/manufacturers/:id',
			body: { data: input.data },
		}),
	),
	'models.list': operation(
		'models.list',
		'read',
		'Returns a list of model names for all manufacturers or for a specified manufacturer.',
		z.strictObject({
			'filter[id]': id.optional(),
			sort: commaSeparated([
				'id',
				'name',
				'manufacturer_id',
				'created_at',
				'updated_at',
				'-id',
				'-name',
				'-manufacturer_id',
				'-created_at',
				'-updated_at',
			]).optional(),
			'page[number]': pageNumber.optional(),
			'page[size]': pageSize.optional(),
		}),
		listResult,
		(input) => ({ method: 'GET', path: '/models', query: query(input) }),
	),
	'models.get': operation(
		'models.get',
		'read',
		'Returns the details of an existing model name.',
		z.strictObject({ id: id }),
		entityResult,
		(input) => ({
			method: 'GET',
			path: `/models/${input.id}`,
			errorPath: '/models/:id',
		}),
	),
	'models.create': operation(
		'models.create',
		'write',
		'Creates a model name under the manufacturer specified in the ID parameter. Returns the created object if successful.',
		z.strictObject({
			data: z.strictObject({
				type: z.literal('models'),
				attributes: z.strictObject({
					'manufacturer-id': id.nullable().optional(),
					name: z.string(),
				}),
			}),
		}),
		entityResult,
		(input) => ({
			method: 'POST',
			path: '/models',
			body: { data: input.data },
		}),
	),
	'models.update': operation(
		'models.update',
		'write',
		'Updates an existing model name. Returns 422 Bad Request error if trying to update an externally synced record.',
		z.strictObject({
			id: id,
			data: z.strictObject({
				type: z.literal('models'),
				attributes: z.strictObject({
					'manufacturer-id': id.nullable().optional(),
					name: z.string().optional(),
				}),
			}),
		}),
		entityResult,
		(input) => ({
			method: 'PATCH',
			path: `/models/${input.id}`,
			errorPath: '/models/:id',
			body: { data: input.data },
		}),
	),
	'operatingSystems.list': operation(
		'operatingSystems.list',
		'read',
		'Returns a list of supported operating systems.',
		z.strictObject({
			'filter[name]': z.string().optional(),
			sort: commaSeparated([
				'name',
				'id',
				'created_at',
				'updated_at',
				'-name',
				'-id',
				'-created_at',
				'-updated_at',
			]).optional(),
			'page[number]': pageNumber.optional(),
			'page[size]': pageSize.optional(),
		}),
		listResult,
		(input) => ({
			method: 'GET',
			path: '/operating_systems',
			query: query(input),
		}),
	),
	'operatingSystems.get': operation(
		'operatingSystems.get',
		'read',
		'Returns the details of one of the supported operating systems.',
		z.strictObject({ id: id }),
		entityResult,
		(input) => ({
			method: 'GET',
			path: `/operating_systems/${input.id}`,
			errorPath: '/operating_systems/:id',
		}),
	),
	'organizationStatuses.list': operation(
		'organizationStatuses.list',
		'read',
		'Returns a list of the organization statuses in your account.',
		z.strictObject({
			'filter[name]': z.string().optional(),
			sort: commaSeparated([
				'name',
				'id',
				'created_at',
				'updated_at',
				'-name',
				'-id',
				'-created_at',
				'-updated_at',
			]).optional(),
			'page[number]': pageNumber.optional(),
			'page[size]': pageSize.optional(),
		}),
		listResult,
		(input) => ({
			method: 'GET',
			path: '/organization_statuses',
			query: query(input),
		}),
	),
	'organizationStatuses.get': operation(
		'organizationStatuses.get',
		'read',
		'Returns the details of an existing organization status.',
		z.strictObject({ id: id }),
		entityResult,
		(input) => ({
			method: 'GET',
			path: `/organization_statuses/${input.id}`,
			errorPath: '/organization_statuses/:id',
		}),
	),
	'organizationStatuses.create': operation(
		'organizationStatuses.create',
		'write',
		'Creates a new organization status in your account. Returns the created object if successful.',
		z.strictObject({
			data: z.strictObject({
				type: z.literal('organization_statuses'),
				attributes: z.strictObject({ name: z.string() }),
			}),
		}),
		entityResult,
		(input) => ({
			method: 'POST',
			path: '/organization_statuses',
			body: { data: input.data },
		}),
	),
	'organizationStatuses.update': operation(
		'organizationStatuses.update',
		'write',
		'Updates an organization status in your account. Returns 422 Bad Request error if trying to update an externally synced record.',
		z.strictObject({
			id: id,
			data: z.strictObject({
				type: z.literal('organization_statuses'),
				attributes: z.strictObject({ name: z.string() }),
			}),
		}),
		entityResult,
		(input) => ({
			method: 'PATCH',
			path: `/organization_statuses/${input.id}`,
			errorPath: '/organization_statuses/:id',
			body: { data: input.data },
		}),
	),
	'organizationStatuses.delete': operation(
		'organizationStatuses.delete',
		'destructive',
		"Delete the given organization status. Returns 204 if successful. Statuses actively synced with an adapter cannot be deleted (423). Statuses like ('Active', 'Inactive') cannot be deleted. Statuses referenced by one or more organizations cannot be deleted.",
		z.strictObject({ id: id }),
		acknowledgement,
		(input) => ({
			method: 'DELETE',
			path: `/organization_statuses/${input.id}`,
			errorPath: '/organization_statuses/:id',
		}),
	),
	'organizationTypes.list': operation(
		'organizationTypes.list',
		'read',
		'Returns a list of organization types in your account.',
		z.strictObject({
			'filter[name]': z.string().optional(),
			sort: commaSeparated([
				'name',
				'id',
				'created_at',
				'updated_at',
				'-name',
				'-id',
				'-created_at',
				'-updated_at',
			]).optional(),
			'page[number]': pageNumber.optional(),
			'page[size]': pageSize.optional(),
		}),
		listResult,
		(input) => ({
			method: 'GET',
			path: '/organization_types',
			query: query(input),
		}),
	),
	'organizationTypes.get': operation(
		'organizationTypes.get',
		'read',
		'Returns the details of an existing organization type.',
		z.strictObject({ id: id }),
		entityResult,
		(input) => ({
			method: 'GET',
			path: `/organization_types/${input.id}`,
			errorPath: '/organization_types/:id',
		}),
	),
	'organizationTypes.create': operation(
		'organizationTypes.create',
		'write',
		'Creates a new organization type in your account. Returns the created object if successful.',
		z.strictObject({
			data: z.strictObject({
				type: z.literal('organization_types'),
				attributes: z.strictObject({ name: z.string() }),
			}),
		}),
		entityResult,
		(input) => ({
			method: 'POST',
			path: '/organization_types',
			body: { data: input.data },
		}),
	),
	'organizationTypes.update': operation(
		'organizationTypes.update',
		'write',
		'Updates an organization type in your account. Returns 422 Bad Request error if trying to update an externally synced record.',
		z.strictObject({
			id: id,
			data: z.strictObject({
				type: z.literal('organization_types'),
				attributes: z.strictObject({ name: z.string() }),
			}),
		}),
		entityResult,
		(input) => ({
			method: 'PATCH',
			path: `/organization_types/${input.id}`,
			errorPath: '/organization_types/:id',
			body: { data: input.data },
		}),
	),
	'organizationTypes.delete': operation(
		'organizationTypes.delete',
		'destructive',
		'Delete the given organization type. Returns 204 if successful. Types actively synced with an adapter cannot be deleted (423). Types referenced by one or more organizations cannot be deleted.',
		z.strictObject({ id: id }),
		acknowledgement,
		(input) => ({
			method: 'DELETE',
			path: `/organization_types/${input.id}`,
			errorPath: '/organization_types/:id',
		}),
	),
	'organizations.list': operation(
		'organizations.list',
		'read',
		'Returns a list of organizations in your account. Supply page[number] and page[size] to page through results.',
		z.strictObject({
			'filter[id]': id.optional(),
			'filter[name]': z.string().optional(),
			'filter[organization_type_id]': id.optional(),
			'filter[organization_status_id]': id.optional(),
			'filter[created_at]': z.string().optional(),
			'filter[updated_at]': z.string().optional(),
			'filter[my_glue_account_id]': id.optional(),
			'filter[psa_id]': z.string().optional(),
			'filter[psa_integration_type]': z
				.enum([
					'manage',
					'autotask',
					'tigerpaw',
					'kaseya-bms',
					'pulseway-psa',
					'vorex',
				])
				.optional(),
			'filter[group_id]': id.optional(),
			'filter[primary]': z.string().optional(),
			'filter[exclude][id]': id.optional(),
			'filter[exclude][name]': z.string().optional(),
			'filter[exclude][organization_type_id]': id.optional(),
			'filter[exclude][organization_status_id]': id.optional(),
			'filter[range][my_glue_account_id]': z.string().optional(),
			sort: commaSeparated([
				'name',
				'id',
				'updated_at',
				'organization_status_name',
				'organization_type_name',
				'created_at',
				'short_name',
				'my_glue_account_id',
				'-name',
				'-id',
				'-updated_at',
				'-organization_status_name',
				'-organization_type_name',
				'-created_at',
				'-short_name',
				'-my_glue_account_id',
			]).optional(),
			'page[number]': pageNumber.optional(),
			'page[size]': pageSize.optional(),
			include: commaSeparated([
				'adapters_resources',
				'rmm_companies',
			]).optional(),
		}),
		listResult,
		(input) => ({ method: 'GET', path: '/organizations', query: query(input) }),
	),
	'organizations.get': operation(
		'organizations.get',
		'read',
		'Returns the details of an existing organization.',
		z.strictObject({
			id: id,
			include: commaSeparated([
				'adapters_resources',
				'rmm_companies',
			]).optional(),
		}),
		entityResult,
		(input) => ({
			method: 'GET',
			path: `/organizations/${input.id}`,
			errorPath: '/organizations/:id',
			query: query(input),
		}),
	),
	'organizations.create': operation(
		'organizations.create',
		'write',
		'Creates an organization. Returns the created object if successful.',
		z.strictObject({
			data: z.strictObject({
				type: z.literal('organizations'),
				attributes: z.strictObject({
					name: z.string(),
					alert: z.string().nullable().optional(),
					description: z.string().nullable().optional(),
					'organization-type-id': id.optional(),
					'organization-status-id': id.optional(),
					'quick-notes': z.string().nullable().optional(),
					'short-name': z.string().nullable().optional(),
					'parent-id': id.nullable().optional(),
				}),
			}),
		}),
		entityResult,
		(input) => ({
			method: 'POST',
			path: '/organizations',
			body: { data: input.data },
		}),
	),
	'organizations.update': operation(
		'organizations.update',
		'write',
		'Updates the details of an existing organization. Returns 422 Bad Request error if trying to update an externally synced record on attributes other than: alert, description, quick_notes, my_glue_account_id',
		z.strictObject({
			id: id,
			data: z.strictObject({
				type: z.literal('organizations'),
				attributes: z.strictObject({
					name: z.string().optional(),
					alert: z.string().nullable().optional(),
					description: z.string().nullable().optional(),
					'organization-type-id': id.optional(),
					'organization-status-id': id.optional(),
					'quick-notes': z.string().nullable().optional(),
					'short-name': z.string().nullable().optional(),
					'parent-id': id.nullable().optional(),
				}),
			}),
		}),
		entityResult,
		(input) => ({
			method: 'PATCH',
			path: `/organizations/${input.id}`,
			errorPath: '/organizations/:id',
			body: { data: input.data },
		}),
	),
	'organizations.deleteMany': operation(
		'organizations.deleteMany',
		'destructive',
		'Marks organizations identified by the specified organization IDs for deletion. Because it can be a long procedure to delete organizations, removal from the system may not happen immediately. Select up to 100 records by explicit ID.',
		z.strictObject({ ids: z.array(id).min(1).max(100) }),
		listResult,
		(input) => ({
			method: 'DELETE',
			path: '/organizations',
			body: deleteBody('organizations', input.ids),
			timeoutMs: 120_000,
		}),
	),
	'platforms.list': operation(
		'platforms.list',
		'read',
		'Returns a list of supported platforms.',
		z.strictObject({
			'filter[name]': z.string().optional(),
			sort: commaSeparated([
				'name',
				'id',
				'created_at',
				'updated_at',
				'-name',
				'-id',
				'-created_at',
				'-updated_at',
			]).optional(),
			'page[number]': pageNumber.optional(),
			'page[size]': pageSize.optional(),
		}),
		listResult,
		(input) => ({ method: 'GET', path: '/platforms', query: query(input) }),
	),
	'platforms.get': operation(
		'platforms.get',
		'read',
		'Returns details of one of the supported platforms.',
		z.strictObject({ id: id }),
		entityResult,
		(input) => ({
			method: 'GET',
			path: `/platforms/${input.id}`,
			errorPath: '/platforms/:id',
		}),
	),
	'regions.list': operation(
		'regions.list',
		'read',
		'Returns a list of supported regions.',
		z.strictObject({
			'filter[name]': z.string().optional(),
			'filter[iso]': z.string().optional(),
			'filter[country_id]': id.optional(),
			sort: commaSeparated([
				'name',
				'id',
				'created_at',
				'updated_at',
				'-name',
				'-id',
				'-created_at',
				'-updated_at',
			]).optional(),
			'page[number]': pageNumber.optional(),
			'page[size]': pageSize.optional(),
		}),
		listResult,
		(input) => ({ method: 'GET', path: '/regions', query: query(input) }),
	),
	'regions.get': operation(
		'regions.get',
		'read',
		'Returns the details of one of the supported regions.',
		z.strictObject({ id: id }),
		entityResult,
		(input) => ({
			method: 'GET',
			path: `/regions/${input.id}`,
			errorPath: '/regions/:id',
		}),
	),
} as const;
export const itglueEndpoints = {
	configurationStatuses: {
		list: operations['configurationStatuses.list'].endpoint,
		get: operations['configurationStatuses.get'].endpoint,
		create: operations['configurationStatuses.create'].endpoint,
		update: operations['configurationStatuses.update'].endpoint,
	},
	configurationTypes: {
		list: operations['configurationTypes.list'].endpoint,
		get: operations['configurationTypes.get'].endpoint,
		create: operations['configurationTypes.create'].endpoint,
		update: operations['configurationTypes.update'].endpoint,
		delete: operations['configurationTypes.delete'].endpoint,
	},
	configurations: {
		list: operations['configurations.list'].endpoint,
		get: operations['configurations.get'].endpoint,
		create: operations['configurations.create'].endpoint,
		update: operations['configurations.update'].endpoint,
		deleteMany: operations['configurations.deleteMany'].endpoint,
	},
	contactTypes: {
		list: operations['contactTypes.list'].endpoint,
		get: operations['contactTypes.get'].endpoint,
		create: operations['contactTypes.create'].endpoint,
		update: operations['contactTypes.update'].endpoint,
		delete: operations['contactTypes.delete'].endpoint,
	},
	contacts: {
		list: operations['contacts.list'].endpoint,
		get: operations['contacts.get'].endpoint,
		create: operations['contacts.create'].endpoint,
		update: operations['contacts.update'].endpoint,
		deleteMany: operations['contacts.deleteMany'].endpoint,
	},
	countries: {
		list: operations['countries.list'].endpoint,
		get: operations['countries.get'].endpoint,
	},
	domains: { list: operations['domains.list'].endpoint },
	expirations: {
		list: operations['expirations.list'].endpoint,
		get: operations['expirations.get'].endpoint,
	},
	locations: {
		list: operations['locations.list'].endpoint,
		get: operations['locations.get'].endpoint,
		create: operations['locations.create'].endpoint,
		update: operations['locations.update'].endpoint,
		deleteMany: operations['locations.deleteMany'].endpoint,
	},
	manufacturers: {
		list: operations['manufacturers.list'].endpoint,
		get: operations['manufacturers.get'].endpoint,
		create: operations['manufacturers.create'].endpoint,
		update: operations['manufacturers.update'].endpoint,
	},
	models: {
		list: operations['models.list'].endpoint,
		get: operations['models.get'].endpoint,
		create: operations['models.create'].endpoint,
		update: operations['models.update'].endpoint,
	},
	operatingSystems: {
		list: operations['operatingSystems.list'].endpoint,
		get: operations['operatingSystems.get'].endpoint,
	},
	organizationStatuses: {
		list: operations['organizationStatuses.list'].endpoint,
		get: operations['organizationStatuses.get'].endpoint,
		create: operations['organizationStatuses.create'].endpoint,
		update: operations['organizationStatuses.update'].endpoint,
		delete: operations['organizationStatuses.delete'].endpoint,
	},
	organizationTypes: {
		list: operations['organizationTypes.list'].endpoint,
		get: operations['organizationTypes.get'].endpoint,
		create: operations['organizationTypes.create'].endpoint,
		update: operations['organizationTypes.update'].endpoint,
		delete: operations['organizationTypes.delete'].endpoint,
	},
	organizations: {
		list: operations['organizations.list'].endpoint,
		get: operations['organizations.get'].endpoint,
		create: operations['organizations.create'].endpoint,
		update: operations['organizations.update'].endpoint,
		deleteMany: operations['organizations.deleteMany'].endpoint,
	},
	platforms: {
		list: operations['platforms.list'].endpoint,
		get: operations['platforms.get'].endpoint,
	},
	regions: {
		list: operations['regions.list'].endpoint,
		get: operations['regions.get'].endpoint,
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
export const itglueEndpointSchemas = selectOperations(({ input, output }) => ({
	input,
	output,
}));
export const itglueEndpointMeta = selectOperations(
	({ riskLevel, description }) => ({
		riskLevel,
		description,
	}),
);

export const itglueEndpointInputSchemas = selectOperations(
	({ input }) => input,
);
export const itglueEndpointOutputSchemas = selectOperations(
	({ output }) => output,
);
