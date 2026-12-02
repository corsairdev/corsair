import { ApiError, request } from 'corsair/http';
import type { PassslotContext } from './context';
import {
	passslotEndpointsNested as endpoints,
	passslotEndpointMeta,
	passslotEndpointSchemas,
} from './endpoints';

jest.mock('corsair/core', () => ({
	...jest.requireActual('corsair/core'),
	logEventFromContext: jest.fn().mockResolvedValue(undefined),
}));

jest.mock('corsair/http', () => ({
	...jest.requireActual('corsair/http'),
	request: jest.fn(),
}));

function context(): PassslotContext {
	return {
		key: 'test-key',
		database: {},
		db: {
			records: { upsertByEntityId: jest.fn(), deleteByEntityId: jest.fn() },
		},
	} as unknown as PassslotContext;
}

const mockRequest = jest.mocked(request);
const passPath = '/v1/passes/{passTypeIdentifier}/{serialNumber}';
const templatePath = '/v1/templates/{id}';
const sample = {
	passList: [{ serialNumber: 'pass1', passType: 'pass.test' }],
	pass: { serialNumber: 'pass1', passTypeIdentifier: 'pass.test' },
	template: { id: 1, name: 'Test template' },
	templateList: [{ id: 1, name: 'Test template' }],
	scanner: { id: 1, name: 'Test scanner' },
	scannerList: [{ id: 1, name: 'Test scanner' }],
	passType: { id: 'pass.test', organizationName: 'Test' },
	passTypeList: [{ id: 'pass.test', organizationName: 'Test' }],
	object: { logoText: 'Test' },
	passJson: { logoText: 'Test', generic: {} },
	empty: { bytes: new Uint8Array(), contentType: null },
	binary: { bytes: Uint8Array.from([1, 2, 3]), contentType: 'image/png' },
	image: { type: 'icon', urls: { normal: 'https://example.com/test.png' } },
	imageList: [
		{ type: 'icon', urls: { normal: 'https://example.com/test.png' } },
	],
	url: { url: 'https://example.com/test' },
	status: { status: 'redeemed' },
	price: { price: null },
	actions: { redeem: true, updateFields: [{ name: 'holder' }] },
	branding: { titleText: 'Test' },
	payment: { currency: 'USD' },
	restrictions: { quantityRestriction: 10 },
} as const;

const requestBody = {
	email: { body: { email: 'test@example.com' } },
	values: { body: { name: 'Test' } },
	value: { body: { value: 'Test' } },
	templateBody: {
		body: {
			name: 'Test',
			passType: 'pass.test',
			description: { logoText: 'Test' },
		},
	},
	templateUpdate: {
		body: {
			id: 1,
			name: 'Test',
			passType: 'pass.test',
			description: { logoText: 'Test' },
		},
	},
	scannerBody: { name: 'Test scan', type: 'Browser', fullAccess: true },
	scannerUpdate: {
		name: 'Test scan',
		fullAccess: false,
		allowedTemplates: [1],
	},
	imageUpload: { body: { image: 'AQID' } },
	passMultipart: {
		body: { values: { name: 'Test' }, images: { icon: 'AQID' } },
	},
	statusBody: { body: { status: 'redeemed' } },
	priceBody: { body: { price: 10 } },
	actionsBody: { body: { reactivate: true } },
	brandingBody: { body: { titleText: 'Test' } },
	restrictionsBody: { body: { sharingRestriction: false } },
	paymentBody: { body: { enabled: true, currency: 'USD', price: 10 } },
} as const;

const cases: ReadonlyArray<
	readonly [
		keyof typeof passslotEndpointSchemas,
		string,
		string,
		keyof typeof sample,
		(keyof typeof requestBody)?,
	]
