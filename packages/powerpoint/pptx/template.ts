import { PptxPackage } from './package';
import { escapeXml, NS, XML_HEAD } from './xml';

/** How a new deck looks. */
export type DeckStyle = {
	/** Main colour, RRGGBB. */
	accent?: string;
	font?: string;
	dark?: boolean;
};

const XMLNS = `xmlns:a="${NS.a}" xmlns:r="${NS.r}" xmlns:p="${NS.p}"`;
const W = 12_192_000;
const H = 6_858_000;
const MARGIN = 685_800;
const WIDE = W - 2 * MARGIN;

type Box = [x: number, y: number, w: number, h: number];

const TITLE_BOX: Box = [MARGIN, 411_480, WIDE, 960_120];
const BODY_BOX: Box = [MARGIN, 1_554_480, WIDE, 4_572_000];
const HALF = (WIDE - 365_760) / 2;
const FOOTER_Y = 6_309_360;

const xfrm = ([x, y, w, h]: Box) =>
	`<a:xfrm><a:off x="${x}" y="${y}"/><a:ext cx="${w}" cy="${h}"/></a:xfrm>`;

/** A placeholder on the master or a layout. */
function slot(
	id: number,
	name: string,
	ph: string,
	options: { box?: Box; body?: string; list?: string; prompt?: string } = {},
): string {
	const { box, body = '', list = '', prompt = 'Click to add text' } = options;
	return `<p:sp><p:nvSpPr><p:cNvPr id="${id}" name="${name}"/><p:cNvSpPr><a:spLocks noGrp="1"/></p:cNvSpPr><p:nvPr><p:ph ${ph}/></p:nvPr></p:nvSpPr><p:spPr>${box ? xfrm(box) : ''}</p:spPr><p:txBody>${body || '<a:bodyPr/>'}<a:lstStyle>${list}</a:lstStyle>${prompt}</p:txBody></p:sp>`;
}

const line = (text: string) => `<a:p><a:r><a:t>${text}</a:t></a:r></a:p>`;
const LEVELS = ['First', 'Second', 'Third', 'Fourth', 'Fifth']
	.map(
		(name, i) =>
			`<a:p>${i > 0 ? `<a:pPr lvl="${i}"/>` : ''}<a:r><a:t>${name} level</a:t></a:r></a:p>`,
	)
	.join('');

/** Date, footer and slide number, on every layout. */
function footers(from: number, onMaster: boolean): string {
	const style = (algn: string) =>
		onMaster
			? `<a:lvl1pPr algn="${algn}"><a:defRPr sz="1100"><a:solidFill><a:schemeClr val="tx1"><a:alpha val="60000"/></a:schemeClr></a:solidFill></a:defRPr></a:lvl1pPr>`
			: '';
	const body = onMaster
		? '<a:bodyPr vert="horz" lIns="0" tIns="45720" rIns="0" bIns="45720" rtlCol="0" anchor="ctr"/>'
		: '';
	const box = (b: Box) => (onMaster ? { box: b } : {});
	return [
		slot(from, 'Date', 'type="dt" sz="half" idx="10"', {
			...box([MARGIN, FOOTER_Y, 2_743_200, 320_040]),
			body,
			list: style('l'),
			prompt: '<a:p><a:endParaRPr/></a:p>',
		}),
		slot(from + 1, 'Footer', 'type="ftr" sz="quarter" idx="11"', {
			...box([4_038_600, FOOTER_Y, 4_114_800, 320_040]),
			body,
			list: style('ctr'),
			prompt: '<a:p><a:endParaRPr/></a:p>',
		}),
		slot(from + 2, 'Slide number', 'type="sldNum" sz="quarter" idx="12"', {
			...box([W - MARGIN - 2_743_200, FOOTER_Y, 2_743_200, 320_040]),
			body,
			list: style('r'),
			prompt:
				'<a:p><a:fld id="{B6F15528-21DE-4FAA-801E-634DDDAF4B2B}" type="slidenum"><a:rPr/><a:t>‹#›</a:t></a:fld><a:endParaRPr/></a:p>',
		}),
	].join('');
}

