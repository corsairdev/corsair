import { routes } from './endpoints/routes';
import type { Problem } from './transport';
import { run } from './transport';

// The body of a failed reply can be anything.
function problem(_status: number, body: unknown): Problem {
	const { code, errors } = Object(body);
	return {
		code,
		fields: Array.isArray(errors)
			? errors.map((error) => Object(error).field).filter((f) => f !== '_')
			: undefined,
	};
}

export function send(
	resolved: string,
	id: keyof typeof routes,
	// The arguments passed the schema of this operation.
	args: Record<string, unknown>,
) {
	const { key } = JSON.parse(resolved);
	return run(
		id,
		routes[id],
		{
			base: 'https://app.webinargeek.com/api/v2',
			headers: { 'Api-Token': key },
			secrets: [key],
		},
		args,
		problem,
	);
}
