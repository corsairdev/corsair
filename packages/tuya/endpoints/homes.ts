import { z } from 'zod';
import {
	id,
	location,
	name,
	numericId,
	ok,
	operation as op,
	page,
	status,
	visibleFields,
} from './operation';
import { appDevices, own, ownHome, ownHomes } from './personal';

const appDevice = z.object({
	id,
	name: z.string(),
	uid: z.string().nullish(),
	owner_id: z.string().nullish(),
	category: z.string().nullish(),
	category_name: z.string().nullish(),
	room_id: z.string().nullish(),
	icon: z.string().nullish(),
	online: z.boolean(),
	product_id: z.string().nullish(),
	product_name: z.string().nullish(),
	model: z.string().nullish(),
	sub: z.boolean().nullish(),
	node_id: z.string().nullish(),
	time_zone: z.string().nullish(),
	create_time: z.number().nullish(),
	update_time: z.number().nullish(),
	active_time: z.number().nullish(),
	status: z.array(status).nullish(),
});
const home = z.object({
	home_id: numericId,
	name: z.string(),
	role: z.string().nullish(),
});
const homeDetails = z.strictObject({
	name,
	geo_name: name.optional(),
	lat: z.number().min(-90).max(90).optional(),
	lon: z.number().min(-180).max(180).optional(),
});
const homeRef = z.strictObject({ home_id: numericId });
const roomRef = homeRef.extend({ room_id: numericId });
const roomDevices = roomRef.extend({ device_ids: z.array(id).min(1) });
const homePath = (homeId: string | number) => '/v1.0/homes/' + homeId;
const roomPath = (a: z.output<typeof roomRef>) =>
	homePath(a.home_id) + '/rooms/' + a.room_id;

export const homes = {
	linkedDevices: op(
		'read',
		'Discover devices linked through app accounts. Use uid for homes.list and owner_id for the home. Pass last_row_key to continue.',
		z.strictObject({
			size: z.number().int().positive().optional(),
			last_row_key: name.optional(),
			start_update_time: z.number().int().nonnegative().optional(),
			end_update_time: z.number().int().nonnegative().optional(),
		}),
		z.object({
			devices: z.array(appDevice),
			total: z.number(),
			last_row_key: z.string().nullish(),
			has_more: z.boolean().nullish(),
		}),
		(a) => ({
			path: '/v1.0/iot-01/associated-users/devices',
			query: {
				size: a.size ?? 20,
				last_row_key: a.last_row_key,
				start_update_time: a.start_update_time,
				end_update_time: a.end_update_time,
			},
		}),
		visibleFields,
	),
	list: op(
		'read',
		'List homes of a Tuya Smart or Smart Life app user.',
		z.strictObject({
			uid: id
				.optional()
				.describe(
					'App user, required with a developer project. A personal key lists its owner’s homes.',
				),
		}),
		z.array(home),
		(a) => {
			if (!a.uid)
				throw new Error(
					'Invalid Tuya input. Check uid. A developer project needs it; homes.linkedDevices returns one for each device.',
				);
			return { path: '/v1.0/users/' + a.uid + '/homes' };
		},
		visibleFields,
		{
			request: () => ({ path: own + '/homes/all' }),
			unwrap: ownHomes,
		},
	),
	get: op(
		'read',
		'Get a home by its ID.',
		homeRef,
		home,
		(a) => ({ path: homePath(a.home_id) }),
		visibleFields,
		{
			request: () => ({ path: own + '/homes/all' }),
			unwrap: (result, a) => ownHome(result, a.home_id),
		},
	),
	revealLocation: op(
		'destructive',
		'Reveal the place name and precise location of one home if available. Keep the result private.',
		homeRef,
		z.object({
			home_id: numericId,
			geo_name: z.string().nullish(),
			...location,
		}),
		(a) => ({ path: homePath(a.home_id) }),
		undefined,
		{
			request: () => ({ path: own + '/homes/all' }),
			unwrap: (result, a) => {
				const found = ownHome(result, a.home_id);
				return (
					found && {
						home_id: found.home_id,
						lat: found.latitude?.Value,
						lon: found.longitude?.Value,
					}
				);
			},
		},
	),
	devices: op(
		'read',
		'List devices in a home. A developer project also gets their latest status.',
		homeRef,
		z.array(appDevice),
		(a) => ({ path: homePath(a.home_id) + '/devices' }),
		visibleFields,
		{
			request: (a) => ({ path: own + '/homes/' + a.home_id + '/devices' }),
			unwrap: appDevices,
		},
	),
	userDevices: op(
		'read',
		'List an app user’s own or shared devices.',
		z.strictObject({
			uid: id,
			from: z.enum(['home', 'sharing']).optional(),
			...page,
		}),
		z.array(appDevice),
		(a) => ({
			path: '/v1.0/users/' + a.uid + '/devices',
			query: { from: a.from, page_no: a.page_no, page_size: a.page_size },
		}),
		visibleFields,
	),
	members: op(
		'read',
		'List home members and their roles.',
		homeRef,
		z.array(
			z.object({
				uid: id,
				name: z.string().nullish(),
				admin: z.boolean().nullish(),
				owner: z.boolean().nullish(),
			}),
		),
		(a) => ({ path: homePath(a.home_id) + '/members' }),
	),
	create: op(
		'write',
		'Create a home and optional rooms for a linked app user.',
		z.strictObject({
			uid: id,
			home: homeDetails,
			rooms: z.array(name).optional(),
		}),
		numericId,
		(a) => ({ path: '/v1.0/home/create-home', body: a }),
	),
	update: op(
		'write',
		'Update a home name and optionally its location.',
		homeDetails.extend({ home_id: numericId }),
		ok,
		({ home_id, ...body }) => ({
			path: homePath(home_id),
			method: 'PUT',
			body,
		}),
	),
	delete: op(
		'destructive',
		'Delete a home. Confirm the home and the effect on all linked devices and members.',
		homeRef,
		ok,
		(a) => ({ path: homePath(a.home_id), method: 'DELETE' }),
	),
};

