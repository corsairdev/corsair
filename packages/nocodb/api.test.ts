import { executeNocoDBOperation } from './endpoints/operation';

const apiKey = process.env.NOCODB_API_KEY;
const baseId = process.env.NOCODB_BASE_ID;
const tableId = process.env.NOCODB_TABLE_ID;
const baseUrl = process.env.NOCODB_BASE_URL;
const credentialsAvailable = Boolean(apiKey && baseId && tableId);

if (!credentialsAvailable) {
	console.warn(
		'[nocodb] Skipping live read-only smoke test; set NOCODB_API_KEY, NOCODB_BASE_ID, and NOCODB_TABLE_ID.',
	);
}

(credentialsAvailable ? test : test.skip)(
	'lists one live NocoDB record without writing data or printing credentials',
	async () => {
		if (!apiKey || !baseId || !tableId) {
			throw new Error('NocoDB live-test configuration is incomplete');
		}
		const result = await executeNocoDBOperation(
			{ key: apiKey, options: { baseUrl } },
			'dbDataTableRowList',
			{
				path: { baseId, tableId },
				query: { pageSize: 1 },
			},
		);

		expect(result).toBeDefined();
	},
);
