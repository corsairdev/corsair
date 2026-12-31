import {
	HIDDEN,
	hide,
	hideAddress,
	hideText,
	refuseMarks,
	secretName,
	servers,
} from './hide';

// Made-up values. None of them may be left in what comes out.
const S = 'hunter2X';

it.each([
	`password: ${S}`,
	`DB_PASSWORD=${S}`,
	`password${' '.repeat(40)}= ${S} ok`,
	`db-password = "${S}"`,
	`{"tokens":["${S}"]}`,
	`x {"password":{"value":"${S}"}} y`,
	`Password: my long ${S} phrase`,
	`password: &pw ${S}`,
	`password: !!str ${S}`,
	`base: &pw ${S}\npassword: *pw`,
	`password: |\n  first\n  ${S}\nuser: bob`,
	`password: >-\n  ${S}\nuser: bob`,
	`- password:\n    value: ${S}\n  user: bob`,
	`password:\n  name: ${S}\nuser: bob`,
	`{"password":{"id":"${S}"},"city":"Lyon"} sent`,
	`password: """a "quoted"\n${S}"""`,
	`env:\n  - name: DB_PASSWORD\n    value: ${S}\n  - name: CITY\n    value: Lyon`,
	`env: [{name: API_KEY, value: ${S}}]`,
	`{ name: "api_key", value: "${S}" }`,
	`x \\"key\\":\\"Authorization\\",\\"value\\":\\"${S}\\"`,
	`- id: api_key\n  type: STRING\n  defaults: ${S}`,
	`password = 'one\ntwo ${S}'`,
	`password = "a\\"b ${S}"`,
	`cmd: "run --token=\\"a ${S}\\""`,
	`[password] = '${S}'`,
	`password LIKE '${S}'`,
	`password = N'${S}'`,
	`ALTER USER bob WITH PASSWORD E'${S}'`,
	`secret => '${S}'`,
	`password := $x$${S}$x$`,
	`# password: ${S}`,
	`export API_KEY=${S}`,
	`ENV DB_PASS ${S}`,
	`MYSQL_PWD=${S} mysql`,
	`mysql -u bob -p${S} shop`,
	`redis-cli -h db -a ${S} ping`,
	`curl -s -u bob:${S} https://shop.test/x`,
	`sshpass -p ${S} ssh bob@shop.test`,
	`redis-server --requirepass ${S}`,
	`run --api-key "${S}"`,
	`Server=db;Password=a b ${S};User=bob`,
	`Authorization: Basic ${S}Zz==`,
	`Authorization: Digest user="bob", response="${S}"`,
	`header Bearer ${S}`,
	`-H "X-Api-Key: ${S}"`,
	`Cookie: a=1; sid=${S}`,
	`Set-Cookie: sid=${S}; Path=/`,
	`postgres://bob:${S}@db.test/shop`,
	`postgres://bob:a@b/${S}@db.test/shop`,
	`postgres://bob:a/${S}@db.test/shop`,
	`jdbc:postgresql://db.test/shop?user=bob&password=${S}`,
	`https://${S}@api.shop.test/v1`,
	`https://hooks.slack.com/services/T0/B0/${S}`,
	`https://api.telegram.org/bot123:${S}/sendMessage`,
	`https://shop.test/run?code=${S}`,
	`https://shop.test/run?%74oken=${S}`,
	`https://shop.test/run?a%=${S}`,
	`https://shop.test/hook/${S}`,
	`-----BEGIN PRIVATE KEY-----\n${S}\n-----END PRIVATE KEY-----`,
	`AccountKey=${S};EndpointSuffix=core.test`,
])('leaves no secret in a text: %s', (text) => {
	const safe = hideText(text);
	expect(safe).not.toContain(S);
	expect(safe).toContain(HIDDEN);
	// Nothing is left to hide the second time.
	expect(hideText(safe)).not.toContain(S);
});

it.each([
	'max_tokens=4096',
	'- name: CITY\n  value: Lyon\n- name: token\n- name: x\n  value: y',
	'prompt_tokens: 12, completion_tokens: 30',
	'tokens: 512',
	'pass: 12 tests',
	'bypass=true',
	'is_secret: true',
	'token_type: bearer_x',
	'user: bob',
	'GET https://shop.test/orders?page=2&state=FAILED 200',
	'2026-12-01T10:00:00Z INFO 3 rows',
	'primary_key: id',
	'PWD=/srv/app',
	'Basic plan, 3 seats',
	'sam@example.org wrote',
	'the password was changed',
	'compass: north',
	`SyntaxError: Unexpected token '<', "<!DOCTYPE " is not valid JSON`,
	'{"token": null, "city": "Lyon"} was sent',
	'docker run -p 8080:80 shop',
])('keeps a text without a secret: %s', (text) => {
	expect(hideText(text)).toBe(text);
});

