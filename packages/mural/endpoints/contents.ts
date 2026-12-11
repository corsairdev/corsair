import { createMuralEndpoint } from './operation';
import { MuralEndpointInputSchemas, MuralEndpointOutputSchemas } from './types';

export const Contents = {
	createAsset: createMuralEndpoint(
		'createAsset',
		MuralEndpointInputSchemas.createAsset,
		MuralEndpointOutputSchemas.createAsset,
	),
	getMuralTags: createMuralEndpoint(
		'getMuralTags',
		MuralEndpointInputSchemas.getMuralTags,
		MuralEndpointOutputSchemas.getMuralTags,
	),
	startPrivateMode: createMuralEndpoint(
		'startPrivateMode',
		MuralEndpointInputSchemas.startPrivateMode,
		MuralEndpointOutputSchemas.startPrivateMode,
	),
	createMuralTag: createMuralEndpoint(
		'createMuralTag',
		MuralEndpointInputSchemas.createMuralTag,
		MuralEndpointOutputSchemas.createMuralTag,
	),
	getPrivateMode: createMuralEndpoint(
		'getPrivateMode',
		MuralEndpointInputSchemas.getPrivateMode,
		MuralEndpointOutputSchemas.getPrivateMode,
	),
	getTagById: createMuralEndpoint(
		'getTagById',
		MuralEndpointInputSchemas.getTagById,
		MuralEndpointOutputSchemas.getTagById,
	),
	stopPrivateMode: createMuralEndpoint(
		'stopPrivateMode',
		MuralEndpointInputSchemas.stopPrivateMode,
		MuralEndpointOutputSchemas.stopPrivateMode,
	),
	updateTagById: createMuralEndpoint(
		'updateTagById',
		MuralEndpointInputSchemas.updateTagById,
		MuralEndpointOutputSchemas.updateTagById,
	),
	deleteTagById: createMuralEndpoint(
		'deleteTagById',
		MuralEndpointInputSchemas.deleteTagById,
		MuralEndpointOutputSchemas.deleteTagById,
	),
	getMuralVotingSessions: createMuralEndpoint(
		'getMuralVotingSessions',
		MuralEndpointInputSchemas.getMuralVotingSessions,
		MuralEndpointOutputSchemas.getMuralVotingSessions,
	),
	getMuralTimer: createMuralEndpoint(
		'getMuralTimer',
		MuralEndpointInputSchemas.getMuralTimer,
		MuralEndpointOutputSchemas.getMuralTimer,
	),
	getMuralVotingSessionById: createMuralEndpoint(
		'getMuralVotingSessionById',
		MuralEndpointInputSchemas.getMuralVotingSessionById,
		MuralEndpointOutputSchemas.getMuralVotingSessionById,
	),
	startMuralTimer: createMuralEndpoint(
		'startMuralTimer',
		MuralEndpointInputSchemas.startMuralTimer,
		MuralEndpointOutputSchemas.startMuralTimer,
	),
	getMuralVotingSessionResults: createMuralEndpoint(
		'getMuralVotingSessionResults',
		MuralEndpointInputSchemas.getMuralVotingSessionResults,
		MuralEndpointOutputSchemas.getMuralVotingSessionResults,
	),
	stopMuralTimer: createMuralEndpoint(
		'stopMuralTimer',
		MuralEndpointInputSchemas.stopMuralTimer,
		MuralEndpointOutputSchemas.stopMuralTimer,
	),
	getMuralWidgets: createMuralEndpoint(
		'getMuralWidgets',
		MuralEndpointInputSchemas.getMuralWidgets,
		MuralEndpointOutputSchemas.getMuralWidgets,
	),
	updateMuralTimer: createMuralEndpoint(
		'updateMuralTimer',
		MuralEndpointInputSchemas.updateMuralTimer,
		MuralEndpointOutputSchemas.updateMuralTimer,
	),
	getMuralFileWidgets: createMuralEndpoint(
		'getMuralFileWidgets',
		MuralEndpointInputSchemas.getMuralFileWidgets,
		MuralEndpointOutputSchemas.getMuralFileWidgets,
	),
	getMuralWidget: createMuralEndpoint(
		'getMuralWidget',
		MuralEndpointInputSchemas.getMuralWidget,
		MuralEndpointOutputSchemas.getMuralWidget,
	),
	deleteWidgetById: createMuralEndpoint(
		'deleteWidgetById',
		MuralEndpointInputSchemas.deleteWidgetById,
		MuralEndpointOutputSchemas.deleteWidgetById,
	),
	createArea: createMuralEndpoint(
		'createArea',
		MuralEndpointInputSchemas.createArea,
		MuralEndpointOutputSchemas.createArea,
	),
	updateArea: createMuralEndpoint(
		'updateArea',
		MuralEndpointInputSchemas.updateArea,
		MuralEndpointOutputSchemas.updateArea,
	),
	createArrow: createMuralEndpoint(
		'createArrow',
		MuralEndpointInputSchemas.createArrow,
		MuralEndpointOutputSchemas.createArrow,
	),
	deleteMuralVotingSessionById: createMuralEndpoint(
		'deleteMuralVotingSessionById',
		MuralEndpointInputSchemas.deleteMuralVotingSessionById,
		MuralEndpointOutputSchemas.deleteMuralVotingSessionById,
	),
	updateArrow: createMuralEndpoint(
		'updateArrow',
		MuralEndpointInputSchemas.updateArrow,
		MuralEndpointOutputSchemas.updateArrow,
	),
	voteWidgetMuralVotingSession: createMuralEndpoint(
		'voteWidgetMuralVotingSession',
		MuralEndpointInputSchemas.voteWidgetMuralVotingSession,
		MuralEndpointOutputSchemas.voteWidgetMuralVotingSession,
	),
	createFile: createMuralEndpoint(
		'createFile',
		MuralEndpointInputSchemas.createFile,
		MuralEndpointOutputSchemas.createFile,
	),
	updateFile: createMuralEndpoint(
		'updateFile',
		MuralEndpointInputSchemas.updateFile,
		MuralEndpointOutputSchemas.updateFile,
	),
	startMuralVotingSession: createMuralEndpoint(
		'startMuralVotingSession',
		MuralEndpointInputSchemas.startMuralVotingSession,
		MuralEndpointOutputSchemas.startMuralVotingSession,
	),
	createImage: createMuralEndpoint(
		'createImage',
		MuralEndpointInputSchemas.createImage,
		MuralEndpointOutputSchemas.createImage,
	),
	endMuralVotingSession: createMuralEndpoint(
		'endMuralVotingSession',
		MuralEndpointInputSchemas.endMuralVotingSession,
		MuralEndpointOutputSchemas.endMuralVotingSession,
	),
	updateImage: createMuralEndpoint(
		'updateImage',
		MuralEndpointInputSchemas.updateImage,
		MuralEndpointOutputSchemas.updateImage,
	),
	createShapeWidget: createMuralEndpoint(
		'createShapeWidget',
		MuralEndpointInputSchemas.createShapeWidget,
		MuralEndpointOutputSchemas.createShapeWidget,
	),
	updateShapeWidget: createMuralEndpoint(
		'updateShapeWidget',
		MuralEndpointInputSchemas.updateShapeWidget,
		MuralEndpointOutputSchemas.updateShapeWidget,
	),
	createStickyNote: createMuralEndpoint(
		'createStickyNote',
		MuralEndpointInputSchemas.createStickyNote,
		MuralEndpointOutputSchemas.createStickyNote,
	),
	updateStickyNote: createMuralEndpoint(
		'updateStickyNote',
		MuralEndpointInputSchemas.updateStickyNote,
		MuralEndpointOutputSchemas.updateStickyNote,
	),
	createTable: createMuralEndpoint(
		'createTable',
		MuralEndpointInputSchemas.createTable,
		MuralEndpointOutputSchemas.createTable,
	),
	createTitle: createMuralEndpoint(
		'createTitle',
		MuralEndpointInputSchemas.createTitle,
		MuralEndpointOutputSchemas.createTitle,
	),
	updateTitle: createMuralEndpoint(
		'updateTitle',
		MuralEndpointInputSchemas.updateTitle,
		MuralEndpointOutputSchemas.updateTitle,
	),
	createTextbox: createMuralEndpoint(
		'createTextbox',
		MuralEndpointInputSchemas.createTextbox,
		MuralEndpointOutputSchemas.createTextbox,
	),
	updateTextbox: createMuralEndpoint(
		'updateTextbox',
		MuralEndpointInputSchemas.updateTextbox,
		MuralEndpointOutputSchemas.updateTextbox,
	),
	createComment: createMuralEndpoint(
		'createComment',
		MuralEndpointInputSchemas.createComment,
		MuralEndpointOutputSchemas.createComment,
	),
	updateComment: createMuralEndpoint(
		'updateComment',
		MuralEndpointInputSchemas.updateComment,
		MuralEndpointOutputSchemas.updateComment,
	),
} as const;
