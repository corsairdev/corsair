import { z } from 'zod';

/**
 * The latest lookup saved for an address. Only the fields every plan returns
 * are kept; the rest of the record is returned to the caller but not stored.
 * Fields stay optional because a bulk record carries no `ip` of its own and
 * the key is the address that was submitted. Location fields are nullable:
 * reserved, private and loopback addresses come back with those set to null.
 */
export const Ip2locationLookupEntity = z.object({
	ip: z.string().min(1),
	country_code: z.string().nullable().optional(),
	country_name: z.string().nullable().optional(),
	region_name: z.string().nullable().optional(),
	city_name: z.string().nullable().optional(),
	latitude: z.number().nullable().optional(),
	longitude: z.number().nullable().optional(),
	zip_code: z.string().nullable().optional(),
	time_zone: z.string().nullable().optional(),
	asn: z.string().nullable().optional(),
	as: z.string().nullable().optional(),
	is_proxy: z.boolean().optional(),
});

export type Ip2locationLookupEntity = z.infer<typeof Ip2locationLookupEntity>;
