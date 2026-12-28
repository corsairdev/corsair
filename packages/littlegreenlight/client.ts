import { routes } from './endpoints/routes';
import type { Problem } from './transport';
import { run } from './transport';

type Id = keyof typeof routes;

/** Little Green Light names a fault in a few words and explains it in a sentence, which can hold data. */
// The body has passed no schema; only fixed words of it are repeated.
function problem(_status: number, body: unknown): Problem {
	const { error, description } = Object(body);
	const word = [
		'Parameter Error',
		'Not Found',
		'Bad Request',
		'Forbidden',
		'Unprocessable Entity',
	].includes(error);
	const term = /^Unknown query parameter: ([a-z_]{1,40})$/.exec(
		String(description),
	)?.[1];
	return {
		code: word ? error.replaceAll(' ', '_') : undefined,
		fields: term ? [term] : [],
	};
}

/** Sends one operation with an API key. */
// Arguments and replies differ per operation; both are checked by its schemas.
export async function send(
	resolved: string,
	id: Id,
	args: Record<string, unknown>,
) {
	const { key }: { key: string } = JSON.parse(resolved);
	return run(
		id,
		routes[id],
		{
			base: 'https://api.littlegreenlight.com/api',
			// Their API terms ask a program to say what it is.
			headers: {
				Authorization: `Bearer ${key}`,
				'User-Agent': 'Corsair (https://corsair.dev)',
			},
			secrets: [key],
		},
		args,
		problem,
	);
}
