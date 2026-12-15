import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import type { TranslatorConflict } from './translator-guard';
import { installTranslatorGuard } from './translator-guard';

// Just enough of the DOM's child-list rules, including the NotFoundError a
// real browser throws, to run the guard under node.
function fakeDom() {
	class FakeNode {
		parentNode: FakeNode | null = null;
		childNodes: FakeNode[] = [];
		constructor(readonly name: string) {}

		removeChild(child: FakeNode): FakeNode {
			const at = this.childNodes.indexOf(child);
			if (at < 0) throw new Error('NotFoundError: removeChild');
			this.childNodes.splice(at, 1);
			child.parentNode = null;
			return child;
		}

		insertBefore(node: FakeNode, reference: FakeNode | null): FakeNode {
			if (reference && reference.parentNode !== this) {
				throw new Error('NotFoundError: insertBefore');
			}
			node.parentNode?.removeChild(node);
			const at = reference
				? this.childNodes.indexOf(reference)
				: this.childNodes.length;
			this.childNodes.splice(at, 0, node);
			node.parentNode = this;
			return node;
		}

		appendChild(node: FakeNode): FakeNode {
			return this.insertBefore(node, null);
		}

		contains(node: FakeNode | null): boolean {
			for (let at = node; at; at = at.parentNode) if (at === this) return true;
			return false;
		}
	}
	return FakeNode;
}

// installTranslatorGuard takes a DOM prototype. FakeNode implements only the
// child-list calls the guard wraps, and node:test has no DOM to build a real
// Node from, so its prototype goes in through `unknown` here, in one place.
const asNodeProto = (proto: object) => proto as unknown as Node;

const names = (node: { childNodes: { name: string }[] }) =>
	node.childNodes.map((c) => c.name);

// A button with an icon and a label, the label already translated.
function translatedButton() {
	const FakeNode = fakeDom();
	const conflicts: TranslatorConflict[] = [];
	assert.equal(
		installTranslatorGuard(
			(method) => conflicts.push(method),
			asNodeProto(FakeNode.prototype),
		),
		true,
	);
	const button = new FakeNode('button');
	const icon = button.appendChild(new FakeNode('svg'));
	const label = button.appendChild(new FakeNode('text'));
	return { FakeNode, conflicts, button, icon, label };
}

describe('installTranslatorGuard', () => {
	it('leaves ordinary DOM calls alone', () => {
		const { FakeNode, conflicts, button, icon, label } = translatedButton();
		const spinner = button.insertBefore(new FakeNode('spinner'), label);
		button.removeChild(icon);
		assert.equal(spinner.parentNode, button);
		assert.deepEqual(names(button), ['spinner', 'text']);
		assert.deepEqual(conflicts, []);
	});

	it('does not crash when the translator replaced the label (Chrome Translate)', () => {
		const { FakeNode, conflicts, button, icon, label } = translatedButton();
		// Translate takes the text node out and puts its own <font> in its place.
		const font = new FakeNode('font');
		button.insertBefore(font, label);
		button.removeChild(label);

		// React swaps the icon for a spinner, inserting before its label node.
		button.removeChild(icon);
		button.insertBefore(new FakeNode('spinner'), label);
		// Later it removes the label node it still holds.
		button.removeChild(label);

		assert.deepEqual(names(button), ['font', 'spinner']);
		assert.deepEqual(conflicts, ['insertBefore', 'removeChild']);
	});

	it('keeps the order when the translator wrapped the label instead', () => {
		const { FakeNode, button, icon, label } = translatedButton();
		const font = button.insertBefore(new FakeNode('font'), label);
		font.appendChild(label);

		button.removeChild(icon);
		button.insertBefore(new FakeNode('spinner'), label);
		assert.deepEqual(names(button), ['spinner', 'font']);

		// Removing a node that isn't a direct child is skipped, not redirected.
		button.removeChild(label);
		assert.equal(label.parentNode, font);
		assert.deepEqual(names(button), ['spinner', 'font']);
	});

	it('adds to the end when the reference now sits somewhere else on the page', () => {
		const { FakeNode, conflicts, button, label } = translatedButton();
		const elsewhere = new FakeNode('div');
		elsewhere.appendChild(label);

		button.insertBefore(new FakeNode('spinner'), label);
		button.removeChild(label);

		assert.deepEqual(names(button), ['svg', 'spinner']);
		assert.equal(label.parentNode, elsewhere);
		assert.deepEqual(conflicts, ['insertBefore', 'removeChild']);
	});

	it('installs once', () => {
		const { FakeNode } = translatedButton();
		assert.equal(
			installTranslatorGuard(undefined, asNodeProto(FakeNode.prototype)),
			false,
		);
	});

	it('does nothing without a DOM', () => {
		assert.equal(installTranslatorGuard(undefined, undefined), false);
	});
});
