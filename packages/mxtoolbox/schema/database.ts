import { z } from 'zod';

/**
 * The latest result of one lookup, keyed by `command:argument`
 * (e.g. `mx:example.com`), plus `#port` when a port was sent
 * (e.g. `tcp:mail.example.com#25`). Only the counts and time are stored, not the check
 * details or transcript.
 */
export const MxLookupEntity = z.object({
	id: z.string().min(1),
	command: z.string(),
	argument: z.string(),
	port: z.string().optional(),
	failed: z.number().int().nonnegative(),
	warnings: z.number().int().nonnegative(),
	passed: z.number().int().nonnegative(),
	timeouts: z.number().int().nonnegative(),
	timeRecorded: z.string().optional(),
});
export type MxLookupEntity = z.infer<typeof MxLookupEntity>;

/** A monitor on the account, keyed by MonitorUID. */
export const MxMonitorEntity = z.object({
	id: z.string().min(1),
	name: z.string().optional(),
	actionString: z.string().optional(),
	lastTransition: z.string().optional(),
	failing: z.number().int().nonnegative(),
	warnings: z.number().int().nonnegative(),
	tags: z.array(z.string()),
});
export type MxMonitorEntity = z.infer<typeof MxMonitorEntity>;
