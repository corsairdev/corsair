import type { z } from 'zod';
import { calEndpointSchemas } from './catalog';
import type {
	CalOperationId,
	CalOperationInputs,
	CalOperationOutputs,
} from './operation-types';
export type BookingsListInput = CalOperationInputs['bookings.list'];
export type BookingsListResponse = CalOperationOutputs['bookings.list'];
export type BookingsGetInput = CalOperationInputs['bookings.get'];
export type BookingsGetResponse = CalOperationOutputs['bookings.get'];
export type BookingsCreateInput = CalOperationInputs['bookings.create'];
export type BookingsCreateResponse = CalOperationOutputs['bookings.create'];
export type BookingsCancelInput = CalOperationInputs['bookings.cancel'];
export type BookingsCancelResponse = CalOperationOutputs['bookings.cancel'];
export type BookingsRescheduleInput = CalOperationInputs['bookings.reschedule'];
export type BookingsRescheduleResponse =
	CalOperationOutputs['bookings.reschedule'];
export type BookingsConfirmInput = CalOperationInputs['bookings.confirm'];
export type BookingsConfirmResponse = CalOperationOutputs['bookings.confirm'];
export type BookingsDeclineInput = CalOperationInputs['bookings.decline'];
export type BookingsDeclineResponse = CalOperationOutputs['bookings.decline'];
export type CalEndpointInputs = CalOperationInputs & {
	bookingsList: BookingsListInput;
	bookingsGet: BookingsGetInput;
	bookingsCreate: BookingsCreateInput;
	bookingsCancel: BookingsCancelInput;
	bookingsReschedule: BookingsRescheduleInput;
	bookingsConfirm: BookingsConfirmInput;
	bookingsDecline: BookingsDeclineInput;
};
export type CalEndpointOutputs = CalOperationOutputs & {
	bookingsList: BookingsListResponse;
	bookingsGet: BookingsGetResponse;
	bookingsCreate: BookingsCreateResponse;
	bookingsCancel: BookingsCancelResponse;
	bookingsReschedule: BookingsRescheduleResponse;
	bookingsConfirm: BookingsConfirmResponse;
	bookingsDecline: BookingsDeclineResponse;
};

const legacy = {
	bookingsList: 'bookings.list',
	bookingsGet: 'bookings.get',
	bookingsCreate: 'bookings.create',
	bookingsCancel: 'bookings.cancel',
	bookingsReschedule: 'bookings.reschedule',
	bookingsConfirm: 'bookings.confirm',
	bookingsDecline: 'bookings.decline',
} as const;

function schemas(direction: 'input' | 'output') {
	const result: Record<string, z.ZodType> = {};
	for (const id of Object.keys(calEndpointSchemas) as CalOperationId[]) {
		Object.defineProperty(result, id, {
			enumerable: true,
			get: () => calEndpointSchemas[id][direction],
		});
	}
	for (const [key, id] of Object.entries(legacy)) {
		Object.defineProperty(result, key, {
			enumerable: true,
			get: () => calEndpointSchemas[id][direction],
		});
	}
	return result as Record<CalOperationId | keyof typeof legacy, z.ZodType>;
}

export const CalEndpointInputSchemas = schemas('input');
export const CalEndpointOutputSchemas = schemas('output');
