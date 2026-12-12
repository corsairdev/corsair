import { createCorsair } from 'corsair/core';
import { docuware } from './index';

const key = process.env.DOCUWARE_ACCESS_TOKEN;
const origin = process.env.DOCUWARE_ORIGIN;
const ready = key && origin;
if (!ready)
	process.stderr.write(
		'Skipping DocuWare live tests. Set DOCUWARE_ACCESS_TOKEN and DOCUWARE_ORIGIN to enable them.\n',
	);

(ready ? describe : describe.skip)('DocuWare Cloud API', () => {
	it('lists organizations for the connected user', async () => {
		const client = createCorsair({ plugins: [docuware({ key, origin })] });
		await expect(
			client.docuware.api.organizations.list({}),
		).resolves.toMatchObject({ Organization: expect.any(Array) });
	});
});
