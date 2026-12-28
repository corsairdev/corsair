import { directives, refused, shown } from './directives';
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
	});
});

describe('lines of a log', () => {
	it.each([
		[
			'"/a?token=abc&b=1" [Client 10.0.0.1] "https://x.org/?key=abc"',
			'"/a?[hidden]" [Client 10.0.0.1] "https://x.org/?[hidden]"',
		],
		[
			'Creating a new user: robin@example.org with password: abc',
			'Creating a new user: robin@example.org with password: [hidden]',
		],
		['Authorization: Basic abc', 'Authorization: [hidden]'],
		['dns_cloudflare_api_token = abc', 'dns_cloudflare_api_token = [hidden]'],
		['"dns_provider_credentials":"abc"', '"dns_provider_credentials":[hidden]'],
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

	it('stays fast on long lines', () => {
		const start = Date.now();
		for (const text of [
			'a'.repeat(200_000),
			'key'.repeat(60_000),
			'-'.repeat(200_000),
			'pass '.repeat(40_000),
			'@:'.repeat(80_000),
			`set $key ${' '.repeat(100_000)}x`,
			'"\\'.repeat(50_000),
		]) {
			line(text);
			shown(text);
		}
		expect(Date.now() - start).toBeLessThan(2000);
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
