import { server } from './address';

it.each([
	['https://acme.retool.com', 'https://acme.retool.com'],
	['acme.retool.com/', 'https://acme.retool.com'],
	[' https://acme.retool.com/apps/Orders?a=1#b ', 'https://acme.retool.com'],
	['https://acme.retool.com/api/v2', 'https://acme.retool.com'],
	['https://acme.retool.com/settings/api', 'https://acme.retool.com'],
	['https://support.acme.retool.com', 'https://support.acme.retool.com'],
	['https://retool.example.org:8443/', 'https://retool.example.org:8443'],
	['http://localhost:3000', 'http://localhost:3000'],
])('takes %s', (raw, origin) => {
	expect(server(raw)).toBe(origin);
});
it.each([
	'',
	'acme',
	'http://acme.retool.com',
	'ftp://acme.retool.com',
	'https://sam:pw@acme.retool.com',
	'https://acme.retool.com\\@example.org',
	'https://',
])('refuses %j without repeating it', (raw) => {
	expect(() => server(raw)).toThrow(/^Invalid Retool address$/);
});
