import assert from 'node:assert/strict';
import { test } from 'node:test';
import { pluginCategories } from '@/lib/plugin-categories';
import { categoryIn, withCategory } from './category-link';

const { categories } = pluginCategories();
const [{ id, label }] = categories;

test('a category link opens its category, and an unknown one opens all apps', () => {
	assert.equal(categoryIn('?category=' + id, categories), label);
	assert.equal(categoryIn('?category=no-such-category', categories), '');
	assert.equal(categoryIn('', categories), '');
});

test('the address follows the choice and keeps its other parts', () => {
	const page = 'https://corsair.dev/integrations?ref=docs#new';
	const chosen = withCategory(page, label, categories);
	assert.equal(new URL(chosen).searchParams.get('category'), id);
	assert.equal(categoryIn(new URL(chosen).search, categories), label);
	assert.equal(withCategory(chosen, '', categories), page);
});
