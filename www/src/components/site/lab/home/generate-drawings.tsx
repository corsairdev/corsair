// Run with Bun from www. Pass an output directory to also export both
// themes of every drawing. The share renderer uses the light plates only.
// For renderers without SVG text support, run the kit’s source/render.cjs
// with the absolute share-assets path to outline the plate lettering.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import type { ReactNode } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { Archive, Safe, Terminus } from './details';
import { Checkpoint } from './drawings/checkpoint';
import { Departure } from './drawings/departure';
import { Arch, Junction } from './drawings/retired';
import type { Subject } from './drawings/subjects';
import { Print, subjects } from './drawings/subjects';
import { Barrier, Jack } from './instruments';
import { Plate } from './plates';
import { slugs } from './products';
import { Station } from './station';

const art: Record<string, ReactNode> = {
	hall: <Station />,
	departure: <Departure />,
	checkpoint: <Checkpoint states={['Runs', 'Ask first', 'Blocked']} />,
	arch: <Arch />,
	junction: <Junction />,
	terminus: <Terminus />,
	safe: <Safe />,
	archive: <Archive />,
	jack: <Jack />,
	open: <Barrier state="Runs" />,
	approval: <Barrier state="Ask first" />,
	blocked: <Barrier state="Blocked" />,
};
for (const product of slugs) art[product] = <Plate product={product} />;
for (const subject of Object.keys(subjects) as Subject[]) {
	art[subject] = <Print subject={subject} />;
	art[subject + '-small'] = <Print subject={subject} small />;
}
const share = join(process.cwd(), 'src/components/site/lab/home/share-assets');
const target = process.argv[2];
if (target) mkdirSync(target, { recursive: true });
for (const [name, node] of Object.entries(art)) {
	const html = renderToStaticMarkup(node);
	for (const dark of [false, true]) {
		const pen = dark ? '#6E86D0' : '#24366B';
		const paper = dark ? '#1A1917' : '#F2F1EC';
		const svg = html
			.slice(html.indexOf('<svg'), html.lastIndexOf('</svg>') + 6)
			.replace(
				'<svg ',
				`<svg xmlns="http://www.w3.org/2000/svg" color="${pen}" stroke="${pen}" fill="none" stroke-linejoin="round" font-family="IBM Plex Mono,monospace" `,
			)
			.replaceAll('var(--background)', paper)
			.replaceAll('var(--font-code)', 'IBM Plex Mono,monospace')
			.replaceAll('currentColor', pen)
			.replaceAll('class="as-insignia"', `fill="${pen}"`)
			.replaceAll(/ (?:class|style|aria-hidden|aria-label|role)="[^"]*"/g, '');
		if (target)
			writeFileSync(
				join(target, name + (dark ? '-dark' : '-light') + '.svg'),
				svg,
			);
		if (
			!dark &&
			!name.endsWith('-small') &&
			![
				'arch',
				'junction',
				'checkpoint',
				'departure',
				'terminus',
				'blocked',
				'open',
			].includes(name)
		)
			writeFileSync(join(share, name + '.svg'), svg);
	}
}
