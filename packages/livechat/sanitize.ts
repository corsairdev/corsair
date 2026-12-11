/**
 * What the plugin changes in a Text (LiveChat) answer before it is parsed:
 * a registered webhook's `secret_key`, which Text sends in every delivery so
 * the receiver can check it, is dropped from configuration.listWebhooks (Y84).
 * Bot secrets and tokens come back only from the writes that mint them
 * (createBot, resetBotSecret, issueBotToken), which need approval.
 */
// `unknown` because the answer is untrusted provider JSON until the output schema parses it.
export function sanitizeLiveChatResponse(
	id: string,
	body: unknown,
	_headers: Headers,
): unknown {
	if (id !== 'configuration.listWebhooks' || !Array.isArray(body)) return body;
	return body.map((webhook) => {
		if (typeof webhook !== 'object' || webhook === null) return webhook;
		const { secret_key: _secret, ...rest } = webhook as Record<string, unknown>;
		return rest;
	});
}
