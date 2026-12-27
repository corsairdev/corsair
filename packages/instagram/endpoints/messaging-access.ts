import { GetFacebookPages } from './meta-data-endpoints';

type GetToken = (userToken?: string) => Promise<string>;

/**
 * The linked Page's own token, which Facebook Login needs for messaging.
 * Undefined with no Page: a Unified Login's token works as it is.
 */
export function pageToken(
	ctx: { key: string },
	pageId: string | undefined,
): GetToken | undefined {
	if (!pageId) return undefined;
	return async (userToken) => {
		const page = await GetFacebookPages(
			userToken ?? ctx.key,
			'access_token',
			pageId,
		);
		if (!page.access_token) {
			throw new Error(`No page access token found for page`);
		}
		return page.access_token;
	};
}

/** The account a messaging call acts for: `me` is the Page its token belongs to. */
export function messagingAccess(
	ctx: { key: string },
	input: { page_id?: string; ig_id?: string },
): { node: string; owner: string; getToken?: GetToken } {
	const owner = input.page_id || input.ig_id;
	if (!owner || (input.page_id && input.ig_id)) {
		throw new Error(
			'Pass either page_id or ig_id. profile.listAccounts returns a page_id for an account linked to a Facebook Page: pass that. With no page_id, pass its ig_id.',
		);
	}
	// It becomes part of the request path, where "1/media" would reach another edge.
	if (!input.page_id && !/^\d+$/.test(owner)) {
		throw new Error(
			'ig_id must be the numeric Instagram account ID that profile.listAccounts returns.',
		);
	}
	return {
		node: input.page_id ? 'me' : owner,
		owner,
		getToken: pageToken(ctx, input.page_id),
	};
}

/** A message or conversation ID as one part of the request path: "1/media" would reach another edge. */
export function objectPath(id: string): string {
	if (!id || id.includes('/') || id === '.' || id === '..') {
		throw new Error('Pass the message or conversation ID as Meta returned it.');
	}
	return `/${id}`;
}