const TREE_HEAD =
	'<p:nvGrpSpPr><p:cNvPr id="1" name=""/><p:cNvGrpSpPr/><p:nvPr/></p:nvGrpSpPr><p:grpSpPr><a:xfrm><a:off x="0" y="0"/><a:ext cx="0" cy="0"/><a:chOff x="0" y="0"/><a:chExt cx="0" cy="0"/></a:xfrm></p:grpSpPr>';

const block = (id: number, name: string, box: Box, color: string) =>
	`<p:sp><p:nvSpPr><p:cNvPr id="${id}" name="${name}"/><p:cNvSpPr/><p:nvPr userDrawn="1"/></p:nvSpPr><p:spPr>${xfrm(box)}<a:prstGeom prst="rect"><a:avLst/></a:prstGeom><a:solidFill><a:schemeClr val="${color}"/></a:solidFill><a:ln><a:noFill/></a:ln></p:spPr><p:txBody><a:bodyPr/><a:lstStyle/><a:p><a:endParaRPr/></a:p></p:txBody></p:sp>`;

const fill = (color: string) =>
	`<a:solidFill><a:schemeClr val="${color}"/></a:solidFill>`;

function layout(
	name: string,
	type: string,
	shapes: string,
	background = '',
): string {
	return `${XML_HEAD}<p:sldLayout ${XMLNS} type="${type}" preserve="1"><p:cSld name="${name}">${background ? `<p:bg><p:bgPr>${fill(background)}<a:effectLst/></p:bgPr></p:bg>` : ''}<p:spTree>${TREE_HEAD}${shapes}</p:spTree></p:cSld><p:clrMapOvr><a:masterClrMapping/></p:clrMapOvr></p:sldLayout>`;
}

const title = (options: Parameters<typeof slot>[3] = {}) =>
	slot(2, 'Title', 'type="title"', {
		prompt: line('Click to add title'),
		...options,
	});

/** The dark text of a new deck, and of a table header on a light colour. */
export const DARK_TEXT = '1A1F2B';

/** Dark or white text, whichever reads better on a colour. */
export function textOn(rgb: string): 'white' | 'dark' {
	const [r, g, b] = [0, 2, 4].map((i) => {
		const v = Number.parseInt(rgb.slice(i, i + 2), 16) / 255;
		return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
	}) as [number, number, number];
	return 0.2126 * r + 0.7152 * g + 0.0722 * b < 0.36 ? 'white' : 'dark';
}

