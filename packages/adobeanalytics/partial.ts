// The reply and the request are plain JSON here. Every step is checked.
type Unchecked = unknown;
const field = (value: Unchecked, name: string): Unchecked =>
	value && typeof value === 'object' ? Reflect.get(value, name) : undefined;
const list = (value: Unchecked): Unchecked[] =>
	Array.isArray(value) ? value : [];
const code = (value: Unchecked) =>
	typeof value === 'string' && /^[a-z_]{1,60}$/.test(value)
		? ' (' + value + ')'
		: '';

/**
 * Adobe answers 206 when a column of a report failed, and leaves its values out. Then
 * the rest can be read under the wrong metric, so the reply says which are missing.
 */
export function namePartial(status: number, reply: Unchecked, body: Unchecked) {
	const columns = field(reply, 'columns');
	const failed = new Map(
		list(field(columns, 'columnErrors')).map((error) => [
			String(field(error, 'columnId') ?? '?'),
			code(field(error, 'errorCode')),
		]),
	);
	const came = field(columns, 'columnIds');
	if (Array.isArray(came))
		for (const metric of list(
			field(field(body, 'metricContainer'), 'metrics'),
		)) {
			const name = field(metric, 'columnId');
			if (typeof name === 'string' && !came.includes(name) && !failed.has(name))
				failed.set(name, '');
		}
	if (!failed.size && status !== 206) return reply;
	const missing = [...failed].map(([name, reason]) => name + reason).join(', ');
	const note = failed.size
		? 'Columns missing from this report: ' +
			missing +
			'. Match data to columns.columnIds, not to the metrics you asked for.'
		: 'Adobe marked this report as incomplete (206) and did not say what is missing.';
	// Reports are objects. Anything else fails the schema of the operation.
	return { ...(reply as object), note };
}
