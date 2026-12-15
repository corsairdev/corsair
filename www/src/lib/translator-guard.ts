// Keeps pages alive when the browser translates them.
//
// Chrome's built-in Google Translate (and Edge, Safari and translator
// extensions) swaps each text node it translates for its own <font> elements.
// React still holds the original text node, so the next time it removes that
// node or inserts something next to it, the DOM throws NotFoundError and the
// page drops to "Something went wrong". On /pricing, picking Yearly inserts a
// note before each plan's blurb, which the translator has already replaced,
// and that is enough to crash the page.
//
// React's issue for this (facebook/react#11538) has been open since 2017; this
// is the workaround suggested there. Calls that would succeed anyway are left
// alone: the guard only steps in where the DOM would have thrown. Hub runs the
// same guard (hub apps/app/src/lib/translator-guard.ts).

export type TranslatorConflict = 'removeChild' | 'insertBefore';

type GuardedProto = Pick<Node, 'removeChild' | 'insertBefore'>;

const INSTALLED = Symbol.for('corsair.translatorGuard');

export function installTranslatorGuard(
	onConflict?: (method: TranslatorConflict) => void,
	proto: GuardedProto | undefined = globalThis.Node?.prototype,
): boolean {
	if (!proto || INSTALLED in proto) return false;

	const removeChild = proto.removeChild;
	const insertBefore = proto.insertBefore;

	proto.removeChild = function <T extends Node>(this: Node, child: T): T {
		if (child.parentNode === this) return removeChild.call(this, child) as T;
		// The translator already took the node out. Skip the call instead of
		// throwing; anything else stays where it is.
		onConflict?.('removeChild');
		return child;
	} as Node['removeChild'];

	proto.insertBefore = function <T extends Node>(
		this: Node,
		node: T,
		reference: Node | null,
	): T {
		if (!reference || reference.parentNode === this) {
			return insertBefore.call(this, node, reference) as T;
		}
		onConflict?.('insertBefore');
		// Insert before whatever now holds the reference node in this parent, so
		// the order holds. If the node is no longer inside this one at all, add to
		// the end rather than lose what React is adding (a spinner, an error, a
		// form field).
		let anchor: Node | null = this.contains(reference) ? reference : null;
		while (anchor && anchor.parentNode !== this) anchor = anchor.parentNode;
		return insertBefore.call(this, node, anchor) as T;
	} as Node['insertBefore'];

	Object.defineProperty(proto, INSTALLED, { value: true });
	return true;
}
