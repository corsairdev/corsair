import type { UseCase } from '@/lib/use-cases';

const SITE_URL = 'https://corsair.dev';

export function useCaseUrl(slug: string) {
	return `${SITE_URL}/use-cases/${slug}`;
}

export function buildUseCaseHubJsonLd(
	useCases: Pick<UseCase, 'slug' | 'name'>[],
) {
	return {
		'@context': 'https://schema.org',
		'@type': 'ItemList',
		name: 'Corsair use cases',
		itemListElement: useCases.map((useCase, index) => ({
			'@type': 'ListItem',
			position: index + 1,
			name: useCase.name,
			url: useCaseUrl(useCase.slug),
		})),
	};
}
