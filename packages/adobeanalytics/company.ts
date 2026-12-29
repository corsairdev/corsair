import { createHash } from 'node:crypto';

export type Company = { companyId: string; orgId: string };
// One lookup per sign-in, shared by calls that start at the same time.
const found = new Map<string, Promise<Company>>();
const MAX_KEPT = 500;

/** The companies in a reply of the discovery call, which no schema has checked yet. */
// The reply comes from the vendor and can hold anything.
function listed(reply: unknown): Company[] {
	const { imsOrgs } = Object(reply);
	if (!Array.isArray(imsOrgs)) return [];
	return imsOrgs.flatMap((org) => {
		const { imsOrgId, companies } = Object(org);
		if (typeof imsOrgId !== 'string' || !Array.isArray(companies)) return [];
		return companies
			.map((company) => Object(company).globalCompanyId)
			.filter((id) => typeof id === 'string' && /^[\w-]+$/.test(id))
			.map((companyId) => ({ companyId, orgId: imsOrgId }));
	});
}

/**
 * The company to ask and the organization that owns it. Adobe wants both on every
 * call. The discovery call has them, so people don't have to look them up.
 */
export async function companyOf(
	token: string,
	wanted: string | undefined,
	// The reply of the discovery call, checked by listed above.
	discover: () => Promise<unknown>,
): Promise<Company> {
	const name = createHash('sha256')
		.update(JSON.stringify([token, wanted]))
		.digest('hex');
	const kept = found.get(name);
	if (kept) return kept;
	const lookup = discover().then((reply) => {
		const all = listed(reply);
		const match = wanted ? all.filter((c) => c.companyId === wanted) : all;
		if (match.length === 1) return match[0]!;
		throw new Error(
			all.length === 0
				? 'Adobe Analytics: this sign-in reaches no company. Add its credential to an Analytics product profile in the Adobe Admin Console.'
				: wanted
					? 'Adobe Analytics: this sign-in does not reach the saved company ID. account.listCompanies shows the ones it reaches.'
					: 'Adobe Analytics: this sign-in reaches several companies. Save the globalCompanyId of one from account.listCompanies as the company ID.',
		);
	});
	if (found.size >= MAX_KEPT) found.delete(found.keys().next().value ?? '');
	found.set(name, lookup);
	// A failed lookup is not kept, so the next call tries again.
	lookup.catch(() => found.delete(name));
	return lookup;
}
