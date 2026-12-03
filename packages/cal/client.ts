import type { ApiRequestOptions } from 'corsair/http';
import { request } from 'corsair/http';

export const CAL_API_BASE = 'https://api.cal.com';

const errors = Object.fromEntries(
	Array.from({ length: 200 }, (_, index) => {
		const status = 400 + index;
		return [status, `Cal request failed with HTTP ${status}`];
	}),
);

export function makeCalRequest(
	key: string,
	options: ApiRequestOptions,
): Promise<unknown> {
	return request(
		{
			BASE: CAL_API_BASE,
			VERSION: '',
			WITH_CREDENTIALS: false,
			CREDENTIALS: 'omit',
			TOKEN: key,
			ENCODE_PATH: encodeURIComponent,
		},
		{ ...options, errors },
	);
}
