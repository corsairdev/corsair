import {
	FeaturePage,
	featureMeta,
} from '@/components/site/products/feature-page';

export const metadata = featureMeta('history');
export default function Page() {
	return <FeaturePage slug="history" />;
}
