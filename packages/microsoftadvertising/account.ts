import { tryGetStoredKey } from './client';

/**
 * Microsoft's universal sandbox developer token: "all Microsoft Advertising
 * customers can use the following universal developer token in sandbox"
 * (learn.microsoft.com/advertising/guides/sandbox). Production needs your own.
 */
export const MICROSOFTADVERTISING_SANDBOX_DEVELOPER_TOKEN = 'BBD37VB98';

/** The plugin options these headers read. */
export type MicrosoftAdvertisingAccountOptions = {
	developerToken?: string;
	customerId?: string;
	accountId?: string;
	sandbox?: boolean;
};

type StoredValue = () => Promise<string | null | undefined>;

/**
 * What the headers read from the account's keys. Each auth type stores a
 * different set: `oauth_2` keeps the developer token on the integration (it
 * identifies the app), `api_key` on the account. Core only builds accessors
 * for declared fields, so each getter is checked before it is called.
 */
export type MicrosoftAdvertisingAccountKeys = {
	get_developer_token?: StoredValue;
	get_customer_id?: StoredValue;
	get_account_id?: StoredValue;
	get_environment?: StoredValue;
	get_integration_credentials?: () => Promise<
		Record<string, string | null | undefined>
	>;
};

export type MicrosoftAdvertisingAccountContext = {
	tenantId?: string;
	keys?: MicrosoftAdvertisingAccountKeys;
	options: MicrosoftAdvertisingAccountOptions;
};

/** The headers every call sends beyond the token. */
export type MicrosoftAdvertisingAccountHeaders = {
	DeveloperToken: string;
	CustomerId?: string;
	CustomerAccountId?: string;
};

async function stored(getter: StoredValue | undefined) {
	if (!getter) return undefined;
	return (await tryGetStoredKey(getter))?.trim() || undefined;
}

async function storedDeveloperToken(
	keys: MicrosoftAdvertisingAccountKeys | undefined,
): Promise<string | undefined> {
	const onAccount = await stored(keys?.get_developer_token);
	if (onAccount) return onAccount;
	if (!keys?.get_integration_credentials) return undefined;
	const credentials = await keys.get_integration_credentials();
	return credentials.developer_token?.trim() || undefined;
}

/**
 * Whether a tenant's calls go to Microsoft's sandbox
 * (`*.api.sandbox.bingads.microsoft.com`). The default tenant uses the
 * `sandbox` option when it is set; otherwise, and for every named tenant, the
 * account's stored `environment`: `sandbox`, or `production` (the default).
 * The option never reaches a named tenant, whose sandbox or production
 * account is its own.
 */
export async function microsoftAdvertisingSandbox(
	ctx: MicrosoftAdvertisingAccountContext,
): Promise<boolean> {
	const isDefaultTenant = (ctx.tenantId ?? 'default') === 'default';
	if (isDefaultTenant && ctx.options.sandbox !== undefined) {
		return ctx.options.sandbox === true;
	}
	const environment = (await stored(ctx.keys?.get_environment))?.toLowerCase();
	if (environment === undefined || environment === 'production') return false;
	if (environment === 'sandbox') return true;
	throw new Error(
		"Microsoft Advertising's stored environment must be sandbox or production",
	);
}

/**
 * `DeveloperToken` goes on every call ("The developer token used to access
 * the Bing Ads API"); `CustomerId` and `CustomerAccountId` are "required for
 * most service operations, and as a best practice you should always set it"
 * (the Request Header Elements of each operation). The developer token comes
 * from the `developerToken` option and the stored `developer_token` (the
 * option first for the default tenant, the stored token first for a named
 * one), else, for a tenant in the sandbox, Microsoft's universal sandbox token.
 * `sandbox` is {@link microsoftAdvertisingSandbox}'s answer when the caller has
 * it already. The ids come from the
 * `customerId` and `accountId` options for the default tenant, else the
 * account's stored `customer_id` and `account_id`; a call's own `customerId`
 * or `customerAccountId` input wins over both.
 */
export async function microsoftAdvertisingAccountHeaders(
	ctx: MicrosoftAdvertisingAccountContext,
	sandbox?: boolean,
): Promise<MicrosoftAdvertisingAccountHeaders> {
	const isDefaultTenant = (ctx.tenantId ?? 'default') === 'default';
	const option = ctx.options.developerToken?.trim() || undefined;
	// The default tenant's option wins; a named tenant's stored token wins over the option.
	const developerToken =
		(isDefaultTenant ? option : undefined) ||
		(await storedDeveloperToken(ctx.keys)) ||
		option ||
		((sandbox ?? (await microsoftAdvertisingSandbox(ctx)))
			? MICROSOFTADVERTISING_SANDBOX_DEVELOPER_TOKEN
			: undefined);
	if (!developerToken) {
		throw new Error(
			'Microsoft Advertising needs a developer token (Settings > Developer settings in the Microsoft Advertising web app, ads.microsoft.com/cc/Settings/DevSettings): pass the `developerToken` option or store `developer_token` (on the integration for oauth_2, on the account for api_key)',
		);
	}
	const customerId =
		(isDefaultTenant ? ctx.options.customerId?.trim() : undefined) ||
		(await stored(ctx.keys?.get_customer_id));
	const accountId =
		(isDefaultTenant ? ctx.options.accountId?.trim() : undefined) ||
		(await stored(ctx.keys?.get_account_id));
	return {
		DeveloperToken: developerToken,
		...(customerId ? { CustomerId: customerId } : {}),
		...(accountId ? { CustomerAccountId: accountId } : {}),
	};
}
