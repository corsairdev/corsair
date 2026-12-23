import {
	pageContentUpdated,
	pageCreated,
	pageDeleted,
	pageMoved,
	pagePropertiesUpdated,
	pageUndeleted,
} from './pages';
import { verification } from './verification';

export const NotionWebhooks = {
	verification,
	pageCreated,
	pageContentUpdated,
	pagePropertiesUpdated,
	pageDeleted,
	pageMoved,
	pageUndeleted,
};

export * from './types';
