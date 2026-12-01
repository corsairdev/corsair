import { z } from 'zod';
import { MxLookupEntity } from '../schema/database';

export const MxResultSchema = z.object({ lookups: z.array(MxLookupEntity) });
export type MxResult = z.infer<typeof MxResultSchema>;

export const UsageGetInputSchema = z.object({});
export const MonitorStatusInputSchema = z.object({
	command: z.string().min(1).optional(),
	name: z.string().min(1).optional(),
	tag: z.string().min(1).optional(),
});
export const LookupInputSchema = z.object({
	argument: z.string().min(1),
	port: z.string().min(1).optional(),
});

export const EndpointInputSchemas = {
	'usage.get': UsageGetInputSchema,
	'monitor.status': MonitorStatusInputSchema,
	'lookup.http': LookupInputSchema,
	'lookup.bimi': LookupInputSchema,
	'lookup.blacklist': LookupInputSchema,
	'lookup.dkim': LookupInputSchema,
	'lookup.dmarc': LookupInputSchema,
	'lookup.dns': LookupInputSchema,
	'lookup.mtaSts': LookupInputSchema,
	'lookup.mx': LookupInputSchema,
	'lookup.spf': LookupInputSchema,
	'lookup.ping': LookupInputSchema,
	'lookup.smtp': LookupInputSchema,
} as const;

export const EndpointOutputSchemas = {
	'usage.get': MxResultSchema,
	'monitor.status': MxResultSchema,
	'lookup.http': MxResultSchema,
	'lookup.bimi': MxResultSchema,
	'lookup.blacklist': MxResultSchema,
	'lookup.dkim': MxResultSchema,
	'lookup.dmarc': MxResultSchema,
	'lookup.dns': MxResultSchema,
	'lookup.mtaSts': MxResultSchema,
	'lookup.mx': MxResultSchema,
	'lookup.spf': MxResultSchema,
	'lookup.ping': MxResultSchema,
	'lookup.smtp': MxResultSchema,
} as const;
