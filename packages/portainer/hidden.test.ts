import { HIDDEN, hide, restore, Unreadable } from './hidden';

const COMPOSE = `# our shop
x-common: &common
  TZ: Europe/Berlin
  SHARED_SECRET: fixture-one # rotate
services:
  db:
    image: postgres:17
    environment:
      <<: *common
      POSTGRES_PASSWORD: "fixture-two"
      POSTGRES_USER: \${DB_USER}
      PORT: 5432
      EMPTY:
    command: ["postgres", "-c", "log_statement=all"]
  web:
    build:
      context: .
      args:
        - NPM_TOKEN=fixture-three
        - PLAIN
    environment:
      - API_KEY=fixture-four
      - URL=\${URL}
      - DEFAULTED=\${KEY:-fixture-five}
      - 'DATABASE_URL=postgres://shop:fixture-six@db/shop'
    labels:
      - link=https://sam:fixture-seven@example.org/x
  job: { image: busybox, environment: { TOKEN: fixture-eight, N: 1 } }
  cert:
    environment:
      KEY: |
        -----BEGIN-----
        fixture-nine
        -----END-----
      LAST: fixture-ten
configs:
  app:
    content: |
      password=fixture-eleven
`;
const MANIFEST = `apiVersion: v1
kind: Secret
metadata:
  name: shop
data:
  password: Zml4dHVyZS1vbmU=
stringData:
  token: fixture-two
---
apiVersion: apps/v1
kind: Deployment
metadata:
  name: web
spec:
  template:
    spec:
      containers:
        - name: web
          image: nginx
          args: ["--quiet"]
          env:
            - name: KEY
              value: fixture-three
            - name: FROM_SECRET
              valueFrom:
                secretKeyRef: { name: shop, key: token }
        - name: side
          image: busybox
          env: [{ name: KEY, value: fixture-four }]
`;

it('hides values and keeps the rest of a Compose file as it is', () => {
	const shown = hide(COMPOSE);
	expect(shown).not.toContain('fixture');
	for (const kept of [
		'# our shop',
		'image: postgres:17',
		`POSTGRES_PASSWORD: "${HIDDEN}"`,
		`SHARED_SECRET: "${HIDDEN}" # rotate`,
		'POSTGRES_USER: ${DB_USER}',
		`- "NPM_TOKEN=${HIDDEN}"`,
		'- URL=${URL}',
		'- PLAIN',
		'command: ["postgres", "-c", "log_statement=all"]',
		`https://sam:${HIDDEN}@example.org/x`,
	])
		expect(shown).toContain(kept);
});

it('hides secrets and variables in a Kubernetes manifest', () => {
	const shown = hide(MANIFEST);
	expect(shown).not.toContain('fixture');
	expect(shown).not.toContain('Zml4');
	expect(shown).toContain('args: ["--quiet"]');
	expect(shown).toContain('secretKeyRef: { name: shop, key: token }');
	expect(shown.split('\n')).toHaveLength(MANIFEST.split('\n').length);
});

it('puts every value back where the new file says it is hidden', () => {
	for (const file of [COMPOSE, MANIFEST]) {
		const back = restore(
			hide(file)
				.replace('postgres:17', 'postgres:18')
				.replace('image: nginx', 'image: nginx:2'),
			file,
		);
		expect(back).not.toContain(HIDDEN);
		expect(back).toMatch(/postgres:18|nginx:2/);
		// Read again, both files hold the same values.
		const again = restore(hide(back), back);
		expect(again).toBe(back);
		for (const word of file.match(/fixture-\w+|Zml4\w+=/g) ?? [])
			expect(back).toContain(word);
	}
	expect(restore('services: {}', COMPOSE)).toBe('services: {}');
});

it('takes a new value beside hidden ones, and values without quotes', () => {
	const back = restore(
		`services:\n  db:\n    environment:\n      POSTGRES_PASSWORD: ${HIDDEN}\n      NEW: abc\n  web:\n    environment:\n      - API_KEY=${HIDDEN}\n`,
		COMPOSE,
	);
	expect(back).toContain('POSTGRES_PASSWORD: "fixture-two"');
	expect(back).toContain('NEW: abc');
	expect(back).toContain('- "API_KEY=fixture-four"');
});

