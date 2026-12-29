import { directives, ownPaths, refused, shown } from './directives';
import { everybody, lets, local, ranges } from './rules';
import { line, log, uncovered, why } from './shapes';
import { fit } from './tools';

describe('directives of nginx', () => {
	it('takes them apart as nginx does', () => {
		expect(
			directives(
				'client_max_body_size 2g; # a ; b\ngzip_types text/css "a;b" \'c d\';\n',
			)?.map((words) => words.map(({ text }) => text)),
		).toEqual([
			['client_max_body_size', '2g'],
			['gzip_types', 'text/css', 'a;b', 'c d'],
		]);
		expect(directives('')).toEqual([]);
		// A no-break space is a letter for nginx, and so is a # behind one.
		expect(
			directives('gzip on;\u00a0# a\ninclude /x;')?.map((words) =>
				words.map(({ text }) => text),
			),
		).toEqual([
			['gzip', 'on'],
			['\u00a0#', 'a', 'include', '/x'],
		]);
		for (const text of [
			'gzip on',
			'gzip on;;',
			'location / { }',
			'gzip "on',
			'gzip on; }',
			'gzip "a"b;',
			'\\',
		])
			expect(directives(text)).toBeUndefined();
	});

	it.each([
		'',
		'client_max_body_size 2g;',
		'proxy_read_timeout 600s;\nproxy_send_timeout 600s;',
		'# only a note',
		'gzip_types text/css application/json;',
	])('takes %j', (text) => expect(refused(text)).toBeUndefined());

	it.each([
		['include /data/keys.conf;', 'the directive include'],
		['allow all;', 'the directive allow'],
		['"include" /x;', 'cannot be set'],
		['gzip on; root /;', 'the directive root'],
		['gzip on;} server { listen 81;', 'simple directives'],
		['location / { return 200; }', 'simple directives'],
		['gzip;', 'has no value'],
		['gzip on;\u0000', 'control character'],
		...[
			'\u00a0',
			'\u2003',
			'\ufeff',
			'\u0085',
			'\u2028',
			'\u200b',
			'\f',
			'\v',
		].map((space) => [
			`gzip on;\n${space}# proxy_buffering on;`,
			'a space that is none for nginx',
		]),
		['proxy_set_header X-A b;', 'do nothing for a whole host'],
		['add_header X-A b;', 'do nothing for a whole host'],
		['client_max_body_size [hidden];', 'still holds [hidden]'],
	])('refuses %j', (text, words) => expect(refused(text)).toContain(words));

	it('shows them without secrets', () => {
		expect(shown('proxy_set_header Authorization "Bearer abc";')).toBe(
			'proxy_set_header Authorization [hidden];',
		);
		expect(shown('  proxy_set_header X-Api-Key abc; # mine')).toBe(
			'  proxy_set_header X-Api-Key [hidden]; # mine',
		);
		expect(shown('proxy_set_header Authorization $http_authorization;')).toBe(
			'proxy_set_header Authorization $http_authorization;',
		);
		expect(shown('proxy_set_header Authorization "";')).toBe(
			'proxy_set_header Authorization "";',
		);
		expect(shown('proxy_set_header Host $host;\nproxy_read_timeout 60s;')).toBe(
			'proxy_set_header Host $host;\nproxy_read_timeout 60s;',
		);
		expect(shown('if ($arg_token != "letmein") { return 403; }')).not.toContain(
			'letmein',
		);
		expect(
			shown('proxy_pass http://robin:own-pass@10.0.0.1/?key=abc;'),
		).not.toMatch(/own-pass|abc/);
		expect(shown('gzip on; set $secret abc;')).toBe(
			'gzip on; set $secret [hidden];',
		);
		expect(
			shown('location / { proxy_set_header Authorization "Bearer a;b"; }'),
		).toBe('location / { proxy_set_header Authorization [hidden]; }');
		expect(
			shown('proxy_set_header\n  Authorization\n  "Bearer abc" ;\ngzip on;'),
		).toBe('proxy_set_header\n  Authorization\n  [hidden] ;\ngzip on;');
		expect(
			shown("# don't\n# proxy_set_header Authorization abc;\nset $a b;"),
		).toBe("# don't\n# proxy_set_header Authorization [hidden];\nset $a b;");
		expect(shown('if ($http_x_key = $http_key) { return 403; }')).toBe(
			'if ($http_x_key = $http_key) { return 403; }',
		);
		for (const value of [
			'onoffonoff',
			'on off on off',
			'BearerBasic',
			'https://on',
		])
			expect(shown(`proxy_set_header X-Api-Key "${value}";`)).toBe(
				'proxy_set_header X-Api-Key [hidden];',
			);
		for (const value of [
			'on',
			'"Bearer $token"',
			'$scheme://$host$request_uri',
			'"${a}$b"',
		])
			expect(shown(`proxy_set_header X-Api-Key ${value};`)).toBe(
				`proxy_set_header X-Api-Key ${value};`,
			);
		for (const name of ['"proxy_set_header"', "'proxy_set_header'"])
			expect(shown(`${name} X-Api-Key abc;`)).toBe(
				`${name} X-Api-Key [hidden];`,
			);
		expect(shown('"if" ($arg_token = abc) { return 403; }')).toBe(
			'"if" ($arg_token = [hidden]) { return 403; }',
		);
	});

	it.each([
		['gzip on;', []],
		['# location / { }\ngzip on;', []],
		['location / { return 200; }', [['/', true]]],
		['gzip on; location = / {}', [['= /', true]]],
		['location ^~ / {}', [['^~ /', true]]],
		['location ~ "^/$" {}', [['~ ^/$', true]]],
		['location ~* (?i)x {}', [['~* (?i)x', true]]],
		// JavaScript reads these otherwise than nginx does, and each of them takes / there.
		...[
			'\\A/\\z',
			'\\\\A/\\\\z',
			'^[[:punct:]]$',
			'^\\Q/\\E$',
			'^[]/]$',
			'^\\h*/$',
			'"^\\x{2f}$"',
		].map((path) => [
			`location ~ ${path} {}`,
			[[`~ ${path.replace(/"/g, '')}`, true]],
		]),
		['location "~" "^/$" {}', [['~ ^/$', true]]],
		[
			'location "~^/$" {} location =/ {}',
			[
				['~ ^/$', true],
				['= /', true],
			],
		],
		[
			'location ~ \\.php$ {} location ~ ^/\\-\\_/[\\w\\-]+\\.(js|css)$ {}',
			[
				['~ \\.php$', false],
				['~ ^/\\-\\_/[\\w\\-]+\\.(js|css)$', false],
			],
		],
		[
			'location ~ \\.php$ {}\nlocation /api/ { location /api/a {} }',
			[
				['~ \\.php$', false],
				['/api/', false],
				['/api/a', false],
			],
		],
		['location @app {}', []],
	] as [string, [string, boolean][]][])(
		'finds the paths of their own in %j',
		(text, found) =>
			expect(ownPaths(text).map(({ path, root }) => [path, root])).toEqual(
				found,
			),
	);
});