it.each([
	[
		`auth:\n  type: BASIC\n  user: bob\n  code: |\n    a\n    ${S}\ncity: Lyon`,
		`auth:\n  type: BASIC\n  user: ${HIDDEN}\n  code: ${HIDDEN}\ncity: Lyon`,
	],
	[
		`- {id: a, password: ${S}, city: Lyon}`,
		`- {id: a, password: ${HIDDEN}, city: Lyon}`,
	],
	[
		`credentials: {user: bob, more: {x: "${S}"}}\ncity: Lyon`,
		`credentials: {user: ${HIDDEN}, more: {x: "${HIDDEN}"}}\ncity: Lyon`,
	],
	[`tokens:\n  - ${S}\n  - b\ncity: Lyon`, `tokens:\n  ${HIDDEN}\ncity: Lyon`],
	[`password: ab: ${S}\ncity: Lyon`, `password: ${HIDDEN}\ncity: Lyon`],
	[
		'server --password "none" --port 80',
		`server --password "${HIDDEN}" --port 80`,
	],
	['server --password=true', `server --password=${HIDDEN}`],
	[
		`curl -H "X-Api-Key: ${S}" https://shop.test`,
		`curl -H "X-Api-Key: ${HIDDEN}" https://shop.test`,
	],
	[
		`{"password":null,"token":"${S}","city":"Lyon"} sent`,
		`{"password":null,"token":"${HIDDEN}","city":"Lyon"} sent`,
	],
])('hides only the secret: %s', (text, safe) => {
	expect(hideText(text)).toBe(safe);
});

it.each([
	['password', S],
	['tokens', [S]],
	['api_keys', { shop: S }],
	['X-Api-Key', S],
	['authorization', S],
	['set-cookie', [S]],
	['credentials', { user: 'bob', more: { deep: S } }],
	['connectionString', `AccountKey=${S}`],
	['password', { name: S }],
	['password', [{ id: S, label: 'x' }]],
	['row', `{"password":{"type":"string","name":"${S}"}}`],
	['secretKeyId', S],
	['private_key_pem', S],
	['consumerKey', S],
	['pwd', S],
	['jwt', S],
	['env', [{ name: 'API_KEY', value: S }]],
	['env', { DB_PASS: S }],
	['headers', [{ key: 'Authorization', value: S }]],
	['args', ['--requirepass', S]],
	['args', ['--user', 'bob', `--password=${S}`]],
	['pair', ['password', S]],
	[
		'Test',
		['CMD-SHELL', `curl -H "Authorization: Bearer ${S}" http://localhost`],
	],
	['body', `{"password":"${S}","city":"Lyon"}`],
	['log', `start\n{"level":"info","token":"${S}"}\nend`],
	['command', ['curl', '-u', `bob:${S}`, 'https://shop.test']],
	['Test', ['CMD', 'redis-cli', '-a', S, 'ping']],
	['args', ['run', `--api-key=made up ${S}`, '-v']],
	['args', [`DB_PASSWORD=made up ${S}`]],
	['Cmd', ['mysql', `-p${S}`]],
	['previewLabels', [`traefik.http.middlewares.a.basicauth.users=bob:${S}`]],
	['labels', { 'traefik.http.middlewares.a.basicauth.users': `bob:${S}` }],
	['users', `bob:$2y$05$${S}abcdefgh`],
	['webhookUrl', `https://shop.test/a/${S}`],
	['input', { id: 'db_password', type: 'STRING', defaults: S }],
	['input', { id: 'x', type: 'SECRET', defaults: S }],
])('leaves no secret in a record: %s %j', (name, value) => {
	const safe = JSON.stringify(hide({ [name]: value }));
	expect(safe).not.toContain(S);
	expect(safe).toContain(HIDDEN);
});

it('keeps what is no secret in a record', () => {
	const record = {
		max_tokens: 4096,
		usage: { prompt_tokens: 12, total_tokens: 40 },
		tokens: 512,
		labels: [{ key: 'team', value: 'shop' }],
		has_password: true,
		password: null,
		token: '',
		authentication_method: 'none',
		schema: { required: ['password', 'city'] },
		secret_name: 'shop-db',
		public_key: 'ssh-ed25519 AAAA',
		text: 'two\nlines',
	};
	expect(hide(record)).toEqual(record);
});

it('shows only the server of a webhook, and hides a login', () => {
	expect(hideAddress('https://bob:pw@hooks.shop.test:8443/a/b?c=d')).toBe(
		`https://${HIDDEN}@hooks.shop.test:8443/${HIDDEN}`,
	);
	expect(hideAddress('https://shop.test/a?b=1', true)).toBe(
		`https://shop.test/${HIDDEN}`,
	);
	expect(hideAddress('https://shop.test/a?b=1')).toBe(
		'https://shop.test/a?b=1',
	);
});

