import { usage } from './account';
import { dns, emailSecurity, lookup, ssl, subdomains, whois } from './domain';

export const Domain = { lookup, whois, dns, ssl, subdomains, emailSecurity };
export const Account = { usage };

export * from './types';
