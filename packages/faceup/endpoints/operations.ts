import type { z } from 'zod';
import { callFaceup } from '../client';
import type { FaceupContext } from '../index';
import {
	statisticsInput,
	statisticsOutput,
	syncEmployeesInput,
	syncEmployeesOutput,
} from './schemas';

function enumLiteral(value: string | string[]) {
	return Array.isArray(value) ? `[${value.join(', ')}]` : value;
}

export async function getStatistics(
	ctx: FaceupContext,
	input: z.input<typeof statisticsInput>,
) {
	const args = statisticsInput.safeParse(input);
	if (!args.success) throw new Error('Invalid FaceUp statistics filters');
	const defaults = [
		'reportsCount',
		'openReportsCount',
		'closedReportsCount',
	] as const;
	const fields = Array.from(new Set(args.data.fields ?? defaults));
	const clauses = [
		args.data.dateFrom !== undefined &&
			`dateFrom: ${JSON.stringify(args.data.dateFrom)}`,
		args.data.dateTo !== undefined &&
			`dateTo: ${JSON.stringify(args.data.dateTo)}`,
		args.data.tag !== undefined && `tag: ${JSON.stringify(args.data.tag)}`,
		args.data.rating !== undefined && `rating: ${args.data.rating}`,
		...(
			[
				'statuses',
				'creationOrigins',
				'deadline',
				'justifications',
				'priorities',
				'sources',
				'closingReasons',
			] as const
		).map((name) =>
			args.data[name] === undefined
				? false
				: `${name}: ${enumLiteral(args.data[name])}`,
		),
	].filter(Boolean);
	const filters = clauses.length ? `(${clauses.join(', ')})` : '';
	const query = `query Statistics { publicStatistics${filters} { ${fields.join(' ')} } }`;
	const { result, token } = await callFaceup(
		ctx.key,
		'publicStatistics',
		query,
	);
	const parsed = statisticsOutput.safeParse(result);
	if (
		!parsed.success ||
		fields.some((field) => parsed.data[field] === undefined)
	)
		throw new Error('Invalid FaceUp statistics response');
	const output = statisticsOutput.safeParse(
		Object.fromEntries(
			fields.map((field) => [
				field,
				scrubStatistics(parsed.data[field], token),
			]),
		),
	);
	if (!output.success) throw new Error('Invalid FaceUp statistics response');
	return output.data;
}

// Only documented aggregate values reach this function. A matching key or value
// could still echo the credential in a label, name, or numeric count.
function scrubStatistics(
	value: z.infer<ReturnType<typeof z.json>> | undefined,
	token: string,
): z.infer<ReturnType<typeof z.json>> | undefined {
	if (typeof value === 'string') return value.replaceAll(token, '[REDACTED]');
	if (typeof value === 'number' && String(value) === token) return null;
	if (Array.isArray(value))
		return value.map((entry) => scrubStatistics(entry, token) ?? null);
	if (value && typeof value === 'object')
		return Object.fromEntries(
			Object.entries(value)
				.filter(
					([key, child]) =>
						!key.includes(token) &&
						!(typeof child === 'number' && String(child) === token),
				)
				.map(([key, child]) => [key, scrubStatistics(child, token) ?? null]),
		);
	return value;
}

export async function syncEmployees(
	ctx: FaceupContext,
	input: z.input<typeof syncEmployeesInput>,
) {
	const parsed = syncEmployeesInput.safeParse(input);
	if (!parsed.success)
		throw new Error(
			'Invalid FaceUp employee batch. Check the required fields and 1,000-employee limit.',
		);
	const query =
		'mutation SyncEmployees($input: SyncEmployeesInput!) { syncEmployees(input: $input) { success } }';
	const { result } = await callFaceup(ctx.key, 'syncEmployees', query, {
		input: parsed.data,
	});
	const output = syncEmployeesOutput.safeParse(result);
	if (!output.success)
		throw new Error('FaceUp did not confirm the employee sync');
	return output.data;
}

const operations = {
	'statistics.get': getStatistics,
	'employees.sync': syncEmployees,
} as const;

export function createFaceupOperation<Id extends keyof typeof operations>(
	id: Id,
) {
	return operations[id];
}
