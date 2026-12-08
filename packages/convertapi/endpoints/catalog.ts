// Generated with endpoints/operation-types.ts from ConvertAPI's OpenAPI spec:
// one entry per operation in convertapi-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { convertapiSchemaEntry } from './openapi-schema';
import { createConvertapiOperation as op } from './operations';

export const convertapiEndpointsNested = {
	account: {
		get: op('account.get'),
		listStatistics: op('account.listStatistics'),
	},
	ai: {
		toJpg: op('ai.toJpg'),
		toPng: op('ai.toPng'),
		toPnm: op('ai.toPnm'),
		toSvg: op('ai.toSvg'),
		toTiff: op('ai.toTiff'),
		toWebp: op('ai.toWebp'),
	},
	barcode: {
		toData: op('barcode.toData'),
	},
	bmp: {
		toJpg: op('bmp.toJpg'),
		toPdf: op('bmp.toPdf'),
		toPng: op('bmp.toPng'),
		toPnm: op('bmp.toPnm'),
		toSvg: op('bmp.toSvg'),
		toTiff: op('bmp.toTiff'),
		toWebp: op('bmp.toWebp'),
	},
	csv: {
		toPdf: op('csv.toPdf'),
		toXlsx: op('csv.toXlsx'),
	},
	data: {
		toBarcode: op('data.toBarcode'),
		toQrcode: op('data.toQrcode'),
	},
	dcm: {
		toJpg: op('dcm.toJpg'),
		toPdf: op('dcm.toPdf'),
		toPng: op('dcm.toPng'),
	},
	djvu: {
		toJpg: op('djvu.toJpg'),
		toPdf: op('djvu.toPdf'),
		toPng: op('djvu.toPng'),
		toTiff: op('djvu.toTiff'),
		toWebp: op('djvu.toWebp'),
	},
	doc: {
		toDocx: op('doc.toDocx'),
	},
	document: {
		moderate: op('document.moderate'),
	},
	docx: {
		compare: op('docx.compare'),
		merge: op('docx.merge'),
		protect: op('docx.protect'),
		toDocx: op('docx.toDocx'),
		toHtml: op('docx.toHtml'),
		toJpg: op('docx.toJpg'),
		toMd: op('docx.toMd'),
		toOdt: op('docx.toOdt'),
		toPdf: op('docx.toPdf'),
		toPng: op('docx.toPng'),
		toRtf: op('docx.toRtf'),
		toTiff: op('docx.toTiff'),
		toTxt: op('docx.toTxt'),
		toWebp: op('docx.toWebp'),
		toXml: op('docx.toXml'),
	},
	dotx: {
		toJpg: op('dotx.toJpg'),
		toPdf: op('dotx.toPdf'),
	},
	dwf: {
		toJpg: op('dwf.toJpg'),
		toPdf: op('dwf.toPdf'),
		toPng: op('dwf.toPng'),
		toSvg: op('dwf.toSvg'),
		toTiff: op('dwf.toTiff'),
		toWebp: op('dwf.toWebp'),
	},
	dwg: {
		toJpg: op('dwg.toJpg'),
		toPdf: op('dwg.toPdf'),
		toPng: op('dwg.toPng'),
		toSvg: op('dwg.toSvg'),
		toTiff: op('dwg.toTiff'),
		toWebp: op('dwg.toWebp'),
	},
	dxf: {
		toJpg: op('dxf.toJpg'),
		toPdf: op('dxf.toPdf'),
		toPng: op('dxf.toPng'),
		toSvg: op('dxf.toSvg'),
		toTiff: op('dxf.toTiff'),
		toWebp: op('dxf.toWebp'),
	},
	email: {
		extractAttachments: op('email.extractAttachments'),
		getMetadata: op('email.getMetadata'),
	},
	eml: {
		toJpg: op('eml.toJpg'),
		toPdf: op('eml.toPdf'),
		toPng: op('eml.toPng'),
		toTiff: op('eml.toTiff'),
		toWebp: op('eml.toWebp'),
	},
	eps: {
		toJpg: op('eps.toJpg'),
		toPdf: op('eps.toPdf'),
		toPng: op('eps.toPng'),
		toTiff: op('eps.toTiff'),
	},
	epub: {
		toJpg: op('epub.toJpg'),
		toPdf: op('epub.toPdf'),
		toPng: op('epub.toPng'),
		toTiff: op('epub.toTiff'),
		toWebp: op('epub.toWebp'),
	},
	facturx: {
		toPeppol: op('facturx.toPeppol'),
	},
	file: {
		toMd: op('file.toMd'),
		toPdf: op('file.toPdf'),
		toZip: op('file.toZip'),
	},
	files: {
		delete: op('files.delete'),
		download: op('files.download'),
		upload: op('files.upload'),
	},
	gif: {
		toGif: op('gif.toGif'),
		toJpg: op('gif.toJpg'),
		toPdf: op('gif.toPdf'),
		toPng: op('gif.toPng'),
		toPnm: op('gif.toPnm'),
		toSvg: op('gif.toSvg'),
		toTiff: op('gif.toTiff'),
		toWebp: op('gif.toWebp'),
	},
	heic: {
		toJpg: op('heic.toJpg'),
		toJxl: op('heic.toJxl'),
		toPdf: op('heic.toPdf'),
		toPng: op('heic.toPng'),
		toPnm: op('heic.toPnm'),
		toSvg: op('heic.toSvg'),
		toTiff: op('heic.toTiff'),
		toWebp: op('heic.toWebp'),
	},
	heif: {
		toJpg: op('heif.toJpg'),
		toPdf: op('heif.toPdf'),
	},
	html: {
		toDocx: op('html.toDocx'),
		toJpg: op('html.toJpg'),
		toMd: op('html.toMd'),
		toPdf: op('html.toPdf'),
		toPng: op('html.toPng'),
		toTxt: op('html.toTxt'),
		toXls: op('html.toXls'),
		toXlsx: op('html.toXlsx'),
	},
	ico: {
		toJpg: op('ico.toJpg'),
		toPdf: op('ico.toPdf'),
		toPng: op('ico.toPng'),
		toSvg: op('ico.toSvg'),
		toWebp: op('ico.toWebp'),
	},
	image: {
		moderate: op('image.moderate'),
	},
	images: {
		join: op('images.join'),
		toPdf: op('images.toPdf'),
	},
	info: {
		canConvert: op('info.canConvert'),
	},
	jfif: {
		toPdf: op('jfif.toPdf'),
	},
	jpg: {
		compress: op('jpg.compress'),
		toDocx: op('jpg.toDocx'),
		toGif: op('jpg.toGif'),
		toJpg: op('jpg.toJpg'),
		toJxl: op('jpg.toJxl'),
		toPdf: op('jpg.toPdf'),
		toPng: op('jpg.toPng'),
		toPnm: op('jpg.toPnm'),
		toPptx: op('jpg.toPptx'),
		toSvg: op('jpg.toSvg'),
		toTiff: op('jpg.toTiff'),
		toTxt: op('jpg.toTxt'),
		toWebp: op('jpg.toWebp'),
	},
	key: {
		toPptx: op('key.toPptx'),
	},
	log: {
		toDocx: op('log.toDocx'),
		toPdf: op('log.toPdf'),
		toTxt: op('log.toTxt'),
	},
	md: {
		toHtml: op('md.toHtml'),
		toPdf: op('md.toPdf'),
	},
	mhtml: {
		toDocx: op('mhtml.toDocx'),
	},
	mobi: {
		toJpg: op('mobi.toJpg'),
		toPdf: op('mobi.toPdf'),
		toPng: op('mobi.toPng'),
		toTiff: op('mobi.toTiff'),
		toWebp: op('mobi.toWebp'),
	},
	msg: {
		toJpg: op('msg.toJpg'),
		toPdf: op('msg.toPdf'),
		toPng: op('msg.toPng'),
		toTiff: op('msg.toTiff'),
		toWebp: op('msg.toWebp'),
	},
	numbers: {
		toCsv: op('numbers.toCsv'),
		toXlsx: op('numbers.toXlsx'),
	},
	odc: {
		toJpg: op('odc.toJpg'),
		toPdf: op('odc.toPdf'),
		toPng: op('odc.toPng'),
	},
	odf: {
		toJpg: op('odf.toJpg'),
		toPdf: op('odf.toPdf'),
		toPng: op('odf.toPng'),
	},
	odg: {
		toPdf: op('odg.toPdf'),
	},
	odp: {
		toJpg: op('odp.toJpg'),
		toPdf: op('odp.toPdf'),
		toPng: op('odp.toPng'),
	},
	ods: {
		toJpg: op('ods.toJpg'),
		toPdf: op('ods.toPdf'),
		toPng: op('ods.toPng'),
	},
	odt: {
		toDocx: op('odt.toDocx'),
		toJpg: op('odt.toJpg'),
		toPdf: op('odt.toPdf'),
		toPng: op('odt.toPng'),
		toTxt: op('odt.toTxt'),
		toXml: op('odt.toXml'),
	},
	office: {
		toPdf: op('office.toPdf'),
	},
	pages: {
		toDocx: op('pages.toDocx'),
		toTxt: op('pages.toTxt'),
	},
	pdf: {
		addImageWatermark: op('pdf.addImageWatermark'),
		addPdfWatermark: op('pdf.addPdfWatermark'),
		addTextWatermark: op('pdf.addTextWatermark'),
		compare: op('pdf.compare'),
		compress: op('pdf.compress'),
		crop: op('pdf.crop'),
		deletePages: op('pdf.deletePages'),
		exportFdf: op('pdf.exportFdf'),
		extract: op('pdf.extract'),
		extractAttachments: op('pdf.extractAttachments'),
		extractImages: op('pdf.extractImages'),
		fillForm: op('pdf.fillForm'),
		flatten: op('pdf.flatten'),
		getMetadata: op('pdf.getMetadata'),
		importFdf: op('pdf.importFdf'),
		listFields: op('pdf.listFields'),
		makeFillable: op('pdf.makeFillable'),
		merge: op('pdf.merge'),
		ocr: op('pdf.ocr'),
		prepareForPrint: op('pdf.prepareForPrint'),
		protect: op('pdf.protect'),
		rasterize: op('pdf.rasterize'),
		redact: op('pdf.redact'),
		removeWatermark: op('pdf.removeWatermark'),
		repair: op('pdf.repair'),
		resize: op('pdf.resize'),
		rotate: op('pdf.rotate'),
		split: op('pdf.split'),
		toCsv: op('pdf.toCsv'),
		toDocx: op('pdf.toDocx'),
		toFacturx: op('pdf.toFacturx'),
		toHtml: op('pdf.toHtml'),
		toJpg: op('pdf.toJpg'),
		toJson: op('pdf.toJson'),
		toMd: op('pdf.toMd'),
		toPcl: op('pdf.toPcl'),
		toPdf: op('pdf.toPdf'),
		toPdfa: op('pdf.toPdfa'),
		toPdfua: op('pdf.toPdfua'),
		toPng: op('pdf.toPng'),
		toPptx: op('pdf.toPptx'),
		toRtf: op('pdf.toRtf'),
		toSvg: op('pdf.toSvg'),
		toTiff: op('pdf.toTiff'),
		toTiffFax: op('pdf.toTiffFax'),
		toTxt: op('pdf.toTxt'),
		toWebp: op('pdf.toWebp'),
		toXlsx: op('pdf.toXlsx'),
		toZugferd: op('pdf.toZugferd'),
		translate: op('pdf.translate'),
		unprotect: op('pdf.unprotect'),
	},
	pdfa: {
		validate: op('pdfa.validate'),
	},
	peppol: {
		toPdf: op('peppol.toPdf'),
	},
	png: {
		compress: op('png.compress'),
		toDocx: op('png.toDocx'),
		toGif: op('png.toGif'),
		toJpg: op('png.toJpg'),
		toPdf: op('png.toPdf'),
		toPng: op('png.toPng'),
		toPnm: op('png.toPnm'),
		toPptx: op('png.toPptx'),
		toSvg: op('png.toSvg'),
		toTiff: op('png.toTiff'),
		toTxt: op('png.toTxt'),
		toWebp: op('png.toWebp'),
	},
	po: {
		translate: op('po.translate'),
	},
	potx: {
		toJpg: op('potx.toJpg'),
		toPdf: op('potx.toPdf'),
		toPng: op('potx.toPng'),
		toPptx: op('potx.toPptx'),
		toTiff: op('potx.toTiff'),
		toWebp: op('potx.toWebp'),
	},
	ppsx: {
		toJpg: op('ppsx.toJpg'),
		toPdf: op('ppsx.toPdf'),
		toPng: op('ppsx.toPng'),
		toPptx: op('ppsx.toPptx'),
		toTiff: op('ppsx.toTiff'),
		toWebp: op('ppsx.toWebp'),
	},
	ppt: {
		toPptx: op('ppt.toPptx'),
	},
	pptx: {
		merge: op('pptx.merge'),
		protect: op('pptx.protect'),
		toJpg: op('pptx.toJpg'),
		toMd: op('pptx.toMd'),
		toPdf: op('pptx.toPdf'),
		toPng: op('pptx.toPng'),
		toPptx: op('pptx.toPptx'),
		toTiff: op('pptx.toTiff'),
		toTxt: op('pptx.toTxt'),
		toWebp: op('pptx.toWebp'),
	},
	prn: {
		toJpg: op('prn.toJpg'),
		toPdf: op('prn.toPdf'),
		toPng: op('prn.toPng'),
		toTiff: op('prn.toTiff'),
	},
	ps: {
		toJpg: op('ps.toJpg'),
		toPdf: op('ps.toPdf'),
		toPng: op('ps.toPng'),
		toTiff: op('ps.toTiff'),
	},
	psd: {
		toJpg: op('psd.toJpg'),
		toPng: op('psd.toPng'),
		toPnm: op('psd.toPnm'),
		toSvg: op('psd.toSvg'),
		toTiff: op('psd.toTiff'),
		toWebp: op('psd.toWebp'),
	},
	pub: {
		toJpg: op('pub.toJpg'),
		toPdf: op('pub.toPdf'),
		toPng: op('pub.toPng'),
		toTiff: op('pub.toTiff'),
	},
	qrcode: {
		toData: op('qrcode.toData'),
	},
	rtf: {
		toHtml: op('rtf.toHtml'),
		toJpg: op('rtf.toJpg'),
		toPdf: op('rtf.toPdf'),
		toTxt: op('rtf.toTxt'),
	},
	svg: {
		toJpg: op('svg.toJpg'),
		toPdf: op('svg.toPdf'),
		toPng: op('svg.toPng'),
		toPnm: op('svg.toPnm'),
		toSvg: op('svg.toSvg'),
		toTiff: op('svg.toTiff'),
		toWebp: op('svg.toWebp'),
	},
	template: {
		toDocx: op('template.toDocx'),
		toPdf: op('template.toPdf'),
	},
	tiff: {
		toJpg: op('tiff.toJpg'),
		toPdf: op('tiff.toPdf'),
		toPng: op('tiff.toPng'),
		toPnm: op('tiff.toPnm'),
		toSvg: op('tiff.toSvg'),
		toTiff: op('tiff.toTiff'),
		toTxt: op('tiff.toTxt'),
		toWebp: op('tiff.toWebp'),
	},
	txt: {
		toJpg: op('txt.toJpg'),
		toPdf: op('txt.toPdf'),
	},
	vsdx: {
		toJpg: op('vsdx.toJpg'),
		toPdf: op('vsdx.toPdf'),
		toPng: op('vsdx.toPng'),
		toTiff: op('vsdx.toTiff'),
	},
	webp: {
		toGif: op('webp.toGif'),
		toJpg: op('webp.toJpg'),
		toPdf: op('webp.toPdf'),
		toPng: op('webp.toPng'),
		toPnm: op('webp.toPnm'),
		toSvg: op('webp.toSvg'),
		toTiff: op('webp.toTiff'),
		toWebp: op('webp.toWebp'),
	},
	wpd: {
		toPdf: op('wpd.toPdf'),
	},
	xls: {
		toXls: op('xls.toXls'),
		toXlsx: op('xls.toXlsx'),
	},
	xlsb: {
		toCsv: op('xlsb.toCsv'),
		toPdf: op('xlsb.toPdf'),
	},
	xlsx: {
		protect: op('xlsx.protect'),
		toCsv: op('xlsx.toCsv'),
		toJpg: op('xlsx.toJpg'),
		toMd: op('xlsx.toMd'),
		toPdf: op('xlsx.toPdf'),
		toPng: op('xlsx.toPng'),
		toTiff: op('xlsx.toTiff'),
		toWebp: op('xlsx.toWebp'),
		toXlsx: op('xlsx.toXlsx'),
	},
	xltx: {
		toPdf: op('xltx.toPdf'),
	},
	xml: {
		toDocx: op('xml.toDocx'),
	},
	zip: {
		extract: op('zip.extract'),
	},
	zugferd: {
		toPeppol: op('zugferd.toPeppol'),
	},
} as const;