function layouts(accent: string): { name: string; xml: string }[] {
	const onAccent =
		textOn(accent) === 'white'
			? '<a:solidFill><a:srgbClr val="FFFFFF"/></a:solidFill>'
			: `<a:solidFill><a:srgbClr val="${DARK_TEXT}"/></a:solidFill>`;
	const all: [name: string, type: string, shapes: string, bg?: string][] = [
		[
			'Title Slide',
			'title',
			block(5, 'Accent', [0, 0, 228_600, H], 'accent1') +
				slot(2, 'Title', 'type="ctrTitle"', {
					box: [914_400, 1_554_480, 9_875_520, 1_965_960],
					body: '<a:bodyPr anchor="b"><a:normAutofit/></a:bodyPr>',
					list: '<a:lvl1pPr algn="l"><a:defRPr sz="5400" b="1"/></a:lvl1pPr>',
					prompt: line('Click to add title'),
				}) +
				slot(3, 'Subtitle', 'type="subTitle" idx="1"', {
					box: [914_400, 3_703_320, 9_875_520, 1_188_720],
					body: '<a:bodyPr><a:normAutofit/></a:bodyPr>',
					list: `<a:lvl1pPr marL="0" indent="0" algn="l"><a:buNone/><a:defRPr sz="2400"><a:solidFill><a:schemeClr val="tx1"><a:alpha val="75000"/></a:schemeClr></a:solidFill></a:defRPr></a:lvl1pPr>`,
					prompt: line('Click to add subtitle'),
				}),
		],
		[
			'Title and Content',
			'obj',
			title() + slot(3, 'Content', 'idx="1"', { prompt: LEVELS }),
		],
		[
			'Section Header',
			'secHead',
			title({
				box: [914_400, 1_965_960, 9_875_520, 1_554_480],
				body: '<a:bodyPr anchor="b"><a:normAutofit/></a:bodyPr>',
				list: `<a:lvl1pPr><a:defRPr sz="4400" b="1">${onAccent}</a:defRPr></a:lvl1pPr>`,
			}) +
				slot(3, 'Text', 'type="body" idx="1"', {
					box: [914_400, 3_703_320, 9_875_520, 1_188_720],
					body: '<a:bodyPr><a:normAutofit/></a:bodyPr>',
					list: `<a:lvl1pPr marL="0" indent="0"><a:buNone/><a:defRPr sz="2200">${onAccent}</a:defRPr></a:lvl1pPr>`,
					prompt: line('Click to add text'),
				}),
			'accent1',
		],
		[
			'Two Content',
			'twoObj',
			title() +
				slot(3, 'Left content', 'sz="half" idx="1"', {
					box: [MARGIN, BODY_BOX[1], HALF, BODY_BOX[3]],
					prompt: LEVELS,
				}) +
				slot(4, 'Right content', 'sz="half" idx="2"', {
					box: [MARGIN + HALF + 365_760, BODY_BOX[1], HALF, BODY_BOX[3]],
					prompt: LEVELS,
				}),
		],
		['Title Only', 'titleOnly', title()],
		['Blank', 'blank', ''],
	];
	return all.map(([name, type, shapes, bg]) => ({
		name,
		xml: layout(name, type, shapes + footers(20, false), bg),
	}));
}

function level(n: number, size: number, bullet: string): string {
	return `<a:lvl${n}pPr marL="${285_750 + (n - 1) * 342_900}" indent="-285750" algn="l" defTabSz="914400" rtl="0" eaLnBrk="1" latinLnBrk="0" hangingPunct="1"><a:lnSpc><a:spcPct val="100000"/></a:lnSpc><a:spcBef><a:spcPts val="${n === 1 ? 1000 : 500}"/></a:spcBef><a:buClr><a:schemeClr val="accent1"/></a:buClr><a:buFont typeface="Arial"/><a:buChar char="${bullet}"/><a:defRPr sz="${size}" kern="1200">${fill('tx1')}<a:latin typeface="+mn-lt"/><a:ea typeface="+mn-ea"/><a:cs typeface="+mn-cs"/></a:defRPr></a:lvl${n}pPr>`;
}

/** Text outside the title and the content: text boxes and drawn shapes. */
const PLAIN_LEVELS = Array.from(
	{ length: 9 },
	(_, i) =>
		`<a:lvl${i + 1}pPr marL="${i * 457_200}" algn="l" defTabSz="914400" rtl="0" eaLnBrk="1" latinLnBrk="0" hangingPunct="1"><a:defRPr sz="1800" kern="1200">${fill('tx1')}<a:latin typeface="+mn-lt"/><a:ea typeface="+mn-ea"/><a:cs typeface="+mn-cs"/></a:defRPr></a:lvl${i + 1}pPr>`,
).join('');