export const rooms = {
	list: op(
		'read',
		'List rooms and their IDs in a home.',
		homeRef,
		home.extend({
			// A personal key gets the rooms without their home's name.
			name: z.string().nullish(),
			rooms: z.array(z.object({ room_id: numericId, name: z.string() })),
		}),
		(a) => ({ path: homePath(a.home_id) + '/rooms' }),
		visibleFields,
		{
			request: (a) => ({ path: own + '/homes/' + a.home_id + '/rooms' }),
			unwrap: (result, a) => ({
				home_id: a.home_id,
				...z.looseObject({}).safeParse(result).data,
			}),
		},
	),
	devices: op(
		'read',
		'List devices in one room. A developer project also gets their current status.',
		roomRef,
		z.array(appDevice),
		(a) => ({ path: roomPath(a) + '/devices' }),
		visibleFields,
		{
			request: (a) => ({
				path: own + '/homes/room/' + a.room_id + '/devices',
			}),
			unwrap: appDevices,
		},
	),
	create: op(
		'write',
		'Create a room and return its ID.',
		homeRef.extend({ name }),
		numericId,
		(a) => ({ path: homePath(a.home_id) + '/room', body: { name: a.name } }),
	),
	rename: op('write', 'Rename a room.', roomRef.extend({ name }), ok, (a) => ({
		path: roomPath(a),
		method: 'PUT',
		body: { name: a.name },
	})),
	delete: op('destructive', 'Delete a room from a home.', roomRef, ok, (a) => ({
		path: roomPath(a),
		method: 'DELETE',
	})),
	addDevices: op(
		'write',
		'Assign devices to a room.',
		roomDevices,
		ok,
		(a) => ({
			path: roomPath(a) + '/devices',
			body: { device_ids: a.device_ids },
		}),
	),
	replaceDevices: op(
		'destructive',
		'Replace the device list for a room.',
		roomDevices,
		ok,
		(a) => ({
			path: roomPath(a) + '/devices',
			method: 'PUT',
			body: { device_ids: a.device_ids },
		}),
	),
	removeDevices: op(
		'destructive',
		'Remove devices from a room.',
		roomDevices,
		ok,
		(a) => ({
			path: roomPath(a) + '/devices',
			method: 'DELETE',
			body: { device_ids: a.device_ids },
		}),
	),
};