it.each([
	[
		'a variable the old file does not have',
		`services:\n  db:\n    environment:\n      OTHER: ${HIDDEN}\n`,
	],
	[
		'a variable of another service',
		`services:\n  web:\n    environment:\n      POSTGRES_PASSWORD: ${HIDDEN}\n`,
	],
	[
		'a password for another host',
		`services:\n  web:\n    labels:\n      - link=https://sam:${HIDDEN}@example.com/x\n`,
	],
	['a file that is no YAML', `services:\n  db: [${HIDDEN}\n\t- x`],
])('refuses %s', (_, file) => {
	expect(() => restore(file, COMPOSE)).toThrow();
});

it('does not show a file it cannot read', () => {
	expect(() => hide('a: [\n\tb: {{ .Values.password }}')).toThrow();
});

test('hides a Secret and a ConfigMap, in a list too', () => {
	const one = (kind: string, field: string) =>
		`{ kind: ${kind}, metadata: { name: a }, ${field}: { key: private } }`;
	for (const [kind, field] of [
		['Secret', 'data'],
		['Secret', 'stringData'],
		['ConfigMap', 'data'],
		['ConfigMap', 'binaryData'],
	] as const)
		for (const file of [
			one(kind, field),
			`kind: List\nitems:\n  - ${one('Pod', 'spec')}\n  - ${one(kind, field)}\n`.replace(
				'spec: { key: private }',
				'spec: {}',
			),
		]) {
			const shown = hide(file);
			expect(shown).not.toContain('private');
			expect(shown).toContain('key: "<hidden>"');
			expect(restore(shown, file)).toBe(file.replace('private', '"private"'));
		}
	expect(hide(one('Role', 'data'))).toContain('private');
});

const containers = (...names: string[]) =>
	`kind: Pod\nmetadata: { name: shop }\nspec:\n  containers:\n${names.map((name) => `    - name: ${name}\n      env: [{ name: TOKEN, value: "of-${name}" }]\n`).join('')}`;
const secret = (name: string, namespace = 'a') =>
	`kind: Secret\nmetadata: { name: ${name}, namespace: ${namespace} }\nstringData:\n  token: "of-${name}-${namespace}"\n`;

test('gives a value back to its own container and resource when their order changes', () => {
	const pod = restore(
		hide(containers('web', 'side')).replace(
			/( {4}- name: web\n.*\n)(.*\n.*\n)/,
			'$2$1',
		),
		containers('web', 'side'),
	);
	expect(pod).toBe(containers('side', 'web'));
	const all = [secret('x'), secret('y'), secret('x', 'b')];
	const shown = all.map(hide).reverse().join('---\n');
	expect(restore(shown, all.join('---\n'))).toBe(
		[...all].reverse().join('---\n'),
	);
});

test.each([
	[
		'two containers with one name',
		containers('web', 'web').replace('of-web', 'other'),
	],
	[
		'two resources with one name',
		`${secret('x')}---\n${secret('x').replace('of-x', 'other')}`,
	],
	['a resource without a name', secret('x').replace('name: x, ', '')],
])('gives no value back to %s', (_, file) => {
	expect(hide(file)).toContain(HIDDEN);
	expect(() => restore(hide(file), file)).toThrow();
});

test('hides what looks like a variable where Kubernetes takes it as the value', () => {
	for (const value of ['$PASSWORD', '${PASSWORD}']) {
		expect(hide(secret('x').replace('of-x-a', value))).not.toContain(
			'PASSWORD',
		);
		expect(hide(containers('web').replace('of-web', value))).not.toContain(
			'PASSWORD',
		);
	}
});

test('hides a value that is written in another place', () => {
	const file =
		'x-one: &one private\nx-two: &two A=private\nservices:\n  a: { environment: { KEY: *one } }\n  b: { environment: [*two] }\n';
	const shown = hide(file);
	expect(shown).not.toContain('private');
	expect(shown).toContain('&one');
	expect(restore(shown, file)).toContain('"A=private"');
});

