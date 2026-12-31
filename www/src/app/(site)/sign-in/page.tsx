import {
	FeaturePage,
	featureMeta,
} from '@/components/site/products/feature-page';
import { getConnectMethods } from '@/server/connect-methods';

export const metadata = featureMeta('sign-in');
export default async function Page() {
	// Hub's live list. Without it the page names no number.
	const count = (await getConnectMethods())?.oneClick.size;
	return (
		<FeaturePage
			slug="sign-in"
			first={
				count
					? [
							count + ' apps have one click today',
							'Others take an API key, or ask you to register your own OAuth app first.',
						]
					: undefined
			}
		/>
	);
}
