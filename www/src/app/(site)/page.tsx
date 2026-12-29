import { Home } from '@/components/site/home/home';
import { meta } from '@/components/site/shell/metadata';

export const metadata = meta(
	'/',
	'One MCP gateway for your apps and agents',
	'Connect AI agents to your apps with Corsair. Search across accounts, share access with your team and choose which actions need approval.',
	'/index.md',
);
export default function Page() {
	return <Home />;
}
