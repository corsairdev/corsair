import {
	ClientFolderEntity,
	LeadEntity,
	ProspectingListEntity,
	TeamEntity,
	UserEntity,
} from './database';

export const NocrmSchema = {
	version: '1.0.0',
	entities: {
		leads: LeadEntity,
		clientFolders: ClientFolderEntity,
		prospectingLists: ProspectingListEntity,
		teams: TeamEntity,
		users: UserEntity,
	},
} as const;