> = [
	['passes.list', 'GET', '/v1/passes', 'passList'],
	['passes.byPassType', 'GET', '/v1/passes/{passTypeIdentifier}', 'passList'],
	['passes.download', 'GET', `${passPath}`, 'binary'],
	['passes.getUrl', 'GET', `${passPath}/url`, 'url'],
	['passes.getJson', 'GET', `${passPath}/passjson`, 'passJson'],
	['passes.email', 'POST', `${passPath}/email`, 'empty', 'email'],
	['passes.push', 'POST', `${passPath}/push`, 'empty'],
	['passes.delete', 'DELETE', `${passPath}`, 'empty'],
	['passes.getValues', 'GET', `${passPath}/values`, 'object'],
	['passes.updateValues', 'PUT', `${passPath}/values`, 'object', 'values'],
	[
		'passes.updateValue',
		'PUT',
		`${passPath}/values/{placeholderName}`,
		'object',
		'value',
	],
	['passImages.list', 'GET', `${passPath}/images`, 'imageList'],
	['passImages.deleteAll', 'DELETE', `${passPath}/images`, 'empty'],
	['passImages.listByType', 'GET', `${passPath}/images/{type}`, 'imageList'],
	['passImages.deleteByType', 'DELETE', `${passPath}/images/{type}`, 'empty'],
	[
		'passImages.download',
		'GET',
		`${passPath}/images/{type}/{resolution}`,
		'binary',
	],
	[
		'passImages.set',
		'POST',
		`${passPath}/images/{type}/{resolution}`,
		'image',
		'imageUpload',
	],
	[
		'passImages.delete',
		'DELETE',
		`${passPath}/images/{type}/{resolution}`,
		'empty',
	],
	['passes.getStatus', 'GET', `${passPath}/status`, 'status'],
	['passes.updateStatus', 'PUT', `${passPath}/status`, 'status', 'statusBody'],
	['passes.getPrice', 'GET', `${passPath}/price`, 'price'],
	['passes.updatePrice', 'PUT', `${passPath}/price`, 'price', 'priceBody'],
	['passes.deletePrice', 'DELETE', `${passPath}/price`, 'empty'],
	['templates.list', 'GET', '/v1/templates', 'templateList'],
	['templates.create', 'POST', '/v1/templates', 'template', 'templateBody'],
	['templates.get', 'GET', `${templatePath}`, 'template'],
	['templates.update', 'PUT', `${templatePath}`, 'template', 'templateUpdate'],
	['templates.delete', 'DELETE', `${templatePath}`, 'empty'],
	['templates.getUrl', 'GET', `${templatePath}/url`, 'url'],
	[
		'passes.createFromTemplate',
		'POST',
		`${templatePath}/pass`,
		'pass',
		'values',
	],
	[
		'passes.createFromTemplateWithImages',
		'POST',
		`${templatePath}/pass`,
		'pass',
		'passMultipart',
	],
	[
		'passes.createFromTemplateName',
		'POST',
		'/v1/templates/names/{name}/pass',
		'pass',
		'values',
	],
	[
		'passes.createFromTemplateNameWithImages',
		'POST',
		'/v1/templates/names/{name}/pass',
		'pass',
		'passMultipart',
	],
	['templateImages.list', 'GET', `${templatePath}/images`, 'imageList'],
	['templateImages.deleteAll', 'DELETE', `${templatePath}/images`, 'empty'],
	[
		'templateImages.listByType',
		'GET',
		`${templatePath}/images/{type}`,
		'imageList',
	],
	[
		'templateImages.deleteByType',
		'DELETE',
		`${templatePath}/images/{type}`,
		'empty',
	],
	[
		'templateImages.download',
		'GET',
		`${templatePath}/images/{type}/{resolution}`,
		'binary',
	],
	[
		'templateImages.set',
		'POST',
		`${templatePath}/images/{type}/{resolution}`,
		'image',
		'imageUpload',
	],
	[
		'templateImages.delete',
		'DELETE',
		`${templatePath}/images/{type}/{resolution}`,
		'empty',
	],
	['templates.getActions', 'GET', `${templatePath}/actions`, 'actions'],
	[
		'templates.updateActions',
		'PUT',
		`${templatePath}/actions`,
		'actions',
		'actionsBody',
	],
	['templates.getBranding', 'GET', `${templatePath}/branding`, 'branding'],
	[
		'templates.updateBranding',
		'PUT',
		`${templatePath}/branding`,
		'branding',
		'brandingBody',
	],
	[
		'templates.setBrandingFooter',
		'PUT',
		`${templatePath}/branding/footer/image`,
		'branding',
		'imageUpload',
	],
	[
		'templates.deleteBrandingFooter',
		'DELETE',
		`${templatePath}/branding/footer/image`,
		'branding',
	],
	[
		'templates.getRestrictions',
		'GET',
		`${templatePath}/restrictions`,
		'restrictions',
	],
	[
		'templates.updateRestrictions',
		'PUT',
		`${templatePath}/restrictions`,
		'restrictions',
		'restrictionsBody',
	],
	['templates.getPayment', 'GET', `${templatePath}/payment`, 'payment'],
	[
		'templates.updatePayment',
		'PUT',
		`${templatePath}/payment`,
		'payment',
		'paymentBody',
	],
	['passTypes.list', 'GET', '/v1/passtypes', 'passTypeList'],
	['passTypes.get', 'GET', '/v1/passtypes/{id}', 'passType'],
	['scanners.list', 'GET', '/v1/scanners', 'scannerList'],
	['scanners.create', 'POST', '/v1/scanners', 'scanner', 'scannerBody'],
	['scanners.get', 'GET', '/v1/scanners/{id}', 'scanner'],
	['scanners.update', 'PUT', '/v1/scanners/{id}', 'scanner', 'scannerUpdate'],
	['scanners.delete', 'DELETE', '/v1/scanners/{id}', 'empty'],
];

