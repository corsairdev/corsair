import { createHmac } from 'node:crypto';
import ts from 'typescript';
import type {
	PluginWebhookContract,
	WebhookContractRequest,
} from '../packages/corsair/core/index.ts';

// What check-webhook-contract.ts holds a plugin's `webhookContract` to. Hub runs that contract on every delivery to a
// cloud app (apps/cloud-runtime/src/webhook-verify.mjs there); without one, the events of a plugin reach nobody in Cloud.

/** What the plugin was before this change: `null` for a new one. */
export type Before = { hadWebhooks: boolean; hadContract: boolean } | null;

/**
 * Whether this change owes a contract: a plugin that gets webhooks with it does, and one that has a contract keeps it.
 * The plugins from before the contract existed (12-2026) owe none until someone adds it.
 */
export function owesContract(before: Before): boolean {
	return before === null || before.hadContract || !before.hadWebhooks;
}

/** What an expression comes to, without the parentheses, `await`, casts and `!` (non-null) around it. */
function bare(node: ts.Expression): ts.Expression {
	let inner = node;
	while (
		ts.isParenthesizedExpression(inner) ||
		ts.isAwaitExpression(inner) ||
		ts.isAsExpression(inner) ||
		ts.isSatisfiesExpression(inner) ||
		ts.isNonNullExpression(inner)
	)
		inner = inner.expression;
	return inner;
}

const isTrue = (node: ts.Expression) =>
	bare(node).kind === ts.SyntaxKind.TrueKeyword;

/** What a name stands for where it is used: the nearest variable, function or parameter so called. Needs parent links. */
function declared(name: ts.Identifier): ts.Node | undefined {
	for (let scope: ts.Node = name.parent; scope; scope = scope.parent) {
		const found: ts.Node[] = [];
		const named = (node: ts.BindingName): boolean =>
			ts.isIdentifier(node)
				? node.text === name.text
				: node.elements.some(
						(element) => ts.isBindingElement(element) && named(element.name),
					);
		if (ts.isFunctionLike(scope))
			found.push(...scope.parameters.filter((param) => named(param.name)));
		if (
			ts.isCatchClause(scope) &&
			scope.variableDeclaration &&
			named(scope.variableDeclaration.name)
		)
			found.push(scope.variableDeclaration);
		if (
			(ts.isForStatement(scope) ||
				ts.isForOfStatement(scope) ||
				ts.isForInStatement(scope)) &&
			scope.initializer &&
			ts.isVariableDeclarationList(scope.initializer)
		)
			found.push(
				...scope.initializer.declarations.filter(({ name }) => named(name)),
			);
		if (ts.isSourceFile(scope) || ts.isBlock(scope))
			for (const statement of scope.statements) {
				if (ts.isVariableStatement(statement))
					found.push(
						...statement.declarationList.declarations.filter((declaration) =>
							named(declaration.name),
						),
					);
				if (
					ts.isFunctionDeclaration(statement) &&
					statement.name?.text === name.text
				)
					found.push(statement);
			}
		if (found[0]) return found[0];
	}
	return undefined;
}

const isConst = (node: ts.VariableDeclaration) =>
	(node.parent.flags & ts.NodeFlags.Const) !== 0;

/**
 * What a name was given: its function, its first value, and for one that isn't a constant every value set later. Nothing
 * for a parameter, a caught error, a loop's variable, or one taken out of an object.
 */
function valuesOf(name: ts.Identifier): ts.Node[] {
	const node = declared(name);
	if (!node) return [];
	if (ts.isFunctionDeclaration(node)) return [node];
	if (!ts.isVariableDeclaration(node) || !ts.isIdentifier(node.name)) return [];
	const values: ts.Node[] = node.initializer ? [node.initializer] : [];
	if (isConst(node)) return values;
	const visit = (at: ts.Node): void => {
		if (
			ts.isBinaryExpression(at) &&
			at.operatorToken.kind === ts.SyntaxKind.EqualsToken &&
			ts.isIdentifier(at.left) &&
			at.left.text === name.text &&
			declared(at.left) === node
		)
			values.push(at.right);
		ts.forEachChild(at, visit);
	};
	visit(name.getSourceFile());
	return values;
}

