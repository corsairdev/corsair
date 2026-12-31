import { fitsAll } from './expressions';
import { fitsEveryName, isUnreadable } from './rules';
import {
	isHidden,
	listAddress,
	open,
	schedule,
	upstreamAddress,
} from './shapes';

test.each([
	'||*^',
	'||*',
	'||*^|',
	'||**^',
	'|*|',
	'*',
	'**',
	'||',
	'^',
	'.',
	'*.*',
	'||*.*^',
	'||*^$important',
	'***$important',
	'@@||*^',
	'@@||*^$important',
	'*$dnstype=A',
	'$dnstype=A',
	'*$dnstype=AAAA|A',
	'||*^$dnstype=~AAAA',
	'||*^$dnsrewrite=1.2.3.4',
	'*$denyallow=net',
	'*$client=0.0.0.0/0',
	'*$client=~10.0.0.1',
	'||*^$ctag=~user_child',
	'/.*/',
	'/./',
	'/^/',
	'/$/',
	'/^.+$/',
	'/a|.*/',
	'/(^a|)/',
	'/.*/$important',
	'/\\./',
	'/[a-z]/',
	'/[^\\s]/',
	'/[\\w.-]/',
	'/[\\]a-z]/',
	'/[^[:space:]]/',
	'/[^\\]]/',
])('%s fits every name', (rule) => {
	expect(fitsEveryName(rule)).toBe(true);
});
test.each([
	'||example.org^',
	'example.org',
	'*ads*',
	'||ads.*^',
	'0.0.0.0 example.org',
	'127.0.0.1 a.example b.example # note',
	'! ||*^',
	'# *',
	'||*^$client=10.0.0.9',
	"*$client='Tablet of Kim'",
	'||*^$ctag=user_child',
	'||*^$dnstype=AAAA',
	'||*^$dnstype=~A',
	'||com^',
	'@@||example.org^$important',
	'/^ads/',
	'/ads|track/',
	'/^a.*z$/',
	'/a$/',
	'/^.{40,}$/',
	'/x\\$y/',
	'/[^\\D]/',
	'/[\\d]/',
	'/[^\\w.-]/',
	'/[^\\W]{30}/',
	'/[^\\pL]/',
	'/[\\]]/',
	'/[^[:alnum:].-]/',
	'/[^\\x00-\\x7f]/',
	'/[^[:^digit:]]/',
])('%s does not', (rule) => {
	expect(fitsEveryName(rule)).toBe(false);
});
test('a rule with a space does nothing, unless it is a line of a hosts file, a comment or the name of a client', () => {
	expect(
		[
			'a b',
			'||x.example^ ||y.example^',
			'example.org 0.0.0.0',
			'||x^ $client=a',
			'||x^$client=a ||y^',
			"||x^$client='a b' @@||y^",
			'||x^$dnstype=A, important',
		].filter((rule) => !isUnreadable(rule)),
	).toEqual([]);
	expect(
		[
			'0.0.0.0 x.example',
			':: x.example y.example',
			'! a b',
			'# a b',
			'||x^',
			"||x^$client='Tablet of Kim'",
			'||x^$client=Tablet of Kim|10.0.0.9,important',
			'||x^$dnsrewrite=NOERROR;TXT;hello world',
		].filter(isUnreadable),
	).toEqual([]);
});
test('reads any expression in a moment, and never runs it', () => {
	// CPU time, because the clock also counts the time other suites take.
	const before = process.cpuUsage();
	for (const one of [
		'(a*){1000000}Z',
		'(((a+)+)+)+$',
		`${'('.repeat(500)}a${')*'.repeat(500)}`,
		'('.repeat(1024),
		`${'a?'.repeat(500)}Z`,
		'[a-'.repeat(300),
	])
		fitsAll(one);
	const { user, system } = process.cpuUsage(before);
	expect(user + system).toBeLessThan(1_000_000);
});

describe('addresses', () => {
	test.each([
		['9.9.9.9', '9.9.9.9'],
		['tls://dns.quad9.net:853', 'tls://dns.quad9.net:853'],
		['https://dns.quad9.net/dns-query', 'https://dns.quad9.net/dns-query'],
		['https://dns.nextdns.io/abc123', 'https://dns.nextdns.io/[hidden]'],
		['HTTPS://dns.nextdns.io/abc123', 'HTTPS://dns.nextdns.io/[hidden]'],
		['h3://dns.example/dns-query/abc123', 'h3://dns.example/[hidden]'],
		// A reader of addresses would take these for the root, but the key is still in them.
		['https://dns.nextdns.io/abc123/..', 'https://dns.nextdns.io/[hidden]'],
		['https://dns.example/dns-query/../abc123', 'https://dns.example/[hidden]'],
		[
			'https://sam:p@ss@dns.example/dns-query?token=x#y',
			'https://[hidden]@dns.example/dns-query?[hidden]',
		],
		['https://dns.example?abc123', 'https://dns.example?[hidden]'],
		[
			'[/lan/]https://dns.nextdns.io/abc123',
			'[/lan/]https://dns.nextdns.io/[hidden]',
		],
		[
			'# old: https://dns.nextdns.io/abc123',
			'# old: https://dns.nextdns.io/[hidden]',
		],
		[
			'sdns://AgcAAAAAAAAABzEuMC4wLjEAEmRucy5jbG91ZGZsYXJlLmNvbQovZG5zLXF1ZXJ5',
			'sdns://[hidden]',
		],
		[
			'sdns://AQMAAAAAAAAAETk0LjE0MC4xNC4xNDo1NDQz',
			'sdns://AQMAAAAAAAAAETk0LjE0MC4xNC4xNDo1NDQz',
		],
	])('shows the upstream server %s as %s', (saved, shown) => {
		expect(upstreamAddress(saved)).toBe(shown);
		expect(upstreamAddress(shown)).toBe(shown);
	});
	test.each([
		['https://example.org/hosts.txt', 'https://example.org/hosts.txt'],
		[
			'https://sam:pw@example.org/hosts.txt?token=x&y',
			'https://[hidden]@example.org/hosts.txt?[hidden]',
		],
		['https://example.org/a?x/..', 'https://example.org/a?[hidden]'],
		['/opt/lists/mine.txt', '/opt/lists/mine.txt'],
	])('shows the list %s as %s', (saved, shown) => {
		expect(listAddress(saved)).toBe(shown);
	});
	test('knows a hidden part, also encoded', () => {
		expect(
			[
				'https://x/[hidden]',
				'https://x/%5Bhidden%5D',
				'https://x/%255bHidden]',
				'[/lan/]https://[hidden]@x',
			].every(isHidden),
		).toBe(true);
		expect(isHidden('https://x/hidden?a=100%')).toBe(false);
	});
});

test('times go to the server in milliseconds and come back the same', () => {
	const times = {
		time_zone: 'Europe/Berlin',
		open: [
			{ day: 'mon', start: '00:00', end: '24:00' },
			{ day: 'sun', start: '09:05', end: '11:30' },
		],
	};
	expect(schedule(times)).toEqual({
		time_zone: 'Europe/Berlin',
		mon: { start: 0, end: 86_400_000 },
		sun: { start: 32_700_000, end: 41_400_000 },
	});
	expect(open(schedule(times))).toEqual(times);
});
