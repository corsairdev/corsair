import { HIDDEN, hide, restore } from './hidden';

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
	for (const file of [COMPOSE.replace(/ {4}labels:\n.*\n/, ''), MANIFEST]) {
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
		'a password in an address',
		`services:\n  web:\n    labels:\n      - link=https://sam:${HIDDEN}@example.org/x\n`,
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
