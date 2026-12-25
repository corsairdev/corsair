import { account as accountOf } from '../dav';
import { operation } from './operation';
import { schemas } from './types';

export const account = {
	get: operation({
		...schemas.accountGet,
		riskLevel: 'read',
		description: "Get the account owner's name",
		run: async (key) => ({ name: (await accountOf(key)).name }),
	}),
};
