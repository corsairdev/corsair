// fal runs any of its models through one action, models.run({ endpointId }).
// This lists the active ones for scripts/refresh-plugin-catalogs.mjs (see
// plugin-catalogs/anyapi.mjs).

/** @type {import('../scripts/plugin-catalogs.mjs').CatalogSource} */
export default {
	via: 'models.run',
	hint: 'A fal model runs as corsair.fal.api.models.run({ endpointId, input }); corsair.fal.api.models.search({ endpointIds: [endpointId], includeOpenApi: true }) gives the input it takes.',
	// Public, in pages of 1,000 (two pages on 2026-12-06).
	read: async ({ get, sleep }) => {
		const out = [];
		let cursor;
		for (let page = 0; page < 10; page++) {
			const body = await get(
				`https://api.fal.ai/v1/models?limit=1000${cursor ? `&cursor=${encodeURIComponent(cursor)}` : ''}`,
			);
			for (const m of body.models ?? []) {
				const meta = m.metadata ?? {};
				if (!m.endpoint_id || (meta.status && meta.status !== 'active'))
					continue;
				// models.run submits a queue request. Session endpoints need a streaming client.
				// After the first separator, underscores belong to the word and only hyphens separate groups.
				if (
					/\/(?:ws|realtime(?:[-_]\w+(?:-\w+)*)?)$/i.test(m.endpoint_id) ||
					[meta.kind, ...(meta.tags ?? [])].some((tag) =>
						/^(?:websocket|webrtc)$/i.test(tag),
					) ||
					/\b(?:websocket|webrtc)\b/i.test(meta.description ?? '')
				)
					continue;
				out.push({
					args: { endpointId: m.endpoint_id },
					description: [meta.display_name, meta.category, meta.description]
						.filter(Boolean)
						.join(': '),
				});
			}
			if (!body.has_more || !body.next_cursor) break;
			cursor = body.next_cursor;
			// fal answers 429 to pages asked back to back.
			await sleep(1000);
		}
		return out;
	},
};
