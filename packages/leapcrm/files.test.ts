import { ApiError } from 'corsair/http';
import { endpoints } from './endpoints';
import { files } from './endpoints/files';

type Name = keyof typeof files;
type Reply = Awaited<ReturnType<(typeof files)[Name]['run']>>;
// The handler reads only the key from the bound context.
const ctx = { key: 'mock-access' } as never;
const file = {
	base64: Buffer.from('photo').toString('base64'),
	filename: 'photo.jpg',
	contentType: 'image/jpeg',
};
const mock = () => jest.spyOn(globalThis, 'fetch');
// Name, address, input, the other fields of the form, and the reply in the reference.
const cases: [
	Name,
	string,
	Record<string, string | number>,
	string[][],
	Reply,
][] = [
	[
		'upload',
		'https://api.jobprogress.com/api/v3/resources/upload',
		{ job_id: 5451833, file_name: 'Roof', folder_id: 1500 },
		[
			['job_id', '5451833'],
			['file_name', 'Roof'],
			['folder_id', '1500'],
		],
		{
			message: 'File uploaded successfully.',
			file: {
				id: 906,
				name: 'Report.txt',
				url: 'File URL',
				size: 19286,
				mime_type: 'text/plain',
				thumb_exists: false,
				thumb_url: null,
				is_expired: 0,
				parent_id: 891,
			},
			status: 200,
		},
	],
	[
		'uploadPhoto',
		'https://api.jobprogress.com/api/v3/jobs/5451833/photos/upload',
		{
			job_id: 5451833,
			file_name: 'Roof',
			file_note: 'North side',
			directory: 'Job_costs',
		},
		[
			['file_name', 'Roof'],
			['file_note', 'North side'],
			['directory', 'Job_costs'],
		],
		{
			message: 'File uploaded successfully.',
			file: {
				id: 66414,
				name: 'File Name.jpeg',
				url: 'https://qa-dev-commpany-resources.s3.ap-south-1.amazonaws.com/resources/leonard_and_neal_trading_1681731948/jobs/2407-26058-01/photos/1725604918_1201179784_pexels-photo-1766838.jpeg%3Fauto%3Dcompress%26cs%3Dtinysrgb%26w%3D1260%26h%3D750%26dpr%3D1',
				size: 229784,
				mime_type: 'image/jpeg',
				thumb_exists: true,
				thumb_url:
					'https://qa-dev-commpany-resources.s3.ap-south-1.amazonaws.com/resources/leonard_and_neal_trading_1681731948/jobs/2407-26058-01/photos/1725604918_1201179784_pexels-photo-1766838_thumb.jpeg%3Fauto%3Dcompress%26cs%3Dtinysrgb%26w%3D1260%26h%3D750%26dpr%3D1',
				is_expired: 0,
				folder_id: 65593,
				file_note: 'File Note',
			},
			status: 200,
		},
	],
	[
		'uploadMeasurement',
		'https://api.jobprogress.com/api/v3/jobs/5451833/measurements/upload',
		{ job_id: 5451833, file_name: 'Roof' },
		[['file_name', 'Roof']],
		{
			message: 'File uploaded successfully.',
			data: {
				id: 54714,
				job_id: '866620',
				file_name: '206.jpg',
				url: 'https://s3.us-west-2.amazonaws.com/jp.company.resources/public/uploads/measurements/15905724745ece35baee0e8_206.jpg',
				file_mime_type: 'image/jpeg',
				file_size: 3504,
				created_at: '2020-05-27 09:41:15',
				updated_at: '2020-05-27 09:41:15',
			},
			status: 200,
		},
	],
	[
		'uploadEstimate',
		'https://api.jobprogress.com/api/v3/jobs/5451833/estimates/upload',
		{ job_id: 5451833, file_name: 'Roof' },
		[['file_name', 'Roof']],
		{
			message: 'File uploaded successfully.',
			data: {
				id: 260422,
				job_id: '866620',
				file_name: '206.jpg',
				url: 'https://s3.us-west-2.amazonaws.com/jp.company.resources/public/uploads/estimations/15905733935ece3951afc19_206.jpg',
				file_mime_type: 'image/jpeg',
				file_size: 3504,
				created_at: '2020-05-27 09:56:34',
				updated_at: '2020-05-27 09:56:34',
				serial_number: '3249',
			},
			status: 200,
		},
	],
	[
		'uploadContract',
		'https://api.jobprogress.com/api/v3/jobs/5451833/contracts/upload',
		{ job_id: 5451833, file_name: 'Roof' },
		[['file_name', 'Roof']],
		{
			message: 'File uploaded successfully.',
			data: {
				id: 3,
				job_id: '5140798',
				file_name: 'istockphoto-1480076167-1024x1024.jpg',
				url: 'https://s3.us-west-2.amazonaws.com/jp.company.resources/resources/logiciel_solutions_-_test_1440047554/contracts/172197668666a3476e444b7_istockphoto-1480076167-1024x1024.jpg',
				file_mime_type: 'image/jpeg',
				file_size: 65743,
				created_at: '2024-07-26 06:51:26',
				updated_at: '2024-07-26 06:51:26',
				serial_number: 3,
			},
			status: 200,
		},
	],
	[
		'uploadProposal',
		'https://api.jobprogress.com/api/v3/jobs/5451833/proposals/upload',
		{ job_id: 5451833, file_name: 'Roof' },
		[['file_name', 'Roof']],
		{
			message: 'File uploaded successfully.',
			data: {
				id: 590877,
				job_id: '866620',
				file_name: '206.jpg',
				url: 'https://s3.us-west-2.amazonaws.com/jp.company.resources/public/uploads/proposals/15905734645ece39980d3fa_206.jpg',
				file_mime_type: 'image/jpeg',
				file_size: 3504,
				created_at: '2020-05-27 09:57:44',
				updated_at: '2020-05-27 09:57:44',
				serial_number: '2020-0312',
			},
			status: 200,
		},
	],
	[
		'uploadMaterialList',
		'https://api.jobprogress.com/api/v3/jobs/5451833/materials/upload',
		{ job_id: 5451833, file_name: 'Roof' },
		[['file_name', 'Roof']],
		{
			message: 'File uploaded successfully.',
			data: {
				id: 141206,
				job_id: '866620',
				file_name: '206.jpg',
				url: 'https://s3.us-west-2.amazonaws.com/jp.company.resources/public/uploads/material_lists/1590572281_771823588_206.jpg',
				file_mime_type: 'image/jpeg',
				file_size: 3504,
				created_at: '2020-05-27 09:38:01',
				updated_at: '2020-05-27 09:38:01',
				serial_number: '1221',
			},
			status: 200,
		},
	],
	[
		'uploadWorkOrder',
		'https://api.jobprogress.com/api/v3/jobs/5451833/work_orders/upload',
		{ job_id: 5451833, file_name: 'Roof' },
		[['file_name', 'Roof']],
		{
			message: 'File uploaded successfully.',
			data: {
				id: 141207,
				job_id: '866620',
				file_name: '206.jpg',
				url: 'https://s3.us-west-2.amazonaws.com/jp.company.resources/public/uploads/material_lists/1590572306_955363730_206.jpg',
				file_mime_type: 'image/jpeg',
				file_size: 3504,
				created_at: '2020-05-27 09:38:26',
				updated_at: '2020-05-27 09:38:26',
				serial_number: '0879',
			},
			status: 200,
		},
	],
];
// The inputs differ by operation, and each one is checked by its own schema.
const call = (name: Name, args: object) =>
	endpoints.jobFiles[name](ctx, args as never);

