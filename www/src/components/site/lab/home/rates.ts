// Tools in Dev's 2026-12-17 pricing doc use its launch prices. The others are
// list_operations prices from 2026-12-18. Apollo is left out until its reseller
// contract is signed.
const rates: [string, string, number][] = [
	['Corsair People', 'Person or company found', 2],
	['Corsair Phone', 'Number found', 5],
	['Corsair Phone', 'Number found by deep search', 250],
	['Corsair Social', 'TikTok, Instagram or YouTube lookup', 2],
	['Exa', 'Search', 7],
	['Exa', 'Page contents', 1],
	['Exa', 'Answer', 5],
	['Exa', 'Deep search', 12],
	['Firecrawl', 'Scrape a page', 2],
	['Firecrawl', 'Scrape a page as JSON', 8],
	['Firecrawl', 'Search, per 10 results', 4],
	['Deepgram', 'Per second of audio', 0.2],
	['Deepgram', 'Per character of speech synthesis', 0.05],
	['Reducto', 'Parse a page', 10],
	['Reducto', 'Split a page', 20],
	['Serper', 'Per Serper credit', 1],
	['Context.dev', 'Per Context.dev credit', 3],
	['Tavily', 'Per Tavily credit', 8],
	['Parallel', 'Search', 20],
	['Brave Search', 'Per call', 20],
	['Jina', 'Per million tokens', 50],
	['TikHub', 'Per call', 10],
	['LiteScrape', 'Per call', 10],
	['AnyAPI', 'Per $1 of cost, catalog search free', 1000],
	['DataForSEO', 'Per $1 of cost', 1000],
	['TinyFish', 'Search', 10],
	['TypeSafe', 'systemOne.ask', 10],
	['ScrapeCreators', 'Per ScrapeCreators credit', 10],
];

export const snapshot = { date: '2026-12-18', rates };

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
	job(
		'Corsair People',
		'Person or company found',
		'Look up a person',
		'people',
	),
	job('Firecrawl', 'Scrape a page', 'Read a web page', 'pages', 1, true),
	job('Exa', 'Search', 'Search the web', 'searches'),
	job(
		'Corsair Social',
		'TikTok, Instagram or YouTube lookup',
		'Look up a creator',
		'lookups',
	),
	job('Exa', 'Answer', 'Get an answer with sources', 'answers'),
	job('Reducto', 'Parse a page', 'Parse a PDF page', 'pages'),
	job(
		'Deepgram',
		'Per second of audio',
		'Transcribe a minute',
		'minutes of audio',
		60,
	),
	job(
		'Corsair Phone',
		'Number found',
		'Find a phone number',
		'numbers',
		1,
		true,
	),
	job('TinyFish', 'Search', 'Search the web', 'searches'),
	job('Brave Search', 'Per call', 'Search the web', 'searches'),
	job('Jina', 'Per million tokens', 'Process 1M tokens', 'tokens'),
	job('TypeSafe', 'systemOne.ask', 'Ask a question', 'questions'),
];
