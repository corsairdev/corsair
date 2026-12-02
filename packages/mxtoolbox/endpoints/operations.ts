import type { CorsairEndpoint } from 'corsair/core';
import { logEventFromContext } from 'corsair/core';
import type { z } from 'zod';
import { mxRequest, segment } from '../client';
import type { MxtoolboxContext } from '../context';
import { MxLookupEntity, MxMonitorEntity } from '../schema/database';
import type { LookupCommand, LookupResult, Monitor } from './types';
import {
	LookupArgumentInputSchema,
	LookupDkimInputSchema,
	LookupResultSchema,
	LookupRunInputSchema,
	LookupTcpInputSchema,
	MonitorListSchema,
	MonitorsGetInputSchema,
	MonitorsListInputSchema,
	TagListSchema,
	UsageGetInputSchema,
	UsageSchema,
} from './types';

const count = (value: unknown) => (Array.isArray(value) ? value.length : 0);
const text = (value: unknown) =>
	typeof value === 'string' && value.length > 0 ? value : undefined;

async function saveLookup(
	ctx: MxtoolboxContext,
	command: string,
	argument: string,
	port: string | undefined,
	result: LookupResult,
) {
	const table = ctx.database ? ctx.db?.lookups : undefined;
	if (!table) return;
	const row = MxLookupEntity.safeParse({
		// '#' never appears in a host, IP or dkim selector, so ids can't collide.
		id: port ? `${command}:${argument}#${port}` : `${command}:${argument}`,
		command,
		argument,
		port,
		failed: count(result.Failed),
		warnings: count(result.Warnings),
		passed: count(result.Passed),
		timeouts: count(result.Timeouts),
		timeRecorded: text(result.TimeRecorded),
	});
	if (!row.success) return;
	try {
		await table.upsertByEntityId(row.data.id, row.data);
	} catch {
		console.warn('Failed to save MXToolbox lookup');
	}
}

async function saveMonitors(ctx: MxtoolboxContext, monitors: Monitor[]) {
	const table = ctx.database ? ctx.db?.monitors : undefined;
	if (!table) return;
	for (const monitor of monitors) {
		const id = text(monitor.MonitorUID);
		if (!id) continue;
		const row = MxMonitorEntity.safeParse({
			id,
			name: text(monitor.Name),
			actionString: text(monitor.ActionString),
			lastTransition: text(monitor.LastTransition),
			failing: count(monitor.Failing),
			warnings: count(monitor.Warnings),
			tags: (monitor.Tags ?? [])
				.map((tag) => text(tag.Name))
				.filter((name): name is string => name !== undefined),
		});
		if (!row.success) continue;
		try {
			await table.upsertByEntityId(row.data.id, row.data);
		} catch {
			console.warn('Failed to save MXToolbox monitor');
		}
	}
}

async function runLookup(
	ctx: MxtoolboxContext,
	command: LookupCommand,
	argument: string,
	port: string | undefined,
): Promise<LookupResult> {
	const result = await mxRequest(
		ctx.key,
		`/api/v1/Lookup/${command}/`,
		{ argument, port },
		LookupResultSchema,
	);
	await saveLookup(ctx, command, argument, port, result);
	await logEventFromContext(
		ctx,
		`mxtoolbox.lookup.${command}`,
		{
			failed: count(result.Failed),
			warnings: count(result.Warnings),
			passed: count(result.Passed),
		},
		'completed',
	);
	return result;
}

type LookupEndpoint<Input extends z.ZodTypeAny> = CorsairEndpoint<
	MxtoolboxContext,
	z.infer<Input>,
	LookupResult
>;

/** An endpoint for one command that takes a domain or IP as `argument`. */
function lookupFor(
	command: LookupCommand,
): LookupEndpoint<typeof LookupArgumentInputSchema> {
	return async (ctx, input) => {
		const parsed = LookupArgumentInputSchema.parse(input);
		return runLookup(ctx, command, parsed.argument, parsed.port);
	};
}

