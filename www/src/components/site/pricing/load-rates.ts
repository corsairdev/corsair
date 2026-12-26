import 'server-only';
import { cache } from 'react';
import { catalogRates } from './hub-rates';
import { managedProviders, providerId } from './providers';

export const loadRates = cache(() => catalogRates());

// Keep setup instructions in sync with new managed providers. A saved
// catalog cannot establish that a disabled provider has been enabled.
export const currentProviders = cache(async () => {
	const data = await loadRates();
	return data.snapshot
		? managedProviders
		: new Set(data.rows.map((row) => providerId(row.name)));
});