function master(dark: boolean, layoutCount: number): string {
	const map = dark
		? 'bg1="dk1" tx1="lt1" bg2="dk2" tx2="lt2"'
		: 'bg1="lt1" tx1="dk1" bg2="lt2" tx2="dk2"';
	const inset = 'vert="horz" lIns="0" tIns="45720" rIns="0" bIns="45720"';
	return `${XML_HEAD}<p:sldMaster ${XMLNS}><p:cSld><p:bg><p:bgRef idx="1001"><a:schemeClr val="bg1"/></p:bgRef></p:bg><p:spTree>${TREE_HEAD}${title({ box: TITLE_BOX, body: `<a:bodyPr ${inset} rtlCol="0" anchor="ctr"><a:normAutofit/></a:bodyPr>` })}${slot(3, 'Content', 'type="body" idx="1"', { box: BODY_BOX, body: `<a:bodyPr ${inset} rtlCol="0"><a:normAutofit/></a:bodyPr>`, prompt: LEVELS })}${footers(4, true)}</p:spTree></p:cSld><p:clrMap ${map} accent1="accent1" accent2="accent2" accent3="accent3" accent4="accent4" accent5="accent5" accent6="accent6" hlink="hlink" folHlink="folHlink"/><p:sldLayoutIdLst>${Array.from({ length: layoutCount }, (_, i) => `<p:sldLayoutId id="${2_147_483_649 + i}" r:id="rId${i + 1}"/>`).join('')}</p:sldLayoutIdLst><p:txStyles><p:titleStyle><a:lvl1pPr algn="l" defTabSz="914400" rtl="0" eaLnBrk="1" latinLnBrk="0" hangingPunct="1"><a:lnSpc><a:spcPct val="95000"/></a:lnSpc><a:spcBef><a:spcPct val="0"/></a:spcBef><a:buNone/><a:defRPr sz="3200" b="1" kern="1200">${fill('tx2')}<a:latin typeface="+mj-lt"/><a:ea typeface="+mj-ea"/><a:cs typeface="+mj-cs"/></a:defRPr></a:lvl1pPr></p:titleStyle><p:bodyStyle>${level(1, 2200, '•')}${level(2, 1900, '–')}${level(3, 1700, '•')}${level(4, 1500, '–')}${[5, 6, 7, 8, 9].map((n) => level(n, 1500, '•')).join('')}</p:bodyStyle><p:otherStyle>${PLAIN_LEVELS}</p:otherStyle></p:txStyles></p:sldMaster>`;
}

function theme(accent: string, font: string): string {
	const color = (name: string, rgb: string) =>
		`<a:${name}><a:srgbClr val="${rgb}"/></a:${name}>`;
	const face = `<a:latin typeface="${escapeXml(font)}"/><a:ea typeface=""/><a:cs typeface=""/>`;
	const solid = '<a:solidFill><a:schemeClr val="phClr"/></a:solidFill>';
	const stroke = (w: number) =>
		`<a:ln w="${w}" cap="flat" cmpd="sng" algn="ctr">${solid}<a:prstDash val="solid"/><a:miter lim="800000"/></a:ln>`;
	const effect = '<a:effectStyle><a:effectLst/></a:effectStyle>';
	return `${XML_HEAD}<a:theme xmlns:a="${NS.a}" name="Corsair"><a:themeElements><a:clrScheme name="Corsair">${color('dk1', DARK_TEXT)}${color('lt1', 'FFFFFF')}${color('dk2', '16213A')}${color('lt2', 'F1F3F7')}${color('accent1', accent)}${color('accent2', 'E07A3F')}${color('accent3', '3E9C7C')}${color('accent4', 'D9A62E')}${color('accent5', '7A5FC0')}${color('accent6', '5B6B82')}${color('hlink', accent)}${color('folHlink', '7A5FC0')}</a:clrScheme><a:fontScheme name="Corsair"><a:majorFont>${face}</a:majorFont><a:minorFont>${face}</a:minorFont></a:fontScheme><a:fmtScheme name="Corsair"><a:fillStyleLst>${solid.repeat(3)}</a:fillStyleLst><a:lnStyleLst>${stroke(6350)}${stroke(12_700)}${stroke(19_050)}</a:lnStyleLst><a:effectStyleLst>${effect.repeat(3)}</a:effectStyleLst><a:bgFillStyleLst>${solid.repeat(3)}</a:bgFillStyleLst></a:fmtScheme></a:themeElements><a:objectDefaults/><a:extraClrSchemeLst/></a:theme>`;
}

