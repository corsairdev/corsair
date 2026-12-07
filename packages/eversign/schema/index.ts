import { BusinessEntity, DocumentEntity } from './database';

export const EversignSchema = {
	version: '1.0.0',
	entities: { documents: DocumentEntity, businesses: BusinessEntity },
} as const;
