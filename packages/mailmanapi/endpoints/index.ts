import * as Mail from './mail';
import * as Quotes from './quotes';

export const mailmanApiEndpointsNested = {
	mail: { create: Mail.create, get: Mail.get },
	quotes: { create: Quotes.create },
} as const;
