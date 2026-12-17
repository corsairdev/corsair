import type { Metadata } from 'next';
import { pages } from '@/components/site/lab/home/product-copy';
import { ProductPage } from '@/components/site/lab/home/product-page';
import { products } from '@/components/site/lab/home/products';

export const metadata: Metadata = {
	title: products.apps.name + ' · ' + pages.apps.title.join(' '),
	description: pages.apps.intro,
	robots: { index: false },
};
export default function Page() {
	return <ProductPage product="apps" />;
}
