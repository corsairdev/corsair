import { muralOperationDefinitions } from './endpoints/operation';
import {
	MuralEndpointInputSchemas,
	MuralEndpointOutputSchemas,
} from './endpoints/types';

describe('Mural endpoint schemas', () => {
	it('registers input, output, and operation metadata for all documented routes', () => {
		const inputIds = Object.keys(MuralEndpointInputSchemas).sort();
		expect(inputIds).toHaveLength(87);
		expect(Object.keys(MuralEndpointOutputSchemas).sort()).toEqual(inputIds);
		expect(Object.keys(muralOperationDefinitions).sort()).toEqual(inputIds);
	});

	it('rejects undocumented top-level fields on every request schema', () => {
		for (const schema of Object.values(MuralEndpointInputSchemas)) {
			expect(
				schema.safeParse({ callbackUrl: 'https://mural.test/callback' })
					.success,
			).toBe(false);
		}
	});

	it('rejects non-JSON values for every documented response schema', () => {
		for (const schema of Object.values(MuralEndpointOutputSchemas)) {
			expect(schema.safeParse(Symbol('invalid response')).success).toBe(false);
		}
	});

	it('accepts documented nullable tag colors', () => {
		expect(
			MuralEndpointInputSchemas.updateTagById.safeParse({
				path: { muralId: 'mural-id', tagId: 'tag-id' },
				body: { backgroundColor: null },
			}).success,
		).toBe(true);
	});

	it('models 204 success responses as null', () => {
		expect(
			MuralEndpointOutputSchemas.deleteMuralById.safeParse(null).success,
		).toBe(true);
		expect(
			MuralEndpointOutputSchemas.sendRequestAccessToMural.safeParse(null)
				.success,
		).toBe(true);
		expect(
			MuralEndpointOutputSchemas.stopPrivateMode.safeParse(null).success,
		).toBe(true);
		expect(
			MuralEndpointOutputSchemas.deleteTagById.safeParse(null).success,
		).toBe(true);
		expect(
			MuralEndpointOutputSchemas.stopMuralTimer.safeParse(null).success,
		).toBe(true);
		expect(
			MuralEndpointOutputSchemas.deleteWidgetById.safeParse(null).success,
		).toBe(true);
		expect(
			MuralEndpointOutputSchemas.deleteMuralVotingSessionById.safeParse(null)
				.success,
		).toBe(true);
		expect(
			MuralEndpointOutputSchemas.voteWidgetMuralVotingSession.safeParse(null)
				.success,
		).toBe(true);
		expect(
			MuralEndpointOutputSchemas.endMuralVotingSession.safeParse(null).success,
		).toBe(true);
		expect(
			MuralEndpointOutputSchemas.updateMuralMemberPermissions.safeParse(null)
				.success,
		).toBe(true);
		expect(
			MuralEndpointOutputSchemas.updateRoomMemberPermissions.safeParse(null)
				.success,
		).toBe(true);
		expect(
			MuralEndpointOutputSchemas.deleteRoomById.safeParse(null).success,
		).toBe(true);
		expect(
			MuralEndpointOutputSchemas.deleteFolderById.safeParse(null).success,
		).toBe(true);
		expect(
			MuralEndpointOutputSchemas.deleteTemplateById.safeParse(null).success,
		).toBe(true);
	});
});
