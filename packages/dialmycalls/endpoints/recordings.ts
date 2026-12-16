import {
	createDialMyCallsEndpoint,
	encodePathId,
	paginationHeader,
} from './shared';
import {
	DialMyCallsEndpointInputSchemas as inputs,
	DialMyCallsEndpointOutputSchemas as outputs,
} from './types';

export const createTts = createDialMyCallsEndpoint(
	'dialmycalls.recordings.createTts',
	inputs.createRecordingTts,
	outputs.createRecordingTts,
	(input) => ({
		method: 'POST',
		path: '/recording/tts',
		body: input,
	}),
);
export const createFromUrl = createDialMyCallsEndpoint(
	'dialmycalls.recordings.createFromUrl',
	inputs.createRecordingUrl,
	outputs.createRecordingUrl,
	(input) => ({
		method: 'POST',
		path: '/recording/url',
		body: input,
	}),
);
export const createByPhone = createDialMyCallsEndpoint(
	'dialmycalls.recordings.createByPhone',
	inputs.createRecordingPhone,
	outputs.createRecordingPhone,
	(input) => ({
		method: 'POST',
		path: '/recording/phone',
		body: input,
	}),
);
export const get = createDialMyCallsEndpoint(
	'dialmycalls.recordings.get',
	inputs.getRecording,
	outputs.getRecording,
	(input) => ({
		method: 'GET',
		path: `/recording/${encodePathId(input.recordingId)}`,
	}),
);
export const update = createDialMyCallsEndpoint(
	'dialmycalls.recordings.update',
	inputs.updateRecording,
	outputs.updateRecording,
	(input) => ({
		method: 'PUT',
		path: `/recording/${encodePathId(input.recordingId)}`,
		body: { name: input.name },
	}),
);
export const remove = createDialMyCallsEndpoint(
	'dialmycalls.recordings.delete',
	inputs.deleteRecording,
	outputs.deleteRecording,
	(input) => ({
		method: 'DELETE',
		path: `/recording/${encodePathId(input.recordingId)}`,
	}),
);
export const list = createDialMyCallsEndpoint(
	'dialmycalls.recordings.list',
	inputs.listRecordings,
	outputs.listRecordings,
	(input) => ({
		method: 'GET',
		path: '/recordings',
		headers: paginationHeader(input.range),
	}),
);

export const Recordings = {
	createTts,
	createFromUrl,
	createByPhone,
	get,
	update,
	delete: remove,
	list,
};
