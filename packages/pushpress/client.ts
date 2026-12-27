import { hidden } from './address';
import { routes } from './endpoints/routes';
import type { Problem, Raw, Route } from './transport';
import { run } from './transport';

type Id = keyof typeof routes;

const MEANS: Record<number, string> = {
	401: 'the API key was not accepted. It can be wrong, expired or deleted',
	403: 'the API key may not do this, or does not reach this gym',
};

// A refusal of PushPress has a text and no code. The text can name people, so it is not repeated.
const problem = (status: number): Problem => ({ text: MEANS[status] });

export function target(resolved: string) {
	const { key, companyId } = JSON.parse(resolved);
	return {
		base: 'https://api.pushpress.com/v3',
		headers: {
			'API-KEY': key,
			// Only a key for several gyms needs it.
			...(companyId && { 'company-id': companyId }),
		},
		secrets: [key],
	};
}

/** PushPress sends the signing secret with every read of a webhook. */
function shown(webhook: Raw, withSecret: boolean): Raw {
	const { signingSecret, url, ...rest } = Object(webhook);
	return {
		...rest,
		...(url !== undefined && { url: hidden(String(url)) }),
		...(withSecret && { signingSecret }),
	};
}

export async function send(
	resolved: string,
	id: Id,
	args: Record<string, Raw>,
) {
	const route: Route = routes[id];
	const result = await run(id, route, target(resolved), args, problem);
	if (id === 'webhooks.list') {
		const { data } = Object(result);
		// Anything but a list is refused by the output schema.
		return {
			data:
				Array.isArray(data) &&
				data.map((webhook: Raw) => shown(webhook, false)),
		};
	}
	if (id === 'webhooks.get' || id === 'webhooks.update')
		return shown(result, false);
	if (id === 'webhooks.create') return shown(result, true);
	return result;
}
