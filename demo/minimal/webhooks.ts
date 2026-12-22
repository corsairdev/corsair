import { processWebhook } from 'corsair';
import express from 'express';
import { corsair } from './corsair';

const app = express();
// The raw text, not express.json(): signatures are checked over the exact bytes sent.
app.use(express.text({ type: () => true, limit: '5mb' }));

const META_VERIFY_TOKEN = process.env.META_VERIFY_TOKEN;

app.get('/webhooks', (req, res) => {
	const mode = req.query['hub.mode'];
	const verifyToken = req.query['hub.verify_token'];
	const challenge = req.query['hub.challenge'];

	if (typeof META_VERIFY_TOKEN !== 'string' || META_VERIFY_TOKEN.length === 0) {
		return res.status(503).send('Webhook verification is not configured');
	}

	if (
		mode === 'subscribe' &&
		typeof verifyToken === 'string' &&
		verifyToken === META_VERIFY_TOKEN &&
		typeof challenge === 'string'
	) {
		return res.status(200).send(challenge);
	}

	return res.status(403).send('Forbidden');
});

// Single webhook endpoint for ALL integrations
// Corsair automatically routes to the right plugin
app.post('/webhooks', async (req, res, next) => {
	try {
		// Extract tenant ID from query params (optional)
		const tenantId = req.query.tenantId as string | undefined;

		// Process the webhook - one function handles everything!
		// The list of plugins in createCorsair will subscribe to these webhooks
		const result = await processWebhook(corsair, req.headers, req.body, {
			tenantId,
		});

		if (!result.plugin) {
			return res.status(404).json({ success: false });
		}

		// A refusal (bad signature, wrong secret) answers 400 so the sender doesn't
		// redeliver it; a handler that threw comes back with 500, so the sender retries.
		const status =
			result.response?.success === false
				? ((result.response as { statusCode?: number }).statusCode ?? 400)
				: 200;

		return res
			.status(status)
			.set(result.responseHeaders ?? {})
			.json(result.response ?? { success: true });
	} catch (error) {
		return next(error);
	}
});

app.listen(process.env.PORT ?? 3000);
