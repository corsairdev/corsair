import {
	FeaturePage,
	featureMeta,
} from '@/components/site/products/feature-page';

export const metadata = featureMeta('webhooks');
export default function Page() {
	return <FeaturePage slug="webhooks" />;
}
