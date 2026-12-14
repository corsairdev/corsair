import type { TwilioRequestOptions } from './client';
import {
	getTwilioAuthToken,
	makeTwilioRequest,
	sendThroughHub,
	unpackTwilioManagedCredentials,
} from './client';

// Every endpoint calls Twilio through here, with a key or through Hub.
/** What an endpoint hands twilioCall: the resolved key and how to find the account. */
export type TwilioCallContext = {
	key: string;
	options: { accountSid?: string };
	keys: { get_accountSid: () => Promise<string | null | undefined> };
};

/**
 * Calls Twilio at `path`, relative to the account (`Messages.json`). With a
 * key it goes straight to api.twilio.com/2010-04-01/Accounts/<sid>/<path>;
 * with managed credentials it goes through Corsair Hub, which picks the
 * account and signs the call (Twilio Connect).
 */
export async function twilioCall<T>(
	ctx: TwilioCallContext,
	path: string,
	options: TwilioRequestOptions = {},
): Promise<T> {
	const managed = unpackTwilioManagedCredentials(ctx.key);
	if (managed) return sendThroughHub<T>(managed, path, options);
	const accountSid =
		ctx.options.accountSid ??
		(await ctx.keys.get_accountSid()) ??
		ctx.key.split(':')[0] ??
		'';
	return makeTwilioRequest<T>(
		`Accounts/${accountSid}/${path}`,
		accountSid,
		getTwilioAuthToken(ctx.key),
		options,
	);
}