describe('lines of a log', () => {
	it.each([
		[
			'"/a?token=abc&b=1" [Client 10.0.0.1] "https://x.org/?key=abc"',
			'"/a?[hidden]" [Client 10.0.0.1] "https://x.org/?[hidden]"',
		],
		[
			'Creating a new user: robin@example.org with password: abc',
			'Creating a new user: [hidden] with password: [hidden]',
		],
		['GET /users/alice@example.test HTTP/1.1', 'GET /users/[hidden] HTTP/1.1'],
		[
			'GET /users/alice.b%2Bnews%40example.test/x HTTP/1.1',
			'GET /users/[hidden]/x HTTP/1.1',
		],
		[
			'from "Zoë@bücher.example" to <kim@mail.example.co.uk>, sam@example.org.',
			'from "[hidden]" to <[hidden]>, [hidden].',
		],
		['npm@10.2.3 at 10:20 @ home', 'npm@10.2.3 at 10:20 @ home'],
		['Authorization: Basic abc', 'Authorization: [hidden]'],
		['dns_cloudflare_api_token = abc', 'dns_cloudflare_api_token = [hidden]'],
		['"dns_provider_credentials":"abc"', '"dns_provider_credentials":[hidden]'],
		[
			String.raw`{\"user\":\"bob\",\"password\":\"hunter2\"}`,
			String.raw`{\"user\":\"bob\",\"password\":[hidden]`,
		],
		[String.raw`\"api_key\":\"hunter2\"`, String.raw`\"api_key\":[hidden]`],
		[
			String.raw`{\\\"user\\\":\\\"bob\\\",\\\"password\\\":\\\"hunter2\\\"}`,
			String.raw`{\\\"user\\\":\\\"bob\\\",\\\"password\\\":[hidden]`,
		],
		['got eyJhbGciOi.abc.def now', 'got [hidden] now'],
		['http://robin:abc@10.0.0.1/', 'http://[hidden]@10.0.0.1/'],
		['is it "/a?" or not?', 'is it "/a?" or not?'],
		['\u001b[34mInfo\u001b[39m Reloading Nginx', 'Info Reloading Nginx'],
	])('reads %j', (raw, text) => expect(line(raw)).toBe(text));

	it('hides a key that goes over many lines', () =>
		expect(
			log([
				'a',
				'-----BEGIN PRIVATE KEY-----',
				'MIIE',
				'abcd',
				'-----END PRIVATE KEY-----',
				'b',
				'x -----BEGIN CERTIFICATE-----\\nMIIB\\n-----END CERTIFICATE-----',
				'c',
			]),
		).toEqual([
			'a',
			'-----BEGIN PRIVATE KEY-----',
			'[hidden]',
			'[hidden]',
			'[hidden]',
			'b',
			'x -----BEGIN CERTIFICATE-----[hidden]',
			'c',
		]));

	it('hides the short end of a key without its marks', () => {
		const [long, short] = ['A'.repeat(64), `${'B'.repeat(24)}==`];
		expect(log(['a', long, short, 'done', short])).toEqual([
			'a',
			'[hidden]',
			'[hidden]',
			'done',
			short,
		]);
		expect(log([long, long, 'B', 'b c'])).toEqual([
			'[hidden]',
			'[hidden]',
			'[hidden]',
			'b c',
		]);
	});

	it('stays fast on long lines', () => {
		const before = process.cpuUsage();
		for (const text of [
			'a'.repeat(200_000),
			'key'.repeat(60_000),
			'-'.repeat(200_000),
			'pass '.repeat(40_000),
			'@:'.repeat(80_000),
			'a.'.repeat(100_000),
			'a@b.'.repeat(50_000),
			`a@${'b-'.repeat(100_000)}`,
			`set $key ${' '.repeat(100_000)}x`,
			`location ${' '.repeat(100_000)}x`,
			'location a '.repeat(20_000),
			'"\\'.repeat(50_000),
		]) {
			line(text);
			shown(text);
			ownPaths(text);
			log([text]);
		}
		expect(process.cpuUsage(before).user).toBeLessThan(2_000_000);
	});
});

