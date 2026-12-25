import { routes } from './endpoints/routes';
import type { Problem, Target } from './transport';
import { run } from './transport';

// Arguments and replies differ per operation; both are checked by its schemas.
type Loose = Record<string, unknown>;
type Id = keyof typeof routes;

const REASONS: Record<string, string> = {
	'401-001': 'the API key was not accepted',
	'422-024':
		'an example document can be activated only when at least one field is selected',
};

// The body of a failed reply can be anything.
function problem(status: number, body: unknown, id: string): Problem {
	const { code, errors } = Object(body);
	return {
		text:
			REASONS[String(code)] ??
			(status === 401
				? 'the API key was not accepted'
				: status === 404 && /^(jobs|results)\./.test(id)
					? 'there is nothing with this id, or Mindee has deleted it. Results are kept for 1 to 24 hours'
					: undefined),
		code,
		fields: (Array.isArray(errors) ? errors : []).map((one) =>
			String(Object(one).pointer ?? '')
				.replace(/^#?\//, '')
				.replace(/\//g, '.'),
		),
	};
}

const json = (value: unknown) =>
	value === undefined ? undefined : JSON.stringify(value);

export async function send(resolved: string, id: Id, args: Loose) {
	const { key } = JSON.parse(resolved);
	const target: Target = {
		base: 'https://api-v2.mindee.net',
		headers: { Authorization: key },
		secrets: [key],
	};
	const call = (values: Loose, query?: Target['query']) =>
		run(id, routes[id], { ...target, query }, values, problem);
	// Without this a finished job redirects to its result.
	if (id === 'jobs.get') return call(args, { redirect: 'false' });
	if (!id.startsWith('documents.')) return call(args);
	const {
		webhook_ids,
		replace_fields,
		replace_classes,
		declarative_data,
		...rest
	} = args;
	return call({
		...rest,
		webhook_ids: Array.isArray(webhook_ids) ? webhook_ids.join(',') : undefined,
		data_schema: json(replace_fields && { replace: replace_fields }),
		utility_configuration: json(
			replace_classes && { replace: replace_classes },
		),
		declarative_data: json(declarative_data),
	});
}
