// list_operations, Corsair Cloud, 2026-12-17. Holds are reservations, not rates.
const rates: [string, string, number][] = [
	['Firecrawl', 'Per Firecrawl credit', 1],
	['Apollo', 'People search', 1],
	['Deepgram', 'Per second of audio', 0.02],
	['Reducto', 'Parse a page', 1],
	['Exa', 'Per $1 of cost, minimum 1 credit', 100],
	['Serper', 'Per Serper credit', 0.1],
	['Context.dev', 'Per Context.dev credit', 0.3],
	['Tavily', 'Per Tavily credit', 0.8],
	['Parallel', 'Search', 2],
	['Brave Search', 'Per call', 2],
	['Jina', 'Per million tokens', 5],
	['TikHub', 'Per call', 1],
	['LiteScrape', 'Per call', 1],
	['AnyAPI', 'Per $1 of cost, catalog search free', 100],
	['DataForSEO', 'Per $1 of cost', 100],
	['TinyFish', 'Search', 1],
	['TypeSafe', 'systemOne.ask', 1],
	['ScrapeCreators', 'Per ScrapeCreators credit', 1],
	['Apollo', 'Enrichment, organization search or news', 4],
	['Deepgram', 'Per character of speech synthesis', 0.005],
	['Reducto', 'Split a page', 2],
];

export const snapshot = { date: '2026-12-17', rates };

// Compare the provider id with the name on the same dated price list.
export const managedProviders = new Set(
	snapshot.rates.map(([name]) => name.toLowerCase().replace(/[^a-z0-9]/g, '')),
);

// Job-sized units for the ticker and the plan calculator. Keep the source
// units above for metered calls whose cost depends on provider usage.
function job(
	provider: string,
	unit: string,
	action: string,
	result: string,
	multiplier = 1,
	variable = false,
) {
	const rate = rates.find(
		([name, basis]) => provider === name && unit === basis,
	);
	if (!rate) throw new Error('Missing API rate for ' + provider + ' · ' + unit);
	return {
		provider,
		action,
		result,
		credits: rate[2] * multiplier,
		variable,
		multiplier,
	};
}
export const jobs = [
	job('Firecrawl', 'Per Firecrawl credit', 'Scrape a page', 'pages', 1, true),
	job('Apollo', 'People search', 'Search for people', 'searches'),
	job(
		'Deepgram',
		'Per second of audio',
		'Transcribe a minute',
		'minutes of audio',
		60,
	),
	job('Reducto', 'Parse a page', 'Parse a document page', 'pages'),
	job('Parallel', 'Search', 'Search the web', 'searches'),
	job(
		'Apollo',
		'Enrichment, organization search or news',
		'Enrich a contact',
		'contacts',
	),
	job(
		'Deepgram',
		'Per character of speech synthesis',
		'Read 1,000 characters aloud',
		'characters',
		1000,
	),
	job('Reducto', 'Split a page', 'Split a document page', 'pages'),
	job('TinyFish', 'Search', 'Search the web', 'searches'),
	job('Brave Search', 'Per call', 'Search the web', 'searches'),
	job('Jina', 'Per million tokens', 'Process 1M tokens', 'tokens'),
	job('TypeSafe', 'systemOne.ask', 'Ask a question', 'questions'),
];