describe('rules for addresses', () => {
	const rules = (...all: string[]) =>
		all.map((one) => ({
			directive: one.startsWith('-') ? 'deny' : 'allow',
			address: one.slice(1),
		}));
	it.each([
		[['+10.0.0.0/8'], true],
		[['-10.0.0.0/8', '+10.1.0.0/16'], false],
		[['+10.1.0.0/16', '-10.0.0.0/8'], true],
		[['-10.1.0.0/16', '+10.0.0.0/8'], true],
		[['-10.0.0.0/9', '-10.128.0.0/9', '+10.0.0.0/8'], false],
		[['-10.128.0.0/9', '-10.0.0.0/10', '+10.0.0.0/8'], true],
		[['-10.0.0.1', '+10.0.0.1'], false],
		[['-10.0.0.0/8', '+10.0.0.1', '+fd00::1'], true],
		[['-fd00::/8', '+fd12:3::4/64'], false],
		[['-::ffff:10.0.0.0/104', '+::ffff:10.0.0.1'], false],
		// nginx looks for an IPv4 address in the rules for IPv4 alone.
		[['+::ffff:127.0.0.1'], false],
		[['+::ffff:0:0/96', '+::ffff:10.0.0.1'], false],
		[['+::ffff:10.0.0.1', '+10.0.0.1'], true],
		[['+::/1'], true],
		[['-all', '+10.0.0.1', '+fd00::1'], false],
		[['-10.0.0.1'], false],
		[['-all', '+proxy.example.org'], true],
		[[], false],
	] as [string[], boolean][])('%j lets somebody in: %s', (all, expected) =>
		expect(lets(rules(...all))).toBe(expected),
	);

	it.each([
		[['+0.0.0.0/1', '+128.0.0.0/1'], true],
		[['+0.0.0.0/2', '+64.0.0.0/2', '-10.0.0.1', '+128.0.0.0/1'], true],
		[
			[
				'+1.0.0.0/8',
				'+2.0.0.0/7',
				'+4.0.0.0/6',
				'+8.0.0.0/5',
				'+16.0.0.0/4',
				'+32.0.0.0/3',
				'+64.0.0.0/2',
				'+128.0.0.0/1',
			],
			true,
		],
		[['+::/1', '+8000::/1'], true],
		[['+2000::/3'], true],
		[['+0.0.0.0/1', '-128.0.0.0/1'], false],
		// The first rule that fits counts, so a deny in front is a limit, and one behind is none.
		[['-10.0.0.0/8', '+0.0.0.0/1', '+128.0.0.0/1'], false],
		[['+10.0.0.0/8', '-10.0.0.0/8', '+0.0.0.0/1', '+128.0.0.0/1'], true],
		[['+0.0.0.0/1', '-10.0.0.0/8', '+128.0.0.0/1'], true],
		[['-10.0.0.0/8', '+0.0.0.0/1', '+128.0.0.0/1', '+2000::/3'], true],
		// Nobody comes from there.
		[['-127.0.0.0/8', '+0.0.0.0/1', '+128.0.0.0/1'], true],
		[['+0.0.0.0/1'], false],
		[['+10.0.0.0/8', '+172.16.0.0/12', '+192.168.0.0/16', '+fd00::/8'], false],
		[[], false],
	] as [string[], boolean][])('%j is everybody: %s', (all, expected) =>
		expect(everybody(rules(...all))).toBe(expected),
	);

	it('knows the server itself', () => {
		for (const host of [
			'127.0.0.1',
			'127.9.9.9',
			'0.0.0.0',
			'[::1]',
			'::',
			'[::ffff:127.0.0.1]',
			'localhost',
			'App.localhost',
			'ip6-localhost',
		])
			expect([host, local(host)]).toEqual([host, true]);
		for (const host of [
			'10.0.0.1',
			'128.0.0.1',
			'[fd00::1]',
			'localhost.example.org',
			'notlocalhost',
			'npm',
		])
			expect([host, local(host)]).toEqual([host, false]);
	});

	it('gives the first and the last address', () => {
		expect(ranges('10.0.0.77/24')).toEqual([
			{ six: false, from: 0x0a00_0000n, to: 0x0a00_00ffn },
		]);
		expect(ranges('::1')).toEqual([{ six: true, from: 1n, to: 1n }]);
		expect(ranges('0.0.0.0/0')[0]!.to).toBe(0xffff_ffffn);
		expect(ranges('proxy.example.org')).toEqual([]);
	});
});

