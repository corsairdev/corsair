// Disabled managed APIs, per the Cloud price list on 17 Dec 2026. They can
// have SDK packages without being offered through the hosted gateway.
export const unavailable = new Set(
	'hunterio cohere voyage crawl4ai youcom perplexityai tomba icypeas findymail leadmagic blitzapi cloro mrscraper brightdata elevenlabs'.split(
		' ',
	),
);
