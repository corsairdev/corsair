import { meta } from '@/components/site/lab/home/metadata';
import { pages } from '@/components/site/lab/home/product-copy';
import { ProductPage } from '@/components/site/lab/home/product-page';
import { products } from '@/components/site/lab/home/products';

export const metadata = meta(
	'/team',
	products.team.name + ' · ' + pages.team.title.join(' '),
	pages.team.intro,
);
export default function Page() {
	return <ProductPage product="team" />;
}
