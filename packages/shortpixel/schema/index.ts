import { ShortpixelDomainEntity } from './database';

export const ShortpixelSchema = {
	version: '1.0.0',
	entities: { domains: ShortpixelDomainEntity },
} as const;
