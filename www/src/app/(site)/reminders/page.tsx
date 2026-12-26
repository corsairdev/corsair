import {
	FeaturePage,
	featureMeta,
} from '@/components/site/products/feature-page';

export const metadata = featureMeta('reminders');
export default function Page() {
	return <FeaturePage slug="reminders" />;
}
