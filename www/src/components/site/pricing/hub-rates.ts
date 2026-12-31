import { fallbackRates } from './rates';
import { readRates } from './read-rates';

// Lug authenticates with Hub in the same way as the handle checker.
export async function catalogRates(
	request: (url: URL, options: RequestInit) => Promise<Response> = fetch,
) {
	try {
		const url =
			process.env.NODE_ENV === 'development' && process.env.LUG_API_URL
				? new URL('/api/operation-rates', process.env.LUG_API_URL)
				: new URL('https://lug.dev/api/operation-rates');
		const response = await request(url, {
			redirect: 'error',
			signal: AbortSignal.timeout(4500),
			next: { revalidate: 60 },
		});
		return response.ok ? readRates(await response.json()) : fallbackRates;
	} catch {
		return fallbackRates;
	}
}