/** Anything but `null`, `undefined` and `''`, also through a constant: Hub drops a delivery with such a name. */
function isName(node: ts.Expression, seen: readonly ts.Node[] = []): boolean {
	const value = bare(node);
	if (ts.isIdentifier(value)) {
		if (value.text === 'undefined') return false;
		const given = valuesOf(value).filter(ts.isExpression);
		return (
			given.length === 0 ||
			given.some((one) => seen.includes(one) || isName(one, [...seen, one]))
		);
	}
	return !(
		value.kind === ts.SyntaxKind.NullKeyword ||
		(ts.isStringLiteralLike(value) && value.text === '')
	);
}

type Assertion = { actual: ts.Expression; expected: ts.Expression | 'truthy' };

/** What a call asserts, as jest, node:assert and chai write it. Nothing for any other call, or for one with `.not`. */
function assertionsOf(call: ts.CallExpression): Assertion[] {
	const [first, second] = call.arguments;
	const { expression } = call;
	if (ts.isIdentifier(expression))
		return expression.text === 'assert' && first
			? [{ actual: first, expected: 'truthy' }]
			: [];
	if (!ts.isPropertyAccessExpression(expression)) return [];
	const matcher = expression.name.text;

	let subject: ts.Expression = expression.expression;
	while (ts.isPropertyAccessExpression(subject)) {
		if (subject.name.text === 'not') return [];
		subject = subject.expression;
	}
	if (
		ts.isCallExpression(subject) &&
		ts.isIdentifier(subject.expression) &&
		subject.expression.text === 'expect'
	) {
		const actual = subject.arguments[0];
		if (!actual) return [];
		if (matcher === 'toBeTruthy') return [{ actual, expected: 'truthy' }];
		return first && /^(?:toBe|toEqual|toStrictEqual)$/.test(matcher)
			? [{ actual, expected: first }]
			: [];
	}

	if (!first) return [];
	if (matcher === 'ok') return [{ actual: first, expected: 'truthy' }];
	return second &&
		/^(?:equal|strictEqual|deepEqual|deepStrictEqual)$/.test(matcher)
		? [
				{ actual: first, expected: second },
				{ actual: second, expected: first },
			]
		: [];
}

/** Whether a test file asserts something `wanted` of what a contract's `part` answers. Read, not run: CI's test jobs run it. */
function asserts(
	test: string,
	part: 'verify' | 'eventName',
	wanted: (expected: Assertion['expected']) => boolean,
): boolean {
	// The factory's `webhookContract`, or the plugin's own export of it, like `polarWebhookContract`.
	if (!/webhookContract/i.test(test)) return false;
	const file = ts.createSourceFile(
		'a.test.ts',
		test,
		ts.ScriptTarget.Latest,
		true,
	);
	const calls: ts.CallExpression[] = [];
	const visit = (node: ts.Node): void => {
		if (ts.isCallExpression(node)) calls.push(node);
		ts.forEachChild(node, visit);
	};
	visit(file);

	/**
	 * Whether `node` is the answer of `part` itself, kept in a variable or asked through a function or not: `!verify(…)`
	 * and `verify(…) === false` are not.
	 */
	const answers = (node: ts.Expression, seen: readonly ts.Node[]): boolean => {
		const value = bare(node);
		const called = ts.isCallExpression(value);
		const name = called ? bare(value.expression) : value;
		if (called && ts.isPropertyAccessExpression(name))
			return name.name.text === part;
		if (!ts.isIdentifier(name)) return false;
		const given = valuesOf(name);
		if (given.length === 0) return called && name.text === part;
		return given.some((one) => {
			if (seen.includes(one)) return false;
			const next = [...seen, one];
			if (!called) return ts.isExpression(one) && answers(one, next);
			return ts.isFunctionLike(one)
				? returnsOf(one).some((returned) => answers(returned, next))
				: name.text === part;
		});
	};
	return calls
		.flatMap(assertionsOf)
		.some(({ actual, expected }) => wanted(expected) && answers(actual, []));
}

/** What a function returns, the functions inside it and what comes after a return left out. */
function returnsOf(fn: ts.SignatureDeclaration): ts.Expression[] {
	const body = 'body' in fn ? (fn.body as ts.ConciseBody | undefined) : null;
	if (!body) return [];
	if (!ts.isBlock(body)) return [body];
	const found: ts.Expression[] = [];
	const visit = (node: ts.Node): void => {
		if (ts.isFunctionLike(node)) return;
		if (ts.isReturnStatement(node) && node.expression)
			found.push(node.expression);
		if (!ts.isBlock(node)) return ts.forEachChild(node, visit);
		for (const statement of node.statements) {
			visit(statement);
			if (ts.isReturnStatement(statement) || ts.isThrowStatement(statement))
				return;
		}
	};
	visit(body);
	return found;
}

