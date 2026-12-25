import { FileInputSchema } from 'corsair/http';
import { z } from 'zod';

/** One part of a path: refuses what would leave the part, such as a slash or "..". */
const segment = z
	.union([z.string().min(1), z.number()])
	.refine(
		(value) =>
			!/^\.{1,2}$|[\\/%?#;\s\u0000-\u001f\u007f]|\[set\]/i.test(String(value)),
		'Not a valid id',
	);
/** Ids are accepted as text or as a number, so one read from a reply works as it is. */
const id = z.union([z.string().min(1), z.number()]);
// Replies: a number or text is accepted where the API documents either, so a loose field never hides a result.
const text = z.union([z.string(), z.number()]);
const count = z.union([z.number(), z.string()]);
const flag = z.union([z.boolean(), z.number(), z.string()]);
// Values read from the document: which fields there are depends on the model.
const open = z.json();
// One entry for each field of the model.
const map = z.record(z.string(), z.json());
// A result is paid for, and Mindee can have deleted it once it is read.
// So one odd field in it must not hide the rest.
const reading = z.looseObject({
	inference: z.looseObject({ id: z.string(), result: map }),
});

const simpleFieldAnnotationConfigurationInput = z.strictObject({
	value: z
		.union([z.boolean(), z.number().int(), z.number(), z.string()])
		.nullable()
		.describe('Annotated value for a simple (non-nested) field.'),
	selected: z
		.boolean()
		.describe(
			'When true, use the RAG information for the final result. When false, use the Data Schema information.',
		),
	guidelines: z
		.string()
		.nullable()
		.optional()
		.describe('Guidelines or instructions for processing this field.'),
});
const simpleFieldAnnotationInput = z.strictObject({
	value: z
		.union([z.boolean(), z.number().int(), z.number(), z.string()])
		.nullable()
		.describe('Annotated value for a simple (non-nested) field.'),
});
const listSubfieldAnnotationInput = z.strictObject({
	items: z
		.array(simpleFieldAnnotationInput)
		.describe('List of annotated values for a repeated simple subfield.'),
});
const objectFieldAnnotationConfigurationInput = z.strictObject({
	fields: z
		.record(
			z.string(),
			z.union([simpleFieldAnnotationInput, listSubfieldAnnotationInput]),
		)
		.describe(
			'Mapping of subfield names to their annotations for an object field.',
		),
	selected: z
		.boolean()
		.describe(
			'When true, use the RAG information for the final result. When false, use the Data Schema information.',
		),
	guidelines: z
		.string()
		.nullable()
		.optional()
		.describe('Guidelines or instructions for processing this field.'),
});
const objectFieldAnnotationInput = z.strictObject({
	fields: z
		.record(
			z.string(),
			z.union([simpleFieldAnnotationInput, listSubfieldAnnotationInput]),
		)
		.describe(
			'Mapping of subfield names to their annotations for an object field.',
		),
});
const listFieldAnnotationConfigurationInput = z.strictObject({
	items: z
		.union([
			z.array(simpleFieldAnnotationInput),
			z.array(objectFieldAnnotationInput),
		])
		.describe(
			'Annotations for each item in a list field (all items share the same shape).',
		),
	selected: z
		.boolean()
		.describe(
			'When true, use the RAG information for the final result. When false, use the Data Schema information.',
		),
	guidelines: z
		.string()
		.nullable()
		.optional()
		.describe('Guidelines or instructions for processing this field.'),
});
const ragAnnotationConfigurationInput = z.strictObject({
	fields: z
		.record(
			z.string(),
			z.union([
				simpleFieldAnnotationConfigurationInput,
				objectFieldAnnotationConfigurationInput,
				listFieldAnnotationConfigurationInput,
			]),
		)
		.describe(
			'A dictionary of field names and their corresponding configured field types.',
		),
});
const errorItemReply = z.looseObject({
	pointer: text.nullish(),
	detail: text.nullish(),
});
const errorResponseReply = z.looseObject({
	detail: text.nullish(),
	title: text.nullish(),
	code: text.nullish(),
	status: count.nullish(),
	errors: z.array(errorItemReply).nullish(),
});
const webhookResponseReply = z.looseObject({
	id: id.nullish(),
	created_at: text.nullish(),
	status: text.nullish(),
	error: errorResponseReply.nullish(),
	attempts_count: count.nullish(),
});
const jobReply = z.looseObject({
	id: id.nullish(),
	model_id: id.nullish(),
	filename: text.nullish(),
	alias: text.nullish(),
	created_at: text.nullish(),
	completed_at: text.nullish(),
	status: text.nullish(),
	polling_url: text.nullish(),
	result_url: text.nullish(),
	webhooks: z.array(webhookResponseReply).nullish(),
	error: errorResponseReply.nullish(),
});
const baseJobReply = z.looseObject({ id: id.nullish() });
const inferenceModelReply = z.looseObject({ id: id.nullish() });
const inferenceFileReply = z.looseObject({
	name: text.nullish(),
	alias: text.nullish(),
	page_count: count.nullish(),
	mime_type: text.nullish(),
});
const fieldLocationReply = z.looseObject({
	polygon: z.array(z.array(open)).nullish(),
	page: count.nullish(),
});
const simpleFieldResultReply = z.looseObject({
	locations: z.array(fieldLocationReply).nullish(),
	confidence: text.nullish(),
	value: z.union([flag, count, text]).nullish(),
});
const listSubfieldResultReply = z.looseObject({
	items: z.array(simpleFieldResultReply).nullish(),
	confidence: text.nullish(),
});
const objectFieldResultReply = z.looseObject({
	locations: z.array(fieldLocationReply).nullish(),
	confidence: text.nullish(),
	fields: z
		.record(
			z.string(),
			z.union([simpleFieldResultReply, listSubfieldResultReply]),
		)
		.nullish(),
});
const listFieldResultReply = z.looseObject({
	items: z
		.union([z.array(simpleFieldResultReply), z.array(objectFieldResultReply)])
		.nullish(),
	confidence: text.nullish(),
});
const rawTextPageReply = z.looseObject({ content: text.nullish() });
const rawTextReply = z.looseObject({
	pages: z.array(rawTextPageReply).nullish(),
});
const ragReply = z.looseObject({ retrieved_document_id: id.nullish() });
const postprocessingErrorReply = z.looseObject({
	detail: text.nullish(),
	title: text.nullish(),
	code: text.nullish(),
});
const singleValueFieldReply = z.looseObject({
	value: z
		.union([
			flag,
			count,
			text,
			z.array(
				z
					.union([
						flag,
						count,
						text,
						z.array(
							z
								.union([
									flag,
									count,
									text,
									z.array(open.nullable()),
									z.record(z.string(), open),
								])
								.nullable(),
						),
						z.record(
							z.string(),
							z.union([
								flag,
								count,
								text,
								z.array(open.nullable()),
								z.record(z.string(), open),
							]),
						),
					])
					.nullable(),
			),
			z.record(
				z.string(),
				z.union([
					flag,
					count,
					text,
					z.array(
						z
							.union([
								flag,
								count,
								text,
								z.array(open.nullable()),
								z.record(z.string(), open),
							])
							.nullable(),
					),
					z.record(
						z.string(),
						z.union([
							flag,
							count,
							text,
							z.array(open.nullable()),
							z.record(z.string(), open),
						]),
					),
				]),
			),
		])
		.nullish(),
	error: postprocessingErrorReply.nullish(),
});
const objectFieldReply = z.looseObject({
	fields: z
		.record(
			z.string(),
			z.union([
				flag,
				count,
				text,
				z.array(
					z
						.union([
							flag,
							count,
							text,
							z.array(open.nullable()),
							z.record(z.string(), open),
						])
						.nullable(),
				),
				z.record(
					z.string(),
					z.union([
						flag,
						count,
						text,
						z.array(open.nullable()),
						z.record(z.string(), open),
					]),
				),
			]),
		)
		.nullish(),
	error: postprocessingErrorReply.nullish(),
});
const valueItemReply = z.looseObject({
	value: z
		.union([
			flag,
			count,
			text,
			z.array(
				z
					.union([
						flag,
						count,
						text,
						z.array(
							z
								.union([
									flag,
									count,
									text,
									z.array(open.nullable()),
									z.record(z.string(), open),
								])
								.nullable(),
						),
						z.record(
							z.string(),
							z.union([
								flag,
								count,
								text,
								z.array(open.nullable()),
								z.record(z.string(), open),
							]),
						),
					])
					.nullable(),
			),
			z.record(
				z.string(),
				z.union([
					flag,
					count,
					text,
					z.array(
						z
							.union([
								flag,
								count,
								text,
								z.array(open.nullable()),
								z.record(z.string(), open),
							])
							.nullable(),
					),
					z.record(
						z.string(),
						z.union([
							flag,
							count,
							text,
							z.array(open.nullable()),
							z.record(z.string(), open),
						]),
					),
				]),
			),
		])
		.nullish(),
});
const objectItemReply = z.looseObject({
	fields: z
		.record(
			z.string(),
			z.union([
				flag,
				count,
				text,
				z.array(
					z
						.union([
							flag,
							count,
							text,
							z.array(open.nullable()),
							z.record(z.string(), open),
						])
						.nullable(),
				),
				z.record(
					z.string(),
					z.union([
						flag,
						count,
						text,
						z.array(open.nullable()),
						z.record(z.string(), open),
					]),
				),
			]),
		)
		.nullish(),
});
const listOfFieldReply = z.looseObject({
	items: z.array(z.union([valueItemReply, objectItemReply])).nullish(),
	error: postprocessingErrorReply.nullish(),
});
const extractionResultReply = z.looseObject({
	fields: z
		.record(
			z.string(),
			z.union([
				simpleFieldResultReply,
				objectFieldResultReply,
				listFieldResultReply,
			]),
		)
		.nullish(),
	raw_text: rawTextReply.nullish(),
	rag: ragReply.nullish(),
	computed_fields: z
		.record(
			z.string(),
			z.union([singleValueFieldReply, objectFieldReply, listOfFieldReply]),
		)
		.nullish(),
});
const dataSchemaOptionReply = z.looseObject({ replace: flag.nullish() });
const modelOptionsReply = z.looseObject({
	raw_text: flag.nullish(),
	polygon: flag.nullish(),
	confidence: flag.nullish(),
	rag: flag.nullish(),
	text_context: flag.nullish(),
	data_schema: dataSchemaOptionReply.nullish(),
});
const extractionInferenceReply = z.looseObject({
	id: id.nullish(),
	job: baseJobReply.nullish(),
	model: inferenceModelReply.nullish(),
	file: inferenceFileReply.nullish(),
	result: extractionResultReply.nullish(),
	active_options: modelOptionsReply.nullish(),
});
const extractionResponseReply = z.looseObject({
	inference: extractionInferenceReply.nullish(),
});
const classificationClassifierReply = z.looseObject({
	document_type: text.nullish(),
	extraction_response: extractionResponseReply.nullish(),
});
const classificationResultReply = z.looseObject({
	classification: classificationClassifierReply.nullish(),
});
const classificationInferenceReply = z.looseObject({
	id: id.nullish(),
	job: baseJobReply.nullish(),
	model: inferenceModelReply.nullish(),
	file: inferenceFileReply.nullish(),
	result: classificationResultReply.nullish(),
});
const cropItemReply = z.looseObject({
	object_type: text.nullish(),
	location: fieldLocationReply.nullish(),
	extraction_response: extractionResponseReply.nullish(),
});
const cropResultReply = z.looseObject({
	crops: z.array(cropItemReply).nullish(),
});
const cropInferenceReply = z.looseObject({
	id: id.nullish(),
	job: baseJobReply.nullish(),
	model: inferenceModelReply.nullish(),
	file: inferenceFileReply.nullish(),
	result: cropResultReply.nullish(),
});
const splitRangeReply = z.looseObject({
	page_range: z.array(count).nullish(),
	document_type: text.nullish(),
	extraction_response: extractionResponseReply.nullish(),
});
const splitResultReply = z.looseObject({
	splits: z.array(splitRangeReply).nullish(),
});
const splitInferenceReply = z.looseObject({
	id: id.nullish(),
	job: baseJobReply.nullish(),
	model: inferenceModelReply.nullish(),
	file: inferenceFileReply.nullish(),
	result: splitResultReply.nullish(),
});
const wordOcrReply = z.looseObject({
	content: text.nullish(),
	polygon: z.array(z.array(open)).nullish(),
});
const pageOcrReply = z.looseObject({
	words: z.array(wordOcrReply).nullish(),
	content: text.nullish(),
});
const ocrresultReply = z.looseObject({
	pages: z.array(pageOcrReply).nullish(),
});
const ocrinferenceReply = z.looseObject({
	id: id.nullish(),
	job: baseJobReply.nullish(),
	model: inferenceModelReply.nullish(),
	file: inferenceFileReply.nullish(),
	result: ocrresultReply.nullish(),
});
const checkDetailReply = z.looseObject({
	name: text.nullish(),
	value: z.union([text, count, flag]).nullish(),
});
const checkResultReply = z.looseObject({
	name: text.nullish(),
	code: text.nullish(),
	is_triggered: flag.nullish(),
	severity: text.nullish(),
	details: z.array(checkDetailReply).nullish(),
});
const idverificationExtractionInferenceReply = z.looseObject({
	file: inferenceFileReply.nullish(),
	result: extractionResultReply.nullish(),
});
const idverificationExtractionResponseReply = z.looseObject({
	inference: idverificationExtractionInferenceReply.nullish(),
});
const idverificationResponseExtractionReply = z.looseObject({
	location: fieldLocationReply.nullish(),
	extraction_response: idverificationExtractionResponseReply.nullish(),
});
const idverificationResponseResultReply = z.looseObject({
	checks: z.array(checkResultReply).nullish(),
	extractions: z.array(idverificationResponseExtractionReply).nullish(),
	is_accepted: flag.nullish(),
});
const idverificationInferenceReply = z.looseObject({
	id: id.nullish(),
	job: baseJobReply.nullish(),
	model: inferenceModelReply.nullish(),
	files: z.array(inferenceFileReply).nullish(),
	result: idverificationResponseResultReply.nullish(),
});
const modelWebhookReply = z.looseObject({
	id: id.nullish(),
	name: text.nullish(),
	url: text.nullish(),
});
const organizationModelReply = z.looseObject({
	id: id.nullish(),
	name: text.nullish(),
	model_type: text.nullish(),
	webhooks: z.array(modelWebhookReply).nullish(),
});
const publicPaginationMetadataReply = z.looseObject({
	per_page: count.nullish(),
	page: count.nullish(),
	total_items: count.nullish(),
	total_pages: count.nullish(),
});
const publicRagresponseReply = z.looseObject({
	id: id.nullish(),
	model_id: id.nullish(),
	filename: text.nullish(),
	created_at: text.nullish(),
	total_matches: count.nullish(),
	last_match_at: text.nullish(),
	status: text.nullish(),
});
const simpleFieldAnnotationConfigurationReply = z.looseObject({
	value: z.union([flag, count, text]).nullish(),
	selected: flag.nullish(),
	guidelines: text.nullish(),
});
const simpleFieldAnnotationReply = z.looseObject({
	value: z.union([flag, count, text]).nullish(),
});
const listSubfieldAnnotationReply = z.looseObject({
	items: z.array(simpleFieldAnnotationReply).nullish(),
});
const objectFieldAnnotationConfigurationReply = z.looseObject({
	fields: z
		.record(
			z.string(),
			z.union([simpleFieldAnnotationReply, listSubfieldAnnotationReply]),
		)
		.nullish(),
	selected: flag.nullish(),
	guidelines: text.nullish(),
});
const objectFieldAnnotationReply = z.looseObject({
	fields: z
		.record(
			z.string(),
			z.union([simpleFieldAnnotationReply, listSubfieldAnnotationReply]),
		)
		.nullish(),
});
const listFieldAnnotationConfigurationReply = z.looseObject({
	items: z
		.union([
			z.array(simpleFieldAnnotationReply),
			z.array(objectFieldAnnotationReply),
		])
		.nullish(),
	selected: flag.nullish(),
	guidelines: text.nullish(),
});
const ragAnnotationConfigurationReply = z.looseObject({
	fields: z
		.record(
			z.string(),
			z.union([
				simpleFieldAnnotationConfigurationReply,
				objectFieldAnnotationConfigurationReply,
				listFieldAnnotationConfigurationReply,
			]),
		)
		.nullish(),
});

export const mindeeEndpointInputSchemas = {
	'documents.extract': z.strictObject({
		model_id: id.describe(
			'Id of the model, from models.list. Its model_type has to fit this operation.',
		),
		file: FileInputSchema.describe(
			'The file: a PDF without a password, or a JPEG, PNG, WebP, TIFF or HEIC picture, up to 50 MB here. Trial accounts take up to 10 pages.',
		),
		alias: z
			.string()
			.optional()
			.describe(
				'Your own name for this file. It comes back with the job and the result.',
			),
		webhook_ids: z
			.array(id)
			.min(1)
			.optional()
			.describe(
				'Ids of webhooks to send the result to, from models.list. The whole result goes to that address, personal data included.',
			),
		replace_fields: z
			.strictObject({
				fields: z
					.array(
						z.strictObject({
							title: z.string(),
							name: z.string(),
							is_array: z.boolean(),
							unique_values: z.boolean().optional(),
							description: z.string(),
							guidelines: z.string().nullable().optional(),
							classification_values: z.array(z.string()).optional(),
							type: z.enum([
								'string',
								'number',
								'date',
								'boolean',
								'classification',
								'nested_object',
								'object_detection',
								'barcode',
							]),
							item_span_pages: z.boolean().optional(),
							nested_fields: z
								.array(
									z.strictObject({
										title: z.string(),
										name: z.string(),
										is_array: z.boolean(),
										unique_values: z.boolean().optional(),
										description: z.string(),
										guidelines: z.string().nullable().optional(),
										classification_values: z.array(z.string()).optional(),
										type: z.enum([
											'string',
											'number',
											'date',
											'boolean',
											'classification',
										]),
									}),
								)
								.optional(),
						}),
					)
					.min(1)
					.describe('At least one.'),
			})
			.optional()
			.describe(
				'Fields to look for in this file only, in place of the ones of the model.',
			),
		raw_text: z
			.boolean()
			.optional()
			.describe(
				'Also return the whole text of the document. Left out, the setting of the model counts.',
			),
		polygon: z
			.boolean()
			.optional()
			.describe(
				'Also return where on the page each value is. Left out, the setting of the model counts.',
			),
		confidence: z
			.boolean()
			.optional()
			.describe(
				'Also return how sure each value is. Left out, the setting of the model counts.',
			),
		rag: z
			.boolean()
			.optional()
			.describe(
				'Use the active example documents of the model, see ragDocuments.list. Left out, the setting of the model counts.',
			),
		text_context: z
			.string()
			.optional()
			.describe(
				'Hints for this file, such as: this is a receipt from a grocery store.',
			),
	}),
	'documents.classify': z.strictObject({
		model_id: id.describe(
			'Id of the model, from models.list. Its model_type has to fit this operation.',
		),
		file: FileInputSchema.describe(
			'The file: a PDF without a password, or a JPEG, PNG, WebP, TIFF or HEIC picture, up to 50 MB here. Trial accounts take up to 10 pages.',
		),
		alias: z
			.string()
			.optional()
			.describe(
				'Your own name for this file. It comes back with the job and the result.',
			),
		webhook_ids: z
			.array(id)
			.min(1)
			.optional()
			.describe(
				'Ids of webhooks to send the result to, from models.list. The whole result goes to that address, personal data included.',
			),
		replace_classes: z
			.strictObject({
				classification_values: z
					.array(
						z.strictObject({
							name: z.string(),
							guidelines: z.string().nullable().optional(),
							chained_model_id: id.nullable().optional(),
						}),
					)
					.min(1)
					.describe('At least one.'),
			})
			.optional()
			.describe(
				'Kinds of document for this file only, in place of the ones of the model. chained_model_id names an extraction model to run on each.',
			),
		extraction_text_context: z
			.string()
			.optional()
			.describe(
				'Hints for the extraction model that runs after this one, such as what the documents are about.',
			),
	}),
	'documents.crop': z.strictObject({
		model_id: id.describe(
			'Id of the model, from models.list. Its model_type has to fit this operation.',
		),
		file: FileInputSchema.describe(
			'The file: a PDF without a password, or a JPEG, PNG, WebP, TIFF or HEIC picture, up to 50 MB here. Trial accounts take up to 10 pages.',
		),
		alias: z
			.string()
			.optional()
			.describe(
				'Your own name for this file. It comes back with the job and the result.',
			),
		webhook_ids: z
			.array(id)
			.min(1)
			.optional()
			.describe(
				'Ids of webhooks to send the result to, from models.list. The whole result goes to that address, personal data included.',
			),
		replace_classes: z
			.strictObject({
				classification_values: z
					.array(
						z.strictObject({
							name: z.string(),
							guidelines: z.string().nullable().optional(),
							chained_model_id: id.nullable().optional(),
						}),
					)
					.min(1)
					.describe('At least one.'),
			})
			.optional()
			.describe(
				'Kinds of document for this file only, in place of the ones of the model. chained_model_id names an extraction model to run on each.',
			),
		extraction_text_context: z
			.string()
			.optional()
			.describe(
				'Hints for the extraction model that runs after this one, such as what the documents are about.',
			),
	}),
	'documents.split': z.strictObject({
		model_id: id.describe(
			'Id of the model, from models.list. Its model_type has to fit this operation.',
		),
		file: FileInputSchema.describe(
			'The file: a PDF without a password, or a JPEG, PNG, WebP, TIFF or HEIC picture, up to 50 MB here. Trial accounts take up to 10 pages.',
		),
		alias: z
			.string()
			.optional()
			.describe(
				'Your own name for this file. It comes back with the job and the result.',
			),
		webhook_ids: z
			.array(id)
			.min(1)
			.optional()
			.describe(
				'Ids of webhooks to send the result to, from models.list. The whole result goes to that address, personal data included.',
			),
		replace_classes: z
			.strictObject({
				classification_values: z
					.array(
						z.strictObject({
							name: z.string(),
							guidelines: z.string().nullable().optional(),
							chained_model_id: id.nullable().optional(),
						}),
					)
					.min(1)
					.describe('At least one.'),
			})
			.optional()
			.describe(
				'Kinds of document for this file only, in place of the ones of the model. chained_model_id names an extraction model to run on each.',
			),
		extraction_text_context: z
			.string()
			.optional()
			.describe(
				'Hints for the extraction model that runs after this one, such as what the documents are about.',
			),
	}),
	'documents.readText': z.strictObject({
		model_id: id.describe(
			'Id of the model, from models.list. Its model_type has to fit this operation.',
		),
		file: FileInputSchema.describe(
			'The file: a PDF without a password, or a JPEG, PNG, WebP, TIFF or HEIC picture, up to 50 MB here. Trial accounts take up to 10 pages.',
		),
		alias: z
			.string()
			.optional()
			.describe(
				'Your own name for this file. It comes back with the job and the result.',
			),
		webhook_ids: z
			.array(id)
			.min(1)
			.optional()
			.describe(
				'Ids of webhooks to send the result to, from models.list. The whole result goes to that address, personal data included.',
			),
	}),
	'documents.verifyIdentity': z.strictObject({
		model_id: id.describe(
			'Id of the model, from models.list. Its model_type has to fit this operation.',
		),
		files: z
			.array(FileInputSchema)
			.min(1)
			.max(2)
			.describe(
				'Both sides of the document, in one file or two, with at most 6 pages.',
			),
		alias: z
			.string()
			.optional()
			.describe(
				'Your own name for this file. It comes back with the job and the result.',
			),
		webhook_ids: z
			.array(id)
			.min(1)
			.optional()
			.describe(
				'Ids of webhooks to send the result to, from models.list. The whole result goes to that address, personal data included.',
			),
		declarative_data: z
			.strictObject({
				given_names: z
					.string()
					.max(200)
					.optional()
					.describe(
						'Given names (first names) of the holder, compared according to the settings of the FRD_007 check.',
					),
				surnames: z
					.string()
					.max(200)
					.optional()
					.describe(
						'Family name of the holder: matches the birth name or the customary name printed on the document, according to the settings of the FRD_007 check.',
					),
				customary_name: z
					.string()
					.max(200)
					.optional()
					.describe(
						'Customary (usage) name of the holder, when printed apart from the birth name.',
					),
				date_of_birth: z.iso
					.date()
					.optional()
					.describe('Date of birth, formatted YYYY-MM-DD.'),
				place_of_birth: z
					.string()
					.max(200)
					.optional()
					.describe('Place of birth.'),
				sex: z
					.enum(['F', 'M', 'X'])
					.optional()
					.describe('Sex of the holder: F, M or X.'),
				nationality: z
					.string()
					.optional()
					.describe(
						'Nationality, as an uppercase ISO 3166-1 alpha-2 code (an alpha-3 code is still accepted), compared with the country of the nationality printed on the document.',
					),
				id_number: z
					.string()
					.max(200)
					.optional()
					.describe(
						'Document number, compared without spaces, dashes or case.',
					),
				date_of_issue: z.iso
					.date()
					.optional()
					.describe('Date of issue, formatted YYYY-MM-DD.'),
				date_of_expiry: z.iso
					.date()
					.optional()
					.describe('Date of expiry, formatted YYYY-MM-DD.'),
				authority: z
					.string()
					.max(200)
					.optional()
					.describe('Issuing authority.'),
			})
			.optional()
			.describe(
				'What the person says about themselves. Each value is compared with the document.',
			),
	}),
	'jobs.get': z.strictObject({
		job_id: segment.describe('job.id of the reply that took the file.'),
	}),
	'results.getExtraction': z.strictObject({
		inference_id: segment.describe(
			'Id of the result: the last part of result_url in jobs.get.',
		),
	}),
	'results.getClassification': z.strictObject({
		inference_id: segment.describe(
			'Id of the result: the last part of result_url in jobs.get.',
		),
	}),
	'results.getCrops': z.strictObject({
		inference_id: segment.describe(
			'Id of the result: the last part of result_url in jobs.get.',
		),
	}),
	'results.getSplits': z.strictObject({
		inference_id: segment.describe(
			'Id of the result: the last part of result_url in jobs.get.',
		),
	}),
	'results.getText': z.strictObject({
		inference_id: segment.describe(
			'Id of the result: the last part of result_url in jobs.get.',
		),
	}),
	'results.getIdentity': z.strictObject({
		inference_id: segment.describe(
			'Id of the result: the last part of result_url in jobs.get.',
		),
	}),
	'models.list': z.strictObject({
		name: z.string().optional().describe('Part of the name.'),
		model_type: z
			.enum([
				'extraction',
				'classification',
				'crop',
				'split',
				'ocr',
				'id_verification',
			])
			.optional(),
		page: z.number().int().min(1).optional().describe('Page number, from 1.'),
		per_page: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('How many a page, 50 without it.'),
	}),
	'ragDocuments.list': z.strictObject({
		model_id: id.describe('Id of the extraction model, from models.list.'),
		filename: z.string().optional().describe('Part of the file name.'),
		page: z.number().int().min(1).optional().describe('Page number, from 1.'),
		per_page: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('How many a page, 50 without it.'),
	}),
	'ragDocuments.get': z.strictObject({
		document_id: segment.describe(
			'Id of the example document, from ragDocuments.list.',
		),
	}),
	'ragDocuments.update': z
		.strictObject({
			document_id: segment.describe(
				'Id of the example document, from ragDocuments.list.',
			),
			annotation: ragAnnotationConfigurationInput
				.optional()
				.describe(
					'The right values, as ragDocuments.get shows them. All annotation data must be updated in a single call, so give every field of the document. selected decides whether a field is used for later extractions.',
				),
			status: z.enum(['Draft', 'Active']).optional(),
		})
		.refine(
			(v) => v.annotation !== undefined || v.status !== undefined,
			'Give annotation or status',
		)
		.refine(
			(v) => !v.annotation || Object.keys(v.annotation.fields).length > 0,
			'Give the fields of the annotation',
		),
	'ragDocuments.delete': z.strictObject({
		document_id: segment.describe(
			'Id of the example document, from ragDocuments.list.',
		),
	}),
	'ragDocuments.upload': z.strictObject({
		model_id: id.describe('Id of the extraction model, from models.list.'),
		file: FileInputSchema.describe('The example document.'),
	}),
};

export const mindeeEndpointOutputSchemas = {
	'documents.extract': z.looseObject({ job: jobReply }),
	'documents.classify': z.looseObject({ job: jobReply }),
	'documents.crop': z.looseObject({ job: jobReply }),
	'documents.split': z.looseObject({ job: jobReply }),
	'documents.readText': z.looseObject({ job: jobReply }),
	'documents.verifyIdentity': z.looseObject({ job: jobReply }),
	'jobs.get': z.looseObject({ job: jobReply }),
	'results.getExtraction': z
		.union([z.looseObject({ inference: extractionInferenceReply }), reading])
		.refine((reply) => reading.safeParse(reply).success),
	'results.getClassification': z
		.union([
			z.looseObject({ inference: classificationInferenceReply }),
			reading,
		])
		.refine((reply) => reading.safeParse(reply).success),
	'results.getCrops': z
		.union([z.looseObject({ inference: cropInferenceReply }), reading])
		.refine((reply) => reading.safeParse(reply).success),
	'results.getSplits': z
		.union([z.looseObject({ inference: splitInferenceReply }), reading])
		.refine((reply) => reading.safeParse(reply).success),
	'results.getText': z
		.union([z.looseObject({ inference: ocrinferenceReply }), reading])
		.refine((reply) => reading.safeParse(reply).success),
	'results.getIdentity': z
		.union([
			z.looseObject({ inference: idverificationInferenceReply }),
			reading,
		])
		.refine((reply) => reading.safeParse(reply).success),
	'models.list': z.looseObject({
		models: z.array(organizationModelReply),
		pagination: publicPaginationMetadataReply.nullish(),
	}),
	'ragDocuments.list': z.looseObject({
		rag_documents: z.array(publicRagresponseReply),
		pagination: publicPaginationMetadataReply.nullish(),
	}),
	'ragDocuments.get': z.looseObject({
		id: id,
		model_id: id.nullish(),
		filename: text.nullish(),
		created_at: text.nullish(),
		total_matches: count.nullish(),
		last_match_at: text.nullish(),
		status: text.nullish(),
		annotation: ragAnnotationConfigurationReply.nullish(),
	}),
	'ragDocuments.update': z.looseObject({
		id: id,
		model_id: id.nullish(),
		filename: text.nullish(),
		created_at: text.nullish(),
		total_matches: count.nullish(),
		last_match_at: text.nullish(),
		status: text.nullish(),
		annotation: ragAnnotationConfigurationReply.nullish(),
	}),
	'ragDocuments.delete': z.null(),
	'ragDocuments.upload': z.looseObject({
		id: id,
		model_id: id.nullish(),
		filename: text.nullish(),
		created_at: text.nullish(),
		total_matches: count.nullish(),
		last_match_at: text.nullish(),
		status: text.nullish(),
		annotation: ragAnnotationConfigurationReply.nullish(),
	}),
};
