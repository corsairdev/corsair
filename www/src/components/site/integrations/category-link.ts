export type Category = { id: string; label: string };

// The category in the address (?category=crm), so a filtered list can be shared.
export function categoryIn(search: string, categories: Category[]) {
	const id = new URLSearchParams(search).get('category');
	return categories.find((category) => category.id === id)?.label ?? '';
}

export function withCategory(
	href: string,
	label: string,
	categories: Category[],
) {
	const url = new URL(href);
	const id = categories.find((category) => category.label === label)?.id;
	if (id) url.searchParams.set('category', id);
	else url.searchParams.delete('category');
	return url.href;
}
