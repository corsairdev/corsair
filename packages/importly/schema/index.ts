import { databaseEntities } from './database';

export const ImportlySchema = {
	version: '1.0.0',
	entities: databaseEntities,
} as const;

export {
	databaseEntities,
	ImportlyBalance,
	ImportlyBasicMetadata,
	ImportlyBasicMetadataStatus,
	ImportlyCollection,
	ImportlyCollectionItem,
	ImportlyCollectionStatus,
	ImportlyDownloadOptions,
	ImportlyErrorPayload,
	ImportlyImportResult,
	ImportlyImportStatus,
	ImportlyImportTranscript,
	ImportlyJobStatusValue,
	ImportlyMetadata,
	ImportlyMetadataStatus,
	ImportlyQueuedJob,
	ImportlyS3Location,
	ImportlyTranscript,
	ImportlyTranscriptionStatus,
	ImportlyTranscriptSegment,
} from './database';
