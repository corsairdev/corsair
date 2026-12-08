export const chartmogulAccountFields = [] as const;
export type ChartMogulAuthOptions = object;
export type ChartMogulStoredKeys = object;

export function resolveChartMogulTarget(ctx: { key: string }, _host?: string) {
	const encoded = Buffer.from(`${ctx.key}:`).toString('base64');
	return {
		base: 'https://api.chartmogul.com',
		headers: { Authorization: `Basic ${encoded}` },
		query: {},
		secrets: [encoded],
	};
}
