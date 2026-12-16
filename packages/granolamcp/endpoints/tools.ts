import { logEventFromContext } from 'corsair/core';
import type { GranolaMcpContext, GranolaMcpEndpoints } from '..';
import { callGranolaMcpTool } from '../client';
import { safeEventPayload } from '../safe-event';
import type { GranolaMcpEndpointInputs, GranolaMcpToolResult } from './types';
import {
	GranolaMcpEndpointInputSchemas,
	GranolaMcpEndpointOutputSchemas,
	GranolaMcpToolNames,
} from './types';

// Every operation is one Granola MCP tool: validate the input, call the tool,
// validate the CallToolResult envelope, record the event.
function toolEndpoint<K extends keyof GranolaMcpEndpoints>(
	operation: K,
): GranolaMcpEndpoints[K] {
	const endpoint = async (
		ctx: GranolaMcpContext,
		input: GranolaMcpEndpointInputs[K],
	): Promise<GranolaMcpToolResult> => {
		const parsed = GranolaMcpEndpointInputSchemas[operation].parse(input);
		const result = await callGranolaMcpTool(
			ctx.key,
			GranolaMcpToolNames[operation],
			parsed,
		);
		const output = GranolaMcpEndpointOutputSchemas[operation].parse(result);
		await logEventFromContext(
			ctx,
			`granolamcp.${operation}`,
			safeEventPayload(parsed),
			'completed',
		);
		return output;
	};
	return endpoint as GranolaMcpEndpoints[K];
}

export const meetingsList = toolEndpoint('meetings.list');
export const meetingsSearch = toolEndpoint('meetings.search');
export const meetingsGet = toolEndpoint('meetings.get');
export const meetingsQuery = toolEndpoint('meetings.query');
export const meetingsGetTranscript = toolEndpoint('meetings.getTranscript');
export const meetingsGetAttachment = toolEndpoint('meetings.getAttachment');
export const meetingsGenerateSummary = toolEndpoint('meetings.generateSummary');
export const meetingsUpdateTitle = toolEndpoint('meetings.updateTitle');
export const meetingsUpdatePrivateNotes = toolEndpoint(
	'meetings.updatePrivateNotes',
);
export const meetingsUpdateSummary = toolEndpoint('meetings.updateSummary');
export const meetingsCreateFromTranscript = toolEndpoint(
	'meetings.createFromTranscript',
);
export const transcriptsSearch = toolEndpoint('transcripts.search');
export const foldersList = toolEndpoint('folders.list');
export const foldersCreate = toolEndpoint('folders.create');
export const foldersUpdate = toolEndpoint('folders.update');
export const foldersAddNote = toolEndpoint('folders.addNote');
export const foldersRemoveNote = toolEndpoint('folders.removeNote');
export const templatesList = toolEndpoint('templates.list');
export const accountGetInfo = toolEndpoint('account.getInfo');
export const accountGetAgentBrief = toolEndpoint('account.getAgentBrief');