it('knows a secret by its name in any spelling', () => {
	for (const name of [
		'dbPassword',
		'DB-PASSWORD',
		'x.api.key',
		'APIKey',
		'access_token_value',
		'PGPASSWORD',
		'refreshTokens',
		'awsSecretAccessKey',
		'routing_key',
	])
		expect([name, secretName(name)]).toEqual([name, true]);
	for (const name of [
		'maxTokens',
		'total_tokens',
		'sshKeyId',
		'token_count',
		'primaryKey',
		'author',
		'keyboard',
		'monkey',
		'compass',
		'PWD',
		'passed',
		'auth_type',
	])
		expect([name, secretName(name)]).toEqual([name, false]);
});

it('refuses the mark for a hidden value', () => {
	expect(() => refuseMarks({ a: [{ b: `x${HIDDEN}` }] })).toThrow(
		'Nothing was changed',
	);
	expect(() => refuseMarks({ a: 'hidden' })).not.toThrow();
});

it('hides what is written out in code, and leaves its names and calls', () => {
	const code = [
		"import { getToken } from './token';",
		'type Login = { token: string; password?: string };',
		'export async function main(token: string, apiKey = process.env.API_KEY) {',
		"\tconst password = await wmill.getVariable('f/shop/key');",
		"\tconst secret = 'made-up-1';",
		'\tlet api_key = "made-up-2";',
		'\t// password: made-up-3',
		"\tif (token === 'made-up-4') return login(token, { token: token });",
		'\tawait fetch(`https://shop.test/a?token=${token}`, { headers: { Authorization: `Bearer ${token}` } });',
		"\tawait fetch('https://bob:made-up-5@shop.test', { headers: { Authorization: 'Bearer made-up-6' } });",
		"\tconst tokens = ['made-up-7'];",
		'\tconst pin_code = 1234567;',
		"\tconst login = { password: { value: 'made-up-9' }, list: [{ name: 'api_key', value: 'made-up-10' }] };",
		"\tconst form = { password: { type: 'string', default: 'made-up-11' }, token: { value: token } };",
		"\tconst found = sql`ALTER USER bob PASSWORD 'made-up-8'`;",
		'}',
	].join('\n');
	const shown = hideText(code, undefined, true);
	expect(shown).not.toMatch(/made-up|1234567/);
	const lines = shown.split('\n');
	for (const n of [0, 1, 2, 3, 8, 15])
		expect(lines[n]).toBe(code.split('\n')[n]);
	expect(lines[7]).toContain('return login(token, { token: token });');
	expect(lines[13]).toContain(
		"{ type: 'string', default: '[hidden]' }, token: { value: token } }",
	);
});

it('leaves the form of a secret readable, without its values', () => {
	expect(
		hide({
			credentials: {
				type: 'string',
				word: 'made-up',
				deep: { word: 'made-up' },
				properties: { word: { type: 'string', default: 'made-up' } },
			},
		}),
	).toEqual({
		credentials: {
			type: 'string',
			word: HIDDEN,
			deep: { word: HIDDEN },
			properties: { word: { type: 'string', default: HIDDEN } },
		},
	});
	expect(
		hide({ api_tokens: 314159, tokens: 4096, max_tokens: '4096' }),
	).toEqual({ api_tokens: HIDDEN, tokens: 4096, max_tokens: '4096' });
	expect(hide({ config: '{"function":"token=madeUp1"}' })).toEqual({
		config: `{"function":"token=${HIDDEN}"}`,
	});
	expect(
		hide({
			password: {
				type: 'string',
				minLength: 8,
				pattern: '^a',
				default: 'made-up',
				enum: ['made-up'],
			},
		}),
	).toEqual({
		password: {
			type: 'string',
			minLength: 8,
			pattern: '^a',
			default: HIDDEN,
			enum: [HIDDEN],
		},
	});
	expect(
		hide({ login: 1, password: { type: 'basic', word: 'made-up' } }),
	).toEqual({
		login: 1,
		password: { type: HIDDEN, word: HIDDEN },
	});
	// Data holds no forms: a row can have a column called password with any of these below it.
	expect(
		hide(
			{ password: { type: 'string', name: 'made-up', id: 7, on: true } },
			'',
			true,
		),
	).toEqual({
		password: { type: HIDDEN, name: HIDDEN, id: HIDDEN, on: true },
	});
});

