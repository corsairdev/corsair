import { companyOf } from './company';

const reply = {
	imsOrgs: [
		{ imsOrgId: 'One@AdobeOrg', companies: [{ globalCompanyId: 'one' }] },
		{ imsOrgId: 'Two@AdobeOrg', companies: [{ globalCompanyId: 'two' }] },
	],
};
const single = { imsOrgs: [reply.imsOrgs[0]] };

it('finds the only company, once for calls that arrive together', async () => {
	const discover = jest.fn(async () => single);
	const one = { companyId: 'one', orgId: 'One@AdobeOrg' };
	expect(
		await Promise.all([
			companyOf('token-1', undefined, discover),
			companyOf('token-1', undefined, discover),
		]),
	).toEqual([one, one]);
	expect(await companyOf('token-1', undefined, discover)).toEqual(one);
	expect(discover).toHaveBeenCalledTimes(1);
});
it('takes the organization that owns the saved company', async () => {
	expect(await companyOf('token-2', 'two', async () => reply)).toEqual({
		companyId: 'two',
		orgId: 'Two@AdobeOrg',
	});
});
it.each([
	['several', undefined, reply, 'reaches several companies'],
	['another', 'three', reply, 'does not reach the saved company ID'],
	['none', undefined, { imsOrgs: [] }, 'reaches no company'],
	[
		'malformed',
		undefined,
		{ imsOrgs: [{ companies: [null] }, 7] },
		'reaches no company',
	],
	[
		'a path',
		undefined,
		{ imsOrgs: [{ imsOrgId: 'a', companies: [{ globalCompanyId: '../x' }] }] },
		'reaches no company',
	],
])(
	'explains %s and asks again the next time',
	async (name, wanted, found, text) => {
		const discover = jest.fn(async () => found);
		for (let i = 0; i < 2; i++)
			await expect(companyOf(name, wanted, discover)).rejects.toThrow(text);
		expect(discover).toHaveBeenCalledTimes(2);
	},
);
