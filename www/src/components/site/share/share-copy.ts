import { comparisonBySlug, vsName } from '@/content/compare/gateway';
import { getClientPage } from '@/lib/client-pages';
import { getGatewayContent } from '@/lib/gateway-content';
import { skillApps, skillBySlug } from '@/lib/gateway-skills';
import { withMcp } from '@/lib/integration-seo';
import { getUseCase } from '@/lib/use-cases';
import { article } from '../blog/journal';
import { heroes, storySubject } from '../drawing/prints/subjects';
import { integration } from '../integrations/data';
import { count } from '../kit/numbers';
import { featurePages } from '../products/feature-copy';
import { pages } from '../products/product-copy';
import { slugs } from '../shell/products';
import { departments } from '../use-cases/departments';
import type { Card } from './share-cards';
import { fixed } from './share-cards';

export async function shareCopy(path: string[]): Promise<Card | undefined> {
	const [section, slug, client, other] = path;
	const own = fixed.get(path.join('/'));
	if (own) return own;
	if (path.length === 1) {
		const feature = Object.values(featurePages).find(
			(page) => page.path === '/' + section,
		);
		if (feature)
			return { title: feature.title, detail: feature.name, drawing: 'agents' };
		const product = slugs.find((id) => id === section);
		if (!product) return fixed.get(section);
		const page = pages[product];
		return {
			title: page.title.join('\n'),
			drawing: heroes[product],
			detail: page.detail,
		};
	}
	if (section === 'integrations') {
		// The later pages of the list.
		if (slug === 'page') return fixed.get(section);
		const app = await integration(slug);
		if (!app || path.length > 4) return;
		const card = {
			title: app.sdkOnly ? app.name + ' SDK' : withMcp(app.name),
			detail: count(app.count, 'operation'),
			drawing: 'jack',
			marks: [app.id],
		};
		if (path.length === 2) return card;
		if (path.length === 3) {
			const guide = await getClientPage(slug, client);
			if (!guide) return;
			return { ...card, title: app.name + ' in ' + guide.client.name };
		}
		if (client !== 'and') return;
		const second = await integration(other);
		if (!second) return;
		return {
			...card,
			title: app.name + ' and ' + second.name,
			detail:
				count(app.count, 'operation') +
				' + ' +
				count(second.count, 'operation'),
			marks: [slug, other],
		};
	}
	if (path.length !== 2) return;
	if (section === 'use-cases') {
		const department = departments.find((item) => item.slug === slug);
		if (department)
			return {
				title: department.name,
				detail: department.summary,
				drawing: 'board',
			};
		const job = getUseCase(slug);
		if (job)
			return {
				title: job.name,
				detail: 'Agent use case',
				drawing: storySubject(slug),
			};
	}
	if (section === 'skills') {
		const skill = skillBySlug((await getGatewayContent()).skills, slug);
		if (skill) {
			const marks = skillApps(skill).slice(0, 2);
			return {
				title: skill.name,
				detail: 'Agent skill',
				drawing: marks.length ? 'jack' : 'board',
				marks,
			};
		}
	}
	if (section === 'blog') {
		const post = await article(slug);
		if (post)
			return {
				title: post.title,
				detail: post.publishedAt.slice(0, 10),
				drawing: storySubject(slug),
			};
	}
	if (section === 'compare') {
		const item = comparisonBySlug(slug);
		if (item || slug === 'nango')
			return {
				title: 'Corsair vs ' + (item ? vsName(item) : 'Nango'),
				detail: 'Compare integrations',
				drawing: 'agents',
			};
	}
}