it('hides a value in JSON where it stands, and changes nothing else', () => {
	const row =
		'{ "id": 9007199254740993, "price": 1.10, "password": "made-up", "big": 1e400, "a\\u0062": "\\u00e9" }';
	expect(hide({ log: row })).toEqual({
		log: row.replace('"made-up"', `"${HIDDEN}"`),
	});
	const lines = `start\n${row}\n[9007199254740993, {"token": ["made-up", 12345678901234567890]}]\nend 9007199254740993`;
	expect(hide({ log: lines })).toEqual({
		log: lines
			.replace('"made-up", 12345678901234567890', `"${HIDDEN}", "${HIDDEN}"`)
			.replace('"made-up"', `"${HIDDEN}"`),
	});
	const inside = `{"n": 9007199254740993, "body": ${JSON.stringify(row)}}`;
	expect(hide({ log: inside })).toEqual({
		log: inside.replace('\\"made-up\\"', `\\"${HIDDEN}\\"`),
	});
	// A name can be there twice, and only one of the two is read by a parser.
	for (const twice of [
		'{"password":"made-up","password":null}',
		'{"a":{"x":"password=made-up","x":1},"token":"made-up"}',
	])
		expect(JSON.stringify(hide({ log: twice }))).not.toContain('made-up');
	expect(hide({ log: '['.repeat(5000) + ']'.repeat(5000) })).toEqual({
		log: HIDDEN,
	});
	const long = `[${`{"password":"${'x'.repeat(3000)}","id":9007199254740993},`.repeat(3000)}"${'\\n'.repeat(2_000_000)}"]`;
	const before = process.cpuUsage();
	expect(hide({ log: long })).toEqual({
		log: long.replace(/x{3000}/g, HIDDEN),
	});
	expect(process.cpuUsage(before).user).toBeLessThan(5_000_000);
});

it('names the servers of a record and of a text', () => {
	expect(
		servers({ url: 'jdbc:postgresql://bob:pw@db.test:5432/shop', user: 'bob' }),
	).toEqual(['jdbc:postgresql://db.test:5432']);
	expect(servers('uri: https://shop.test/a?b=1\nuser: bob')).toEqual([
		'https://shop.test',
	]);
	expect(servers('uri: https://{{ vars.Host }}:80/{{ vars.path }}')).toEqual([
		'https://{{ vars.host }}:80',
	]);
	expect(servers({ host: 'db.test', port: 5432 })).toEqual([
		'host=db.test',
		'port=5432',
	]);
	expect(servers('  host: db.test\n  user: bob')).toEqual(['host=db.test']);
});

it('grows no faster than the length of a text', () => {
	// The time this takes on its own: what other jobs use on a busy machine
	// doesn't count, and a slow one is as slow for the short texts.
	const cost = (scale: number) => {
		const before = process.cpuUsage();
		for (const text of [
			'a'.repeat(25_000 * scale),
			'a-'.repeat(12_500 * scale),
			'password '.repeat(3_125 * scale),
			'password:'.repeat(3_125 * scale),
			'"'.repeat(25_000 * scale),
			'https://'.repeat(3_125 * scale),
			`password="${'x'.repeat(25_000 * scale)}`,
			'curl -u '.repeat(3_125 * scale),
			'mysql '.repeat(3_750 * scale),
			'docker login '.repeat(2_500 * scale),
			'password=x '.repeat(6_250 * scale),
			'password=x;'.repeat(2_500 * scale),
			'password=$a$ '.repeat(2_500 * scale),
			'password: """a'.repeat(1_875 * scale),
			"password='".repeat(2_500 * scale),
			'key: [{('.repeat(3_125 * scale),
			'name: a, value: b, '.repeat(1_250 * scale),
			'- name: token\n'.repeat(1_875 * scale),
			'name=token,a=b,'.repeat(1_875 * scale),
			'password:\n'.repeat(2_500 * scale),
			' '.repeat(25_000 * scale),
			'\n'.repeat(25_000 * scale),
			`password: a${' '.repeat(25_000 * scale)}b`,
			`password: a${';'.repeat(25_000 * scale)}b`,
			`{"a":1, "b":"${' '.repeat(25_000 * scale)}c"}`,
			`https://${'.'.repeat(25_000 * scale)}a`,
			'password: *a\na: &a b\n'.repeat(1_250 * scale),
			'{password: x '.repeat(1_875 * scale),
			'name: token, value: [{('.repeat(1_250 * scale),
			'password: {a: '.repeat(1_250 * scale),
		]) {
			hide({ log: text });
			hideText(text, undefined, true);
		}
		const { user, system } = process.cpuUsage(before);
		return user + system;
	};
	cost(1); // the first run also compiles
	const short = Math.min(cost(1), cost(1));
	// Four times the text: 4 when time follows length, 16 when it follows its square.
	expect(cost(4) / short).toBeLessThan(10);
});
