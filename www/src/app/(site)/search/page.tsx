import {
	FeaturePage,
	featureMeta,
} from '@/components/site/products/feature-page';

export const metadata = featureMeta('search');
export default function Page() {
	return <FeaturePage slug="search" />;
}
