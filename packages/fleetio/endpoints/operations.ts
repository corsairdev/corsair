import type { CorsairEndpoint } from 'corsair/core';
import { apiCredentials, providerError, readBody, send } from '../client';
import type { FleetioContext } from '../index';
import type { Echo } from '../privacy';
import { asRecord, collectEcho, maskOutput, scrubText } from '../privacy';
import {
	fleetioInputFields,
	fleetioOperationFor,
	getFleetioInputSchema,
	getFleetioOutputSchema,
} from './openapi-schema';
import type {
	FleetioOperationId,
	FleetioOperationInputs,
	FleetioOperationOutputs,
} from './operation-types';

const optionalBody = new Set<FleetioOperationId>([
	'accidents.update',
	'acquisitions.update',
	'chargingEntries.update',
	'comments.update',
	'contactRenewalReminders.update',
	'contactRenewalTypes.update',
	'contacts.search',
	'contacts.searchArchived',
	'contacts.update',
	'equipment.update',
	'equipmentLocationEntries.create',
	'equipmentLocationEntries.update',
	'equipmentStatuses.update',
	'equipmentTypes.update',
	'expenseEntries.update',
	'expenseEntryTypes.update',
	'faultRules.update',
	'faults.update',
	'fuelEntries.update',
	'fuelTypes.update',
	'groups.update',
	'inventoryJournalEntries.create',
	'issues.update',
	'meterEntries.update',
	'motorPoolReservations.checkOut',
	'motorPoolReservations.complete',
	'motorPoolReservations.return',
	'motorPoolReservations.update',
	'parts.update',
	'places.create',
	'places.update',
	'purchaseOrderLineItems.update',
	'purchaseOrders.update',
	'repairOrderNotificationPolicies.update',
	'roles.create',
	'roles.update',
	'serviceEntries.update',
	'serviceEntryLineItem.create',
	'serviceEntryLineItems.update',
	'serviceReminders.update',
	'serviceTasks.update',
	'tires.create',
	'tires.update',
	'vehicleAssignments.update',
	'vehicleRenewalReminders.update',
	'vehicleRenewalTypes.update',
	'vehicleStatuses.update',
	'vehicleTypes.update',
	'vehicleWarranties.update',
	'vehicles.search',
	'vehicles.searchArchived',
	'vehicles.update',
	'vehiclesLocationEntries.create',
	'vehiclesLocationEntries.update',
	'vendors.update',
	'watchers.search',
	'webhooks.update',
	'workOrderLineItem.create',
	'workOrderLineItems.update',
	'workOrders.update',
]);
const readSearch = new Set<FleetioOperationId>([
	'contacts.search',
	'contacts.searchArchived',
	'vehicles.search',
	'vehicles.searchArchived',
	'watchers.search',
]);

function appendQuery(
	query: URLSearchParams,
	name: string,
	value: unknown,
	join?: unknown,
) {
	if (Array.isArray(value)) {
		if (typeof join === 'string') query.append(name, value.join(join));
		else if (name.startsWith('filter[')) query.append(name, value.join(','));
		else for (const item of value) appendQuery(query, name, item);
	} else if (value !== null && typeof value === 'object') {
		for (const [key, field] of Object.entries(value))
			appendQuery(query, `${name}[${key}]`, field);
	} else if (value !== null && value !== undefined)
		query.append(name, String(value));
}

export function createFleetioOperation<Id extends FleetioOperationId>(
	id: Id,
): CorsairEndpoint<
	FleetioContext,
	FleetioOperationInputs[Id],
	FleetioOperationOutputs[Id]
> {
	return async (ctx, input) => {
		const operation = fleetioOperationFor(id);
		const parsed = getFleetioInputSchema(id).safeParse(input);
		if (!parsed.success) {
			const message = parsed.error.issues
				.slice(0, 5)
				.map((issue) => {
					const path = issue.path.join('.') || 'input';
					if (issue.code === 'unrecognized_keys') {
						const root = asRecord(operation.input.properties);
						let shape = { properties: root } as Record<string, unknown>;
						for (const segment of issue.path) {
							shape =
								typeof segment === 'number'
									? asRecord(shape.items)
									: asRecord(asRecord(shape.properties)[String(segment)]);
						}
						const allowed = Object.keys(asRecord(shape.properties)).join(', ');
						return `${path}: unrecognized input fields. Accepted fields: ${allowed || 'see the operation schema'}`;
					}
					return `${path}: ${issue.message}`;
				})
				.join('; ');
			throw new Error(`Invalid Fleetio input for ${id}: ${message}`);
		}

		const { base, token, headers, credentials } = apiCredentials(ctx.key);
		const echoes: Echo[] = [token, ...credentials].map((text) => ({
			text,
			exact: false,
		}));
		const fields = fleetioInputFields(id);
		let path = operation.path;
		const body: Record<string, unknown> = Object.create(null);
		const query = new URLSearchParams();

		for (const { name, location, schema, bodyCopy, join, wire } of fields) {
			const value = parsed.data[name];
			if (value === undefined) continue;
			collectEcho(value, schema, name, echoes);
			if (location === 'path') {
				path = path.replace(`{${wire}}`, encodeURIComponent(String(value)));
				if (typeof bodyCopy === 'string') body[bodyCopy] = value;
			} else if (location === 'query') {
				appendQuery(query, wire, value, join);
			} else body[wire] = value;
		}
		const hasBody = Object.keys(body).length > 0;
		if (operation.request === 'json' && !hasBody && !optionalBody.has(id)) {
			throw new Error(
				`Invalid Fleetio input for ${id}: provide at least one request body field`,
			);
		}
		const url = new URL(path, base);
		url.search = query.toString();
		const response = await send(
			url,
			{
				method: operation.method,
				headers: {
					Accept: 'application/json',
					...headers,
					...(operation.request === 'json' &&
						hasBody && {
							'Content-Type': 'application/json',
						}),
				},
				body:
					operation.request === 'json' && hasBody
						? JSON.stringify(body)
						: undefined,
			},
			!operation.singleAttempt &&
				(operation.method === 'GET' || readSearch.has(id)),
		);

		const raw = response.ok
			? await readBody(response)
			: await readBody(response).catch(() => undefined);
		if (!response.ok)
			throw providerError(
				operation.method,
				operation.path,
				response,
				raw,
				echoes,
			);

		const masked =
			typeof raw === 'string'
				? scrubText(raw, echoes)
				: maskOutput(
						raw,
						false,
						id.split('.').at(-1)?.startsWith('list') ?? false,
					);
		const done = { ok: true as const, status: response.status };
		const result = masked;
		if (result === undefined) return done as FleetioOperationOutputs[Id];
		const output = getFleetioOutputSchema(id).safeParse(result);
		if (output.success) return output.data as FleetioOperationOutputs[Id];
		if (operation.method !== 'GET')
			return { ...done, body: masked } as FleetioOperationOutputs[Id];
		throw new Error(
			`Fleetio ${id} response did not match its documented schema`,
		);
	};
}
