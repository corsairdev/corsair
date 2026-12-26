import { guideMetadata } from '@/components/site/developers/guides';
import { Dashboard } from '@/components/site/developers/guides/dashboard';

export const metadata = guideMetadata('dashboards');

export default function Page() {
	return <Dashboard />;
}
