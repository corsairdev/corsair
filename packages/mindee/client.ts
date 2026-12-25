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
					? 'there is nothing with this id, or Mindee has deleted it. Results are kept for 1 to 24 hours, or until they are fetched or sent to a webhook once'
					: undefined),
		code,
		fields: (Array.isArray(errors) ? errors : []).map((one) =>
			String(Object(one).pointer ?? '')
				.replace(/^#?\//, '')
				.replace(/\//g, '.'),
		),
	};
}

// A webhook address can carry a token in its path or query, so only its host is shown.
// The reply has passed no schema yet.
function hosts(reply: unknown) {
	const { models } = Object(reply);
	for (const model of Array.isArray(models) ? models : []) {
		const { webhooks } = Object(model);
		for (const hook of Array.isArray(webhooks) ? webhooks : []) {
			if (typeof hook?.url !== 'string') continue;
			const { origin, href } = URL.canParse(hook.url)
				? new URL(hook.url)
				: { origin: '', href: '' };
			if (href !== `${origin}/`) hook.url = `${origin}/...`;
		}
	}
	return reply;
}

// Any value of the arguments that is sent as JSON.
const json = (value: unknown) =>
	value === undefined ? undefined : JSON.stringify(value);

// Any part of an annotation.
const rows = (value: unknown): object[] => {
	const { items } = Object(value);
	return Array.isArray(items) ? items.map(Object) : [];
};

/**
 * The fields that `now` has no longer, also those inside another field. Rows of a list may go
 * or move. All rows have the same fields, so each that is given needs those of the stored ones.
 */
// Any part of an annotation.
function lost(before: unknown, now: unknown, path = ''): string[] {
	const given = Object(Object(now).fields);
	const row = {
		fields: Object.assign({}, ...rows(before).map((one) => Object(one).fields)),
	};
	const inside = rows(now).flatMap((one) => lost(row, one, path));
	if (inside.length) return [...new Set(inside)];
	return Object.entries(Object(Object(before).fields)).flatMap(([name, one]) =>
		Object.hasOwn(given, name)
			? lost(one, given[name], `${path}${name}.`)
			: [path + name],
	);
}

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
	if (id === 'models.list') return hosts(await call(args));
	if (id === 'ragDocuments.update' && args.annotation) {
		const { annotation } = Object(
			await run(
				id,
				{ ...routes['ragDocuments.get'], riskLevel: 'read' },
				target,
				args,
				problem,
			),
		);
		// Null is a document without an annotation. Without either, nothing tells what would be lost.
		const { fields } = Object(annotation);
		if (annotation !== null && (!fields || typeof fields !== 'object'))
			throw new Error(
				`Mindee ${id}: the fields of the document could not be read. Nothing was changed.`,
			);
		const missing = lost(annotation, args.annotation);
		if (missing.length)
			throw new Error(
				`Mindee ${id}: the annotation has to have all fields of the document. Missing: ${missing.slice(0, 20).join(', ')}. Nothing was changed.`,
			);
	}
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
