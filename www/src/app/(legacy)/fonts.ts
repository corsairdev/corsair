import localFont from 'next/font/local';

// Variable fonts from google/fonts, converted to WOFF2 with their full character sets.
export const hostGrotesk = localFont({
	src: './fonts/HostGrotesk.woff2',
	weight: '300 600',
	variable: '--font-landing-sans',
	display: 'swap',
});

export const aleo = localFont({
	src: './fonts/Aleo.woff2',
	weight: '300',
	variable: '--font-landing-serif',
	display: 'swap',
});

export const azeretMono = localFont({
	src: './fonts/AzeretMono.woff2',
	weight: '300 500',
	variable: '--font-landing-mono',
	display: 'swap',
});