beforeEach(() => jest.resetAllMocks());

it('covers the complete REST catalog', () => {
	expect(cases.map(([name]) => name).sort()).toEqual(
		Object.keys(passslotEndpointSchemas).sort(),
	);
});

it.each(
	cases.map(([name, method, url, result, bodyType]) => ({
		name,
		method,
		url,
		result,
		bodyType,
	})),
)(
	'$name calls the documented route with Basic authentication',
	async ({ name, method, url, result, bodyType }) => {
		mockRequest.mockResolvedValue(sample[result]);
		const [group, action] = name.split('.') as [keyof typeof endpoints, string];
		const groupEndpoints = endpoints[group] as unknown as Record<
			string,
			(ctx: PassslotContext, input: unknown) => Promise<unknown>
		>;
		const endpoint = groupEndpoints[action];
		if (!endpoint) throw new Error(`Missing endpoint ${name}`);
		const pathValues = {
			id: url.startsWith('/v1/passtypes') ? 'pass.test' : 1,
			passTypeIdentifier: 'pass.test',
			serialNumber: 'pass1',
			type: 'icon',
			resolution: 'normal',
			placeholderName: 'name',
			name: 'Test template',
		};
		const path = Object.fromEntries(
			Object.entries(pathValues).filter(([key]) => url.includes(`{${key}}`)),
		);
		const body = bodyType ? requestBody[bodyType] : {};
		const input = { ...path, ...body };

		const expected =
			result === 'binary'
				? { base64: 'AQID', contentType: 'image/png' }
				: result === 'empty'
					? { acknowledged: true }
					: sample[result];
		await expect(endpoint(context(), input)).resolves.toEqual(expected);
		const [config, opts] = mockRequest.mock.calls[0] ?? [];
		expect(config?.BASE).toBe('https://api.passslot.com');
		expect(config?.HEADERS).toHaveProperty(
			'Authorization',
			`Basic ${Buffer.from('test-key:').toString('base64')}`,
		);
		expect(opts).toMatchObject({ method, url, path });
		if (bodyType === 'imageUpload') {
			expect(opts?.formData).toMatchObject({ image: expect.any(File) });
		} else if (bodyType === 'passMultipart') {
			expect(opts?.formData).toMatchObject({
				values: expect.any(File),
				icon: expect.any(File),
			});
		} else if (bodyType === 'scannerBody' || bodyType === 'scannerUpdate') {
			expect(opts?.body).toEqual(body);
		} else {
			expect(opts?.body).toEqual('body' in body ? body.body : undefined);
		}
		if (result === 'binary' || result === 'empty')
			expect(opts?.responseType).toBe('binary');
	},
);