export const convertapiEndpointSchemas = {
	'account.get': convertapiSchemaEntry('account.get'),
	'account.listStatistics': convertapiSchemaEntry('account.listStatistics'),
	'ai.toJpg': convertapiSchemaEntry('ai.toJpg'),
	'ai.toPng': convertapiSchemaEntry('ai.toPng'),
	'ai.toPnm': convertapiSchemaEntry('ai.toPnm'),
	'ai.toSvg': convertapiSchemaEntry('ai.toSvg'),
	'ai.toTiff': convertapiSchemaEntry('ai.toTiff'),
	'ai.toWebp': convertapiSchemaEntry('ai.toWebp'),
	'barcode.toData': convertapiSchemaEntry('barcode.toData'),
	'bmp.toJpg': convertapiSchemaEntry('bmp.toJpg'),
	'bmp.toPdf': convertapiSchemaEntry('bmp.toPdf'),
	'bmp.toPng': convertapiSchemaEntry('bmp.toPng'),
	'bmp.toPnm': convertapiSchemaEntry('bmp.toPnm'),
	'bmp.toSvg': convertapiSchemaEntry('bmp.toSvg'),
	'bmp.toTiff': convertapiSchemaEntry('bmp.toTiff'),
	'bmp.toWebp': convertapiSchemaEntry('bmp.toWebp'),
	'csv.toPdf': convertapiSchemaEntry('csv.toPdf'),
	'csv.toXlsx': convertapiSchemaEntry('csv.toXlsx'),
	'data.toBarcode': convertapiSchemaEntry('data.toBarcode'),
	'data.toQrcode': convertapiSchemaEntry('data.toQrcode'),
	'dcm.toJpg': convertapiSchemaEntry('dcm.toJpg'),
	'dcm.toPdf': convertapiSchemaEntry('dcm.toPdf'),
	'dcm.toPng': convertapiSchemaEntry('dcm.toPng'),
	'djvu.toJpg': convertapiSchemaEntry('djvu.toJpg'),
	'djvu.toPdf': convertapiSchemaEntry('djvu.toPdf'),
	'djvu.toPng': convertapiSchemaEntry('djvu.toPng'),
	'djvu.toTiff': convertapiSchemaEntry('djvu.toTiff'),
	'djvu.toWebp': convertapiSchemaEntry('djvu.toWebp'),
	'doc.toDocx': convertapiSchemaEntry('doc.toDocx'),
	'document.moderate': convertapiSchemaEntry('document.moderate'),
	'docx.compare': convertapiSchemaEntry('docx.compare'),
	'docx.merge': convertapiSchemaEntry('docx.merge'),
	'docx.protect': convertapiSchemaEntry('docx.protect'),
	'docx.toDocx': convertapiSchemaEntry('docx.toDocx'),
	'docx.toHtml': convertapiSchemaEntry('docx.toHtml'),
	'docx.toJpg': convertapiSchemaEntry('docx.toJpg'),
	'docx.toMd': convertapiSchemaEntry('docx.toMd'),
	'docx.toOdt': convertapiSchemaEntry('docx.toOdt'),
	'docx.toPdf': convertapiSchemaEntry('docx.toPdf'),
	'docx.toPng': convertapiSchemaEntry('docx.toPng'),
	'docx.toRtf': convertapiSchemaEntry('docx.toRtf'),
	'docx.toTiff': convertapiSchemaEntry('docx.toTiff'),
	'docx.toTxt': convertapiSchemaEntry('docx.toTxt'),
	'docx.toWebp': convertapiSchemaEntry('docx.toWebp'),
	'docx.toXml': convertapiSchemaEntry('docx.toXml'),
	'dotx.toJpg': convertapiSchemaEntry('dotx.toJpg'),
	'dotx.toPdf': convertapiSchemaEntry('dotx.toPdf'),
	'dwf.toJpg': convertapiSchemaEntry('dwf.toJpg'),
	'dwf.toPdf': convertapiSchemaEntry('dwf.toPdf'),
	'dwf.toPng': convertapiSchemaEntry('dwf.toPng'),
	'dwf.toSvg': convertapiSchemaEntry('dwf.toSvg'),
	'dwf.toTiff': convertapiSchemaEntry('dwf.toTiff'),
	'dwf.toWebp': convertapiSchemaEntry('dwf.toWebp'),
	'dwg.toJpg': convertapiSchemaEntry('dwg.toJpg'),
	'dwg.toPdf': convertapiSchemaEntry('dwg.toPdf'),
	'dwg.toPng': convertapiSchemaEntry('dwg.toPng'),
	'dwg.toSvg': convertapiSchemaEntry('dwg.toSvg'),
	'dwg.toTiff': convertapiSchemaEntry('dwg.toTiff'),
	'dwg.toWebp': convertapiSchemaEntry('dwg.toWebp'),
	'dxf.toJpg': convertapiSchemaEntry('dxf.toJpg'),
	'dxf.toPdf': convertapiSchemaEntry('dxf.toPdf'),
	'dxf.toPng': convertapiSchemaEntry('dxf.toPng'),
	'dxf.toSvg': convertapiSchemaEntry('dxf.toSvg'),
	'dxf.toTiff': convertapiSchemaEntry('dxf.toTiff'),
	'dxf.toWebp': convertapiSchemaEntry('dxf.toWebp'),
	'email.extractAttachments': convertapiSchemaEntry('email.extractAttachments'),
	'email.getMetadata': convertapiSchemaEntry('email.getMetadata'),
	'eml.toJpg': convertapiSchemaEntry('eml.toJpg'),
	'eml.toPdf': convertapiSchemaEntry('eml.toPdf'),
	'eml.toPng': convertapiSchemaEntry('eml.toPng'),
	'eml.toTiff': convertapiSchemaEntry('eml.toTiff'),
	'eml.toWebp': convertapiSchemaEntry('eml.toWebp'),
	'eps.toJpg': convertapiSchemaEntry('eps.toJpg'),
	'eps.toPdf': convertapiSchemaEntry('eps.toPdf'),
	'eps.toPng': convertapiSchemaEntry('eps.toPng'),
	'eps.toTiff': convertapiSchemaEntry('eps.toTiff'),
	'epub.toJpg': convertapiSchemaEntry('epub.toJpg'),
	'epub.toPdf': convertapiSchemaEntry('epub.toPdf'),
	'epub.toPng': convertapiSchemaEntry('epub.toPng'),
	'epub.toTiff': convertapiSchemaEntry('epub.toTiff'),
	'epub.toWebp': convertapiSchemaEntry('epub.toWebp'),
	'facturx.toPeppol': convertapiSchemaEntry('facturx.toPeppol'),
	'file.toMd': convertapiSchemaEntry('file.toMd'),
	'file.toPdf': convertapiSchemaEntry('file.toPdf'),
	'file.toZip': convertapiSchemaEntry('file.toZip'),
	'files.delete': convertapiSchemaEntry('files.delete'),
	'files.download': convertapiSchemaEntry('files.download'),
	'files.upload': convertapiSchemaEntry('files.upload'),
	'gif.toGif': convertapiSchemaEntry('gif.toGif'),
	'gif.toJpg': convertapiSchemaEntry('gif.toJpg'),
	'gif.toPdf': convertapiSchemaEntry('gif.toPdf'),
	'gif.toPng': convertapiSchemaEntry('gif.toPng'),
	'gif.toPnm': convertapiSchemaEntry('gif.toPnm'),
	'gif.toSvg': convertapiSchemaEntry('gif.toSvg'),
	'gif.toTiff': convertapiSchemaEntry('gif.toTiff'),
	'gif.toWebp': convertapiSchemaEntry('gif.toWebp'),
	'heic.toJpg': convertapiSchemaEntry('heic.toJpg'),
	'heic.toJxl': convertapiSchemaEntry('heic.toJxl'),
	'heic.toPdf': convertapiSchemaEntry('heic.toPdf'),
	'heic.toPng': convertapiSchemaEntry('heic.toPng'),
	'heic.toPnm': convertapiSchemaEntry('heic.toPnm'),
	'heic.toSvg': convertapiSchemaEntry('heic.toSvg'),
	'heic.toTiff': convertapiSchemaEntry('heic.toTiff'),
	'heic.toWebp': convertapiSchemaEntry('heic.toWebp'),
	'heif.toJpg': convertapiSchemaEntry('heif.toJpg'),
	'heif.toPdf': convertapiSchemaEntry('heif.toPdf'),
	'html.toDocx': convertapiSchemaEntry('html.toDocx'),
	'html.toJpg': convertapiSchemaEntry('html.toJpg'),
	'html.toMd': convertapiSchemaEntry('html.toMd'),
	'html.toPdf': convertapiSchemaEntry('html.toPdf'),
	'html.toPng': convertapiSchemaEntry('html.toPng'),
	'html.toTxt': convertapiSchemaEntry('html.toTxt'),
	'html.toXls': convertapiSchemaEntry('html.toXls'),
	'html.toXlsx': convertapiSchemaEntry('html.toXlsx'),
	'ico.toJpg': convertapiSchemaEntry('ico.toJpg'),
	'ico.toPdf': convertapiSchemaEntry('ico.toPdf'),
	'ico.toPng': convertapiSchemaEntry('ico.toPng'),
	'ico.toSvg': convertapiSchemaEntry('ico.toSvg'),
	'ico.toWebp': convertapiSchemaEntry('ico.toWebp'),
	'image.moderate': convertapiSchemaEntry('image.moderate'),
	'images.join': convertapiSchemaEntry('images.join'),
	'images.toPdf': convertapiSchemaEntry('images.toPdf'),
	'info.canConvert': convertapiSchemaEntry('info.canConvert'),
	'jfif.toPdf': convertapiSchemaEntry('jfif.toPdf'),
	'jpg.compress': convertapiSchemaEntry('jpg.compress'),
	'jpg.toDocx': convertapiSchemaEntry('jpg.toDocx'),
	'jpg.toGif': convertapiSchemaEntry('jpg.toGif'),
	'jpg.toJpg': convertapiSchemaEntry('jpg.toJpg'),
	'jpg.toJxl': convertapiSchemaEntry('jpg.toJxl'),
	'jpg.toPdf': convertapiSchemaEntry('jpg.toPdf'),
	'jpg.toPng': convertapiSchemaEntry('jpg.toPng'),
	'jpg.toPnm': convertapiSchemaEntry('jpg.toPnm'),
	'jpg.toPptx': convertapiSchemaEntry('jpg.toPptx'),
	'jpg.toSvg': convertapiSchemaEntry('jpg.toSvg'),
	'jpg.toTiff': convertapiSchemaEntry('jpg.toTiff'),
	'jpg.toTxt': convertapiSchemaEntry('jpg.toTxt'),
	'jpg.toWebp': convertapiSchemaEntry('jpg.toWebp'),
	'key.toPptx': convertapiSchemaEntry('key.toPptx'),
	'log.toDocx': convertapiSchemaEntry('log.toDocx'),
	'log.toPdf': convertapiSchemaEntry('log.toPdf'),
	'log.toTxt': convertapiSchemaEntry('log.toTxt'),
	'md.toHtml': convertapiSchemaEntry('md.toHtml'),
	'md.toPdf': convertapiSchemaEntry('md.toPdf'),
	'mhtml.toDocx': convertapiSchemaEntry('mhtml.toDocx'),
	'mobi.toJpg': convertapiSchemaEntry('mobi.toJpg'),
	'mobi.toPdf': convertapiSchemaEntry('mobi.toPdf'),
	'mobi.toPng': convertapiSchemaEntry('mobi.toPng'),
	'mobi.toTiff': convertapiSchemaEntry('mobi.toTiff'),
	'mobi.toWebp': convertapiSchemaEntry('mobi.toWebp'),
	'msg.toJpg': convertapiSchemaEntry('msg.toJpg'),
	'msg.toPdf': convertapiSchemaEntry('msg.toPdf'),
	'msg.toPng': convertapiSchemaEntry('msg.toPng'),
	'msg.toTiff': convertapiSchemaEntry('msg.toTiff'),
	'msg.toWebp': convertapiSchemaEntry('msg.toWebp'),
	'numbers.toCsv': convertapiSchemaEntry('numbers.toCsv'),
	'numbers.toXlsx': convertapiSchemaEntry('numbers.toXlsx'),
	'odc.toJpg': convertapiSchemaEntry('odc.toJpg'),
	'odc.toPdf': convertapiSchemaEntry('odc.toPdf'),
	'odc.toPng': convertapiSchemaEntry('odc.toPng'),
	'odf.toJpg': convertapiSchemaEntry('odf.toJpg'),
	'odf.toPdf': convertapiSchemaEntry('odf.toPdf'),
	'odf.toPng': convertapiSchemaEntry('odf.toPng'),
	'odg.toPdf': convertapiSchemaEntry('odg.toPdf'),
	'odp.toJpg': convertapiSchemaEntry('odp.toJpg'),
	'odp.toPdf': convertapiSchemaEntry('odp.toPdf'),
	'odp.toPng': convertapiSchemaEntry('odp.toPng'),
	'ods.toJpg': convertapiSchemaEntry('ods.toJpg'),
	'ods.toPdf': convertapiSchemaEntry('ods.toPdf'),
	'ods.toPng': convertapiSchemaEntry('ods.toPng'),
	'odt.toDocx': convertapiSchemaEntry('odt.toDocx'),
	'odt.toJpg': convertapiSchemaEntry('odt.toJpg'),
	'odt.toPdf': convertapiSchemaEntry('odt.toPdf'),
	'odt.toPng': convertapiSchemaEntry('odt.toPng'),
	'odt.toTxt': convertapiSchemaEntry('odt.toTxt'),
	'odt.toXml': convertapiSchemaEntry('odt.toXml'),
	'office.toPdf': convertapiSchemaEntry('office.toPdf'),
	'pages.toDocx': convertapiSchemaEntry('pages.toDocx'),
	'pages.toTxt': convertapiSchemaEntry('pages.toTxt'),
	'pdf.addImageWatermark': convertapiSchemaEntry('pdf.addImageWatermark'),
	'pdf.addPdfWatermark': convertapiSchemaEntry('pdf.addPdfWatermark'),
	'pdf.addTextWatermark': convertapiSchemaEntry('pdf.addTextWatermark'),
	'pdf.compare': convertapiSchemaEntry('pdf.compare'),
	'pdf.compress': convertapiSchemaEntry('pdf.compress'),
	'pdf.crop': convertapiSchemaEntry('pdf.crop'),
	'pdf.deletePages': convertapiSchemaEntry('pdf.deletePages'),
	'pdf.exportFdf': convertapiSchemaEntry('pdf.exportFdf'),
	'pdf.extract': convertapiSchemaEntry('pdf.extract'),
	'pdf.extractAttachments': convertapiSchemaEntry('pdf.extractAttachments'),
	'pdf.extractImages': convertapiSchemaEntry('pdf.extractImages'),
	'pdf.fillForm': convertapiSchemaEntry('pdf.fillForm'),
	'pdf.flatten': convertapiSchemaEntry('pdf.flatten'),
	'pdf.getMetadata': convertapiSchemaEntry('pdf.getMetadata'),
	'pdf.importFdf': convertapiSchemaEntry('pdf.importFdf'),
	'pdf.listFields': convertapiSchemaEntry('pdf.listFields'),
	'pdf.makeFillable': convertapiSchemaEntry('pdf.makeFillable'),
	'pdf.merge': convertapiSchemaEntry('pdf.merge'),
	'pdf.ocr': convertapiSchemaEntry('pdf.ocr'),
	'pdf.prepareForPrint': convertapiSchemaEntry('pdf.prepareForPrint'),
	'pdf.protect': convertapiSchemaEntry('pdf.protect'),
	'pdf.rasterize': convertapiSchemaEntry('pdf.rasterize'),
	'pdf.redact': convertapiSchemaEntry('pdf.redact'),
	'pdf.removeWatermark': convertapiSchemaEntry('pdf.removeWatermark'),
	'pdf.repair': convertapiSchemaEntry('pdf.repair'),
	'pdf.resize': convertapiSchemaEntry('pdf.resize'),
	'pdf.rotate': convertapiSchemaEntry('pdf.rotate'),
	'pdf.split': convertapiSchemaEntry('pdf.split'),
	'pdf.toCsv': convertapiSchemaEntry('pdf.toCsv'),
	'pdf.toDocx': convertapiSchemaEntry('pdf.toDocx'),
	'pdf.toFacturx': convertapiSchemaEntry('pdf.toFacturx'),
	'pdf.toHtml': convertapiSchemaEntry('pdf.toHtml'),
	'pdf.toJpg': convertapiSchemaEntry('pdf.toJpg'),
	'pdf.toJson': convertapiSchemaEntry('pdf.toJson'),
	'pdf.toMd': convertapiSchemaEntry('pdf.toMd'),
	'pdf.toPcl': convertapiSchemaEntry('pdf.toPcl'),
	'pdf.toPdf': convertapiSchemaEntry('pdf.toPdf'),
	'pdf.toPdfa': convertapiSchemaEntry('pdf.toPdfa'),
	'pdf.toPdfua': convertapiSchemaEntry('pdf.toPdfua'),
	'pdf.toPng': convertapiSchemaEntry('pdf.toPng'),
	'pdf.toPptx': convertapiSchemaEntry('pdf.toPptx'),
	'pdf.toRtf': convertapiSchemaEntry('pdf.toRtf'),
	'pdf.toSvg': convertapiSchemaEntry('pdf.toSvg'),
	'pdf.toTiff': convertapiSchemaEntry('pdf.toTiff'),
	'pdf.toTiffFax': convertapiSchemaEntry('pdf.toTiffFax'),
	'pdf.toTxt': convertapiSchemaEntry('pdf.toTxt'),
	'pdf.toWebp': convertapiSchemaEntry('pdf.toWebp'),
	'pdf.toXlsx': convertapiSchemaEntry('pdf.toXlsx'),
	'pdf.toZugferd': convertapiSchemaEntry('pdf.toZugferd'),
	'pdf.translate': convertapiSchemaEntry('pdf.translate'),
	'pdf.unprotect': convertapiSchemaEntry('pdf.unprotect'),
	'pdfa.validate': convertapiSchemaEntry('pdfa.validate'),
	'peppol.toPdf': convertapiSchemaEntry('peppol.toPdf'),
	'png.compress': convertapiSchemaEntry('png.compress'),
	'png.toDocx': convertapiSchemaEntry('png.toDocx'),
	'png.toGif': convertapiSchemaEntry('png.toGif'),
	'png.toJpg': convertapiSchemaEntry('png.toJpg'),
	'png.toPdf': convertapiSchemaEntry('png.toPdf'),
	'png.toPng': convertapiSchemaEntry('png.toPng'),
	'png.toPnm': convertapiSchemaEntry('png.toPnm'),
	'png.toPptx': convertapiSchemaEntry('png.toPptx'),
	'png.toSvg': convertapiSchemaEntry('png.toSvg'),
	'png.toTiff': convertapiSchemaEntry('png.toTiff'),
	'png.toTxt': convertapiSchemaEntry('png.toTxt'),
	'png.toWebp': convertapiSchemaEntry('png.toWebp'),
	'po.translate': convertapiSchemaEntry('po.translate'),
	'potx.toJpg': convertapiSchemaEntry('potx.toJpg'),
	'potx.toPdf': convertapiSchemaEntry('potx.toPdf'),
	'potx.toPng': convertapiSchemaEntry('potx.toPng'),
	'potx.toPptx': convertapiSchemaEntry('potx.toPptx'),
	'potx.toTiff': convertapiSchemaEntry('potx.toTiff'),
	'potx.toWebp': convertapiSchemaEntry('potx.toWebp'),
	'ppsx.toJpg': convertapiSchemaEntry('ppsx.toJpg'),
	'ppsx.toPdf': convertapiSchemaEntry('ppsx.toPdf'),
	'ppsx.toPng': convertapiSchemaEntry('ppsx.toPng'),
	'ppsx.toPptx': convertapiSchemaEntry('ppsx.toPptx'),
	'ppsx.toTiff': convertapiSchemaEntry('ppsx.toTiff'),
	'ppsx.toWebp': convertapiSchemaEntry('ppsx.toWebp'),
	'ppt.toPptx': convertapiSchemaEntry('ppt.toPptx'),
	'pptx.merge': convertapiSchemaEntry('pptx.merge'),
	'pptx.protect': convertapiSchemaEntry('pptx.protect'),
	'pptx.toJpg': convertapiSchemaEntry('pptx.toJpg'),
	'pptx.toMd': convertapiSchemaEntry('pptx.toMd'),
	'pptx.toPdf': convertapiSchemaEntry('pptx.toPdf'),
	'pptx.toPng': convertapiSchemaEntry('pptx.toPng'),
	'pptx.toPptx': convertapiSchemaEntry('pptx.toPptx'),
	'pptx.toTiff': convertapiSchemaEntry('pptx.toTiff'),
	'pptx.toTxt': convertapiSchemaEntry('pptx.toTxt'),
	'pptx.toWebp': convertapiSchemaEntry('pptx.toWebp'),
	'prn.toJpg': convertapiSchemaEntry('prn.toJpg'),
	'prn.toPdf': convertapiSchemaEntry('prn.toPdf'),
	'prn.toPng': convertapiSchemaEntry('prn.toPng'),
	'prn.toTiff': convertapiSchemaEntry('prn.toTiff'),
	'ps.toJpg': convertapiSchemaEntry('ps.toJpg'),
	'ps.toPdf': convertapiSchemaEntry('ps.toPdf'),
	'ps.toPng': convertapiSchemaEntry('ps.toPng'),
	'ps.toTiff': convertapiSchemaEntry('ps.toTiff'),
	'psd.toJpg': convertapiSchemaEntry('psd.toJpg'),
	'psd.toPng': convertapiSchemaEntry('psd.toPng'),
	'psd.toPnm': convertapiSchemaEntry('psd.toPnm'),
	'psd.toSvg': convertapiSchemaEntry('psd.toSvg'),
	'psd.toTiff': convertapiSchemaEntry('psd.toTiff'),
	'psd.toWebp': convertapiSchemaEntry('psd.toWebp'),
	'pub.toJpg': convertapiSchemaEntry('pub.toJpg'),
	'pub.toPdf': convertapiSchemaEntry('pub.toPdf'),
	'pub.toPng': convertapiSchemaEntry('pub.toPng'),
	'pub.toTiff': convertapiSchemaEntry('pub.toTiff'),
	'qrcode.toData': convertapiSchemaEntry('qrcode.toData'),
	'rtf.toHtml': convertapiSchemaEntry('rtf.toHtml'),
	'rtf.toJpg': convertapiSchemaEntry('rtf.toJpg'),
	'rtf.toPdf': convertapiSchemaEntry('rtf.toPdf'),
	'rtf.toTxt': convertapiSchemaEntry('rtf.toTxt'),
	'svg.toJpg': convertapiSchemaEntry('svg.toJpg'),
	'svg.toPdf': convertapiSchemaEntry('svg.toPdf'),
	'svg.toPng': convertapiSchemaEntry('svg.toPng'),
	'svg.toPnm': convertapiSchemaEntry('svg.toPnm'),
	'svg.toSvg': convertapiSchemaEntry('svg.toSvg'),
	'svg.toTiff': convertapiSchemaEntry('svg.toTiff'),
	'svg.toWebp': convertapiSchemaEntry('svg.toWebp'),
	'template.toDocx': convertapiSchemaEntry('template.toDocx'),
	'template.toPdf': convertapiSchemaEntry('template.toPdf'),
	'tiff.toJpg': convertapiSchemaEntry('tiff.toJpg'),
	'tiff.toPdf': convertapiSchemaEntry('tiff.toPdf'),
	'tiff.toPng': convertapiSchemaEntry('tiff.toPng'),
	'tiff.toPnm': convertapiSchemaEntry('tiff.toPnm'),
	'tiff.toSvg': convertapiSchemaEntry('tiff.toSvg'),
	'tiff.toTiff': convertapiSchemaEntry('tiff.toTiff'),
	'tiff.toTxt': convertapiSchemaEntry('tiff.toTxt'),
	'tiff.toWebp': convertapiSchemaEntry('tiff.toWebp'),
	'txt.toJpg': convertapiSchemaEntry('txt.toJpg'),
	'txt.toPdf': convertapiSchemaEntry('txt.toPdf'),
	'vsdx.toJpg': convertapiSchemaEntry('vsdx.toJpg'),
	'vsdx.toPdf': convertapiSchemaEntry('vsdx.toPdf'),
	'vsdx.toPng': convertapiSchemaEntry('vsdx.toPng'),
	'vsdx.toTiff': convertapiSchemaEntry('vsdx.toTiff'),
	'webp.toGif': convertapiSchemaEntry('webp.toGif'),
	'webp.toJpg': convertapiSchemaEntry('webp.toJpg'),
	'webp.toPdf': convertapiSchemaEntry('webp.toPdf'),
	'webp.toPng': convertapiSchemaEntry('webp.toPng'),
	'webp.toPnm': convertapiSchemaEntry('webp.toPnm'),
	'webp.toSvg': convertapiSchemaEntry('webp.toSvg'),
	'webp.toTiff': convertapiSchemaEntry('webp.toTiff'),
	'webp.toWebp': convertapiSchemaEntry('webp.toWebp'),
	'wpd.toPdf': convertapiSchemaEntry('wpd.toPdf'),
	'xls.toXls': convertapiSchemaEntry('xls.toXls'),
	'xls.toXlsx': convertapiSchemaEntry('xls.toXlsx'),
	'xlsb.toCsv': convertapiSchemaEntry('xlsb.toCsv'),
	'xlsb.toPdf': convertapiSchemaEntry('xlsb.toPdf'),
	'xlsx.protect': convertapiSchemaEntry('xlsx.protect'),
	'xlsx.toCsv': convertapiSchemaEntry('xlsx.toCsv'),
	'xlsx.toJpg': convertapiSchemaEntry('xlsx.toJpg'),
	'xlsx.toMd': convertapiSchemaEntry('xlsx.toMd'),
	'xlsx.toPdf': convertapiSchemaEntry('xlsx.toPdf'),
	'xlsx.toPng': convertapiSchemaEntry('xlsx.toPng'),
	'xlsx.toTiff': convertapiSchemaEntry('xlsx.toTiff'),
	'xlsx.toWebp': convertapiSchemaEntry('xlsx.toWebp'),
	'xlsx.toXlsx': convertapiSchemaEntry('xlsx.toXlsx'),
	'xltx.toPdf': convertapiSchemaEntry('xltx.toPdf'),
	'xml.toDocx': convertapiSchemaEntry('xml.toDocx'),
	'zip.extract': convertapiSchemaEntry('zip.extract'),
	'zugferd.toPeppol': convertapiSchemaEntry('zugferd.toPeppol'),
} satisfies RequiredPluginEndpointSchemas<typeof convertapiEndpointsNested>;