const REL_BASE =
	'http://schemas.openxmlformats.org/officeDocument/2006/relationships';
const PML = 'application/vnd.openxmlformats-officedocument.presentationml';

function rels(list: [type: string, target: string][]): string {
	return `${XML_HEAD}<Relationships xmlns="${NS.rel}">${list
		.map(
			([type, target], i) =>
				`<Relationship Id="rId${i + 1}" Type="${type.startsWith('http') ? type : `${REL_BASE}/${type}`}" Target="${target}"/>`,
		)
		.join('')}</Relationships>`;
}

/** A new deck with no slides: one 16:9 design with six layouts. */
export function blankDeck(title?: string, style: DeckStyle = {}): PptxPackage {
	const accent = (style.accent ?? '2F5DA8').toUpperCase();
	const now = new Date().toISOString().replace(/\.\d{3}Z$/, 'Z');
	const all = layouts(accent);
	const override = (part: string, type: string) =>
		`<Override PartName="/${part}" ContentType="${type}"/>`;
	return PptxPackage.fromParts({
		'[Content_Types].xml': `${XML_HEAD}<Types xmlns="${NS.ct}"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/>${override('ppt/presentation.xml', `${PML}.presentation.main+xml`)}${override('ppt/slideMasters/slideMaster1.xml', `${PML}.slideMaster+xml`)}${all.map((_, i) => override(`ppt/slideLayouts/slideLayout${i + 1}.xml`, `${PML}.slideLayout+xml`)).join('')}${override('ppt/theme/theme1.xml', 'application/vnd.openxmlformats-officedocument.theme+xml')}${override('ppt/presProps.xml', `${PML}.presProps+xml`)}${override('ppt/tableStyles.xml', `${PML}.tableStyles+xml`)}${override('docProps/core.xml', 'application/vnd.openxmlformats-package.core-properties+xml')}</Types>`,
		'_rels/.rels': rels([
			['officeDocument', 'ppt/presentation.xml'],
			[
				'http://schemas.openxmlformats.org/package/2006/relationships/metadata/core-properties',
				'docProps/core.xml',
			],
		]),
		'docProps/core.xml': `${XML_HEAD}<cp:coreProperties xmlns:cp="http://schemas.openxmlformats.org/package/2006/metadata/core-properties" xmlns:dc="http://purl.org/dc/elements/1.1/" xmlns:dcterms="http://purl.org/dc/terms/" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance">${title ? `<dc:title>${escapeXml(title)}</dc:title>` : ''}<dc:creator>Corsair</dc:creator><dcterms:created xsi:type="dcterms:W3CDTF">${now}</dcterms:created><dcterms:modified xsi:type="dcterms:W3CDTF">${now}</dcterms:modified></cp:coreProperties>`,
		'ppt/presentation.xml': `${XML_HEAD}<p:presentation ${XMLNS} saveSubsetFonts="1"><p:sldMasterIdLst><p:sldMasterId id="2147483648" r:id="rId1"/></p:sldMasterIdLst><p:sldSz cx="${W}" cy="${H}"/><p:notesSz cx="${H}" cy="9144000"/><p:defaultTextStyle>${PLAIN_LEVELS}</p:defaultTextStyle></p:presentation>`,
		'ppt/_rels/presentation.xml.rels': rels([
			['slideMaster', 'slideMasters/slideMaster1.xml'],
			['presProps', 'presProps.xml'],
			['theme', 'theme/theme1.xml'],
			['tableStyles', 'tableStyles.xml'],
		]),
		'ppt/presProps.xml': `${XML_HEAD}<p:presentationPr ${XMLNS}/>`,
		'ppt/tableStyles.xml': `${XML_HEAD}<a:tblStyleLst xmlns:a="${NS.a}" def="{5C22544A-7EE6-4342-B048-85BDC9FD1C3A}"/>`,
		'ppt/theme/theme1.xml': theme(accent, style.font ?? 'Calibri'),
		'ppt/slideMasters/slideMaster1.xml': master(
			style.dark ?? false,
			all.length,
		),
		'ppt/slideMasters/_rels/slideMaster1.xml.rels': rels([
			...all.map((_, i): [string, string] => [
				'slideLayout',
				`../slideLayouts/slideLayout${i + 1}.xml`,
			]),
			['theme', '../theme/theme1.xml'],
		]),
		...Object.fromEntries(
			all.flatMap((l, i) => [
				[`ppt/slideLayouts/slideLayout${i + 1}.xml`, l.xml],
				[
					`ppt/slideLayouts/_rels/slideLayout${i + 1}.xml.rels`,
					rels([['slideMaster', '../slideMasters/slideMaster1.xml']]),
				],
			]),
		),
	});
}

