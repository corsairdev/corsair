import { createSmartsheetOperation } from './endpoints';
import type { SmartsheetContext } from './index';

const key = process.env.SMARTSHEET_API_KEY;
const region = process.env.SMARTSHEET_REGION;

if (!key)
	process.stderr.write(
		'Skipping Smartsheet live test. Set SMARTSHEET_API_KEY (and SMARTSHEET_REGION for eu or au accounts).\n',
	);

(key ? it : it.skip)(
	'reads the signed-in Smartsheet user and one page of sheets',
	async () => {
		const ctx = {
			key,
			options: region ? { region } : {},
			db: {},
		} as SmartsheetContext;
		const me = await createSmartsheetOperation('users.getMe')(ctx, {});
		expect(me).toEqual(expect.objectContaining({ id: expect.any(Number) }));
		const sheets = await createSmartsheetOperation('sheets.list')(ctx, {
			page: 1,
			pageSize: 1,
		});
		expect(sheets).toEqual(
			expect.objectContaining({ data: expect.any(Array) }),
		);
	},
	30_000,
);
