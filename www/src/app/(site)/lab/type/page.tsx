import type { Metadata } from 'next';
import {
	Archivo,
	Big_Shoulders,
	Martian_Mono,
	Overpass,
	Overpass_Mono,
	Public_Sans,
} from 'next/font/google';
import { Suspense } from 'react';

import { TypeSpecimen } from '@/components/site/lab/type/type-specimen';

export const metadata: Metadata = {
	title: 'Type and color tests',
	robots: { index: false },
};

const archivo = Archivo({
	subsets: ['latin'],
	axes: ['wdth'],
	variable: '--f-archivo',
	display: 'swap',
});
const martian = Martian_Mono({
	subsets: ['latin'],
	axes: ['wdth'],
	variable: '--f-martian',
	display: 'swap',
});
const overpass = Overpass({
	subsets: ['latin'],
	variable: '--f-overpass',
	display: 'swap',
});
const overpassMono = Overpass_Mono({
	subsets: ['latin'],
	variable: '--f-overpass-mono',
	display: 'swap',
});
const shoulders = Big_Shoulders({
	subsets: ['latin'],
	variable: '--f-shoulders',
	display: 'swap',
});
const publicSans = Public_Sans({
	subsets: ['latin'],
	variable: '--f-public',
	display: 'swap',
});

/** The same hero and one section, in four type sets and three color strategies. */
export default function TypeLab() {
	const fonts = [
		archivo,
		martian,
		overpass,
		overpassMono,
		shoulders,
		publicSans,
	]
		.map((f) => f.variable)
		.join(' ');
	return (
		<div className={fonts}>
			<Suspense>
				<TypeSpecimen />
			</Suspense>
		</div>
	);
}
