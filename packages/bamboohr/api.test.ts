import { createBambooHROperation } from './endpoints';
import type { BambooHRContext } from './index';

const key = process.env.BAMBOOHR_API_KEY;
const companyDomain = process.env.BAMBOOHR_COMPANY_DOMAIN;
const credentials = key && companyDomain ? { key, companyDomain } : undefined;

if (!credentials)
	process.stderr.write(
		'Skipping BambooHR live test. Set BAMBOOHR_API_KEY and BAMBOOHR_COMPANY_DOMAIN.\n',
	);

(credentials ? it : it.skip)(
	'reads one page of BambooHR employees',
	async () => {
		const ctx = {
			key: credentials?.key,
			options: credentials,
			db: {},
		} as BambooHRContext;
		const result = await createBambooHROperation('employees.list')(ctx, {
			page: { limit: 1 },
		});
		expect(result).toEqual(
			expect.objectContaining({ data: expect.any(Array) }),
		);
	},
	30_000,
);