it('keeps separate storage keys for templates, scanners and pass types', async () => {
	const ctx = context();
	mockRequest.mockResolvedValueOnce([
		{ id: 1, name: 'First' },
		{ id: 2, name: 'Second' },
	]);
	mockRequest.mockResolvedValueOnce([
		{ id: 1, name: 'Desk', authenticationToken: 'private', pin: 'private' },
		{ id: 2, name: 'Side' },
	]);
	await expect(endpoints.templates.list(ctx, {})).resolves.toHaveLength(2);
	await expect(endpoints.scanners.list(ctx, {})).resolves.toEqual([
		{ id: 1, name: 'Desk' },
		{ id: 2, name: 'Side' },
	]);
	expect(ctx.db.records.upsertByEntityId).toHaveBeenCalledWith('template:1', {
		id: '1',
		name: 'First',
	});
	expect(ctx.db.records.upsertByEntityId).toHaveBeenCalledWith('scanner:1', {
		id: '1',
		name: 'Desk',
	});
	expect(ctx.db.records.upsertByEntityId).toHaveBeenCalledTimes(4);
	mockRequest.mockResolvedValueOnce([
		{ serialNumber: 'pass1', passType: 'pass.test' },
		{ serialNumber: 'pass1', passType: 'other.test' },
	]);
	await endpoints.passes.list(ctx, {});
	expect(ctx.db.records.upsertByEntityId).toHaveBeenCalledWith(
		'pass:pass.test:pass1',
		{ id: 'pass1' },
	);
	expect(ctx.db.records.upsertByEntityId).toHaveBeenCalledWith(
		'pass:other.test:pass1',
		{ id: 'pass1' },
	);
});

it('accepts empty lists but refuses malformed identified records before saving', async () => {
	const ctx = context();
	mockRequest.mockResolvedValueOnce([]);
	mockRequest.mockResolvedValueOnce([{ name: 'Missing ID' }]);
	await expect(endpoints.templates.list(ctx, {})).resolves.toEqual([]);
	await expect(endpoints.templates.list(ctx, {})).rejects.toThrow(
		'invalid response',
	);
	expect(ctx.db.records.upsertByEntityId).not.toHaveBeenCalled();
});

it('keeps the core HTTP error status and retry timing while removing request data', async () => {
	mockRequest.mockRejectedValue(
		Object.assign(
			new ApiError(
				{ method: 'GET', url: '/v1/templates' },
				{
					url: 'https://api.passslot.com/v1/templates',
					status: 429,
					ok: false,
					statusText: 'Test',
					body: { message: 'private' },
				},
				'private',
			),
			{ retryAfter: 1000 },
		),
	);
	await expect(endpoints.templates.list(context(), {})).rejects.toMatchObject({
		status: 429,
		retryAfter: 1000,
		message: 'PassSlot request failed with status 429',
		body: undefined,
		request: undefined,
	});
	expect(mockRequest.mock.calls[0]?.[2]).toBeUndefined();
});

it('keeps local records until a delete has an empty response', async () => {
	const ctx = context();
	mockRequest.mockResolvedValue({
		bytes: Uint8Array.from([123]),
		contentType: 'application/json',
	});
	await expect(endpoints.templates.delete(ctx, { id: 1 })).rejects.toThrow(
		'invalid response',
	);
	expect(ctx.db.records.deleteByEntityId).not.toHaveBeenCalled();
});

