import { meta } from '@/components/site/lab/home/metadata';
import { pages } from '@/components/site/lab/home/product-copy';
import { ProductPage } from '@/components/site/lab/home/product-page';
import { products } from '@/components/site/lab/home/products';

export const metadata = meta(
	'/board',
	products.board.name + ' · ' + pages.board.title.join(' '),
	pages.board.intro,
);
export default function Page() {
	return <ProductPage product="board" />;
}
