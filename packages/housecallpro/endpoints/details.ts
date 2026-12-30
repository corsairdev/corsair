import type { FileInput } from 'corsair/http';
import {
	FileInputSchema,
	FileOutputSchema,
	resolveFileInput,
	toFileOutput,
} from 'corsair/http';
import { z } from 'zod';
import type { RequestAuth } from '../client';
import { call, download } from '../client';
import {
	id,
	job,
	line,
	lineInput,
	lineKind,
	named,
	number,
	operation,
	text,
} from './shared';

const link = z.strictObject({ title: text, url: z.url() });
const savedLink = z.looseObject({
	id: text,
	title: z.string().nullish(),
	url: z.string().nullish(),
});
const material = z.looseObject({
	uuid: text,
	name: z.string().nullish(),
	quantity: number.nullish(),
	unit_cost: number.nullish(),
});

const MAX_FILE_BYTES = 25 * 1024 * 1024;
async function attach(auth: RequestAuth, path: string, file: FileInput) {
	const resolved = await resolveFileInput(file, { maxBytes: MAX_FILE_BYTES });
	const form = new FormData();
	form.append('file', resolved.file, resolved.filename);
	return call(auth, path, { method: 'POST', form });
}

/** The parts of jobs, estimates, leads and the company beyond the records themselves. */
export const details = {
	'jobItems.bulkUpdate': operation(
		z.strictObject({
			job_id: id,
			body: z.strictObject({
				line_items: z
					.array(lineInput.extend({ id: id.optional(), ...lineKind }))
					.min(1),
				append_line_items: z
					.boolean()
					.describe('false deletes the line items that are not in this call.'),
			}),
		}),
		z.looseObject({ data: z.array(line) }),
		'Change the line items of a job. A line item without an ID is added as new. With append_line_items false, the ones left out are deleted.',
		(key, { job_id, body }) =>
			call(key, `/jobs/${job_id}/line_items/bulk_update`, {
				method: 'PUT',
				body,
			}),
		'destructive',
	),
	'jobItems.update': operation(
		z.strictObject({ job_id: id, id, body: lineInput.extend(lineKind) }),
		line,
		'Change one line item of a job. Prices are in cents.',
		(key, { job_id, id: item, body }) =>
			call(key, `/jobs/${job_id}/line_items/${item}`, { method: 'PUT', body }),
		'write',
	),
	'jobItems.delete': operation(
		z.strictObject({ job_id: id, id }),
		z.looseObject({ id: text, deleted: z.boolean() }),
		'Delete one line item of a job.',
		(key, { job_id, id: item }) =>
			call(key, `/jobs/${job_id}/line_items/${item}`, { method: 'DELETE' }),
		'destructive',
	),
	'jobMaterials.list': operation(
		z.strictObject({ job_id: id }),
		z.looseObject({ job_input_materials: z.array(material) }),
		'List the materials a job uses up.',
		(key, { job_id }) => call(key, `/jobs/${job_id}/job_input_materials`),
		'read',
	),
	'jobMaterials.bulkUpdate': operation(
		z.strictObject({
			job_id: id,
			body: z.strictObject({
				job_input_materials: z
					.array(
						z.strictObject({
							uuid: id.optional(),
							name: text,
							description: text.optional(),
							part_number: text.optional(),
							unit_cost: z.int().nonnegative().optional(),
							quantity: z.number().positive().optional(),
						}),
					)
					.min(1),
			}),
		}),
		z.looseObject({ job_input_materials: z.array(material) }),
		'Change the materials a job uses up. One without a uuid is added as new. Send every material to keep: the docs do not say what happens to the ones left out.',
		(key, { job_id, body }) =>
			call(key, `/jobs/${job_id}/job_input_materials/bulk_update`, {
				method: 'PUT',
				body,
			}),
		'destructive',
	),
	'jobLinks.create': operation(
		z.strictObject({ job_id: id, body: link }),
		savedLink,
		'Add a link to a job.',
		(key, { job_id, body }) =>
			call(key, `/jobs/${job_id}/links`, { method: 'POST', body }),
		'write',
	),
	'jobAttachments.create': operation(
		z.strictObject({ job_id: id, file: FileInputSchema }),
		z.looseObject({ job_url: text }),
		'Attach a file, such as a photo or a PDF, to a job. It shows up on the job shortly after.',
		(key, { job_id, file }) => attach(key, `/jobs/${job_id}/attachments`, file),
		'write',
	),
	'jobs.lock': operation(
		z.strictObject({ job_id: id }),
		job,
		'Lock a job against changes. The API has no action to unlock it.',
		(key, { job_id }) => call(key, `/jobs/${job_id}/lock`, { method: 'POST' }),
		'destructive',
	),
	'jobs.lockRange': operation(
		z.strictObject({
			body: z
				.strictObject({
					starting_at: z.iso.datetime({ offset: true }),
					ending_at: z.iso.datetime({ offset: true }),
					statuses: z
						.array(z.enum(['scheduled', 'in_progress', 'completed']))
						.min(1),
				})
				.refine((v) => Date.parse(v.starting_at) <= Date.parse(v.ending_at)),
		}),
		z.looseObject({ jobs: z.array(z.looseObject({ id: text })) }),
		'Lock every job that starts or was completed in a time range. The API has no action to unlock them.',
		(key, { body }) => call(key, `/jobs/lock`, { method: 'POST', body }),
		'destructive',
	),
	'estimateLinks.create': operation(
		z.strictObject({ estimate_id: id, option_id: id, body: link }),
		savedLink,
		'Add a link to an estimate option.',
		(key, { estimate_id, option_id, body }) =>
			call(key, `/estimates/${estimate_id}/options/${option_id}/links`, {
				method: 'POST',
				body,
			}),
		'write',
	),
	'estimateAttachments.create': operation(
		z.strictObject({ estimate_id: id, option_id: id, file: FileInputSchema }),
		z.looseObject({ estimate_url: text }),
		'Attach a file, such as a photo or a PDF, to an estimate option. It shows up on the estimate shortly after.',
		(key, { estimate_id, option_id, file }) =>
			attach(
				key,
				`/estimates/${estimate_id}/options/${option_id}/attachments`,
				file,
			),
		'write',
	),
	'leads.convert': operation(
		z.strictObject({
			id,
			body: z.strictObject({ type: z.enum(['estimate', 'job']) }),
		}),
		z
			.looseObject({
				job_id: z.string().nullish(),
				estimate_id: z.string().nullish(),
			})
			.refine((v) => v.job_id || v.estimate_id),
		'Turn a lead into an estimate or a job.',
		(key, { id: lead, body }) =>
			call(key, `/leads/${lead}/convert`, { method: 'POST', body }),
		'destructive',
	),
	'checklists.list': operation(
		z
			.strictObject({
				job_uuids: z.array(id).min(1).optional(),
				estimate_uuids: z.array(id).min(1).optional(),
				page: z.int().positive().optional(),
				per_page: z.int().positive().optional(),
			})
			.refine((v) => v.job_uuids || v.estimate_uuids, {
				message: 'Give job_uuids, estimate_uuids or both',
			}),
		z.looseObject({
			checklists: z.array(
				z.looseObject({ id: text, title: z.string().nullish() }),
			),
		}),
		'List the checklists of jobs and estimates, with their answers.',
		(key, query) => call(key, `/checklists`, { query }),
		'read',
	),
	'invoices.preview': operation(
		z.strictObject({ uuid: id }),
		FileOutputSchema,
		'Get an invoice as the web page a customer sees.',
		async (key, { uuid }) =>
			toFileOutput(
				await download(key, `/api/invoices/${uuid}/preview`, 'text/html'),
				'text/html',
				{ filename: `invoice-${uuid}.html` },
			),
		'read',
	),
	'pipeline.update': operation(
		z.strictObject({
			body: z.strictObject({
				resource_type: z.enum(['lead', 'job', 'estimate']),
				resource_id: id,
				status_id: id,
			}),
		}),
		z.looseObject({ status_id: text, resource_id: text }),
		'Move a lead, job or estimate to another pipeline status. Housecall Pro only moves it forward, never back.',
		(key, { body }) => call(key, `/pipeline/statuses`, { method: 'PUT', body }),
		'destructive',
	),
	'company.updateAvailability': operation(
		z.strictObject({
			body: z.strictObject({
				availability_buffer_in_days: z.number().nonnegative(),
				daily_schedule_windows: z
					.array(
						z.strictObject({
							day_name: text,
							schedule_windows: z.array(
								z.strictObject({ start_time: text, end_time: text }),
							),
						}),
					)
					.min(1),
			}),
		}),
		z.looseObject({
			daily_availabilities: z.looseObject({ data: z.array(z.looseObject({})) }),
		}),
		'Set the business hours and the windows customers can book. Read company.availability first and send every day.',
		(key, { body }) =>
			call(key, `/company/schedule_availability`, { method: 'PUT', body }),
		'destructive',
	),
	'company.updateFranchise': operation(
		z.strictObject({
			body: z.strictObject({
				metadata: z.strictObject({
					territory_management: z
						.strictObject({ franchise_id: z.string().nullable() })
						.optional(),
					franchisee_identifier: z.string().nullable().optional(),
					external: z
						.record(
							z.string(),
							z.union([z.string(), z.number(), z.boolean(), z.null()]),
						)
						.optional(),
				}),
			}),
		}),
		named,
		'Change the franchise identifiers of a company that belongs to a franchise. null clears one.',
		(key, { body }) =>
			call(key, `/company/franchise_info`, { method: 'PATCH', body }),
		'destructive',
	),
	'application.get': operation(
		z.strictObject({}),
		z.looseObject({ name: text, state: text }),
		'See whether the connected application is enabled for the company.',
		(key, _args) => call(key, `/application`),
		'read',
	),
};
