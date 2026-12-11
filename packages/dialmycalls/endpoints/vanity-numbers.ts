import {
	createDialMyCallsEndpoint,
	encodePathId,
	paginationHeader,
} from './shared';
import {
	DialMyCallsEndpointInputSchemas as inputs,
	DialMyCallsEndpointOutputSchemas as outputs,
} from './types';

export const get = createDialMyCallsEndpoint(
	'dialmycalls.vanityNumbers.get',
	inputs.getVanityNumber,
	outputs.getVanityNumber,
	(input) => ({
		method: 'GET',
		path: `/vanitynumber/${encodePathId(input.vanityNumberId)}`,
	}),
);
export const update = createDialMyCallsEndpoint(
	'dialmycalls.vanityNumbers.update',
	inputs.updateVanityNumber,
	outputs.updateVanityNumber,
	(input) => {
		const { vanityNumberId, ...body } = input;
		return {
			method: 'PUT',
			path: `/vanitynumber/${encodePathId(vanityNumberId)}`,
			body,
		};
	},
);
export const remove = createDialMyCallsEndpoint(
	'dialmycalls.vanityNumbers.delete',
	inputs.deleteVanityNumber,
	outputs.deleteVanityNumber,
	(input) => ({
		method: 'DELETE',
		path: `/vanitynumber/${encodePathId(input.vanityNumberId)}`,
	}),
);
export const list = createDialMyCallsEndpoint(
	'dialmycalls.vanityNumbers.list',
	inputs.listVanityNumbers,
	outputs.listVanityNumbers,
	(input) => ({
		method: 'GET',
		path: '/vanitynumbers',
		headers: paginationHeader(input.range),
	}),
);
export const listVoicemails = createDialMyCallsEndpoint(
	'dialmycalls.vanityNumbers.listVoicemails',
	inputs.listVanityVoicemails,
	outputs.listVanityVoicemails,
	(input) => ({
		method: 'GET',
		path: `/vanitynumber/${encodePathId(input.vanityNumberId)}/voicemails`,
		headers: paginationHeader(input.range),
	}),
);
export const getVoicemail = createDialMyCallsEndpoint(
	'dialmycalls.vanityNumbers.getVoicemail',
	inputs.getVanityVoicemail,
	outputs.getVanityVoicemail,
	(input) => ({
		method: 'GET',
		path: `/vanitynumber/${encodePathId(input.vanityNumberId)}/voicemail/${encodePathId(input.voicemailId)}`,
	}),
);
export const deleteVoicemail = createDialMyCallsEndpoint(
	'dialmycalls.vanityNumbers.deleteVoicemail',
	inputs.deleteVanityVoicemail,
	outputs.deleteVanityVoicemail,
	(input) => ({
		method: 'DELETE',
		path: `/vanitynumber/${encodePathId(input.vanityNumberId)}/voicemail/${encodePathId(input.voicemailId)}`,
	}),
);

export const VanityNumbers = {
	get,
	update,
	delete: remove,
	list,
	listVoicemails,
	getVoicemail,
	deleteVoicemail,
};
