import { snapshot } from './saved-rates';

// Provider names on the saved list, by the id that Hub uses.
export const providerNames = new Map(
	snapshot.rates.map(([name]) => [
		name.toLowerCase().replace(/[^a-z0-9]/g, ''),
		name,
	]),
);
// Compare a provider id with the names on the same dated price list.
export const managedProviders = new Set(providerNames.keys());
for (const [id, name] of [
	['blitzapi', 'BlitzAPI'],
	['corsairx', 'Corsair X'],
	['crawl4ai', 'Crawl4AI'],
	['elevenlabs', 'ElevenLabs'],
	['searchapi', 'SearchAPI'],
])
	providerNames.set(id, name);

export const providerId = (name: string) =>
	name.toLowerCase().replace(/[^a-z0-9_-]/g, '');
export const providerRates = (id: string) =>
	'/paid-apis?provider=' + encodeURIComponent(id) + '#rates';

// Our own tools lead a list of providers. The others follow by name.
export const byProvider = (a: string, b: string) =>
	Number(b.startsWith('Corsair ')) - Number(a.startsWith('Corsair ')) ||
	a.localeCompare(b);