export const convertapiEndpointMeta = {
	'account.get': {
		riskLevel: 'read',
		description:
			'Returns the account: whether it can convert, its email and name, and its conversion allowance (`ConversionsTotal`) and use (`ConversionsConsumed`). ConvertAPI documents the master token for this route; an API token works too (live, 2026-12-08). The `Secret` and `ApiKey` fields its spec lists are credentials and are dropped from the answer.',
	},
	'account.listStatistics': {
		riskLevel: 'read',
		description:
			"Lists the account's conversions between `startDate` and `endDate` (YYYY-MM-DD): result, time, duration, converter, formats, source file name, request IP, the token that ran it and any error. ConvertAPI documents the master token for this route; an API token works too (live, 2026-12-08).",
	},
	'ai.toJpg': {
		riskLevel: 'destructive',
		description:
			'Converts an AI file to JPG. `File` takes an AI file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/ai-to-jpg.',
	},
	'ai.toPng': {
		riskLevel: 'destructive',
		description:
			'Converts an AI file to PNG. `File` takes an AI file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/ai-to-png.',
	},
	'ai.toPnm': {
		riskLevel: 'destructive',
		description:
			'Converts an AI file to PNM. `File` takes an AI file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/ai-to-pnm.',
	},
	'ai.toSvg': {
		riskLevel: 'destructive',
		description:
			'Converts an AI file to SVG. `File` takes an AI file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/ai-to-svg.',
	},
	'ai.toTiff': {
		riskLevel: 'destructive',
		description:
			'Converts an AI file to TIFF. `File` takes an AI file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/ai-to-tiff.',
	},
	'ai.toWebp': {
		riskLevel: 'destructive',
		description:
			'Converts an AI file to WEBP. `File` takes an AI file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/ai-to-webp.',
	},
	'barcode.toData': {
		riskLevel: 'destructive',
		description:
			'Reads the barcodes in a PDF or image and returns their data. `File` takes a PDF, PNG, JPG or TIFF file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/barcode-to-data.',
	},
	'bmp.toJpg': {
		riskLevel: 'destructive',
		description:
			'Converts a BMP file to JPG. `File` takes a BMP file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/bmp-to-jpg.',
	},
	'bmp.toPdf': {
		riskLevel: 'destructive',
		description:
			'Converts a BMP file to PDF. `File` takes a BMP file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/bmp-to-pdf.',
	},
	'bmp.toPng': {
		riskLevel: 'destructive',
		description:
			'Converts a BMP file to PNG. `File` takes a BMP file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/bmp-to-png.',
	},
	'bmp.toPnm': {
		riskLevel: 'destructive',
		description:
			'Converts a BMP file to PNM. `File` takes a BMP file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/bmp-to-pnm.',
	},
	'bmp.toSvg': {
		riskLevel: 'destructive',
		description:
			'Converts a BMP file to SVG. `File` takes a BMP file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/bmp-to-svg.',
	},
	'bmp.toTiff': {
		riskLevel: 'destructive',
		description:
			'Converts a BMP file to TIFF. `File` takes a BMP file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/bmp-to-tiff.',
	},
	'bmp.toWebp': {
		riskLevel: 'destructive',
		description:
			'Converts a BMP file to WEBP. `File` takes a BMP file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/bmp-to-webp.',
	},
	'csv.toPdf': {
		riskLevel: 'destructive',
		description:
			'Converts a CSV file to PDF. `File` takes a CSV file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/csv-to-pdf.',
	},
	'csv.toXlsx': {
		riskLevel: 'destructive',
		description:
			'Converts a CSV file to XLSX. `File` takes a CSV file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/csv-to-xlsx.',
	},
	'data.toBarcode': {
		riskLevel: 'destructive',
		description:
			'Generates a barcode image from `Data`. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/data-to-barcode.',
	},
	'data.toQrcode': {
		riskLevel: 'destructive',
		description:
			'Generates a QR code image from `Data`. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/data-to-qrcode.',
	},
	'dcm.toJpg': {
		riskLevel: 'destructive',
		description:
			'Converts a DCM file to JPG. `File` takes a DCM or DICOM file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/dcm-to-jpg.',
	},
	'dcm.toPdf': {
		riskLevel: 'destructive',
		description:
			'Converts a DCM file to PDF. `File` takes a DCM or DICOM file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/dcm-to-pdf.',
	},
	'dcm.toPng': {
		riskLevel: 'destructive',
		description:
			'Converts a DCM file to PNG. `File` takes a DCM or DICOM file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/dcm-to-png.',
	},
	'djvu.toJpg': {
		riskLevel: 'destructive',
		description:
			'Converts a DJVU file to JPG. `File` takes a DJVU file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/djvu-to-jpg.',
	},
	'djvu.toPdf': {
		riskLevel: 'destructive',
		description:
			'Converts a DJVU file to PDF. `File` takes a DJVU file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/djvu-to-pdf.',
	},
	'djvu.toPng': {
		riskLevel: 'destructive',
		description:
			'Converts a DJVU file to PNG. `File` takes a DJVU file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/djvu-to-png.',
	},
	'djvu.toTiff': {
		riskLevel: 'destructive',
		description:
			'Converts a DJVU file to TIFF. `File` takes a DJVU file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/djvu-to-tiff.',
	},
	'djvu.toWebp': {
		riskLevel: 'destructive',
		description:
			'Converts a DJVU file to WEBP. `File` takes a DJVU file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/djvu-to-webp.',
	},
	'doc.toDocx': {
		riskLevel: 'destructive',
		description:
			'Converts a DOC file to DOCX. `File` takes a DOC file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/doc-to-docx.',
	},
	'document.moderate': {
		riskLevel: 'destructive',
		description:
			"Checks a document's content for sexual, harassment, hate, illicit, self-harm and violent content. `File` takes a PDF, DOCX, DOC, RTF or ODT file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/document-to-moderate.",
	},
	'docx.compare': {
		riskLevel: 'destructive',
		description:
			'Compares a Word document with `CompareFile` and returns a document with the differences marked as revisions. `File` takes a DOCX file; `CompareFile` takes a DOCX file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/docx-to-compare.',
	},
	'docx.merge': {
		riskLevel: 'destructive',
		description:
			'Merges several Word documents into one. `Files` takes several DOCX or DOC files. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/docx-to-merge.',
	},
	'docx.protect': {
		riskLevel: 'destructive',
		description:
			'Encrypts a Word document with `EncryptPassword`. `File` takes a DOCX file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/docx-to-protect.',
	},
	'docx.toDocx': {
		riskLevel: 'destructive',
		description:
			'Converts a DOCX file to DOCX. `File` takes a DOCX file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/docx-to-docx.',
	},
	'docx.toHtml': {
		riskLevel: 'destructive',
		description:
			'Converts a DOCX file to HTML. `File` takes a DOC or DOCX file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/docx-to-html.',
	},
	'docx.toJpg': {
		riskLevel: 'destructive',
		description:
			'Converts a DOCX file to JPG. `File` takes a DOC or DOCX file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/docx-to-jpg.',
	},
	'docx.toMd': {
		riskLevel: 'destructive',
		description:
			'Converts a DOCX file to Markdown. `File` takes a DOCX or DOC file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/docx-to-md.',
	},
	'docx.toOdt': {
		riskLevel: 'destructive',
		description:
			'Converts a DOCX file to ODT. `File` takes a DOC or DOCX file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/docx-to-odt.',
	},
	'docx.toPdf': {
		riskLevel: 'destructive',
		description:
			'Converts a DOCX file to PDF. `File` takes a DOC or DOCX file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/docx-to-pdf.',
	},
	'docx.toPng': {
		riskLevel: 'destructive',
		description:
			'Converts a DOCX file to PNG. `File` takes a DOC or DOCX file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/docx-to-png.',
	},
	'docx.toRtf': {
		riskLevel: 'destructive',
		description:
			'Converts a DOCX file to RTF. `File` takes a DOCX file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/docx-to-rtf.',
	},
	'docx.toTiff': {
		riskLevel: 'destructive',
		description:
			'Converts a DOCX file to TIFF. `File` takes a DOC or DOCX file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/docx-to-tiff.',
	},
	'docx.toTxt': {
		riskLevel: 'destructive',
		description:
			'Converts a DOCX file to plain text. `File` takes a DOC or DOCX file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/docx-to-txt.',
	},
	'docx.toWebp': {
		riskLevel: 'destructive',
		description:
			'Converts a DOCX file to WEBP. `File` takes a DOC or DOCX file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/docx-to-webp.',
	},
	'docx.toXml': {
		riskLevel: 'destructive',
		description:
			'Converts a DOCX file to XML. `File` takes a DOC or DOCX file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/docx-to-xml.',
	},
	'dotx.toJpg': {
		riskLevel: 'destructive',
		description:
			'Converts a DOTX file to JPG. `File` takes a DOT or DOTX file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/dotx-to-jpg.',
	},
	'dotx.toPdf': {
		riskLevel: 'destructive',
		description:
			'Converts a DOTX file to PDF. `File` takes a DOT or DOTX file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/dotx-to-pdf.',
	},
	'dwf.toJpg': {
		riskLevel: 'destructive',
		description:
			'Converts a DWF file to JPG. `File` takes a DWF or DWFX file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/dwf-to-jpg.',
	},
	'dwf.toPdf': {
		riskLevel: 'destructive',
		description:
			'Converts a DWF file to PDF. `File` takes a DWF or DWFX file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/dwf-to-pdf.',
	},
	'dwf.toPng': {
		riskLevel: 'destructive',
		description:
			'Converts a DWF file to PNG. `File` takes a DWF or DWFX file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/dwf-to-png.',
	},
	'dwf.toSvg': {
		riskLevel: 'destructive',
		description:
			'Converts a DWF file to SVG. `File` takes a DWF or DWFX file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/dwf-to-svg.',
	},
	'dwf.toTiff': {
		riskLevel: 'destructive',
		description:
			'Converts a DWF file to TIFF. `File` takes a DWF or DWFX file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/dwf-to-tiff.',
	},
	'dwf.toWebp': {
		riskLevel: 'destructive',
		description:
			'Converts a DWF file to WEBP. `File` takes a DWF or DWFX file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/dwf-to-webp.',
	},
	'dwg.toJpg': {
		riskLevel: 'destructive',
		description:
			'Converts a DWG file to JPG. `File` takes a DWG or DWGX file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/dwg-to-jpg.',
	},
	'dwg.toPdf': {
		riskLevel: 'destructive',
		description:
			'Converts a DWG file to PDF. `File` takes a DWG or DWGX file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/dwg-to-pdf.',
	},
	'dwg.toPng': {
		riskLevel: 'destructive',
		description:
			'Converts a DWG file to PNG. `File` takes a DWG or DWGX file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/dwg-to-png.',
	},
	'dwg.toSvg': {
		riskLevel: 'destructive',
		description:
			'Converts a DWG file to SVG. `File` takes a DWG or DWGX file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/dwg-to-svg.',
	},
	'dwg.toTiff': {
		riskLevel: 'destructive',
		description:
			'Converts a DWG file to TIFF. `File` takes a DWG or DWGX file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/dwg-to-tiff.',
	},
	'dwg.toWebp': {
		riskLevel: 'destructive',
		description:
			'Converts a DWG file to WEBP. `File` takes a DWG or DWGX file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/dwg-to-webp.',
	},
	'dxf.toJpg': {
		riskLevel: 'destructive',
		description:
			'Converts a DXF file to JPG. `File` takes a DXF file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/dxf-to-jpg.',
	},
	'dxf.toPdf': {
		riskLevel: 'destructive',
		description:
			'Converts a DXF file to PDF. `File` takes a DXF file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/dxf-to-pdf.',
	},
	'dxf.toPng': {
		riskLevel: 'destructive',
		description:
			'Converts a DXF file to PNG. `File` takes a DXF file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/dxf-to-png.',
	},
	'dxf.toSvg': {
		riskLevel: 'destructive',
		description:
			'Converts a DXF file to SVG. `File` takes a DXF file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/dxf-to-svg.',
	},
	'dxf.toTiff': {
		riskLevel: 'destructive',
		description:
			'Converts a DXF file to TIFF. `File` takes a DXF file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/dxf-to-tiff.',
	},
	'dxf.toWebp': {
		riskLevel: 'destructive',
		description:
			'Converts a DXF file to WEBP. `File` takes a DXF file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/dxf-to-webp.',
	},
	'email.extractAttachments': {
		riskLevel: 'destructive',
		description:
			"Extracts an email's attachments. `File` takes an EML or MSG file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/email-to-extract.",
	},
	'email.getMetadata': {
		riskLevel: 'destructive',
		description:
			"Extracts an email's metadata. `File` takes an EML or MSG file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/email-to-metadata.",
	},
	'eml.toJpg': {
		riskLevel: 'destructive',
		description:
			'Converts an EML file to JPG. `File` takes an EML or MSG file; `TemplateFile` takes an HTML or HTM file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/eml-to-jpg.',
	},
	'eml.toPdf': {
		riskLevel: 'destructive',
		description:
			'Converts an EML file to PDF. `File` takes an EML or MSG file; `TemplateFile` takes an HTML or HTM file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/eml-to-pdf.',
	},
	'eml.toPng': {
		riskLevel: 'destructive',
		description:
			'Converts an EML file to PNG. `File` takes an EML or MSG file; `TemplateFile` takes an HTML or HTM file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/eml-to-png.',
	},
	'eml.toTiff': {
		riskLevel: 'destructive',
		description:
			'Converts an EML file to TIFF. `File` takes an EML or MSG file; `TemplateFile` takes an HTML or HTM file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/eml-to-tiff.',
	},
	'eml.toWebp': {
		riskLevel: 'destructive',
		description:
			'Converts an EML file to WEBP. `File` takes an EML or MSG file; `TemplateFile` takes an HTML or HTM file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/eml-to-webp.',
	},
	'eps.toJpg': {
		riskLevel: 'destructive',
		description:
			'Converts an EPS file to JPG. `File` takes an EPS file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/eps-to-jpg.',
	},
	'eps.toPdf': {
		riskLevel: 'destructive',
		description:
			'Converts an EPS file to PDF. `File` takes an EPS file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/eps-to-pdf.',
	},
	'eps.toPng': {
		riskLevel: 'destructive',
		description:
			'Converts an EPS file to PNG. `File` takes an EPS file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/eps-to-png.',
	},
	'eps.toTiff': {
		riskLevel: 'destructive',
		description:
			'Converts an EPS file to TIFF. `File` takes an EPS file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/eps-to-tiff.',
	},
	'epub.toJpg': {
		riskLevel: 'destructive',
		description:
			'Converts an EPUB file to JPG. `File` takes an EPUB file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/epub-to-jpg.',
	},
	'epub.toPdf': {
		riskLevel: 'destructive',
		description:
			'Converts an EPUB file to PDF. `File` takes an EPUB file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/epub-to-pdf.',
	},
	'epub.toPng': {
		riskLevel: 'destructive',
		description:
			'Converts an EPUB file to PNG. `File` takes an EPUB file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/epub-to-png.',
	},
	'epub.toTiff': {
		riskLevel: 'destructive',
		description:
			'Converts an EPUB file to TIFF. `File` takes an EPUB file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/epub-to-tiff.',
	},
	'epub.toWebp': {
		riskLevel: 'destructive',
		description:
			'Converts an EPUB file to WEBP. `File` takes an EPUB file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/epub-to-webp.',
	},
	'facturx.toPeppol': {
		riskLevel: 'destructive',
		description:
			'Converts a Factur-X invoice to Peppol. `File` takes an XML or PDF file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/facturx-to-peppol.',
	},
	'file.toMd': {
		riskLevel: 'destructive',
		description:
			'Converts a file to Markdown. `File` takes a DOC, DOCX, PDF, HTML, HTM, XLS, XLSX, PPT or PPTX file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/file-to-md.',
	},
	'file.toPdf': {
		riskLevel: 'destructive',
		description:
			'Converts a file to PDF. `File` takes a BMP, CSV, DJVU, DOC, DOCX, DOT, DOTX, DWF, DWFX, DWG, DXF, EML, EPS, EPUB, GIF, HEIC, HEIF, HTM, HTML, ICO, JFIF, JPG, JPEG, KEY, LOG, MD, MOBI, MSG, NUMBERS, ODC, ODF, ODG, ODP, ODS, ODT, PAGES, PNG, POTX, PPS, PPSX, PPT, PPTX, PRN, PS, PSD, PUB, RTF, SVG, TIF, TIFF, TXT, VSD, VSDX, WEBP, WPD, XLS, XLSB, XLSX or XLTX file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/file-to-pdf.',
	},
	'file.toZip': {
		riskLevel: 'destructive',
		description:
			'Packs several files into one ZIP archive. `Files` takes several DOCX, DOC, DOT, DOTX, WPD, RTF, LOG, CSV, XLS, XLSB, XLSX, XLT, XLTX, XML, JSON, POTX, PPS, PPSX, PPT, PPTX, VSD, VST, VSDX, VSTX, VDX, PUB, DWF, DWFX, DWG, DWGX, DXF, ODC, ODF, ODG, ODM, ODP, ODS, ODT, OTG, OTS, SXW, JPG, JPEG, TIF, TIFF, PNG, BMP, GIF, FAX, ICO, HEIC, HEIF, WEBP, SVG, PSD, PNM, AI, EML, MBX, MSG, OFT, HTM, HTML, ZIP, AZV, AZV1, AZV3, AZV4, EPUB, MOBI, PRC, TPZ, LIT, CBZ, CBR, CBC, DJVU, LRF, PML, SNB, TCR, EPS, PS, PRN, PDF, TXT, MD, PAGES, NUMBERS, KEY, JXL, FDF, MHTML, PO, JFIF, PCL, DCM, DICOM, CER, CRT, PEM or DER files. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/file-to-zip.',
	},
	'files.delete': {
		riskLevel: 'destructive',
		description:
			'If the file is no longer required it can be deleted. Otherwise, it will be automatically deleted after 3 hours. The file can no longer be downloaded or used in a conversion.',
	},
	'files.download': {
		riskLevel: 'read',
		description:
			'Downloads a file stored on ConvertAPI (an upload, or a conversion result with `StoreFile`) by its File ID. Files are kept for 3 hours.',
	},
	'files.upload': {
		riskLevel: 'write',
		description:
			"When source files require multiple conversions, optimizing performance is possible by uploading the file once and then performing multiple conversions without the need for re-uploading. The uploaded file is securely stored on the convertapi.com server for a maximum period of 3 hours and can be accessed through a unique secret URL with a UUID. In conversion requests, the file can be referenced using the File ID, which is generated upon successful file upload. Send the file, or set `url` (with `headername` and `headervalue` for a source that needs a header to authenticate) to store a remote file. Uploading is free; the File ID then goes in a conversion's file field.",
	},
	'gif.toGif': {
		riskLevel: 'destructive',
		description:
			'Converts a GIF file to GIF. `Files` takes several GIF files. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/gif-to-gif.',
	},
	'gif.toJpg': {
		riskLevel: 'destructive',
		description:
			'Converts a GIF file to JPG. `File` takes a GIF file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/gif-to-jpg.',
	},
	'gif.toPdf': {
		riskLevel: 'destructive',
		description:
			'Converts a GIF file to PDF. `File` takes a GIF file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/gif-to-pdf.',
	},
	'gif.toPng': {
		riskLevel: 'destructive',
		description:
			'Converts a GIF file to PNG. `File` takes a GIF file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/gif-to-png.',
	},
	'gif.toPnm': {
		riskLevel: 'destructive',
		description:
			'Converts a GIF file to PNM. `File` takes a GIF file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/gif-to-pnm.',
	},
	'gif.toSvg': {
		riskLevel: 'destructive',
		description:
			'Converts a GIF file to SVG. `File` takes a GIF file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/gif-to-svg.',
	},
	'gif.toTiff': {
		riskLevel: 'destructive',
		description:
			'Converts a GIF file to TIFF. `File` takes a GIF file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/gif-to-tiff.',
	},
	'gif.toWebp': {
		riskLevel: 'destructive',
		description:
			'Converts a GIF file to WEBP. `File` takes a GIF file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/gif-to-webp.',
	},
	'heic.toJpg': {
		riskLevel: 'destructive',
		description:
			'Converts a HEIC file to JPG. `File` takes a HEIC file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/heic-to-jpg.',
	},
	'heic.toJxl': {
		riskLevel: 'destructive',
		description:
			'Converts a HEIC file to JPEG XL. `File` takes a HEIC file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/heic-to-jxl.',
	},
	'heic.toPdf': {
		riskLevel: 'destructive',
		description:
			'Converts a HEIC file to PDF. `File` takes a HEIC file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/heic-to-pdf.',
	},
	'heic.toPng': {
		riskLevel: 'destructive',
		description:
			'Converts a HEIC file to PNG. `File` takes a HEIC file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/heic-to-png.',
	},
	'heic.toPnm': {
		riskLevel: 'destructive',
		description:
			'Converts a HEIC file to PNM. `File` takes a HEIC file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/heic-to-pnm.',
	},
	'heic.toSvg': {
		riskLevel: 'destructive',
		description:
			'Converts a HEIC file to SVG. `File` takes a HEIC file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/heic-to-svg.',
	},
	'heic.toTiff': {
		riskLevel: 'destructive',
		description:
			'Converts a HEIC file to TIFF. `File` takes a HEIC file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/heic-to-tiff.',
	},
	'heic.toWebp': {
		riskLevel: 'destructive',
		description:
			'Converts a HEIC file to WEBP. `File` takes a HEIC file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/heic-to-webp.',
	},
	'heif.toJpg': {
		riskLevel: 'destructive',
		description:
			'Converts a HEIF file to JPG. `File` takes a HEIF file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/heif-to-jpg.',
	},
	'heif.toPdf': {
		riskLevel: 'destructive',
		description:
			'Converts a HEIF file to PDF. `File` takes a HEIF file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/heif-to-pdf.',
	},
	'html.toDocx': {
		riskLevel: 'destructive',
		description:
			'Converts an HTML file to DOCX. `File` takes an HTM or HTML file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/html-to-docx.',
	},
	'html.toJpg': {
		riskLevel: 'destructive',
		description:
			'Converts an HTML file to JPG. `File` takes an HTM or HTML file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/html-to-jpg.',
	},
	'html.toMd': {
		riskLevel: 'destructive',
		description:
			'Converts an HTML file to Markdown. `File` takes an HTML or HTM file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/html-to-md.',
	},
	'html.toPdf': {
		riskLevel: 'destructive',
		description:
			'Converts an HTML file to PDF. `File` takes an HTM or HTML file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/html-to-pdf.',
	},
	'html.toPng': {
		riskLevel: 'destructive',
		description:
			'Converts an HTML file to PNG. `File` takes an HTM or HTML file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/html-to-png.',
	},
	'html.toTxt': {
		riskLevel: 'destructive',
		description:
			'Converts an HTML file to plain text. `File` takes an HTM or HTML file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/html-to-txt.',
	},
	'html.toXls': {
		riskLevel: 'destructive',
		description:
			'Converts an HTML file to XLS. `File` takes an HTM or HTML file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/html-to-xls.',
	},
	'html.toXlsx': {
		riskLevel: 'destructive',
		description:
			'Converts an HTML file to XLSX. `File` takes an HTM or HTML file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/html-to-xlsx.',
	},
	'ico.toJpg': {
		riskLevel: 'destructive',
		description:
			'Converts an ICO file to JPG. `File` takes an ICO file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/ico-to-jpg.',
	},
	'ico.toPdf': {
		riskLevel: 'destructive',
		description:
			'Converts an ICO file to PDF. `File` takes an ICO file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/ico-to-pdf.',
	},
	'ico.toPng': {
		riskLevel: 'destructive',
		description:
			'Converts an ICO file to PNG. `File` takes an ICO file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/ico-to-png.',
	},
	'ico.toSvg': {
		riskLevel: 'destructive',
		description:
			'Converts an ICO file to SVG. `File` takes an ICO file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/ico-to-svg.',
	},
	'ico.toWebp': {
		riskLevel: 'destructive',
		description:
			'Converts an ICO file to WEBP. `File` takes an ICO file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/ico-to-webp.',
	},
	'image.moderate': {
		riskLevel: 'destructive',
		description:
			'Checks an image for sexual, self-harm and violent content. `File` takes a JPG, JPEG, PNG, WEBP, GIF, BMP or TIFF file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/image-to-moderate.',
	},
	'images.join': {
		riskLevel: 'destructive',
		description:
			'Joins several images into one image, side by side or stacked. `Files` takes several JPG, JPEG, PNG, TIFF or JFIF files. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/images-to-join.',
	},
	'images.toPdf': {
		riskLevel: 'destructive',
		description:
			'Combines several images into one PDF, one image per page. `Files` takes several JPG, JPEG, PNG, GIF, TIFF, WEBP, HEIC, HEIF, SVG, PSD or JFIF files. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/images-to-pdf.',
	},
	'info.canConvert': {
		riskLevel: 'read',
		description:
			'Says whether a conversion from one format to another is supported, before running it: `{"Message": "Supported"}`. An unsupported pair answers 404 with code 4041 (converter not found). It spends no conversions.',
	},
	'jfif.toPdf': {
		riskLevel: 'destructive',
		description:
			'Converts a JFIF file to PDF. `File` takes a JFIF file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/jfif-to-pdf.',
	},
	'jpg.compress': {
		riskLevel: 'destructive',
		description:
			'Compresses a JPG image to a compression level, a percentage or a target file size. `File` takes a JPG or JPEG file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/jpg-to-compress.',
	},
	'jpg.toDocx': {
		riskLevel: 'destructive',
		description:
			'Converts a JPG file to DOCX. `File` takes a JPG, JPEG or JFIF file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/jpg-to-docx.',
	},
	'jpg.toGif': {
		riskLevel: 'destructive',
		description:
			'Converts a JPG file to GIF. `Files` takes several JPG or JPEG files. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/jpg-to-gif.',
	},
	'jpg.toJpg': {
		riskLevel: 'destructive',
		description:
			'Converts a JPG file to JPG. `File` takes a JPG, JPEG or JFIF file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/jpg-to-jpg.',
	},
	'jpg.toJxl': {
		riskLevel: 'destructive',
		description:
			'Converts a JPG file to JPEG XL. `File` takes a JPG or JPEG file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/jpg-to-jxl.',
	},
	'jpg.toPdf': {
		riskLevel: 'destructive',
		description:
			'Converts a JPG file to PDF. `File` takes a JPG, JPEG or JFIF file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/jpg-to-pdf.',
	},
	'jpg.toPng': {
		riskLevel: 'destructive',
		description:
			'Converts a JPG file to PNG. `File` takes a JPG or JPEG file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/jpg-to-png.',
	},
	'jpg.toPnm': {
		riskLevel: 'destructive',
		description:
			'Converts a JPG file to PNM. `File` takes a JPG or JPEG file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/jpg-to-pnm.',
	},
	'jpg.toPptx': {
		riskLevel: 'destructive',
		description:
			'Converts a JPG file to PPTX. `File` takes a JPG, JPEG or JFIF file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/jpg-to-pptx.',
	},
	'jpg.toSvg': {
		riskLevel: 'destructive',
		description:
			'Converts a JPG file to SVG. `File` takes a JPG or JPEG file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/jpg-to-svg.',
	},
	'jpg.toTiff': {
		riskLevel: 'destructive',
		description:
			'Converts a JPG file to TIFF. `File` takes a JPG or JPEG file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/jpg-to-tiff.',
	},
	'jpg.toTxt': {
		riskLevel: 'destructive',
		description:
			'Converts a JPG file to plain text. `File` takes a JPG file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/jpg-to-txt.',
	},
	'jpg.toWebp': {
		riskLevel: 'destructive',
		description:
			'Converts a JPG file to WEBP. `File` takes a JPG or JPEG file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/jpg-to-webp.',
	},
	'key.toPptx': {
		riskLevel: 'destructive',
		description:
			'Converts a KEY file to PPTX. `File` takes a KEY file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/key-to-pptx.',
	},
	'log.toDocx': {
		riskLevel: 'destructive',
		description:
			'Converts a LOG file to DOCX. `File` takes a LOG file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/log-to-docx.',
	},
	'log.toPdf': {
		riskLevel: 'destructive',
		description:
			'Converts a LOG file to PDF. `File` takes a LOG file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/log-to-pdf.',
	},
	'log.toTxt': {
		riskLevel: 'destructive',
		description:
			'Converts a LOG file to plain text. `File` takes a LOG file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/log-to-txt.',
	},
	'md.toHtml': {
		riskLevel: 'destructive',
		description:
			'Converts an MD file to HTML. `File` takes an MD file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/md-to-html.',
	},
	'md.toPdf': {
		riskLevel: 'destructive',
		description:
			'Converts an MD file to PDF. `File` takes an MD file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/md-to-pdf.',
	},
	'mhtml.toDocx': {
		riskLevel: 'destructive',
		description:
			'Converts an MHTML file to DOCX. `File` takes an MHTML file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/mhtml-to-docx.',
	},
	'mobi.toJpg': {
		riskLevel: 'destructive',
		description:
			'Converts a MOBI file to JPG. `File` takes a MOBI file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/mobi-to-jpg.',
	},
	'mobi.toPdf': {
		riskLevel: 'destructive',
		description:
			'Converts a MOBI file to PDF. `File` takes a MOBI file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/mobi-to-pdf.',
	},
	'mobi.toPng': {
		riskLevel: 'destructive',
		description:
			'Converts a MOBI file to PNG. `File` takes a MOBI file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/mobi-to-png.',
	},
	'mobi.toTiff': {
		riskLevel: 'destructive',
		description:
			'Converts a MOBI file to TIFF. `File` takes a MOBI file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/mobi-to-tiff.',
	},
	'mobi.toWebp': {
		riskLevel: 'destructive',
		description:
			'Converts a MOBI file to WEBP. `File` takes a MOBI file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/mobi-to-webp.',
	},
	'msg.toJpg': {
		riskLevel: 'destructive',
		description:
			'Converts an MSG file to JPG. `File` takes an EML or MSG file; `TemplateFile` takes an HTML or HTM file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/msg-to-jpg.',
	},
	'msg.toPdf': {
		riskLevel: 'destructive',
		description:
			'Converts an MSG file to PDF. `File` takes an EML or MSG file; `TemplateFile` takes an HTML or HTM file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/msg-to-pdf.',
	},
	'msg.toPng': {
		riskLevel: 'destructive',
		description:
			'Converts an MSG file to PNG. `File` takes an EML or MSG file; `TemplateFile` takes an HTML or HTM file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/msg-to-png.',
	},
	'msg.toTiff': {
		riskLevel: 'destructive',
		description:
			'Converts an MSG file to TIFF. `File` takes an EML or MSG file; `TemplateFile` takes an HTML or HTM file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/msg-to-tiff.',
	},
	'msg.toWebp': {
		riskLevel: 'destructive',
		description:
			'Converts an MSG file to WEBP. `File` takes an EML or MSG file; `TemplateFile` takes an HTML or HTM file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/msg-to-webp.',
	},
	'numbers.toCsv': {
		riskLevel: 'destructive',
		description:
			'Converts a NUMBERS file to CSV. `File` takes a NUMBERS file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/numbers-to-csv.',
	},
	'numbers.toXlsx': {
		riskLevel: 'destructive',
		description:
			'Converts a NUMBERS file to XLSX. `File` takes a NUMBERS file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/numbers-to-xlsx.',
	},
	'odc.toJpg': {
		riskLevel: 'destructive',
		description:
			'Converts an ODC file to JPG. `File` takes an ODC file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/odc-to-jpg.',
	},
	'odc.toPdf': {
		riskLevel: 'destructive',
		description:
			'Converts an ODC file to PDF. `File` takes an ODC file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/odc-to-pdf.',
	},
	'odc.toPng': {
		riskLevel: 'destructive',
		description:
			'Converts an ODC file to PNG. `File` takes an ODC file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/odc-to-png.',
	},
	'odf.toJpg': {
		riskLevel: 'destructive',
		description:
			'Converts an ODF file to JPG. `File` takes an ODF file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/odf-to-jpg.',
	},
	'odf.toPdf': {
		riskLevel: 'destructive',
		description:
			'Converts an ODF file to PDF. `File` takes an ODF file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/odf-to-pdf.',
	},
	'odf.toPng': {
		riskLevel: 'destructive',
		description:
			'Converts an ODF file to PNG. `File` takes an ODF file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/odf-to-png.',
	},
	'odg.toPdf': {
		riskLevel: 'destructive',
		description:
			'Converts an ODG file to PDF. `File` takes an ODG file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/odg-to-pdf.',
	},
	'odp.toJpg': {
		riskLevel: 'destructive',
		description:
			'Converts an ODP file to JPG. `File` takes an ODP file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/odp-to-jpg.',
	},
	'odp.toPdf': {
		riskLevel: 'destructive',
		description:
			'Converts an ODP file to PDF. `File` takes an ODP file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/odp-to-pdf.',
	},
	'odp.toPng': {
		riskLevel: 'destructive',
		description:
			'Converts an ODP file to PNG. `File` takes an ODP file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/odp-to-png.',
	},
	'ods.toJpg': {
		riskLevel: 'destructive',
		description:
			'Converts an ODS file to JPG. `File` takes an ODS file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/ods-to-jpg.',
	},
	'ods.toPdf': {
		riskLevel: 'destructive',
		description:
			'Converts an ODS file to PDF. `File` takes an ODS file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/ods-to-pdf.',
	},
	'ods.toPng': {
		riskLevel: 'destructive',
		description:
			'Converts an ODS file to PNG. `File` takes an ODS file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/ods-to-png.',
	},
	'odt.toDocx': {
		riskLevel: 'destructive',
		description:
			'Converts an ODT file to DOCX. `File` takes an ODT file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/odt-to-docx.',
	},
	'odt.toJpg': {
		riskLevel: 'destructive',
		description:
			'Converts an ODT file to JPG. `File` takes an ODT file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/odt-to-jpg.',
	},
	'odt.toPdf': {
		riskLevel: 'destructive',
		description:
			'Converts an ODT file to PDF. `File` takes an ODT file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/odt-to-pdf.',
	},
	'odt.toPng': {
		riskLevel: 'destructive',
		description:
			'Converts an ODT file to PNG. `File` takes an ODT file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/odt-to-png.',
	},
	'odt.toTxt': {
		riskLevel: 'destructive',
		description:
			'Converts an ODT file to plain text. `File` takes an ODT file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/odt-to-txt.',
	},
	'odt.toXml': {
		riskLevel: 'destructive',
		description:
			'Converts an ODT file to XML. `File` takes an ODT file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/odt-to-xml.',
	},
	'office.toPdf': {
		riskLevel: 'destructive',
		description:
			'Converts an Office document to PDF. `File` takes a DOCX, DOC, DOT, DOTX, WPD, RTF, LOG, POTX, PPS, PPSX, PPT, PPTX, CSV, XLS, XLSB, XLSX or XLTX file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/office-to-pdf.',
	},
	'pages.toDocx': {
		riskLevel: 'destructive',
		description:
			'Converts a PAGES file to DOCX. `File` takes a PAGES file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/pages-to-docx.',
	},
	'pages.toTxt': {
		riskLevel: 'destructive',
		description:
			'Converts a PAGES file to plain text. `File` takes a PAGES file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/pages-to-txt.',
	},
	'pdf.addImageWatermark': {
		riskLevel: 'destructive',
		description:
			'Adds an image watermark (`ImageFile`) to PDF pages. `File` takes a PDF file; `ImageFile` takes a JPG, JPEG, PNG or TIFF file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/pdf-to-image-watermark.',
	},
	'pdf.addPdfWatermark': {
		riskLevel: 'destructive',
		description:
			'Overlays a page of another PDF (`OverlayFile`) on PDF pages as a watermark. `File` takes a PDF file; `OverlayFile` takes a PDF file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/pdf-to-pdf-watermark.',
	},
	'pdf.addTextWatermark': {
		riskLevel: 'destructive',
		description:
			'Adds a text watermark (`Text`) to PDF pages. `File` takes a PDF file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/pdf-to-text-watermark.',
	},
	'pdf.compare': {
		riskLevel: 'destructive',
		description:
			'Compares a PDF with `CompareFile` and returns the differences. `File` takes a PDF file; `CompareFile` takes a PDF file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/pdf-to-compare.',
	},
	'pdf.compress': {
		riskLevel: 'destructive',
		description:
			'Compresses a PDF to reduce its size: image resolution and quality, fonts, metadata and unused resources. `File` takes a PDF file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/pdf-to-compress.',
	},
	'pdf.crop': {
		riskLevel: 'destructive',
		description:
			'Crops PDF pages to a set size or to their content. `File` takes a PDF file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/pdf-to-crop.',
	},
	'pdf.deletePages': {
		riskLevel: 'destructive',
		description:
			'Deletes the pages in `PageRange`, or blank pages, from a PDF. `File` takes a PDF file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/pdf-to-delete-pages.',
	},
	'pdf.exportFdf': {
		riskLevel: 'destructive',
		description:
			"Exports a PDF's form field data as an FDF file. `File` takes a PDF file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/pdf-to-fdf-extract.",
	},
	'pdf.extract': {
		riskLevel: 'destructive',
		description:
			'Extracts structured data from a PDF by document type (`DocumentType`), or the fields described in `CustomExtractionData`. `File` takes a PDF file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/pdf-to-extract.',
	},
	'pdf.extractAttachments': {
		riskLevel: 'destructive',
		description:
			'Extracts the files attached to a PDF. `File` takes a PDF file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/pdf-to-extract-attachments.',
	},
	'pdf.extractImages': {
		riskLevel: 'destructive',
		description:
			'Extracts the images in a PDF. `File` takes a PDF file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/pdf-to-extract-images.',
	},
	'pdf.fillForm': {
		riskLevel: 'destructive',
		description:
			"Fills a PDF's form fields from `JsonPayload`. `File` takes a PDF file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/pdf-to-fill.",
	},
	'pdf.flatten': {
		riskLevel: 'destructive',
		description:
			"Flattens a PDF's form controls, widgets or text so they can no longer be edited. `File` takes a PDF file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/pdf-to-flatten.",
	},
	'pdf.getMetadata': {
		riskLevel: 'destructive',
		description:
			"Extracts a PDF's metadata. `File` takes a PDF file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/pdf-to-meta.",
	},
	'pdf.importFdf': {
		riskLevel: 'destructive',
		description:
			"Fills a PDF's form fields from an FDF file (`FdfFile`). `File` takes a PDF file; `FdfFile` takes an FDF file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/pdf-to-fdf-import.",
	},
	'pdf.listFields': {
		riskLevel: 'destructive',
		description:
			"Lists a PDF's form fields. `File` takes a PDF file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/pdf-to-fields.",
	},
	'pdf.makeFillable': {
		riskLevel: 'destructive',
		description:
			'Detects form fields in a PDF and makes them fillable. `File` takes a PDF file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/pdf-to-fillable.',
	},
	'pdf.merge': {
		riskLevel: 'destructive',
		description:
			'Merges several PDFs into one. `Files` takes several PDF files. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/pdf-to-merge.',
	},
	'pdf.ocr': {
		riskLevel: 'destructive',
		description:
			'Runs OCR on a scanned PDF so its text can be searched and copied. `File` takes a PDF file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/pdf-to-ocr.',
	},
	'pdf.prepareForPrint': {
		riskLevel: 'destructive',
		description:
			'Prepares a PDF for professional printing: trim size, bleed, and trim, registration and slug marks. `File` takes a PDF file; `OutputIntentIccFile` takes an ICC file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/pdf-to-print.',
	},
	'pdf.protect': {
		riskLevel: 'destructive',
		description:
			'Encrypts a PDF with a user and/or owner password and sets what it permits (printing, copying, editing). `File` takes a PDF file; `Certificates` takes several CER, CRT, PEM or DER files. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/pdf-to-protect.',
	},
	'pdf.rasterize': {
		riskLevel: 'destructive',
		description:
			'Rasterizes a PDF: each page is turned into an image inside the PDF. `File` takes a PDF file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/pdf-to-rasterize.',
	},
	'pdf.redact': {
		riskLevel: 'destructive',
		description:
			'Redacts sensitive content from a PDF: personal, health, financial, legal or confidential data, or the text in `RedactionData`. `File` takes a PDF file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/pdf-to-redact.',
	},
	'pdf.removeWatermark': {
		riskLevel: 'destructive',
		description:
			'Removes watermarks from a PDF. `File` takes a PDF file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/pdf-to-remove-watermark.',
	},
	'pdf.repair': {
		riskLevel: 'destructive',
		description:
			'Repairs a damaged PDF. `File` takes a PDF file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/pdf-to-repair.',
	},
	'pdf.resize': {
		riskLevel: 'destructive',
		description:
			'Resizes PDF pages to a page size or to custom dimensions. `File` takes a PDF file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/pdf-to-resize.',
	},
	'pdf.rotate': {
		riskLevel: 'destructive',
		description:
			'Rotates PDF pages by `Angle`, or automatically. `File` takes a PDF file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/pdf-to-rotate.',
	},
	'pdf.split': {
		riskLevel: 'destructive',
		description:
			'Splits a PDF into several files (`Mode`, `Value`). `File` takes a PDF file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/pdf-to-split.',
	},
	'pdf.toCsv': {
		riskLevel: 'destructive',
		description:
			'Converts a PDF file to CSV. `File` takes a PDF file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/pdf-to-csv.',
	},
	'pdf.toDocx': {
		riskLevel: 'destructive',
		description:
			'Converts a PDF file to DOCX. `File` takes a PDF file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/pdf-to-docx.',
	},
	'pdf.toFacturx': {
		riskLevel: 'destructive',
		description:
			'Converts a PDF file to Factur-X. `File` takes a PDF file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/pdf-to-facturx.',
	},
	'pdf.toHtml': {
		riskLevel: 'destructive',
		description:
			'Converts a PDF file to HTML. `File` takes a PDF file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/pdf-to-html.',
	},
	'pdf.toJpg': {
		riskLevel: 'destructive',
		description:
			'Converts a PDF file to JPG. `File` takes a PDF file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/pdf-to-jpg.',
	},
	'pdf.toJson': {
		riskLevel: 'destructive',
		description:
			'Converts a PDF file to JSON. `File` takes a PDF file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/pdf-to-json.',
	},
	'pdf.toMd': {
		riskLevel: 'destructive',
		description:
			'Converts a PDF file to Markdown. `File` takes a PDF file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/pdf-to-md.',
	},
	'pdf.toPcl': {
		riskLevel: 'destructive',
		description:
			'Converts a PDF file to PCL. `File` takes a PDF file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/pdf-to-pcl.',
	},
	'pdf.toPdf': {
		riskLevel: 'destructive',
		description:
			'Converts a PDF file to PDF. `File` takes a PDF file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/pdf-to-pdf.',
	},
	'pdf.toPdfa': {
		riskLevel: 'destructive',
		description:
			'Converts a PDF file to PDF/A. `File` takes a PDF file; `InvoiceFile` takes an XML file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/pdf-to-pdfa.',
	},
	'pdf.toPdfua': {
		riskLevel: 'destructive',
		description:
			'Converts a PDF file to PDF/UA. `File` takes a PDF file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/pdf-to-pdfua.',
	},
	'pdf.toPng': {
		riskLevel: 'destructive',
		description:
			'Converts a PDF file to PNG. `File` takes a PDF file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/pdf-to-png.',
	},
	'pdf.toPptx': {
		riskLevel: 'destructive',
		description:
			'Converts a PDF file to PPTX. `File` takes a PDF file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/pdf-to-pptx.',
	},
	'pdf.toRtf': {
		riskLevel: 'destructive',
		description:
			'Converts a PDF file to RTF. `File` takes a PDF file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/pdf-to-rtf.',
	},
	'pdf.toSvg': {
		riskLevel: 'destructive',
		description:
			'Converts a PDF file to SVG. `File` takes a PDF file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/pdf-to-svg.',
	},
	'pdf.toTiff': {
		riskLevel: 'destructive',
		description:
			'Converts a PDF file to TIFF. `File` takes a PDF file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/pdf-to-tiff.',
	},
	'pdf.toTiffFax': {
		riskLevel: 'destructive',
		description:
			'Converts a PDF file to fax TIFF. `File` takes a PDF file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/pdf-to-tiff-fax.',
	},
	'pdf.toTxt': {
		riskLevel: 'destructive',
		description:
			'Converts a PDF file to plain text. `File` takes a PDF file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/pdf-to-txt.',
	},
	'pdf.toWebp': {
		riskLevel: 'destructive',
		description:
			'Converts a PDF file to WEBP. `File` takes a PDF file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/pdf-to-webp.',
	},
	'pdf.toXlsx': {
		riskLevel: 'destructive',
		description:
			'Converts a PDF file to XLSX. `File` takes a PDF file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/pdf-to-xlsx.',
	},
	'pdf.toZugferd': {
		riskLevel: 'destructive',
		description:
			'Converts a PDF file to ZUGFeRD. `File` takes a PDF file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/pdf-to-zugferd.',
	},
	'pdf.translate': {
		riskLevel: 'destructive',
		description:
			'Translates a PDF into `TargetLanguage`. `File` takes a PDF file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/pdf-to-translate.',
	},
	'pdf.unprotect': {
		riskLevel: 'destructive',
		description:
			'Removes the password protection from a PDF; `Password` opens it. `File` takes a PDF file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/pdf-to-unprotect.',
	},
	'pdfa.validate': {
		riskLevel: 'destructive',
		description:
			'Validates a PDF against PDF/A (`ExpectedConformance`). `File` takes a PDF file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/pdfa-to-validate.',
	},
	'peppol.toPdf': {
		riskLevel: 'destructive',
		description:
			'Converts a Peppol invoice (XML) to PDF. `File` takes an XML file; `PeppolTemplateFile` takes a DOCX file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/peppol-to-pdf.',
	},
	'png.compress': {
		riskLevel: 'destructive',
		description:
			'Compresses a PNG image to a compression level, a percentage or a target file size. `File` takes a PNG file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/png-to-compress.',
	},
	'png.toDocx': {
		riskLevel: 'destructive',
		description:
			'Converts a PNG file to DOCX. `File` takes a PNG file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/png-to-docx.',
	},
	'png.toGif': {
		riskLevel: 'destructive',
		description:
			'Converts a PNG file to GIF. `Files` takes several PNG files. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/png-to-gif.',
	},
	'png.toJpg': {
		riskLevel: 'destructive',
		description:
			'Converts a PNG file to JPG. `File` takes a PNG file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/png-to-jpg.',
	},
	'png.toPdf': {
		riskLevel: 'destructive',
		description:
			'Converts a PNG file to PDF. `File` takes a PNG file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/png-to-pdf.',
	},
	'png.toPng': {
		riskLevel: 'destructive',
		description:
			'Converts a PNG file to PNG. `File` takes a PNG file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/png-to-png.',
	},
	'png.toPnm': {
		riskLevel: 'destructive',
		description:
			'Converts a PNG file to PNM. `File` takes a PNG file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/png-to-pnm.',
	},
	'png.toPptx': {
		riskLevel: 'destructive',
		description:
			'Converts a PNG file to PPTX. `File` takes a PNG file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/png-to-pptx.',
	},
	'png.toSvg': {
		riskLevel: 'destructive',
		description:
			'Converts a PNG file to SVG. `File` takes a PNG file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/png-to-svg.',
	},
	'png.toTiff': {
		riskLevel: 'destructive',
		description:
			'Converts a PNG file to TIFF. `File` takes a PNG file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/png-to-tiff.',
	},
	'png.toTxt': {
		riskLevel: 'destructive',
		description:
			'Converts a PNG file to plain text. `File` takes a PNG file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/png-to-txt.',
	},
	'png.toWebp': {
		riskLevel: 'destructive',
		description:
			'Converts a PNG file to WEBP. `File` takes a PNG file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/png-to-webp.',
	},
	'po.translate': {
		riskLevel: 'destructive',
		description:
			'Translates a gettext PO file into `TargetLanguage`. `File` takes a PO file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/po-to-translate.',
	},
	'potx.toJpg': {
		riskLevel: 'destructive',
		description:
			'Converts a POTX file to JPG. `File` takes a POTX file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/potx-to-jpg.',
	},
	'potx.toPdf': {
		riskLevel: 'destructive',
		description:
			'Converts a POTX file to PDF. `File` takes a POTX file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/potx-to-pdf.',
	},
	'potx.toPng': {
		riskLevel: 'destructive',
		description:
			'Converts a POTX file to PNG. `File` takes a POTX file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/potx-to-png.',
	},
	'potx.toPptx': {
		riskLevel: 'destructive',
		description:
			'Converts a POTX file to PPTX. `File` takes a POTX file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/potx-to-pptx.',
	},
	'potx.toTiff': {
		riskLevel: 'destructive',
		description:
			'Converts a POTX file to TIFF. `File` takes a POTX file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/potx-to-tiff.',
	},
	'potx.toWebp': {
		riskLevel: 'destructive',
		description:
			'Converts a POTX file to WEBP. `File` takes a POTX file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/potx-to-webp.',
	},
	'ppsx.toJpg': {
		riskLevel: 'destructive',
		description:
			'Converts a PPSX file to JPG. `File` takes a PPS or PPSX file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/ppsx-to-jpg.',
	},
	'ppsx.toPdf': {
		riskLevel: 'destructive',
		description:
			'Converts a PPSX file to PDF. `File` takes a PPS or PPSX file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/ppsx-to-pdf.',
	},
	'ppsx.toPng': {
		riskLevel: 'destructive',
		description:
			'Converts a PPSX file to PNG. `File` takes a PPS or PPSX file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/ppsx-to-png.',
	},
	'ppsx.toPptx': {
		riskLevel: 'destructive',
		description:
			'Converts a PPSX file to PPTX. `File` takes a PPSX file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/ppsx-to-pptx.',
	},
	'ppsx.toTiff': {
		riskLevel: 'destructive',
		description:
			'Converts a PPSX file to TIFF. `File` takes a PPS or PPSX file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/ppsx-to-tiff.',
	},
	'ppsx.toWebp': {
		riskLevel: 'destructive',
		description:
			'Converts a PPSX file to WEBP. `File` takes a PPS or PPSX file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/ppsx-to-webp.',
	},
	'ppt.toPptx': {
		riskLevel: 'destructive',
		description:
			'Converts a PPT file to PPTX. `File` takes a PPT file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/ppt-to-pptx.',
	},
	'pptx.merge': {
		riskLevel: 'destructive',
		description:
			'Merges several PowerPoint presentations into one. `Files` takes several PPTX or PPT files. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/pptx-to-merge.',
	},
	'pptx.protect': {
		riskLevel: 'destructive',
		description:
			'Encrypts a PowerPoint presentation with `EncryptPassword`. `File` takes a PPTX file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/pptx-to-protect.',
	},
	'pptx.toJpg': {
		riskLevel: 'destructive',
		description:
			'Converts a PPTX file to JPG. `File` takes a PPT or PPTX file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/pptx-to-jpg.',
	},
	'pptx.toMd': {
		riskLevel: 'destructive',
		description:
			'Converts a PPTX file to Markdown. `File` takes a PPT or PPTX file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/pptx-to-md.',
	},
	'pptx.toPdf': {
		riskLevel: 'destructive',
		description:
			'Converts a PPTX file to PDF. `File` takes a PPT or PPTX file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/pptx-to-pdf.',
	},
	'pptx.toPng': {
		riskLevel: 'destructive',
		description:
			'Converts a PPTX file to PNG. `File` takes a PPT or PPTX file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/pptx-to-png.',
	},
	'pptx.toPptx': {
		riskLevel: 'destructive',
		description:
			'Converts a PPTX file to PPTX. `File` takes a PPTX file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/pptx-to-pptx.',
	},
	'pptx.toTiff': {
		riskLevel: 'destructive',
		description:
			'Converts a PPTX file to TIFF. `File` takes a PPT or PPTX file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/pptx-to-tiff.',
	},
	'pptx.toTxt': {
		riskLevel: 'destructive',
		description:
			'Converts a PPTX file to plain text. `File` takes a PPT or PPTX file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/pptx-to-txt.',
	},
	'pptx.toWebp': {
		riskLevel: 'destructive',
		description:
			'Converts a PPTX file to WEBP. `File` takes a PPT or PPTX file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/pptx-to-webp.',
	},
	'prn.toJpg': {
		riskLevel: 'destructive',
		description:
			'Converts a PRN file to JPG. `File` takes a PRN file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/prn-to-jpg.',
	},
	'prn.toPdf': {
		riskLevel: 'destructive',
		description:
			'Converts a PRN file to PDF. `File` takes a PRN file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/prn-to-pdf.',
	},
	'prn.toPng': {
		riskLevel: 'destructive',
		description:
			'Converts a PRN file to PNG. `File` takes a PRN file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/prn-to-png.',
	},
	'prn.toTiff': {
		riskLevel: 'destructive',
		description:
			'Converts a PRN file to TIFF. `File` takes a PRN file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/prn-to-tiff.',
	},
	'ps.toJpg': {
		riskLevel: 'destructive',
		description:
			'Converts a PS file to JPG. `File` takes a PS file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/ps-to-jpg.',
	},
	'ps.toPdf': {
		riskLevel: 'destructive',
		description:
			'Converts a PS file to PDF. `File` takes a PS file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/ps-to-pdf.',
	},
	'ps.toPng': {
		riskLevel: 'destructive',
		description:
			'Converts a PS file to PNG. `File` takes a PS file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/ps-to-png.',
	},
	'ps.toTiff': {
		riskLevel: 'destructive',
		description:
			'Converts a PS file to TIFF. `File` takes a PS file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/ps-to-tiff.',
	},
	'psd.toJpg': {
		riskLevel: 'destructive',
		description:
			'Converts a PSD file to JPG. `File` takes a PSD file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/psd-to-jpg.',
	},
	'psd.toPng': {
		riskLevel: 'destructive',
		description:
			'Converts a PSD file to PNG. `File` takes a PSD file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/psd-to-png.',
	},
	'psd.toPnm': {
		riskLevel: 'destructive',
		description:
			'Converts a PSD file to PNM. `File` takes a PSD file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/psd-to-pnm.',
	},
	'psd.toSvg': {
		riskLevel: 'destructive',
		description:
			'Converts a PSD file to SVG. `File` takes a PSD file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/psd-to-svg.',
	},
	'psd.toTiff': {
		riskLevel: 'destructive',
		description:
			'Converts a PSD file to TIFF. `File` takes a PSD file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/psd-to-tiff.',
	},
	'psd.toWebp': {
		riskLevel: 'destructive',
		description:
			'Converts a PSD file to WEBP. `File` takes a PSD file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/psd-to-webp.',
	},
	'pub.toJpg': {
		riskLevel: 'destructive',
		description:
			'Converts a PUB file to JPG. `File` takes a PUB file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/pub-to-jpg.',
	},
	'pub.toPdf': {
		riskLevel: 'destructive',
		description:
			'Converts a PUB file to PDF. `File` takes a PUB file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/pub-to-pdf.',
	},
	'pub.toPng': {
		riskLevel: 'destructive',
		description:
			'Converts a PUB file to PNG. `File` takes a PUB file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/pub-to-png.',
	},
	'pub.toTiff': {
		riskLevel: 'destructive',
		description:
			'Converts a PUB file to TIFF. `File` takes a PUB file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/pub-to-tiff.',
	},
	'qrcode.toData': {
		riskLevel: 'destructive',
		description:
			'Reads the QR codes in a PDF or image and returns their data. `File` takes a PDF, PNG, JPG or TIFF file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/qrcode-to-data.',
	},
	'rtf.toHtml': {
		riskLevel: 'destructive',
		description:
			'Converts an RTF file to HTML. `File` takes an RTF file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/rtf-to-html.',
	},
	'rtf.toJpg': {
		riskLevel: 'destructive',
		description:
			'Converts an RTF file to JPG. `File` takes an RTF file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/rtf-to-jpg.',
	},
	'rtf.toPdf': {
		riskLevel: 'destructive',
		description:
			'Converts an RTF file to PDF. `File` takes an RTF file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/rtf-to-pdf.',
	},
	'rtf.toTxt': {
		riskLevel: 'destructive',
		description:
			'Converts an RTF file to plain text. `File` takes an RTF file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/rtf-to-txt.',
	},
	'svg.toJpg': {
		riskLevel: 'destructive',
		description:
			'Converts an SVG file to JPG. `File` takes an SVG file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/svg-to-jpg.',
	},
	'svg.toPdf': {
		riskLevel: 'destructive',
		description:
			'Converts an SVG file to PDF. `File` takes an SVG file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/svg-to-pdf.',
	},
	'svg.toPng': {
		riskLevel: 'destructive',
		description:
			'Converts an SVG file to PNG. `File` takes an SVG file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/svg-to-png.',
	},
	'svg.toPnm': {
		riskLevel: 'destructive',
		description:
			'Converts an SVG file to PNM. `File` takes an SVG file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/svg-to-pnm.',
	},
	'svg.toSvg': {
		riskLevel: 'destructive',
		description:
			'Converts an SVG file to SVG. `File` takes an SVG file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/svg-to-svg.',
	},
	'svg.toTiff': {
		riskLevel: 'destructive',
		description:
			'Converts an SVG file to TIFF. `File` takes an SVG file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/svg-to-tiff.',
	},
	'svg.toWebp': {
		riskLevel: 'destructive',
		description:
			'Converts an SVG file to WEBP. `File` takes an SVG file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/svg-to-webp.',
	},
	'template.toDocx': {
		riskLevel: 'destructive',
		description:
			'Fills a Word template with the data in `JsonPayload` and returns a DOCX. `File` takes a DOCX or DOTX file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/template-to-docx.',
	},
	'template.toPdf': {
		riskLevel: 'destructive',
		description:
			'Fills a Word template with the data in `JsonPayload` and returns a PDF. `File` takes a DOCX or DOTX file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/template-to-pdf.',
	},
	'tiff.toJpg': {
		riskLevel: 'destructive',
		description:
			'Converts a TIFF file to JPG. `File` takes a TIF or TIFF file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/tiff-to-jpg.',
	},
	'tiff.toPdf': {
		riskLevel: 'destructive',
		description:
			'Converts a TIFF file to PDF. `File` takes a TIF or TIFF file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/tiff-to-pdf.',
	},
	'tiff.toPng': {
		riskLevel: 'destructive',
		description:
			'Converts a TIFF file to PNG. `File` takes a TIF or TIFF file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/tiff-to-png.',
	},
	'tiff.toPnm': {
		riskLevel: 'destructive',
		description:
			'Converts a TIFF file to PNM. `File` takes a TIF or TIFF file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/tiff-to-pnm.',
	},
	'tiff.toSvg': {
		riskLevel: 'destructive',
		description:
			'Converts a TIFF file to SVG. `File` takes a TIF or TIFF file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/tiff-to-svg.',
	},
	'tiff.toTiff': {
		riskLevel: 'destructive',
		description:
			'Converts a TIFF file to TIFF. `File` takes a TIF or TIFF file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/tiff-to-tiff.',
	},
	'tiff.toTxt': {
		riskLevel: 'destructive',
		description:
			'Converts a TIFF file to plain text. `File` takes a TIF or TIFF file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/tiff-to-txt.',
	},
	'tiff.toWebp': {
		riskLevel: 'destructive',
		description:
			'Converts a TIFF file to WEBP. `File` takes a TIF or TIFF file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/tiff-to-webp.',
	},
	'txt.toJpg': {
		riskLevel: 'destructive',
		description:
			'Converts a TXT file to JPG. `File` takes a TXT file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/txt-to-jpg.',
	},
	'txt.toPdf': {
		riskLevel: 'destructive',
		description:
			'Converts a TXT file to PDF. `File` takes a TXT file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/txt-to-pdf.',
	},
	'vsdx.toJpg': {
		riskLevel: 'destructive',
		description:
			'Converts a VSDX file to JPG. `File` takes a VSD or VSDX file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/vsdx-to-jpg.',
	},
	'vsdx.toPdf': {
		riskLevel: 'destructive',
		description:
			'Converts a VSDX file to PDF. `File` takes a VSD or VSDX file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/vsdx-to-pdf.',
	},
	'vsdx.toPng': {
		riskLevel: 'destructive',
		description:
			'Converts a VSDX file to PNG. `File` takes a VSD or VSDX file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/vsdx-to-png.',
	},
	'vsdx.toTiff': {
		riskLevel: 'destructive',
		description:
			'Converts a VSDX file to TIFF. `File` takes a VSD or VSDX file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/vsdx-to-tiff.',
	},
	'webp.toGif': {
		riskLevel: 'destructive',
		description:
			'Converts a WEBP file to GIF. `Files` takes several WEBP files. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/webp-to-gif.',
	},
	'webp.toJpg': {
		riskLevel: 'destructive',
		description:
			'Converts a WEBP file to JPG. `File` takes a WEBP file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/webp-to-jpg.',
	},
	'webp.toPdf': {
		riskLevel: 'destructive',
		description:
			'Converts a WEBP file to PDF. `File` takes a WEBP file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/webp-to-pdf.',
	},
	'webp.toPng': {
		riskLevel: 'destructive',
		description:
			'Converts a WEBP file to PNG. `File` takes a WEBP file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/webp-to-png.',
	},
	'webp.toPnm': {
		riskLevel: 'destructive',
		description:
			'Converts a WEBP file to PNM. `File` takes a WEBP file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/webp-to-pnm.',
	},
	'webp.toSvg': {
		riskLevel: 'destructive',
		description:
			'Converts a WEBP file to SVG. `File` takes a WEBP file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/webp-to-svg.',
	},
	'webp.toTiff': {
		riskLevel: 'destructive',
		description:
			'Converts a WEBP file to TIFF. `File` takes a WEBP file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/webp-to-tiff.',
	},
	'webp.toWebp': {
		riskLevel: 'destructive',
		description:
			'Converts a WEBP file to WEBP. `File` takes a WEBP file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/webp-to-webp.',
	},
	'wpd.toPdf': {
		riskLevel: 'destructive',
		description:
			'Converts a WPD file to PDF. `File` takes a WPD file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/wpd-to-pdf.',
	},
	'xls.toXls': {
		riskLevel: 'destructive',
		description:
			'Converts an XLS file to XLS. `File` takes an XLS file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/xls-to-xls.',
	},
	'xls.toXlsx': {
		riskLevel: 'destructive',
		description:
			'Converts an XLS file to XLSX. `File` takes an XLS file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/xls-to-xlsx.',
	},
	'xlsb.toCsv': {
		riskLevel: 'destructive',
		description:
			'Converts an XLSB file to CSV. `File` takes an XLSB file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/xlsb-to-csv.',
	},
	'xlsb.toPdf': {
		riskLevel: 'destructive',
		description:
			'Converts an XLSB file to PDF. `File` takes an XLSB file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/xlsb-to-pdf.',
	},
	'xlsx.protect': {
		riskLevel: 'destructive',
		description:
			'Encrypts an Excel workbook with `EncryptPassword`. `File` takes an XLSX file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/xlsx-to-protect.',
	},
	'xlsx.toCsv': {
		riskLevel: 'destructive',
		description:
			'Converts an XLSX file to CSV. `File` takes an XLS or XLSX file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/xlsx-to-csv.',
	},
	'xlsx.toJpg': {
		riskLevel: 'destructive',
		description:
			'Converts an XLSX file to JPG. `File` takes an XLS or XLSX file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/xlsx-to-jpg.',
	},
	'xlsx.toMd': {
		riskLevel: 'destructive',
		description:
			'Converts an XLSX file to Markdown. `File` takes an XLS or XLSX file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/xlsx-to-md.',
	},
	'xlsx.toPdf': {
		riskLevel: 'destructive',
		description:
			'Converts an XLSX file to PDF. `File` takes an XLS or XLSX file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/xlsx-to-pdf.',
	},
	'xlsx.toPng': {
		riskLevel: 'destructive',
		description:
			'Converts an XLSX file to PNG. `File` takes an XLS or XLSX file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/xlsx-to-png.',
	},
	'xlsx.toTiff': {
		riskLevel: 'destructive',
		description:
			'Converts an XLSX file to TIFF. `File` takes an XLS or XLSX file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/xlsx-to-tiff.',
	},
	'xlsx.toWebp': {
		riskLevel: 'destructive',
		description:
			'Converts an XLSX file to WEBP. `File` takes an XLS or XLSX file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/xlsx-to-webp.',
	},
	'xlsx.toXlsx': {
		riskLevel: 'destructive',
		description:
			'Converts an XLSX file to XLSX. `File` takes an XLSX file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/xlsx-to-xlsx.',
	},
	'xltx.toPdf': {
		riskLevel: 'destructive',
		description:
			'Converts an XLTX file to PDF. `File` takes an XLTX file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/xltx-to-pdf.',
	},
	'xml.toDocx': {
		riskLevel: 'destructive',
		description:
			'Converts an XML file to DOCX. `File` takes an XML file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/xml-to-docx.',
	},
	'zip.extract': {
		riskLevel: 'destructive',
		description:
			'Extracts the files in a ZIP archive. `File` takes a ZIP file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/zip-to-extract.',
	},
	'zugferd.toPeppol': {
		riskLevel: 'destructive',
		description:
			'Converts a ZUGFeRD invoice to Peppol. `File` takes an XML or PDF file. A file is a public URL, a File ID or the file content. Each call deducts `ConversionCost` conversions from the account. Results come back in `Files`: with `StoreFile` true (Corsair sends it unless you set it to false) each result is a `Url` and a `FileId` kept on ConvertAPI for 3 hours (the `Url` downloads without a token; fetch it with files.download, pass the FileId to another conversion, or files.delete it); with `StoreFile` false the file comes back inline as Base64 `FileData`. Converter page: https://www.convertapi.com/zugferd-to-peppol.',
	},
} as const satisfies RequiredPluginEndpointMeta<
	typeof convertapiEndpointsNested
>;
