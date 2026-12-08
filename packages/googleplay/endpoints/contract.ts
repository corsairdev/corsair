import type { GooglePlayEndpointInputs, OperationId } from './types';

export function validateRequest(
	id: OperationId,
	args: Record<string, unknown>,
) {
	if (id !== 'edits.tracks.update' && id !== 'edits.tracks.patch') return;
	const { body } = args as GooglePlayEndpointInputs['edits.tracks.update'];
	for (const release of body.releases ?? []) {
		const { status, userFraction } = release;
		if (
			userFraction !== undefined &&
			status !== undefined &&
			status !== 'inProgress' &&
			status !== 'halted'
		) {
			throw new Error(
				`Invalid input for Google operation ${id}: a rollout fraction requires inProgress or halted status`,
			);
		}
	}
}
