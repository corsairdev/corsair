import { server } from './address';

test.each([
	['https://erp.example.org', 'https://erp.example.org'],
	['erp.example.org/', 'https://erp.example.org'],
	['https://example.org/dolibarr/', 'https://example.org/dolibarr'],
	[
		'https://example.org/dolibarr/index.php?mainmenu=home#x',
		'https://example.org/dolibarr',
	],
	[
		'https://example.org/dolibarr/htdocs/compta/facture/card.php?id=3',
		'https://example.org/dolibarr/htdocs',
	],
	['https://erp.example.org/user/card.php', 'https://erp.example.org'],
	[
		'https://example.org/erp/api/index.php/explorer/',
		'https://example.org/erp',
	],
	[
		'https://example.org/custom/erp/api/index.php/explorer/',
		'https://example.org/custom/erp',
	],
	[
		'https://example.org/custom/erp/index.php',
		'https://example.org/custom/erp',
	],
	['https://example.org/erp/api', 'https://example.org/erp'],
	['http://localhost:18481', 'http://localhost:18481'],
])('reads the server address %s', (raw, expected) => {
	expect(server(raw)).toBe(expected);
});

test.each([
	'http://erp.example.org',
	'http://localhost.example.org',
	'https://user:pass@erp.example.org',
	'https://erp.example.org\\@evil.example',
	'ftp://erp.example.org',
	'https://',
])('refuses the server address %s', (raw) => {
	expect(() => server(raw)).toThrow('Invalid server URL');
});
