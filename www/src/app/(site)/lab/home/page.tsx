import type { Metadata } from 'next';
import { Home } from '@/components/site/lab/home/home';

export const metadata: Metadata = {
	title: 'One MCP gateway for your apps and agents',
	description:
		'Connect AI agents to your apps with Corsair. Search across accounts, share access with your team and choose which actions need approval.',
	robots: { index: false },
};
export default Home;
