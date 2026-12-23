import {
	createDialMyCallsEndpoint,
	encodePathId,
	paginationHeader,
} from './shared';
import {
	DialMyCallsEndpointInputSchemas as inputs,
	DialMyCallsEndpointOutputSchemas as outputs,
} from './types';

export const create = createDialMyCallsEndpoint(
	'dialmycalls.texts.create',
	inputs.createText,
	outputs.createText,
	(input) => ({
		method: 'POST',
		path: '/service/text',
		body: input,
	}),
);
export const get = createDialMyCallsEndpoint(
	'dialmycalls.texts.get',
	inputs.getText,
	outputs.getText,
	(input) => ({
		method: 'GET',
		path: `/service/text/${encodePathId(input.textId)}`,
	}),
);
export const cancel = createDialMyCallsEndpoint(
	'dialmycalls.texts.cancel',
	inputs.cancelText,
	outputs.cancelText,
	(input) => ({
		method: 'DELETE',
		path: `/service/text/${encodePathId(input.textId)}`,
	}),
);
export const listRecipients = createDialMyCallsEndpoint(
	'dialmycalls.texts.listRecipients',
	inputs.listTextRecipients,
	outputs.listTextRecipients,
	(input) => ({
		method: 'GET',
		path: `/service/text/${encodePathId(input.textId)}/recipients`,
		headers: paginationHeader(input.range),
	}),
);
export const list = createDialMyCallsEndpoint(
	'dialmycalls.texts.list',
	inputs.listTexts,
	outputs.listTexts,
	(input) => ({
		method: 'GET',
		path: '/service/texts',
		headers: paginationHeader(input.range),
	}),
);
export const getIncoming = createDialMyCallsEndpoint(
	'dialmycalls.texts.getIncoming',
	inputs.getIncomingText,
	outputs.getIncomingText,
	(input) => ({
		method: 'GET',
		path: `/incoming/text/${encodePathId(input.textId)}`,
	}),
);
export const deleteIncoming = createDialMyCallsEndpoint(
	'dialmycalls.texts.deleteIncoming',
	inputs.deleteIncomingText,
	outputs.deleteIncomingText,
	(input) => ({
		method: 'DELETE',
		path: `/incoming/text/${encodePathId(input.textId)}`,
	}),
);
export const listIncoming = createDialMyCallsEndpoint(
	'dialmycalls.texts.listIncoming',
	inputs.listIncomingTexts,
	outputs.listIncomingTexts,
	(input) => ({
		method: 'GET',
		path: '/incoming/texts',
		headers: paginationHeader(input.range),
	}),
);
export const listShortcodes = createDialMyCallsEndpoint(
	'dialmycalls.texts.listShortcodes',
	inputs.listShortcodes,
	outputs.listShortcodes,
	(input) => ({
		method: 'GET',
		path: '/shortcodes',
		headers: paginationHeader(input.range),
	}),
);

export const Texts = {
	create,
	get,
	cancel,
	listRecipients,
	list,
	getIncoming,
	deleteIncoming,
	listIncoming,
	listShortcodes,
};
