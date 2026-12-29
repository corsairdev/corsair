import type { CorsairEndpoint } from 'corsair/core';
import { z } from 'zod';
import type { RequestArgs } from '../client';
import { send } from '../client';
import type { PDFBlocksContext } from '../index';

function operation<I extends z.ZodType<RequestArgs>, O extends z.ZodType>(
	id: string,
	method: 'POST',
	path: string,
	input: I,
	output: O,
	description: string,
) {
	const endpoint: CorsairEndpoint<
		PDFBlocksContext,
		z.input<I>,
		z.output<O>
	> = async (ctx, raw) => {
		const parsed = input.safeParse(raw);
		if (!parsed.success) {
			const issue = parsed.error.issues[0];
			const field = issue?.path[0];
			const detail =
				issue?.code === 'unrecognized_keys' ? 'unknown fields' : issue?.message;
			throw new Error(
				`Invalid PDFBlocks ${id} ${String(field ?? 'input')}: ${detail}`,
			);
		}
		const response = await send(ctx.key, method, path, parsed.data);
		const result = output.safeParse(response);
		if (!result.success) throw new Error(`Invalid PDFBlocks ${id} response`);
		return result.data;
	};
	return {
		endpoint,
		input,
		output,
		description,
		riskLevel: [
			'pages.extract',
			'pages.remove',
			'pages.rotate',
			'pages.reverse',
			'documents.merge',
		].includes(id)
			? ('destructive' as const)
			: ('read' as const),
	};
}

const file = z
	.base64()
	.max(34952536)
	.refine((value) => /^JVBERi[0-3]/.test(value), 'Expected base64 PDF bytes');
const pages = z
	.string()
	.trim()
	.min(1)
	.max(1000)
	.refine(
		(value) =>
			value
				.split(',')
				.every((part) =>
					/^(?:-?[1-9]\d*(?:\.\.(?:-?[1-9]\d*)?)?|\.\.-?[1-9]\d*)$/.test(
						part.trim(),
					),
				),
		'Expected 1-based pages or ranges',
	);
const optionalPages = z.union([z.literal(''), pages]).optional();
const result = z.object({ base64: file });

const operations = {
	'pages.extract': operation(
		'pages.extract',
		'POST',
		'/v1/extract_pages',
		z.strictObject({ file, pages: optionalPages }),
		result,
		'Extract selected pages to a new PDF in document order.',
	),
	'pages.remove': operation(
		'pages.remove',
		'POST',
		'/v1/remove_pages',
		z.strictObject({ file, pages }),
		result,
		'Remove selected pages from a copy. Leave at least one page.',
	),
	'pages.rotate': operation(
		'pages.rotate',
		'POST',
		'/v1/rotate_pages',
		z.strictObject({
			file,
			pages: optionalPages,
			angle: z.literal([0, 90, 180, 270, -90, -180, -270]),
		}),
		result,
		'Rotate selected pages in degrees. Positive angles turn clockwise.',
	),
	'pages.reverse': operation(
		'pages.reverse',
		'POST',
		'/v1/reverse_pages',
		z.strictObject({ file }),
		result,
		'Reverse the page order of a PDF.',
	),
	'documents.merge': operation(
		'documents.merge',
		'POST',
		'/v1/merge_documents',
		z.strictObject({ files: z.array(file).min(1) }),
		result,
		'Combine PDFs in the supplied order using repeated file parts.',
	),
};
export const pdfblocksEndpoints = {
	pages: {
		extract: operations['pages.extract'].endpoint,
		remove: operations['pages.remove'].endpoint,
		rotate: operations['pages.rotate'].endpoint,
		reverse: operations['pages.reverse'].endpoint,
	},
	documents: { merge: operations['documents.merge'].endpoint },
};
type Operations = typeof operations;
type OperationId = keyof Operations;
function project<K extends keyof Operations[OperationId]>(field: K) {
	// fromEntries loses literal keys. Every operation contributes its own field once.
	return Object.fromEntries(
		Object.entries(operations).map(([name, op]) => [name, op[field]]),
	) as {
		[Id in OperationId]: Operations[Id][K];
	};
}
// fromEntries cannot tie each ID to its schema pair. Both come from the same entry.
export const pdfblocksEndpointSchemas = Object.fromEntries(
	Object.entries(operations).map(([name, { input, output }]) => [
		name,
		{ input, output },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'input' | 'output'> };
// Keep each ID's exact risk level. fromEntries widens the values across operations.
export const pdfblocksEndpointMeta = Object.fromEntries(
	Object.entries(operations).map(([name, { riskLevel, description }]) => [
		name,
		{ riskLevel, description },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'riskLevel' | 'description'> };
export const pdfblocksEndpointInputSchemas = project('input');
export const pdfblocksEndpointOutputSchemas = project('output');
