import { endpoints } from './endpoints';

// The handlers read the key alone from the bound context.
const id = '0bd90aa9-72f9-4f9c-bb0d-9f7cc406b07a';
const ctx = { key: JSON.stringify({ key: 'k', accountId: 'a' }) } as never;
const mock = () => jest.spyOn(globalThis, 'fetch');
const file = {
	base64: Buffer.from('JPG').toString('base64'),
	filename: 'shirt.jpg',
	contentType: 'image/jpeg',
};

it.each([
	['products', '/product/attachments', { ProductID: id }],
	['productFamilies', '/productFamily/attachments', { FamilyID: id }],
	['sales', '/sale/attachment', { SaleID: id }],
	['purchases', '/purchase/attachment', { PurchaseID: id }],
] as const)('adds a file to %s', async (group, path, record) => {
	const spy = mock().mockResolvedValueOnce(Response.json([{ ID: '2' }]));
	expect(await endpoints[group].attachFile(ctx, { ID: id, file })).toEqual([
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
	await endpoints.productionOrders.attachFile(ctx, { ID: id, file });
	const [url, init] = spy.mock.calls[0]!;
	expect(String(url)).toMatch(/order\/attachment\?ProductionOrderID=0bd90aa9-/);
	expect(JSON.parse(String(init?.body))).toMatchObject({
		ContentType: 'image/jpeg',
		Content: file.base64,
	});
});
it('says a finished upload may have worked when its reply is odd', async () => {
	mock().mockResolvedValueOnce(new Response('"ok"'));
	await expect(
		endpoints.sales.attachFile(ctx, { ID: id, file }),
	).rejects.toThrow('Check the outcome before retrying');
});
