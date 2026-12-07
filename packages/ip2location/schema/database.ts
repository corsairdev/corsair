import { z } from 'zod';

/**
 * The latest lookup saved for an address. Only the fields every plan returns
 * are kept; the rest of the record is returned to the caller but not stored.
 * Fields stay optional because a bulk record carries no `ip` of its own and
 * the key is the address that was submitted.
 */
export const Ip2locationLookupEntity = z.object({
	ip: z.string().min(1),
	country_code: z.string().optional(),
	country_name: z.string().optional(),
	region_name: z.string().optional(),
	city_name: z.string().optional(),
	latitude: z.number().optional(),
	longitude: z.number().optional(),
	zip_code: z.string().optional(),
	time_zone: z.string().optional(),
	asn: z.string().optional(),
	as: z.string().optional(),
	is_proxy: z.boolean().optional(),
});

export type Ip2locationLookupEntity = z.infer<typeof Ip2locationLookupEntity>;
