import { MxLookupEntity, MxMonitorEntity } from './database';

export const MxtoolboxSchema = {
	version: '1.0.0',
	entities: { lookups: MxLookupEntity, monitors: MxMonitorEntity },
} as const;
