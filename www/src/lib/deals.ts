/**
 * The Team plan for new companies, and the only place that holds these terms.
 * They match the codes in Hub, which a person enters on the Billing page.
 */
export const deals = {
	yc: { months: 24, credits: 100_000, laterCredits: 50_000 },
	alumni: { months: 12, credits: 50_000 },
	startup: { months: 6, credits: 50_000, halfPriceMonths: 12 },
} as const;

const ask = [
	'Company:',
	'Website:',
	'Founding date:',
	'Total raised:',
	'Crunchbase or AngelList page:',
	'Public repo, if you are open source:',
].join('\n');
/** An email that already asks for what we need to send a code. */
export const STARTUP_MAIL = `mailto:team@corsair.dev?subject=${encodeURIComponent('Corsair startup deal')}&body=${encodeURIComponent(ask)}`;
export const YC_MAIL = `mailto:team@corsair.dev?subject=${encodeURIComponent('Corsair YC deal')}`;