it('can retry local cleanup after a successful provider delete', async () => {
	const ctx = context();
	const absent = Object.assign(
		new ApiError(
			{ method: 'DELETE', url: '/v1/templates/{id}' },
			{
				url: 'https://api.passslot.com/v1/templates/1',
				status: 404,
				statusText: 'Not found',
				ok: false,
				body: undefined,
			},
			'Not found',
		),
	);
	mockRequest.mockResolvedValueOnce(sample.empty).mockRejectedValueOnce(absent);
	jest
		.mocked(ctx.db.records.deleteByEntityId)
		.mockRejectedValueOnce(new Error('Test DB failure'));
	await expect(endpoints.templates.delete(ctx, { id: 1 })).rejects.toThrow(
		'local record could not be removed',
	);
	await expect(
		endpoints.templates.delete(ctx, { id: 1 }),
	).rejects.toMatchObject({ status: 404 });
	expect(ctx.db.records.deleteByEntityId).toHaveBeenNthCalledWith(
		2,
		'template:1',
	);
});

it('keeps the provider 404 when local cleanup also fails', async () => {
	const ctx = context();
	const absent = new ApiError(
		{ method: 'DELETE', url: '/v1/templates/{id}' },
		{
			url: 'https://api.passslot.com/v1/templates/1',
			status: 404,
			statusText: 'Not found',
			ok: false,
			body: undefined,
		},
		'Not found',
	);
	mockRequest.mockRejectedValueOnce(absent);
	jest
		.mocked(ctx.db.records.deleteByEntityId)
		.mockRejectedValueOnce(new Error('Test DB failure'));
	const warn = jest.spyOn(console, 'warn').mockImplementation(() => {});
	await expect(endpoints.templates.delete(ctx, { id: 1 })).rejects.toBe(absent);
	expect(ctx.db.records.deleteByEntityId).toHaveBeenCalledWith('template:1');
	warn.mockRestore();
});

it('saves a pass under the request type when the response type is empty', async () => {
	const ctx = context();
	mockRequest.mockResolvedValue([
		{ serialNumber: 'S', passType: '', passTypeIdentifier: '' },
	]);
	await endpoints.passes.byPassType(ctx, { passTypeIdentifier: 'pass.test' });
	expect(ctx.db.records.upsertByEntityId).toHaveBeenCalledWith(
		'pass:pass.test:S',
		{ id: 'S', name: undefined },
	);
});

it('marks template changes that PassSlot pushes to passes as destructive', () => {
	expect(passslotEndpointMeta['templates.update'].riskLevel).toBe(
		'destructive',
	);
	expect(passslotEndpointMeta['templateImages.set'].riskLevel).toBe(
		'destructive',
	);
});

it('requires the pass type only when it is missing from the request path', async () => {
	mockRequest.mockResolvedValue([{ serialNumber: 'p1' }]);
	await expect(endpoints.passes.list(context(), {})).rejects.toThrow(
		'invalid response',
	);
	await expect(
		endpoints.passes.byPassType(context(), { passTypeIdentifier: 'pass.test' }),
	).resolves.toEqual([{ serialNumber: 'p1' }]);
	mockRequest.mockResolvedValue({ serialNumber: 'p1' });
	await expect(
		endpoints.passes.createFromTemplate(context(), { id: 1, body: {} }),
	).rejects.toThrow('invalid response');
});

it('accepts the documented Wallet description without duplicate identity fields', async () => {
	const ids = { passTypeIdentifier: 'pass.test', serialNumber: 'p1' };
	mockRequest
		.mockResolvedValueOnce({ message: 'unavailable' })
		.mockResolvedValueOnce({ generic: {} });
	await expect(endpoints.passes.getJson(context(), ids)).rejects.toThrow(
		'invalid response',
	);
	await expect(endpoints.passes.getJson(context(), ids)).resolves.toEqual({
		generic: {},
	});
});

it('validates restriction timestamps before making a request', async () => {
	await expect(
		endpoints.templates.updateRestrictions(context(), {
			id: 1,
			body: { dateRestriction: 'tomorrow' },
		}),
	).rejects.toThrow();
	expect(mockRequest).not.toHaveBeenCalled();
});