it('has a case for every upload', () => {
	expect(cases.map(([name]) => name)).toEqual(Object.keys(files));
});
it.each(cases)(
	'%s sends the file as a form',
	async (name, url, args, fields, reply) => {
		const spy = mock().mockResolvedValueOnce(Response.json(reply));
		expect(await call(name, { ...args, file })).toEqual(reply);
		const [sent, init] = spy.mock.calls[0]!;
		expect([String(sent), init?.method]).toEqual([url, 'POST']);
		const headers = new Headers(init?.headers);
		// fetch sets the type, with the boundary of the form.
		expect([headers.get('Authorization'), headers.get('Content-Type')]).toEqual(
			['Bearer mock-access', null],
		);
		const [[first, photo], ...rest] = [...(init?.body as FormData)] as [
			[string, File],
			...string[][],
		];
		expect([first, photo.name, photo.type, await photo.text()]).toEqual([
			'file',
			'photo.jpg',
			'image/jpeg',
			'photo',
		]);
		expect(rest).toEqual(fields);
	},
);
it('refuses an http link, a long name and an unknown field before any request', async () => {
	const spy = mock();
	const args = { job_id: 1, file };
	await expect(
		call('uploadPhoto', { ...args, file: 'http://example.org/a.jpg' }),
	).rejects.toThrow();
	for (const [extra, at] of [
		[{ file_name: 'x'.repeat(31) }, 'file_name'],
		[{ directory: 'a' }, 'request'],
		[{ job_id: '1/../2' }, 'job_id'],
	] as const)
		await expect(call('uploadEstimate', { ...args, ...extra })).rejects.toThrow(
			'input at ' + at + '.',
		);
	await expect(
		call('uploadPhoto', { ...args, directory: '../a' }),
	).rejects.toThrow('input at directory.');
	expect(spy).not.toHaveBeenCalled();
});
it('says to check when the upload may have worked', async () => {
	const args = { job_id: 1, file };
	mock()
		.mockResolvedValueOnce(
			Response.json({ message: 'File uploaded successfully.', data: {} }),
		)
		.mockResolvedValueOnce(Response.json('text'))
		.mockRejectedValueOnce(new Error('private'));
	for (let i = 0; i < 3; i++)
		await expect(call('uploadContract', args)).rejects.toThrow(
			'Check the outcome before retrying',
		);
	mock().mockResolvedValueOnce(
		Response.json(
			{ error: { status_code: 412, validation: { file: ['private'] } } },
			{ status: 412 },
		),
	);
	const error = await call('uploadContract', args).then(
		() => new Error('not refused'),
		(e: Error) => e,
	);
	expect(error).toBeInstanceOf(ApiError);
	expect(error.message).toContain('Fields: file.');
	expect(error.message).not.toContain('private');
});
