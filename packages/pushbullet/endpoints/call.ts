import { AuthMissingError } from 'corsair/core';
import { makePushbulletRequest, PushbulletAPIError } from '../client';
import type { PushbulletContext } from '../index';

type RequestOptions<T> = NonNullable<
	Parameters<typeof makePushbulletRequest<T>>[2]
>;

/**
 * Sends one request with the account's token. A Pushbullet token can't be
 * renewed, so when a Corsair Hub sign-in is refused the person has to connect
 * again. Core only turns a refused read into that, so this covers writes too,
 * without sending one twice.
 */
export async function callPushbullet<T>(
	ctx: PushbulletContext,
	endpoint: string,
	options: RequestOptions<T>,
): Promise<T> {
	try {
		return await makePushbulletRequest<T>(endpoint, ctx.key, options);
	} catch (error) {
		if (
			ctx.options?.authType === 'managed' &&
			error instanceof PushbulletAPIError &&
			error.status === 401
		) {
			throw new AuthMissingError('pushbullet', 'managed', undefined, {
				connectUrl: null,
				tenantId: ctx.tenantId ?? null,
				reason: 'revoked',
			});
		}
		throw error;
	}
}
