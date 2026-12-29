import { AccessAccounts } from './access-accounts';
import { Account } from './account';
import { CallerIds } from './caller-ids';
import { Calls } from './calls';
import { Contacts } from './contacts';
import { DoNotContacts } from './do-not-contacts';
import { Groups } from './groups';
import { Keywords } from './keywords';
import { Recordings } from './recordings';
import { Texts } from './texts';
import { VanityNumbers } from './vanity-numbers';

export const dialMyCallsEndpointsNested = {
	account: Account,
	callerIds: CallerIds,
	calls: Calls,
	contacts: Contacts,
	groups: Groups,
	keywords: Keywords,
	recordings: Recordings,
	texts: Texts,
	vanityNumbers: VanityNumbers,
	accessAccounts: AccessAccounts,
	doNotContacts: DoNotContacts,
} as const;

export type DialMyCallsEndpoints = typeof dialMyCallsEndpointsNested;

export * from './types';