// In each of these a Secret does not look like one where its values are.
test.each([
	[
		'a kind from a merge',
		'base: &base { kind: Secret, metadata: { name: x } }\none:\n  <<: *base\n  stringData: { TOKEN: private }\n',
	],
	[
		'a kind given twice',
		'kind: Role\nkind: Secret\nmetadata: { name: x }\nstringData: { TOKEN: private }\n',
	],
	[
		'a key from an anchor',
		'word: &word kind\nmetadata: { name: x }\n*word : Secret\nstringData: { TOKEN: private }\n',
	],
	[
		'a key that is a list',
		'kind: Secret\nmetadata: { name: x }\n? [a, b]\n: { TOKEN: private }\n',
	],
	[
		'the merge of YAML 1.1',
		'%YAML 1.1\n---\nbase: &base { kind: Secret }\none:\n  <<: *base\n  stringData: { TOKEN: private }\n',
	],
])(
	'hides every value of a file with %s, and takes no edit with a hidden one',
	(_, file) => {
		const shown = hide(file);
		expect(shown).not.toMatch(/private|Secret/);
		expect(shown).toContain(HIDDEN);
		expect(() => restore(shown, file)).toThrow();
		expect(() =>
			restore(secret('x').replace('of-x-a', HIDDEN), file),
		).toThrow();
		expect(() => restore(shown, secret('x'))).toThrow();
		// A whole new file without a hidden value needs nothing from the old one.
		expect(restore('kind: Pod\n', file)).toBe('kind: Pod\n');
	},
);

const two = (a: string, b: string) =>
	`services:\n  a: { environment: { TOKEN: ${a} } }\n  b: { environment: { TOKEN: ${b} } }\n`;
test('gives one text back to two places only when both had the same value', () => {
	expect(() =>
		restore(two(`&t ${HIDDEN}`, '*t'), two('one', 'other')),
	).toThrow();
	expect(restore(two(`&t ${HIDDEN}`, '*t'), two('one', 'one'))).toBe(
		two('&t "one"', '*t'),
	);
	expect(() =>
		restore(
			two(`&t ${HIDDEN}`, '*t'),
			'services: { a: { environment: { TOKEN: one } } }',
		),
	).toThrow();
});

test('hides build arguments and texts that come in through an anchor', () => {
	const file =
		'x-build: &build { context: ., args: [TOKEN=private] }\nx-configs: &configs { app: { content: private } }\nservices: { a: { build: *build } }\nconfigs: *configs\n';
	expect(hide(file)).not.toContain('private');
	expect(restore(hide(file), file)).toContain('"TOKEN=private"');
});

test('gives a number back as it was written', () => {
	const file = two('1.10', '12345678901234567890');
	expect(hide(file)).not.toMatch(/\d/);
	expect(restore(hide(file), file)).toBe(file);
});

test('gives up on a file that repeats itself without end', () => {
	const levels = Array.from(
		{ length: 15 },
		(_, n) =>
			`x${n + 1}: &x${n + 1} { ${'abcdefgh'
				.split('')
				.map((key) => `${key}: *x${n}`)
				.join(', ')} }`,
	);
	const file = `x0: &x0 { a: b }\n${levels.join('\n')}\nservices: { a: { environment: *x15 } }\n`;
	const start = Date.now();
	expect(() => hide(file)).toThrow();
	expect(Date.now() - start).toBeLessThan(5000);
	expect(() => hide(`a: ${'b'.repeat(1_000_001)}`)).toThrow();
});

test.each([
	[
		'a label',
		'services:\n  a:\n    labels: { kind: worker }\n    build: { context: ., args: [TOKEN=private] }\nconfigs: { app: { content: private } }\n',
	],
	[
		'a service',
		'services:\n  kind: { build: { context: ., args: [TOKEN=private] } }\nconfigs: { app: { content: private } }\n',
	],
	[
		'a field beside the services',
		'kind: shop\nservices:\n  a: { build: { context: ., args: [TOKEN=private] } }\nconfigs: { app: { content: private } }\n',
	],
])('a Compose file with %s called kind stays one', (_, file) => {
	const shown = hide(file);
	expect(shown).not.toContain('private');
	expect(shown).toContain(`"TOKEN=${HIDDEN}"`);
	expect(restore(shown, file)).toContain('"TOKEN=private"');
});

