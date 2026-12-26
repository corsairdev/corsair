import {
	FeaturePage,
	featureMeta,
} from '@/components/site/products/feature-page';

export const metadata = featureMeta('files');
export default function Page() {
	return <FeaturePage slug="files" />;
}
