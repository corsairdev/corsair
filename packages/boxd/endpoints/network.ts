import { z } from 'zod';
import { defineOperation, MachineIdInput, regionField } from './shared';

// ─────────────────────────────────────────────────────────────────────────────
// proxies: HTTPS routes <name>.<machine>.boxd.sh to a port in the machine
// ─────────────────────────────────────────────────────────────────────────────

const ProxySchema = z.object({
	name: z
		.string()
		.nullable()
		.describe("Route name; null for the machine's default route."),
	machineId: z.string(),
	machineName: z.string(),
	domain: z.string().describe('Host name the route answers on.'),
	url: z.string().describe('https:// URL of the route.'),
	port: z.number().describe('Port in the machine the route forwards to.'),
	portMode: z
		.string()
		.describe(
			'"locked" for a fixed port, "auto" when boxd follows the port the app listens on.',
		),
	isDefault: z.boolean(),
});

const proxyNameField = z
	.string()
	.min(1)
	.max(63)
	.regex(/^[a-z0-9]([a-z0-9-]*[a-z0-9])?$/)
	.describe(
		'Route name, a subdomain label: lowercase letters, digits and hyphens, not starting or ending with a hyphen.',
	);

const portField = z.number().int().min(1).max(65535);

type SdkProxy = {
	name: string | null;
	machineId: string;
	machineName: string;
	domain: string;
	port: number;
	portMode: string;
	isDefault: boolean;
};

function proxyToJson(proxy: SdkProxy): z.output<typeof ProxySchema> {
	return {
		name: proxy.name ?? null,
		machineId: proxy.machineId,
		machineName: proxy.machineName,
		domain: proxy.domain,
		url: `https://${proxy.domain}`,
		port: proxy.port,
		portMode: proxy.portMode,
		isDefault: proxy.isDefault,
	};
}

export const listProxies = defineOperation({
	group: 'proxies',
	name: 'list',
	description:
		"List a machine's HTTPS routes: its default route (https://<machine>.boxd.sh) and every named one, with the port each forwards to.",
	riskLevel: 'read',
	input: MachineIdInput,
	output: z.object({ proxies: z.array(ProxySchema) }),
	run: async (runtime, input) => ({
		proxies: (await runtime.client.machines.proxies.list(input.machineId)).map(
			proxyToJson,
		),
	}),
});

export const createProxy = defineOperation({
	group: 'proxies',
	name: 'create',
	description:
		'Publish a port of a machine on its own public HTTPS URL, https://<name>.<machine>.boxd.sh, e.g. an API next to the app on the default route. Anyone with the URL can reach it: unlike the default route, a named route has no bot protection, so webhooks and API clients get through. A new route answers once its TLS certificate is issued, about 15 seconds.',
	riskLevel: 'write',
	input: MachineIdInput.extend({
		name: proxyNameField,
		port: portField.describe('Port in the machine to forward to.'),
	}),
	output: ProxySchema.extend({
		machineName: z.string().nullable(),
		domain: z
			.string()
			.nullable()
			.describe(
				'null if the route was made but the listing did not show it yet.',
			),
		url: z.string().nullable(),
		portMode: z.string().nullable(),
	}),
	run: async (runtime, input) => {
		const created = await runtime.client.machines.proxies.create(
			input.machineId,
			input.name,
			input.port,
		);
		// create answers with the name and port only; the listing has the domain.
		const proxy = (
			await runtime.client.machines.proxies.list(input.machineId)
		).find((p) => p.name === created.name);
		if (proxy) return proxyToJson(proxy);
		// Made, but not listed yet: say what create answered and no more.
		return {
			name: created.name,
			machineId: input.machineId,
			machineName: null,
			domain: null,
			url: null,
			port: created.port,
			portMode: null,
			isDefault: false,
		};
	},
});

