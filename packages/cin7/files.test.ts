import { endpoints } from './endpoints';

// The handlers read the key alone from the bound context.
const ctx = { key: JSON.stringify({ key: 'k', accountId: 'a' }) } as never;
const mock = () => jest.spyOn(globalThis, 'fetch');
const file = {
	base64: Buffer.from('JPG').toString('base64'),
	filename: 'shirt.jpg',
	contentType: 'image/jpeg',
};

it.each([
	['products', '/product/attachments', { ProductID: '1' }],
	['productFamilies', '/productFamily/attachments', { FamilyID: '1' }],
	['sales', '/sale/attachment', { SaleID: '1' }],
	['purchases', '/purchase/attachment', { PurchaseID: '1' }],
] as const)('adds a file to %s', async (group, path, record) => {
	const spy = mock().mockResolvedValueOnce(Response.json([{ ID: '2' }]));
	expect(await endpoints[group].attachFile(ctx, { ID: '1', file })).toEqual([
		{ ID: '2' },
	]);
	const [url, init] = spy.mock.calls[0]!;
	expect(String(url)).toBe(
		'https://inventory.dearsystems.com/ExternalApi/v2' + path,
	);
	expect(JSON.parse(String(init?.body))).toEqual({
		...record,
		FileName: 'shirt.jpg',
		Content: file.base64,
	});
});
it('names a production order in the address', async () => {
	const spy = mock().mockResolvedValueOnce(
		Response.json({ AttachmentID: '2' }),
	);
	await endpoints.productionOrders.attachFile(ctx, { ID: '1', file });
	const [url, init] = spy.mock.calls[0]!;
	expect(String(url)).toMatch(/order\/attachment\?ProductionOrderID=1$/);
	expect(JSON.parse(String(init?.body))).toMatchObject({
		ContentType: 'image/jpeg',
		Content: file.base64,
	});
});
it('says a finished upload may have worked when its reply is odd', async () => {
	mock().mockResolvedValueOnce(new Response('"ok"'));
	await expect(
		endpoints.sales.attachFile(ctx, { ID: '1', file }),
	).rejects.toThrow('Check the outcome before retrying');
});
