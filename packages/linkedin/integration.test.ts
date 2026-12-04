import {
	LINKEDIN_ADVERTISING_SCOPES,
	LINKEDIN_SELF_SERVE_SCOPES,
	linkedin,
} from './index';

describe('LinkedIn plugin', () => {
	const plugin = linkedin();

	it('exposes the linkedin provider id and oauth config', () => {
		expect(plugin.id).toBe('linkedin');
		expect(plugin.oauthConfig?.providerName).toBe('LinkedIn');
		expect(plugin.oauthConfig?.authUrl).toBe(
			'https://www.linkedin.com/oauth/v2/authorization',
		);
		expect(plugin.oauthConfig?.tokenUrl).toBe(
			'https://www.linkedin.com/oauth/v2/accessToken',
		);
		expect(plugin.oauthConfig?.tokenAuthMethod).toBe('body');
	});

	it('asks only for the self-serve scopes by default', () => {
		// Sign In with LinkedIn (OpenID Connect) + Share on LinkedIn: every
		// LinkedIn app can grant these, so a new app signs in without review.
		expect([...(plugin.oauthConfig?.scopes ?? [])].sort()).toEqual(
			['openid', 'profile', 'email', 'w_member_social'].sort(),
		);
	});

	it('asks for the Advertising API scopes when the app has that product', () => {
		const ads = linkedin({ scopes: LINKEDIN_ADVERTISING_SCOPES });
		expect([...(ads.oauthConfig?.scopes ?? [])].sort()).toEqual(
			[
				'openid',
				'profile',
				'email',
				'w_member_social',
				'r_basicprofile',
				'r_organization_social',
				'w_organization_social',
				'r_organization_admin',
				'rw_organization_admin',
				'r_ads',
				'rw_ads',
				'r_ads_reporting',
			].sort(),
		);
	});

	it('never offers scopes LinkedIn has closed', () => {
		// Asking for any of these makes LinkedIn reject the whole authorization
		// ("Unknown scope"), before the consent screen.
		for (const scopes of [
			LINKEDIN_SELF_SERVE_SCOPES,
			LINKEDIN_ADVERTISING_SCOPES,
		]) {
			for (const retired of [
				'r_member_social',
				'r_organization_relationships',
				'r_liteprofile',
				'r_emailaddress',
			]) {
				expect(scopes).not.toContain(retired);
			}
		}
	});

	it('defaults to oauth_2 auth', () => {
		expect(plugin.options?.authType).toBe('oauth_2');
	});

	const collectPaths = (node: unknown, prefix = ''): string[] => {
		const paths: string[] = [];
		if (!node || typeof node !== 'object') return paths;
		for (const [key, value] of Object.entries(
			node as Record<string, unknown>,
		)) {
			const path = prefix ? `${prefix}.${key}` : key;
			if (typeof value === 'function') {
				paths.push(path);
			} else if (typeof value === 'object' && value !== null) {
				paths.push(...collectPaths(value, path));
			}
		}
		return paths;
	};

	it('exposes all 28 operations across the endpoint tree', () => {
		const paths = collectPaths(plugin.endpoints);
		expect(paths).toHaveLength(28);
		expect(paths).toEqual(
			expect.arrayContaining([
				'profile.getMyInfo',
				'profile.getPerson',
				'posts.create',
				'posts.createArticleShare',
				'posts.getContent',
				'posts.list',
				'posts.delete',
				'posts.deleteShare',
				'posts.deleteUgc',
				'comments.create',
				'comments.list',
				'reactions.list',
				'images.get',
				'images.list',
				'images.initializeUpload',
				'images.registerUpload',
				'videos.list',
				'organizations.getCompanyInfo',
				'organizations.getNetworkSize',
				'organizations.getFollowerStats',
				'organizations.getPageStats',
				'organizations.getShareStats',
				'ads.getTargetingFacets',
				'ads.getAudienceCounts',
				'ads.searchTargetingEntities',
				'ads.listAccounts',
				'ads.listCampaigns',
				'ads.getAnalytics',
			]),
		);
	});

	it('declares endpoint metadata for every operation', () => {
		const meta = plugin.endpointMeta ?? {};
		const entries = Object.entries(meta);
		expect(entries).toHaveLength(28);
		for (const [, entry] of entries) {
			expect(['read', 'write', 'destructive']).toContain(entry.riskLevel);
		}
	});

	it('marks every new read operation as read', () => {
		const meta = plugin.endpointMeta ?? {};
		for (const path of [
			'posts.list',
			'comments.list',
			'organizations.getFollowerStats',
			'ads.listAccounts',
			'ads.listCampaigns',
			'ads.getAnalytics',
		] as const) {
			expect(meta[path]?.riskLevel).toBe('read');
		}
	});

	it('marks irreversible destructive operations', () => {
		const meta = plugin.endpointMeta ?? {};
		for (const path of [
			'posts.delete',
			'posts.deleteShare',
			'posts.deleteUgc',
		] as const) {
			expect(meta[path]?.irreversible).toBe(true);
			expect(meta[path]?.riskLevel).toBe('destructive');
		}
	});
});
