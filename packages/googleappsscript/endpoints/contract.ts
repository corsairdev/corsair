import type { GoogleAppsScriptEndpointInputs, OperationId } from './types';

export function validateRequest(
	id: OperationId,
	args: Record<string, unknown>,
) {
	if (id !== 'projects.updateContent') return;
	const { body } =
		args as GoogleAppsScriptEndpointInputs['projects.updateContent'];
	if (
		!body.files?.some(
			(file) => file.name === 'appsscript' && file.type === 'JSON',
		)
	) {
		throw new Error(
			'Invalid input for Google operation projects.updateContent: body.files requires an appsscript JSON manifest',
		);
	}
}

export function validateResponse(id: OperationId, payload: unknown) {
	if (id !== 'scripts.run' || typeof payload !== 'object' || payload === null)
		return;
	const operation = payload as Record<string, unknown>;
	if (
		operation.done === true &&
		(typeof operation.response !== 'object' ||
			operation.response === null ||
			Array.isArray(operation.response))
	) {
		throw new Error(
			'Invalid response for Google operation scripts.run: completed execution lacks a response object',
		);
	}
}