describe('names', () => {
	it('fit an address in the order of nginx', () => {
		const order = [
			'app.example.org',
			'*.example.org',
			'*.org',
			'app.example.*',
			'app.*',
		];
		const ranks = order.map((name) => fit(name, 'APP.example.org'));
		expect(ranks).toEqual([...ranks].sort((a, b) => b - a));
		expect(new Set(ranks).size).toBe(order.length);
		expect(order.map((name) => fit(name, 'app.example.org.'))).toEqual(ranks);
		expect(fit('app.example.org.', 'app.example.org')).toBe(ranks[0]);
		for (const name of [
			'example.org',
			'*.app.example.org',
			'other.org',
			'pp.example.org',
		])
			expect(fit(name, 'app.example.org')).toBe(0);
	});

	it('are looked for in a certificate', () => {
		const certificate = {
			provider: 'letsencrypt',
			domain_names: ['*.example.org'],
		};
		expect(
			uncovered(
				['a.example.org', 'example.org', 'a.b.example.org'],
				certificate,
			),
		).toEqual(['example.org', 'a.b.example.org']);
		expect(uncovered(['a.example.org'], certificate)).toBeUndefined();
		expect(
			uncovered(['x.org'], { provider: 'other', domain_names: ['y.org'] }),
		).toBeUndefined();
	});
});

it('tells why nginx refused without the files of the server', () => {
	expect(
		why(
			'nginx: [emerg] host not found in upstream "x" in /data/nginx/stream/1.conf:10\nnginx: configuration file test failed',
		),
	).toBe('host not found in upstream "x"');
	expect(
		why('proxy host #3: domain name "a" is not allowed in nginx config'),
	).toBe('proxy host #3: domain name "a" is not allowed in nginx config');
	expect(why(null)).toBeUndefined();
});
