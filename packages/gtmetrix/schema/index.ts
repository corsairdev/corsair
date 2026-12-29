import {
	GtmetrixPageEntity,
	GtmetrixReportEntity,
	GtmetrixTagEntity,
	GtmetrixTestEntity,
} from './database';

export const GtmetrixSchema = {
	version: '1.0.0',
	entities: {
		tests: GtmetrixTestEntity,
		reports: GtmetrixReportEntity,
		pages: GtmetrixPageEntity,
		tags: GtmetrixTagEntity,
	},
} as const;
