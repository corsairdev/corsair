import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { ImageResponse } from 'next/og';
import { readMark } from '@/components/site/lab/home/integrations/mark';
import { plans, priceLabel } from '@/components/site/lab/home/plans';
import { shareCopy } from '@/components/site/lab/home/share-copy';

const pen = '#24366B',
	paper = '#F2F1EC',
	ink = '#16181B';
const asset = (file: string) =>
	readFileSync(
		join(process.cwd(), 'src/components/site/lab/home/share-assets', file),
	);
const headings = asset('manrope.woff');
const data = asset('plex.woff');
function Graphic({ name, marks = [] }: { name: string; marks?: string[] }) {
	if (name === 'slider')
		return (
			<div
				style={{
					display: 'flex',
					width: 490,
					borderTop: '4px solid ' + pen,
					color: pen,
					fontFamily: 'Plex',
					fontSize: 31,
					justifyContent: 'space-between',
				}}
			>
				{plans.map((plan) => (
					<div
						key={plan.name}
						style={{
							display: 'flex',
							flexDirection: 'column',
							alignItems: 'center',
							marginTop: -12,
						}}
					>
						<div
							style={{
								width: 20,
								height: 20,
								backgroundColor: pen,
								marginBottom: 24,
							}}
						/>
						{priceLabel(plan)}
					</div>
				))}
			</div>
		);
	const jack = name === 'jack';
	const width = jack
		? marks.length === 2
			? 250
			: 390
		: name === 'hall'
			? 610
			: 525;
	const height = jack
		? Math.round((width * 206) / 216)
		: name === 'hall'
			? 508
			: 320;
	const src =
		'data:image/svg+xml;base64,' + asset(name + '.svg').toString('base64');
	return (
		<div style={{ display: 'flex', alignItems: 'center' }}>
			{(marks.length ? marks : ['']).map((id) => {
				const mark = id ? readMark(id) : null;
				return (
					<div
						key={id}
						style={{
							display: 'flex',
							position: 'relative',
							width,
							height,
							justifyContent: 'center',
							alignItems: 'center',
						}}
					>
						<img width={width} height={height} src={src} alt="" />
						{mark && (
							<img
								alt=""
								style={{ position: 'absolute', objectFit: 'contain' }}
								width={Math.round(width * 0.26)}
								height={Math.round(width * 0.26)}
								src={'data:image/png;base64,' + mark.toString('base64')}
							/>
						)}
					</div>
				);
			})}
		</div>
	);
}
export async function GET(
	_req: Request,
	{ params }: { params: Promise<{ path: string[] }> },
) {
	const { path } = await params;
	if (path.some((s) => !/^[a-z0-9-]+$/.test(s)))
		return new Response(null, { status: 404 });
	const card = await shareCopy(path);
	if (!card) return new Response(null, { status: 404 });
	const { title, detail, drawing, marks } = card;
	const longest = Math.max(...title.split(/\s/).map((word) => word.length));
	const size = Math.min(
		title.length > 65
			? 43
			: title.length > 43
				? 54
				: title.length > 24
					? 64
					: 78,
		Math.floor(900 / longest),
	);
	return new ImageResponse(
		<div
			style={{
				display: 'flex',
				height: '100%',
				width: '100%',
				background: paper,
				color: ink,
				padding: 56,
				alignItems: 'center',
				fontFamily: 'Manrope',
			}}
		>
			<div
				style={{
					display: 'flex',
					width: 545,
					height: '100%',
					flexDirection: 'column',
					justifyContent: 'space-between',
				}}
			>
				<svg viewBox="0 0 64 64" width="62" height="62">
					<polygon fill={ink} points="30,4 30,34 60,34 34,60 4,60 4,30" />
					<rect x="30" y="4" width="30" height="30" fill="#A3402A" />
				</svg>
				<div
					style={{
						fontSize: size,
						letterSpacing: '-0.05em',
						lineHeight: 1.08,
						whiteSpace: 'pre-wrap',
						wordBreak: 'break-word',
					}}
				>
					{title}
				</div>
				<div
					style={{
						display: 'flex',
						color: pen,
						fontSize: 23,
						fontFamily: 'Plex',
						borderTop: '2px solid ' + pen,
						paddingTop: 17,
					}}
				>
					{detail}
				</div>
			</div>
			<div
				style={{
					display: 'flex',
					position: 'absolute',
					right: drawing === 'hall' ? 5 : 42,
					width: drawing === 'hall' ? 610 : 525,
					alignItems: 'center',
					justifyContent: 'center',
				}}
			>
				<Graphic name={drawing} marks={marks} />
			</div>
		</div>,
		{
			width: 1200,
			height: 630,
			fonts: [
				{ name: 'Manrope', data: headings, weight: 600 },
				{ name: 'Plex', data, weight: 500 },
			],
			headers: {
				'Cache-Control': 'public, max-age=3600',
				'X-Robots-Tag': 'noindex',
			},
		},
	);
}
