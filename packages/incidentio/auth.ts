export const incidentioAccountFields = [] as const;

export type IncidentIOAuthOptions = Record<never, never>;
export type IncidentIOStoredKeys = Record<never, never>;

export function resolveIncidentIOTarget(
	ctx: {
		key: string;
		options: IncidentIOAuthOptions;
		keys?: IncidentIOStoredKeys;
	},
	_host?: string,
) {
	return {
		base: 'https://api.incident.io',
		headers: { Authorization: `Bearer ${ctx.key}` },
		query: {},
		secrets: [ctx.key],
	};
}

export function checkIncidentIOStoredPairing(
	_options: IncidentIOAuthOptions,
	_keys?: IncidentIOStoredKeys,
) {}
