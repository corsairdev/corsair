import { z } from 'zod';
import { storedKey } from '../client';
import type { AgentlineContext } from '../index';

const signatureHeader = z.string().regex(/^[A-Za-z0-9-]+$/);
const config = z.strictObject({
	secret: z.string().min(1),
	signatureHeader: signatureHeader.optional(),
});
export const signingConfig = z.record(z.string(), config);
export type AgentlineSigningConfig = z.infer<typeof signingConfig>;

export async function getAgentWebhookConfig(
	ctx: AgentlineContext,
	agentId: string,
) {
	const local =
		(ctx.tenantId ?? 'default') === 'default'
			? ctx.options.webhookAgents
			: undefined;
	const encoded = await storedKey(() => ctx.keys?.get_webhook_agents());
	let configs: AgentlineSigningConfig | undefined;
	if (encoded) {
		try {
			configs = signingConfig.parse(JSON.parse(encoded));
		} catch {
			throw new Error('Invalid AgentLine webhook account settings');
		}
	}
	if (configs && Object.hasOwn(configs, agentId)) return configs[agentId];
	return local && Object.hasOwn(local, agentId)
		? config.parse(local[agentId])
		: undefined;
}
