import { Aleo, Azeret_Mono, Host_Grotesk } from 'next/font/google';

// Shared by the legacy root layout and the global 404, which renders outside it.
export const hostGrotesk = Host_Grotesk({
	subsets: ['latin'],
	weight: ['300', '400', '500', '600'],
	variable: '--font-landing-sans',
	display: 'swap',
});

export const aleo = Aleo({
	subsets: ['latin'],
	weight: ['300'],
	variable: '--font-landing-serif',
	display: 'swap',
});

export const azeretMono = Azeret_Mono({
	subsets: ['latin'],
	weight: ['300', '500'],
	variable: '--font-landing-mono',
	display: 'swap',
});