export const lookupRun: LookupEndpoint<typeof LookupRunInputSchema> = async (
	ctx,
	input,
) => {
	const parsed = LookupRunInputSchema.parse(input);
	return runLookup(ctx, parsed.command, parsed.argument, parsed.port);
};

export const lookupA = lookupFor('a');
export const lookupAaaa = lookupFor('aaaa');
export const lookupArin = lookupFor('arin');
export const lookupAsn = lookupFor('asn');
export const lookupBimi = lookupFor('bimi');
export const lookupBlacklist = lookupFor('blacklist');
export const lookupDmarc = lookupFor('dmarc');
export const lookupDns = lookupFor('dns');
export const lookupHttp = lookupFor('http');
export const lookupHttps = lookupFor('https');
export const lookupMtaSts = lookupFor('mta-sts');
export const lookupMx = lookupFor('mx');
export const lookupPing = lookupFor('ping');
export const lookupPtr = lookupFor('ptr');
export const lookupSmtp = lookupFor('smtp');
export const lookupSoa = lookupFor('soa');
export const lookupSpf = lookupFor('spf');
export const lookupTlsrpt = lookupFor('tlsrpt');
export const lookupTrace = lookupFor('trace');
export const lookupTxt = lookupFor('txt');

export const lookupDkim: LookupEndpoint<typeof LookupDkimInputSchema> = async (
	ctx,
	input,
) => {
	const parsed = LookupDkimInputSchema.parse(input);
	return runLookup(
		ctx,
		'dkim',
		`${parsed.domain}:${parsed.selector}`,
		undefined,
	);
};

export const lookupTcp: LookupEndpoint<typeof LookupTcpInputSchema> = async (
	ctx,
	input,
) => {
	const parsed = LookupTcpInputSchema.parse(input);
	return runLookup(ctx, 'tcp', parsed.argument, parsed.port);
};

export const usageGet: CorsairEndpoint<
	MxtoolboxContext,
	z.infer<typeof UsageGetInputSchema>,
	z.infer<typeof UsageSchema>
> = async (ctx, input) => {
	UsageGetInputSchema.parse(input);
	const result = await mxRequest(ctx.key, '/api/v1/Usage', {}, UsageSchema);
	await logEventFromContext(ctx, 'mxtoolbox.usage.get', {}, 'completed');
	return result;
};

export const monitorsList: CorsairEndpoint<
	MxtoolboxContext,
	z.infer<typeof MonitorsListInputSchema>,
	z.infer<typeof MonitorListSchema>
> = async (ctx, input) => {
	const parsed = MonitorsListInputSchema.parse(input);
	const result = await mxRequest(
		ctx.key,
		'/api/v1/Monitor',
		{ command: parsed.command, name: parsed.name, tag: parsed.tag },
		MonitorListSchema,
	);
	await saveMonitors(ctx, result);
	await logEventFromContext(
		ctx,
		'mxtoolbox.monitors.list',
		{ count: result.length },
		'completed',
	);
	return result;
};

export const monitorsGet: CorsairEndpoint<
	MxtoolboxContext,
	z.infer<typeof MonitorsGetInputSchema>,
	z.infer<typeof MonitorListSchema>
> = async (ctx, input) => {
	const parsed = MonitorsGetInputSchema.parse(input);
	const result = await mxRequest(
		ctx.key,
		`/api/v1/Monitor/${segment(parsed.monitorUid)}`,
		{},
		MonitorListSchema,
	);
	await saveMonitors(ctx, result);
	await logEventFromContext(ctx, 'mxtoolbox.monitors.get', {}, 'completed');
	return result;
};

export const monitorsListTags: CorsairEndpoint<
	MxtoolboxContext,
	z.infer<typeof MonitorsGetInputSchema>,
	z.infer<typeof TagListSchema>
> = async (ctx, input) => {
	const parsed = MonitorsGetInputSchema.parse(input);
	const result = await mxRequest(
		ctx.key,
		`/api/v1/Monitor/${segment(parsed.monitorUid)}/Tag`,
		{},
		TagListSchema,
	);
	await logEventFromContext(
		ctx,
		'mxtoolbox.monitors.listTags',
		{ count: result.length },
		'completed',
	);
	return result;
};
