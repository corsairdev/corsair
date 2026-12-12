import type { z } from 'zod';
import { endpointSchemas } from './catalog';
export const EndpointInputSchemas = {
	'meetings.downloadRecording':
		endpointSchemas['meetings.downloadRecording'].input,
	'meetings.list': endpointSchemas['meetings.list'].input,
	'meetings.get': endpointSchemas['meetings.get'].input,
	'meetings.delete': endpointSchemas['meetings.delete'].input,
	'meetings.getInsights': endpointSchemas['meetings.getInsights'].input,
	'meetings.getHighlights': endpointSchemas['meetings.getHighlights'].input,
	'meetings.getSummary': endpointSchemas['meetings.getSummary'].input,
	'meetings.getTranscript': endpointSchemas['meetings.getTranscript'].input,
	'teams.list': endpointSchemas['teams.list'].input,
	'teams.listMeetings': endpointSchemas['teams.listMeetings'].input,
	'recordings.submit': endpointSchemas['recordings.submit'].input,
};
export const EndpointOutputSchemas = {
	'meetings.downloadRecording':
		endpointSchemas['meetings.downloadRecording'].output,
	'meetings.list': endpointSchemas['meetings.list'].output,
	'meetings.get': endpointSchemas['meetings.get'].output,
	'meetings.delete': endpointSchemas['meetings.delete'].output,
	'meetings.getInsights': endpointSchemas['meetings.getInsights'].output,
	'meetings.getHighlights': endpointSchemas['meetings.getHighlights'].output,
	'meetings.getSummary': endpointSchemas['meetings.getSummary'].output,
	'meetings.getTranscript': endpointSchemas['meetings.getTranscript'].output,
	'teams.list': endpointSchemas['teams.list'].output,
	'teams.listMeetings': endpointSchemas['teams.listMeetings'].output,
	'recordings.submit': endpointSchemas['recordings.submit'].output,
};
export type MeetgeekOperationId = keyof typeof EndpointInputSchemas;
export type MeetgeekEndpointInputs = {
	[K in MeetgeekOperationId]: z.input<(typeof EndpointInputSchemas)[K]>;
};
export type MeetgeekEndpointOutputs = {
	[K in MeetgeekOperationId]: z.output<(typeof EndpointOutputSchemas)[K]>;
};