const NOTES_IMAGE =
	'<p:cNvSpPr><a:spLocks noGrp="1" noRot="1" noChangeAspect="1"/></p:cNvSpPr><p:nvPr><p:ph type="sldImg"';

/** The master every notes page follows: the slide on top, the notes below. */
export const NOTES_MASTER = `${XML_HEAD}<p:notesMaster ${XMLNS}><p:cSld><p:bg><p:bgRef idx="1001"><a:schemeClr val="bg1"/></p:bgRef></p:bg><p:spTree>${TREE_HEAD}<p:sp><p:nvSpPr><p:cNvPr id="2" name="Slide Image"/>${NOTES_IMAGE} idx="2"/></p:nvPr></p:nvSpPr><p:spPr>${xfrm([685_800, 1_143_000, 5_486_400, 3_086_100])}<a:prstGeom prst="rect"><a:avLst/></a:prstGeom><a:noFill/><a:ln w="12700"><a:solidFill><a:prstClr val="black"/></a:solidFill></a:ln></p:spPr></p:sp>${slot(3, 'Notes', 'type="body" sz="quarter" idx="3"', { box: [685_800, 4_400_550, 5_486_400, 3_600_450], body: '<a:bodyPr vert="horz" lIns="91440" tIns="45720" rIns="91440" bIns="45720" rtlCol="0"/>', prompt: LEVELS })}</p:spTree></p:cSld><p:clrMap bg1="lt1" tx1="dk1" bg2="lt2" tx2="dk2" accent1="accent1" accent2="accent2" accent3="accent3" accent4="accent4" accent5="accent5" accent6="accent6" hlink="hlink" folHlink="folHlink"/><p:notesStyle><a:lvl1pPr marL="0" algn="l" defTabSz="914400" rtl="0" eaLnBrk="1" latinLnBrk="0" hangingPunct="1"><a:defRPr sz="1200" kern="1200">${fill('tx1')}<a:latin typeface="+mn-lt"/><a:ea typeface="+mn-ea"/><a:cs typeface="+mn-cs"/></a:defRPr></a:lvl1pPr></p:notesStyle></p:notesMaster>`;

export const NOTES_SLIDE = `${XML_HEAD}<p:notes ${XMLNS}><p:cSld><p:spTree>${TREE_HEAD}<p:sp><p:nvSpPr><p:cNvPr id="2" name="Slide Image"/>${NOTES_IMAGE}/></p:nvPr></p:nvSpPr><p:spPr/></p:sp><p:sp><p:nvSpPr><p:cNvPr id="3" name="Notes"/><p:cNvSpPr><a:spLocks noGrp="1"/></p:cNvSpPr><p:nvPr><p:ph type="body" idx="1"/></p:nvPr></p:nvSpPr><p:spPr/><p:txBody><a:bodyPr/><a:lstStyle/><a:p><a:endParaRPr/></a:p></p:txBody></p:sp></p:spTree></p:cSld><p:clrMapOvr><a:masterClrMapping/></p:clrMapOvr></p:notes>`;
