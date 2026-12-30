const regions = {
	us: {
		api: 'https://www.site24x7.com',
		accounts: 'https://accounts.zoho.com',
	},
	eu: { api: 'https://www.site24x7.eu', accounts: 'https://accounts.zoho.eu' },
	cn: {
		api: 'https://www.site24x7.cn',
		accounts: 'https://accounts.zoho.com.cn',
	},
	in: { api: 'https://www.site24x7.in', accounts: 'https://accounts.zoho.in' },
	au: {
		api: 'https://www.site24x7.net.au',
		accounts: 'https://accounts.zoho.com.au',
	},
	jp: { api: 'https://app.site24x7.jp', accounts: 'https://accounts.zoho.jp' },
	ca: {
		api: 'https://www.site24x7.ca',
		accounts: 'https://accounts.zohocloud.ca',
	},
	uk: { api: 'https://app.site24x7.uk', accounts: 'https://accounts.zoho.uk' },
	ae: { api: 'https://app.site24x7.ae', accounts: 'https://accounts.zoho.ae' },
	sa: { api: 'https://www.site24x7.sa', accounts: 'https://accounts.zoho.sa' },
} as const;

export type Site24x7Region = keyof typeof regions;

export function site24x7Region(region: Site24x7Region = 'us') {
	if (!Object.hasOwn(regions, region))
		throw new Error('Select a documented Site24x7 data center');
	return regions[region];
}

export async function stored(
	getter?: () => Promise<string | null | undefined>,
) {
	try {
		return (await getter?.()) ?? undefined;
	} catch (error) {
		if (error instanceof Error && /no dek found/i.test(error.message))
			return undefined;
		throw error;
	}
}
