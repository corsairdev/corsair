import type { Route } from '../transport';

// https://docs.mindee.com/integrations/api-reference
export const routes = {
	'documents.extract': {
		method: 'POST',
		path: '/v2/products/extraction/enqueue',
		body: 'multipart',
		files: ['file'],
		own: true,
		riskLevel: 'destructive',
		description:
			'Read the fields of a document, such as the totals of an invoice, with an extraction model. Uses credits for each page, and cannot be stopped. Use beyond the plan is billed on top. Without an answer from Mindee, look under Insights there first, since sending a file again can cost again. It takes a few seconds: ask jobs.get until status is Processed, then read results.getExtraction with the id at the end of result_url.',
	},
	'documents.classify': {
		method: 'POST',
		path: '/v2/products/classification/enqueue',
		body: 'multipart',
		files: ['file'],
		own: true,
		riskLevel: 'destructive',
		description:
			'Tell what kind of document a file is, with a classification model. Pages that go on to a chained extraction model cost credits of extraction instead. Uses credits for each page, and cannot be stopped. Use beyond the plan is billed on top. Without an answer from Mindee, look under Insights there first, since sending a file again can cost again. It takes a few seconds: ask jobs.get until status is Processed, then read results.getClassification with the id at the end of result_url.',
	},
	'documents.crop': {
		method: 'POST',
		path: '/v2/products/crop/enqueue',
		body: 'multipart',
		files: ['file'],
		own: true,
		riskLevel: 'destructive',
		description:
			'Find the separate documents on a photo or scan, with a crop model. When the model or chained_model_id runs an extraction model on the crops, each crop costs a page of extraction as well: 37 receipts on 23 pages cost 37 pages more. Uses credits for each page, and cannot be stopped. Use beyond the plan is billed on top. Without an answer from Mindee, look under Insights there first, since sending a file again can cost again. It takes a few seconds: ask jobs.get until status is Processed, then read results.getCrops with the id at the end of result_url.',
	},
	'documents.split': {
		method: 'POST',
		path: '/v2/products/split/enqueue',
		body: 'multipart',
		files: ['file'],
		own: true,
		riskLevel: 'destructive',
		description:
			'Find where each document starts and ends in a file with several of them, with a split model. Pages that go on to a chained extraction model cost credits of extraction instead. Uses credits for each page, and cannot be stopped. Use beyond the plan is billed on top. Without an answer from Mindee, look under Insights there first, since sending a file again can cost again. It takes a few seconds: ask jobs.get until status is Processed, then read results.getSplits with the id at the end of result_url.',
	},
	'documents.readText': {
		method: 'POST',
		path: '/v2/products/ocr/enqueue',
		body: 'multipart',
		files: ['file'],
		own: true,
		riskLevel: 'destructive',
		description:
			'Read all words of a document and their place, with an OCR model. Uses credits for each page, and cannot be stopped. Use beyond the plan is billed on top. Without an answer from Mindee, look under Insights there first, since sending a file again can cost again. It takes a few seconds: ask jobs.get until status is Processed, then read results.getText with the id at the end of result_url.',
	},
	'documents.verifyIdentity': {
		method: 'POST',
		path: '/v2/products/id_verification/enqueue',
		body: 'multipart',
		files: ['files'],
		own: true,
		riskLevel: 'destructive',
		description:
			'Check a photo of an identity document for signs of fraud, with an ID verification model. Only for people who know and agree. Uses credits for each page, and cannot be stopped. Use beyond the plan is billed on top. Without an answer from Mindee, look under Insights there first, since sending a file again can cost again. It takes a few seconds: ask jobs.get until status is Processed, then read results.getIdentity with the id at the end of result_url.',
	},
	'jobs.get': {
		method: 'GET',
		path: '/v2/jobs/{job_id}',
		own: true,
		riskLevel: 'read',
		description:
			'Get the state of a file that was sent: Processing, Processed or Failed. Wait 3 seconds before the first call and a second between calls. result_url ends with the id of the result.',
	},
	'results.getExtraction': {
		method: 'GET',
		path: '/v2/products/extraction/results/{inference_id}',
		own: true,
		riskLevel: 'read',
		description:
			'Get the fields read by documents.extract. Each has a value, items or fields. Results are deleted after 1 to 24 hours, as the model is set, or at once after this call or a webhook when it is set to delete them once fetched. So keep what you need.',
	},
	'results.getClassification': {
		method: 'GET',
		path: '/v2/products/classification/results/{inference_id}',
		own: true,
		riskLevel: 'read',
		description:
			'Get the kind of document found by documents.classify. Results are deleted after 1 to 24 hours, as the model is set, or at once after this call or a webhook when it is set to delete them once fetched. So keep what you need.',
	},
	'results.getCrops': {
		method: 'GET',
		path: '/v2/products/crop/results/{inference_id}',
		own: true,
		riskLevel: 'read',
		description:
			'Get the documents found by documents.crop, with their place on the page. Results are deleted after 1 to 24 hours, as the model is set, or at once after this call or a webhook when it is set to delete them once fetched. So keep what you need.',
	},
	'results.getSplits': {
		method: 'GET',
		path: '/v2/products/split/results/{inference_id}',
		own: true,
		riskLevel: 'read',
		description:
			'Get the page ranges found by documents.split. Page numbers start at 0. Results are deleted after 1 to 24 hours, as the model is set, or at once after this call or a webhook when it is set to delete them once fetched. So keep what you need.',
	},
	'results.getText': {
		method: 'GET',
		path: '/v2/products/ocr/results/{inference_id}',
		own: true,
		riskLevel: 'read',
		description:
			'Get the text and words read by documents.readText. Results are deleted after 1 to 24 hours, as the model is set, or at once after this call or a webhook when it is set to delete them once fetched. So keep what you need.',
	},
	'results.getIdentity': {
		method: 'GET',
		path: '/v2/products/id_verification/results/{inference_id}',
		own: true,
		riskLevel: 'read',
		description:
			'Get the checks made by documents.verifyIdentity. is_accepted is a hint: read the triggered checks before deciding about a person. Results are deleted after 1 to 24 hours, as the model is set, or at once after this call or a webhook when it is set to delete them once fetched. So keep what you need.',
	},
	'models.list': {
		method: 'GET',
		path: '/v2/search/models',
		query: ['name', 'model_type', 'page', 'per_page'],
		own: true,
		riskLevel: 'read',
		description:
			'List the models of the organization, with their webhooks. Only the host of a webhook address is shown, as the rest can hold a token.',
	},
	'ragDocuments.list': {
		method: 'GET',
		path: '/v2/search/rag-documents',
		query: ['model_id', 'filename', 'page', 'per_page'],
		own: true,
		riskLevel: 'read',
		description:
			'List the example documents of an extraction model. Extractions with rag use the active ones.',
	},
	'ragDocuments.get': {
		method: 'GET',
		path: '/v2/products/extraction/rag-documents/{document_id}',
		own: true,
		riskLevel: 'read',
		description:
			'Get an example document with its annotation, the right value of each field.',
	},
	'ragDocuments.update': {
		method: 'PATCH',
		path: '/v2/products/extraction/rag-documents/{document_id}',
		body: 'json',
		own: true,
		riskLevel: 'destructive',
		description:
			'Change the annotation of an example document, or switch it between Draft and Active. Later extractions with rag follow the active ones. Activating needs at least one selected field and takes a while, see status in ragDocuments.get.',
	},
	'ragDocuments.delete': {
		method: 'DELETE',
		path: '/v2/products/extraction/rag-documents/{document_id}',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete an example document. Later extractions no longer use it.',
	},
	'ragDocuments.upload': {
		method: 'POST',
		path: '/v2/products/extraction/rag-documents',
		body: 'multipart',
		files: ['file'],
		own: true,
		riskLevel: 'write',
		description:
			'Add an example document to an extraction model. Mindee reads it within seconds, and it stays a draft that changes nothing until ragDocuments.update activates it.',
	},
} as const satisfies Record<string, Route>;
