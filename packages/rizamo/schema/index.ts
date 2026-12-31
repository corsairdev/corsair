import { RizamoAccount, RizamoPost, RizamoProfile } from './database';

export const RizamoSchema = {
	version: '1.0.0',
	entities: {
		profiles: RizamoProfile,
		accounts: RizamoAccount,
		posts: RizamoPost,
	},
} as const;

export * from './database';