/** Whether a test file shows a contract accepting a delivery: one that refuses them all passes every forgery below. */
export function expectsAcceptance(test: string): boolean {
	return asserts(
		test,
		'verify',
		(expected) => expected === 'truthy' || isTrue(expected),
	);
}

/**
 * Whether a test file shows a contract naming an event. The scaffold's answers null until someone fills it in, and Hub
 * drops a delivery it has no name for without a word to anyone.
 */
export function expectsEventName(test: string): boolean {
	return asserts(
		test,
		'eventName',
		(expected) => expected !== 'truthy' && isName(expected),
	);
}

const SECRET = `whsec_${Buffer.from('k'.repeat(32)).toString('base64')}`;
const BODY = JSON.stringify({
	id: '1',
	type: 'example',
	event: 'example',
	data: {},
});
/** Where vendors put a signature or a token, by the headers the plugins read. */
const SIGNATURE_HEADERS = [
	'authorization',
	'svix-signature',
	'webhook-signature',
	'x-hook-secret',
	'x-hub-signature-256',
	'x-signature',
	'x-signature-v2',
	'x-webhook-signature',
	'x-webhook-token',
];

const delivery = (
	over: Partial<WebhookContractRequest> = {},
): WebhookContractRequest => ({
	headers: {},
	rawBody: BODY,
	query: {},
	url: 'https://hub.test/wh/plugin/1',
	...over,
});

/** Deliveries no vendor sent. `secret` is empty where the account has none saved: nothing may match it. */
function forgeries(): {
	name: string;
	request: WebhookContractRequest;
	secret: string;
}[] {
	const now = String(Math.floor(Date.now() / 1000));
	const emptyKey = createHmac('sha256', '').update(BODY).digest();
	const signed = (value: string) =>
		Object.fromEntries([
			...SIGNATURE_HEADERS.map((header) => [header, value]),
			['svix-id', 'msg_1'],
			['webhook-id', 'msg_1'],
			['svix-timestamp', now],
			['webhook-timestamp', now],
			['x-timestamp', now],
		]);
	return [
		{ name: 'no signature', request: delivery(), secret: SECRET },
		{
			name: 'a made-up signature',
			request: delivery({ headers: signed('v1,AAAA') }),
			secret: SECRET,
		},
		{
			name: 'no body',
			request: delivery({ rawBody: '' }),
			secret: SECRET,
		},
		{
			name: 'a body that is not JSON',
			request: delivery({ rawBody: '<html>', headers: signed('v1,AAAA') }),
			secret: SECRET,
		},
		{
			name: 'no signature while no secret is saved',
			request: delivery(),
			secret: '',
		},
		{
			name: 'an empty signature while no secret is saved',
			request: delivery({
				headers: signed(''),
				query: { secret: '', token: '' },
			}),
			secret: '',
		},
		// Anyone can make this one. Bare, as GitHub writes it, and in base64: a scheme that signs more than the body
		// needs its own test.
		...[
			['hex', emptyKey.toString('hex')],
			['sha256= hex', `sha256=${emptyKey.toString('hex')}`],
			['base64', emptyKey.toString('base64')],
		].map(([form, signature]) => ({
			name: `a signature made with an empty secret (${form}) while none is saved`,
			request: delivery({ headers: signed(signature!) }),
			secret: '',
		})),
	];
}

/** Every problem with a contract, from deliveries it has to refuse. Each answer Hub can't use is one too. */
export async function contractProblems(
	contract: PluginWebhookContract,
): Promise<string[]> {
	const problems: string[] = [];
	for (const part of ['verify', 'eventName'] as const)
		if (typeof contract[part] !== 'function')
			problems.push(`webhookContract.${part} is missing`);
	if (problems.length > 0) return problems;

	for (const { name, request, secret } of forgeries()) {
		const threw = (part: string, err: unknown) =>
			problems.push(
				`webhookContract.${part} throws on ${name} (${err instanceof Error ? err.message.split('\n')[0] : err}): Hub then asks the vendor to send it again`,
			);
		try {
			if ((await contract.verify(request, secret)) !== false)
				problems.push(`webhookContract.verify accepts ${name}`);
		} catch (err) {
			threw('verify', err);
		}
		try {
			const event = contract.eventName(request);
			if (event !== null && typeof event !== 'string')
				problems.push(
					`webhookContract.eventName answers ${typeof event} for ${name}: a name, or null for an event it doesn't know`,
				);
		} catch (err) {
			threw('eventName', err);
		}
	}
	return problems;
}
