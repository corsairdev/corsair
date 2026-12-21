import { z } from 'zod';
import {
	device,
	id,
	name,
	numericId,
	ok,
	operation as op,
	page,
	properties,
	status,
} from './operation';

const base = '/v2.0/cloud/space';
const space = z.strictObject({ space_id: numericId });
// Tuya allows zero for a page cursor and for the parent of a top-level space.
const nonnegativeLong = z.union([
	z.number().int().nonnegative(),
	z.string().regex(/^\d+$/),
]);
const cursor = {
	only_sub: z.boolean().optional(),
	page_size: page.page_size,
	last_row_key: nonnegativeLong.optional(),
};
const spacePage = z.object({
	page_size: z.number(),
	last_row_key: nonnegativeLong.nullish(),
});

export const spaces = {
	list: op(
		'read',
		'List project space IDs. Omit space_id for top-level spaces and use last_row_key for pagination.',
		z.strictObject({ space_id: numericId.optional(), ...cursor }),
		spacePage.extend({ data: z.array(numericId) }),
		(query) => ({ path: base + '/child', query }),
	),
	get: op(
		'read',
		'Read a space, its parent and root.',
		space,
		z.object({
			id: numericId,
			name: z.string(),
			parent_id: nonnegativeLong.nullish(),
			root_id: numericId.nullish(),
			description: z.string().nullish(),
		}),
		(a) => ({ path: base + '/' + a.space_id }),
	),
	resources: op(
		'read',
		'List resource IDs and types in a project space.',
		space.extend(cursor),
		spacePage.extend({
			data: z.array(z.object({ res_id: id, res_type: z.number() })),
		}),
		({ space_id, ...query }) => ({
			path: base + '/' + space_id + '/resource',
			query,
		}),
	),
	isChild: op(
		'read',
		'Check the parent and child relationship between two spaces.',
		z.strictObject({ parent_id: numericId, child_id: numericId }),
		z.boolean(),
		(query) => ({ path: base + '/relation', query }),
	),
	create: op(
		'write',
		'Create a project space or child space.',
		z.strictObject({
			name,
			parent_id: z.number().int().positive().optional(),
			description: name.optional(),
		}),
		numericId,
		(body) => ({ path: base + '/creation', body }),
	),
	update: op(
		'write',
		'Update a project space name or description.',
		space
			.extend({ name: name.optional(), description: name.optional() })
			.refine((a) => !!(a.name || a.description)),
		ok,
		({ space_id, ...body }) => ({
			path: base + '/' + space_id,
			method: 'PUT',
			body,
		}),
	),
	delete: op('destructive', 'Delete a project space.', space, ok, (a) => ({
		path: base + '/' + a.space_id,
		method: 'DELETE',
	})),
};

const groupBase = '/v2.1/cloud/thing/group';
const group = z.strictObject({ group_id: numericId });
const members = z.array(id).min(1).max(20);
const details = z.object({
	group_id: numericId,
	group_name: name,
	space_id: id,
	icon_url: z.string().nullish(),
	create_time: z.number().nullish(),
	update_time: z.number().nullish(),
});
const paging = z.object({
	count: z.number(),
	page_size: z.number(),
	page_no: z.number(),
});
const query = (a: { page_no?: number; page_size?: number }) => ({
	page_no: a.page_no ?? 1,
	page_size: a.page_size ?? 20,
});
const task = z.object({
	task_id: id,
	task_type: z.number(),
	task_expire_second: z.number().nullish(),
});
const membership = details.extend(task.shape);
const progress = z.array(
	z.object({ device_id: id, action: z.number(), operate_status: z.number() }),
);
const changed = z.object({ result: ok });

export const groups = {
	list: op(
		'read',
		'List device groups in a project space.',
		z.strictObject({ space_id: id, ...page }),
		paging.extend({ data_list: z.array(details) }),
		(a) => ({ path: groupBase, query: { ...query(a), space_id: a.space_id } }),
	),
	get: op('read', 'Get a device group by ID.', group, details, (a) => ({
		path: groupBase + '/' + a.group_id,
	})),
	forDevice: op(
		'read',
		'Find all groups containing this device.',
		device,
		z.array(details),
		(a) => ({ path: groupBase + '/device/' + a.device_id }),
	),
	devices: op(
		'read',
		'Page through the devices belonging to a group.',
		group.extend(page),
		paging.extend({
			data_list: z.array(
				z.object({
					device_id: id,
					group_id: numericId,
					create_time: z.number().nullish(),
					update_time: z.number().nullish(),
				}),
			),
		}),
		(a) => ({
			path: groupBase + '/' + a.group_id + '/devices',
			query: query(a),
		}),
	),
	properties: op(
		'read',
		'List property codes and constraints for group control.',
		group,
		z.array(
			z.object({ code: name, type: name, type_desc: z.string().nullish() }),
		),
		(a) => ({ path: groupBase + '/' + a.group_id + '/properties' }),
	),
	status: op(
		'read',
		'Read current property values for a group.',
		group,
		z.array(status.extend({ type: z.string().nullish() })),
		(a) => ({ path: groupBase + '/' + a.group_id + '/status-set' }),
	),
	setProperties: op(
		'destructive',
		'Send property changes to every device in a group. Confirm the members and intended changes first.',
		group.extend({ properties }),
		changed,
		(a) => ({
			path: groupBase + '/' + a.group_id + '/properties',
			body: { properties: JSON.stringify(a.properties) },
		}),
	),
	create: op(
		'write',
		'Create a group of compatible devices and return its membership task.',
		z.strictObject({
			space_id: id,
			group_name: name,
			device_ids: members,
			product_id: id.optional(),
		}),
		membership,
		(body) => ({ path: groupBase, body }),
	),
	update: op(
		'write',
		'Rename a device group or change its product.',
		group
			.extend({ group_name: name.optional(), product_id: id.optional() })
			.refine((a) => !!(a.group_name || a.product_id)),
		changed,
		({ group_id, ...body }) => ({
			path: groupBase + '/' + group_id,
			method: 'PUT',
			body,
		}),
	),
	addDevices: op(
		'destructive',
		'Add devices to a group and include them in future group commands.',
		group.extend({ device_ids: members }),
		membership,
		(a) => ({
			path: groupBase + '/' + a.group_id + '/devices',
			method: 'PUT',
			body: { device_ids: a.device_ids },
		}),
	),
	removeDevices: op(
		'destructive',
		'Remove selected devices from a group.',
		group.extend({ device_ids: members }),
		membership,
		(a) => ({
			path: groupBase + '/' + a.group_id + '/devices',
			method: 'DELETE',
			body: { device_ids: a.device_ids },
		}),
	),
	delete: op(
		'destructive',
		'Delete a group and return its removal task.',
		group,
		task,
		(a) => ({ path: groupBase + '/' + a.group_id, method: 'DELETE' }),
	),
	task: op(
		'read',
		'Check which devices succeeded or failed in a group membership task.',
		group.extend({ task_id: id }),
		z.object({
			group_id: numericId,
			task_id: id,
			task_type: z.number(),
			success_devices: progress,
			failed_devices: progress,
			operating_devices: progress,
		}),
		(a) => ({ path: groupBase + '/task/' + a.group_id + '/' + a.task_id }),
	),
};
