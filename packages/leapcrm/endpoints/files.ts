import type { CorsairEndpoint } from 'corsair/core';
import { FileInputSchema, resolveFileInput } from 'corsair/http';
import { z } from 'zod';
import { send } from '../client';
import type { LeapcrmContext } from '../index';
import type { Route } from './routes';
import { identifier, reference, segment } from './types';

const base = { file: FileInputSchema, job_id: segment };
const fileName = (max: number) =>
	z
		.string()
		.min(1)
		.max(max)
		.optional()
		.describe('Name in Leap. Without it the file keeps its own.');
const named = z.strictObject({ ...base, file_name: fileName(30) });
const folder = named.extend({
	folder_id: identifier
		.optional()
		.describe(
			'Folder of this job, from jobFiles.list. Without it the file goes to the photos.',
		),
});
const photo = z.strictObject({
	...base,
	file_name: fileName(50),
	file_note: z.string().min(1).max(255).optional(),
	directory: z
		.string()
		.regex(/^[A-Za-z0-9_ ]+(\/[A-Za-z0-9_ ]+)*$/)
		.optional()
		.describe(
			'Folder name or path, such as Job_costs/Invoices. Leap creates what is missing.',
		),
});
const stored = z.looseObject({
	id: reference,
	url: z.string().nullish(),
	name: z.string().nullish(),
	file_name: z.string().nullish(),
});
const reply = z.looseObject({ message: z.string().nullish() });
const inFile = reply.extend({ file: stored });
const inData = reply.extend({ data: stored });

function uploader<
	I extends typeof named | typeof folder | typeof photo,
	O extends typeof inFile | typeof inData,
>(id: string, path: string, description: string, input: I, output: O) {
	const route: Route = {
		method: 'POST',
		path,
		query: [],
		riskLevel: 'write',
		description: description + ' It can have up to 25 MB.',
		tells: ['file.id', 'data.id'],
	};
	const run: CorsairEndpoint<LeapcrmContext, z.input<I>, z.output<O>> = async (
		ctx,
		args,
	) => {
		const parsed = input.safeParse(args);
		if (!parsed.success)
			throw new Error(
				'Invalid Leap CRM ' +
					id +
					' input at ' +
					(parsed.error.issues[0]?.path.map(String).join('.') || 'request') +
					'.',
			);
		const { file: source, job_id, ...fields } = parsed.data;
		const { file, filename } = await resolveFileInput(source, {
			maxBytes: 25 * 1024 * 1024,
			httpsOnly: true,
		});
		const body = new FormData();
		body.append('file', file, filename);
		if (!path.includes('{job_id}')) body.append('job_id', String(job_id));
		for (const [name, value] of Object.entries(fields))
			if (value !== undefined) body.append(name, String(value));
		const checked = output.safeParse(
			await send(ctx.key, id, { job_id, body }, route),
		);
		if (!checked.success)
			throw new Error(
				'Leap CRM accepted ' +
					id +
					', but its reply was unexpected. Check the outcome before retrying.',
			);
		// Checked by the schema of this operation just above.
		return checked.data as z.output<O>;
	};
	return {
		run,
		meta: { description: route.description, riskLevel: 'write' as const },
		schema: { input, output },
	};
}
const upload = uploader(
	'jobFiles.upload',
	'/resources/upload',
	'Add a file to a job, in the folder of your choice.',
	folder,
	inFile,
);
const uploadPhoto = uploader(
	'jobFiles.uploadPhoto',
	'/jobs/{job_id}/photos/upload',
	'Add a photo to a job, in a folder given by its name.',
	photo,
	inFile,
);
const uploadMeasurement = uploader(
	'jobFiles.uploadMeasurement',
	'/jobs/{job_id}/measurements/upload',
	'Add a file to the measurements of a job.',
	named,
	inData,
);
const uploadEstimate = uploader(
	'jobFiles.uploadEstimate',
	'/jobs/{job_id}/estimates/upload',
	'Add a file to the estimates of a job. Accounts can be set to move the job to a later stage when this happens.',
	named,
	inData,
);
const uploadContract = uploader(
	'jobFiles.uploadContract',
	'/jobs/{job_id}/contracts/upload',
	'Add a file to the contracts of a job. Accounts can be set to move the job to a later stage when this happens.',
	named,
	inData,
);
const uploadProposal = uploader(
	'jobFiles.uploadProposal',
	'/jobs/{job_id}/proposals/upload',
	'Add a file to the proposals of a job. Accounts can be set to move the job to a later stage when this happens.',
	named,
	inData,
);
const uploadMaterialList = uploader(
	'jobFiles.uploadMaterialList',
	'/jobs/{job_id}/materials/upload',
	'Add a file to the material lists of a job.',
	named,
	inData,
);
const uploadWorkOrder = uploader(
	'jobFiles.uploadWorkOrder',
	'/jobs/{job_id}/work_orders/upload',
	'Add a file to the work orders of a job.',
	named,
	inData,
);

export const files = {
	upload,
	uploadPhoto,
	uploadMeasurement,
	uploadEstimate,
	uploadContract,
	uploadProposal,
	uploadMaterialList,
	uploadWorkOrder,
};
export const fileMeta = {
	'jobFiles.upload': upload.meta,
	'jobFiles.uploadPhoto': uploadPhoto.meta,
	'jobFiles.uploadMeasurement': uploadMeasurement.meta,
	'jobFiles.uploadEstimate': uploadEstimate.meta,
	'jobFiles.uploadContract': uploadContract.meta,
	'jobFiles.uploadProposal': uploadProposal.meta,
	'jobFiles.uploadMaterialList': uploadMaterialList.meta,
	'jobFiles.uploadWorkOrder': uploadWorkOrder.meta,
};
export const fileSchemas = {
	'jobFiles.upload': upload.schema,
	'jobFiles.uploadPhoto': uploadPhoto.schema,
	'jobFiles.uploadMeasurement': uploadMeasurement.schema,
	'jobFiles.uploadEstimate': uploadEstimate.schema,
	'jobFiles.uploadContract': uploadContract.schema,
	'jobFiles.uploadProposal': uploadProposal.schema,
	'jobFiles.uploadMaterialList': uploadMaterialList.schema,
	'jobFiles.uploadWorkOrder': uploadWorkOrder.schema,
};
