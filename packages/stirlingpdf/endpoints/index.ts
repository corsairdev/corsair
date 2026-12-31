import type { CorsairEndpoint } from 'corsair/core';
import { z } from 'zod';
import { send } from '../client';
import type { StirlingPdfContext } from '../index';
import type { Route } from '../transport';
import { routes } from './routes';
import {
	stirlingpdfEndpointInputSchemas as inputs,
	stirlingpdfEndpointOutputSchemas as outputs,
} from './types';

type Id = keyof typeof routes;
type Input<K extends Id> = z.input<(typeof inputs)[K]>;
type Output<K extends Id> = z.output<(typeof outputs)[K]>;

/** The names a schema gives its fields. Any other name comes from the caller or the file, such as that of a form field, and can be personal. */
function known(schema: z.ZodType) {
	const names = new Set<string>();
	JSON.stringify(
		z.toJSONSchema(schema, { io: 'input', unrepresentable: 'any' }),
		(key, value) => {
			if (key === 'properties')
				for (const name of Object.keys(value)) names.add(name);
			return value;
		},
	);
	return names;
}
function place(
	schema: z.ZodType,
	issue: z.core.$ZodIssue | undefined,
	top: string,
) {
	const names = known(schema);
	return (
		issue?.path
			.map((name) =>
				typeof name === 'number' || names.has(String(name))
					? String(name)
					: '(name left out)',
			)
			.join('.') || top
	);
}
const reason = (issue: z.core.$ZodIssue | undefined) =>
	issue?.code === 'unrecognized_keys'
		? 'it has a field that does not belong there'
		: (issue?.message ?? 'not accepted');

function operation<K extends Id>(
	id: K,
): CorsairEndpoint<StirlingPdfContext, Input<K>, Output<K>> {
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args ?? {});
		if (!input.success) {
			const issue = input.error.issues[0];
			throw new Error(
				`Invalid Stirling PDF ${id} input at ${place(inputs[id], issue, 'request')}: ${reason(issue)}`,
			);
		}
		// Every input schema is an object. The transport reads only the keys the route names.
		const raw = await send(ctx.key, id, input.data as Record<string, unknown>);
		const output = outputs[id].safeParse(raw);
		const { riskLevel }: Route = routes[id];
		if (!output.success) {
			const where = place(outputs[id], output.error.issues[0], 'the top level');
			throw new Error(
				riskLevel === 'read'
					? `Stirling PDF ${id} answered in a shape this operation does not know, at ${where}.`
					: `Stirling PDF accepted ${id}, but its reply has a shape this operation does not know, at ${where}. Check the outcome before retrying.`,
			);
		}
		// The schema for this id checked the value; indexing by id widened its type.
		return output.data as Output<K>;
	};
}

const ids = Object.keys(routes) as Id[];
export const endpointMeta = Object.fromEntries(
	ids.map((id) => {
		const { description, riskLevel, irreversible }: Route = routes[id];
		return [
			id,
			{ description, riskLevel, ...(irreversible && { irreversible }) },
		];
	}),
) as { [K in Id]: Pick<(typeof routes)[K], 'description' | 'riskLevel'> };
export const endpointSchemas = Object.fromEntries(
	ids.map((id) => [id, { input: inputs[id], output: outputs[id] }]),
) as { [K in Id]: { input: (typeof inputs)[K]; output: (typeof outputs)[K] } };