export const setProxyPort = defineOperation({
	group: 'proxies',
	name: 'setPort',
	description:
		'Point a route at another port in the machine. Without `name` it changes the default route, which also takes "auto": boxd then follows the port the app listens on (80, 443, 8080, 8000, 3000, 5000, 5173).',
	riskLevel: 'write',
	input: MachineIdInput.extend({
		port: z
			.union([portField, z.literal('auto')])
			.describe('Port in the machine, or "auto" (default route only).'),
		name: proxyNameField
			.optional()
			.describe('Named route to change; omit for the default route.'),
	}).refine((input) => !(input.name && input.port === 'auto'), {
		message: 'Only the default route takes "auto"; give a named route a port.',
	}),
	output: z.object({ proxies: z.array(ProxySchema) }),
	run: async (runtime, input) => {
		await runtime.client.machines.proxies.setPort(
			input.machineId,
			input.port,
			input.name ? { name: input.name } : {},
		);
		return {
			proxies: (
				await runtime.client.machines.proxies.list(input.machineId)
			).map(proxyToJson),
		};
	},
});

export const deleteProxy = defineOperation({
	group: 'proxies',
	name: 'delete',
	description:
		'Remove a named HTTPS route from a machine. The default route stays; the port keeps running in the machine.',
	riskLevel: 'destructive',
	input: MachineIdInput.extend({ name: proxyNameField }),
	output: z.object({
		deleted: z.literal(true),
		machineId: z.string(),
		name: z.string(),
	}),
	run: async (runtime, input) => {
		await runtime.client.machines.proxies.delete(input.machineId, input.name);
		return {
			deleted: true as const,
			machineId: input.machineId,
			name: input.name,
		};
	},
});

// ─────────────────────────────────────────────────────────────────────────────
// ports: raw TCP/UDP forwards on a public port (at most 3 per machine)
// ─────────────────────────────────────────────────────────────────────────────

const ExposedPortSchema = z.object({
	machineId: z.string(),
	machineName: z.string(),
	host: z.string().describe('Public host name; connect to host:publicPort.'),
	publicPort: z.number(),
	machinePort: z.number(),
	protocol: z.string().describe('"tcp", "udp" or "both".'),
});

type SdkExposedPort = {
	machineId: string;
	machineName: string;
	dns: string;
	publicPort: number;
	machinePort: number;
	protocol: string;
};

function exposedToJson(
	port: SdkExposedPort,
): z.output<typeof ExposedPortSchema> {
	return {
		machineId: port.machineId,
		machineName: port.machineName,
		host: port.dns,
		publicPort: port.publicPort,
		machinePort: port.machinePort,
		protocol: port.protocol,
	};
}

export const listPorts = defineOperation({
	group: 'ports',
	name: 'list',
	description:
		"List raw TCP/UDP port forwards: one machine's, or every machine's when machineId is omitted.",
	riskLevel: 'read',
	input: z.object({
		machineId: z
			.string()
			.min(1)
			.optional()
			.describe('Machine id or name; omit for every machine.'),
		region: regionField,
	}),
	output: z.object({ ports: z.array(ExposedPortSchema) }),
	run: async (runtime, input) => ({
		ports: (await runtime.client.machines.ports.list(input.machineId)).map(
			exposedToJson,
		),
	}),
});

export const exposePort = defineOperation({
	group: 'ports',
	name: 'expose',
	description:
		'Forward a raw TCP or UDP port of a machine (a database, SSH-like or game server, anything not HTTP) to a public port on the internet; at most 3 per machine. For HTTP use proxies.create. Exposing the same machine port again keeps its public port and changes only the protocol.',
	riskLevel: 'write',
	input: MachineIdInput.extend({
		port: portField.describe('Port in the machine.'),
		protocol: z
			.enum(['tcp', 'udp', 'both'])
			.default('tcp')
			.describe('"tcp" (default), "udp" or "both" on one public port.'),
	}),
	output: ExposedPortSchema,
	run: async (runtime, input) =>
		exposedToJson(
			await runtime.client.machines.ports.expose(input.machineId, input.port, {
				protocol: input.protocol,
			}),
		),
});

export const unexposePort = defineOperation({
	group: 'ports',
	name: 'unexpose',
	description:
		'Remove a raw port forward and free its public port; exposing it again may get another public port. Returns the forward that was removed.',
	riskLevel: 'destructive',
	input: MachineIdInput.extend({
		port: portField.describe('Port in the machine, as given to ports.expose.'),
	}),
	output: ExposedPortSchema,
	run: async (runtime, input) =>
		exposedToJson(
			await runtime.client.machines.ports.unexpose(input.machineId, input.port),
		),
});