test('hides a token in an address, the options of a volume and what kubectl keeps', () => {
	const compose =
		'services:\n  a:\n    build: https://private@example.org/a.git\n    labels: [mail=sam@example.org, "u=https://example.org/@sam"]\nvolumes:\n  data: { driver_opts: { o: "username=sam,password=private", type: cifs } }\n';
	const shown = hide(compose);
	expect(shown).not.toContain('private');
	expect(shown).toContain(`https://${HIDDEN}@example.org/a.git`);
	expect(shown).toContain(
		'[mail=sam@example.org, "u=https://example.org/@sam"]',
	);
	expect(restore(shown, compose)).toContain(
		'https://private@example.org/a.git',
	);
	expect(restore(shown, compose)).toContain('password=private');
	expect(() =>
		restore(shown.replace('example.org/a.git', 'example.com/a.git'), compose),
	).toThrow();
	const applied = `kind: Secret\nmetadata:\n  name: x\n  annotations:\n    kubectl.kubernetes.io/last-applied-configuration: |\n      {"stringData":{"token":"private"}}\n`;
	expect(hide(applied)).not.toContain('private');
	expect(restore(hide(applied), applied)).toContain('private');
});

test('hides every value of a file with a key that is used again elsewhere', () => {
	const file =
		'services:\n  a:\n    environment: { &token TOKEN: private }\n    command: [*token]\n';
	expect(hide(file)).not.toContain('private');
	expect(() => restore(hide(file), file)).toThrow();
});

it.each([
	'https://example.org?owner=@sam',
	'https://example.org#@sam',
	'https://example.org:8080/path?owner=@sam',
	'https://example.org:8080?owner=@sam',
	'https://example.org/a:b@c',
	'postgres://db?user=a:b@c',
])('leaves an address without a sign-in as it is: %s', (link) => {
	const file = `services:\n  web:\n    labels:\n      - link=${link}\n`;
	expect(hide(file)).toBe(file);
});

it.each([
	[
		'https://sam:private@example.org:8080/x?y=@z',
		`https://sam:${HIDDEN}@example.org:8080/x?y=@z`,
	],
	['https://private@example.org?y=@z', `https://${HIDDEN}@example.org?y=@z`],
	['postgres://sam:priv/ate?#x@db/shop', `postgres://sam:${HIDDEN}@db/shop`],
	['redis://:private@cache:6379', `redis://:${HIDDEN}@cache:6379`],
])('hides the sign-in and nothing after it: %s', (link, shown) => {
	const file = `services:\n  web:\n    labels:\n      - link=${link}\n`;
	expect(hide(file)).toBe(file.replace(link, shown));
	expect(restore(hide(file), file)).toBe(file);
});

const label = (value: string) =>
	`services:\n  web:\n    image: nginx\n    labels:\n      link: ${value}\n`;
it.each([
	['escaped slashes', String.raw`"https:\/\/sam:private@example.org/x"`],
	['an escaped colon', String.raw`"https\x3a//sam:private@example.org/x"`],
	['an escaped sign', String.raw`"https://sam:private\u0040example.org/x"`],
	['a line that goes on', '"https://sam:\\\n        private@example.org/x"'],
	[
		'a token behind escaped slashes',
		String.raw`"https:\/\/private@example.org/x"`,
	],
	[
		'a database with an escaped scheme',
		String.raw`"postg\x72es:\/\/sam:private@db/shop"`,
	],
	['an apostrophe', `https://sam:it's-private@example.org/x`],
	['a doubled apostrophe', `'https://sam:it''s-private@example.org/x'`],
	[
		'JSON in a value',
		String.raw`'{"link":"https:\/\/sam:private@example.org"}'`,
	],
	['a comment', String.raw`x # https:\/\/sam:private@example.org`],
	['an anchor', String.raw`&link "https\x3a//sam:private@example.org/x"`],
])('hides a sign-in written with %s', (_, value) => {
	const shown = hide(label(value));
	expect(shown).not.toContain('private');
	expect(shown).toContain(HIDDEN);
	expect(shown).toContain('image: nginx');
	// Hiding what is hidden changes nothing.
	expect(hide(shown)).toBe(shown);
	// It comes back as it was, or not at all.
	let back: string | undefined;
	try {
		back = restore(shown, label(value));
	} catch (error) {
		expect(error).toBeInstanceOf(Unreadable);
	}
	if (back !== undefined) expect(back).toBe(label(value));
});

test('hides a sign-in in a name, and never gives one address the password of another', () => {
	const named = String.raw`services: { web: { labels: { "https\x3a//sam:private@example.org": x } } }`;
	expect(hide(named)).not.toContain('private');
	const two =
		label(String.raw`"https\x3a//sam:private-one@example.org/x"`) +
		'      other: https://sam:private-two@example.org/x\n';
	expect(hide(two)).not.toContain('private');
	expect(() => restore(hide(two), two)).toThrow(Unreadable);
});