export const endpoints = {
	security: {
		checkStandards: operation('security.checkStandards'),
		checkSignatures: operation('security.checkSignatures'),
		addTimestamp: operation('security.addTimestamp'),
		removePassword: operation('security.removePassword'),
		removeSignatures: operation('security.removeSignatures'),
		redactAreas: operation('security.redactAreas'),
		sign: operation('security.sign'),
		describeCertificate: operation('security.describeCertificate'),
		redactText: operation('security.redactText'),
		addPassword: operation('security.addPassword'),
		checkAccessibility: operation('security.checkAccessibility'),
	},
	pdfs: {
		sanitize: operation('pdfs.sanitize'),
		getDetails: operation('pdfs.getDetails'),
		addWatermark: operation('pdfs.addWatermark'),
		updateMetadata: operation('pdfs.updateMetadata'),
		clearMetadata: operation('pdfs.clearMetadata'),
		getJavascript: operation('pdfs.getJavascript'),
		applyScannerEffect: operation('pdfs.applyScannerEffect'),
		changeColors: operation('pdfs.changeColors'),
		repair: operation('pdfs.repair'),
		recognizeText: operation('pdfs.recognizeText'),
		flattenToImages: operation('pdfs.flattenToImages'),
		embedFonts: operation('pdfs.embedFonts'),
		decompress: operation('pdfs.decompress'),
		compress: operation('pdfs.compress'),
		rename: operation('pdfs.rename'),
		addStamp: operation('pdfs.addStamp'),
		addImage: operation('pdfs.addImage'),
		addComments: operation('pdfs.addComments'),
		removeImages: operation('pdfs.removeImages'),
		getBookmarks: operation('pdfs.getBookmarks'),
		setBookmarks: operation('pdfs.setBookmarks'),
		containsText: operation('pdfs.containsText'),
		containsImage: operation('pdfs.containsImage'),
		getSecurity: operation('pdfs.getSecurity'),
		getPageSizes: operation('pdfs.getPageSizes'),
		getBasicInfo: operation('pdfs.getBasicInfo'),
		getAnnotations: operation('pdfs.getAnnotations'),
	},
	forms: {
		unlock: operation('forms.unlock'),
		flatten: operation('forms.flatten'),
		changeFields: operation('forms.changeFields'),
		fill: operation('forms.fill'),
		list: operation('forms.list'),
		listPositions: operation('forms.listPositions'),
		toExcel: operation('forms.toExcel'),
		toCsv: operation('forms.toCsv'),
		removeFields: operation('forms.removeFields'),
		addFields: operation('forms.addFields'),
	},
	attachments: {
		rename: operation('attachments.rename'),
		list: operation('attachments.list'),
		flattenPortfolio: operation('attachments.flattenPortfolio'),
		extract: operation('attachments.extract'),
		extractAll: operation('attachments.extractAll'),
		remove: operation('attachments.remove'),
		createPortfolio: operation('attachments.createPortfolio'),
		add: operation('attachments.add'),
	},
	pages: {
		removeBlanks: operation('pages.removeBlanks'),
		splitAtDividers: operation('pages.splitAtDividers'),
		rotateSome: operation('pages.rotateSome'),
		straighten: operation('pages.straighten'),
		checkRotation: operation('pages.checkRotation'),
		addNumbers: operation('pages.addNumbers'),
		splitIntoSections: operation('pages.splitIntoSections'),
		splitByBookmarks: operation('pages.splitByBookmarks'),
		split: operation('pages.split'),
		splitForPoster: operation('pages.splitForPoster'),
		splitEvenly: operation('pages.splitEvenly'),
		splitBySize: operation('pages.splitBySize'),
		scale: operation('pages.scale'),
		rotate: operation('pages.rotate'),
		remove: operation('pages.remove'),
		arrange: operation('pages.arrange'),
		reorder: operation('pages.reorder'),
		toSinglePage: operation('pages.toSinglePage'),
		overlay: operation('pages.overlay'),
		combineOnSheet: operation('pages.combineOnSheet'),
		merge: operation('pages.merge'),
		crop: operation('pages.crop'),
		makeBooklet: operation('pages.makeBooklet'),
	},
	images: {
		extract: operation('images.extract'),
		extractPhotos: operation('images.extractPhotos'),
	},
	convert: {
		svgToPdf: operation('convert.svgToPdf'),
		toXml: operation('convert.toXml'),
		tablesToExcel: operation('convert.tablesToExcel'),
		toWord: operation('convert.toWord'),
		toAccessiblePdf: operation('convert.toAccessiblePdf'),
		toText: operation('convert.toText'),
		toPresentation: operation('convert.toPresentation'),
		toArchivePdf: operation('convert.toArchivePdf'),
		toMarkdown: operation('convert.toMarkdown'),
		toImages: operation('convert.toImages'),
		toHtml: operation('convert.toHtml'),
		toEbook: operation('convert.toEbook'),
		tablesToCsv: operation('convert.tablesToCsv'),
		toComicBook: operation('convert.toComicBook'),
		markdownToPdf: operation('convert.markdownToPdf'),
		imagesToPdf: operation('convert.imagesToPdf'),
		htmlToPdf: operation('convert.htmlToPdf'),
		officeToPdf: operation('convert.officeToPdf'),
		emailToPdf: operation('convert.emailToPdf'),
		ebookToPdf: operation('convert.ebookToPdf'),
		cbzToPdf: operation('convert.cbzToPdf'),
		cbrToPdf: operation('convert.cbrToPdf'),
	},
	server: {
		listOcrLanguages: operation('server.listOcrLanguages'),
		getCertificate: operation('server.getCertificate'),
		getStatus: operation('server.getStatus'),
	},
	account: { get: operation('account.get') },
};
