import type { Metadata } from 'next';
import { pages } from '@/components/site/lab/home/product-copy';
import { ProductPage } from '@/components/site/lab/home/product-page';
import { products } from '@/components/site/lab/home/products';

export const metadata: Metadata = {
	title: products.team.name + ' · ' + pages.team.title.join(' '),
	description: pages.team.intro,
	robots: { index: false },
};
export default function Page() {
	return <ProductPage product="team" />;
}
