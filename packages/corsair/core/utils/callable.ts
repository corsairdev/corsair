export type CallableProperty = (...args: readonly unknown[]) => unknown;

export function getCallableProperty(
	value: unknown,
	key: string,
): CallableProperty | undefined {
	if (!value || typeof value !== 'object') return undefined;

	const property = (value as Record<string, unknown>)[key];
	return typeof property === 'function'
		? (...args) => Reflect.apply(property, value, args)
		: undefined;
}

// Catalog operations are selected by path at runtime. Each plugin nests its
// bound functions differently, so every intermediate node needs narrowing.
export function walkToBoundFn(
	apiTree: unknown,
	op: string,
): CallableProperty | null {
	let node: unknown = apiTree;
	for (const seg of op.split('.')) {
		if (node == null || typeof node !== 'object') return null;
		// Own-property only: never traverse into inherited members, or ops like
		// `constructor` / `__proto__.constructor` would resolve to Object methods.
		if (!Object.prototype.hasOwnProperty.call(node, seg)) return null;
		node = (node as Record<string, unknown>)[seg];
	}
	return typeof node === 'function' ? (node as CallableProperty) : null;
}
