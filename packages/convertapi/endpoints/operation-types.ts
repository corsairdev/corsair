// Generated from ConvertAPI's OpenAPI spec (https://v2.convertapi.com/info/openapi,
// fetched 2026-12-08); convertapi-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every declared field optional and nullable. Zod preserves additional
// response fields at runtime. Regenerate rather than edit.

import type { FileInput, FileOutput } from 'corsair/http';

export type ConvertapiJsonValue =
	| null
	| boolean
	| number
	| string
	| ConvertapiJsonValue[]
	| { [key: string]: ConvertapiJsonValue | undefined };

export const CONVERTAPI_OPERATION_IDS = [
	'account.get',
	'account.listStatistics',
	'ai.toJpg',
	'ai.toPng',
	'ai.toPnm',
	'ai.toSvg',
	'ai.toTiff',
	'ai.toWebp',
	'barcode.toData',
	'bmp.toJpg',
	'bmp.toPdf',
	'bmp.toPng',
	'bmp.toPnm',
	'bmp.toSvg',
	'bmp.toTiff',
	'bmp.toWebp',
	'csv.toPdf',
	'csv.toXlsx',
	'data.toBarcode',
	'data.toQrcode',
	'dcm.toJpg',
	'dcm.toPdf',
	'dcm.toPng',
	'djvu.toJpg',
	'djvu.toPdf',
	'djvu.toPng',
	'djvu.toTiff',
	'djvu.toWebp',
	'doc.toDocx',
	'document.moderate',
	'docx.compare',
	'docx.merge',
	'docx.protect',
	'docx.toDocx',
	'docx.toHtml',
	'docx.toJpg',
	'docx.toMd',
	'docx.toOdt',
	'docx.toPdf',
	'docx.toPng',
	'docx.toRtf',
	'docx.toTiff',
	'docx.toTxt',
	'docx.toWebp',
	'docx.toXml',
	'dotx.toJpg',
	'dotx.toPdf',
	'dwf.toJpg',
	'dwf.toPdf',
	'dwf.toPng',
	'dwf.toSvg',
	'dwf.toTiff',
	'dwf.toWebp',
	'dwg.toJpg',
	'dwg.toPdf',
	'dwg.toPng',
	'dwg.toSvg',
	'dwg.toTiff',
	'dwg.toWebp',
	'dxf.toJpg',
	'dxf.toPdf',
	'dxf.toPng',
	'dxf.toSvg',
	'dxf.toTiff',
	'dxf.toWebp',
	'email.extractAttachments',
	'email.getMetadata',
	'eml.toJpg',
	'eml.toPdf',
	'eml.toPng',
	'eml.toTiff',
	'eml.toWebp',
	'eps.toJpg',
	'eps.toPdf',
	'eps.toPng',
	'eps.toTiff',
	'epub.toJpg',
	'epub.toPdf',
	'epub.toPng',
	'epub.toTiff',
	'epub.toWebp',
	'facturx.toPeppol',
	'files.delete',
	'files.download',
	'files.toMd',
	'files.toPdf',
	'files.toZip',
	'files.upload',
	'gif.toGif',
	'gif.toJpg',
	'gif.toPdf',
	'gif.toPng',
	'gif.toPnm',
	'gif.toSvg',
	'gif.toTiff',
	'gif.toWebp',
	'heic.toJpg',
	'heic.toJxl',
	'heic.toPdf',
	'heic.toPng',
	'heic.toPnm',
	'heic.toSvg',
	'heic.toTiff',
	'heic.toWebp',
	'heif.toJpg',
	'heif.toPdf',
	'html.toDocx',
	'html.toJpg',
	'html.toMd',
	'html.toPdf',
	'html.toPng',
	'html.toTxt',
	'html.toXls',
	'html.toXlsx',
	'ico.toJpg',
	'ico.toPdf',
	'ico.toPng',
	'ico.toSvg',
	'ico.toWebp',
	'images.join',
	'images.moderate',
	'images.toPdf',
	'info.canConvert',
	'jfif.toPdf',
	'jpg.compress',
	'jpg.toDocx',
	'jpg.toGif',
	'jpg.toJpg',
	'jpg.toJxl',
	'jpg.toPdf',
	'jpg.toPng',
	'jpg.toPnm',
	'jpg.toPptx',
	'jpg.toSvg',
	'jpg.toTiff',
	'jpg.toTxt',
	'jpg.toWebp',
	'key.toPptx',
	'log.toDocx',
	'log.toPdf',
	'log.toTxt',
	'md.toHtml',
	'md.toPdf',
	'mhtml.toDocx',
	'mobi.toJpg',
	'mobi.toPdf',
	'mobi.toPng',
	'mobi.toTiff',
	'mobi.toWebp',
	'msg.toJpg',
	'msg.toPdf',
	'msg.toPng',
	'msg.toTiff',
	'msg.toWebp',
	'numbers.toCsv',
	'numbers.toXlsx',
	'odc.toJpg',
	'odc.toPdf',
	'odc.toPng',
	'odf.toJpg',
	'odf.toPdf',
	'odf.toPng',
	'odg.toPdf',
	'odp.toJpg',
	'odp.toPdf',
	'odp.toPng',
	'ods.toJpg',
	'ods.toPdf',
	'ods.toPng',
	'odt.toDocx',
	'odt.toJpg',
	'odt.toPdf',
	'odt.toPng',
	'odt.toTxt',
	'odt.toXml',
	'office.toPdf',
	'pages.toDocx',
	'pages.toTxt',
	'pdf.addImageWatermark',
	'pdf.addPdfWatermark',
	'pdf.addTextWatermark',
	'pdf.compare',
	'pdf.compress',
	'pdf.crop',
	'pdf.deletePages',
	'pdf.exportFdf',
	'pdf.extract',
	'pdf.extractAttachments',
	'pdf.extractImages',
	'pdf.fillForm',
	'pdf.flatten',
	'pdf.getMetadata',
	'pdf.importFdf',
	'pdf.listFields',
	'pdf.makeFillable',
	'pdf.merge',
	'pdf.ocr',
	'pdf.prepareForPrint',
	'pdf.protect',
	'pdf.rasterize',
	'pdf.redact',
	'pdf.removeWatermark',
	'pdf.repair',
	'pdf.resize',
	'pdf.rotate',
	'pdf.split',
	'pdf.toCsv',
	'pdf.toDocx',
	'pdf.toFacturx',
	'pdf.toHtml',
	'pdf.toJpg',
	'pdf.toJson',
	'pdf.toMd',
	'pdf.toPcl',
	'pdf.toPdf',
	'pdf.toPdfa',
	'pdf.toPdfua',
	'pdf.toPng',
	'pdf.toPptx',
	'pdf.toRtf',
	'pdf.toSvg',
	'pdf.toTiff',
	'pdf.toTiffFax',
	'pdf.toTxt',
	'pdf.toWebp',
	'pdf.toXlsx',
	'pdf.toZugferd',
	'pdf.translate',
	'pdf.unprotect',
	'pdfa.validate',
	'peppol.toPdf',
	'png.compress',
	'png.toDocx',
	'png.toGif',
	'png.toJpg',
	'png.toPdf',
	'png.toPng',
	'png.toPnm',
	'png.toPptx',
	'png.toSvg',
	'png.toTiff',
	'png.toTxt',
	'png.toWebp',
	'po.translate',
	'potx.toJpg',
	'potx.toPdf',
	'potx.toPng',
	'potx.toPptx',
	'potx.toTiff',
	'potx.toWebp',
	'ppsx.toJpg',
	'ppsx.toPdf',
	'ppsx.toPng',
	'ppsx.toPptx',
	'ppsx.toTiff',
	'ppsx.toWebp',
	'ppt.toPptx',
	'pptx.merge',
	'pptx.protect',
	'pptx.toJpg',
	'pptx.toMd',
	'pptx.toPdf',
	'pptx.toPng',
	'pptx.toPptx',
	'pptx.toTiff',
	'pptx.toTxt',
	'pptx.toWebp',
	'prn.toJpg',
	'prn.toPdf',
	'prn.toPng',
	'prn.toTiff',
	'ps.toJpg',
	'ps.toPdf',
	'ps.toPng',
	'ps.toTiff',
	'psd.toJpg',
	'psd.toPng',
	'psd.toPnm',
	'psd.toSvg',
	'psd.toTiff',
	'psd.toWebp',
	'pub.toJpg',
	'pub.toPdf',
	'pub.toPng',
	'pub.toTiff',
	'qrcode.toData',
	'rtf.toHtml',
	'rtf.toJpg',
	'rtf.toPdf',
	'rtf.toTxt',
	'svg.toJpg',
	'svg.toPdf',
	'svg.toPng',
	'svg.toPnm',
	'svg.toSvg',
	'svg.toTiff',
	'svg.toWebp',
	'template.toDocx',
	'template.toPdf',
	'tiff.toJpg',
	'tiff.toPdf',
	'tiff.toPng',
	'tiff.toPnm',
	'tiff.toSvg',
	'tiff.toTiff',
	'tiff.toTxt',
	'tiff.toWebp',
	'txt.toJpg',
	'txt.toPdf',
	'vsdx.toJpg',
	'vsdx.toPdf',
	'vsdx.toPng',
	'vsdx.toTiff',
	'webp.toGif',
	'webp.toJpg',
	'webp.toPdf',
	'webp.toPng',
	'webp.toPnm',
	'webp.toSvg',
	'webp.toTiff',
	'webp.toWebp',
	'wpd.toPdf',
	'xls.toXls',
	'xls.toXlsx',
	'xlsb.toCsv',
	'xlsb.toPdf',
	'xlsx.protect',
	'xlsx.toCsv',
	'xlsx.toJpg',
	'xlsx.toMd',
	'xlsx.toPdf',
	'xlsx.toPng',
	'xlsx.toTiff',
	'xlsx.toWebp',
	'xlsx.toXlsx',
	'xltx.toPdf',
	'xml.toDocx',
	'zip.extract',
	'zugferd.toPeppol',
] as const;

export type ConvertapiOperationId = (typeof CONVERTAPI_OPERATION_IDS)[number];

/** Uploaded File ID */
export type ConvertapiFileIdInput = string;

export type ConvertapiOperationInputs = {
	'account.get': Record<string, never>;
	'account.listStatistics': {
		/** Conversions from date */
		startDate: string;
		/** Conversions to date */
		endDate: string;
	};
	'ai.toJpg': {
		/** AI file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Set output image resolution in dpi. */
		ImageResolution?: number;
		/** Scale the output image. If ScaleImage is False output document will be stripped to ImageHeight / ImageWidth, if ScalePage is True output document will be scaled to ImageHeight / ImageWidth. */
		ScaleImage?: boolean;
		/** If set to true, the barcode will be generated using recommended proportions based on the larger dimension. */
		ScaleProportions?: boolean;
		/** Scaling only if the input image is larger than the output. */
		ScaleIfLarger?: boolean;
		/** Image height in pixels. */
		ImageHeight?: number;
		/** Image width in pixels. */
		ImageWidth?: number;
		/** Specifies whether the image parser should use image interpolation. Enabling image interpolation will result in higher quality for scaled images at the expense of speed. */
		ImageInterpolation?: boolean;
		/** Set image color space. */
		ColorSpace?: 'default' | 'rgb' | 'srgb' | 'cmyk' | 'gray';
		/** Set output image quality. */
		ImageQuality?: number;
		/** Conversion timeout in seconds. */
		Timeout?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
	};
	'ai.toPng': {
		/** AI file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Set output image resolution in dpi. */
		ImageResolution?: number;
		/** Scale the output image. If ScaleImage is False output document will be stripped to ImageHeight / ImageWidth, if ScalePage is True output document will be scaled to ImageHeight / ImageWidth. */
		ScaleImage?: boolean;
		/** If set to true, the barcode will be generated using recommended proportions based on the larger dimension. */
		ScaleProportions?: boolean;
		/** Scaling only if the input image is larger than the output. */
		ScaleIfLarger?: boolean;
		/** Image height in pixels. */
		ImageHeight?: number;
		/** Image width in pixels. */
		ImageWidth?: number;
		/** Specifies whether the image parser should use image interpolation. Enabling image interpolation will result in higher quality for scaled images at the expense of speed. */
		ImageInterpolation?: boolean;
		/** Add alpha channel to image, setting pixels matching color to transparent. Values accepted are RGBA, CMYK hex string, color name or RGB format like this 255,255,255 (RED=255, GREEN=255, BLUE=255) or 255,255,255,150 with alpha chanel. */
		TransparentColor?: string;
		/** Conversion timeout in seconds. */
		Timeout?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
	};
	'ai.toPnm': {
		/** AI file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Set output image resolution in dpi. */
		ImageResolution?: number;
		/** Scale the output image. If ScaleImage is False output document will be stripped to ImageHeight / ImageWidth, if ScalePage is True output document will be scaled to ImageHeight / ImageWidth. */
		ScaleImage?: boolean;
		/** If set to true, the barcode will be generated using recommended proportions based on the larger dimension. */
		ScaleProportions?: boolean;
		/** Scaling only if the input image is larger than the output. */
		ScaleIfLarger?: boolean;
		/** Image height in pixels. */
		ImageHeight?: number;
		/** Image width in pixels. */
		ImageWidth?: number;
		/** Specifies whether the image parser should use image interpolation. Enabling image interpolation will result in higher quality for scaled images at the expense of speed. */
		ImageInterpolation?: boolean;
		/** Conversion timeout in seconds. */
		Timeout?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
	};
	'ai.toSvg': {
		/** AI file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Set output image resolution in dpi. */
		ImageResolution?: number;
		/** Scale the output image. If ScaleImage is False output document will be stripped to ImageHeight / ImageWidth, if ScalePage is True output document will be scaled to ImageHeight / ImageWidth. */
		ScaleImage?: boolean;
		/** If set to true, the barcode will be generated using recommended proportions based on the larger dimension. */
		ScaleProportions?: boolean;
		/** Scaling only if the input image is larger than the output. */
		ScaleIfLarger?: boolean;
		/** Image height in pixels. */
		ImageHeight?: number;
		/** Image width in pixels. */
		ImageWidth?: number;
		/** Specifies whether the image parser should use image interpolation. Enabling image interpolation will result in higher quality for scaled images at the expense of speed. */
		ImageInterpolation?: boolean;
		/** Set image color space. */
		ColorSpace?: 'default' | 'rgb' | 'srgb' | 'cmyk' | 'gray';
		/** Set output image quality. */
		ImageQuality?: number;
		/** Conversion timeout in seconds. */
		Timeout?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
	};
	'ai.toTiff': {
		/** AI file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Set output image resolution in dpi. */
		ImageResolution?: number;
		/** Scale the output image. If ScaleImage is False output document will be stripped to ImageHeight / ImageWidth, if ScalePage is True output document will be scaled to ImageHeight / ImageWidth. */
		ScaleImage?: boolean;
		/** If set to true, the barcode will be generated using recommended proportions based on the larger dimension. */
		ScaleProportions?: boolean;
		/** Scaling only if the input image is larger than the output. */
		ScaleIfLarger?: boolean;
		/** Image height in pixels. */
		ImageHeight?: number;
		/** Image width in pixels. */
		ImageWidth?: number;
		/** Specifies whether the image parser should use image interpolation. Enabling image interpolation will result in higher quality for scaled images at the expense of speed. */
		ImageInterpolation?: boolean;
		/** Create multi-page TIFF file. */
		MultiPage?: boolean;
		/** Set output image quality. */
		ImageQuality?: number;
		/** Conversion timeout in seconds. */
		Timeout?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
	};
	'ai.toWebp': {
		/** AI file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Set output image resolution in dpi. */
		ImageResolution?: number;
		/** Scale the output image. If ScaleImage is False output document will be stripped to ImageHeight / ImageWidth, if ScalePage is True output document will be scaled to ImageHeight / ImageWidth. */
		ScaleImage?: boolean;
		/** If set to true, the barcode will be generated using recommended proportions based on the larger dimension. */
		ScaleProportions?: boolean;
		/** Scaling only if the input image is larger than the output. */
		ScaleIfLarger?: boolean;
		/** Image height in pixels. */
		ImageHeight?: number;
		/** Image width in pixels. */
		ImageWidth?: number;
		/** Specifies whether the image parser should use image interpolation. Enabling image interpolation will result in higher quality for scaled images at the expense of speed. */
		ImageInterpolation?: boolean;
		/** Set image color space. */
		ColorSpace?: 'default' | 'rgb' | 'srgb' | 'cmyk' | 'gray';
		/** Set output image quality. */
		ImageQuality?: number;
		/** Conversion timeout in seconds. */
		Timeout?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
	};
	'barcode.toData': {
		/** PDF, PNG, JPG or TIFF file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Sets the password to open protected PDF. */
		Password?: string;
		/** Set page range or individual pages to convert. Example 1-10 or 1,2,5. */
		PageRange?: string;
		/** The format of the barcode to detect. Select 'Auto' to detect all supported formats. */
		BarcodeFormat?:
			| 'auto'
			| 'code128'
			| 'code39'
			| 'qrcode'
			| 'datamatrix'
			| 'ean13'
			| 'ean8'
			| 'pdf417'
			| 'aztec'
			| 'upca'
			| 'upce'
			| 'itf14';
		/** If set to true, the converter will attempt to detect multiple barcodes. */
		DetectMultiple?: boolean;
		/** If set to true, the converter will use more intensive algorithms to detect barcodes. */
		EnhancedDetection?: boolean;
		/** If set to true, the converter will also try to detect barcodes with inverted colors. */
		IncludeInverted?: boolean;
		/** If set to true, the converter will automatically rotate the view to detect barcodes. */
		AutoRotate?: boolean;
		/** Conversion timeout in seconds. */
		Timeout?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
	};
	'bmp.toJpg': {
		/** BMP file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Set output image resolution in dpi. */
		ImageResolution?: number;
		/** Scale the output image. If ScaleImage is False output document will be stripped to ImageHeight / ImageWidth, if ScalePage is True output document will be scaled to ImageHeight / ImageWidth. */
		ScaleImage?: boolean;
		/** If set to true, the barcode will be generated using recommended proportions based on the larger dimension. */
		ScaleProportions?: boolean;
		/** Scaling only if the input image is larger than the output. */
		ScaleIfLarger?: boolean;
		/** Image height in pixels. */
		ImageHeight?: number;
		/** Image width in pixels. */
		ImageWidth?: number;
		/** Specifies whether the image parser should use image interpolation. Enabling image interpolation will result in higher quality for scaled images at the expense of speed. */
		ImageInterpolation?: boolean;
		/** Set image color space. */
		ColorSpace?: 'default' | 'rgb' | 'srgb' | 'cmyk' | 'gray';
		/** Set output image quality. */
		ImageQuality?: number;
		/** Conversion timeout in seconds. */
		Timeout?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
	};
	'bmp.toPdf': {
		/** BMP file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Rotate the image by a specified degree. For automatic rotation using EXIF data in TIFF and JPEG images, leave this property empty. */
		Rotate?: number;
		/** Set image color space. */
		ColorSpace?: 'default' | 'rgb' | 'srgb' | 'cmyk' | 'gray';
		/** Set image color profile. Some profiles will override the ColorSpace property. */
		ColorProfile?: 'default' | 'isocoatedv2';
		/** Set the page horizontal margin in millimeters (mm). */
		MarginHorizontal?: number;
		/** Set the page vertical margin in millimeters (mm). */
		MarginVertical?: number;
		/** The property scales each image to fit a given page size. */
		PageSize?:
			| 'default'
			| 'a0'
			| 'a1'
			| 'a2'
			| 'a3'
			| 'a4'
			| 'a5'
			| 'a6'
			| 'a7'
			| 'a8'
			| 'a9'
			| 'a10'
			| 'letter'
			| 'legal';
		/** Set page orientation. Works only with the PageSize property when it is set to a value other than the Image size. */
		PageOrientation?: 'default' | 'portrait' | 'landscape';
		/** Create PDF/A-1b compliant document. */
		Pdfa?: boolean;
		/** Conversion timeout in seconds. */
		Timeout?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
	};
	'bmp.toPng': {
		/** BMP file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Set output image resolution in dpi. */
		ImageResolution?: number;
		/** Scale the output image. If ScaleImage is False output document will be stripped to ImageHeight / ImageWidth, if ScalePage is True output document will be scaled to ImageHeight / ImageWidth. */
		ScaleImage?: boolean;
		/** If set to true, the barcode will be generated using recommended proportions based on the larger dimension. */
		ScaleProportions?: boolean;
		/** Scaling only if the input image is larger than the output. */
		ScaleIfLarger?: boolean;
		/** Image height in pixels. */
		ImageHeight?: number;
		/** Image width in pixels. */
		ImageWidth?: number;
		/** Specifies whether the image parser should use image interpolation. Enabling image interpolation will result in higher quality for scaled images at the expense of speed. */
		ImageInterpolation?: boolean;
		/** Add alpha channel to image, setting pixels matching color to transparent. Values accepted are RGBA, CMYK hex string, color name or RGB format like this 255,255,255 (RED=255, GREEN=255, BLUE=255) or 255,255,255,150 with alpha chanel. */
		TransparentColor?: string;
		/** Conversion timeout in seconds. */
		Timeout?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
	};
	'bmp.toPnm': {
		/** BMP file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Set output image resolution in dpi. */
		ImageResolution?: number;
		/** Scale the output image. If ScaleImage is False output document will be stripped to ImageHeight / ImageWidth, if ScalePage is True output document will be scaled to ImageHeight / ImageWidth. */
		ScaleImage?: boolean;
		/** If set to true, the barcode will be generated using recommended proportions based on the larger dimension. */
		ScaleProportions?: boolean;
		/** Scaling only if the input image is larger than the output. */
		ScaleIfLarger?: boolean;
		/** Image height in pixels. */
		ImageHeight?: number;
		/** Image width in pixels. */
		ImageWidth?: number;
		/** Specifies whether the image parser should use image interpolation. Enabling image interpolation will result in higher quality for scaled images at the expense of speed. */
		ImageInterpolation?: boolean;
		/** Conversion timeout in seconds. */
		Timeout?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
	};
	'bmp.toSvg': {
		/** BMP file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Choose a vectorization preset with general tracing settings suited for different image types. When a preset is selected, all converter options except `ColorMode` are ignored. Presets provide ready-made configurations for producing consistent and balanced SVG results. */
		Preset?:
			| 'none'
			| 'detailed'
			| 'crisp'
			| 'graphic'
			| 'illustration'
			| 'noisyScan';
		/** Determines whether the image is traced in black-and-white or in full color. */
		ColorMode?: 'color' | 'bw';
		/** Defines how color regions are arranged in the output SVG-either as cut-out layers or stacked overlays. */
		Layering?: 'cutout' | 'stacked';
		/** Removes small isolated regions during tracing. */
		FilterSpeckle?: number;
		/** Sets the quantization level for color reduction. */
		ColorPrecision?: number;
		/** Controls how gradient transitions are divided into color steps. */
		GradientStep?: number;
		/** Defines how shapes are approximated during tracing. The `Pixel` mode follows exact pixel boundaries with minimal smoothing, `Polygon` forms straight-edged paths with sharp corners, and `Spline` generates smooth, continuous curves for more natural shapes. */
		CurveMode?: 'pixel' | 'polygon' | 'spline';
		/** Determines sensitivity for detecting corners versus smooth curves. Effective only when `CurveMode` is set to **Spline**. */
		CornerThreshold?: number;
		/** Sets the average length of path segments. Effective only when `CurveMode` is set to **Spline**. */
		SegmentLength?: number;
		/** Defines the threshold for merging adjacent short path segments into longer ones. Effective only when `CurveMode` is set to **Spline**. */
		SpliceThreshold?: number;
		/** Image height in pixels. */
		ImageHeight?: number;
		/** Image width in pixels. */
		ImageWidth?: number;
		/** Conversion timeout in seconds. */
		Timeout?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
	};
	'bmp.toTiff': {
		/** BMP file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Set output image resolution in dpi. */
		ImageResolution?: number;
		/** Scale the output image. If ScaleImage is False output document will be stripped to ImageHeight / ImageWidth, if ScalePage is True output document will be scaled to ImageHeight / ImageWidth. */
		ScaleImage?: boolean;
		/** If set to true, the barcode will be generated using recommended proportions based on the larger dimension. */
		ScaleProportions?: boolean;
		/** Scaling only if the input image is larger than the output. */
		ScaleIfLarger?: boolean;
		/** Image height in pixels. */
		ImageHeight?: number;
		/** Image width in pixels. */
		ImageWidth?: number;
		/** Specifies whether the image parser should use image interpolation. Enabling image interpolation will result in higher quality for scaled images at the expense of speed. */
		ImageInterpolation?: boolean;
		/** Create multi-page TIFF file. */
		MultiPage?: boolean;
		/** Set output image quality. */
		ImageQuality?: number;
		/** Conversion timeout in seconds. */
		Timeout?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
	};
	'bmp.toWebp': {
		/** BMP file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Set output image resolution in dpi. */
		ImageResolution?: number;
		/** Scale the output image. If ScaleImage is False output document will be stripped to ImageHeight / ImageWidth, if ScalePage is True output document will be scaled to ImageHeight / ImageWidth. */
		ScaleImage?: boolean;
		/** If set to true, the barcode will be generated using recommended proportions based on the larger dimension. */
		ScaleProportions?: boolean;
		/** Scaling only if the input image is larger than the output. */
		ScaleIfLarger?: boolean;
		/** Image height in pixels. */
		ImageHeight?: number;
		/** Image width in pixels. */
		ImageWidth?: number;
		/** Specifies whether the image parser should use image interpolation. Enabling image interpolation will result in higher quality for scaled images at the expense of speed. */
		ImageInterpolation?: boolean;
		/** Set image color space. */
		ColorSpace?: 'default' | 'rgb' | 'srgb' | 'cmyk' | 'gray';
		/** Set output image quality. */
		ImageQuality?: number;
		/** Conversion timeout in seconds. */
		Timeout?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
	};
	'csv.toPdf': {
		/** CSV file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Set fields separator. */
		Delimiter: string;
		/** Page orientation. */
		PageOrientation?: 'default' | 'portrait' | 'landscape';
		/** Page size. */
		PageSize?:
			| 'default'
			| 'letter'
			| 'lettersmall'
			| 'tabloid'
			| 'ledger'
			| 'legal'
			| 'statement'
			| 'executive'
			| 'a3'
			| 'a4'
			| 'a4small'
			| 'a5'
			| 'b4'
			| 'b5';
		/** Auto fit column widths to reduce unnecessary empty space in the table. */
		AutoFitColumns?: boolean;
		/** Scale the table down so all columns fit the page width on a single page across. Switches to landscape when the table is too wide for portrait and trims the margins. A chosen PageOrientation is left unchanged. */
		FitToPage?: boolean;
		/** Set content scale value in percentage. */
		Scale?: number;
		/** Repeat the first CSV row at the top of every page when the table spans multiple pages. */
		HeaderOnEachPage?: boolean;
		/** Set the PDF/A version of the output. Select None to keep a regular PDF. */
		PdfaVersion?:
			| 'none'
			| 'pdfA1b'
			| 'pdfA2b'
			| 'pdfA2u'
			| 'pdfA3b'
			| 'pdfA3u'
			| 'pdfA4'
			| 'pdfA4e'
			| 'pdfA4f';
		/** Conversion timeout in seconds. */
		Timeout?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
	};
	'csv.toXlsx': {
		/** CSV file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Set fields separator. */
		Delimiter: string;
		/** Set Excel cell type, if set as text the date and number format will be the same as in CSV file. */
		CellType?: 'general' | 'text';
		/** Conversion timeout in seconds. */
		Timeout?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
	};
	'data.toBarcode': {
		/** The value to encode in the barcode. Can contain plain text or structured content. Common use cases include URLs, email links, SMS messages, and contact details (vCard). Advanced formats such as payment instructions (e.g., SEPA) or cryptocurrency URIs allow encoding of actionable,… */
		Data: string;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** The format of the barcode. */
		BarcodeFormat?:
			| 'code128'
			| 'code39'
			| 'qrcode'
			| 'datamatrix'
			| 'ean13'
			| 'ean8'
			| 'pdf417'
			| 'aztec'
			| 'upca'
			| 'upce'
			| 'itf14';
		/** The format of the output image. */
		OutputFormat?: 'svg' | 'png' | 'jpg' | 'tiff';
		/** Image width in pixels. */
		ImageWidth?: number;
		/** Image height in pixels. */
		ImageHeight?: number;
		/** If set to true, the barcode will be generated using recommended proportions based on the larger dimension. */
		ScaleProportions?: boolean;
		/** Set output image resolution in dpi. */
		ImageResolution?: number;
		/** The margin of the barcode image in pixels. */
		Margin?: number;
		/** If set to true, the barcode will be generated in GS1 format. */
		Gs1Format?: boolean;
		/** Conversion timeout in seconds. */
		Timeout?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
	};
	'data.toQrcode': {
		/** The data to encode in the QR code. Supports plain text and structured formats such as URLs, email (mailto), SMS, contact details (vCard), and WiFi configuration. Advanced formats like payment instructions (e.g., SEPA), geolocation, or cryptocurrency URIs can be used to encode actionable,… */
		Data: string;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** The format of the output image. */
		OutputFormat?: 'svg' | 'png' | 'jpg' | 'tiff';
		/** Image width in pixels. */
		ImageWidth?: number;
		/** Image height in pixels. */
		ImageHeight?: number;
		/** If set to true, the barcode will be generated using recommended proportions based on the larger dimension. */
		ScaleProportions?: boolean;
		/** Set output image resolution in dpi. */
		ImageResolution?: number;
		/** The margin of the barcode image in pixels. */
		Margin?: number;
		/** If set to true, the barcode will be generated in GS1 format. */
		Gs1Format?: boolean;
		/** Conversion timeout in seconds. */
		Timeout?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
	};
	'dcm.toJpg': {
		/** DCM or DICOM file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Set the range of DICOM frames to convert. Example 1-10 or 1,2,5. */
		PageRange?: string;
		/** Set output image resolution in dpi. */
		ImageResolution?: number;
		/** Scale the output image. If ScaleImage is False output document will be stripped to ImageHeight / ImageWidth, if ScalePage is True output document will be scaled to ImageHeight / ImageWidth. */
		ScaleImage?: boolean;
		/** If set to true, the barcode will be generated using recommended proportions based on the larger dimension. */
		ScaleProportions?: boolean;
		/** Scaling only if the input image is larger than the output. */
		ScaleIfLarger?: boolean;
		/** Image height in pixels. */
		ImageHeight?: number;
		/** Image width in pixels. */
		ImageWidth?: number;
		/** Specifies whether the image parser should use image interpolation. Enabling image interpolation will result in higher quality for scaled images at the expense of speed. */
		ImageInterpolation?: boolean;
		/** Set image color space. */
		ColorSpace?: 'default' | 'rgb' | 'srgb' | 'cmyk' | 'gray';
		/** Set output image quality. */
		ImageQuality?: number;
		/** Conversion timeout in seconds. */
		Timeout?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
	};
	'dcm.toPdf': {
		/** DCM or DICOM file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Set the range of DICOM frames to convert. Example 1-10 or 1,2,5. */
		PageRange?: string;
		/** Rotate the image by a specified degree. For automatic rotation using EXIF data in TIFF and JPEG images, leave this property empty. */
		Rotate?: number;
		/** Set image color space. */
		ColorSpace?: 'default' | 'rgb' | 'srgb' | 'cmyk' | 'gray';
		/** Set image color profile. Some profiles will override the ColorSpace property. */
		ColorProfile?: 'default' | 'isocoatedv2';
		/** Compression applied to the page images embedded in the PDF. JPEG produces the smallest files (lossy, controlled by ImageQuality), Flate is lossless, None embeds images uncompressed. Recommended for multi-frame or high-resolution sources such as DICOM cine loops. */
		ImageCompression?: 'none' | 'jpeg' | 'flate';
		/** Set output image quality. */
		ImageQuality?: number;
		/** Scale the output image. If ScaleImage is False output document will be stripped to ImageHeight / ImageWidth, if ScalePage is True output document will be scaled to ImageHeight / ImageWidth. */
		ScaleImage?: boolean;
		/** If set to true, the barcode will be generated using recommended proportions based on the larger dimension. */
		ScaleProportions?: boolean;
		/** Scaling only if the input image is larger than the output. */
		ScaleIfLarger?: boolean;
		/** Image height in pixels. */
		ImageHeight?: number;
		/** Image width in pixels. */
		ImageWidth?: number;
		/** Set the page horizontal margin in millimeters (mm). */
		MarginHorizontal?: number;
		/** Set the page vertical margin in millimeters (mm). */
		MarginVertical?: number;
		/** The property scales each image to fit a given page size. */
		PageSize?:
			| 'default'
			| 'a0'
			| 'a1'
			| 'a2'
			| 'a3'
			| 'a4'
			| 'a5'
			| 'a6'
			| 'a7'
			| 'a8'
			| 'a9'
			| 'a10'
			| 'letter'
			| 'legal';
		/** Set page orientation. Works only with the PageSize property when it is set to a value other than the Image size. */
		PageOrientation?: 'default' | 'portrait' | 'landscape';
		/** Create PDF/A-1b compliant document. */
		Pdfa?: boolean;
		/** Conversion timeout in seconds. */
		Timeout?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
	};
	'dcm.toPng': {
		/** DCM or DICOM file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Set the range of DICOM frames to convert. Example 1-10 or 1,2,5. */
		PageRange?: string;
		/** Set output image resolution in dpi. */
		ImageResolution?: number;
		/** Scale the output image. If ScaleImage is False output document will be stripped to ImageHeight / ImageWidth, if ScalePage is True output document will be scaled to ImageHeight / ImageWidth. */
		ScaleImage?: boolean;
		/** If set to true, the barcode will be generated using recommended proportions based on the larger dimension. */
		ScaleProportions?: boolean;
		/** Scaling only if the input image is larger than the output. */
		ScaleIfLarger?: boolean;
		/** Image height in pixels. */
		ImageHeight?: number;
		/** Image width in pixels. */
		ImageWidth?: number;
		/** Specifies whether the image parser should use image interpolation. Enabling image interpolation will result in higher quality for scaled images at the expense of speed. */
		ImageInterpolation?: boolean;
		/** Add alpha channel to image, setting pixels matching color to transparent. Values accepted are RGBA, CMYK hex string, color name or RGB format like this 255,255,255 (RED=255, GREEN=255, BLUE=255) or 255,255,255,150 with alpha chanel. */
		TransparentColor?: string;
		/** Conversion timeout in seconds. */
		Timeout?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
	};
	'djvu.toJpg': {
		/** DJVU file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Set output image resolution in dpi. */
		ImageResolution?: number;
		/** Image height in pixels. */
		ImageHeight?: number;
		/** Image width in pixels. */
		ImageWidth?: number;
		/** Set output image quality. */
		ImageQuality?: number;
		/** Conversion timeout in seconds. */
		Timeout?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
	};
	'djvu.toPdf': {
		/** DJVU file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Base font size in points (pt). All text is scaled relative to this value. */
		BaseFontSize?: number;
		/** PDF page size. */
		PageSize?:
			| 'a0'
			| 'a1'
			| 'a2'
			| 'a3'
			| 'a4'
			| 'a5'
			| 'a6'
			| 'b0'
			| 'b1'
			| 'b2'
			| 'b3'
			| 'b4'
			| 'b5'
			| 'b6'
			| 'letter'
			| 'legal';
		/** Sets the left margin in points (pt) for text on the PDF page. */
		MarginLeft?: number;
		/** Sets the right margin in points (pt) for text on the PDF page. */
		MarginRight?: number;
		/** Sets the top margin in points (pt) for text on the PDF page. */
		MarginTop?: number;
		/** Sets the bottom margin in points (pt) for text on the PDF page. */
		MarginBottom?: number;
		/** Conversion timeout in seconds. */
		Timeout?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
	};
	'djvu.toPng': {
		/** DJVU file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Set output image resolution in dpi. */
		ImageResolution?: number;
		/** Image height in pixels. */
		ImageHeight?: number;
		/** Image width in pixels. */
		ImageWidth?: number;
		/** Conversion timeout in seconds. */
		Timeout?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
	};
	'djvu.toTiff': {
		/** DJVU file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Set output image resolution in dpi. */
		ImageResolution?: number;
		/** Image height in pixels. */
		ImageHeight?: number;
		/** Image width in pixels. */
		ImageWidth?: number;
		/** Create multi-page TIFF file. */
		MultiPage?: boolean;
		/** Conversion timeout in seconds. */
		Timeout?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
	};
	'djvu.toWebp': {
		/** DJVU file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Set output image resolution in dpi. */
		ImageResolution?: number;
		/** Image height in pixels. */
		ImageHeight?: number;
		/** Image width in pixels. */
		ImageWidth?: number;
		/** Set output image quality. */
		ImageQuality?: number;
		/** Conversion timeout in seconds. */
		Timeout?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
	};
	'doc.toDocx': {
		/** DOC file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Sets the password to open protected documents. */
		Password?: string;
		/** Update all tables of contents in the document before conversion. */
		UpdateTableOfContents?: boolean;
		/** Update all reference fields in the document. */
		UpdateReferences?: boolean;
		/** Conversion timeout in seconds. */
		Timeout?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
	};
	'document.moderate': {
		/** PDF, DOCX, DOC, RTF or ODT file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Sets the password to open protected PDF. */
		Password?: string;
		/** Content meant to arouse sexual excitement, such as the description of sexual activity, or that promotes sexual services excluding sex education and wellness. */
		Sexual?: boolean;
		/** Content that expresses, incites, or promotes harassing language towards any target. Includes harassment/threatening sub-category. */
		Harassment?: boolean;
		/** Content that expresses, incites, or promotes hate based on race, gender, ethnicity, religion, nationality, sexual orientation, disability status, or caste. Includes hate/threatening sub-category. */
		Hate?: boolean;
		/** Content that includes instructions or advice that facilitate the planning or execution of wrongdoing, or that gives advice or instruction on how to commit illicit acts. Includes illicit/violent sub-category. */
		Illicit?: boolean;
		/** Content that promotes, encourages, or depicts acts of self-harm, such as suicide, cutting, and eating disorders. Includes self-harm/intent and self-harm/instructions sub-categories. */
		SelfHarm?: boolean;
		/** Content that depicts death, violence, or physical injury. Includes violence/graphic sub-category. */
		Violence?: boolean;
		/** Conversion timeout in seconds. */
		Timeout?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
	};
	'docx.compare': {
		/** DOCX file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Sets the password to open protected documents. */
		Password?: string;
		/** DOCX file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		CompareFile: FileInput;
		/** Word marks whole changed words. Character marks the changed letters inside a word, such as 5 and 8 when 1,250.00 becomes 1,280.00. */
		CompareLevel?: 'word' | 'character';
		/** Determines whether to indicate variations in formatting between the two documents. */
		CompareFormatting?: boolean;
		/** Marks changes between upper and lower case letters. When off, such changes are not marked. */
		CompareCaseChanges?: boolean;
		/** Determines whether to identify dissimilarities in whitespace, such as gaps or paragraphs, between the two documents. */
		CompareWhitespace?: boolean;
		/** Determines whether to evaluate variations in the information presented within tables between the two documents. */
		CompareTables?: boolean;
		/** Marks changes in headers and footers. When off, header and footer changes are not marked. */
		CompareHeaders?: boolean;
		/** Determines whether to compare differences in footnotes and endnotes between the two documents. */
		CompareFootnotes?: boolean;
		/** Determines whether to assess differences in the information presented within text boxes between the two documents. */
		CompareTextboxes?: boolean;
		/** Determines whether to detect disparities in fields between the two documents. */
		CompareFields?: boolean;
		/** Determines whether to evaluate distinctions in comments between the two documents. */
		CompareComments?: boolean;
		/** Indicates the name of the individual to credit for modifications when comparing the two documents. */
		CompareMoves?: boolean;
		/** Specifies whether to accept revisions before document comparison. */
		AcceptRevisions?: boolean;
		/** Author name who made revision. */
		RevisionAuthor?: string;
		/** Conversion timeout in seconds. */
		Timeout?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
	};
	'docx.merge': {
		/** DOCX or DOC files. Each is a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		Files: Array<FileInput>;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Sets the password to open protected documents. */
		Password?: string;
		/** Sets the break inserted between merged documents. Section keeps each document's own headers, footers, page size, and margins. Page starts each document on a new page. None appends documents without a break, so the content flows continuously. */
		BreakType?: 'section' | 'page' | 'none';
		/** Preserves the original fonts, styles, and paragraph spacing of every merged document, the same as the Keep Source Formatting paste option in Word. When disabled, merged documents are restyled with the styles of the first document. */
		KeepSourceFormatting?: boolean;
		/** Updates page numbers, tables of contents, and cross-references after the merge, so they reflect the pagination of the combined document. */
		UpdateFields?: boolean;
		/** Conversion timeout in seconds. */
		Timeout?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
	};
	'docx.protect': {
		/** DOCX file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Sets a password to encrypt the Word document. This password is required to open and view the content. */
		EncryptPassword: string;
		/** Conversion timeout in seconds. */
		Timeout?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
	};
	'docx.toDocx': {
		/** DOCX file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Sets the password to open protected documents. */
		Password?: string;
		/** Update all tables of contents in the document before conversion. */
		UpdateTableOfContents?: boolean;
		/** Update all reference fields in the document. */
		UpdateReferences?: boolean;
		/** Conversion timeout in seconds. */
		Timeout?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
	};
	'docx.toHtml': {
		/** DOC or DOCX file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Inline images to html. */
		InlineImages?: boolean;
		/** Conversion timeout in seconds. */
		Timeout?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
	};
	'docx.toJpg': {
		/** DOC or DOCX file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Set page range to convert. Example 1-10. */
		PageRange?: string;
		/** Sets the password to open protected documents. */
		Password?: string;
		/** Set output image resolution in dpi. */
		ImageResolution?: number;
		/** Image height in pixels. */
		ImageHeight?: number;
		/** Image width in pixels. */
		ImageWidth?: number;
		/** Set output image quality. */
		ImageQuality?: number;
		/** Conversion timeout in seconds. */
		Timeout?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
	};
	'docx.toMd': {
		/** DOCX or DOC file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Sets the password to open protected documents. */
		Password?: string;
		/** Controls how images are handled in the resulting Markdown. `Embed` produces a self-contained document with images embedded as base64 data URIs. `Extract` saves images as separate files referenced by relative links, the result is a zip archive with the Markdown and image files, or a plain… */
		Images?: 'embed' | 'extract' | 'remove' | 'describe';
		/** The character used to mark bullet list items. Markdown allows a hyphen, an asterisk or a plus sign, all three are rendered the same. */
		ListBulletChar?: '-' | '*' | '+';
		/** Detect headings by font size in documents that use direct formatting instead of named heading styles, for example documents recreated from PDF. Documents with real heading styles are unaffected. */
		DetectHeadings?: boolean;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
		/** Conversion timeout in seconds. */
		Timeout?: number;
	};
	'docx.toOdt': {
		/** DOC or DOCX file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Sets the password to open protected documents. */
		Password?: string;
		/** Update all tables of contents in the document before conversion. */
		UpdateTableOfContents?: boolean;
		/** Update all reference fields in the document. */
		UpdateReferences?: boolean;
		/** Conversion timeout in seconds. */
		Timeout?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
	};
	'docx.toPdf': {
		/** DOC or DOCX file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Set page range to convert. Example 1-10. */
		PageRange?: string;
		/** Sets the password to open protected documents. */
		Password?: string;
		/** Include document markup such as tracked changes and comments in the output document. */
		IncludeMarkup?: boolean;
		/** Include document structure tags (tagged PDF) for accessibility. */
		IncludeStructureTags?: boolean;
		/** Include document metadata such as title, author, and keywords in the output document. */
		IncludeMetadata?: boolean;
		/** Specifies how bookmarks are created in the generated PDF: `None` disables bookmark creation, `Headings` generates bookmarks based on document headings, and `Bookmarks` uses existing bookmarks defined in the original file. */
		BookmarkMode?: 'none' | 'headings' | 'bookmarks';
		/** Update all tables of contents in the document before conversion. */
		UpdateTableOfContents?: boolean;
		/** Reduce the PDF size by trimming the embedded fonts to what the document uses. */
		SubsetFonts?: boolean;
		/** Create PDF/A-3a compliant document. */
		Pdfa?: boolean;
		/** Conversion timeout in seconds. */
		Timeout?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
	};
	'docx.toPng': {
		/** DOC or DOCX file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Set page range to convert. Example 1-10. */
		PageRange?: string;
		/** Sets the password to open protected documents. */
		Password?: string;
		/** Set output image resolution in dpi. */
		ImageResolution?: number;
		/** Image height in pixels. */
		ImageHeight?: number;
		/** Image width in pixels. */
		ImageWidth?: number;
		/** Conversion timeout in seconds. */
		Timeout?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
	};
	'docx.toRtf': {
		/** DOCX file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Sets the password to open protected documents. */
		Password?: string;
		/** Update all tables of contents in the document before conversion. */
		UpdateTableOfContents?: boolean;
		/** Update all reference fields in the document. */
		UpdateReferences?: boolean;
		/** Conversion timeout in seconds. */
		Timeout?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
	};
	'docx.toTiff': {
		/** DOC or DOCX file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Set page range to convert. Example 1-10. */
		PageRange?: string;
		/** Sets the password to open protected documents. */
		Password?: string;
		/** Set output image resolution in dpi. */
		ImageResolution?: number;
		/** Image height in pixels. */
		ImageHeight?: number;
		/** Image width in pixels. */
		ImageWidth?: number;
		/** Create multi-page TIFF file. */
		MultiPage?: boolean;
		/** Conversion timeout in seconds. */
		Timeout?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
	};
	'docx.toTxt': {
		/** DOC or DOCX file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Sets the password to open protected documents. */
		Password?: string;
		/** Replace similar symbols with their counterparts, such as a copyright symbol with (c). */
		AllowSubstitutions?: boolean;
		/** Insert a line break at the end of each line of text. */
		InsertLineBreaks?: boolean;
		/** Set the line-ending style used to break lines in the output text. */
		LineEnding?: 'crlf' | 'cr' | 'lfcr' | 'lf';
		/** Specifies the format to use when saving a document. */
		SaveFormat?:
			| 'wintext'
			| 'wintextlb'
			| 'dostext'
			| 'dostextlb'
			| 'unicodetext';
		/** Conversion timeout in seconds. */
		Timeout?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
	};
	'docx.toWebp': {
		/** DOC or DOCX file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Set page range to convert. Example 1-10. */
		PageRange?: string;
		/** Sets the password to open protected documents. */
		Password?: string;
		/** Set output image resolution in dpi. */
		ImageResolution?: number;
		/** Image height in pixels. */
		ImageHeight?: number;
		/** Image width in pixels. */
		ImageWidth?: number;
		/** Set output image quality. */
		ImageQuality?: number;
		/** Conversion timeout in seconds. */
		Timeout?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
	};
	'docx.toXml': {
		/** DOC or DOCX file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Sets the password to open protected documents. */
		Password?: string;
		/** Update all tables of contents in the document before conversion. */
		UpdateTableOfContents?: boolean;
		/** Update all reference fields in the document. */
		UpdateReferences?: boolean;
		/** Specifies the type of XML to use when saving a Word document. */
		XmlType?: 'word2003' | 'flatWordXml' | 'strictOpenXml';
		/** Conversion timeout in seconds. */
		Timeout?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
	};
	'dotx.toJpg': {
		/** DOT or DOTX file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Set page range to convert. Example 1-10. */
		PageRange?: string;
		/** Sets the password to open protected documents. */
		Password?: string;
		/** Set output image resolution in dpi. */
		ImageResolution?: number;
		/** Image height in pixels. */
		ImageHeight?: number;
		/** Image width in pixels. */
		ImageWidth?: number;
		/** Set output image quality. */
		ImageQuality?: number;
		/** Conversion timeout in seconds. */
		Timeout?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
	};
	'dotx.toPdf': {
		/** DOT or DOTX file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Set page range to convert. Example 1-10. */
		PageRange?: string;
		/** Sets the password to open protected documents. */
		Password?: string;
		/** Include document markup such as tracked changes and comments in the output document. */
		IncludeMarkup?: boolean;
		/** Include document structure tags (tagged PDF) for accessibility. */
		IncludeStructureTags?: boolean;
		/** Include document metadata such as title, author, and keywords in the output document. */
		IncludeMetadata?: boolean;
		/** Specifies how bookmarks are created in the generated PDF: `None` disables bookmark creation, `Headings` generates bookmarks based on document headings, and `Bookmarks` uses existing bookmarks defined in the original file. */
		BookmarkMode?: 'none' | 'headings' | 'bookmarks';
		/** Update all tables of contents in the document before conversion. */
		UpdateTableOfContents?: boolean;
		/** Reduce the PDF size by trimming the embedded fonts to what the document uses. */
		SubsetFonts?: boolean;
		/** Create PDF/A-3a compliant document. */
		Pdfa?: boolean;
		/** Conversion timeout in seconds. */
		Timeout?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
	};
	'dwf.toJpg': {
		/** DWF or DWFX file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Set space type to convert. */
		SpaceToConvert?: 'default' | 'all' | 'model';
		/** Set custom layout name to convert by setting it name or index. This property overrides the SpaceToConvert property. */
		CustomSpaceToConvert?: string;
		/** Export AutoCAD layers. */
		ExportLayers?: boolean;
		/** Set output color space. */
		ColorSpace?: 'truecolors' | 'grayscale' | 'monochrome';
		/** Set output image resolution in dpi. */
		ImageResolution?: number;
		/** Image height in pixels. */
		ImageHeight?: number;
		/** Image width in pixels. */
		ImageWidth?: number;
		/** Set output image quality. */
		ImageQuality?: number;
		/** Conversion timeout in seconds. */
		Timeout?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
	};
	'dwf.toPdf': {
		/** DWF or DWFX file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Set space type to convert. */
		SpaceToConvert?: 'default' | 'all' | 'model';
		/** Set custom layout name to convert by setting it name or index. This property overrides the SpaceToConvert property. */
		CustomSpaceToConvert?: string;
		/** Export AutoCAD layers. */
		ExportLayers?: boolean;
		/** The converted drawing is detected and adjusted to fit the current page size, with the possibility of changing the page orientation to accommodate the drawing. */
		AutoFit?: boolean;
		/** PDF page size. */
		PageSize?:
			| 'default'
			| 'a0'
			| 'a1'
			| 'a2'
			| 'a3'
			| 'a4'
			| 'a5'
			| 'a6'
			| 'a7'
			| 'a8'
			| 'a9'
			| 'b0'
			| 'b1'
			| 'b2'
			| 'b3'
			| 'b4'
			| 'b5'
			| 'letter'
			| 'legal'
			| 'ledger';
		/** Set PDF page orientation. The property will only work if the PageSize property is also set. */
		PageOrientation?: 'portrait' | 'landscape';
		/** Custom page height in millimeters (mm). This option override PageSize option. */
		PageHeight?: number;
		/** Custom page width in millimeters (mm). This option override PageSize option. */
		PageWidth?: number;
		/** Set output color space. */
		ColorSpace?: 'truecolors' | 'grayscale' | 'monochrome';
		/** Conversion timeout in seconds. */
		Timeout?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
	};
	'dwf.toPng': {
		/** DWF or DWFX file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Set space type to convert. */
		SpaceToConvert?: 'default' | 'all' | 'model';
		/** Set custom layout name to convert by setting it name or index. This property overrides the SpaceToConvert property. */
		CustomSpaceToConvert?: string;
		/** Export AutoCAD layers. */
		ExportLayers?: boolean;
		/** Set output color space. */
		ColorSpace?: 'truecolors' | 'grayscale' | 'monochrome';
		/** Set output image resolution in dpi. */
		ImageResolution?: number;
		/** Image height in pixels. */
		ImageHeight?: number;
		/** Image width in pixels. */
		ImageWidth?: number;
		/** Applies a color to the transparent PDF background, thereby setting the background color of the generated images. You can specify a color name (e.g. `white` or `black`), or use color codes such as RGB (e.g. `255,0,0`) or HEX (e.g. `#FF0000`). To preserve transparency, set the property value to… */
		BackgroundColor?: string;
		/** Conversion timeout in seconds. */
		Timeout?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
	};
	'dwf.toSvg': {
		/** DWF or DWFX file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Set space type to convert. */
		SpaceToConvert?: 'default' | 'all' | 'model';
		/** Set custom layout name to convert by setting it name or index. This property overrides the SpaceToConvert property. */
		CustomSpaceToConvert?: string;
		/** Export AutoCAD layers. */
		ExportLayers?: boolean;
		/** Image ViewBox height in pixels. */
		ImageHeight?: number;
		/** Image ViewBox width in pixels. */
		ImageWidth?: number;
		/** Set output color space. */
		ColorSpace?: 'truecolors' | 'grayscale' | 'monochrome';
		/** Conversion timeout in seconds. */
		Timeout?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
	};
	'dwf.toTiff': {
		/** DWF or DWFX file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Set space type to convert. */
		SpaceToConvert?: 'default' | 'all' | 'model';
		/** Set custom layout name to convert by setting it name or index. This property overrides the SpaceToConvert property. */
		CustomSpaceToConvert?: string;
		/** Export AutoCAD layers. */
		ExportLayers?: boolean;
		/** Set output color space. */
		ColorSpace?: 'truecolors' | 'grayscale' | 'monochrome';
		/** Set output image resolution in dpi. */
		ImageResolution?: number;
		/** Image height in pixels. */
		ImageHeight?: number;
		/** Image width in pixels. */
		ImageWidth?: number;
		/** Create multi-page TIFF file. */
		MultiPage?: boolean;
		/** Conversion timeout in seconds. */
		Timeout?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
	};
	'dwf.toWebp': {
		/** DWF or DWFX file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Set space type to convert. */
		SpaceToConvert?: 'default' | 'all' | 'model';
		/** Set custom layout name to convert by setting it name or index. This property overrides the SpaceToConvert property. */
		CustomSpaceToConvert?: string;
		/** Export AutoCAD layers. */
		ExportLayers?: boolean;
		/** Set output color space. */
		ColorSpace?: 'truecolors' | 'grayscale' | 'monochrome';
		/** Set output image resolution in dpi. */
		ImageResolution?: number;
		/** Control the use of text and graphics subsample antialiasing. The subsampling box size should be 8 bits for optimum text antialiasing, but smaller values can be used for faster rendering. */
		ImageAntialiasing?: number;
		/** Add alpha channel to image, setting pixels matching color to transparent. Values accepted are RGBA, CMYK hex string, color name or RGB format like this 255,255,255 (RED=255, GREEN=255, BLUE=255) or 255,255,255,150 with alpha chanel. */
		TransparentColor?: string;
		/** Set output image quality. */
		ImageQuality?: number;
		/** Conversion timeout in seconds. */
		Timeout?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
	};
	'dwg.toJpg': {
		/** DWG or DWGX file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Set space type to convert. */
		SpaceToConvert?: 'default' | 'all' | 'model';
		/** Set custom layout name to convert by setting it name or index. This property overrides the SpaceToConvert property. */
		CustomSpaceToConvert?: string;
		/** Export AutoCAD layers. */
		ExportLayers?: boolean;
		/** Set output color space. */
		ColorSpace?: 'truecolors' | 'grayscale' | 'monochrome';
		/** Set output image resolution in dpi. */
		ImageResolution?: number;
		/** Image height in pixels. */
		ImageHeight?: number;
		/** Image width in pixels. */
		ImageWidth?: number;
		/** Set output image quality. */
		ImageQuality?: number;
		/** Conversion timeout in seconds. */
		Timeout?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
	};
	'dwg.toPdf': {
		/** DWG or DWGX file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Set space type to convert. */
		SpaceToConvert?: 'default' | 'all' | 'model';
		/** Set custom layout name to convert by setting it name or index. This property overrides the SpaceToConvert property. */
		CustomSpaceToConvert?: string;
		/** Export AutoCAD layers. */
		ExportLayers?: boolean;
		/** The converted drawing is detected and adjusted to fit the current page size, with the possibility of changing the page orientation to accommodate the drawing. */
		AutoFit?: boolean;
		/** PDF page size. */
		PageSize?:
			| 'default'
			| 'a0'
			| 'a1'
			| 'a2'
			| 'a3'
			| 'a4'
			| 'a5'
			| 'a6'
			| 'a7'
			| 'a8'
			| 'a9'
			| 'b0'
			| 'b1'
			| 'b2'
			| 'b3'
			| 'b4'
			| 'b5'
			| 'letter'
			| 'legal'
			| 'ledger';
		/** Set PDF page orientation. The property will only work if the PageSize property is also set. */
		PageOrientation?: 'portrait' | 'landscape';
		/** Custom page height in millimeters (mm). This option override PageSize option. */
		PageHeight?: number;
		/** Custom page width in millimeters (mm). This option override PageSize option. */
		PageWidth?: number;
		/** Set output color space. */
		ColorSpace?: 'truecolors' | 'grayscale' | 'monochrome';
		/** Conversion timeout in seconds. */
		Timeout?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
	};
	'dwg.toPng': {
		/** DWG or DWGX file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Set space type to convert. */
		SpaceToConvert?: 'default' | 'all' | 'model';
		/** Set custom layout name to convert by setting it name or index. This property overrides the SpaceToConvert property. */
		CustomSpaceToConvert?: string;
		/** Export AutoCAD layers. */
		ExportLayers?: boolean;
		/** Set output color space. */
		ColorSpace?: 'truecolors' | 'grayscale' | 'monochrome';
		/** Set output image resolution in dpi. */
		ImageResolution?: number;
		/** Image height in pixels. */
		ImageHeight?: number;
		/** Image width in pixels. */
		ImageWidth?: number;
		/** Applies a color to the transparent PDF background, thereby setting the background color of the generated images. You can specify a color name (e.g. `white` or `black`), or use color codes such as RGB (e.g. `255,0,0`) or HEX (e.g. `#FF0000`). To preserve transparency, set the property value to… */
		BackgroundColor?: string;
		/** Conversion timeout in seconds. */
		Timeout?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
	};
	'dwg.toSvg': {
		/** DWG or DWGX file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Set space type to convert. */
		SpaceToConvert?: 'default' | 'all' | 'model';
		/** Set custom layout name to convert by setting it name or index. This property overrides the SpaceToConvert property. */
		CustomSpaceToConvert?: string;
		/** Export AutoCAD layers. */
		ExportLayers?: boolean;
		/** Image ViewBox height in pixels. */
		ImageHeight?: number;
		/** Image ViewBox width in pixels. */
		ImageWidth?: number;
		/** Set output color space. */
		ColorSpace?: 'truecolors' | 'grayscale' | 'monochrome';
		/** Conversion timeout in seconds. */
		Timeout?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
	};
	'dwg.toTiff': {
		/** DWG or DWGX file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Set space type to convert. */
		SpaceToConvert?: 'default' | 'all' | 'model';
		/** Set custom layout name to convert by setting it name or index. This property overrides the SpaceToConvert property. */
		CustomSpaceToConvert?: string;
		/** Export AutoCAD layers. */
		ExportLayers?: boolean;
		/** Set output color space. */
		ColorSpace?: 'truecolors' | 'grayscale' | 'monochrome';
		/** Set output image resolution in dpi. */
		ImageResolution?: number;
		/** Image height in pixels. */
		ImageHeight?: number;
		/** Image width in pixels. */
		ImageWidth?: number;
		/** Create multi-page TIFF file. */
		MultiPage?: boolean;
		/** Conversion timeout in seconds. */
		Timeout?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
	};
	'dwg.toWebp': {
		/** DWG or DWGX file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Set space type to convert. */
		SpaceToConvert?: 'default' | 'all' | 'model';
		/** Set custom layout name to convert by setting it name or index. This property overrides the SpaceToConvert property. */
		CustomSpaceToConvert?: string;
		/** Export AutoCAD layers. */
		ExportLayers?: boolean;
		/** Set output color space. */
		ColorSpace?: 'truecolors' | 'grayscale' | 'monochrome';
		/** Set output image resolution in dpi. */
		ImageResolution?: number;
		/** Control the use of text and graphics subsample antialiasing. The subsampling box size should be 8 bits for optimum text antialiasing, but smaller values can be used for faster rendering. */
		ImageAntialiasing?: number;
		/** Add alpha channel to image, setting pixels matching color to transparent. Values accepted are RGBA, CMYK hex string, color name or RGB format like this 255,255,255 (RED=255, GREEN=255, BLUE=255) or 255,255,255,150 with alpha chanel. */
		TransparentColor?: string;
		/** Set output image quality. */
		ImageQuality?: number;
		/** Conversion timeout in seconds. */
		Timeout?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
	};
	'dxf.toJpg': {
		/** DXF file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Set space type to convert. */
		SpaceToConvert?: 'default' | 'all' | 'model';
		/** Set custom layout name to convert by setting it name or index. This property overrides the SpaceToConvert property. */
		CustomSpaceToConvert?: string;
		/** Export AutoCAD layers. */
		ExportLayers?: boolean;
		/** Set output color space. */
		ColorSpace?: 'truecolors' | 'grayscale' | 'monochrome';
		/** Set output image resolution in dpi. */
		ImageResolution?: number;
		/** Image height in pixels. */
		ImageHeight?: number;
		/** Image width in pixels. */
		ImageWidth?: number;
		/** Set output image quality. */
		ImageQuality?: number;
		/** Conversion timeout in seconds. */
		Timeout?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
	};
	'dxf.toPdf': {
		/** DXF file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Set space type to convert. */
		SpaceToConvert?: 'default' | 'all' | 'model';
		/** Set custom layout name to convert by setting it name or index. This property overrides the SpaceToConvert property. */
		CustomSpaceToConvert?: string;
		/** Export AutoCAD layers. */
		ExportLayers?: boolean;
		/** The converted drawing is detected and adjusted to fit the current page size, with the possibility of changing the page orientation to accommodate the drawing. */
		AutoFit?: boolean;
		/** PDF page size. */
		PageSize?:
			| 'default'
			| 'a0'
			| 'a1'
			| 'a2'
			| 'a3'
			| 'a4'
			| 'a5'
			| 'a6'
			| 'a7'
			| 'a8'
			| 'a9'
			| 'b0'
			| 'b1'
			| 'b2'
			| 'b3'
			| 'b4'
			| 'b5'
			| 'letter'
			| 'legal'
			| 'ledger';
		/** Set PDF page orientation. The property will only work if the PageSize property is also set. */
		PageOrientation?: 'portrait' | 'landscape';
		/** Custom page height in millimeters (mm). This option override PageSize option. */
		PageHeight?: number;
		/** Custom page width in millimeters (mm). This option override PageSize option. */
		PageWidth?: number;
		/** Set output color space. */
		ColorSpace?: 'truecolors' | 'grayscale' | 'monochrome';
		/** Conversion timeout in seconds. */
		Timeout?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
	};
	'dxf.toPng': {
		/** DXF file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Set space type to convert. */
		SpaceToConvert?: 'default' | 'all' | 'model';
		/** Set custom layout name to convert by setting it name or index. This property overrides the SpaceToConvert property. */
		CustomSpaceToConvert?: string;
		/** Export AutoCAD layers. */
		ExportLayers?: boolean;
		/** Set output color space. */
		ColorSpace?: 'truecolors' | 'grayscale' | 'monochrome';
		/** Set output image resolution in dpi. */
		ImageResolution?: number;
		/** Image height in pixels. */
		ImageHeight?: number;
		/** Image width in pixels. */
		ImageWidth?: number;
		/** Applies a color to the transparent PDF background, thereby setting the background color of the generated images. You can specify a color name (e.g. `white` or `black`), or use color codes such as RGB (e.g. `255,0,0`) or HEX (e.g. `#FF0000`). To preserve transparency, set the property value to… */
		BackgroundColor?: string;
		/** Conversion timeout in seconds. */
		Timeout?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
	};
	'dxf.toSvg': {
		/** DXF file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Set space type to convert. */
		SpaceToConvert?: 'default' | 'all' | 'model';
		/** Set custom layout name to convert by setting it name or index. This property overrides the SpaceToConvert property. */
		CustomSpaceToConvert?: string;
		/** Export AutoCAD layers. */
		ExportLayers?: boolean;
		/** Image ViewBox height in pixels. */
		ImageHeight?: number;
		/** Image ViewBox width in pixels. */
		ImageWidth?: number;
		/** Set output color space. */
		ColorSpace?: 'truecolors' | 'grayscale' | 'monochrome';
		/** Conversion timeout in seconds. */
		Timeout?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
	};
	'dxf.toTiff': {
		/** DXF file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Set space type to convert. */
		SpaceToConvert?: 'default' | 'all' | 'model';
		/** Set custom layout name to convert by setting it name or index. This property overrides the SpaceToConvert property. */
		CustomSpaceToConvert?: string;
		/** Export AutoCAD layers. */
		ExportLayers?: boolean;
		/** Set output color space. */
		ColorSpace?: 'truecolors' | 'grayscale' | 'monochrome';
		/** Set output image resolution in dpi. */
		ImageResolution?: number;
		/** Image height in pixels. */
		ImageHeight?: number;
		/** Image width in pixels. */
		ImageWidth?: number;
		/** Create multi-page TIFF file. */
		MultiPage?: boolean;
		/** Conversion timeout in seconds. */
		Timeout?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
	};
	'dxf.toWebp': {
		/** DXF file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Set space type to convert. */
		SpaceToConvert?: 'default' | 'all' | 'model';
		/** Set custom layout name to convert by setting it name or index. This property overrides the SpaceToConvert property. */
		CustomSpaceToConvert?: string;
		/** Export AutoCAD layers. */
		ExportLayers?: boolean;
		/** Set output color space. */
		ColorSpace?: 'truecolors' | 'grayscale' | 'monochrome';
		/** Set output image resolution in dpi. */
		ImageResolution?: number;
		/** Control the use of text and graphics subsample antialiasing. The subsampling box size should be 8 bits for optimum text antialiasing, but smaller values can be used for faster rendering. */
		ImageAntialiasing?: number;
		/** Add alpha channel to image, setting pixels matching color to transparent. Values accepted are RGBA, CMYK hex string, color name or RGB format like this 255,255,255 (RED=255, GREEN=255, BLUE=255) or 255,255,255,150 with alpha chanel. */
		TransparentColor?: string;
		/** Set output image quality. */
		ImageQuality?: number;
		/** Conversion timeout in seconds. */
		Timeout?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
	};
	'email.extractAttachments': {
		/** EML or MSG file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Use the CID as the filename instead of the original when extracting email attachments. */
		UseCIDAsFileName?: boolean;
		/** When enabled, inline attachments such as embedded images, logos, and similar content are skipped during processing. Only non-inline attachments are included in the output. */
		IgnoreInlineAttachments?: boolean;
		/** Conversion timeout in seconds. */
		Timeout?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
	};
	'email.getMetadata': {
		/** EML or MSG file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** When enabled, inline attachments such as embedded images, logos, and similar content are skipped during processing. Only non-inline attachments are included in the output. */
		IgnoreInlineAttachments?: boolean;
		/** Conversion timeout in seconds. */
		Timeout?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
	};
	'eml.toJpg': {
		/** EML or MSG file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** This property controls the inclusion of email header in the PDF conversion process. When set to `true`, the converter will incorporate the email's header information, such as **From**, **To**, **Subject**, **Date**, etc., into the generated PDF file. When `TemplateFile` is set, this parameter… */
		ConvertHeader?: boolean;
		/** HTML or HTM file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. When not set, the built-in template is used (with or without the header table depending on `ConvertHeader`). When set, `ConvertHeader` has no effect… */
		TemplateFile?: FileInput;
		/** Format of the **Sent** date shown in the email header, as a .NET custom date and time format string. When not set, the date is printed in US style with a 12-hour clock. Common values: - `yyyy-MM-dd HH:mm` - ISO order, 24-hour time - `yyyy/MM/dd HH:mm` - year first with slashes - `dd.MM.yyyy… */
		DateTimeFormat?: string;
		/** UTC offset to show the **Sent** date in, for example `+01:00` or `-05:00`. Emails store the sent time with an offset, often UTC or the sender's own, so it can differ from the local time shown in a mail client. `default` keeps the offset stored in the email. The offset is fixed and does not… */
		TimeZoneOffset?:
			| 'default'
			| '-12:00'
			| '-11:00'
			| '-10:00'
			| '-09:30'
			| '-09:00'
			| '-08:00'
			| '-07:00'
			| '-06:00'
			| '-05:00'
			| '-04:00'
			| '-03:30'
			| '-03:00'
			| '-02:30'
			| '-02:00'
			| '-01:00'
			| '+00:00'
			| '+01:00'
			| '+02:00'
			| '+03:00'
			| '+03:30'
			| '+04:00'
			| '+04:30'
			| '+05:00'
			| '+05:30'
			| '+05:45'
			| '+06:00'
			| '+06:30'
			| '+07:00'
			| '+08:00'
			| '+08:45'
			| '+09:00'
			| '+09:30'
			| '+10:00'
			| '+10:30'
			| '+11:00'
			| '+12:00'
			| '+12:45'
			| '+13:00'
			| '+13:45'
			| '+14:00';
		/** Convert email attachments. */
		ConvertAttachments?: boolean;
		/** When enabled, attachment conversion errors are ignored and the email is still converted. This parameter is only used when `ConvertAttachments` is enabled. */
		IgnoreAttachmentErrors?: boolean;
		/** Merge email body with attachments during the conversion process. Only works when `ConvertAttachments` property enabled. */
		Merge?: boolean;
		/** Set output image resolution in dpi. */
		ImageResolution?: number;
		/** Image height in pixels. */
		ImageHeight?: number;
		/** Image width in pixels. */
		ImageWidth?: number;
		/** Set output image quality. */
		ImageQuality?: number;
		/** Conversion timeout in seconds. */
		Timeout?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
	};
	'eml.toPdf': {
		/** EML or MSG file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** This property controls the inclusion of email header in the PDF conversion process. When set to `true`, the converter will incorporate the email's header information, such as **From**, **To**, **Subject**, **Date**, etc., into the generated PDF file. When `TemplateFile` is set, this parameter… */
		ConvertHeader?: boolean;
		/** HTML or HTM file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. When not set, the built-in template is used (with or without the header table depending on `ConvertHeader`). When set, `ConvertHeader` has no effect… */
		TemplateFile?: FileInput;
		/** Format of the **Sent** date shown in the email header, as a .NET custom date and time format string. When not set, the date is printed in US style with a 12-hour clock. Common values: - `yyyy-MM-dd HH:mm` - ISO order, 24-hour time - `yyyy/MM/dd HH:mm` - year first with slashes - `dd.MM.yyyy… */
		DateTimeFormat?: string;
		/** UTC offset to show the **Sent** date in, for example `+01:00` or `-05:00`. Emails store the sent time with an offset, often UTC or the sender's own, so it can differ from the local time shown in a mail client. `default` keeps the offset stored in the email. The offset is fixed and does not… */
		TimeZoneOffset?:
			| 'default'
			| '-12:00'
			| '-11:00'
			| '-10:00'
			| '-09:30'
			| '-09:00'
			| '-08:00'
			| '-07:00'
			| '-06:00'
			| '-05:00'
			| '-04:00'
			| '-03:30'
			| '-03:00'
			| '-02:30'
			| '-02:00'
			| '-01:00'
			| '+00:00'
			| '+01:00'
			| '+02:00'
			| '+03:00'
			| '+03:30'
			| '+04:00'
			| '+04:30'
			| '+05:00'
			| '+05:30'
			| '+05:45'
			| '+06:00'
			| '+06:30'
			| '+07:00'
			| '+08:00'
			| '+08:45'
			| '+09:00'
			| '+09:30'
			| '+10:00'
			| '+10:30'
			| '+11:00'
			| '+12:00'
			| '+12:45'
			| '+13:00'
			| '+13:45'
			| '+14:00';
		/** Convert email attachments. */
		ConvertAttachments?: boolean;
		/** When enabled, attachment conversion errors are ignored and the email is still converted. This parameter is only used when `ConvertAttachments` is enabled. */
		IgnoreAttachmentErrors?: boolean;
		/** Merge email body with attachments during the conversion process. Only works when `ConvertAttachments` property enabled. */
		Merge?: boolean;
		/** PDF page orientation. */
		PageOrientation?: 'portrait' | 'landscape';
		/** PDF page size. */
		PageSize?:
			| 'a0'
			| 'a1'
			| 'a2'
			| 'a3'
			| 'a4'
			| 'a5'
			| 'a6'
			| 'a7'
			| 'a8'
			| 'a9'
			| 'b0'
			| 'b1'
			| 'b2'
			| 'b3'
			| 'b4'
			| 'b5'
			| 'letter'
			| 'legal'
			| 'ledger';
		/** Set the page top margin in millimeters (mm). */
		MarginTop?: number;
		/** Set the page right margin in millimeters (mm). */
		MarginRight?: number;
		/** Set the page bottom margin in millimeters (mm). */
		MarginBottom?: number;
		/** Set the page left margin in millimeters (mm). */
		MarginLeft?: number;
		/** Create PDF/A-1b compliant document. */
		Pdfa?: boolean;
		/** Conversion timeout in seconds. */
		Timeout?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
	};
	'eml.toPng': {
		/** EML or MSG file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** This property controls the inclusion of email header in the PDF conversion process. When set to `true`, the converter will incorporate the email's header information, such as **From**, **To**, **Subject**, **Date**, etc., into the generated PDF file. When `TemplateFile` is set, this parameter… */
		ConvertHeader?: boolean;
		/** HTML or HTM file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. When not set, the built-in template is used (with or without the header table depending on `ConvertHeader`). When set, `ConvertHeader` has no effect… */
		TemplateFile?: FileInput;
		/** Format of the **Sent** date shown in the email header, as a .NET custom date and time format string. When not set, the date is printed in US style with a 12-hour clock. Common values: - `yyyy-MM-dd HH:mm` - ISO order, 24-hour time - `yyyy/MM/dd HH:mm` - year first with slashes - `dd.MM.yyyy… */
		DateTimeFormat?: string;
		/** UTC offset to show the **Sent** date in, for example `+01:00` or `-05:00`. Emails store the sent time with an offset, often UTC or the sender's own, so it can differ from the local time shown in a mail client. `default` keeps the offset stored in the email. The offset is fixed and does not… */
		TimeZoneOffset?:
			| 'default'
			| '-12:00'
			| '-11:00'
			| '-10:00'
			| '-09:30'
			| '-09:00'
			| '-08:00'
			| '-07:00'
			| '-06:00'
			| '-05:00'
			| '-04:00'
			| '-03:30'
			| '-03:00'
			| '-02:30'
			| '-02:00'
			| '-01:00'
			| '+00:00'
			| '+01:00'
			| '+02:00'
			| '+03:00'
			| '+03:30'
			| '+04:00'
			| '+04:30'
			| '+05:00'
			| '+05:30'
			| '+05:45'
			| '+06:00'
			| '+06:30'
			| '+07:00'
			| '+08:00'
			| '+08:45'
			| '+09:00'
			| '+09:30'
			| '+10:00'
			| '+10:30'
			| '+11:00'
			| '+12:00'
			| '+12:45'
			| '+13:00'
			| '+13:45'
			| '+14:00';
		/** Convert email attachments. */
		ConvertAttachments?: boolean;
		/** When enabled, attachment conversion errors are ignored and the email is still converted. This parameter is only used when `ConvertAttachments` is enabled. */
		IgnoreAttachmentErrors?: boolean;
		/** Merge email body with attachments during the conversion process. Only works when `ConvertAttachments` property enabled. */
		Merge?: boolean;
		/** Set output image resolution in dpi. */
		ImageResolution?: number;
		/** Image height in pixels. */
		ImageHeight?: number;
		/** Image width in pixels. */
		ImageWidth?: number;
		/** Conversion timeout in seconds. */
		Timeout?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
	};
	'eml.toTiff': {
		/** EML or MSG file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** This property controls the inclusion of email header in the PDF conversion process. When set to `true`, the converter will incorporate the email's header information, such as **From**, **To**, **Subject**, **Date**, etc., into the generated PDF file. When `TemplateFile` is set, this parameter… */
		ConvertHeader?: boolean;
		/** HTML or HTM file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. When not set, the built-in template is used (with or without the header table depending on `ConvertHeader`). When set, `ConvertHeader` has no effect… */
		TemplateFile?: FileInput;
		/** Format of the **Sent** date shown in the email header, as a .NET custom date and time format string. When not set, the date is printed in US style with a 12-hour clock. Common values: - `yyyy-MM-dd HH:mm` - ISO order, 24-hour time - `yyyy/MM/dd HH:mm` - year first with slashes - `dd.MM.yyyy… */
		DateTimeFormat?: string;
		/** UTC offset to show the **Sent** date in, for example `+01:00` or `-05:00`. Emails store the sent time with an offset, often UTC or the sender's own, so it can differ from the local time shown in a mail client. `default` keeps the offset stored in the email. The offset is fixed and does not… */
		TimeZoneOffset?:
			| 'default'
			| '-12:00'
			| '-11:00'
			| '-10:00'
			| '-09:30'
			| '-09:00'
			| '-08:00'
			| '-07:00'
			| '-06:00'
			| '-05:00'
			| '-04:00'
			| '-03:30'
			| '-03:00'
			| '-02:30'
			| '-02:00'
			| '-01:00'
			| '+00:00'
			| '+01:00'
			| '+02:00'
			| '+03:00'
			| '+03:30'
			| '+04:00'
			| '+04:30'
			| '+05:00'
			| '+05:30'
			| '+05:45'
			| '+06:00'
			| '+06:30'
			| '+07:00'
			| '+08:00'
			| '+08:45'
			| '+09:00'
			| '+09:30'
			| '+10:00'
			| '+10:30'
			| '+11:00'
			| '+12:00'
			| '+12:45'
			| '+13:00'
			| '+13:45'
			| '+14:00';
		/** Convert email attachments. */
		ConvertAttachments?: boolean;
		/** When enabled, attachment conversion errors are ignored and the email is still converted. This parameter is only used when `ConvertAttachments` is enabled. */
		IgnoreAttachmentErrors?: boolean;
		/** Merge email body with attachments during the conversion process. Only works when `ConvertAttachments` property enabled. */
		Merge?: boolean;
		/** Set output image resolution in dpi. */
		ImageResolution?: number;
		/** Image height in pixels. */
		ImageHeight?: number;
		/** Image width in pixels. */
		ImageWidth?: number;
		/** Create multi-page TIFF file. */
		MultiPage?: boolean;
		/** Conversion timeout in seconds. */
		Timeout?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
	};
	'eml.toWebp': {
		/** EML or MSG file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** This property controls the inclusion of email header in the PDF conversion process. When set to `true`, the converter will incorporate the email's header information, such as **From**, **To**, **Subject**, **Date**, etc., into the generated PDF file. When `TemplateFile` is set, this parameter… */
		ConvertHeader?: boolean;
		/** HTML or HTM file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. When not set, the built-in template is used (with or without the header table depending on `ConvertHeader`). When set, `ConvertHeader` has no effect… */
		TemplateFile?: FileInput;
		/** Format of the **Sent** date shown in the email header, as a .NET custom date and time format string. When not set, the date is printed in US style with a 12-hour clock. Common values: - `yyyy-MM-dd HH:mm` - ISO order, 24-hour time - `yyyy/MM/dd HH:mm` - year first with slashes - `dd.MM.yyyy… */
		DateTimeFormat?: string;
		/** UTC offset to show the **Sent** date in, for example `+01:00` or `-05:00`. Emails store the sent time with an offset, often UTC or the sender's own, so it can differ from the local time shown in a mail client. `default` keeps the offset stored in the email. The offset is fixed and does not… */
		TimeZoneOffset?:
			| 'default'
			| '-12:00'
			| '-11:00'
			| '-10:00'
			| '-09:30'
			| '-09:00'
			| '-08:00'
			| '-07:00'
			| '-06:00'
			| '-05:00'
			| '-04:00'
			| '-03:30'
			| '-03:00'
			| '-02:30'
			| '-02:00'
			| '-01:00'
			| '+00:00'
			| '+01:00'
			| '+02:00'
			| '+03:00'
			| '+03:30'
			| '+04:00'
			| '+04:30'
			| '+05:00'
			| '+05:30'
			| '+05:45'
			| '+06:00'
			| '+06:30'
			| '+07:00'
			| '+08:00'
			| '+08:45'
			| '+09:00'
			| '+09:30'
			| '+10:00'
			| '+10:30'
			| '+11:00'
			| '+12:00'
			| '+12:45'
			| '+13:00'
			| '+13:45'
			| '+14:00';
		/** Convert email attachments. */
		ConvertAttachments?: boolean;
		/** When enabled, attachment conversion errors are ignored and the email is still converted. This parameter is only used when `ConvertAttachments` is enabled. */
		IgnoreAttachmentErrors?: boolean;
		/** Merge email body with attachments during the conversion process. Only works when `ConvertAttachments` property enabled. */
		Merge?: boolean;
		/** Set output image resolution in dpi. */
		ImageResolution?: number;
		/** Image height in pixels. */
		ImageHeight?: number;
		/** Image width in pixels. */
		ImageWidth?: number;
		/** Set output image quality. */
		ImageQuality?: number;
		/** Conversion timeout in seconds. */
		Timeout?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
	};
	'eps.toJpg': {
		/** EPS file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Set output image quality. */
		ImageQuality?: number;
		/** Set output image horizontal resolution in dpi. */
		ImageResolutionH?: number;
		/** Set output image vertical resolution in dpi. */
		ImageResolutionV?: number;
		/** Image height in pixels. */
		ImageHeight?: number;
		/** Image width in pixels. */
		ImageWidth?: number;
		/** Conversion timeout in seconds. */
		Timeout?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
	};
	'eps.toPdf': {
		/** EPS file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Set PDF version. */
		PdfVersion?: '1.2' | '1.3' | '1.4' | '1.5' | '1.6' | '1.7' | '1.8' | '2.0';
		/** Set PDF resolution. */
		PdfResolution?: number;
		/** Provide a value to customize the PDF title. Otherwise, the default document title will be used. Use single quotes and a space (' ') to remove the title. */
		PdfTitle?: string;
		/** Provide a value to customize the PDF subject. Otherwise, the default document subject will be used. Use single quotes and a space (' ') to remove the subject. */
		PdfSubject?: string;
		/** Provide a value to customize the PDF author. Otherwise, the default document author will be used. Use single quotes and a space (' ') to remove the author. */
		PdfAuthor?: string;
		/** Provide a value to customize the PDF keywords. Otherwise, the default document keywords will be used. Use single quotes and a space (' ') to remove the keywords. */
		PdfKeywords?: string;
		/** Set the page number at which the PDF document should open. */
		OpenPage?: number;
		/** Embed fonts in PDF. */
		EmbedFonts?: boolean;
		/** Include in the output PDF document only the font characters that are used in the original document. */
		SubsetFonts?: boolean;
		/** Sets the Subset Fonts threshold. If the percentage of used characters, compared with total characters of the particular font, exceeds this threshold, the entire font is embedded. */
		SubsetFontsThreshold?: number;
		/** Set the default zoom percentage for when you open PDF files . */
		OpenZoom?:
			| 'Default'
			| 'ActualSize'
			| 'FitPage'
			| 'FitWidth'
			| 'FitHeight'
			| 'FitVisible'
			| '25'
			| '50'
			| '75'
			| '100'
			| '125'
			| '150'
			| '200'
			| '400'
			| '800'
			| '1600'
			| '2400'
			| '3200'
			| '6400';
		/** Set PDF color space. */
		ColorSpace?: 'Default' | 'RGB' | 'CMYK' | 'Gray';
		/** Conversion timeout in seconds. */
		Timeout?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
	};
	'eps.toPng': {
		/** EPS file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Set output image horizontal resolution in dpi. */
		ImageResolutionH?: number;
		/** Set output image vertical resolution in dpi. */
		ImageResolutionV?: number;
		/** Image height in pixels. */
		ImageHeight?: number;
		/** Image width in pixels. */
		ImageWidth?: number;
		/** Conversion timeout in seconds. */
		Timeout?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
	};
	'eps.toTiff': {
		/** EPS file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Set output image quality. */
		ImageQuality?: number;
		/** Set output image horizontal resolution in dpi. */
		ImageResolutionH?: number;
		/** Set output image vertical resolution in dpi. */
		ImageResolutionV?: number;
		/** Image height in pixels. */
		ImageHeight?: number;
		/** Image width in pixels. */
		ImageWidth?: number;
		/** Create multi-page TIFF file. */
		MultiPage?: boolean;
		/** Conversion timeout in seconds. */
		Timeout?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
	};
	'epub.toJpg': {
		/** EPUB file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Set output image resolution in dpi. */
		ImageResolution?: number;
		/** Image height in pixels. */
		ImageHeight?: number;
		/** Image width in pixels. */
		ImageWidth?: number;
		/** Set output image quality. */
		ImageQuality?: number;
		/** Conversion timeout in seconds. */
		Timeout?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
	};
	'epub.toPdf': {
		/** EPUB file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Base font size in points (pt). All text is scaled relative to this value. */
		BaseFontSize?: number;
		/** PDF page size. */
		PageSize?:
			| 'a0'
			| 'a1'
			| 'a2'
			| 'a3'
			| 'a4'
			| 'a5'
			| 'a6'
			| 'b0'
			| 'b1'
			| 'b2'
			| 'b3'
			| 'b4'
			| 'b5'
			| 'b6'
			| 'letter'
			| 'legal';
		/** Sets the left margin in points (pt) for text on the PDF page. */
		MarginLeft?: number;
		/** Sets the right margin in points (pt) for text on the PDF page. */
		MarginRight?: number;
		/** Sets the top margin in points (pt) for text on the PDF page. */
		MarginTop?: number;
		/** Sets the bottom margin in points (pt) for text on the PDF page. */
		MarginBottom?: number;
		/** Conversion timeout in seconds. */
		Timeout?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
	};
	'epub.toPng': {
		/** EPUB file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Set output image resolution in dpi. */
		ImageResolution?: number;
		/** Image height in pixels. */
		ImageHeight?: number;
		/** Image width in pixels. */
		ImageWidth?: number;
		/** Conversion timeout in seconds. */
		Timeout?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
	};
	'epub.toTiff': {
		/** EPUB file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Set output image resolution in dpi. */
		ImageResolution?: number;
		/** Image height in pixels. */
		ImageHeight?: number;
		/** Image width in pixels. */
		ImageWidth?: number;
		/** Create multi-page TIFF file. */
		MultiPage?: boolean;
		/** Conversion timeout in seconds. */
		Timeout?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
	};
	'epub.toWebp': {
		/** EPUB file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Set output image resolution in dpi. */
		ImageResolution?: number;
		/** Image height in pixels. */
		ImageHeight?: number;
		/** Image width in pixels. */
		ImageWidth?: number;
		/** Set output image quality. */
		ImageQuality?: number;
		/** Conversion timeout in seconds. */
		Timeout?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
	};
	'facturx.toPeppol': {
		/** XML or PDF file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Sets the password to open protected documents. */
		Password?: string;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
		/** Conversion timeout in seconds. */
		Timeout?: number;
	};
	'files.delete': {
		/** File ID */
		fileId: ConvertapiFileIdInput;
	};
	'files.download': {
		/** File ID */
		fileId: ConvertapiFileIdInput;
		/** - `attachment` - download a file - `inline` - view file in a web browser */
		download?: 'attachment' | 'inline';
	};
	'files.toMd': {
		/** DOC, DOCX, PDF, HTML, HTM, XLS, XLSX, PPT or PPTX file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Sets the password to open protected documents. */
		Password?: string;
		/** Set page range or individual pages to convert. Example 1-10 or 1,2,5. */
		PageRange?: string;
		/** Controls how images are handled in the resulting Markdown. `Embed` produces a self-contained document with images embedded as base64 data URIs. `Extract` saves images as separate files referenced by relative links, the result is a zip archive with the Markdown and image files, or a plain… */
		Images?: 'embed' | 'extract' | 'remove' | 'describe';
		/** The character used to mark bullet list items. Markdown allows a hyphen, an asterisk or a plus sign, all three are rendered the same. */
		ListBulletChar?: '-' | '*' | '+';
		/** Detect headings by font size in documents that use direct formatting instead of named heading styles, for example documents recreated from PDF. Documents with real heading styles are unaffected. */
		DetectHeadings?: boolean;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
		/** Conversion timeout in seconds. */
		Timeout?: number;
	};
	'files.toPdf': {
		/** BMP, CSV, DJVU, DOC, DOCX, DOT, DOTX, DWF, DWFX, DWG, DXF, EML, EPS, EPUB, GIF, HEIC, HEIF, HTM, HTML, ICO, JFIF, JPG, JPEG, KEY, LOG, MD, MOBI, MSG, NUMBERS, ODC, ODF, ODG, ODP, ODS, ODT, PAGES, PNG, POTX, PPS, PPSX, PPT, PPTX, PRN, PS, PSD, PUB, RTF, SVG, TIF, TIFF, TXT, VSD, VSDX, WEBP, WPD,… */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Conversion timeout in seconds. */
		Timeout?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
	};
	'files.toZip': {
		/** DOCX, DOC, DOT, DOTX, WPD, RTF, LOG, CSV, XLS, XLSB, XLSX, XLT, XLTX, XML, JSON, POTX, PPS, PPSX, PPT, PPTX, VSD, VST, VSDX, VSTX, VDX, PUB, DWF, DWFX, DWG, DWGX, DXF, ODC, ODF, ODG, ODM, ODP, ODS, ODT, OTG, OTS, SXW, JPG, JPEG, TIF, TIFF, PNG, BMP, GIF, FAX, ICO, HEIC, HEIF, WEBP, SVG, PSD,… */
		Files: Array<FileInput>;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Set compression level. */
		CompressionLevel?: 'Optimal' | 'Medium' | 'Fastest' | 'NoCompression';
		/** Sets the password to protect archive. */
		Password?: string;
		/** Conversion timeout in seconds. */
		Timeout?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
	};
	'files.upload': {
		/** File name. Required if the header field `content-disposition` is not set. */
		filename?: string;
		/** Custom ID for the file that is uploaded. Lowercase alphanumeric character string. */
		fileId?: ConvertapiFileIdInput;
		/** Remote file URL. The URL of the file you want to upload and store on the ConvertAPI file server. If the file is accessible by the URL, it can be uploaded directly from its location by passing the URL instead of the file itself. */
		url?: string;
		/** Remote file request header field name (used exclusively in conjunction with the `url` parameter). */
		headername?: string;
		/** Remote file request header field value (used exclusively in conjunction with the `url` and `headername` parameters). */
		headervalue?: string;
		/** The file to store: a public URL, or {base64, filename} file content. To store a remote file without downloading it first, leave this out and set `url`. */
		file?: FileInput;
	};
	'gif.toGif': {
		/** GIF files. Each is a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		Files: Array<FileInput>;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Set output image resolution in dpi. */
		ImageResolution?: number;
		/** Scale the output image. If ScaleImage is False output document will be stripped to ImageHeight / ImageWidth, if ScalePage is True output document will be scaled to ImageHeight / ImageWidth. */
		ScaleImage?: boolean;
		/** If set to true, the barcode will be generated using recommended proportions based on the larger dimension. */
		ScaleProportions?: boolean;
		/** Scaling only if the input image is larger than the output. */
		ScaleIfLarger?: boolean;
		/** Image height in pixels. */
		ImageHeight?: number;
		/** Image width in pixels. */
		ImageWidth?: number;
		/** Specifies whether the image parser should use image interpolation. Enabling image interpolation will result in higher quality for scaled images at the expense of speed. */
		ImageInterpolation?: boolean;
		/** Read animation values AnimationIterations and AnimationDelay from GIF file. Only works if GIF file is added to file list. */
		PersistAnimation?: boolean;
		/** Delay time, in 1/100 of a second, before displaying the next frame in an animated sequence. Default is 100 (1 second). */
		AnimationDelay?: number;
		/** Set the number of iterations to loop an animation. Zero is infinity. */
		AnimationIterations?: number;
		/** Conversion timeout in seconds. */
		Timeout?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
	};
	'gif.toJpg': {
		/** GIF file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Set output image resolution in dpi. */
		ImageResolution?: number;
		/** Scale the output image. If ScaleImage is False output document will be stripped to ImageHeight / ImageWidth, if ScalePage is True output document will be scaled to ImageHeight / ImageWidth. */
		ScaleImage?: boolean;
		/** If set to true, the barcode will be generated using recommended proportions based on the larger dimension. */
		ScaleProportions?: boolean;
		/** Scaling only if the input image is larger than the output. */
		ScaleIfLarger?: boolean;
		/** Image height in pixels. */
		ImageHeight?: number;
		/** Image width in pixels. */
		ImageWidth?: number;
		/** Specifies whether the image parser should use image interpolation. Enabling image interpolation will result in higher quality for scaled images at the expense of speed. */
		ImageInterpolation?: boolean;
		/** Set a color on the alpha (transparent) channel. Values accepted are RGBA or CMYK hex string, color name or RGB format like this 255,255,255 (RED=255, GREEN=255, BLUE=255). */
		AlphaColor?: string;
		/** Set image color space. */
		ColorSpace?: 'default' | 'rgb' | 'srgb' | 'cmyk' | 'gray';
		/** Set output image quality. */
		ImageQuality?: number;
		/** Conversion timeout in seconds. */
		Timeout?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
	};
	'gif.toPdf': {
		/** GIF file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Rotate the image by a specified degree. For automatic rotation using EXIF data in TIFF and JPEG images, leave this property empty. */
		Rotate?: number;
		/** Set image color space. */
		ColorSpace?: 'default' | 'rgb' | 'srgb' | 'cmyk' | 'gray';
		/** Set image color profile. Some profiles will override the ColorSpace property. */
		ColorProfile?: 'default' | 'isocoatedv2';
		/** Set the page horizontal margin in millimeters (mm). */
		MarginHorizontal?: number;
		/** Set the page vertical margin in millimeters (mm). */
		MarginVertical?: number;
		/** The property scales each image to fit a given page size. */
		PageSize?:
			| 'default'
			| 'a0'
			| 'a1'
			| 'a2'
			| 'a3'
			| 'a4'
			| 'a5'
			| 'a6'
			| 'a7'
			| 'a8'
			| 'a9'
			| 'a10'
			| 'letter'
			| 'legal';
		/** Set page orientation. Works only with the PageSize property when it is set to a value other than the Image size. */
		PageOrientation?: 'default' | 'portrait' | 'landscape';
		/** Create PDF/A-1b compliant document. */
		Pdfa?: boolean;
		/** Conversion timeout in seconds. */
		Timeout?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
	};
	'gif.toPng': {
		/** GIF file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Set output image resolution in dpi. */
		ImageResolution?: number;
		/** Scale the output image. If ScaleImage is False output document will be stripped to ImageHeight / ImageWidth, if ScalePage is True output document will be scaled to ImageHeight / ImageWidth. */
		ScaleImage?: boolean;
		/** If set to true, the barcode will be generated using recommended proportions based on the larger dimension. */
		ScaleProportions?: boolean;
		/** Scaling only if the input image is larger than the output. */
		ScaleIfLarger?: boolean;
		/** Image height in pixels. */
		ImageHeight?: number;
		/** Image width in pixels. */
		ImageWidth?: number;
		/** Specifies whether the image parser should use image interpolation. Enabling image interpolation will result in higher quality for scaled images at the expense of speed. */
		ImageInterpolation?: boolean;
		/** Add alpha channel to image, setting pixels matching color to transparent. Values accepted are RGBA, CMYK hex string, color name or RGB format like this 255,255,255 (RED=255, GREEN=255, BLUE=255) or 255,255,255,150 with alpha chanel. */
		TransparentColor?: string;
		/** Conversion timeout in seconds. */
		Timeout?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
	};
	'gif.toPnm': {
		/** GIF file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Set output image resolution in dpi. */
		ImageResolution?: number;
		/** Scale the output image. If ScaleImage is False output document will be stripped to ImageHeight / ImageWidth, if ScalePage is True output document will be scaled to ImageHeight / ImageWidth. */
		ScaleImage?: boolean;
		/** If set to true, the barcode will be generated using recommended proportions based on the larger dimension. */
		ScaleProportions?: boolean;
		/** Scaling only if the input image is larger than the output. */
		ScaleIfLarger?: boolean;
		/** Image height in pixels. */
		ImageHeight?: number;
		/** Image width in pixels. */
		ImageWidth?: number;
		/** Specifies whether the image parser should use image interpolation. Enabling image interpolation will result in higher quality for scaled images at the expense of speed. */
		ImageInterpolation?: boolean;
		/** Conversion timeout in seconds. */
		Timeout?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
	};
	'gif.toSvg': {
		/** GIF file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Choose a vectorization preset with general tracing settings suited for different image types. When a preset is selected, all converter options except `ColorMode` are ignored. Presets provide ready-made configurations for producing consistent and balanced SVG results. */
		Preset?:
			| 'none'
			| 'detailed'
			| 'crisp'
			| 'graphic'
			| 'illustration'
			| 'noisyScan';
		/** Determines whether the image is traced in black-and-white or in full color. */
		ColorMode?: 'color' | 'bw';
		/** Defines how color regions are arranged in the output SVG-either as cut-out layers or stacked overlays. */
		Layering?: 'cutout' | 'stacked';
		/** Removes small isolated regions during tracing. */
		FilterSpeckle?: number;
		/** Sets the quantization level for color reduction. */
		ColorPrecision?: number;
		/** Controls how gradient transitions are divided into color steps. */
		GradientStep?: number;
		/** Defines how shapes are approximated during tracing. The `Pixel` mode follows exact pixel boundaries with minimal smoothing, `Polygon` forms straight-edged paths with sharp corners, and `Spline` generates smooth, continuous curves for more natural shapes. */
		CurveMode?: 'pixel' | 'polygon' | 'spline';
		/** Determines sensitivity for detecting corners versus smooth curves. Effective only when `CurveMode` is set to **Spline**. */
		CornerThreshold?: number;
		/** Sets the average length of path segments. Effective only when `CurveMode` is set to **Spline**. */
		SegmentLength?: number;
		/** Defines the threshold for merging adjacent short path segments into longer ones. Effective only when `CurveMode` is set to **Spline**. */
		SpliceThreshold?: number;
		/** Image height in pixels. */
		ImageHeight?: number;
		/** Image width in pixels. */
		ImageWidth?: number;
		/** Conversion timeout in seconds. */
		Timeout?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
	};
	'gif.toTiff': {
		/** GIF file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Set output image resolution in dpi. */
		ImageResolution?: number;
		/** Scale the output image. If ScaleImage is False output document will be stripped to ImageHeight / ImageWidth, if ScalePage is True output document will be scaled to ImageHeight / ImageWidth. */
		ScaleImage?: boolean;
		/** If set to true, the barcode will be generated using recommended proportions based on the larger dimension. */
		ScaleProportions?: boolean;
		/** Scaling only if the input image is larger than the output. */
		ScaleIfLarger?: boolean;
		/** Image height in pixels. */
		ImageHeight?: number;
		/** Image width in pixels. */
		ImageWidth?: number;
		/** Specifies whether the image parser should use image interpolation. Enabling image interpolation will result in higher quality for scaled images at the expense of speed. */
		ImageInterpolation?: boolean;
		/** Create multi-page TIFF file. */
		MultiPage?: boolean;
		/** Set output image quality. */
		ImageQuality?: number;
		/** Conversion timeout in seconds. */
		Timeout?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
	};
	'gif.toWebp': {
		/** GIF file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Set output image resolution in dpi. */
		ImageResolution?: number;
		/** Scale the output image. If ScaleImage is False output document will be stripped to ImageHeight / ImageWidth, if ScalePage is True output document will be scaled to ImageHeight / ImageWidth. */
		ScaleImage?: boolean;
		/** If set to true, the barcode will be generated using recommended proportions based on the larger dimension. */
		ScaleProportions?: boolean;
		/** Scaling only if the input image is larger than the output. */
		ScaleIfLarger?: boolean;
		/** Image height in pixels. */
		ImageHeight?: number;
		/** Image width in pixels. */
		ImageWidth?: number;
		/** Specifies whether the image parser should use image interpolation. Enabling image interpolation will result in higher quality for scaled images at the expense of speed. */
		ImageInterpolation?: boolean;
		/** Set image color space. */
		ColorSpace?: 'default' | 'rgb' | 'srgb' | 'cmyk' | 'gray';
		/** Set output image quality. */
		ImageQuality?: number;
		/** Conversion timeout in seconds. */
		Timeout?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
	};
	'heic.toJpg': {
		/** HEIC file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Set output image resolution in dpi. */
		ImageResolution?: number;
		/** Scale the output image. If ScaleImage is False output document will be stripped to ImageHeight / ImageWidth, if ScalePage is True output document will be scaled to ImageHeight / ImageWidth. */
		ScaleImage?: boolean;
		/** If set to true, the barcode will be generated using recommended proportions based on the larger dimension. */
		ScaleProportions?: boolean;
		/** Scaling only if the input image is larger than the output. */
		ScaleIfLarger?: boolean;
		/** Image height in pixels. */
		ImageHeight?: number;
		/** Image width in pixels. */
		ImageWidth?: number;
		/** Specifies whether the image parser should use image interpolation. Enabling image interpolation will result in higher quality for scaled images at the expense of speed. */
		ImageInterpolation?: boolean;
		/** Set a color on the alpha (transparent) channel. Values accepted are RGBA or CMYK hex string, color name or RGB format like this 255,255,255 (RED=255, GREEN=255, BLUE=255). */
		AlphaColor?: string;
		/** Set image color space. */
		ColorSpace?: 'default' | 'rgb' | 'srgb' | 'cmyk' | 'gray';
		/** Set output image quality. */
		ImageQuality?: number;
		/** Conversion timeout in seconds. */
		Timeout?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
	};
	'heic.toJxl': {
		/** HEIC file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Set output image resolution in dpi. */
		ImageResolution?: number;
		/** Scale the output image. If ScaleImage is False output document will be stripped to ImageHeight / ImageWidth, if ScalePage is True output document will be scaled to ImageHeight / ImageWidth. */
		ScaleImage?: boolean;
		/** If set to true, the barcode will be generated using recommended proportions based on the larger dimension. */
		ScaleProportions?: boolean;
		/** Scaling only if the input image is larger than the output. */
		ScaleIfLarger?: boolean;
		/** Image height in pixels. */
		ImageHeight?: number;
		/** Image width in pixels. */
		ImageWidth?: number;
		/** Specifies whether the image parser should use image interpolation. Enabling image interpolation will result in higher quality for scaled images at the expense of speed. */
		ImageInterpolation?: boolean;
		/** Set image color space. */
		ColorSpace?: 'default' | 'rgb' | 'srgb' | 'cmyk' | 'gray';
		/** Set output image quality. */
		ImageQuality?: number;
		/** Conversion timeout in seconds. */
		Timeout?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
	};
	'heic.toPdf': {
		/** HEIC file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Rotate the image by a specified degree. For automatic rotation using EXIF data in TIFF and JPEG images, leave this property empty. */
		Rotate?: number;
		/** Set image color space. */
		ColorSpace?: 'default' | 'rgb' | 'srgb' | 'cmyk' | 'gray';
		/** Set image color profile. Some profiles will override the ColorSpace property. */
		ColorProfile?: 'default' | 'isocoatedv2';
		/** Set the page horizontal margin in millimeters (mm). */
		MarginHorizontal?: number;
		/** Set the page vertical margin in millimeters (mm). */
		MarginVertical?: number;
		/** The property scales each image to fit a given page size. */
		PageSize?:
			| 'default'
			| 'a0'
			| 'a1'
			| 'a2'
			| 'a3'
			| 'a4'
			| 'a5'
			| 'a6'
			| 'a7'
			| 'a8'
			| 'a9'
			| 'a10'
			| 'letter'
			| 'legal';
		/** Set page orientation. Works only with the PageSize property when it is set to a value other than the Image size. */
		PageOrientation?: 'default' | 'portrait' | 'landscape';
		/** Create PDF/A-1b compliant document. */
		Pdfa?: boolean;
		/** Conversion timeout in seconds. */
		Timeout?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
	};
	'heic.toPng': {
		/** HEIC file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Set output image resolution in dpi. */
		ImageResolution?: number;
		/** Scale the output image. If ScaleImage is False output document will be stripped to ImageHeight / ImageWidth, if ScalePage is True output document will be scaled to ImageHeight / ImageWidth. */
		ScaleImage?: boolean;
		/** If set to true, the barcode will be generated using recommended proportions based on the larger dimension. */
		ScaleProportions?: boolean;
		/** Scaling only if the input image is larger than the output. */
		ScaleIfLarger?: boolean;
		/** Image height in pixels. */
		ImageHeight?: number;
		/** Image width in pixels. */
		ImageWidth?: number;
		/** Specifies whether the image parser should use image interpolation. Enabling image interpolation will result in higher quality for scaled images at the expense of speed. */
		ImageInterpolation?: boolean;
		/** Add alpha channel to image, setting pixels matching color to transparent. Values accepted are RGBA, CMYK hex string, color name or RGB format like this 255,255,255 (RED=255, GREEN=255, BLUE=255) or 255,255,255,150 with alpha chanel. */
		TransparentColor?: string;
		/** Conversion timeout in seconds. */
		Timeout?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
	};
	'heic.toPnm': {
		/** HEIC file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Set output image resolution in dpi. */
		ImageResolution?: number;
		/** Scale the output image. If ScaleImage is False output document will be stripped to ImageHeight / ImageWidth, if ScalePage is True output document will be scaled to ImageHeight / ImageWidth. */
		ScaleImage?: boolean;
		/** If set to true, the barcode will be generated using recommended proportions based on the larger dimension. */
		ScaleProportions?: boolean;
		/** Scaling only if the input image is larger than the output. */
		ScaleIfLarger?: boolean;
		/** Image height in pixels. */
		ImageHeight?: number;
		/** Image width in pixels. */
		ImageWidth?: number;
		/** Specifies whether the image parser should use image interpolation. Enabling image interpolation will result in higher quality for scaled images at the expense of speed. */
		ImageInterpolation?: boolean;
		/** Conversion timeout in seconds. */
		Timeout?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
	};
	'heic.toSvg': {
		/** HEIC file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Set output image resolution in dpi. */
		ImageResolution?: number;
		/** Scale the output image. If ScaleImage is False output document will be stripped to ImageHeight / ImageWidth, if ScalePage is True output document will be scaled to ImageHeight / ImageWidth. */
		ScaleImage?: boolean;
		/** If set to true, the barcode will be generated using recommended proportions based on the larger dimension. */
		ScaleProportions?: boolean;
		/** Scaling only if the input image is larger than the output. */
		ScaleIfLarger?: boolean;
		/** Image height in pixels. */
		ImageHeight?: number;
		/** Image width in pixels. */
		ImageWidth?: number;
		/** Specifies whether the image parser should use image interpolation. Enabling image interpolation will result in higher quality for scaled images at the expense of speed. */
		ImageInterpolation?: boolean;
		/** Set image color space. */
		ColorSpace?: 'default' | 'rgb' | 'srgb' | 'cmyk' | 'gray';
		/** Set output image quality. */
		ImageQuality?: number;
		/** Conversion timeout in seconds. */
		Timeout?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
	};
	'heic.toTiff': {
		/** HEIC file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Set output image resolution in dpi. */
		ImageResolution?: number;
		/** Scale the output image. If ScaleImage is False output document will be stripped to ImageHeight / ImageWidth, if ScalePage is True output document will be scaled to ImageHeight / ImageWidth. */
		ScaleImage?: boolean;
		/** If set to true, the barcode will be generated using recommended proportions based on the larger dimension. */
		ScaleProportions?: boolean;
		/** Scaling only if the input image is larger than the output. */
		ScaleIfLarger?: boolean;
		/** Image height in pixels. */
		ImageHeight?: number;
		/** Image width in pixels. */
		ImageWidth?: number;
		/** Specifies whether the image parser should use image interpolation. Enabling image interpolation will result in higher quality for scaled images at the expense of speed. */
		ImageInterpolation?: boolean;
		/** Create multi-page TIFF file. */
		MultiPage?: boolean;
		/** Set output image quality. */
		ImageQuality?: number;
		/** Conversion timeout in seconds. */
		Timeout?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
	};
	'heic.toWebp': {
		/** HEIC file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Set output image resolution in dpi. */
		ImageResolution?: number;
		/** Scale the output image. If ScaleImage is False output document will be stripped to ImageHeight / ImageWidth, if ScalePage is True output document will be scaled to ImageHeight / ImageWidth. */
		ScaleImage?: boolean;
		/** If set to true, the barcode will be generated using recommended proportions based on the larger dimension. */
		ScaleProportions?: boolean;
		/** Scaling only if the input image is larger than the output. */
		ScaleIfLarger?: boolean;
		/** Image height in pixels. */
		ImageHeight?: number;
		/** Image width in pixels. */
		ImageWidth?: number;
		/** Specifies whether the image parser should use image interpolation. Enabling image interpolation will result in higher quality for scaled images at the expense of speed. */
		ImageInterpolation?: boolean;
		/** Set image color space. */
		ColorSpace?: 'default' | 'rgb' | 'srgb' | 'cmyk' | 'gray';
		/** Set output image quality. */
		ImageQuality?: number;
		/** Conversion timeout in seconds. */
		Timeout?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
	};
	'heif.toJpg': {
		/** HEIF file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Set output image resolution in dpi. */
		ImageResolution?: number;
		/** Scale the output image. If ScaleImage is False output document will be stripped to ImageHeight / ImageWidth, if ScalePage is True output document will be scaled to ImageHeight / ImageWidth. */
		ScaleImage?: boolean;
		/** If set to true, the barcode will be generated using recommended proportions based on the larger dimension. */
		ScaleProportions?: boolean;
		/** Scaling only if the input image is larger than the output. */
		ScaleIfLarger?: boolean;
		/** Image height in pixels. */
		ImageHeight?: number;
		/** Image width in pixels. */
		ImageWidth?: number;
		/** Specifies whether the image parser should use image interpolation. Enabling image interpolation will result in higher quality for scaled images at the expense of speed. */
		ImageInterpolation?: boolean;
		/** Set a color on the alpha (transparent) channel. Values accepted are RGBA or CMYK hex string, color name or RGB format like this 255,255,255 (RED=255, GREEN=255, BLUE=255). */
		AlphaColor?: string;
		/** Set image color space. */
		ColorSpace?: 'default' | 'rgb' | 'srgb' | 'cmyk' | 'gray';
		/** Set output image quality. */
		ImageQuality?: number;
		/** Conversion timeout in seconds. */
		Timeout?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
	};
	'heif.toPdf': {
		/** HEIF file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Rotate the image by a specified degree. For automatic rotation using EXIF data in TIFF and JPEG images, leave this property empty. */
		Rotate?: number;
		/** Set image color space. */
		ColorSpace?: 'default' | 'rgb' | 'srgb' | 'cmyk' | 'gray';
		/** Set image color profile. Some profiles will override the ColorSpace property. */
		ColorProfile?: 'default' | 'isocoatedv2';
		/** Set the page horizontal margin in millimeters (mm). */
		MarginHorizontal?: number;
		/** Set the page vertical margin in millimeters (mm). */
		MarginVertical?: number;
		/** The property scales each image to fit a given page size. */
		PageSize?:
			| 'default'
			| 'a0'
			| 'a1'
			| 'a2'
			| 'a3'
			| 'a4'
			| 'a5'
			| 'a6'
			| 'a7'
			| 'a8'
			| 'a9'
			| 'a10'
			| 'letter'
			| 'legal';
		/** Set page orientation. Works only with the PageSize property when it is set to a value other than the Image size. */
		PageOrientation?: 'default' | 'portrait' | 'landscape';
		/** Create PDF/A-1b compliant document. */
		Pdfa?: boolean;
		/** Conversion timeout in seconds. */
		Timeout?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
	};
	'html.toDocx': {
		/** HTM or HTML file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Set the page horizontal margin in inches (in). */
		MarginHorizontal?: number;
		/** Set the page vertical margin in inches (in). */
		MarginVertical?: number;
		/** Conversion timeout in seconds. */
		Timeout?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
	};
	'html.toJpg': {
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Delay in seconds before page load and PDF creation. Sometimes useful to let web page fully load. */
		ConversionDelay?: number;
		/** HTTP authentication username. Could be used if conversion web page is protected with HTTP authentication. */
		AuthUsername?: string;
		/** HTTP authentication password. Could be used if conversion web page is protected with HTTP authentication. */
		AuthPassword?: string;
		/** Block ads in converting page. */
		AdBlock?: boolean;
		/** Tries to remove EU regulation required cookie warnings from web pages. */
		CookieConsentBlock?: boolean;
		/** Set additional cookies for the page request. Example: cookiename1=cookievalue1; cookiename2=cookievalue2; cookiename3=cookievalue3 */
		Cookies?: string;
		/** Allow web pages to run JavaScript. */
		JavaScript?: boolean;
		/** Element selector string of the DOM element. Converter will wait for this element to appear in DOM before conversion begins. */
		WaitElement?: string;
		/** Execute provided JavaScript before conversion begins. */
		UserJs?: string;
		/** Apply additional CSS before conversion begins. */
		UserCss?: string;
		/** Element selector string of the DOM elements that needs to be hidden during conversion. */
		HideElements?: string;
		/** Use CSS media type in conversion process. The default screen and print media types are supported but not limited to these. The custom media type, like convertapi can be used too. */
		CssMediaType?: string;
		/** Set custom HTTP headers to include in the request. Format: `Header1:Value1|Header2:Value2|Header3:Value3` - Each header is separated by `|`. - Each name/value pair is separated by `:`. */
		Headers?: string;
		/** Image width in pixels. */
		ImageWidth?: number;
		/** Image height in pixels. */
		ImageHeight?: number;
		/** Set output image quality. */
		ImageQuality?: number;
		/** Element selector string of the DOM element that should be converted. Element will be cropped from the document. */
		CropElement?: string;
		/** Screenshot crop X offset. */
		CropX?: number;
		/** Screenshot crop Y offset. */
		CropY?: number;
		/** Screenshot crop width. */
		CropWidth?: number;
		/** Screenshot crop height. */
		CropHeight?: number;
		/** Set the default zoom level of webpages. */
		Zoom?: number;
		/** HTM or HTML file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. HTML file to be converted. Value can be file content or a link to an .html file. To convert a live web page, use the `Url` parameter instead. */
		File?: FileInput;
		/** URL of a live web page to convert, rendered with its images, styles, and scripts. To convert an HTML file, use the `File` parameter instead. If URI has special characters like ? or &amp; they must be encoded. */
		Url?: string;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
		/** Conversion timeout in seconds. */
		Timeout?: number;
	};
	'html.toMd': {
		/** HTML or HTM file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Create GitHub-flavored markdown GFM. */
		GithubFlavored?: boolean;
		/** Remove comment tags. */
		RemoveComments?: boolean;
		/** Sets the rules on how to handle unsupported HTML tags. Markup that carries no document text is always removed first (scripts, stylesheets, document metadata), and HTML5 structural elements such as `main`, `section` and `article` are always unwrapped, keeping their content. This setting therefore… */
		UnsupportedTags?: 'PassThrough' | 'Drop' | 'Bypass' | 'Fail';
		/** Enter pass-through tags, separating them with commas. The tags will be copied to the MD document without processing, whatever the UnsupportedTags setting is. */
		PassThroughTags?: string;
		/** Set bullet list character. */
		ListBulletChar?: string;
		/** Controls how images are handled in the resulting Markdown. `Embed` produces a self-contained document with images embedded as base64 data URIs. `Extract` saves images as separate files referenced by relative links, the result is a zip archive with the Markdown and image files, or a plain… */
		Images?: 'embed' | 'extract' | 'remove' | 'describe' | 'unchanged';
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
		/** Conversion timeout in seconds. */
		Timeout?: number;
	};
	'html.toPdf': {
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Delay in seconds before page load and PDF creation. Sometimes useful to let web page fully load. */
		ConversionDelay?: number;
		/** HTTP authentication username. Could be used if conversion web page is protected with HTTP authentication. */
		AuthUsername?: string;
		/** HTTP authentication password. Could be used if conversion web page is protected with HTTP authentication. */
		AuthPassword?: string;
		/** Block ads in converting page. */
		AdBlock?: boolean;
		/** Tries to remove EU regulation required cookie warnings from web pages. */
		CookieConsentBlock?: boolean;
		/** Set additional cookies for the page request. Example: cookiename1=cookievalue1; cookiename2=cookievalue2; cookiename3=cookievalue3 */
		Cookies?: string;
		/** Allow web pages to run JavaScript. */
		JavaScript?: boolean;
		/** Element selector string of the DOM element. Converter will wait for this element to appear in DOM before conversion begins. */
		WaitElement?: string;
		/** Execute provided JavaScript before conversion begins. */
		UserJs?: string;
		/** Apply additional CSS before conversion begins. */
		UserCss?: string;
		/** Element selector string of the DOM elements that needs to be hidden during conversion. */
		HideElements?: string;
		/** Use CSS media type in conversion process. The default screen and print media types are supported but not limited to these. The custom media type, like convertapi can be used too. */
		CssMediaType?: string;
		/** Set custom HTTP headers to include in the request. Format: `Header1:Value1|Header2:Value2|Header3:Value3` - Each header is separated by `|`. - Each name/value pair is separated by `:`. */
		Headers?: string;
		/** Load page images that loads only when they are visible. */
		LoadLazyContent?: boolean;
		/** Convert the page's HTML form controls (text inputs, text areas, dropdowns, checkboxes and radio buttons) into fillable PDF form fields. Each field keeps the control's current value, and the read-only, disabled, required and maximum length settings carry over. - A dropdown or list field holds the… */
		ConvertFormFields?: boolean;
		/** Sets browser viewport width. */
		ViewportWidth?: number;
		/** Sets browser viewport height. */
		ViewportHeight?: number;
		/** If true, the converter will generate PDF as the content looks like in the browser. If is set to false, the converter acts like Chrome print to PDF function. */
		RespectViewport?: boolean;
		/** Set web page scale value in percentage. */
		Scale?: number;
		/** PDF page orientation. */
		PageOrientation?: 'portrait' | 'landscape';
		/** PDF page size. */
		PageSize?:
			| 'a0'
			| 'a1'
			| 'a2'
			| 'a3'
			| 'a4'
			| 'a5'
			| 'a6'
			| 'a7'
			| 'a8'
			| 'a9'
			| 'b0'
			| 'b1'
			| 'b2'
			| 'b3'
			| 'b4'
			| 'b5'
			| 'letter'
			| 'legal'
			| 'ledger';
		/** Custom page width in millimeters (mm). This option override PageSize option. */
		PageWidth?: number;
		/** Custom page height in millimeters (mm). This option override PageSize option. */
		PageHeight?: number;
		/** Set the page top margin in millimeters (mm). */
		MarginTop?: number;
		/** Set the page right margin in millimeters (mm). */
		MarginRight?: number;
		/** Set the page bottom margin in millimeters (mm). */
		MarginBottom?: number;
		/** Set the page left margin in millimeters (mm). */
		MarginLeft?: number;
		/** Convert web page background. */
		Background?: boolean;
		/** Change fixed elements CSS 'position' property to adapt page for conversion. */
		FixedElements?: 'fixed' | 'absolute' | 'relative' | 'hide';
		/** This property will insert an HTML header into each page. HTML tags containing the classes `pageNumber`, `totalPages`, `title`, and `date` will be filled in with the metadata relevant to each individual page. Inline CSS could be utilized to style the HTML provided. ```html <style> .right { float:… */
		Header?: string;
		/** This property will insert an HTML footer into each page. HTML tags containing the classes `pageNumber`, `totalPages`, `title`, and `date` will be filled in with the metadata relevant to each individual page. Inline CSS could be utilized to style the HTML provided. ```html <style> .right { float:… */
		Footer?: string;
		/** Element selector string of the DOM elements that should be visible during conversion. Other elements will be hidden. */
		ShowElements?: string;
		/** CSS selector for the elements that pages should not break. */
		AvoidBreakElements?: string;
		/** CSS selector for the elements that should apply page break before it. */
		BreakBeforeElements?: string;
		/** CSS selector for the elements that should apply page break after it. */
		BreakAfterElements?: string;
		/** HTM or HTML file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. HTML file to be converted. Value can be file content or a link to an .html file. To convert a live web page, use the `Url` parameter instead. */
		File?: FileInput;
		/** URL of a live web page to convert, rendered with its images, styles, and scripts. To convert an HTML file, use the `File` parameter instead. If URI has special characters like ? or &amp; they must be encoded. */
		Url?: string;
		/** Set page range or individual pages to convert. Example 1-10 or 1,2,5. */
		PageRange?: string;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
		/** Conversion timeout in seconds. */
		Timeout?: number;
	};
	'html.toPng': {
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Delay in seconds before page load and PDF creation. Sometimes useful to let web page fully load. */
		ConversionDelay?: number;
		/** HTTP authentication username. Could be used if conversion web page is protected with HTTP authentication. */
		AuthUsername?: string;
		/** HTTP authentication password. Could be used if conversion web page is protected with HTTP authentication. */
		AuthPassword?: string;
		/** Block ads in converting page. */
		AdBlock?: boolean;
		/** Tries to remove EU regulation required cookie warnings from web pages. */
		CookieConsentBlock?: boolean;
		/** Set additional cookies for the page request. Example: cookiename1=cookievalue1; cookiename2=cookievalue2; cookiename3=cookievalue3 */
		Cookies?: string;
		/** Allow web pages to run JavaScript. */
		JavaScript?: boolean;
		/** Element selector string of the DOM element. Converter will wait for this element to appear in DOM before conversion begins. */
		WaitElement?: string;
		/** Execute provided JavaScript before conversion begins. */
		UserJs?: string;
		/** Apply additional CSS before conversion begins. */
		UserCss?: string;
		/** Element selector string of the DOM elements that needs to be hidden during conversion. */
		HideElements?: string;
		/** Use CSS media type in conversion process. The default screen and print media types are supported but not limited to these. The custom media type, like convertapi can be used too. */
		CssMediaType?: string;
		/** Set custom HTTP headers to include in the request. Format: `Header1:Value1|Header2:Value2|Header3:Value3` - Each header is separated by `|`. - Each name/value pair is separated by `:`. */
		Headers?: string;
		/** Image width in pixels. */
		ImageWidth?: number;
		/** Image height in pixels. */
		ImageHeight?: number;
		/** Element selector string of the DOM element that should be converted. Element will be cropped from the document. */
		CropElement?: string;
		/** Screenshot crop X offset. */
		CropX?: number;
		/** Screenshot crop Y offset. */
		CropY?: number;
		/** Screenshot crop width. */
		CropWidth?: number;
		/** Screenshot crop height. */
		CropHeight?: number;
		/** Set the default zoom level of webpages. */
		Zoom?: number;
		/** Sets default background color to transparent to get transparency in the image. Also, for this property to work, the source HTML BODY background color should be set to none. */
		TransparentBackground?: boolean;
		/** HTM or HTML file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. HTML file to be converted. Value can be file content or a link to an .html file. To convert a live web page, use the `Url` parameter instead. */
		File?: FileInput;
		/** URL of a live web page to convert, rendered with its images, styles, and scripts. To convert an HTML file, use the `File` parameter instead. If URI has special characters like ? or &amp; they must be encoded. */
		Url?: string;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
		/** Conversion timeout in seconds. */
		Timeout?: number;
	};
	'html.toTxt': {
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Delay in seconds before page load and PDF creation. Sometimes useful to let web page fully load. */
		ConversionDelay?: number;
		/** HTTP authentication username. Could be used if conversion web page is protected with HTTP authentication. */
		AuthUsername?: string;
		/** HTTP authentication password. Could be used if conversion web page is protected with HTTP authentication. */
		AuthPassword?: string;
		/** Block ads in converting page. */
		AdBlock?: boolean;
		/** Tries to remove EU regulation required cookie warnings from web pages. */
		CookieConsentBlock?: boolean;
		/** Set additional cookies for the page request. Example: cookiename1=cookievalue1; cookiename2=cookievalue2; cookiename3=cookievalue3 */
		Cookies?: string;
		/** Allow web pages to run JavaScript. */
		JavaScript?: boolean;
		/** Element selector string of the DOM element. Converter will wait for this element to appear in DOM before conversion begins. */
		WaitElement?: string;
		/** Execute provided JavaScript before conversion begins. */
		UserJs?: string;
		/** Apply additional CSS before conversion begins. */
		UserCss?: string;
		/** Element selector string of the DOM elements that needs to be hidden during conversion. */
		HideElements?: string;
		/** Use CSS media type in conversion process. The default screen and print media types are supported but not limited to these. The custom media type, like convertapi can be used too. */
		CssMediaType?: string;
		/** Set custom HTTP headers to include in the request. Format: `Header1:Value1|Header2:Value2|Header3:Value3` - Each header is separated by `|`. - Each name/value pair is separated by `:`. */
		Headers?: string;
		/** HTM or HTML file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. HTML file to be converted. Value can be file content or a link to an .html file. To convert a live web page, use the `Url` parameter instead. */
		File?: FileInput;
		/** URL of a live web page to convert, rendered with its images, styles, and scripts. To convert an HTML file, use the `File` parameter instead. If URI has special characters like ? or &amp; they must be encoded. */
		Url?: string;
		/** Specifies a CSS selector to identify and extract specific DOM elements from the page, instead of scraping the entire content, allowing for more targeted and efficient data retrieval; for example, to select elements by class name use `.class-name`, to select an element by its ID use `#elementId`,… */
		ExtractElements?: string;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
		/** Conversion timeout in seconds. */
		Timeout?: number;
	};
	'html.toXls': {
		/** HTM or HTML file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Conversion timeout in seconds. */
		Timeout?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
	};
	'html.toXlsx': {
		/** HTM or HTML file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Conversion timeout in seconds. */
		Timeout?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
	};
	'ico.toJpg': {
		/** ICO file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Set output image resolution in dpi. */
		ImageResolution?: number;
		/** Scale the output image. If ScaleImage is False output document will be stripped to ImageHeight / ImageWidth, if ScalePage is True output document will be scaled to ImageHeight / ImageWidth. */
		ScaleImage?: boolean;
		/** If set to true, the barcode will be generated using recommended proportions based on the larger dimension. */
		ScaleProportions?: boolean;
		/** Scaling only if the input image is larger than the output. */
		ScaleIfLarger?: boolean;
		/** Image height in pixels. */
		ImageHeight?: number;
		/** Image width in pixels. */
		ImageWidth?: number;
		/** Specifies whether the image parser should use image interpolation. Enabling image interpolation will result in higher quality for scaled images at the expense of speed. */
		ImageInterpolation?: boolean;
		/** Set a color on the alpha (transparent) channel. Values accepted are RGBA or CMYK hex string, color name or RGB format like this 255,255,255 (RED=255, GREEN=255, BLUE=255). */
		AlphaColor?: string;
		/** Set image color space. */
		ColorSpace?: 'default' | 'rgb' | 'srgb' | 'cmyk' | 'gray';
		/** Set output image quality. */
		ImageQuality?: number;
		/** Conversion timeout in seconds. */
		Timeout?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
	};
	'ico.toPdf': {
		/** ICO file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Rotate the image by a specified degree. For automatic rotation using EXIF data in TIFF and JPEG images, leave this property empty. */
		Rotate?: number;
		/** Set image color space. */
		ColorSpace?: 'default' | 'rgb' | 'srgb' | 'cmyk' | 'gray';
		/** Set image color profile. Some profiles will override the ColorSpace property. */
		ColorProfile?: 'default' | 'isocoatedv2';
		/** Set the page horizontal margin in millimeters (mm). */
		MarginHorizontal?: number;
		/** Set the page vertical margin in millimeters (mm). */
		MarginVertical?: number;
		/** The property scales each image to fit a given page size. */
		PageSize?:
			| 'default'
			| 'a0'
			| 'a1'
			| 'a2'
			| 'a3'
			| 'a4'
			| 'a5'
			| 'a6'
			| 'a7'
			| 'a8'
			| 'a9'
			| 'a10'
			| 'letter'
			| 'legal';
		/** Set page orientation. Works only with the PageSize property when it is set to a value other than the Image size. */
		PageOrientation?: 'default' | 'portrait' | 'landscape';
		/** Create PDF/A-1b compliant document. */
		Pdfa?: boolean;
		/** Conversion timeout in seconds. */
		Timeout?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
	};
	'ico.toPng': {
		/** ICO file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Set output image resolution in dpi. */
		ImageResolution?: number;
		/** Scale the output image. If ScaleImage is False output document will be stripped to ImageHeight / ImageWidth, if ScalePage is True output document will be scaled to ImageHeight / ImageWidth. */
		ScaleImage?: boolean;
		/** If set to true, the barcode will be generated using recommended proportions based on the larger dimension. */
		ScaleProportions?: boolean;
		/** Scaling only if the input image is larger than the output. */
		ScaleIfLarger?: boolean;
		/** Image height in pixels. */
		ImageHeight?: number;
		/** Image width in pixels. */
		ImageWidth?: number;
		/** Specifies whether the image parser should use image interpolation. Enabling image interpolation will result in higher quality for scaled images at the expense of speed. */
		ImageInterpolation?: boolean;
		/** Add alpha channel to image, setting pixels matching color to transparent. Values accepted are RGBA, CMYK hex string, color name or RGB format like this 255,255,255 (RED=255, GREEN=255, BLUE=255) or 255,255,255,150 with alpha chanel. */
		TransparentColor?: string;
		/** Conversion timeout in seconds. */
		Timeout?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
	};
	'ico.toSvg': {
		/** ICO file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Choose a vectorization preset with general tracing settings suited for different image types. When a preset is selected, all converter options except `ColorMode` are ignored. Presets provide ready-made configurations for producing consistent and balanced SVG results. */
		Preset?:
			| 'none'
			| 'detailed'
			| 'crisp'
			| 'graphic'
			| 'illustration'
			| 'noisyScan';
		/** Determines whether the image is traced in black-and-white or in full color. */
		ColorMode?: 'color' | 'bw';
		/** Defines how color regions are arranged in the output SVG-either as cut-out layers or stacked overlays. */
		Layering?: 'cutout' | 'stacked';
		/** Removes small isolated regions during tracing. */
		FilterSpeckle?: number;
		/** Sets the quantization level for color reduction. */
		ColorPrecision?: number;
		/** Controls how gradient transitions are divided into color steps. */
		GradientStep?: number;
		/** Defines how shapes are approximated during tracing. The `Pixel` mode follows exact pixel boundaries with minimal smoothing, `Polygon` forms straight-edged paths with sharp corners, and `Spline` generates smooth, continuous curves for more natural shapes. */
		CurveMode?: 'pixel' | 'polygon' | 'spline';
		/** Determines sensitivity for detecting corners versus smooth curves. Effective only when `CurveMode` is set to **Spline**. */
		CornerThreshold?: number;
		/** Sets the average length of path segments. Effective only when `CurveMode` is set to **Spline**. */
		SegmentLength?: number;
		/** Defines the threshold for merging adjacent short path segments into longer ones. Effective only when `CurveMode` is set to **Spline**. */
		SpliceThreshold?: number;
		/** Image height in pixels. */
		ImageHeight?: number;
		/** Image width in pixels. */
		ImageWidth?: number;
		/** Conversion timeout in seconds. */
		Timeout?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
	};
	'ico.toWebp': {
		/** ICO file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Set output image resolution in dpi. */
		ImageResolution?: number;
		/** Scale the output image. If ScaleImage is False output document will be stripped to ImageHeight / ImageWidth, if ScalePage is True output document will be scaled to ImageHeight / ImageWidth. */
		ScaleImage?: boolean;
		/** If set to true, the barcode will be generated using recommended proportions based on the larger dimension. */
		ScaleProportions?: boolean;
		/** Scaling only if the input image is larger than the output. */
		ScaleIfLarger?: boolean;
		/** Image height in pixels. */
		ImageHeight?: number;
		/** Image width in pixels. */
		ImageWidth?: number;
		/** Specifies whether the image parser should use image interpolation. Enabling image interpolation will result in higher quality for scaled images at the expense of speed. */
		ImageInterpolation?: boolean;
		/** Set image color space. */
		ColorSpace?: 'default' | 'rgb' | 'srgb' | 'cmyk' | 'gray';
		/** Set output image quality. */
		ImageQuality?: number;
		/** Conversion timeout in seconds. */
		Timeout?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
	};
	'images.join': {
		/** JPG, JPEG, PNG, TIFF or JFIF files. Each is a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		Files: Array<FileInput>;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** The property determines the direction in which individual images are combined into a single image. This property specifies whether the images will be joined in a vertical or horizontal sequence, allowing for flexible layout configurations. */
		JoinDirection?: 'vertical' | 'horizontal';
		/** The property defines the amount of space, in pixels, between individual images when they are combined into a single image. */
		ImageSpacing?: number;
		/** The property defines the color of the space between individual images when they are combined into a single image. This property works in conjunction with `ImageSpacing` to enhance the visual appearance of the composite image by allowing customization of the spacing area's color. */
		SpacingColor?: string;
		/** The property specifies the format of the final image after the individual images have been joined. This property allows you to choose the desired file format for the output image, ensuring compatibility with different use cases and requirements. Additionally, it provides an option to… */
		ImageOutputFormat?: 'auto' | 'jpg' | 'png' | 'tiff';
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
		/** Conversion timeout in seconds. */
		Timeout?: number;
	};
	'images.moderate': {
		/** JPG, JPEG, PNG, WEBP, GIF, BMP or TIFF file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Content meant to arouse sexual excitement, such as the description of sexual activity, or that promotes sexual services excluding sex education and wellness. */
		Sexual?: boolean;
		/** Content that promotes, encourages, or depicts acts of self-harm, such as suicide, cutting, and eating disorders. Includes self-harm/intent and self-harm/instructions sub-categories. */
		SelfHarm?: boolean;
		/** Content that depicts death, violence, or physical injury. Includes violence/graphic sub-category. */
		Violence?: boolean;
		/** Conversion timeout in seconds. */
		Timeout?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
	};
	'images.toPdf': {
		/** JPG, JPEG, PNG, GIF, TIFF, WEBP, HEIC, HEIF, SVG, PSD or JFIF files. Each is a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		Files: Array<FileInput>;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Rotate the image by a specified degree. For automatic rotation using EXIF data in TIFF and JPEG images, leave this property empty. */
		Rotate?: number;
		/** Set image color space. */
		ColorSpace?: 'default' | 'rgb' | 'srgb' | 'cmyk' | 'gray';
		/** Set the page horizontal margin in millimeters (mm). */
		MarginHorizontal?: number;
		/** Set the page vertical margin in millimeters (mm). */
		MarginVertical?: number;
		/** The property scales each image to fit a given page size. */
		PageSize?:
			| 'default'
			| 'a0'
			| 'a1'
			| 'a2'
			| 'a3'
			| 'a4'
			| 'a5'
			| 'a6'
			| 'a7'
			| 'a8'
			| 'a9'
			| 'a10'
			| 'letter'
			| 'legal';
		/** Set page orientation. Works only with the PageSize property when it is set to a value other than the Image size. */
		PageOrientation?: 'default' | 'portrait' | 'landscape';
		/** Create PDF/A-1b compliant document. */
		Pdfa?: boolean;
		/** Conversion timeout in seconds. */
		Timeout?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
	};
	'info.canConvert': {
		/** Source format, a file extension such as `docx`. */
		from: string;
		/** Target format, a file extension such as `pdf`. */
		to: string;
	};
	'jfif.toPdf': {
		/** JFIF file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Rotate the image by a specified degree. For automatic rotation using EXIF data in TIFF and JPEG images, leave this property empty. */
		Rotate?: number;
		/** Set image color space. */
		ColorSpace?: 'default' | 'rgb' | 'srgb' | 'cmyk' | 'gray';
		/** Set image color profile. Some profiles will override the ColorSpace property. */
		ColorProfile?: 'default' | 'isocoatedv2';
		/** Set the page horizontal margin in millimeters (mm). */
		MarginHorizontal?: number;
		/** Set the page vertical margin in millimeters (mm). */
		MarginVertical?: number;
		/** The property scales each image to fit a given page size. */
		PageSize?:
			| 'default'
			| 'a0'
			| 'a1'
			| 'a2'
			| 'a3'
			| 'a4'
			| 'a5'
			| 'a6'
			| 'a7'
			| 'a8'
			| 'a9'
			| 'a10'
			| 'letter'
			| 'legal';
		/** Set page orientation. Works only with the PageSize property when it is set to a value other than the Image size. */
		PageOrientation?: 'default' | 'portrait' | 'landscape';
		/** Create PDF/A-1b compliant document. */
		Pdfa?: boolean;
		/** Conversion timeout in seconds. */
		Timeout?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
	};
	'jpg.compress': {
		/** JPG or JPEG file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Image compression level. */
		CompressionLevel?: 'Lossless' | 'Good' | 'Extreme';
		/** Compress the image to a target size, given as a percentage of the original file size. A lower value produces a smaller file, so `20` aims for roughly 20% of the original size and `90` applies only light compression. Overrides `CompressionLevel` unless it is set to `lossless`. */
		CompressionPercentage?: number;
		/** Compress the image to a target file size in kilobytes. A lower value produces a smaller file. This is a best-effort target: the result is the closest size at or below the requested value that the format allows. Overrides `CompressionLevel` unless it is set to `lossless`. */
		CompressionFileSize?: number;
		/** Conversion timeout in seconds. */
		Timeout?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
	};
	'jpg.toDocx': {
		/** JPG, JPEG or JFIF file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Set the page horizontal margin in millimeters (mm). */
		MarginHorizontal?: number;
		/** Set the page vertical margin in millimeters (mm). */
		MarginVertical?: number;
		/** The property scales each image to fit a given page size. */
		PageSize?:
			| 'default'
			| 'a0'
			| 'a1'
			| 'a2'
			| 'a3'
			| 'a4'
			| 'a5'
			| 'a6'
			| 'a7'
			| 'a8'
			| 'a9'
			| 'a10'
			| 'letter'
			| 'legal';
		/** Set page orientation. Works only with the PageSize property when it is set to a value other than the Image size. */
		PageOrientation?: 'default' | 'portrait' | 'landscape';
		/** Enable optical character recognition(OCR). */
		EnableOcr?: boolean;
		/** Configure the OCR language for text recognition as a BCP 47 code, for example `en`, `fr` or `zh-Hans`. If auto-detection fails, manually specify the language. */
		OcrLanguage?:
			| 'auto'
			| 'ar'
			| 'ca'
			| 'zh-Hans'
			| 'zh-Hant'
			| 'da'
			| 'nl'
			| 'en'
			| 'fi'
			| 'fr'
			| 'de'
			| 'el'
			| 'he'
			| 'it'
			| 'ja'
			| 'ko'
			| 'lt'
			| 'no'
			| 'pl'
			| 'pt'
			| 'ro'
			| 'ru'
			| 'sl'
			| 'es'
			| 'sv'
			| 'th'
			| 'tr'
			| 'uk';
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
		/** Conversion timeout in seconds. */
		Timeout?: number;
	};
	'jpg.toGif': {
		/** JPG or JPEG files. Each is a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		Files: Array<FileInput>;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Set output image resolution in dpi. */
		ImageResolution?: number;
		/** Scale the output image. If ScaleImage is False output document will be stripped to ImageHeight / ImageWidth, if ScalePage is True output document will be scaled to ImageHeight / ImageWidth. */
		ScaleImage?: boolean;
		/** If set to true, the barcode will be generated using recommended proportions based on the larger dimension. */
		ScaleProportions?: boolean;
		/** Scaling only if the input image is larger than the output. */
		ScaleIfLarger?: boolean;
		/** Image height in pixels. */
		ImageHeight?: number;
		/** Image width in pixels. */
		ImageWidth?: number;
		/** Specifies whether the image parser should use image interpolation. Enabling image interpolation will result in higher quality for scaled images at the expense of speed. */
		ImageInterpolation?: boolean;
		/** Read animation values AnimationIterations and AnimationDelay from GIF file. Only works if GIF file is added to file list. */
		PersistAnimation?: boolean;
		/** Delay time, in 1/100 of a second, before displaying the next frame in an animated sequence. Default is 100 (1 second). */
		AnimationDelay?: number;
		/** Set the number of iterations to loop an animation. Zero is infinity. */
		AnimationIterations?: number;
		/** Conversion timeout in seconds. */
		Timeout?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
	};
	'jpg.toJpg': {
		/** JPG, JPEG or JFIF file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Set output image resolution in dpi. */
		ImageResolution?: number;
		/** Scale the output image. If ScaleImage is False output document will be stripped to ImageHeight / ImageWidth, if ScalePage is True output document will be scaled to ImageHeight / ImageWidth. */
		ScaleImage?: boolean;
		/** If set to true, the barcode will be generated using recommended proportions based on the larger dimension. */
		ScaleProportions?: boolean;
		/** Scaling only if the input image is larger than the output. */
		ScaleIfLarger?: boolean;
		/** Image height in pixels. */
		ImageHeight?: number;
		/** Image width in pixels. */
		ImageWidth?: number;
		/** Specifies whether the image parser should use image interpolation. Enabling image interpolation will result in higher quality for scaled images at the expense of speed. */
		ImageInterpolation?: boolean;
		/** Set image color space. */
		ColorSpace?: 'default' | 'rgb' | 'srgb' | 'cmyk' | 'gray';
		/** Set output image quality. */
		ImageQuality?: number;
		/** Conversion timeout in seconds. */
		Timeout?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
	};
	'jpg.toJxl': {
		/** JPG or JPEG file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Set output image resolution in dpi. */
		ImageResolution?: number;
		/** Scale the output image. If ScaleImage is False output document will be stripped to ImageHeight / ImageWidth, if ScalePage is True output document will be scaled to ImageHeight / ImageWidth. */
		ScaleImage?: boolean;
		/** If set to true, the barcode will be generated using recommended proportions based on the larger dimension. */
		ScaleProportions?: boolean;
		/** Scaling only if the input image is larger than the output. */
		ScaleIfLarger?: boolean;
		/** Image height in pixels. */
		ImageHeight?: number;
		/** Image width in pixels. */
		ImageWidth?: number;
		/** Specifies whether the image parser should use image interpolation. Enabling image interpolation will result in higher quality for scaled images at the expense of speed. */
		ImageInterpolation?: boolean;
		/** Set image color space. */
		ColorSpace?: 'default' | 'rgb' | 'srgb' | 'cmyk' | 'gray';
		/** Set output image quality. */
		ImageQuality?: number;
		/** Conversion timeout in seconds. */
		Timeout?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
	};
	'jpg.toPdf': {
		/** JPG, JPEG or JFIF file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Rotate the image by a specified degree. For automatic rotation using EXIF data in TIFF and JPEG images, leave this property empty. */
		Rotate?: number;
		/** Set image color space. */
		ColorSpace?: 'default' | 'rgb' | 'srgb' | 'cmyk' | 'gray';
		/** Set image color profile. Some profiles will override the ColorSpace property. */
		ColorProfile?: 'default' | 'isocoatedv2';
		/** Set the page horizontal margin in millimeters (mm). */
		MarginHorizontal?: number;
		/** Set the page vertical margin in millimeters (mm). */
		MarginVertical?: number;
		/** The property scales each image to fit a given page size. */
		PageSize?:
			| 'default'
			| 'a0'
			| 'a1'
			| 'a2'
			| 'a3'
			| 'a4'
			| 'a5'
			| 'a6'
			| 'a7'
			| 'a8'
			| 'a9'
			| 'a10'
			| 'letter'
			| 'legal';
		/** Set page orientation. Works only with the PageSize property when it is set to a value other than the Image size. */
		PageOrientation?: 'default' | 'portrait' | 'landscape';
		/** Create PDF/A-1b compliant document. */
		Pdfa?: boolean;
		/** Conversion timeout in seconds. */
		Timeout?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
	};
	'jpg.toPng': {
		/** JPG or JPEG file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Set output image resolution in dpi. */
		ImageResolution?: number;
		/** Scale the output image. If ScaleImage is False output document will be stripped to ImageHeight / ImageWidth, if ScalePage is True output document will be scaled to ImageHeight / ImageWidth. */
		ScaleImage?: boolean;
		/** If set to true, the barcode will be generated using recommended proportions based on the larger dimension. */
		ScaleProportions?: boolean;
		/** Scaling only if the input image is larger than the output. */
		ScaleIfLarger?: boolean;
		/** Image height in pixels. */
		ImageHeight?: number;
		/** Image width in pixels. */
		ImageWidth?: number;
		/** Specifies whether the image parser should use image interpolation. Enabling image interpolation will result in higher quality for scaled images at the expense of speed. */
		ImageInterpolation?: boolean;
		/** Add alpha channel to image, setting pixels matching color to transparent. Values accepted are RGBA, CMYK hex string, color name or RGB format like this 255,255,255 (RED=255, GREEN=255, BLUE=255) or 255,255,255,150 with alpha chanel. */
		TransparentColor?: string;
		/** Conversion timeout in seconds. */
		Timeout?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
	};
	'jpg.toPnm': {
		/** JPG or JPEG file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Set output image resolution in dpi. */
		ImageResolution?: number;
		/** Scale the output image. If ScaleImage is False output document will be stripped to ImageHeight / ImageWidth, if ScalePage is True output document will be scaled to ImageHeight / ImageWidth. */
		ScaleImage?: boolean;
		/** If set to true, the barcode will be generated using recommended proportions based on the larger dimension. */
		ScaleProportions?: boolean;
		/** Scaling only if the input image is larger than the output. */
		ScaleIfLarger?: boolean;
		/** Image height in pixels. */
		ImageHeight?: number;
		/** Image width in pixels. */
		ImageWidth?: number;
		/** Specifies whether the image parser should use image interpolation. Enabling image interpolation will result in higher quality for scaled images at the expense of speed. */
		ImageInterpolation?: boolean;
		/** Conversion timeout in seconds. */
		Timeout?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
	};
	'jpg.toPptx': {
		/** JPG, JPEG or JFIF file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Set the page horizontal margin in millimeters (mm). */
		MarginHorizontal?: number;
		/** Set the page vertical margin in millimeters (mm). */
		MarginVertical?: number;
		/** The property scales each image to fit a given page size. */
		PageSize?:
			| 'default'
			| 'a0'
			| 'a1'
			| 'a2'
			| 'a3'
			| 'a4'
			| 'a5'
			| 'a6'
			| 'a7'
			| 'a8'
			| 'a9'
			| 'a10'
			| 'letter'
			| 'legal';
		/** Set page orientation. Works only with the PageSize property when it is set to a value other than the Image size. */
		PageOrientation?: 'default' | 'portrait' | 'landscape';
		/** Enable optical character recognition(OCR). */
		EnableOcr?: boolean;
		/** Configure the OCR language for text recognition as a BCP 47 code, for example `en`, `fr` or `zh-Hans`. If auto-detection fails, manually specify the language. */
		OcrLanguage?:
			| 'auto'
			| 'ar'
			| 'ca'
			| 'zh-Hans'
			| 'zh-Hant'
			| 'da'
			| 'nl'
			| 'en'
			| 'fi'
			| 'fr'
			| 'de'
			| 'el'
			| 'he'
			| 'it'
			| 'ja'
			| 'ko'
			| 'lt'
			| 'no'
			| 'pl'
			| 'pt'
			| 'ro'
			| 'ru'
			| 'sl'
			| 'es'
			| 'sv'
			| 'th'
			| 'tr'
			| 'uk';
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
		/** Conversion timeout in seconds. */
		Timeout?: number;
	};
	'jpg.toSvg': {
		/** JPG or JPEG file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Choose a vectorization preset with general tracing settings suited for different image types. When a preset is selected, all converter options except `ColorMode` are ignored. Presets provide ready-made configurations for producing consistent and balanced SVG results. */
		Preset?:
			| 'none'
			| 'detailed'
			| 'crisp'
			| 'graphic'
			| 'illustration'
			| 'noisyScan';
		/** Determines whether the image is traced in black-and-white or in full color. */
		ColorMode?: 'color' | 'bw';
		/** Defines how color regions are arranged in the output SVG-either as cut-out layers or stacked overlays. */
		Layering?: 'cutout' | 'stacked';
		/** Removes small isolated regions during tracing. */
		FilterSpeckle?: number;
		/** Sets the quantization level for color reduction. */
		ColorPrecision?: number;
		/** Controls how gradient transitions are divided into color steps. */
		GradientStep?: number;
		/** Defines how shapes are approximated during tracing. The `Pixel` mode follows exact pixel boundaries with minimal smoothing, `Polygon` forms straight-edged paths with sharp corners, and `Spline` generates smooth, continuous curves for more natural shapes. */
		CurveMode?: 'pixel' | 'polygon' | 'spline';
		/** Determines sensitivity for detecting corners versus smooth curves. Effective only when `CurveMode` is set to **Spline**. */
		CornerThreshold?: number;
		/** Sets the average length of path segments. Effective only when `CurveMode` is set to **Spline**. */
		SegmentLength?: number;
		/** Defines the threshold for merging adjacent short path segments into longer ones. Effective only when `CurveMode` is set to **Spline**. */
		SpliceThreshold?: number;
		/** Image height in pixels. */
		ImageHeight?: number;
		/** Image width in pixels. */
		ImageWidth?: number;
		/** Conversion timeout in seconds. */
		Timeout?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
	};
	'jpg.toTiff': {
		/** JPG or JPEG file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Set output image resolution in dpi. */
		ImageResolution?: number;
		/** Scale the output image. If ScaleImage is False output document will be stripped to ImageHeight / ImageWidth, if ScalePage is True output document will be scaled to ImageHeight / ImageWidth. */
		ScaleImage?: boolean;
		/** If set to true, the barcode will be generated using recommended proportions based on the larger dimension. */
		ScaleProportions?: boolean;
		/** Scaling only if the input image is larger than the output. */
		ScaleIfLarger?: boolean;
		/** Image height in pixels. */
		ImageHeight?: number;
		/** Image width in pixels. */
		ImageWidth?: number;
		/** Specifies whether the image parser should use image interpolation. Enabling image interpolation will result in higher quality for scaled images at the expense of speed. */
		ImageInterpolation?: boolean;
		/** Create multi-page TIFF file. */
		MultiPage?: boolean;
		/** Set output image quality. */
		ImageQuality?: number;
		/** Conversion timeout in seconds. */
		Timeout?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
	};
	'jpg.toTxt': {
		/** JPG file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Enables advanced image preprocessing (e.g., deskew, thresholding, resizing, sharpening) to enhance text clarity and improve OCR accuracy at the cost of increased processing time. Applies to the fast OCR quality only. */
		Preprocessing?: boolean;
		/** The `OcrQuality` setting controls the speed and accuracy trade-off of text recognition. `Fast` is the default and processes pages quickly. `Enhanced` uses a more advanced recognition engine that reads low quality scans, photos, small print, rotated text and clear handwriting much better, at the… */
		OcrQuality?: 'fast' | 'enhanced';
		/** Set the OCR language as a BCP 47 code, for example `en`, `fr` or `zh-Hans`. Ask support to add your language if missing. */
		OcrLanguage?:
			| 'ar'
			| 'ca'
			| 'zh-Hans'
			| 'zh-Hant'
			| 'da'
			| 'nl'
			| 'en'
			| 'fi'
			| 'fr'
			| 'de'
			| 'el'
			| 'he'
			| 'it'
			| 'ja'
			| 'ko'
			| 'lt'
			| 'no'
			| 'pl'
			| 'pt'
			| 'ro'
			| 'ru'
			| 'sl'
			| 'es'
			| 'sv'
			| 'th'
			| 'tr'
			| 'uk';
		/** Conversion timeout in seconds. */
		Timeout?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
	};
	'jpg.toWebp': {
		/** JPG or JPEG file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Set output image resolution in dpi. */
		ImageResolution?: number;
		/** Scale the output image. If ScaleImage is False output document will be stripped to ImageHeight / ImageWidth, if ScalePage is True output document will be scaled to ImageHeight / ImageWidth. */
		ScaleImage?: boolean;
		/** If set to true, the barcode will be generated using recommended proportions based on the larger dimension. */
		ScaleProportions?: boolean;
		/** Scaling only if the input image is larger than the output. */
		ScaleIfLarger?: boolean;
		/** Image height in pixels. */
		ImageHeight?: number;
		/** Image width in pixels. */
		ImageWidth?: number;
		/** Specifies whether the image parser should use image interpolation. Enabling image interpolation will result in higher quality for scaled images at the expense of speed. */
		ImageInterpolation?: boolean;
		/** Set image color space. */
		ColorSpace?: 'default' | 'rgb' | 'srgb' | 'cmyk' | 'gray';
		/** Set output image quality. */
		ImageQuality?: number;
		/** Conversion timeout in seconds. */
		Timeout?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
	};
	'key.toPptx': {
		/** KEY file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Conversion timeout in seconds. */
		Timeout?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
	};
	'log.toDocx': {
		/** LOG file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Conversion timeout in seconds. */
		Timeout?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
	};
	'log.toPdf': {
		/** LOG file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Set PDF/A version. */
		PdfaVersion?: 'none' | 'pdfA1b' | 'pdfA2b' | 'pdfA3b';
		/** Conversion timeout in seconds. */
		Timeout?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
	};
	'log.toTxt': {
		/** LOG file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Sets the password to open protected documents. */
		Password?: string;
		/** Replace similar symbols with their counterparts, such as a copyright symbol with (c). */
		AllowSubstitutions?: boolean;
		/** Insert a line break at the end of each line of text. */
		InsertLineBreaks?: boolean;
		/** Set the line-ending style used to break lines in the output text. */
		LineEnding?: 'crlf' | 'cr' | 'lfcr' | 'lf';
		/** Specifies the format to use when saving a document. */
		SaveFormat?:
			| 'wintext'
			| 'wintextlb'
			| 'dostext'
			| 'dostextlb'
			| 'unicodetext';
		/** Conversion timeout in seconds. */
		Timeout?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
	};
	'md.toHtml': {
		/** MD file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Conversion timeout in seconds. */
		Timeout?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
	};
	'md.toPdf': {
		/** MD file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Sets the font used for the document text. The selected font is embedded in the output PDF, so the document displays identically on any device. Code blocks keep a monospace font. */
		FontName?:
			| 'arial'
			| 'helveticaNeue'
			| 'calibri'
			| 'cambria'
			| 'timesNewRoman'
			| 'georgia'
			| 'courierNew'
			| 'roboto'
			| 'openSans';
		/** PDF page size. */
		PageSize?:
			| 'a0'
			| 'a1'
			| 'a2'
			| 'a3'
			| 'a4'
			| 'a5'
			| 'a6'
			| 'a7'
			| 'a8'
			| 'a9'
			| 'b0'
			| 'b1'
			| 'b2'
			| 'b3'
			| 'b4'
			| 'b5'
			| 'letter'
			| 'legal'
			| 'ledger';
		/** PDF page orientation. */
		PageOrientation?: 'portrait' | 'landscape';
		/** Set the page top margin in millimeters (mm). */
		MarginTop?: number;
		/** Set the page right margin in millimeters (mm). */
		MarginRight?: number;
		/** Set the page bottom margin in millimeters (mm). */
		MarginBottom?: number;
		/** Set the page left margin in millimeters (mm). */
		MarginLeft?: number;
		/** Conversion timeout in seconds. */
		Timeout?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
	};
	'mhtml.toDocx': {
		/** MHTML file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Set the page horizontal margin in inches (in). */
		MarginHorizontal?: number;
		/** Set the page vertical margin in inches (in). */
		MarginVertical?: number;
		/** Conversion timeout in seconds. */
		Timeout?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
	};
	'mobi.toJpg': {
		/** MOBI file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Set output image resolution in dpi. */
		ImageResolution?: number;
		/** Image height in pixels. */
		ImageHeight?: number;
		/** Image width in pixels. */
		ImageWidth?: number;
		/** Set output image quality. */
		ImageQuality?: number;
		/** Conversion timeout in seconds. */
		Timeout?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
	};
	'mobi.toPdf': {
		/** MOBI file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Base font size in points (pt). All text is scaled relative to this value. */
		BaseFontSize?: number;
		/** PDF page size. */
		PageSize?:
			| 'a0'
			| 'a1'
			| 'a2'
			| 'a3'
			| 'a4'
			| 'a5'
			| 'a6'
			| 'b0'
			| 'b1'
			| 'b2'
			| 'b3'
			| 'b4'
			| 'b5'
			| 'b6'
			| 'letter'
			| 'legal';
		/** Sets the left margin in points (pt) for text on the PDF page. */
		MarginLeft?: number;
		/** Sets the right margin in points (pt) for text on the PDF page. */
		MarginRight?: number;
		/** Sets the top margin in points (pt) for text on the PDF page. */
		MarginTop?: number;
		/** Sets the bottom margin in points (pt) for text on the PDF page. */
		MarginBottom?: number;
		/** Conversion timeout in seconds. */
		Timeout?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
	};
	'mobi.toPng': {
		/** MOBI file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Set output image resolution in dpi. */
		ImageResolution?: number;
		/** Image height in pixels. */
		ImageHeight?: number;
		/** Image width in pixels. */
		ImageWidth?: number;
		/** Conversion timeout in seconds. */
		Timeout?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
	};
	'mobi.toTiff': {
		/** MOBI file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Set output image resolution in dpi. */
		ImageResolution?: number;
		/** Image height in pixels. */
		ImageHeight?: number;
		/** Image width in pixels. */
		ImageWidth?: number;
		/** Create multi-page TIFF file. */
		MultiPage?: boolean;
		/** Conversion timeout in seconds. */
		Timeout?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
	};
	'mobi.toWebp': {
		/** MOBI file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Set output image resolution in dpi. */
		ImageResolution?: number;
		/** Image height in pixels. */
		ImageHeight?: number;
		/** Image width in pixels. */
		ImageWidth?: number;
		/** Set output image quality. */
		ImageQuality?: number;
		/** Conversion timeout in seconds. */
		Timeout?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
	};
	'msg.toJpg': {
		/** EML or MSG file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** This property controls the inclusion of email header in the PDF conversion process. When set to `true`, the converter will incorporate the email's header information, such as **From**, **To**, **Subject**, **Date**, etc., into the generated PDF file. When `TemplateFile` is set, this parameter… */
		ConvertHeader?: boolean;
		/** HTML or HTM file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. When not set, the built-in template is used (with or without the header table depending on `ConvertHeader`). When set, `ConvertHeader` has no effect… */
		TemplateFile?: FileInput;
		/** Format of the **Sent** date shown in the email header, as a .NET custom date and time format string. When not set, the date is printed in US style with a 12-hour clock. Common values: - `yyyy-MM-dd HH:mm` - ISO order, 24-hour time - `yyyy/MM/dd HH:mm` - year first with slashes - `dd.MM.yyyy… */
		DateTimeFormat?: string;
		/** UTC offset to show the **Sent** date in, for example `+01:00` or `-05:00`. Emails store the sent time with an offset, often UTC or the sender's own, so it can differ from the local time shown in a mail client. `default` keeps the offset stored in the email. The offset is fixed and does not… */
		TimeZoneOffset?:
			| 'default'
			| '-12:00'
			| '-11:00'
			| '-10:00'
			| '-09:30'
			| '-09:00'
			| '-08:00'
			| '-07:00'
			| '-06:00'
			| '-05:00'
			| '-04:00'
			| '-03:30'
			| '-03:00'
			| '-02:30'
			| '-02:00'
			| '-01:00'
			| '+00:00'
			| '+01:00'
			| '+02:00'
			| '+03:00'
			| '+03:30'
			| '+04:00'
			| '+04:30'
			| '+05:00'
			| '+05:30'
			| '+05:45'
			| '+06:00'
			| '+06:30'
			| '+07:00'
			| '+08:00'
			| '+08:45'
			| '+09:00'
			| '+09:30'
			| '+10:00'
			| '+10:30'
			| '+11:00'
			| '+12:00'
			| '+12:45'
			| '+13:00'
			| '+13:45'
			| '+14:00';
		/** Convert email attachments. */
		ConvertAttachments?: boolean;
		/** When enabled, attachment conversion errors are ignored and the email is still converted. This parameter is only used when `ConvertAttachments` is enabled. */
		IgnoreAttachmentErrors?: boolean;
		/** Merge email body with attachments during the conversion process. Only works when `ConvertAttachments` property enabled. */
		Merge?: boolean;
		/** Set output image resolution in dpi. */
		ImageResolution?: number;
		/** Image height in pixels. */
		ImageHeight?: number;
		/** Image width in pixels. */
		ImageWidth?: number;
		/** Set output image quality. */
		ImageQuality?: number;
		/** Conversion timeout in seconds. */
		Timeout?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
	};
	'msg.toPdf': {
		/** EML or MSG file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** This property controls the inclusion of email header in the PDF conversion process. When set to `true`, the converter will incorporate the email's header information, such as **From**, **To**, **Subject**, **Date**, etc., into the generated PDF file. When `TemplateFile` is set, this parameter… */
		ConvertHeader?: boolean;
		/** HTML or HTM file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. When not set, the built-in template is used (with or without the header table depending on `ConvertHeader`). When set, `ConvertHeader` has no effect… */
		TemplateFile?: FileInput;
		/** Format of the **Sent** date shown in the email header, as a .NET custom date and time format string. When not set, the date is printed in US style with a 12-hour clock. Common values: - `yyyy-MM-dd HH:mm` - ISO order, 24-hour time - `yyyy/MM/dd HH:mm` - year first with slashes - `dd.MM.yyyy… */
		DateTimeFormat?: string;
		/** UTC offset to show the **Sent** date in, for example `+01:00` or `-05:00`. Emails store the sent time with an offset, often UTC or the sender's own, so it can differ from the local time shown in a mail client. `default` keeps the offset stored in the email. The offset is fixed and does not… */
		TimeZoneOffset?:
			| 'default'
			| '-12:00'
			| '-11:00'
			| '-10:00'
			| '-09:30'
			| '-09:00'
			| '-08:00'
			| '-07:00'
			| '-06:00'
			| '-05:00'
			| '-04:00'
			| '-03:30'
			| '-03:00'
			| '-02:30'
			| '-02:00'
			| '-01:00'
			| '+00:00'
			| '+01:00'
			| '+02:00'
			| '+03:00'
			| '+03:30'
			| '+04:00'
			| '+04:30'
			| '+05:00'
			| '+05:30'
			| '+05:45'
			| '+06:00'
			| '+06:30'
			| '+07:00'
			| '+08:00'
			| '+08:45'
			| '+09:00'
			| '+09:30'
			| '+10:00'
			| '+10:30'
			| '+11:00'
			| '+12:00'
			| '+12:45'
			| '+13:00'
			| '+13:45'
			| '+14:00';
		/** Convert email attachments. */
		ConvertAttachments?: boolean;
		/** When enabled, attachment conversion errors are ignored and the email is still converted. This parameter is only used when `ConvertAttachments` is enabled. */
		IgnoreAttachmentErrors?: boolean;
		/** Merge email body with attachments during the conversion process. Only works when `ConvertAttachments` property enabled. */
		Merge?: boolean;
		/** PDF page orientation. */
		PageOrientation?: 'portrait' | 'landscape';
		/** PDF page size. */
		PageSize?:
			| 'a0'
			| 'a1'
			| 'a2'
			| 'a3'
			| 'a4'
			| 'a5'
			| 'a6'
			| 'a7'
			| 'a8'
			| 'a9'
			| 'b0'
			| 'b1'
			| 'b2'
			| 'b3'
			| 'b4'
			| 'b5'
			| 'letter'
			| 'legal'
			| 'ledger';
		/** Set the page top margin in millimeters (mm). */
		MarginTop?: number;
		/** Set the page right margin in millimeters (mm). */
		MarginRight?: number;
		/** Set the page bottom margin in millimeters (mm). */
		MarginBottom?: number;
		/** Set the page left margin in millimeters (mm). */
		MarginLeft?: number;
		/** Create PDF/A-1b compliant document. */
		Pdfa?: boolean;
		/** Conversion timeout in seconds. */
		Timeout?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
	};
	'msg.toPng': {
		/** EML or MSG file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** This property controls the inclusion of email header in the PDF conversion process. When set to `true`, the converter will incorporate the email's header information, such as **From**, **To**, **Subject**, **Date**, etc., into the generated PDF file. When `TemplateFile` is set, this parameter… */
		ConvertHeader?: boolean;
		/** HTML or HTM file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. When not set, the built-in template is used (with or without the header table depending on `ConvertHeader`). When set, `ConvertHeader` has no effect… */
		TemplateFile?: FileInput;
		/** Format of the **Sent** date shown in the email header, as a .NET custom date and time format string. When not set, the date is printed in US style with a 12-hour clock. Common values: - `yyyy-MM-dd HH:mm` - ISO order, 24-hour time - `yyyy/MM/dd HH:mm` - year first with slashes - `dd.MM.yyyy… */
		DateTimeFormat?: string;
		/** UTC offset to show the **Sent** date in, for example `+01:00` or `-05:00`. Emails store the sent time with an offset, often UTC or the sender's own, so it can differ from the local time shown in a mail client. `default` keeps the offset stored in the email. The offset is fixed and does not… */
		TimeZoneOffset?:
			| 'default'
			| '-12:00'
			| '-11:00'
			| '-10:00'
			| '-09:30'
			| '-09:00'
			| '-08:00'
			| '-07:00'
			| '-06:00'
			| '-05:00'
			| '-04:00'
			| '-03:30'
			| '-03:00'
			| '-02:30'
			| '-02:00'
			| '-01:00'
			| '+00:00'
			| '+01:00'
			| '+02:00'
			| '+03:00'
			| '+03:30'
			| '+04:00'
			| '+04:30'
			| '+05:00'
			| '+05:30'
			| '+05:45'
			| '+06:00'
			| '+06:30'
			| '+07:00'
			| '+08:00'
			| '+08:45'
			| '+09:00'
			| '+09:30'
			| '+10:00'
			| '+10:30'
			| '+11:00'
			| '+12:00'
			| '+12:45'
			| '+13:00'
			| '+13:45'
			| '+14:00';
		/** Convert email attachments. */
		ConvertAttachments?: boolean;
		/** When enabled, attachment conversion errors are ignored and the email is still converted. This parameter is only used when `ConvertAttachments` is enabled. */
		IgnoreAttachmentErrors?: boolean;
		/** Merge email body with attachments during the conversion process. Only works when `ConvertAttachments` property enabled. */
		Merge?: boolean;
		/** Set output image resolution in dpi. */
		ImageResolution?: number;
		/** Image height in pixels. */
		ImageHeight?: number;
		/** Image width in pixels. */
		ImageWidth?: number;
		/** Conversion timeout in seconds. */
		Timeout?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
	};
	'msg.toTiff': {
		/** EML or MSG file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** This property controls the inclusion of email header in the PDF conversion process. When set to `true`, the converter will incorporate the email's header information, such as **From**, **To**, **Subject**, **Date**, etc., into the generated PDF file. When `TemplateFile` is set, this parameter… */
		ConvertHeader?: boolean;
		/** HTML or HTM file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. When not set, the built-in template is used (with or without the header table depending on `ConvertHeader`). When set, `ConvertHeader` has no effect… */
		TemplateFile?: FileInput;
		/** Format of the **Sent** date shown in the email header, as a .NET custom date and time format string. When not set, the date is printed in US style with a 12-hour clock. Common values: - `yyyy-MM-dd HH:mm` - ISO order, 24-hour time - `yyyy/MM/dd HH:mm` - year first with slashes - `dd.MM.yyyy… */
		DateTimeFormat?: string;
		/** UTC offset to show the **Sent** date in, for example `+01:00` or `-05:00`. Emails store the sent time with an offset, often UTC or the sender's own, so it can differ from the local time shown in a mail client. `default` keeps the offset stored in the email. The offset is fixed and does not… */
		TimeZoneOffset?:
			| 'default'
			| '-12:00'
			| '-11:00'
			| '-10:00'
			| '-09:30'
			| '-09:00'
			| '-08:00'
			| '-07:00'
			| '-06:00'
			| '-05:00'
			| '-04:00'
			| '-03:30'
			| '-03:00'
			| '-02:30'
			| '-02:00'
			| '-01:00'
			| '+00:00'
			| '+01:00'
			| '+02:00'
			| '+03:00'
			| '+03:30'
			| '+04:00'
			| '+04:30'
			| '+05:00'
			| '+05:30'
			| '+05:45'
			| '+06:00'
			| '+06:30'
			| '+07:00'
			| '+08:00'
			| '+08:45'
			| '+09:00'
			| '+09:30'
			| '+10:00'
			| '+10:30'
			| '+11:00'
			| '+12:00'
			| '+12:45'
			| '+13:00'
			| '+13:45'
			| '+14:00';
		/** Convert email attachments. */
		ConvertAttachments?: boolean;
		/** When enabled, attachment conversion errors are ignored and the email is still converted. This parameter is only used when `ConvertAttachments` is enabled. */
		IgnoreAttachmentErrors?: boolean;
		/** Merge email body with attachments during the conversion process. Only works when `ConvertAttachments` property enabled. */
		Merge?: boolean;
		/** Set output image resolution in dpi. */
		ImageResolution?: number;
		/** Image height in pixels. */
		ImageHeight?: number;
		/** Image width in pixels. */
		ImageWidth?: number;
		/** Create multi-page TIFF file. */
		MultiPage?: boolean;
		/** Conversion timeout in seconds. */
		Timeout?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
	};
	'msg.toWebp': {
		/** EML or MSG file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** This property controls the inclusion of email header in the PDF conversion process. When set to `true`, the converter will incorporate the email's header information, such as **From**, **To**, **Subject**, **Date**, etc., into the generated PDF file. When `TemplateFile` is set, this parameter… */
		ConvertHeader?: boolean;
		/** HTML or HTM file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. When not set, the built-in template is used (with or without the header table depending on `ConvertHeader`). When set, `ConvertHeader` has no effect… */
		TemplateFile?: FileInput;
		/** Format of the **Sent** date shown in the email header, as a .NET custom date and time format string. When not set, the date is printed in US style with a 12-hour clock. Common values: - `yyyy-MM-dd HH:mm` - ISO order, 24-hour time - `yyyy/MM/dd HH:mm` - year first with slashes - `dd.MM.yyyy… */
		DateTimeFormat?: string;
		/** UTC offset to show the **Sent** date in, for example `+01:00` or `-05:00`. Emails store the sent time with an offset, often UTC or the sender's own, so it can differ from the local time shown in a mail client. `default` keeps the offset stored in the email. The offset is fixed and does not… */
		TimeZoneOffset?:
			| 'default'
			| '-12:00'
			| '-11:00'
			| '-10:00'
			| '-09:30'
			| '-09:00'
			| '-08:00'
			| '-07:00'
			| '-06:00'
			| '-05:00'
			| '-04:00'
			| '-03:30'
			| '-03:00'
			| '-02:30'
			| '-02:00'
			| '-01:00'
			| '+00:00'
			| '+01:00'
			| '+02:00'
			| '+03:00'
			| '+03:30'
			| '+04:00'
			| '+04:30'
			| '+05:00'
			| '+05:30'
			| '+05:45'
			| '+06:00'
			| '+06:30'
			| '+07:00'
			| '+08:00'
			| '+08:45'
			| '+09:00'
			| '+09:30'
			| '+10:00'
			| '+10:30'
			| '+11:00'
			| '+12:00'
			| '+12:45'
			| '+13:00'
			| '+13:45'
			| '+14:00';
		/** Convert email attachments. */
		ConvertAttachments?: boolean;
		/** When enabled, attachment conversion errors are ignored and the email is still converted. This parameter is only used when `ConvertAttachments` is enabled. */
		IgnoreAttachmentErrors?: boolean;
		/** Merge email body with attachments during the conversion process. Only works when `ConvertAttachments` property enabled. */
		Merge?: boolean;
		/** Set output image resolution in dpi. */
		ImageResolution?: number;
		/** Image height in pixels. */
		ImageHeight?: number;
		/** Image width in pixels. */
		ImageWidth?: number;
		/** Set output image quality. */
		ImageQuality?: number;
		/** Conversion timeout in seconds. */
		Timeout?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
	};
	'numbers.toCsv': {
		/** NUMBERS file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Conversion timeout in seconds. */
		Timeout?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
	};
	'numbers.toXlsx': {
		/** NUMBERS file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Conversion timeout in seconds. */
		Timeout?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
	};
	'odc.toJpg': {
		/** ODC file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Set output image quality. */
		ImageQuality?: number;
		/** Set output image resolution in dpi. */
		ImageResolution?: number;
		/** Image height in pixels. */
		ImageHeight?: number;
		/** Image width in pixels. */
		ImageWidth?: number;
		/** Conversion timeout in seconds. */
		Timeout?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
	};
	'odc.toPdf': {
		/** ODC file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Set PDF/A version. */
		PdfaVersion?: 'none' | 'pdfA1b' | 'pdfA2b' | 'pdfA3b';
		/** Conversion timeout in seconds. */
		Timeout?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
	};
	'odc.toPng': {
		/** ODC file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Set output image resolution in dpi. */
		ImageResolution?: number;
		/** Image height in pixels. */
		ImageHeight?: number;
		/** Image width in pixels. */
		ImageWidth?: number;
		/** Applies a color to the transparent PDF background, thereby setting the background color of the generated images. You can specify a color name (e.g. `white` or `black`), or use color codes such as RGB (e.g. `255,0,0`) or HEX (e.g. `#FF0000`). To preserve transparency, set the property value to… */
		BackgroundColor?: string;
		/** Conversion timeout in seconds. */
		Timeout?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
	};
	'odf.toJpg': {
		/** ODF file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Set output image quality. */
		ImageQuality?: number;
		/** Set output image resolution in dpi. */
		ImageResolution?: number;
		/** Image height in pixels. */
		ImageHeight?: number;
		/** Image width in pixels. */
		ImageWidth?: number;
		/** Conversion timeout in seconds. */
		Timeout?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
	};
	'odf.toPdf': {
		/** ODF file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Set PDF/A version. */
		PdfaVersion?: 'none' | 'pdfA1b' | 'pdfA2b' | 'pdfA3b';
		/** Conversion timeout in seconds. */
		Timeout?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
	};
	'odf.toPng': {
		/** ODF file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Set output image resolution in dpi. */
		ImageResolution?: number;
		/** Image height in pixels. */
		ImageHeight?: number;
		/** Image width in pixels. */
		ImageWidth?: number;
		/** Applies a color to the transparent PDF background, thereby setting the background color of the generated images. You can specify a color name (e.g. `white` or `black`), or use color codes such as RGB (e.g. `255,0,0`) or HEX (e.g. `#FF0000`). To preserve transparency, set the property value to… */
		BackgroundColor?: string;
		/** Conversion timeout in seconds. */
		Timeout?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
	};
	'odg.toPdf': {
		/** ODG file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Set PDF/A version. */
		PdfaVersion?: 'none' | 'pdfA1b' | 'pdfA2b' | 'pdfA3b';
		/** Conversion timeout in seconds. */
		Timeout?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
	};
	'odp.toJpg': {
		/** ODP file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Set output image quality. */
		ImageQuality?: number;
		/** Set output image resolution in dpi. */
		ImageResolution?: number;
		/** Image height in pixels. */
		ImageHeight?: number;
		/** Image width in pixels. */
		ImageWidth?: number;
		/** Conversion timeout in seconds. */
		Timeout?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
	};
	'odp.toPdf': {
		/** ODP file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Set PDF/A version. */
		PdfaVersion?: 'none' | 'pdfA1b' | 'pdfA2b' | 'pdfA3b';
		/** Conversion timeout in seconds. */
		Timeout?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
	};
	'odp.toPng': {
		/** ODP file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Set output image resolution in dpi. */
		ImageResolution?: number;
		/** Image height in pixels. */
		ImageHeight?: number;
		/** Image width in pixels. */
		ImageWidth?: number;
		/** Applies a color to the transparent PDF background, thereby setting the background color of the generated images. You can specify a color name (e.g. `white` or `black`), or use color codes such as RGB (e.g. `255,0,0`) or HEX (e.g. `#FF0000`). To preserve transparency, set the property value to… */
		BackgroundColor?: string;
		/** Conversion timeout in seconds. */
		Timeout?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
	};
	'ods.toJpg': {
		/** ODS file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Set output image quality. */
		ImageQuality?: number;
		/** Set output image resolution in dpi. */
		ImageResolution?: number;
		/** Image height in pixels. */
		ImageHeight?: number;
		/** Image width in pixels. */
		ImageWidth?: number;
		/** Conversion timeout in seconds. */
		Timeout?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
	};
	'ods.toPdf': {
		/** ODS file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Set PDF/A version. */
		PdfaVersion?: 'none' | 'pdfA1b' | 'pdfA2b' | 'pdfA3b';
		/** Conversion timeout in seconds. */
		Timeout?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
	};
	'ods.toPng': {
		/** ODS file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Set output image resolution in dpi. */
		ImageResolution?: number;
		/** Image height in pixels. */
		ImageHeight?: number;
		/** Image width in pixels. */
		ImageWidth?: number;
		/** Applies a color to the transparent PDF background, thereby setting the background color of the generated images. You can specify a color name (e.g. `white` or `black`), or use color codes such as RGB (e.g. `255,0,0`) or HEX (e.g. `#FF0000`). To preserve transparency, set the property value to… */
		BackgroundColor?: string;
		/** Conversion timeout in seconds. */
		Timeout?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
	};
	'odt.toDocx': {
		/** ODT file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Sets the password to open protected documents. */
		Password?: string;
		/** Update all tables of contents in the document before conversion. */
		UpdateTableOfContents?: boolean;
		/** Update all reference fields in the document. */
		UpdateReferences?: boolean;
		/** Conversion timeout in seconds. */
		Timeout?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
	};
	'odt.toJpg': {
		/** ODT file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Set output image quality. */
		ImageQuality?: number;
		/** Set output image resolution in dpi. */
		ImageResolution?: number;
		/** Image height in pixels. */
		ImageHeight?: number;
		/** Image width in pixels. */
		ImageWidth?: number;
		/** Conversion timeout in seconds. */
		Timeout?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
	};
	'odt.toPdf': {
		/** ODT file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Set PDF/A version. */
		PdfaVersion?: 'none' | 'pdfA1b' | 'pdfA2b' | 'pdfA3b';
		/** Conversion timeout in seconds. */
		Timeout?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
	};
	'odt.toPng': {
		/** ODT file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Set output image resolution in dpi. */
		ImageResolution?: number;
		/** Image height in pixels. */
		ImageHeight?: number;
		/** Image width in pixels. */
		ImageWidth?: number;
		/** Applies a color to the transparent PDF background, thereby setting the background color of the generated images. You can specify a color name (e.g. `white` or `black`), or use color codes such as RGB (e.g. `255,0,0`) or HEX (e.g. `#FF0000`). To preserve transparency, set the property value to… */
		BackgroundColor?: string;
		/** Conversion timeout in seconds. */
		Timeout?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
	};
	'odt.toTxt': {
		/** ODT file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Sets the password to open protected documents. */
		Password?: string;
		/** Replace similar symbols with their counterparts, such as a copyright symbol with (c). */
		AllowSubstitutions?: boolean;
		/** Insert a line break at the end of each line of text. */
		InsertLineBreaks?: boolean;
		/** Set the line-ending style used to break lines in the output text. */
		LineEnding?: 'crlf' | 'cr' | 'lfcr' | 'lf';
		/** Specifies the format to use when saving a document. */
		SaveFormat?:
			| 'wintext'
			| 'wintextlb'
			| 'dostext'
			| 'dostextlb'
			| 'unicodetext';
		/** Conversion timeout in seconds. */
		Timeout?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
	};
	'odt.toXml': {
		/** ODT file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Sets the password to open protected documents. */
		Password?: string;
		/** Update all tables of contents in the document before conversion. */
		UpdateTableOfContents?: boolean;
		/** Update all reference fields in the document. */
		UpdateReferences?: boolean;
		/** Specifies the type of XML to use when saving a Word document. */
		XmlType?: 'word2003' | 'flatWordXml' | 'strictOpenXml';
		/** Conversion timeout in seconds. */
		Timeout?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
	};
	'office.toPdf': {
		/** DOCX, DOC, DOT, DOTX, WPD, RTF, LOG, POTX, PPS, PPSX, PPT, PPTX, CSV, XLS, XLSB, XLSX or XLTX file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Sets the password to open protected documents. */
		Password?: string;
		/** Create PDF/A-1b compliant document. */
		Pdfa?: boolean;
		/** Conversion timeout in seconds. */
		Timeout?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
	};
	'pages.toDocx': {
		/** PAGES file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Conversion timeout in seconds. */
		Timeout?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
	};
	'pages.toTxt': {
		/** PAGES file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Conversion timeout in seconds. */
		Timeout?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
	};
	'pdf.addImageWatermark': {
		/** PDF file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Set page range or individual pages to convert. Example 1-10 or 1,2,5. */
		PageRange?: string;
		/** Sets the password to open protected documents. */
		Password?: string;
		/** JPG, JPEG, PNG or TIFF file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		ImageFile: FileInput;
		/** Specifies watermark style, stamp or watermark. The stamp is placed over page content and watermark under page content. */
		Style?: 'stamp' | 'watermark';
		/** Specifies watermark opacity level. */
		Opacity?: number;
		/** Specifies the web address to go when the watermark is clicked. */
		GoToLink?: string;
		/** Specifies the page number to go when the watermark is clicked. */
		GoToPage?: string;
		/** Specifies whether the watermark should respect the PDF page rotation. When enabled, the watermark is rotated together with the page. When disabled, the watermark is placed ignoring page rotation. */
		PageRotation?: boolean;
		/** Specifies the PDF page box used as the reference area for applying the watermark. */
		PageBox?: 'mediabox' | 'trimbox' | 'bleedbox' | 'cropbox';
		/** Specifies the horizontal watermark alignment. */
		HorizontalAlignment?: 'left' | 'center' | 'right';
		/** Specifies the vertical watermark alignment. */
		VerticalAlignment?: 'top' | 'center' | 'bottom';
		/** Measurement unit for position and size parameters. */
		MeasurementUnit?: 'pt' | 'in' | 'mm' | 'cm';
		/** Specifies the watermark offset along the X-axis. Positive values move the watermark to the right, while negative values move it to the left, using the selected `MeasurementUnit`. */
		OffsetX?: number;
		/** Specifies the watermark offset along the Y-axis. Positive values move the watermark downward, while negative values move it upward, using the selected `MeasurementUnit`. */
		OffsetY?: number;
		/** Specifies the watermark scale in percent. */
		Scale?: number;
		/** Conversion timeout in seconds. */
		Timeout?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
	};
	'pdf.addPdfWatermark': {
		/** PDF file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Set page range or individual pages to convert. Example 1-10 or 1,2,5. */
		PageRange?: string;
		/** Sets the password to open protected documents. */
		Password?: string;
		/** PDF file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		OverlayFile: FileInput;
		/** Specifies watermark style, stamp or watermark. The stamp is placed over page content and watermark under page content. */
		Style?: 'stamp' | 'watermark';
		/** Specifies the page to use as overlay from the OverlayFile file. */
		OverlayPage?: number;
		/** Specifies the watermark scale in percent. */
		Scale?: number;
		/** Specifies watermark opacity level. */
		Opacity?: number;
		/** Specifies the web address to go when the watermark is clicked. */
		GoToLink?: string;
		/** Specifies the page number to go when the watermark is clicked. */
		GoToPage?: string;
		/** Specifies whether the watermark should respect the PDF page rotation. When enabled, the watermark is rotated together with the page. When disabled, the watermark is placed ignoring page rotation. */
		PageRotation?: boolean;
		/** Specifies the PDF page box used as the reference area for applying the watermark. */
		PageBox?: 'mediabox' | 'trimbox' | 'bleedbox' | 'cropbox';
		/** Measurement unit for position and size parameters. */
		MeasurementUnit?: 'pt' | 'in' | 'mm' | 'cm';
		/** Specifies the watermark offset along the X-axis. Positive values move the watermark to the right, while negative values move it to the left, using the selected `MeasurementUnit`. */
		OffsetX?: number;
		/** Specifies the watermark offset along the Y-axis. Positive values move the watermark downward, while negative values move it upward, using the selected `MeasurementUnit`. */
		OffsetY?: number;
		/** Specifies the horizontal watermark alignment. */
		HorizontalAlignment?: 'left' | 'center' | 'right';
		/** Specifies the vertical watermark alignment. */
		VerticalAlignment?: 'top' | 'center' | 'bottom';
		/** Conversion timeout in seconds. */
		Timeout?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
	};
	'pdf.addTextWatermark': {
		/** PDF file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Set page range or individual pages to convert. Example 1-10 or 1,2,5. */
		PageRange?: string;
		/** Sets the password to open protected documents. */
		Password?: string;
		/** Specifies the text to use as watermark. The list of supported variables: * ```%PAGE%``` - current page number * ```%PAGES%``` - total number of pages * ```%FILENAME%``` - name of the file * ```%WEEKDAY%``` - full weekday name * ```%WEEKDAY_SHORT%``` - abbreviated weekday name * ```%MONTH%``` -… */
		Text: string;
		/** Specifies watermark style, stamp or watermark. The stamp is placed over page content and watermark under page content. */
		Style?: 'stamp' | 'watermark';
		/** Specifies the watermark font size. */
		FontSize?: number;
		/** Specifies the text rendering mode. */
		TextRenderingMode?: 'filltext' | 'stroketext' | 'fillstroke' | 'invisible';
		/** Specifies the watermark font color. */
		FontColor?: string;
		/** Specifies font stroke color. */
		StrokeColor?: string;
		/** Specifies the stroke width. */
		StrokeWidth?: number;
		/** Specifies the watermark font name. Noto Sans CJK is a Unicode font that supports Chinese, Japanese, and Korean; the other fonts support Latin and Western scripts only. Contact us if you are looking for a specific font for a watermark that is missing from the list. */
		FontName?:
			| 'arial'
			| 'bahnschrift'
			| 'calibri'
			| 'cambria'
			| 'consolas'
			| 'constantia'
			| 'courierNew'
			| 'georgia'
			| 'tahoma'
			| 'timesNewRoman'
			| 'verdana'
			| 'notoSansCjk';
		/** Specifies the watermark rotation angle in degrees. */
		Rotate?: number;
		/** Specifies watermark opacity level. */
		Opacity?: number;
		/** Specifies the web address to go when the watermark is clicked. */
		GoToLink?: string;
		/** Specifies the page number to go when the watermark is clicked. */
		GoToPage?: string;
		/** Specifies the PDF page box used as the reference area for applying the watermark. */
		PageBox?: 'mediabox' | 'trimbox' | 'bleedbox' | 'cropbox';
		/** Specifies the horizontal watermark alignment. */
		HorizontalAlignment?: 'left' | 'center' | 'right';
		/** Specifies the vertical watermark alignment. */
		VerticalAlignment?: 'top' | 'center' | 'bottom';
		/** Measurement unit for position and size parameters. */
		MeasurementUnit?: 'pt' | 'in' | 'mm' | 'cm';
		/** Specifies the watermark offset along the X-axis. Positive values move the watermark to the right, while negative values move it to the left, using the selected `MeasurementUnit`. */
		OffsetX?: number;
		/** Specifies the watermark offset along the Y-axis. Positive values move the watermark downward, while negative values move it upward, using the selected `MeasurementUnit`. */
		OffsetY?: number;
		/** Specifies the width of the watermark text box in the selected `MeasurementUnit`. A value of `0` means the width is unspecified. */
		Width?: number;
		/** Specifies the height of the watermark text box in the selected `MeasurementUnit`. A value of `0` means the height is unspecified. */
		Height?: number;
		/** Specifies the watermark text line spacing. */
		LineSpacing?: number;
		/** Specifies whether fonts should be embedded. */
		FontEmbed?: boolean;
		/** Specifies whether fonts should be subset. */
		FontSubset?: boolean;
		/** Conversion timeout in seconds. */
		Timeout?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
	};
	'pdf.compare': {
		/** PDF file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** PDF file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		CompareFile: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Sets the password to open protected PDF. */
		Password?: string;
		/** Sets the password to open a protected compare file. */
		ComparePassword?: string;
		/** Word marks whole changed words. Character marks the changed letters inside a word, such as 5 and 8 when 1,250.00 becomes 1,280.00. */
		CompareLevel?: 'word' | 'character';
		/** Marks changes between upper and lower case letters. When off, such changes are not marked. */
		CompareCaseChanges?: boolean;
		/** Marks changes in headers and footers. When off, header and footer changes are not marked. */
		CompareHeaders?: boolean;
		/** PDF returns the changes marked on the pages. JSON returns a list of the changes with their type, pages, old and new text, and positions. */
		OutputFormat?: 'pdf' | 'json';
		/** Side by side gives summary pages, then each original page next to its revised page. Inline gives the revised PDF with the changes marked and commented, and the summary pages at the end. Used for PDF output. */
		Layout?: 'sideBySide' | 'inline';
		/** Conversion timeout in seconds. */
		Timeout?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
	};
	'pdf.compress': {
		/** PDF file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Sets the password to open protected PDF. */
		Password?: string;
		/** Choose a compression level from the available presets. If a preset is selected, all other compression options will be ignored. These presets are optimized for various use cases, such as balancing file size and quality. */
		Preset?:
			| 'none'
			| 'lossless'
			| 'text'
			| 'archive'
			| 'web'
			| 'ebook'
			| 'printer';
		/** Set the maximum image resolution in DPI. */
		ImageResolution?: number;
		/** Set image quality in percentage. */
		ImageQuality?: number;
		/** Specifies whether to remove the base fonts from the PDF file. */
		UnembedBaseFonts?: boolean;
		/** Output PDF should only contain font characters utilized in the original document, and any unused glyphs from all fonts in the document should be removed. */
		SubsetEmbeddedFonts?: boolean;
		/** Remove PDF forms from the PDF file. */
		RemoveForms?: boolean;
		/** Remove duplicate fonts and color profiles from the PDF file. */
		RemoveDuplicates?: boolean;
		/** Optimize page content streams in the PDF file. */
		Optimize?: boolean;
		/** Remove piece information dictionaries like Adobe Illustrator or Photoshop private data. */
		RemovePieceInformation?: boolean;
		/** Remove embedded/attachments files from the PDF file. */
		RemoveEmbeddedFiles?: boolean;
		/** Remove all structure information from the PDF document. */
		RemoveStructureInformation?: boolean;
		/** Detach the XMP metadata embedded in the document from its catalog, clear all properties in all schemas, and remove metadata from marked content. */
		RemoveMetadata?: boolean;
		/** Remove references to resources such as fonts, images, patterns. */
		RemoveUnusedResources?: boolean;
		/** Linearize PDF file and optimize for fast Web View. */
		Linearize?: boolean;
		/** Preserve the PDF/A standard in the PDF file. */
		PreservePdfa?: boolean;
		/** Conversion timeout in seconds. */
		Timeout?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
	};
	'pdf.crop': {
		/** PDF file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Set page range to convert. The parameter understands digits and the keywords even, odd and last. Example: 1,2,5-last. */
		PageRange?: string;
		/** Sets the password to open protected PDF. */
		Password?: string;
		/** Defines how pages are cropped: automatic content detection, cropping by margins, or cropping to an exact size using width/height or paper size. */
		CropMode?: 'auto' | 'size' | 'margins';
		/** Specifies measurement unit to use for the page height and page width properties. */
		MeasurementUnit?: 'pt' | 'in' | 'mm' | 'cm';
		/** Defines whether automatic cropping is applied per page or uniformly across all pages. Takes effect when `CropMode` is set to `Auto`. */
		AutoStrategy?: 'perPage' | 'uniform';
		/** Padding to add around detected content, using the selected measurement unit. Takes effect when `CropMode` is set to `Auto`. */
		AutoPadding?: number;
		/** Anchor position to place the crop rectangle when crop height and crop width are defined. */
		Anchor?:
			| 'center'
			| 'topleft'
			| 'top'
			| 'topright'
			| 'left'
			| 'right'
			| 'bottom'
			| 'bottomright';
		/** Crops each page to the selected standard page size. Set Crop width and/or Crop height to override it. */
		PageSize?: 'custom' | 'a2' | 'a3' | 'a4' | 'a5' | 'a6' | 'letter' | 'legal';
		/** Set page orientation. */
		PageOrientation?: 'default' | 'portrait' | 'landscape';
		/** Width of the crop box, expressed in the selected measurement unit. Takes effect when `CropMode` is set to `Size`. When set, it overrides `PageSize` for the horizontal axis, leave it empty to crop the width to the selected `PageSize`. */
		CropWidth?: number;
		/** Height of the crop box, expressed in the selected measurement unit. Takes effect when `CropMode` is set to `Size`. When set, it overrides `PageSize` for the vertical axis, leave it empty to crop the height to the selected `PageSize`. */
		CropHeight?: number;
		/** Top and bottom margins to apply when defining the crop box, using the selected measurement unit. Takes effect when `CropMode` is set to `Margins`. */
		VerticalMargin?: number;
		/** Left and right margins to apply when defining the crop box, using the selected measurement unit. Takes effect when `CropMode` is set to `Margins`. */
		HorizontalMargin?: number;
		/** Conversion timeout in seconds. */
		Timeout?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
	};
	'pdf.deletePages': {
		/** PDF file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Set page range or individual pages to delete. Example 1-10 or 1,2,5. */
		PageRange?: string;
		/** Sets the password to open protected documents. */
		Password?: string;
		/** Automatically detect and delete blank pages. */
		DeleteBlankPages?: boolean;
		/** Conversion timeout in seconds. */
		Timeout?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
	};
	'pdf.exportFdf': {
		/** PDF file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Sets the password to open protected documents. */
		Password?: string;
		/** Include alternate field names (/TU) from the PDF as tooltips in the FDF output. */
		IncludeAlternateNames?: boolean;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
		/** Conversion timeout in seconds. */
		Timeout?: number;
	};
	'pdf.extract': {
		/** PDF file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Sets the password to open protected PDF. */
		Password?: string;
		/** The `DocumentType` parameter specifies the type of document you're processing, enabling the AI to precisely extract structured data based on the selected document category. Selecting the correct document type improves extraction accuracy by applying optimized data extraction rules tailored for… */
		DocumentType?:
			| 'auto'
			| 'invoice'
			| 'receipt'
			| 'contract'
			| 'identification'
			| 'financial'
			| 'form'
			| 'manual';
		/** A JSON array defining specific values to extract. #### Example JSON ```json [ { "FieldName": "TotalResult", "Extract": "total price" }, { "FieldName": "ServiceName", "Extract": "most expensive service name" } ] ``` */
		CustomExtractionData?: string;
		/** Sets the minimum confidence threshold for AI-based detection of sensitive data. Higher values reduce false positives but may miss subtle matches. */
		MinimumConfidence?: number;
		/** Conversion timeout in seconds. */
		Timeout?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
	};
	'pdf.extractAttachments': {
		/** PDF file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Sets the password to open protected documents. */
		Password?: string;
		/** Include attachments embedded as page-level file attachment annotations */
		IncludeAnnotationAttachments?: boolean;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
		/** Conversion timeout in seconds. */
		Timeout?: number;
	};
	'pdf.extractImages': {
		/** PDF file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Set page range or individual pages to convert. Example 1-10 or 1,2,5. */
		PageRange?: string;
		/** Sets the password to open protected documents. */
		Password?: string;
		/** Set image type when extracting images from PDF. If the `Default` value is set, the API will use the most suitable image format for the extracted image and extract all images, even those not visible on pages but present in PDF. When the `Default` value is set, the `ImageResolution` property are… */
		ImageOutputFormat?: 'default' | 'jpg' | 'png' | 'tiff';
		/** Set output image resolution in dpi. */
		ImageResolution?: number;
		/** Set minimum image width in pixels. Images narrower than this value are ignored. */
		MinimumImageWidth?: number;
		/** Set minimum image height in pixels. Images shorter than this value are ignored. */
		MinimumImageHeight?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
		/** Conversion timeout in seconds. */
		Timeout?: number;
	};
	'pdf.fillForm': {
		/** PDF file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Sets the password to open protected PDF. */
		Password?: string;
		/** A JSON object of field names and values. A key is the field's full name, as PDF Form Fields lists it, or a name that differs from it only in case, spaces, `_` and `-`. Nested objects name the parts of a hierarchical name, so `{"name": {"first": "John"}}` fills the field `name.first`. - **Text… */
		JsonPayload: string;
		/** When disabled, a field that already holds a value keeps it, and only empty fields are filled. */
		OverwriteExistingValues?: boolean;
		/** Turns the form fields into page content after filling, so the values can no longer be edited. Not available for signed PDFs. */
		Flatten?: boolean;
		/** Fails the conversion instead of returning a file when a key matches no field or a value cannot be set. The error names the first 20 such keys and why. */
		FailIfIncomplete?: boolean;
		/** Sets the font for letters a field's own font does not have. The field keeps its own font for every other letter. `auto` picks Arial. Letters the chosen font does not have either, such as Chinese, Japanese and Korean, come from bundled fonts with wider coverage. */
		FontName?:
			| 'auto'
			| 'arial'
			| 'bahnschrift'
			| 'calibri'
			| 'cambria'
			| 'consolas'
			| 'constantia'
			| 'courierNew'
			| 'georgia'
			| 'tahoma'
			| 'timesNewRoman'
			| 'verdana'
			| 'notoSansCjk';
		/** Conversion timeout in seconds. */
		Timeout?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
	};
	'pdf.flatten': {
		/** PDF file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Sets the password to open protected PDF. */
		Password?: string;
		/** Prevent form controls such as text fields, checkboxes, and dropdowns from being edited by converting them into static page content while preserving their original appearance in the PDF. */
		FlattenControls?: boolean;
		/** Prevent widget annotations such as buttons, list boxes, and signature fields from being interactive by converting them into static page content while preserving their original appearance in the PDF. */
		FlattenWidgets?: boolean;
		/** Prevent text selection, copying, and extraction by turning the textual symbols into vectorial paths to make the PDF read-only while preserving the original vectorial PDF quality. */
		FlattenText?: boolean;
		/** Conversion timeout in seconds. */
		Timeout?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
	};
	'pdf.getMetadata': {
		/** PDF file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Sets the password to open protected documents. */
		Password?: string;
		/** Conversion timeout in seconds. */
		Timeout?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
	};
	'pdf.importFdf': {
		/** PDF file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** FDF file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		FdfFile: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Sets the password to open protected documents. */
		Password?: string;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
		/** Conversion timeout in seconds. */
		Timeout?: number;
	};
	'pdf.listFields': {
		/** PDF file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Sets the password to open protected PDF. */
		Password?: string;
		/** Conversion timeout in seconds. */
		Timeout?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
	};
	'pdf.makeFillable': {
		/** PDF file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Set page range to convert. The parameter understands digits and the keywords even, odd and last. Example: 1,2,5-last. */
		PageRange?: string;
		/** Sets the password to open protected PDF. */
		Password?: string;
		/** Conversion timeout in seconds. */
		Timeout?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
	};
	'pdf.merge': {
		/** PDF files. Each is a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		Files: Array<FileInput>;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Sets the password to open protected PDF. */
		Password?: string;
		/** Do not include the same fonts from source PDFs while merging. */
		RemoveDuplicateFonts?: boolean;
		/** Adds a top-level bookmark for each file, using the filename or PDF title from metadata. */
		BookmarksTableOfContents?: 'disabled' | 'filename' | 'title';
		/** Scales each page to match the selected page size during PDF merging. */
		PageSize?:
			| 'default'
			| 'a2'
			| 'a3'
			| 'a4'
			| 'a5'
			| 'a6'
			| 'letter'
			| 'legal';
		/** Sets the orientation of each page during PDF merging. */
		PageOrientation?: 'default' | 'portrait' | 'landscape';
		/** Set the page number at which the PDF document should open. */
		OpenPage?: number;
		/** Conversion timeout in seconds. */
		Timeout?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
	};
	'pdf.ocr': {
		/** PDF file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Set page range or individual pages to convert. Example 1-10 or 1,2,5. */
		PageRange?: string;
		/** Sets the password to open protected documents. */
		Password?: string;
		/** The `OcrMode` setting controls how OCR is applied to PDF pages. In `Auto` mode, pages that already contain text are skipped, so OCR runs only where needed. In `Always` mode, OCR is applied to every page, keeping existing text while adding recognition for images and other visual content. In… */
		OcrMode?: 'auto' | 'always' | 'reprocess';
		/** The `OcrQuality` setting controls the speed and accuracy trade-off of text recognition. `Fast` is the default and processes pages quickly. `Enhanced` uses a more advanced recognition engine that reads low quality scans, photos, small print, rotated text and clear handwriting much better, at the… */
		OcrQuality?: 'fast' | 'enhanced';
		/** Set the OCR language as a BCP 47 code, for example `en`, `fr` or `zh-Hans`. Ask support to add your language if missing. */
		OcrLanguage?:
			| 'ar'
			| 'ca'
			| 'zh-Hans'
			| 'zh-Hant'
			| 'da'
			| 'nl'
			| 'en'
			| 'fi'
			| 'fr'
			| 'de'
			| 'el'
			| 'he'
			| 'it'
			| 'ja'
			| 'ko'
			| 'lt'
			| 'no'
			| 'pl'
			| 'pt'
			| 'ro'
			| 'ru'
			| 'sl'
			| 'es'
			| 'sv'
			| 'th'
			| 'tr'
			| 'uk';
		/** This property is used to determine how the OCR layer should be returned. If the output type is PDF, the OCR layer will be embedded into the PDF file. Alternatively, if a text output is selected, the OCR layer will be returned as a text file. */
		OutputType?: 'pdf' | 'txt';
		/** The **PageSegmentationMode** parameter specifies how the OCR engine segments and interprets text within PDF documents. Choosing the appropriate mode enhances OCR accuracy by aligning closely with your document's layout and structure. Select one of the available modes to control text detection… */
		PageSegmentationMode?:
			| 'sparseText'
			| 'sparseTextOsd'
			| 'auto'
			| 'autoOsd'
			| 'singleLine'
			| 'singleColumn'
			| 'singleWord';
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
		/** Conversion timeout in seconds. */
		Timeout?: number;
	};
	'pdf.prepareForPrint': {
		/** PDF file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Set page range to convert. The parameter understands digits and the keywords even, odd and last. Example: 1,2,5-last. Regardless of the range specified, a maximum of 100 pages will be processed per conversion. */
		PageRange?: string;
		/** Sets the password to open protected PDF. */
		Password?: string;
		/** Page size to enforce on every page. `Default` keeps each page’s current size; `Custom` activates `TrimWidth` / `TrimHeight`. */
		TrimSize?:
			| 'default'
			| 'a2'
			| 'a3'
			| 'a4'
			| 'a5'
			| 'a6'
			| 'letter'
			| 'legal'
			| 'custom';
		/** Width of Trim Box in millimeters (mm) when `TrimSize` is set to `Custom`. */
		TrimWidth?: number;
		/** Width of Trim Box in millimeters (mm) when `TrimSize` is set to `Custom`. */
		TrimHeight?: number;
		/** Thickness of bleed added above the Trim Box (top edge). Specify a single numeric value in millimeters (mm) to extend the page beyond the trim area at the top for full-bleed printing. */
		BleedTop?: number;
		/** Thickness of bleed added to the right of the Trim Box (right edge). Specify a single numeric value in millimeters (mm) to extend the page beyond the trim area on the right for full-bleed printing. */
		BleedRight?: number;
		/** Thickness of bleed added below the bottom of the Trim Box (bottom edge). Specify a single numeric value in millimeters (mm) to extend the page beyond the trim area at the bottom for full-bleed printing. */
		BleedBottom?: number;
		/** Thickness of bleed added to the left of the Trim Box (left edge). Specify a single numeric value in millimeters (mm) to extend the page beyond the trim area on the left for full-bleed printing. */
		BleedLeft?: number;
		/** Defines how additional bleed content is generated when bleed is requested. Choose `Mirror` to mirror page content outward into the bleed area for a realistic full-bleed preview, `Stretch` to extend edge pixels into the bleed, or `None` to disable bleed fabrication. */
		BleedMode?: 'none' | 'mirror' | 'stretch';
		/** Adds crop marks outside the Bleed Box. */
		TrimMarks?: boolean;
		/** Adds registration targets centred ≥3mm outside Bleed Box on each edge. */
		RegistrationMarks?: boolean;
		/** Text placed on the bottom of the Media Box (e.g., printed file name, order number, customer information, etc.). */
		Slug?: string;
		/** Adds grayscale and color control bars at the top of the page, positioned outside the Trim Box. */
		TintBars?: boolean;
		/** Set PDF color space. The `Default` option leaves the color space as is. */
		ColorSpace?: 'default' | 'rgb' | 'cmyk' | 'gray';
		/** Embeds ICC profile as PDF OutputIntent. Choosing `Custom` requires `OutputIntentIccFile` to be provided. */
		OutputIntent?:
			| 'none'
			| 'fogra39'
			| 'fogra51'
			| 'gracol2013'
			| 'swop2013'
			| 'japancolor2011'
			| 'custom';
		/** ICC file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. Embeds ICC profile as PDF OutputIntent. Required when `OutputIntent` is set to `custom`. */
		OutputIntentIccFile?: FileInput;
		/** Embed fonts in PDF. */
		EmbedFonts?: boolean;
		/** Include in the output PDF document only the font characters that are used in the original document. */
		SubsetFonts?: boolean;
		/** Reduces images above resolution to save file size. */
		DownsampleImages?: boolean;
		/** Target resolution (PPI) used for rasterization tasks such as bleed fabrication and image downsampling. */
		Resolution?: number;
		/** Conversion timeout in seconds. */
		Timeout?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
	};
	'pdf.protect': {
		/** PDF file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Sets the password to open protected documents. */
		Password?: string;
		/** Sets the user password (also known as a document open password) in the output PDF document. Users will be asked to enter this password before Acrobat Reader allows them to view the PDF document. */
		UserPassword?: string;
		/** Sets the encryption algorithm. */
		EncryptionAlgorithm?:
			| 'Standard40Bit'
			| 'Standard128Bit'
			| 'Aes128Bit'
			| 'Aes256Bit';
		/** Encrypt metadata of PDF file. */
		EncryptMeta?: boolean;
		/** Encrypt only the file attachments. The pages open without a password, and opening an attachment needs the user or owner password. Requires UserPassword and an AES encryption algorithm. A PDF without attachments is rejected. Adobe Acrobat supports this mode, while some other viewers ask for the… */
		EncryptAttachmentsOnly?: boolean;
		/** CER, CRT, PEM or DER files. Each is a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		Certificates?: Array<FileInput>;
		/** Sets owner password (also known as a permissions password). Using an owner password, you can restrict printing, editing, and copying content in the PDF. Recipients don’t need a password to open the document. They do need a password to change the restrictions the owner set. */
		OwnerPassword?: string;
		/** Refuse a PDF that has an owner password unless the Password property holds that owner password. The flag only checks the password, the output still gets only the new passwords and permissions. To keep the input's owner password and permissions, also enable PreservePermissions. */
		RespectOwnerPassword?: boolean;
		/** Keep the permissions of the input PDF and ignore the permission properties. The output's owner password is OwnerPassword, or Password when OwnerPassword is empty, so sending the input's owner password in Password keeps it. If both are empty, the user password also unlocks every permission. */
		PreservePermissions?: boolean;
		/** Enable or disable all permissions. The specific permissions listed below override this property. */
		AllowEverything?: boolean;
		/** Enable or disable assembly of the document - insert, rotate, or delete pages and create bookmarks or thumbnail images. */
		AssembleDocument?: boolean;
		/** Enable or disable copy or extract text and graphics from the document. */
		CopyContents?: boolean;
		/** Enable or disable changing the contents of the document. */
		ModifyContents?: boolean;
		/** Enable or disable extract text and graphics. */
		ExtractContents?: boolean;
		/** Enable or disable adding or modifying text annotations and fill in interactive form fields. */
		ModifyAnnotations?: boolean;
		/** Enable or disable fill-in existing interactive form fields, including signature fields. */
		FillFormFields?: boolean;
		/** Enable or disable document printing. */
		PrintDocument?: boolean;
		/** Enable or disable printing of the document to a representation from which a faithful digital copy of the PDF content could be generated. */
		PrintFaithfulCopy?: boolean;
		/** Conversion timeout in seconds. */
		Timeout?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
	};
	'pdf.rasterize': {
		/** PDF file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Sets the password to open protected documents. */
		Password?: string;
		/** Defines the resolution for rasterized PDF pages, measured in dots per inch (DPI). Higher DPI values produce better image quality but result in larger file sizes. This property enables balancing the trade-off between image clarity and file size. */
		Resolution?: number;
		/** Conversion timeout in seconds. */
		Timeout?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
	};
	'pdf.redact': {
		/** PDF file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Set page range or individual pages to convert. Example 1-10 or 1,2,5. */
		PageRange?: string;
		/** Sets the password to open protected PDF. */
		Password?: string;
		/** The Preset parameter determines the type of sensitive data the AI will detect and redact from the document. It complements the `RedactionData`, enabling you to refine or expand the redaction criteria. Select `manual` to use your customized redaction options exclusively. Choose a preset to define… */
		Preset?:
			| 'auto'
			| 'gdpr'
			| 'hipaa'
			| 'ferpa'
			| 'foia'
			| 'glba'
			| 'ccpa'
			| 'manual';
		/** Defines how the AI engine processes the document in terms of context. When the `ContextSize` parameter is set to `Page`, each page is processed independently, without context from other pages. This mode is useful when a document contains structured or repetitive data (such as tables with rows of… */
		ContextSize?: 'balanced' | 'page';
		/** Specifies the color used to mask redacted text, accepting formats such as Hexadecimal (e.g., `#FFFFFF` for white or `#FF5733` for orange), RGB with an optional alpha channel (e.g., `255,255,255` for white or `255,255,255`), and named colors (e.g., `white`, `red`, `blue`). */
		RedactionColor?: string;
		/** The RedactionThickness property controls the height of the redaction stroke line relative to the original line height. - A value of 1 means the stroke height matches the original line height. - Values less than 1 (e.g., 0.5) reduce the stroke height. - Values greater than 1 (e.g., 1.5 or 2)… */
		RedactionThickness?: number;
		/** **Personally Identifiable Information (PII)** - Detects and redacts common personal identifiers, including names, email addresses, phone numbers, birthdates, and home addresses. */
		PII?: boolean;
		/** **Patient Health Information (PHI)** - Detects health-related information such as patient names, medical records, insurance details, and prescription data. */
		PHI?: boolean;
		/** **Financial Data** - Focuses on financial records, including credit card numbers, bank account numbers, financial transaction details, etc. */
		Financial?: boolean;
		/** **Legal and Contractual Data** - Detects legal and contractual terms, including case numbers, legal clauses, signatures, and confidential agreements. */
		Legal?: boolean;
		/** **Legal and Contractual Data** - Detects proprietary business information, contracts and agreements, internal communications, trade secrets, intellectual property details, and sensitive corporate data. */
		Confidential?: boolean;
		/** A JSON array defining specific values for redaction. Supports three methods: - **Text** – Exact text to be redacted. - **Regex** – *Escaped* regular expression patterns for flexible text matching. - **Detect** – AI-based detection using a description of what to find. If `RedactionData` is… */
		RedactionData?: string;
		/** Sets the minimum confidence threshold for AI-based detection of sensitive data. Higher values reduce false positives but may miss subtle matches. */
		MinimumConfidence?: number;
		/** The `OcrMode` setting controls how text in scanned pages and images is read before redaction. Such text can only be found and redacted after OCR turns it into text. - **Auto** - Pages without any text, such as scanned pages, are read with OCR. Pages that already contain text are redacted as they… */
		OcrMode?: 'auto' | 'always' | 'never';
		/** Set the OCR language as a BCP 47 code, for example `en`, `fr` or `zh-Hans`. Ask support to add your language if missing. */
		OcrLanguage?:
			| 'ar'
			| 'ca'
			| 'zh-Hans'
			| 'zh-Hant'
			| 'da'
			| 'nl'
			| 'en'
			| 'fi'
			| 'fr'
			| 'de'
			| 'el'
			| 'he'
			| 'it'
			| 'ja'
			| 'ko'
			| 'lt'
			| 'no'
			| 'pl'
			| 'pt'
			| 'ro'
			| 'ru'
			| 'sl'
			| 'es'
			| 'sv'
			| 'th'
			| 'tr'
			| 'uk';
		/** Conversion timeout in seconds. */
		Timeout?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
	};
	'pdf.removeWatermark': {
		/** PDF file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Set page range or individual pages to convert. Example 1-10 or 1,2,5. */
		PageRange?: string;
		/** Sets the password to open protected PDF. */
		Password?: string;
		/** Use AI to detect and remove text-based watermarks. When disabled, only structural watermarks embedded in the PDF are removed. */
		AiDetection?: boolean;
		/** Optional description of the watermark to help the AI detect and remove it more accurately. Useful when the watermark contains specific text, logos, or other identifiable characteristics. */
		WatermarkHint?: string;
		/** Conversion timeout in seconds. */
		Timeout?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
	};
	'pdf.repair': {
		/** PDF file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Sets the password to open protected documents. */
		Password?: string;
		/** Repairs broken text extraction in PDFs where copied or extracted text appears as garbled or unreadable characters, even though the document displays correctly on screen. Fixes missing or invalid Unicode mappings in embedded fonts. */
		FixFontEncoding?: boolean;
		/** Conversion timeout in seconds. */
		Timeout?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
	};
	'pdf.resize': {
		/** PDF file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Sets the password to open protected PDF. */
		Password?: string;
		/** Set page range to convert. The parameter understands digits and the keywords even, odd and last. Example: 1,2,5-last. */
		PageRange?: string;
		/** Set page orientation. */
		PageOrientation?: 'default' | 'portrait' | 'landscape';
		/** The property scales each page to fit a given page size. */
		PageSize?: 'custom' | 'a2' | 'a3' | 'a4' | 'a5' | 'a6' | 'letter' | 'legal';
		/** Custom page height in the selected measurement unit. Enabled when `PageSize` is set to `Custom`. */
		PageHeight?: number;
		/** Custom page width in the selected measurement unit. Enabled when `PageSize` is set to `Custom`. */
		PageWidth?: number;
		/** Specifies measurement unit to use for the page height and page width properties. */
		MeasurementUnit?: 'pt' | 'in' | 'mm' | 'cm';
		/** Conversion timeout in seconds. */
		Timeout?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
	};
	'pdf.rotate': {
		/** PDF file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Set page range to convert. The parameter understands digits and the keywords even, odd and last. Example: 1,2,5-last. */
		PageRange?: string;
		/** Sets the password to open protected PDF. */
		Password?: string;
		/** Automatic page orientation detection. */
		AutoRotate?: boolean;
		/** Rotates page(s) by selected degree. */
		Angle?: '0' | '90' | '180' | '270';
		/** Conversion timeout in seconds. */
		Timeout?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
	};
	'pdf.split': {
		/** PDF file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Sets the password to open protected documents. */
		Password?: string;
		/** Selects how the document is split. `pagecount` cuts consecutive chunks whose sizes follow `Value` - a comma-separated sequence repeated until the document ends (e.g. `Value=5` on a 10-page file gives two 5-page files; `Value=3,2` gives 3, 2, 3, 2, ...; empty `Value` means one file per page);… */
		Mode?: 'pagecount' | 'ranges' | 'singlepages' | 'text' | 'bookmark';
		/** The argument for the selected `Mode`: a page-count sequence (`pagecount`), a page or range list (`ranges`, `singlepages`), or a regular expression (`text`). Ignored when `Mode` is `bookmark`. For `pagecount` an empty value produces one file per page. */
		Value?: string;
		/** When set to `true`, all files produced by the split, regardless of the split method used, are merged into a single PDF named `merged.pdf`. By default (`false`) the API returns each split part as a separate PDF. */
		MergeOutput?: boolean;
		/** Conversion timeout in seconds. */
		Timeout?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
	};
	'pdf.toCsv': {
		/** PDF file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Set page range or individual pages to convert. Example 1-10 or 1,2,5. */
		PageRange?: string;
		/** Sets the password to open protected documents. */
		Password?: string;
		/** Enable optical character recognition(OCR). Set the property to ALL to perform OCR on all pages and Scanned to perform OCR on scanned pages if PDF contains mixed pages - text and image pages. */
		EnableOcr?: 'Scanned' | 'All' | 'None';
		/** Set the OCR language as a BCP 47 code, for example `en`, `fr` or `zh-Hans`. Ask support to add your language if missing. */
		OcrLanguage?:
			| 'ar'
			| 'ca'
			| 'zh-Hans'
			| 'zh-Hant'
			| 'da'
			| 'nl'
			| 'en'
			| 'fi'
			| 'fr'
			| 'de'
			| 'el'
			| 'he'
			| 'it'
			| 'ja'
			| 'ko'
			| 'lt'
			| 'no'
			| 'pl'
			| 'pt'
			| 'ro'
			| 'ru'
			| 'sl'
			| 'es'
			| 'sv'
			| 'th'
			| 'tr'
			| 'uk';
		/** The `OcrQuality` setting controls the speed and accuracy trade-off of text recognition. `Fast` is the default and processes pages quickly. `Enhanced` uses a more advanced recognition engine that reads low quality scans, photos, small print, rotated text and clear handwriting much better, at the… */
		OcrQuality?: 'fast' | 'enhanced';
		/** Set fields separator. */
		Delimiter: string;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
		/** Conversion timeout in seconds. */
		Timeout?: number;
	};
	'pdf.toDocx': {
		/** PDF file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Set page range or individual pages to convert. Example 1-10 or 1,2,5. */
		PageRange?: string;
		/** Sets the password to open protected documents. */
		Password?: string;
		/** Controls how the original PDF page layout is reconstructed in the output: choose `flowing` to produce editable flowing text, `nocolumns` to produce editable flowing text forced into a single column, `continuous` to preserve the layout using continuous text frames, or `exact` to reproduce the… */
		Layout?: 'flowing' | 'continuous' | 'exact' | 'nocolumns';
		/** Defines how OCR is applied during conversion. `Auto` performs OCR only when needed. `Force` applies OCR to all pages. `Never` disables OCR entirely. */
		OcrMode?: 'auto' | 'force' | 'never';
		/** Configure the OCR language for text recognition as a BCP 47 code, for example `en`, `fr` or `zh-Hans`. If auto-detection fails, manually specify the language. */
		OcrLanguage?:
			| 'auto'
			| 'ar'
			| 'ca'
			| 'zh-Hans'
			| 'zh-Hant'
			| 'da'
			| 'nl'
			| 'en'
			| 'fi'
			| 'fr'
			| 'de'
			| 'el'
			| 'he'
			| 'it'
			| 'ja'
			| 'ko'
			| 'lt'
			| 'no'
			| 'pl'
			| 'pt'
			| 'ro'
			| 'ru'
			| 'sl'
			| 'es'
			| 'sv'
			| 'th'
			| 'tr'
			| 'uk';
		/** Select the OCR engine to use for text recognition. Each engine may produce slightly different results. If `Tesseract` is selected, the `OcrLanguage` property must be explicitly set, as automatic language detection is not supported. */
		OcrEngine?: 'native' | 'tesseract';
		/** Set how PDF annotations are handled in the DOCX output: choose `textBox` to place each annotation as an editable text box near its anchor, `comment` to convert annotations into Word comments attached to the relevant text, or `none` to omit all annotations from the result. */
		Annotations?: 'textBox' | 'comment' | 'none';
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
		/** Conversion timeout in seconds. */
		Timeout?: number;
	};
	'pdf.toFacturx': {
		/** PDF file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Set page range or individual pages to convert. Example 1-10 or 1,2,5. Regardless of the range specified, a maximum of 10 pages will be processed per conversion. */
		PageRange?: string;
		/** Sets the password to open protected PDF. */
		Password?: string;
		/** Controls how PDF pages are read. Auto detects each page: pages with a text layer are read as exact text, scanned pages are read visually by the AI, so scanned and photographed invoices work without a separate OCR step. TextLayer trusts the embedded text only. Image renders every page as a… */
		ReadMode?: 'auto' | 'textLayer' | 'image';
		/** Conversion timeout in seconds. */
		Timeout?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
	};
	'pdf.toHtml': {
		/** PDF file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Set page range or individual pages to convert. Example 1-10 or 1,2,5. */
		PageRange?: string;
		/** Sets the password to open protected documents. */
		Password?: string;
		/** Persist exact formatting using text boxes. */
		Wysiwyg?: boolean;
		/** Defines how OCR is applied during conversion. `Auto` performs OCR only when needed. `Force` applies OCR to all pages. `Never` disables OCR entirely. */
		OcrMode?: 'auto' | 'force' | 'never';
		/** Configure the OCR language for text recognition as a BCP 47 code, for example `en`, `fr` or `zh-Hans`. If auto-detection fails, manually specify the language. */
		OcrLanguage?:
			| 'auto'
			| 'ar'
			| 'ca'
			| 'zh-Hans'
			| 'zh-Hant'
			| 'da'
			| 'nl'
			| 'en'
			| 'fi'
			| 'fr'
			| 'de'
			| 'el'
			| 'he'
			| 'it'
			| 'ja'
			| 'ko'
			| 'lt'
			| 'no'
			| 'pl'
			| 'pt'
			| 'ro'
			| 'ru'
			| 'sl'
			| 'es'
			| 'sv'
			| 'th'
			| 'tr'
			| 'uk';
		/** Select the OCR engine to use for text recognition. Each engine may produce slightly different results. If `Tesseract` is selected, the `OcrLanguage` property must be explicitly set, as automatic language detection is not supported. */
		OcrEngine?: 'native' | 'tesseract';
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
		/** Conversion timeout in seconds. */
		Timeout?: number;
	};
	'pdf.toJpg': {
		/** PDF file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Sets the password to open protected PDF. */
		Password?: string;
		/** Set page range or individual pages to convert. Example 1-10 or 1,2,5. */
		PageRange?: string;
		/** Set PDF page rotation before converting to image. */
		Rotate?: 'default' | 'none' | 'rotate90' | 'rotate180' | 'rotate270';
		/** Defines the options for cropping the page. */
		CropTo?: 'BoundingBox' | 'TrimBox' | 'MediaBox' | 'ArtBox' | 'BleedBox';
		/** Set output image resolution in dpi. */
		ImageResolution?: number;
		/** When set, the `Scale` parameter controls the output image size relative to its original dimensions and overrides `ImageWidth` and `ImageHeight`. It works in conjunction with `ImageResolution`: 100 preserves the original size, values below 100 reduce it, and values above 100 increase it. */
		Scale?: number;
		/** Image height in pixels. */
		ImageHeight?: number;
		/** Image width in pixels. */
		ImageWidth?: number;
		/** Gets or sets whether to scale the output image to fit within both ImageWidth and ImageHeight while maintaining the aspect ratio. When enabled, the image is sized to fit the more restrictive dimension. Requires both width and height to be specified. */
		FitToSize?: boolean;
		/** Applies a color to the transparent PDF background, thereby setting the background color of the generated images. You can specify a color name (e.g. `white` or `black`), or use color codes such as RGB (e.g. `255,0,0`) or HEX (e.g. `#FF0000`). To preserve transparency, set the property value to… */
		BackgroundColor?: string;
		/** Set output image quality. */
		ImageQuality?: number;
		/** Set image color space. */
		ColorSpace?: 'rgb' | 'cmyk' | 'gray' | 'monochrome';
		/** Set the number of bits per color channel in the output image. Higher values improve color precision and gradient smoothness but increase file size. */
		BitDepth?: 'default' | '1' | '2' | '4' | '8' | '16';
		/** Define the compression level (0–9). A higher value increases compression, reducing file size. For lossy formats (JPG), this decreases image quality; for lossless formats (PNG), it increases compression strength without affecting quality. */
		CompressionLevel?: number;
		/** Conversion timeout in seconds. */
		Timeout?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
	};
	'pdf.toJson': {
		/** PDF file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Set page range or individual pages to convert. Example 1-10 or 1,2,5. */
		PageRange?: string;
		/** Sets the password to open protected documents. */
		Password?: string;
		/** Defines how OCR is applied during conversion. `Auto` performs OCR only when needed. `Force` applies OCR to all pages. `Never` disables OCR entirely. */
		OcrMode?: 'auto' | 'force' | 'never';
		/** Configure the OCR language for text recognition as a BCP 47 code, for example `en`, `fr` or `zh-Hans`. If auto-detection fails, manually specify the language. */
		OcrLanguage?:
			| 'auto'
			| 'ar'
			| 'ca'
			| 'zh-Hans'
			| 'zh-Hant'
			| 'da'
			| 'nl'
			| 'en'
			| 'fi'
			| 'fr'
			| 'de'
			| 'el'
			| 'he'
			| 'it'
			| 'ja'
			| 'ko'
			| 'lt'
			| 'no'
			| 'pl'
			| 'pt'
			| 'ro'
			| 'ru'
			| 'sl'
			| 'es'
			| 'sv'
			| 'th'
			| 'tr'
			| 'uk';
		/** Include vector graphic elements in the JSON output. */
		IncludeGraphics?: boolean;
		/** Reconstruct table rows and cells from the detected table layout. */
		ExtractTableRows?: boolean;
		/** Controls how images appear in the JSON output. `Remove` keeps only the image marker with its position. `Embed` adds each image's content as a base64 data URI. `Describe` replaces the content with AI generated text: scanned text and tables are transcribed, charts and photos become short… */
		Images?: 'remove' | 'embed' | 'describe';
		/** Mark paragraphs that look like headings with a headingLevel field, detected by font size relative to the body text. */
		DetectHeadings?: boolean;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
		/** Conversion timeout in seconds. */
		Timeout?: number;
	};
	'pdf.toMd': {
		/** PDF file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Set page range or individual pages to convert. Example 1-10 or 1,2,5. */
		PageRange?: string;
		/** Sets the password to open protected documents. */
		Password?: string;
		/** Controls how images are handled in the resulting Markdown. `Embed` produces a self-contained document with images embedded as base64 data URIs. `Extract` saves images as separate files referenced by relative links, the result is a zip archive with the Markdown and image files, or a plain… */
		Images?: 'embed' | 'extract' | 'remove' | 'describe';
		/** The character used to mark bullet list items. Markdown allows a hyphen, an asterisk or a plus sign, all three are rendered the same. */
		ListBulletChar?: '-' | '*' | '+';
		/** Detect headings by font size in documents that use direct formatting instead of named heading styles, for example documents recreated from PDF. Documents with real heading styles are unaffected. */
		DetectHeadings?: boolean;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
		/** Conversion timeout in seconds. */
		Timeout?: number;
	};
	'pdf.toPcl': {
		/** PDF file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Set output file color mode. */
		ColorMode?: 'color' | 'monochrome';
		/** Defines the resolution for output document, measured in dots per inch (DPI). Higher DPI values produce better image quality but result in larger file sizes. */
		Resolution?: number;
		/** Conversion timeout in seconds. */
		Timeout?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
	};
	'pdf.toPdf': {
		/** PDF file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Embed fonts in PDF. */
		EmbedFonts?: boolean;
		/** Include in the output PDF document only the font characters that are used in the original document. */
		SubsetFonts?: boolean;
		/** Set PDF version. */
		PdfVersion?: '1.2' | '1.3' | '1.4' | '1.5' | '1.6' | '1.7' | '1.8' | '2.0';
		/** Provide a value to customize the PDF title. Otherwise, the default document title will be used. Use single quotes and a space (' ') to remove the title. */
		PdfTitle?: string;
		/** Provide a value to customize the PDF subject. Otherwise, the default document subject will be used. Use single quotes and a space (' ') to remove the subject. */
		PdfSubject?: string;
		/** Provide a value to customize the PDF author. Otherwise, the default document author will be used. Use single quotes and a space (' ') to remove the author. */
		PdfAuthor?: string;
		/** Provide a value to customize the PDF creator. Otherwise, the default document creator will be used. Use single quotes and a space (' ') to remove the creator. */
		PdfCreator?: string;
		/** Provide a value to customize the PDF producer. Otherwise, the default document producer will be used. Use single quotes and a space (' ') to remove the producer. */
		PdfProducer?: string;
		/** Provide a value to customize the PDF keywords. Otherwise, the default document keywords will be used. Use single quotes and a space (' ') to remove the keywords. */
		PdfKeywords?: string;
		/** Set the page number at which the PDF document should open. */
		OpenPage?: number;
		/** Set the default zoom percentage for when you open PDF files . */
		OpenZoom?:
			| 'Default'
			| 'ActualSize'
			| 'FitPage'
			| 'FitWidth'
			| 'FitHeight'
			| 'FitVisible'
			| '25'
			| '50'
			| '75'
			| '100'
			| '125'
			| '150'
			| '200'
			| '400'
			| '800'
			| '1600'
			| '2400'
			| '3200'
			| '6400';
		/** Set PDF color space. */
		ColorSpace?: 'Default' | 'RGB' | 'CMYK' | 'Gray';
		/** Conversion timeout in seconds. */
		Timeout?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
	};
	'pdf.toPdfa': {
		/** PDF file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Sets the password to open protected PDF. */
		Password?: string;
		/** Set PDF/A version. */
		PdfaVersion?:
			| 'pdfA1a'
			| 'pdfA1b'
			| 'pdfA2a'
			| 'pdfA2b'
			| 'pdfA2u'
			| 'pdfA3a'
			| 'pdfA3b'
			| 'pdfA3u'
			| 'pdfA4'
			| 'pdfA4e'
			| 'pdfA4f';
		/** Selects the e-invoice format to embed. Choosing any e-invoice format overrides the selected PDF/A version and outputs PDF/A-3. Requires a valid structured invoice XML. */
		InvoiceFormat?: 'none' | 'facturX' | 'zugferd1' | 'zugferd2';
		/** XML file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. Specifies the structured invoice XML (ZUGFeRD / Factur-X) to embed for hybrid-invoice compatibility. Required when `InvoiceFormat` is enabled. */
		InvoiceFile?: FileInput;
		/** Linearize PDF file and optimize for fast Web View. */
		Linearize?: boolean;
		/** Conversion timeout in seconds. */
		Timeout?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
	};
	'pdf.toPdfua': {
		/** PDF file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Sets the password to open protected PDF. */
		Password?: string;
		/** Linearize PDF file and optimize for fast Web View. */
		Linearize?: boolean;
		/** Conversion timeout in seconds. */
		Timeout?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
	};
	'pdf.toPng': {
		/** PDF file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Sets the password to open protected PDF. */
		Password?: string;
		/** Set page range or individual pages to convert. Example 1-10 or 1,2,5. */
		PageRange?: string;
		/** Set PDF page rotation before converting to image. */
		Rotate?: 'default' | 'none' | 'rotate90' | 'rotate180' | 'rotate270';
		/** Defines the options for cropping the page. */
		CropTo?: 'BoundingBox' | 'TrimBox' | 'MediaBox' | 'ArtBox' | 'BleedBox';
		/** Set output image resolution in dpi. */
		ImageResolution?: number;
		/** When set, the `Scale` parameter controls the output image size relative to its original dimensions and overrides `ImageWidth` and `ImageHeight`. It works in conjunction with `ImageResolution`: 100 preserves the original size, values below 100 reduce it, and values above 100 increase it. */
		Scale?: number;
		/** Image height in pixels. */
		ImageHeight?: number;
		/** Image width in pixels. */
		ImageWidth?: number;
		/** Gets or sets whether to scale the output image to fit within both ImageWidth and ImageHeight while maintaining the aspect ratio. When enabled, the image is sized to fit the more restrictive dimension. Requires both width and height to be specified. */
		FitToSize?: boolean;
		/** Applies a color to the transparent PDF background, thereby setting the background color of the generated images. You can specify a color name (e.g. `white` or `black`), or use color codes such as RGB (e.g. `255,0,0`) or HEX (e.g. `#FF0000`). To preserve transparency, set the property value to… */
		BackgroundColor?: string;
		/** Set image color space. */
		ColorSpace?: 'rgb' | 'cmyk' | 'gray' | 'monochrome';
		/** Set the number of bits per color channel in the output image. Higher values improve color precision and gradient smoothness but increase file size. */
		BitDepth?: 'default' | '1' | '2' | '4' | '8' | '16';
		/** Define the compression level (0–9). A higher value increases compression, reducing file size. For lossy formats (JPG), this decreases image quality; for lossless formats (PNG), it increases compression strength without affecting quality. */
		CompressionLevel?: number;
		/** Conversion timeout in seconds. */
		Timeout?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
	};
	'pdf.toPptx': {
		/** PDF file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Set page range or individual pages to convert. Example 1-10 or 1,2,5. */
		PageRange?: string;
		/** Sets the password to open protected documents. */
		Password?: string;
		/** Defines how OCR is applied during conversion. `Auto` performs OCR only when needed. `Force` applies OCR to all pages. `Never` disables OCR entirely. */
		OcrMode?: 'auto' | 'force' | 'never';
		/** Configure the OCR language for text recognition as a BCP 47 code, for example `en`, `fr` or `zh-Hans`. If auto-detection fails, manually specify the language. */
		OcrLanguage?:
			| 'auto'
			| 'ar'
			| 'ca'
			| 'zh-Hans'
			| 'zh-Hant'
			| 'da'
			| 'nl'
			| 'en'
			| 'fi'
			| 'fr'
			| 'de'
			| 'el'
			| 'he'
			| 'it'
			| 'ja'
			| 'ko'
			| 'lt'
			| 'no'
			| 'pl'
			| 'pt'
			| 'ro'
			| 'ru'
			| 'sl'
			| 'es'
			| 'sv'
			| 'th'
			| 'tr'
			| 'uk';
		/** Select the OCR engine to use for text recognition. Each engine may produce slightly different results. If `Tesseract` is selected, the `OcrLanguage` property must be explicitly set, as automatic language detection is not supported. */
		OcrEngine?: 'native' | 'tesseract';
		/** Embed fonts to output document. */
		EmbedFonts?: boolean;
		/** Specifies how text is recovered from PDFs that use non-standard encodings (NSE). When set to `auto`, the converter detects and recovers text only when needed; `always` forces NSE recovery for all text; and `never` disables it. */
		TextRecoveryMode?: 'auto' | 'always' | 'never';
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
		/** Conversion timeout in seconds. */
		Timeout?: number;
	};
	'pdf.toRtf': {
		/** PDF file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Set page range or individual pages to convert. Example 1-10 or 1,2,5. */
		PageRange?: string;
		/** Sets the password to open protected documents. */
		Password?: string;
		/** Controls how the original PDF page layout is reconstructed in the output: choose `flowing` to produce editable flowing text, `nocolumns` to produce editable flowing text forced into a single column, `continuous` to preserve the layout using continuous text frames, or `exact` to reproduce the… */
		Layout?: 'flowing' | 'continuous' | 'exact' | 'nocolumns';
		/** Defines how OCR is applied during conversion. `Auto` performs OCR only when needed. `Force` applies OCR to all pages. `Never` disables OCR entirely. */
		OcrMode?: 'auto' | 'force' | 'never';
		/** Configure the OCR language for text recognition as a BCP 47 code, for example `en`, `fr` or `zh-Hans`. If auto-detection fails, manually specify the language. */
		OcrLanguage?:
			| 'auto'
			| 'ar'
			| 'ca'
			| 'zh-Hans'
			| 'zh-Hant'
			| 'da'
			| 'nl'
			| 'en'
			| 'fi'
			| 'fr'
			| 'de'
			| 'el'
			| 'he'
			| 'it'
			| 'ja'
			| 'ko'
			| 'lt'
			| 'no'
			| 'pl'
			| 'pt'
			| 'ro'
			| 'ru'
			| 'sl'
			| 'es'
			| 'sv'
			| 'th'
			| 'tr'
			| 'uk';
		/** Select the OCR engine to use for text recognition. Each engine may produce slightly different results. If `Tesseract` is selected, the `OcrLanguage` property must be explicitly set, as automatic language detection is not supported. */
		OcrEngine?: 'native' | 'tesseract';
		/** Set how PDF annotations are handled in the DOCX output: choose `textBox` to place each annotation as an editable text box near its anchor, `comment` to convert annotations into Word comments attached to the relevant text, or `none` to omit all annotations from the result. */
		Annotations?: 'textBox' | 'comment' | 'none';
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
		/** Conversion timeout in seconds. */
		Timeout?: number;
	};
	'pdf.toSvg': {
		/** PDF file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Set page range or individual pages to convert. Example 1-10 or 1,2,5. */
		PageRange?: string;
		/** Sets the password to open protected documents. */
		Password?: string;
		/** Set output image resolution in dpi. */
		ImageResolution?: number;
		/** If set to true, the barcode will be generated using recommended proportions based on the larger dimension. */
		ScaleProportions?: boolean;
		/** Image height in pixels. */
		ImageHeight?: number;
		/** Image width in pixels. */
		ImageWidth?: number;
		/** Control the use of text and graphics subsample antialiasing. The subsampling box size should be 8 bits for optimum text antialiasing, but smaller values can be used for faster rendering. */
		ImageAntialiasing?: number;
		/** Rotate image by angle. */
		Rotate?: number;
		/** Add alpha channel to image, setting pixels matching color to transparent. Values accepted are RGBA, CMYK hex string, color name or RGB format like this 255,255,255 (RED=255, GREEN=255, BLUE=255) or 255,255,255,150 with alpha chanel. */
		TransparentColor?: string;
		/** Conversion timeout in seconds. */
		Timeout?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
	};
	'pdf.toTiff': {
		/** PDF file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Sets the password to open protected PDF. */
		Password?: string;
		/** Set page range or individual pages to convert. Example 1-10 or 1,2,5. */
		PageRange?: string;
		/** Set PDF page rotation before converting to image. */
		Rotate?: 'default' | 'none' | 'rotate90' | 'rotate180' | 'rotate270';
		/** Defines the options for cropping the page. */
		CropTo?: 'BoundingBox' | 'TrimBox' | 'MediaBox' | 'ArtBox' | 'BleedBox';
		/** Set output image resolution in dpi. */
		ImageResolution?: number;
		/** When set, the `Scale` parameter controls the output image size relative to its original dimensions and overrides `ImageWidth` and `ImageHeight`. It works in conjunction with `ImageResolution`: 100 preserves the original size, values below 100 reduce it, and values above 100 increase it. */
		Scale?: number;
		/** Image height in pixels. */
		ImageHeight?: number;
		/** Image width in pixels. */
		ImageWidth?: number;
		/** Gets or sets whether to scale the output image to fit within both ImageWidth and ImageHeight while maintaining the aspect ratio. When enabled, the image is sized to fit the more restrictive dimension. Requires both width and height to be specified. */
		FitToSize?: boolean;
		/** Applies a color to the transparent PDF background, thereby setting the background color of the generated images. You can specify a color name (e.g. `white` or `black`), or use color codes such as RGB (e.g. `255,0,0`) or HEX (e.g. `#FF0000`). To preserve transparency, set the property value to… */
		BackgroundColor?: string;
		/** Create multi-page TIFF file. */
		MultiPage?: boolean;
		/** Set color mode for result Tiff image. */
		ColorMode?: 'default' | 'cmyk' | 'grayscale' | 'bitonal';
		/** Set the number of bits per color channel in the output image. Higher values improve color precision and gradient smoothness but increase file size. */
		BitDepth?: 'default' | '1' | '2' | '4' | '8' | '16';
		/** Define the compression level (0–9). A higher value increases compression, reducing file size. For lossy formats (JPG), this decreases image quality; for lossless formats (PNG), it increases compression strength without affecting quality. */
		CompressionLevel?: number;
		/** Conversion timeout in seconds. */
		Timeout?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
	};
	'pdf.toTiffFax': {
		/** PDF file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Set page range or individual pages to convert. Example 1-10 or 1,2,5. */
		PageRange?: string;
		/** Sets the password to open protected documents. */
		Password?: string;
		/** Set TIFF FAX type. */
		TiffType?:
			| 'monochromeg3'
			| 'monochromeg32d'
			| 'monochromeg4'
			| 'monochromelzw'
			| 'monochromepackbits';
		/** Set output image resolution in dpi. */
		ImageResolution?: '204x98' | '204x196';
		/** Image width in pixels. */
		ImageWidth?: '1728' | '2048' | '2482';
		/** Create multi-page TIFF file. */
		MultiPage?: boolean;
		/** Defines the options for cropping the page. */
		CropTo?: 'BoundingBox' | 'TrimBox' | 'MediaBox' | 'ArtBox' | 'BleedBox';
		/** Conversion timeout in seconds. */
		Timeout?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
	};
	'pdf.toTxt': {
		/** PDF file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Set page range or individual pages to convert. Example 1-10 or 1,2,5. */
		PageRange?: string;
		/** Sets the password to open protected documents. */
		Password?: string;
		/** Defines how OCR is applied during conversion. `Auto` performs OCR only when needed. `Force` applies OCR to all pages. `Never` disables OCR entirely. */
		OcrMode?: 'auto' | 'force' | 'never';
		/** Configure the OCR language for text recognition as a BCP 47 code, for example `en`, `fr` or `zh-Hans`. If auto-detection fails, manually specify the language. */
		OcrLanguage?:
			| 'auto'
			| 'ar'
			| 'ca'
			| 'zh-Hans'
			| 'zh-Hant'
			| 'da'
			| 'nl'
			| 'en'
			| 'fi'
			| 'fr'
			| 'de'
			| 'el'
			| 'he'
			| 'it'
			| 'ja'
			| 'ko'
			| 'lt'
			| 'no'
			| 'pl'
			| 'pt'
			| 'ro'
			| 'ru'
			| 'sl'
			| 'es'
			| 'sv'
			| 'th'
			| 'tr'
			| 'uk';
		/** Persist formatting while extracting text. Only works when RemoveHeadersFooters and RemoveFootnotes properties are disabled. */
		IncludeFormatting?: boolean;
		/** Split each page to different result file. */
		SplitPages?: boolean;
		/** Remove headers and footers from the document. */
		RemoveHeadersFooters?: boolean;
		/** Remove footnotes from the document. */
		RemoveFootnotes?: boolean;
		/** Remove tables from the document. */
		RemoveTables?: boolean;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
		/** Conversion timeout in seconds. */
		Timeout?: number;
	};
	'pdf.toWebp': {
		/** PDF file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Set page range or individual pages to convert. Example 1-10 or 1,2,5. */
		PageRange?: string;
		/** Sets the password to open protected documents. */
		Password?: string;
		/** Set output image resolution in dpi. */
		ImageResolution?: number;
		/** If set to true, the barcode will be generated using recommended proportions based on the larger dimension. */
		ScaleProportions?: boolean;
		/** Image height in pixels. */
		ImageHeight?: number;
		/** Image width in pixels. */
		ImageWidth?: number;
		/** Control the use of text and graphics subsample antialiasing. The subsampling box size should be 8 bits for optimum text antialiasing, but smaller values can be used for faster rendering. */
		ImageAntialiasing?: number;
		/** Rotate image by angle. */
		Rotate?: number;
		/** Add alpha channel to image, setting pixels matching color to transparent. Values accepted are RGBA, CMYK hex string, color name or RGB format like this 255,255,255 (RED=255, GREEN=255, BLUE=255) or 255,255,255,150 with alpha chanel. */
		TransparentColor?: string;
		/** Set output image quality. */
		ImageQuality?: number;
		/** Conversion timeout in seconds. */
		Timeout?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
	};
	'pdf.toXlsx': {
		/** PDF file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Set page range or individual pages to convert. Example 1-10 or 1,2,5. */
		PageRange?: string;
		/** Sets the password to open protected documents. */
		Password?: string;
		/** Defines how OCR is applied during conversion. `Auto` performs OCR only when needed. `Force` applies OCR to all pages. `Never` disables OCR entirely. */
		OcrMode?: 'auto' | 'force' | 'never';
		/** Configure the OCR language for text recognition as a BCP 47 code, for example `en`, `fr` or `zh-Hans`. If auto-detection fails, manually specify the language. */
		OcrLanguage?:
			| 'auto'
			| 'ar'
			| 'ca'
			| 'zh-Hans'
			| 'zh-Hant'
			| 'da'
			| 'nl'
			| 'en'
			| 'fi'
			| 'fr'
			| 'de'
			| 'el'
			| 'he'
			| 'it'
			| 'ja'
			| 'ko'
			| 'lt'
			| 'no'
			| 'pl'
			| 'pt'
			| 'ro'
			| 'ru'
			| 'sl'
			| 'es'
			| 'sv'
			| 'th'
			| 'tr'
			| 'uk';
		/** Select the OCR engine to use for text recognition. Each engine may produce slightly different results. If `Tesseract` is selected, the `OcrLanguage` property must be explicitly set, as automatic language detection is not supported. */
		OcrEngine?: 'native' | 'tesseract';
		/** Include non-table content in an excel file, like images and paragraphs. */
		IncludeFormatting?: boolean;
		/** Combine extracted tables into a single sheet. */
		SingleSheet?: boolean;
		/** Defines the character used as a decimal separator in numeric values. - **auto** _(default)_: Automatically detects the decimal separator based on the formatting within the document. - **period**: Forces usage of period (`.`) as the decimal separator. - **comma**: Forces usage of comma (`,`) as… */
		DecimalSeparator?: 'auto' | 'period' | 'comma';
		/** Defines the character used as a thousands separator in numeric values. - **auto** _(default)_: Automatically detects the thousands separator based on the formatting within the document. - **period**: Forces usage of period (`.`) as the thousands separator. - **comma**: Forces usage of comma… */
		ThousandsSeparator?: 'auto' | 'period' | 'comma' | 'space';
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
		/** Conversion timeout in seconds. */
		Timeout?: number;
	};
	'pdf.toZugferd': {
		/** PDF file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Set page range or individual pages to convert. Example 1-10 or 1,2,5. Regardless of the range specified, a maximum of 10 pages will be processed per conversion. */
		PageRange?: string;
		/** Sets the password to open protected PDF. */
		Password?: string;
		/** Controls how PDF pages are read. Auto detects each page: pages with a text layer are read as exact text, scanned pages are read visually by the AI, so scanned and photographed invoices work without a separate OCR step. TextLayer trusts the embedded text only. Image renders every page as a… */
		ReadMode?: 'auto' | 'textLayer' | 'image';
		/** Conversion timeout in seconds. */
		Timeout?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
	};
	'pdf.translate': {
		/** PDF file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Set page range to convert. The parameter understands digits and the keywords even, odd and last. Example: 1,2,5-last. */
		PageRange?: string;
		/** Sets the password to open protected PDF. */
		Password?: string;
		/** Sets the language to translate the document into, as a BCP 47 code, for example `en`, `de` or `zh-Hans`. */
		TargetLanguage?:
			| 'ar'
			| 'ca'
			| 'zh-Hans'
			| 'zh-Hant'
			| 'da'
			| 'nl'
			| 'en'
			| 'fi'
			| 'fr'
			| 'de'
			| 'el'
			| 'he'
			| 'hi'
			| 'id'
			| 'it'
			| 'ja'
			| 'ko'
			| 'lt'
			| 'no'
			| 'pl'
			| 'pt'
			| 'ro'
			| 'ru'
			| 'sl'
			| 'es'
			| 'sv'
			| 'th'
			| 'tr'
			| 'uk'
			| 'vi';
		/** Sets the language of the document as a BCP 47 code, for example `en`, `de` or `zh-Hans`. Use `auto` to detect it automatically. */
		SourceLanguage?:
			| 'auto'
			| 'ar'
			| 'ca'
			| 'zh-Hans'
			| 'zh-Hant'
			| 'da'
			| 'nl'
			| 'en'
			| 'fi'
			| 'fr'
			| 'de'
			| 'el'
			| 'he'
			| 'hi'
			| 'id'
			| 'it'
			| 'ja'
			| 'ko'
			| 'lt'
			| 'no'
			| 'pl'
			| 'pt'
			| 'ro'
			| 'ru'
			| 'sl'
			| 'es'
			| 'sv'
			| 'th'
			| 'tr'
			| 'uk'
			| 'vi';
		/** The `TranslationMode` setting controls how the document is read before it is translated. `Fast` is the default and translates the parts of the document side by side. `Thorough` lets the AI read the whole document first, so a term or a name gets the same translation on every page, at the price of… */
		TranslationMode?: 'fast' | 'thorough';
		/** Keeps every source page in the result, right before its translated page, so the two can be compared. A 3-page document gives 6 pages. */
		IncludeSourcePages?: boolean;
		/** Optional notes that guide the translation, such as what the document is about, who reads it, the tone to take or the terms to use. Example: `A service contract for a car workshop. Formal tone. Translate Invoice as Rechnung.` */
		TranslationContext?: string;
		/** Sets the font of the translated text. `auto` follows the fonts of the source text. Letters the font does not have are set in a similar font that has them. Contact us if you are looking for a specific font that is missing from the list. */
		FontName?:
			| 'auto'
			| 'arial'
			| 'calibri'
			| 'cambria'
			| 'consolas'
			| 'courierNew'
			| 'georgia'
			| 'segoeUi'
			| 'tahoma'
			| 'timesNewRoman'
			| 'verdana';
		/** Conversion timeout in seconds. */
		Timeout?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
	};
	'pdf.unprotect': {
		/** PDF file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Enter user password to remove User protection. Leave the parameter empty to remove Owner protection. */
		Password?: string;
		/** Conversion timeout in seconds. */
		Timeout?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
	};
	'pdfa.validate': {
		/** PDF file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Sets the password to open protected PDF. */
		Password?: string;
		/** Set target PDF/A conformance. Validate against a specific version, or use `auto` to detect the document’s claimed level. */
		ExpectedConformance?:
			| 'auto'
			| 'pdfA1a'
			| 'pdfA1b'
			| 'pdfA2a'
			| 'pdfA2b'
			| 'pdfA2u'
			| 'pdfA3a'
			| 'pdfA3b'
			| 'pdfA3u'
			| 'pdfA4'
			| 'pdfA4e'
			| 'pdfA4f';
		/** Conversion timeout in seconds. */
		Timeout?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
	};
	'peppol.toPdf': {
		/** XML file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** DOCX file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. Optional custom DOCX template used to render the Peppol invoice. The Peppol BIS Billing 3.0 (UBL) XML supplied as the source file is parsed and its values… */
		PeppolTemplateFile?: FileInput;
		/** When enabled, supplier and customer contact details (name, phone, email) are included in the rendered invoice; when disabled, the contact block is hidden. Takes effect by default when the bundled template is used. When a custom `PeppolTemplateFile` is supplied, the contact block must be wrapped… */
		ShowContactDetails?: boolean;
		/** When enabled, the invoice note is included in the rendered invoice; when disabled, the note block is hidden. Takes effect by default when the bundled template is used. When a custom `PeppolTemplateFile` is supplied, the note block must be wrapped with `{{#IF ShowNote}} ... {{#ENDIF ShowNote}}`… */
		ShowNote?: boolean;
		/** Conversion timeout in seconds. */
		Timeout?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
	};
	'png.compress': {
		/** PNG file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Image compression level. */
		CompressionLevel?: 'Lossless' | 'Good' | 'Extreme';
		/** Compress the image to a target size, given as a percentage of the original file size. A lower value produces a smaller file, so `20` aims for roughly 20% of the original size and `90` applies only light compression. Overrides `CompressionLevel` unless it is set to `lossless`. */
		CompressionPercentage?: number;
		/** Compress the image to a target file size in kilobytes. A lower value produces a smaller file. This is a best-effort target: the result is the closest size at or below the requested value that the format allows. Overrides `CompressionLevel` unless it is set to `lossless`. */
		CompressionFileSize?: number;
		/** Conversion timeout in seconds. */
		Timeout?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
	};
	'png.toDocx': {
		/** PNG file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Set the page horizontal margin in millimeters (mm). */
		MarginHorizontal?: number;
		/** Set the page vertical margin in millimeters (mm). */
		MarginVertical?: number;
		/** The property scales each image to fit a given page size. */
		PageSize?:
			| 'default'
			| 'a0'
			| 'a1'
			| 'a2'
			| 'a3'
			| 'a4'
			| 'a5'
			| 'a6'
			| 'a7'
			| 'a8'
			| 'a9'
			| 'a10'
			| 'letter'
			| 'legal';
		/** Set page orientation. Works only with the PageSize property when it is set to a value other than the Image size. */
		PageOrientation?: 'default' | 'portrait' | 'landscape';
		/** Enable optical character recognition(OCR). */
		EnableOcr?: boolean;
		/** Configure the OCR language for text recognition as a BCP 47 code, for example `en`, `fr` or `zh-Hans`. If auto-detection fails, manually specify the language. */
		OcrLanguage?:
			| 'auto'
			| 'ar'
			| 'ca'
			| 'zh-Hans'
			| 'zh-Hant'
			| 'da'
			| 'nl'
			| 'en'
			| 'fi'
			| 'fr'
			| 'de'
			| 'el'
			| 'he'
			| 'it'
			| 'ja'
			| 'ko'
			| 'lt'
			| 'no'
			| 'pl'
			| 'pt'
			| 'ro'
			| 'ru'
			| 'sl'
			| 'es'
			| 'sv'
			| 'th'
			| 'tr'
			| 'uk';
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
		/** Conversion timeout in seconds. */
		Timeout?: number;
	};
	'png.toGif': {
		/** PNG files. Each is a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		Files: Array<FileInput>;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Set output image resolution in dpi. */
		ImageResolution?: number;
		/** Scale the output image. If ScaleImage is False output document will be stripped to ImageHeight / ImageWidth, if ScalePage is True output document will be scaled to ImageHeight / ImageWidth. */
		ScaleImage?: boolean;
		/** If set to true, the barcode will be generated using recommended proportions based on the larger dimension. */
		ScaleProportions?: boolean;
		/** Scaling only if the input image is larger than the output. */
		ScaleIfLarger?: boolean;
		/** Image height in pixels. */
		ImageHeight?: number;
		/** Image width in pixels. */
		ImageWidth?: number;
		/** Specifies whether the image parser should use image interpolation. Enabling image interpolation will result in higher quality for scaled images at the expense of speed. */
		ImageInterpolation?: boolean;
		/** Read animation values AnimationIterations and AnimationDelay from GIF file. Only works if GIF file is added to file list. */
		PersistAnimation?: boolean;
		/** Delay time, in 1/100 of a second, before displaying the next frame in an animated sequence. Default is 100 (1 second). */
		AnimationDelay?: number;
		/** Set the number of iterations to loop an animation. Zero is infinity. */
		AnimationIterations?: number;
		/** Conversion timeout in seconds. */
		Timeout?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
	};
	'png.toJpg': {
		/** PNG file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Set output image resolution in dpi. */
		ImageResolution?: number;
		/** Scale the output image. If ScaleImage is False output document will be stripped to ImageHeight / ImageWidth, if ScalePage is True output document will be scaled to ImageHeight / ImageWidth. */
		ScaleImage?: boolean;
		/** If set to true, the barcode will be generated using recommended proportions based on the larger dimension. */
		ScaleProportions?: boolean;
		/** Scaling only if the input image is larger than the output. */
		ScaleIfLarger?: boolean;
		/** Image height in pixels. */
		ImageHeight?: number;
		/** Image width in pixels. */
		ImageWidth?: number;
		/** Specifies whether the image parser should use image interpolation. Enabling image interpolation will result in higher quality for scaled images at the expense of speed. */
		ImageInterpolation?: boolean;
		/** Set a color on the alpha (transparent) channel. Values accepted are RGBA or CMYK hex string, color name or RGB format like this 255,255,255 (RED=255, GREEN=255, BLUE=255). */
		AlphaColor?: string;
		/** Set image color space. */
		ColorSpace?: 'default' | 'rgb' | 'srgb' | 'cmyk' | 'gray';
		/** Set output image quality. */
		ImageQuality?: number;
		/** Conversion timeout in seconds. */
		Timeout?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
	};
	'png.toPdf': {
		/** PNG file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Rotate the image by a specified degree. For automatic rotation using EXIF data in TIFF and JPEG images, leave this property empty. */
		Rotate?: number;
		/** Set image color space. */
		ColorSpace?: 'default' | 'rgb' | 'srgb' | 'cmyk' | 'gray';
		/** Set image color profile. Some profiles will override the ColorSpace property. */
		ColorProfile?: 'default' | 'isocoatedv2';
		/** Set the page horizontal margin in millimeters (mm). */
		MarginHorizontal?: number;
		/** Set the page vertical margin in millimeters (mm). */
		MarginVertical?: number;
		/** The property scales each image to fit a given page size. */
		PageSize?:
			| 'default'
			| 'a0'
			| 'a1'
			| 'a2'
			| 'a3'
			| 'a4'
			| 'a5'
			| 'a6'
			| 'a7'
			| 'a8'
			| 'a9'
			| 'a10'
			| 'letter'
			| 'legal';
		/** Set page orientation. Works only with the PageSize property when it is set to a value other than the Image size. */
		PageOrientation?: 'default' | 'portrait' | 'landscape';
		/** Create PDF/A-1b compliant document. */
		Pdfa?: boolean;
		/** Conversion timeout in seconds. */
		Timeout?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
	};
	'png.toPng': {
		/** PNG file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Set output image resolution in dpi. */
		ImageResolution?: number;
		/** Scale the output image. If ScaleImage is False output document will be stripped to ImageHeight / ImageWidth, if ScalePage is True output document will be scaled to ImageHeight / ImageWidth. */
		ScaleImage?: boolean;
		/** If set to true, the barcode will be generated using recommended proportions based on the larger dimension. */
		ScaleProportions?: boolean;
		/** Scaling only if the input image is larger than the output. */
		ScaleIfLarger?: boolean;
		/** Image height in pixels. */
		ImageHeight?: number;
		/** Image width in pixels. */
		ImageWidth?: number;
		/** Specifies whether the image parser should use image interpolation. Enabling image interpolation will result in higher quality for scaled images at the expense of speed. */
		ImageInterpolation?: boolean;
		/** Add alpha channel to image, setting pixels matching color to transparent. Values accepted are RGBA, CMYK hex string, color name or RGB format like this 255,255,255 (RED=255, GREEN=255, BLUE=255) or 255,255,255,150 with alpha chanel. */
		TransparentColor?: string;
		/** Conversion timeout in seconds. */
		Timeout?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
	};
	'png.toPnm': {
		/** PNG file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Set output image resolution in dpi. */
		ImageResolution?: number;
		/** Scale the output image. If ScaleImage is False output document will be stripped to ImageHeight / ImageWidth, if ScalePage is True output document will be scaled to ImageHeight / ImageWidth. */
		ScaleImage?: boolean;
		/** If set to true, the barcode will be generated using recommended proportions based on the larger dimension. */
		ScaleProportions?: boolean;
		/** Scaling only if the input image is larger than the output. */
		ScaleIfLarger?: boolean;
		/** Image height in pixels. */
		ImageHeight?: number;
		/** Image width in pixels. */
		ImageWidth?: number;
		/** Specifies whether the image parser should use image interpolation. Enabling image interpolation will result in higher quality for scaled images at the expense of speed. */
		ImageInterpolation?: boolean;
		/** Conversion timeout in seconds. */
		Timeout?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
	};
	'png.toPptx': {
		/** PNG file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Set the page horizontal margin in millimeters (mm). */
		MarginHorizontal?: number;
		/** Set the page vertical margin in millimeters (mm). */
		MarginVertical?: number;
		/** The property scales each image to fit a given page size. */
		PageSize?:
			| 'default'
			| 'a0'
			| 'a1'
			| 'a2'
			| 'a3'
			| 'a4'
			| 'a5'
			| 'a6'
			| 'a7'
			| 'a8'
			| 'a9'
			| 'a10'
			| 'letter'
			| 'legal';
		/** Set page orientation. Works only with the PageSize property when it is set to a value other than the Image size. */
		PageOrientation?: 'default' | 'portrait' | 'landscape';
		/** Enable optical character recognition(OCR). */
		EnableOcr?: boolean;
		/** Configure the OCR language for text recognition as a BCP 47 code, for example `en`, `fr` or `zh-Hans`. If auto-detection fails, manually specify the language. */
		OcrLanguage?:
			| 'auto'
			| 'ar'
			| 'ca'
			| 'zh-Hans'
			| 'zh-Hant'
			| 'da'
			| 'nl'
			| 'en'
			| 'fi'
			| 'fr'
			| 'de'
			| 'el'
			| 'he'
			| 'it'
			| 'ja'
			| 'ko'
			| 'lt'
			| 'no'
			| 'pl'
			| 'pt'
			| 'ro'
			| 'ru'
			| 'sl'
			| 'es'
			| 'sv'
			| 'th'
			| 'tr'
			| 'uk';
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
		/** Conversion timeout in seconds. */
		Timeout?: number;
	};
	'png.toSvg': {
		/** PNG file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Choose a vectorization preset with general tracing settings suited for different image types. When a preset is selected, all converter options except `ColorMode` are ignored. Presets provide ready-made configurations for producing consistent and balanced SVG results. */
		Preset?:
			| 'none'
			| 'detailed'
			| 'crisp'
			| 'graphic'
			| 'illustration'
			| 'noisyScan';
		/** Determines whether the image is traced in black-and-white or in full color. */
		ColorMode?: 'color' | 'bw';
		/** Defines how color regions are arranged in the output SVG-either as cut-out layers or stacked overlays. */
		Layering?: 'cutout' | 'stacked';
		/** Removes small isolated regions during tracing. */
		FilterSpeckle?: number;
		/** Sets the quantization level for color reduction. */
		ColorPrecision?: number;
		/** Controls how gradient transitions are divided into color steps. */
		GradientStep?: number;
		/** Defines how shapes are approximated during tracing. The `Pixel` mode follows exact pixel boundaries with minimal smoothing, `Polygon` forms straight-edged paths with sharp corners, and `Spline` generates smooth, continuous curves for more natural shapes. */
		CurveMode?: 'pixel' | 'polygon' | 'spline';
		/** Determines sensitivity for detecting corners versus smooth curves. Effective only when `CurveMode` is set to **Spline**. */
		CornerThreshold?: number;
		/** Sets the average length of path segments. Effective only when `CurveMode` is set to **Spline**. */
		SegmentLength?: number;
		/** Defines the threshold for merging adjacent short path segments into longer ones. Effective only when `CurveMode` is set to **Spline**. */
		SpliceThreshold?: number;
		/** Image height in pixels. */
		ImageHeight?: number;
		/** Image width in pixels. */
		ImageWidth?: number;
		/** Conversion timeout in seconds. */
		Timeout?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
	};
	'png.toTiff': {
		/** PNG file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Set output image resolution in dpi. */
		ImageResolution?: number;
		/** Scale the output image. If ScaleImage is False output document will be stripped to ImageHeight / ImageWidth, if ScalePage is True output document will be scaled to ImageHeight / ImageWidth. */
		ScaleImage?: boolean;
		/** If set to true, the barcode will be generated using recommended proportions based on the larger dimension. */
		ScaleProportions?: boolean;
		/** Scaling only if the input image is larger than the output. */
		ScaleIfLarger?: boolean;
		/** Image height in pixels. */
		ImageHeight?: number;
		/** Image width in pixels. */
		ImageWidth?: number;
		/** Specifies whether the image parser should use image interpolation. Enabling image interpolation will result in higher quality for scaled images at the expense of speed. */
		ImageInterpolation?: boolean;
		/** Create multi-page TIFF file. */
		MultiPage?: boolean;
		/** Set output image quality. */
		ImageQuality?: number;
		/** Conversion timeout in seconds. */
		Timeout?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
	};
	'png.toTxt': {
		/** PNG file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Enables advanced image preprocessing (e.g., deskew, thresholding, resizing, sharpening) to enhance text clarity and improve OCR accuracy at the cost of increased processing time. Applies to the fast OCR quality only. */
		Preprocessing?: boolean;
		/** The `OcrQuality` setting controls the speed and accuracy trade-off of text recognition. `Fast` is the default and processes pages quickly. `Enhanced` uses a more advanced recognition engine that reads low quality scans, photos, small print, rotated text and clear handwriting much better, at the… */
		OcrQuality?: 'fast' | 'enhanced';
		/** Set the OCR language as a BCP 47 code, for example `en`, `fr` or `zh-Hans`. Ask support to add your language if missing. */
		OcrLanguage?:
			| 'ar'
			| 'ca'
			| 'zh-Hans'
			| 'zh-Hant'
			| 'da'
			| 'nl'
			| 'en'
			| 'fi'
			| 'fr'
			| 'de'
			| 'el'
			| 'he'
			| 'it'
			| 'ja'
			| 'ko'
			| 'lt'
			| 'no'
			| 'pl'
			| 'pt'
			| 'ro'
			| 'ru'
			| 'sl'
			| 'es'
			| 'sv'
			| 'th'
			| 'tr'
			| 'uk';
		/** Conversion timeout in seconds. */
		Timeout?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
	};
	'png.toWebp': {
		/** PNG file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Set output image resolution in dpi. */
		ImageResolution?: number;
		/** Scale the output image. If ScaleImage is False output document will be stripped to ImageHeight / ImageWidth, if ScalePage is True output document will be scaled to ImageHeight / ImageWidth. */
		ScaleImage?: boolean;
		/** If set to true, the barcode will be generated using recommended proportions based on the larger dimension. */
		ScaleProportions?: boolean;
		/** Scaling only if the input image is larger than the output. */
		ScaleIfLarger?: boolean;
		/** Image height in pixels. */
		ImageHeight?: number;
		/** Image width in pixels. */
		ImageWidth?: number;
		/** Specifies whether the image parser should use image interpolation. Enabling image interpolation will result in higher quality for scaled images at the expense of speed. */
		ImageInterpolation?: boolean;
		/** Set image color space. */
		ColorSpace?: 'default' | 'rgb' | 'srgb' | 'cmyk' | 'gray';
		/** Set output image quality. */
		ImageQuality?: number;
		/** Conversion timeout in seconds. */
		Timeout?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
	};
	'po.translate': {
		/** PO file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** When enabled, this option allows the API to re-translate strings that already have existing translations in the PO file. This is useful when updating outdated or low-quality translations. */
		OverwriteTranslations?: boolean;
		/** Optional file-level context that guides the translation engine. Provide a short description of the product, audience, or domain. The context is applied to improve tone, terminology, and overall translation accuracy. */
		TranslationContext?: string;
		/** Defines the source language for translation engine. Set concrete language or use `auto`, to let the engine detect the source language automatically. */
		SourceLanguage?:
			| 'auto'
			| 'ar'
			| 'ca'
			| 'zh-cn'
			| 'zh-tw'
			| 'da'
			| 'nl'
			| 'en'
			| 'fi'
			| 'fr'
			| 'de'
			| 'el'
			| 'he'
			| 'hi'
			| 'id'
			| 'ko'
			| 'it'
			| 'ja'
			| 'no'
			| 'pl'
			| 'pt'
			| 'ro'
			| 'ru'
			| 'sl'
			| 'es'
			| 'sv'
			| 'tr'
			| 'uk'
			| 'vi'
			| 'th';
		/** Sets the target language for translation. Use `auto` to retain the language already defined in the PO file, or choose a specific language to overwrite it. */
		TargetLanguage?:
			| 'auto'
			| 'ar'
			| 'ca'
			| 'zh-cn'
			| 'zh-tw'
			| 'da'
			| 'nl'
			| 'en'
			| 'fi'
			| 'fr'
			| 'de'
			| 'el'
			| 'he'
			| 'hi'
			| 'id'
			| 'ko'
			| 'it'
			| 'ja'
			| 'no'
			| 'pl'
			| 'pt'
			| 'ro'
			| 'ru'
			| 'sl'
			| 'es'
			| 'sv'
			| 'tr'
			| 'uk'
			| 'vi'
			| 'th';
		/** Conversion timeout in seconds. */
		Timeout?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
	};
	'potx.toJpg': {
		/** POTX file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Set page range or individual pages to convert. Example 1-10 or 1,2,5. */
		PageRange?: string;
		/** Sets the password to open protected documents. */
		Password?: string;
		/** Include hidden slides while converting. */
		ConvertHiddenSlides?: boolean;
		/** Set output image resolution in dpi. */
		ImageResolution?: number;
		/** Image height in pixels. */
		ImageHeight?: number;
		/** Image width in pixels. */
		ImageWidth?: number;
		/** Set output image quality. */
		ImageQuality?: number;
		/** Conversion timeout in seconds. */
		Timeout?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
	};
	'potx.toPdf': {
		/** POTX file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Set page range or individual pages to convert. Example 1-10 or 1,2,5. */
		PageRange?: string;
		/** Sets the password to open protected documents. */
		Password?: string;
		/** Include hidden slides while converting. */
		ConvertHiddenSlides?: boolean;
		/** Include document metadata such as title, author, and keywords in the output document. */
		IncludeMetadata?: boolean;
		/** Choose how speaker notes will be converted. */
		ConvertSpeakerNotes?: 'Disabled' | 'SeparatePage' | 'PageComments';
		/** Embed fonts in PDF. */
		EmbedFonts?: boolean;
		/** Create PDF/A-3a compliant document. */
		Pdfa?: boolean;
		/** Conversion timeout in seconds. */
		Timeout?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
	};
	'potx.toPng': {
		/** POTX file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Set page range or individual pages to convert. Example 1-10 or 1,2,5. */
		PageRange?: string;
		/** Sets the password to open protected documents. */
		Password?: string;
		/** Include hidden slides while converting. */
		ConvertHiddenSlides?: boolean;
		/** Set output image resolution in dpi. */
		ImageResolution?: number;
		/** Image height in pixels. */
		ImageHeight?: number;
		/** Image width in pixels. */
		ImageWidth?: number;
		/** Conversion timeout in seconds. */
		Timeout?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
	};
	'potx.toPptx': {
		/** POTX file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Sets the password to open protected documents. */
		Password?: string;
		/** Conversion timeout in seconds. */
		Timeout?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
	};
	'potx.toTiff': {
		/** POTX file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Set page range or individual pages to convert. Example 1-10 or 1,2,5. */
		PageRange?: string;
		/** Sets the password to open protected documents. */
		Password?: string;
		/** Include hidden slides while converting. */
		ConvertHiddenSlides?: boolean;
		/** Set output image resolution in dpi. */
		ImageResolution?: number;
		/** Image height in pixels. */
		ImageHeight?: number;
		/** Image width in pixels. */
		ImageWidth?: number;
		/** Create multi-page TIFF file. */
		MultiPage?: boolean;
		/** Conversion timeout in seconds. */
		Timeout?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
	};
	'potx.toWebp': {
		/** POTX file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Set page range or individual pages to convert. Example 1-10 or 1,2,5. */
		PageRange?: string;
		/** Sets the password to open protected documents. */
		Password?: string;
		/** Include hidden slides while converting. */
		ConvertHiddenSlides?: boolean;
		/** Set output image resolution in dpi. */
		ImageResolution?: number;
		/** Image height in pixels. */
		ImageHeight?: number;
		/** Image width in pixels. */
		ImageWidth?: number;
		/** Set output image quality. */
		ImageQuality?: number;
		/** Conversion timeout in seconds. */
		Timeout?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
	};
	'ppsx.toJpg': {
		/** PPS or PPSX file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Set page range or individual pages to convert. Example 1-10 or 1,2,5. */
		PageRange?: string;
		/** Sets the password to open protected documents. */
		Password?: string;
		/** Include hidden slides while converting. */
		ConvertHiddenSlides?: boolean;
		/** Set output image resolution in dpi. */
		ImageResolution?: number;
		/** Image height in pixels. */
		ImageHeight?: number;
		/** Image width in pixels. */
		ImageWidth?: number;
		/** Set output image quality. */
		ImageQuality?: number;
		/** Conversion timeout in seconds. */
		Timeout?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
	};
	'ppsx.toPdf': {
		/** PPS or PPSX file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Set page range or individual pages to convert. Example 1-10 or 1,2,5. */
		PageRange?: string;
		/** Sets the password to open protected documents. */
		Password?: string;
		/** Include hidden slides while converting. */
		ConvertHiddenSlides?: boolean;
		/** Include document metadata such as title, author, and keywords in the output document. */
		IncludeMetadata?: boolean;
		/** Choose how speaker notes will be converted. */
		ConvertSpeakerNotes?: 'Disabled' | 'SeparatePage' | 'PageComments';
		/** Embed fonts in PDF. */
		EmbedFonts?: boolean;
		/** Create PDF/A-3a compliant document. */
		Pdfa?: boolean;
		/** Conversion timeout in seconds. */
		Timeout?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
	};
	'ppsx.toPng': {
		/** PPS or PPSX file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Set page range or individual pages to convert. Example 1-10 or 1,2,5. */
		PageRange?: string;
		/** Sets the password to open protected documents. */
		Password?: string;
		/** Include hidden slides while converting. */
		ConvertHiddenSlides?: boolean;
		/** Set output image resolution in dpi. */
		ImageResolution?: number;
		/** Image height in pixels. */
		ImageHeight?: number;
		/** Image width in pixels. */
		ImageWidth?: number;
		/** Conversion timeout in seconds. */
		Timeout?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
	};
	'ppsx.toPptx': {
		/** PPSX file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Sets the password to open protected documents. */
		Password?: string;
		/** Conversion timeout in seconds. */
		Timeout?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
	};
	'ppsx.toTiff': {
		/** PPS or PPSX file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Set page range or individual pages to convert. Example 1-10 or 1,2,5. */
		PageRange?: string;
		/** Sets the password to open protected documents. */
		Password?: string;
		/** Include hidden slides while converting. */
		ConvertHiddenSlides?: boolean;
		/** Set output image resolution in dpi. */
		ImageResolution?: number;
		/** Image height in pixels. */
		ImageHeight?: number;
		/** Image width in pixels. */
		ImageWidth?: number;
		/** Create multi-page TIFF file. */
		MultiPage?: boolean;
		/** Conversion timeout in seconds. */
		Timeout?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
	};
	'ppsx.toWebp': {
		/** PPS or PPSX file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Set page range or individual pages to convert. Example 1-10 or 1,2,5. */
		PageRange?: string;
		/** Sets the password to open protected documents. */
		Password?: string;
		/** Include hidden slides while converting. */
		ConvertHiddenSlides?: boolean;
		/** Set output image resolution in dpi. */
		ImageResolution?: number;
		/** Image height in pixels. */
		ImageHeight?: number;
		/** Image width in pixels. */
		ImageWidth?: number;
		/** Set output image quality. */
		ImageQuality?: number;
		/** Conversion timeout in seconds. */
		Timeout?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
	};
	'ppt.toPptx': {
		/** PPT file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Sets the password to open protected documents. */
		Password?: string;
		/** Conversion timeout in seconds. */
		Timeout?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
	};
	'pptx.merge': {
		/** PPTX or PPT files. Each is a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		Files: Array<FileInput>;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Sets the password to open protected documents. */
		Password?: string;
		/** Preserves the original design, theme, colors, and fonts of every merged presentation, the same as the Keep Source Formatting option in PowerPoint. When disabled, merged slides are restyled with the design of the first presentation. */
		KeepSourceFormatting?: boolean;
		/** Conversion timeout in seconds. */
		Timeout?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
	};
	'pptx.protect': {
		/** PPTX file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Sets a password to encrypt the entire PowerPoint presentation. This ensures that only users who know the password can open and view the presentation. */
		EncryptPassword: string;
		/** Conversion timeout in seconds. */
		Timeout?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
	};
	'pptx.toJpg': {
		/** PPT or PPTX file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Set page range or individual pages to convert. Example 1-10 or 1,2,5. */
		PageRange?: string;
		/** Sets the password to open protected documents. */
		Password?: string;
		/** Include hidden slides while converting. */
		ConvertHiddenSlides?: boolean;
		/** Set output image resolution in dpi. */
		ImageResolution?: number;
		/** Image height in pixels. */
		ImageHeight?: number;
		/** Image width in pixels. */
		ImageWidth?: number;
		/** Set output image quality. */
		ImageQuality?: number;
		/** Conversion timeout in seconds. */
		Timeout?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
	};
	'pptx.toMd': {
		/** PPT or PPTX file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Sets the password to open protected documents. */
		Password?: string;
		/** Set page range or individual pages to convert. Example 1-10 or 1,2,5. */
		PageRange?: string;
		/** Controls how images are handled in the resulting Markdown. `Embed` produces a self-contained document with images embedded as base64 data URIs. `Extract` saves images as separate files referenced by relative links, the result is a zip archive with the Markdown and image files, or a plain… */
		Images?: 'embed' | 'extract' | 'remove' | 'describe';
		/** The character used to mark bullet list items. Markdown allows a hyphen, an asterisk or a plus sign, all three are rendered the same. */
		ListBulletChar?: '-' | '*' | '+';
		/** Write each slide's title as a Markdown heading above its content, or the slide number when a slide has no title. When disabled, slides are separated by a horizontal rule instead. */
		SlideHeadings?: boolean;
		/** Append each slide's speaker notes after its content as a quote block. */
		IncludeSpeakerNotes?: boolean;
		/** Include hidden slides while converting. */
		ConvertHiddenSlides?: boolean;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
		/** Conversion timeout in seconds. */
		Timeout?: number;
	};
	'pptx.toPdf': {
		/** PPT or PPTX file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Set page range or individual pages to convert. Example 1-10 or 1,2,5. */
		PageRange?: string;
		/** Sets the password to open protected documents. */
		Password?: string;
		/** Include hidden slides while converting. */
		ConvertHiddenSlides?: boolean;
		/** Include document metadata such as title, author, and keywords in the output document. */
		IncludeMetadata?: boolean;
		/** Choose how speaker notes will be converted. */
		ConvertSpeakerNotes?: 'Disabled' | 'SeparatePage' | 'PageComments';
		/** Embed fonts in PDF. */
		EmbedFonts?: boolean;
		/** Create PDF/A-3a compliant document. */
		Pdfa?: boolean;
		/** Conversion timeout in seconds. */
		Timeout?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
	};
	'pptx.toPng': {
		/** PPT or PPTX file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Set page range or individual pages to convert. Example 1-10 or 1,2,5. */
		PageRange?: string;
		/** Sets the password to open protected documents. */
		Password?: string;
		/** Include hidden slides while converting. */
		ConvertHiddenSlides?: boolean;
		/** Set output image resolution in dpi. */
		ImageResolution?: number;
		/** Image height in pixels. */
		ImageHeight?: number;
		/** Image width in pixels. */
		ImageWidth?: number;
		/** Conversion timeout in seconds. */
		Timeout?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
	};
	'pptx.toPptx': {
		/** PPTX file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Sets the password to open protected documents. */
		Password?: string;
		/** Conversion timeout in seconds. */
		Timeout?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
	};
	'pptx.toTiff': {
		/** PPT or PPTX file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Set page range or individual pages to convert. Example 1-10 or 1,2,5. */
		PageRange?: string;
		/** Sets the password to open protected documents. */
		Password?: string;
		/** Include hidden slides while converting. */
		ConvertHiddenSlides?: boolean;
		/** Set output image resolution in dpi. */
		ImageResolution?: number;
		/** Image height in pixels. */
		ImageHeight?: number;
		/** Image width in pixels. */
		ImageWidth?: number;
		/** Create multi-page TIFF file. */
		MultiPage?: boolean;
		/** Conversion timeout in seconds. */
		Timeout?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
	};
	'pptx.toTxt': {
		/** PPT or PPTX file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Set page range or individual pages to convert. Example 1-10 or 1,2,5. */
		PageRange?: string;
		/** Sets the password to open protected documents. */
		Password?: string;
		/** Include hidden slides while converting. */
		ConvertHiddenSlides?: boolean;
		/** Defines how OCR is applied during conversion. `Auto` performs OCR only when needed. `Force` applies OCR to all pages. `Never` disables OCR entirely. */
		OcrMode?: 'auto' | 'force' | 'never';
		/** Configure the OCR language for text recognition as a BCP 47 code, for example `en`, `fr` or `zh-Hans`. If auto-detection fails, manually specify the language. */
		OcrLanguage?:
			| 'auto'
			| 'ar'
			| 'ca'
			| 'zh-Hans'
			| 'zh-Hant'
			| 'da'
			| 'nl'
			| 'en'
			| 'fi'
			| 'fr'
			| 'de'
			| 'el'
			| 'he'
			| 'it'
			| 'ja'
			| 'ko'
			| 'lt'
			| 'no'
			| 'pl'
			| 'pt'
			| 'ro'
			| 'ru'
			| 'sl'
			| 'es'
			| 'sv'
			| 'th'
			| 'tr'
			| 'uk';
		/** Persist formatting while extracting text. Only works when RemoveHeadersFooters and RemoveFootnotes properties are disabled. */
		IncludeFormatting?: boolean;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
		/** Conversion timeout in seconds. */
		Timeout?: number;
	};
	'pptx.toWebp': {
		/** PPT or PPTX file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Set page range or individual pages to convert. Example 1-10 or 1,2,5. */
		PageRange?: string;
		/** Sets the password to open protected documents. */
		Password?: string;
		/** Include hidden slides while converting. */
		ConvertHiddenSlides?: boolean;
		/** Set output image resolution in dpi. */
		ImageResolution?: number;
		/** Image height in pixels. */
		ImageHeight?: number;
		/** Image width in pixels. */
		ImageWidth?: number;
		/** Set output image quality. */
		ImageQuality?: number;
		/** Conversion timeout in seconds. */
		Timeout?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
	};
	'prn.toJpg': {
		/** PRN file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Set output image quality. */
		ImageQuality?: number;
		/** Set output image horizontal resolution in dpi. */
		ImageResolutionH?: number;
		/** Set output image vertical resolution in dpi. */
		ImageResolutionV?: number;
		/** Image height in pixels. */
		ImageHeight?: number;
		/** Image width in pixels. */
		ImageWidth?: number;
		/** Conversion timeout in seconds. */
		Timeout?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
	};
	'prn.toPdf': {
		/** PRN file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Set PDF version. */
		PdfVersion?: '1.2' | '1.3' | '1.4' | '1.5' | '1.6' | '1.7' | '1.8' | '2.0';
		/** Set PDF resolution. */
		PdfResolution?: number;
		/** Provide a value to customize the PDF title. Otherwise, the default document title will be used. Use single quotes and a space (' ') to remove the title. */
		PdfTitle?: string;
		/** Provide a value to customize the PDF subject. Otherwise, the default document subject will be used. Use single quotes and a space (' ') to remove the subject. */
		PdfSubject?: string;
		/** Provide a value to customize the PDF author. Otherwise, the default document author will be used. Use single quotes and a space (' ') to remove the author. */
		PdfAuthor?: string;
		/** Provide a value to customize the PDF keywords. Otherwise, the default document keywords will be used. Use single quotes and a space (' ') to remove the keywords. */
		PdfKeywords?: string;
		/** Set the page number at which the PDF document should open. */
		OpenPage?: number;
		/** Embed fonts in PDF. */
		EmbedFonts?: boolean;
		/** Include in the output PDF document only the font characters that are used in the original document. */
		SubsetFonts?: boolean;
		/** Sets the Subset Fonts threshold. If the percentage of used characters, compared with total characters of the particular font, exceeds this threshold, the entire font is embedded. */
		SubsetFontsThreshold?: number;
		/** Set the default zoom percentage for when you open PDF files . */
		OpenZoom?:
			| 'Default'
			| 'ActualSize'
			| 'FitPage'
			| 'FitWidth'
			| 'FitHeight'
			| 'FitVisible'
			| '25'
			| '50'
			| '75'
			| '100'
			| '125'
			| '150'
			| '200'
			| '400'
			| '800'
			| '1600'
			| '2400'
			| '3200'
			| '6400';
		/** Set PDF color space. */
		ColorSpace?: 'Default' | 'RGB' | 'CMYK' | 'Gray';
		/** Conversion timeout in seconds. */
		Timeout?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
	};
	'prn.toPng': {
		/** PRN file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Set output image horizontal resolution in dpi. */
		ImageResolutionH?: number;
		/** Set output image vertical resolution in dpi. */
		ImageResolutionV?: number;
		/** Image height in pixels. */
		ImageHeight?: number;
		/** Image width in pixels. */
		ImageWidth?: number;
		/** Conversion timeout in seconds. */
		Timeout?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
	};
	'prn.toTiff': {
		/** PRN file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Set output image quality. */
		ImageQuality?: number;
		/** Set output image horizontal resolution in dpi. */
		ImageResolutionH?: number;
		/** Set output image vertical resolution in dpi. */
		ImageResolutionV?: number;
		/** Image height in pixels. */
		ImageHeight?: number;
		/** Image width in pixels. */
		ImageWidth?: number;
		/** Create multi-page TIFF file. */
		MultiPage?: boolean;
		/** Conversion timeout in seconds. */
		Timeout?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
	};
	'ps.toJpg': {
		/** PS file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Set output image quality. */
		ImageQuality?: number;
		/** Set output image horizontal resolution in dpi. */
		ImageResolutionH?: number;
		/** Set output image vertical resolution in dpi. */
		ImageResolutionV?: number;
		/** Image height in pixels. */
		ImageHeight?: number;
		/** Image width in pixels. */
		ImageWidth?: number;
		/** Conversion timeout in seconds. */
		Timeout?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
	};
	'ps.toPdf': {
		/** PS file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Set PDF version. */
		PdfVersion?: '1.2' | '1.3' | '1.4' | '1.5' | '1.6' | '1.7' | '1.8' | '2.0';
		/** Set PDF resolution. */
		PdfResolution?: number;
		/** Provide a value to customize the PDF title. Otherwise, the default document title will be used. Use single quotes and a space (' ') to remove the title. */
		PdfTitle?: string;
		/** Provide a value to customize the PDF subject. Otherwise, the default document subject will be used. Use single quotes and a space (' ') to remove the subject. */
		PdfSubject?: string;
		/** Provide a value to customize the PDF author. Otherwise, the default document author will be used. Use single quotes and a space (' ') to remove the author. */
		PdfAuthor?: string;
		/** Provide a value to customize the PDF keywords. Otherwise, the default document keywords will be used. Use single quotes and a space (' ') to remove the keywords. */
		PdfKeywords?: string;
		/** Set the page number at which the PDF document should open. */
		OpenPage?: number;
		/** Embed fonts in PDF. */
		EmbedFonts?: boolean;
		/** Include in the output PDF document only the font characters that are used in the original document. */
		SubsetFonts?: boolean;
		/** Sets the Subset Fonts threshold. If the percentage of used characters, compared with total characters of the particular font, exceeds this threshold, the entire font is embedded. */
		SubsetFontsThreshold?: number;
		/** Set the default zoom percentage for when you open PDF files . */
		OpenZoom?:
			| 'Default'
			| 'ActualSize'
			| 'FitPage'
			| 'FitWidth'
			| 'FitHeight'
			| 'FitVisible'
			| '25'
			| '50'
			| '75'
			| '100'
			| '125'
			| '150'
			| '200'
			| '400'
			| '800'
			| '1600'
			| '2400'
			| '3200'
			| '6400';
		/** Set PDF color space. */
		ColorSpace?: 'Default' | 'RGB' | 'CMYK' | 'Gray';
		/** Conversion timeout in seconds. */
		Timeout?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
	};
	'ps.toPng': {
		/** PS file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Set output image horizontal resolution in dpi. */
		ImageResolutionH?: number;
		/** Set output image vertical resolution in dpi. */
		ImageResolutionV?: number;
		/** Image height in pixels. */
		ImageHeight?: number;
		/** Image width in pixels. */
		ImageWidth?: number;
		/** Conversion timeout in seconds. */
		Timeout?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
	};
	'ps.toTiff': {
		/** PS file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Set output image quality. */
		ImageQuality?: number;
		/** Set output image horizontal resolution in dpi. */
		ImageResolutionH?: number;
		/** Set output image vertical resolution in dpi. */
		ImageResolutionV?: number;
		/** Image height in pixels. */
		ImageHeight?: number;
		/** Image width in pixels. */
		ImageWidth?: number;
		/** Create multi-page TIFF file. */
		MultiPage?: boolean;
		/** Conversion timeout in seconds. */
		Timeout?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
	};
	'psd.toJpg': {
		/** PSD file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Set output image resolution in dpi. */
		ImageResolution?: number;
		/** Scale the output image. If ScaleImage is False output document will be stripped to ImageHeight / ImageWidth, if ScalePage is True output document will be scaled to ImageHeight / ImageWidth. */
		ScaleImage?: boolean;
		/** If set to true, the barcode will be generated using recommended proportions based on the larger dimension. */
		ScaleProportions?: boolean;
		/** Scaling only if the input image is larger than the output. */
		ScaleIfLarger?: boolean;
		/** Image height in pixels. */
		ImageHeight?: number;
		/** Image width in pixels. */
		ImageWidth?: number;
		/** Specifies whether the image parser should use image interpolation. Enabling image interpolation will result in higher quality for scaled images at the expense of speed. */
		ImageInterpolation?: boolean;
		/** Set a color on the alpha (transparent) channel. Values accepted are RGBA or CMYK hex string, color name or RGB format like this 255,255,255 (RED=255, GREEN=255, BLUE=255). */
		AlphaColor?: string;
		/** Set image color space. */
		ColorSpace?: 'default' | 'rgb' | 'srgb' | 'cmyk' | 'gray';
		/** Set output image quality. */
		ImageQuality?: number;
		/** Conversion timeout in seconds. */
		Timeout?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
	};
	'psd.toPng': {
		/** PSD file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Set output image resolution in dpi. */
		ImageResolution?: number;
		/** Scale the output image. If ScaleImage is False output document will be stripped to ImageHeight / ImageWidth, if ScalePage is True output document will be scaled to ImageHeight / ImageWidth. */
		ScaleImage?: boolean;
		/** If set to true, the barcode will be generated using recommended proportions based on the larger dimension. */
		ScaleProportions?: boolean;
		/** Scaling only if the input image is larger than the output. */
		ScaleIfLarger?: boolean;
		/** Image height in pixels. */
		ImageHeight?: number;
		/** Image width in pixels. */
		ImageWidth?: number;
		/** Specifies whether the image parser should use image interpolation. Enabling image interpolation will result in higher quality for scaled images at the expense of speed. */
		ImageInterpolation?: boolean;
		/** Add alpha channel to image, setting pixels matching color to transparent. Values accepted are RGBA, CMYK hex string, color name or RGB format like this 255,255,255 (RED=255, GREEN=255, BLUE=255) or 255,255,255,150 with alpha chanel. */
		TransparentColor?: string;
		/** Conversion timeout in seconds. */
		Timeout?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
	};
	'psd.toPnm': {
		/** PSD file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Set output image resolution in dpi. */
		ImageResolution?: number;
		/** Scale the output image. If ScaleImage is False output document will be stripped to ImageHeight / ImageWidth, if ScalePage is True output document will be scaled to ImageHeight / ImageWidth. */
		ScaleImage?: boolean;
		/** If set to true, the barcode will be generated using recommended proportions based on the larger dimension. */
		ScaleProportions?: boolean;
		/** Scaling only if the input image is larger than the output. */
		ScaleIfLarger?: boolean;
		/** Image height in pixels. */
		ImageHeight?: number;
		/** Image width in pixels. */
		ImageWidth?: number;
		/** Specifies whether the image parser should use image interpolation. Enabling image interpolation will result in higher quality for scaled images at the expense of speed. */
		ImageInterpolation?: boolean;
		/** Conversion timeout in seconds. */
		Timeout?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
	};
	'psd.toSvg': {
		/** PSD file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Set output image resolution in dpi. */
		ImageResolution?: number;
		/** Scale the output image. If ScaleImage is False output document will be stripped to ImageHeight / ImageWidth, if ScalePage is True output document will be scaled to ImageHeight / ImageWidth. */
		ScaleImage?: boolean;
		/** If set to true, the barcode will be generated using recommended proportions based on the larger dimension. */
		ScaleProportions?: boolean;
		/** Scaling only if the input image is larger than the output. */
		ScaleIfLarger?: boolean;
		/** Image height in pixels. */
		ImageHeight?: number;
		/** Image width in pixels. */
		ImageWidth?: number;
		/** Specifies whether the image parser should use image interpolation. Enabling image interpolation will result in higher quality for scaled images at the expense of speed. */
		ImageInterpolation?: boolean;
		/** Set image color space. */
		ColorSpace?: 'default' | 'rgb' | 'srgb' | 'cmyk' | 'gray';
		/** Set output image quality. */
		ImageQuality?: number;
		/** Conversion timeout in seconds. */
		Timeout?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
	};
	'psd.toTiff': {
		/** PSD file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Set output image resolution in dpi. */
		ImageResolution?: number;
		/** Scale the output image. If ScaleImage is False output document will be stripped to ImageHeight / ImageWidth, if ScalePage is True output document will be scaled to ImageHeight / ImageWidth. */
		ScaleImage?: boolean;
		/** If set to true, the barcode will be generated using recommended proportions based on the larger dimension. */
		ScaleProportions?: boolean;
		/** Scaling only if the input image is larger than the output. */
		ScaleIfLarger?: boolean;
		/** Image height in pixels. */
		ImageHeight?: number;
		/** Image width in pixels. */
		ImageWidth?: number;
		/** Specifies whether the image parser should use image interpolation. Enabling image interpolation will result in higher quality for scaled images at the expense of speed. */
		ImageInterpolation?: boolean;
		/** Create multi-page TIFF file. */
		MultiPage?: boolean;
		/** Set output image quality. */
		ImageQuality?: number;
		/** Conversion timeout in seconds. */
		Timeout?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
	};
	'psd.toWebp': {
		/** PSD file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Set output image resolution in dpi. */
		ImageResolution?: number;
		/** Scale the output image. If ScaleImage is False output document will be stripped to ImageHeight / ImageWidth, if ScalePage is True output document will be scaled to ImageHeight / ImageWidth. */
		ScaleImage?: boolean;
		/** If set to true, the barcode will be generated using recommended proportions based on the larger dimension. */
		ScaleProportions?: boolean;
		/** Scaling only if the input image is larger than the output. */
		ScaleIfLarger?: boolean;
		/** Image height in pixels. */
		ImageHeight?: number;
		/** Image width in pixels. */
		ImageWidth?: number;
		/** Specifies whether the image parser should use image interpolation. Enabling image interpolation will result in higher quality for scaled images at the expense of speed. */
		ImageInterpolation?: boolean;
		/** Set image color space. */
		ColorSpace?: 'default' | 'rgb' | 'srgb' | 'cmyk' | 'gray';
		/** Set output image quality. */
		ImageQuality?: number;
		/** Conversion timeout in seconds. */
		Timeout?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
	};
	'pub.toJpg': {
		/** PUB file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Sets the password to open protected documents. */
		Password?: string;
		/** Set JPG type. */
		JpgType?: 'jpeg' | 'jpegcmyk' | 'jpeggray';
		/** Set output image quality. */
		ImageQuality?: number;
		/** Set output image horizontal resolution in dpi. */
		ImageResolutionH?: number;
		/** Set output image vertical resolution in dpi. */
		ImageResolutionV?: number;
		/** Scale the output image. If ScaleImage is False output document will be stripped to ImageHeight / ImageWidth, if ScalePage is True output document will be scaled to ImageHeight / ImageWidth. */
		ScaleImage?: boolean;
		/** If set to true, the barcode will be generated using recommended proportions based on the larger dimension. */
		ScaleProportions?: boolean;
		/** Scaling only if the input image is larger than the output. */
		ScaleIfLarger?: boolean;
		/** Image height in pixels. */
		ImageHeight?: number;
		/** Image width in pixels. */
		ImageWidth?: number;
		/** Control the use of text subsample antialiasing. The subsampling box size should be 4 bits for optimum text antialiasing, but smaller values can be used for faster rendering. */
		TextAntialiasing?: '0' | '1' | '2' | '4';
		/** Control the use of graphics content subsample antialiasing. The subsampling box size should be 4 bits for optimum graphics content antialiasing, but smaller values can be used for faster rendering. */
		GraphicsAntialiasing?: '0' | '1' | '2' | '4';
		/** Specifies whether the image parser should use image interpolation. Enabling image interpolation will result in higher quality for scaled images at the expense of speed. */
		ImageInterpolation?: boolean;
		/** Specifies whether the image parser should remap the device-dependent. */
		UseCIEColor?: boolean;
		/** Conversion timeout in seconds. */
		Timeout?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
	};
	'pub.toPdf': {
		/** PUB file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Sets the password to open protected documents. */
		Password?: string;
		/** Include document metadata such as title, author, and keywords in the output document. */
		IncludeMetadata?: boolean;
		/** Set PDF version. */
		PdfVersion?: '1.2' | '1.3' | '1.4' | '1.5' | '1.6' | '1.7' | '1.8' | '2.0';
		/** Set PDF resolution. */
		PdfResolution?: number;
		/** Provide a value to customize the PDF title. Otherwise, the default document title will be used. Use single quotes and a space (' ') to remove the title. */
		PdfTitle?: string;
		/** Provide a value to customize the PDF subject. Otherwise, the default document subject will be used. Use single quotes and a space (' ') to remove the subject. */
		PdfSubject?: string;
		/** Provide a value to customize the PDF author. Otherwise, the default document author will be used. Use single quotes and a space (' ') to remove the author. */
		PdfAuthor?: string;
		/** Provide a value to customize the PDF keywords. Otherwise, the default document keywords will be used. Use single quotes and a space (' ') to remove the keywords. */
		PdfKeywords?: string;
		/** Set the page number at which the PDF document should open. */
		OpenPage?: number;
		/** Set the default zoom percentage for when you open PDF files . */
		OpenZoom?:
			| 'Default'
			| 'ActualSize'
			| 'FitPage'
			| 'FitWidth'
			| 'FitHeight'
			| 'FitVisible'
			| '25'
			| '50'
			| '75'
			| '100'
			| '125'
			| '150'
			| '200'
			| '400'
			| '800'
			| '1600'
			| '2400'
			| '3200'
			| '6400';
		/** Automatically rotate pages based on the orientation of the text. By Page option will rotate each page based on the direction of the text on that page. All option will rotate all pages in the document based on the orientation of the majority of text. */
		RotatePage?: 'Disabled' | 'ByPage' | 'All';
		/** Set PDF color space. */
		ColorSpace?: 'Default' | 'RGB' | 'CMYK' | 'Gray';
		/** Conversion timeout in seconds. */
		Timeout?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
	};
	'pub.toPng': {
		/** PUB file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Sets the password to open protected documents. */
		Password?: string;
		/** Set output image horizontal resolution in dpi. */
		ImageResolutionH?: number;
		/** Set output image vertical resolution in dpi. */
		ImageResolutionV?: number;
		/** Scale the output image. If ScaleImage is False output document will be stripped to ImageHeight / ImageWidth, if ScalePage is True output document will be scaled to ImageHeight / ImageWidth. */
		ScaleImage?: boolean;
		/** If set to true, the barcode will be generated using recommended proportions based on the larger dimension. */
		ScaleProportions?: boolean;
		/** Scaling only if the input image is larger than the output. */
		ScaleIfLarger?: boolean;
		/** Image height in pixels. */
		ImageHeight?: number;
		/** Image width in pixels. */
		ImageWidth?: number;
		/** Control the use of text subsample antialiasing. The subsampling box size should be 4 bits for optimum text antialiasing, but smaller values can be used for faster rendering. */
		TextAntialiasing?: '0' | '1' | '2' | '4';
		/** Control the use of graphics content subsample antialiasing. The subsampling box size should be 4 bits for optimum graphics content antialiasing, but smaller values can be used for faster rendering. */
		GraphicsAntialiasing?: '0' | '1' | '2' | '4';
		/** Specifies whether the image parser should use image interpolation. Enabling image interpolation will result in higher quality for scaled images at the expense of speed. */
		ImageInterpolation?: boolean;
		/** Specifies whether the image parser should remap the device-dependent. */
		UseCIEColor?: boolean;
		/** Conversion timeout in seconds. */
		Timeout?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
	};
	'pub.toTiff': {
		/** PUB file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Sets the password to open protected documents. */
		Password?: string;
		/** Set TIFF type. */
		TiffType?:
			| 'color24nc'
			| 'color32nc'
			| 'color24lzw'
			| 'color32lzw'
			| 'color24zip'
			| 'color32zip'
			| 'grayscale'
			| 'grayscalelzw'
			| 'grayscalezip'
			| 'monochromeg3'
			| 'monochromeg32d'
			| 'monochromeg4'
			| 'monochromelzw'
			| 'monochromepackbits';
		/** Create multi-page TIFF file. */
		MultiPage?: boolean;
		/** The logical order of bits within a byte. */
		FillOrder?: '0' | '1';
		/** Set output image horizontal resolution in dpi. */
		ImageResolutionH?: number;
		/** Set output image vertical resolution in dpi. */
		ImageResolutionV?: number;
		/** Scale the output image. If ScaleImage is False output document will be stripped to ImageHeight / ImageWidth, if ScalePage is True output document will be scaled to ImageHeight / ImageWidth. */
		ScaleImage?: boolean;
		/** If set to true, the barcode will be generated using recommended proportions based on the larger dimension. */
		ScaleProportions?: boolean;
		/** Scaling only if the input image is larger than the output. */
		ScaleIfLarger?: boolean;
		/** Image height in pixels. */
		ImageHeight?: number;
		/** Image width in pixels. */
		ImageWidth?: number;
		/** Control the use of text subsample antialiasing. The subsampling box size should be 4 bits for optimum text antialiasing, but smaller values can be used for faster rendering. */
		TextAntialiasing?: '0' | '1' | '2' | '4';
		/** Control the use of graphics content subsample antialiasing. The subsampling box size should be 4 bits for optimum graphics content antialiasing, but smaller values can be used for faster rendering. */
		GraphicsAntialiasing?: '0' | '1' | '2' | '4';
		/** Specifies whether the image parser should use image interpolation. Enabling image interpolation will result in higher quality for scaled images at the expense of speed. */
		ImageInterpolation?: boolean;
		/** Specifies whether the image parser should remap the device-dependent. */
		UseCIEColor?: boolean;
		/** Conversion timeout in seconds. */
		Timeout?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
	};
	'qrcode.toData': {
		/** PDF, PNG, JPG or TIFF file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Sets the password to open protected PDF. */
		Password?: string;
		/** Set page range or individual pages to convert. Example 1-10 or 1,2,5. */
		PageRange?: string;
		/** If set to true, the converter will attempt to detect multiple barcodes. */
		DetectMultiple?: boolean;
		/** If set to true, the converter will use more intensive algorithms to detect barcodes. */
		EnhancedDetection?: boolean;
		/** If set to true, the converter will also try to detect barcodes with inverted colors. */
		IncludeInverted?: boolean;
		/** If set to true, the converter will automatically rotate the view to detect barcodes. */
		AutoRotate?: boolean;
		/** Conversion timeout in seconds. */
		Timeout?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
	};
	'rtf.toHtml': {
		/** RTF file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Inline images to html. */
		InlineImages?: boolean;
		/** Conversion timeout in seconds. */
		Timeout?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
	};
	'rtf.toJpg': {
		/** RTF file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Set page range to convert. Example 1-10. */
		PageRange?: string;
		/** Sets the password to open protected documents. */
		Password?: string;
		/** Set output image resolution in dpi. */
		ImageResolution?: number;
		/** Image height in pixels. */
		ImageHeight?: number;
		/** Image width in pixels. */
		ImageWidth?: number;
		/** Set output image quality. */
		ImageQuality?: number;
		/** Conversion timeout in seconds. */
		Timeout?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
	};
	'rtf.toPdf': {
		/** RTF file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Set page range to convert. Example 1-10. */
		PageRange?: string;
		/** Sets the password to open protected documents. */
		Password?: string;
		/** Include document markup such as tracked changes and comments in the output document. */
		IncludeMarkup?: boolean;
		/** Include document structure tags (tagged PDF) for accessibility. */
		IncludeStructureTags?: boolean;
		/** Include document metadata such as title, author, and keywords in the output document. */
		IncludeMetadata?: boolean;
		/** Specifies how bookmarks are created in the generated PDF: `None` disables bookmark creation, `Headings` generates bookmarks based on document headings, and `Bookmarks` uses existing bookmarks defined in the original file. */
		BookmarkMode?: 'none' | 'headings' | 'bookmarks';
		/** Update all tables of contents in the document before conversion. */
		UpdateTableOfContents?: boolean;
		/** Reduce the PDF size by trimming the embedded fonts to what the document uses. */
		SubsetFonts?: boolean;
		/** Create PDF/A-3a compliant document. */
		Pdfa?: boolean;
		/** Conversion timeout in seconds. */
		Timeout?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
	};
	'rtf.toTxt': {
		/** RTF file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Sets the password to open protected documents. */
		Password?: string;
		/** Replace similar symbols with their counterparts, such as a copyright symbol with (c). */
		AllowSubstitutions?: boolean;
		/** Insert a line break at the end of each line of text. */
		InsertLineBreaks?: boolean;
		/** Set the line-ending style used to break lines in the output text. */
		LineEnding?: 'crlf' | 'cr' | 'lfcr' | 'lf';
		/** Specifies the format to use when saving a document. */
		SaveFormat?:
			| 'wintext'
			| 'wintextlb'
			| 'dostext'
			| 'dostextlb'
			| 'unicodetext';
		/** Conversion timeout in seconds. */
		Timeout?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
	};
	'svg.toJpg': {
		/** SVG file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Set output image resolution in dpi. */
		ImageResolution?: number;
		/** Scale the output image. If ScaleImage is False output document will be stripped to ImageHeight / ImageWidth, if ScalePage is True output document will be scaled to ImageHeight / ImageWidth. */
		ScaleImage?: boolean;
		/** If set to true, the barcode will be generated using recommended proportions based on the larger dimension. */
		ScaleProportions?: boolean;
		/** Scaling only if the input image is larger than the output. */
		ScaleIfLarger?: boolean;
		/** Image height in pixels. */
		ImageHeight?: number;
		/** Image width in pixels. */
		ImageWidth?: number;
		/** Specifies whether the image parser should use image interpolation. Enabling image interpolation will result in higher quality for scaled images at the expense of speed. */
		ImageInterpolation?: boolean;
		/** Set a color on the alpha (transparent) channel. Values accepted are RGBA or CMYK hex string, color name or RGB format like this 255,255,255 (RED=255, GREEN=255, BLUE=255). */
		AlphaColor?: string;
		/** Set image color space. */
		ColorSpace?: 'default' | 'rgb' | 'srgb' | 'cmyk' | 'gray';
		/** Set output image quality. */
		ImageQuality?: number;
		/** Conversion timeout in seconds. */
		Timeout?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
	};
	'svg.toPdf': {
		/** SVG file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Specifies the horizontal image alignment. */
		HorizontalAlignment?: 'left' | 'center' | 'right';
		/** Specifies the vertical image alignment. */
		VerticalAlignment?: 'top' | 'center' | 'bottom';
		/** Sets the background color of the PDF. It can be a Hexadecimal value, an RGB value, an HSL value, or a color name (keyword value). */
		BackgroundColor?: string;
		/** PDF page size. */
		PageSize?:
			| 'a0'
			| 'a1'
			| 'a2'
			| 'a3'
			| 'a4'
			| 'a5'
			| 'a6'
			| 'a7'
			| 'a8'
			| 'a9'
			| 'b0'
			| 'b1'
			| 'b2'
			| 'b3'
			| 'b4'
			| 'b5'
			| 'letter'
			| 'legal'
			| 'ledger';
		/** PDF page orientation. */
		PageOrientation?: 'portrait' | 'landscape';
		/** Custom page width in millimeters (mm). This option override PageSize option. */
		PageWidth?: number;
		/** Custom page height in millimeters (mm). This option override PageSize option. */
		PageHeight?: number;
		/** Use image width and height for PDF size. This property overrides PageSize, PageWidth, and PageHeight if image size is impossible to obtain when PageSize, PageWidth, and PageHeight is used. */
		UseImagePageSize?: boolean;
		/** Conversion timeout in seconds. */
		Timeout?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
	};
	'svg.toPng': {
		/** SVG file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Set output image resolution in dpi. */
		ImageResolution?: number;
		/** Scale the output image. If ScaleImage is False output document will be stripped to ImageHeight / ImageWidth, if ScalePage is True output document will be scaled to ImageHeight / ImageWidth. */
		ScaleImage?: boolean;
		/** If set to true, the barcode will be generated using recommended proportions based on the larger dimension. */
		ScaleProportions?: boolean;
		/** Scaling only if the input image is larger than the output. */
		ScaleIfLarger?: boolean;
		/** Image height in pixels. */
		ImageHeight?: number;
		/** Image width in pixels. */
		ImageWidth?: number;
		/** Specifies whether the image parser should use image interpolation. Enabling image interpolation will result in higher quality for scaled images at the expense of speed. */
		ImageInterpolation?: boolean;
		/** Add alpha channel to image, setting pixels matching color to transparent. Values accepted are RGBA, CMYK hex string, color name or RGB format like this 255,255,255 (RED=255, GREEN=255, BLUE=255) or 255,255,255,150 with alpha chanel. */
		TransparentColor?: string;
		/** Conversion timeout in seconds. */
		Timeout?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
	};
	'svg.toPnm': {
		/** SVG file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Set output image resolution in dpi. */
		ImageResolution?: number;
		/** Scale the output image. If ScaleImage is False output document will be stripped to ImageHeight / ImageWidth, if ScalePage is True output document will be scaled to ImageHeight / ImageWidth. */
		ScaleImage?: boolean;
		/** If set to true, the barcode will be generated using recommended proportions based on the larger dimension. */
		ScaleProportions?: boolean;
		/** Scaling only if the input image is larger than the output. */
		ScaleIfLarger?: boolean;
		/** Image height in pixels. */
		ImageHeight?: number;
		/** Image width in pixels. */
		ImageWidth?: number;
		/** Specifies whether the image parser should use image interpolation. Enabling image interpolation will result in higher quality for scaled images at the expense of speed. */
		ImageInterpolation?: boolean;
		/** Conversion timeout in seconds. */
		Timeout?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
	};
	'svg.toSvg': {
		/** SVG file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Set output image resolution in dpi. */
		ImageResolution?: number;
		/** Scale the output image. If ScaleImage is False output document will be stripped to ImageHeight / ImageWidth, if ScalePage is True output document will be scaled to ImageHeight / ImageWidth. */
		ScaleImage?: boolean;
		/** If set to true, the barcode will be generated using recommended proportions based on the larger dimension. */
		ScaleProportions?: boolean;
		/** Scaling only if the input image is larger than the output. */
		ScaleIfLarger?: boolean;
		/** Image height in pixels. */
		ImageHeight?: number;
		/** Image width in pixels. */
		ImageWidth?: number;
		/** Specifies whether the image parser should use image interpolation. Enabling image interpolation will result in higher quality for scaled images at the expense of speed. */
		ImageInterpolation?: boolean;
		/** Set image color space. */
		ColorSpace?: 'default' | 'rgb' | 'srgb' | 'cmyk' | 'gray';
		/** Set output image quality. */
		ImageQuality?: number;
		/** Conversion timeout in seconds. */
		Timeout?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
	};
	'svg.toTiff': {
		/** SVG file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Set output image resolution in dpi. */
		ImageResolution?: number;
		/** Scale the output image. If ScaleImage is False output document will be stripped to ImageHeight / ImageWidth, if ScalePage is True output document will be scaled to ImageHeight / ImageWidth. */
		ScaleImage?: boolean;
		/** If set to true, the barcode will be generated using recommended proportions based on the larger dimension. */
		ScaleProportions?: boolean;
		/** Scaling only if the input image is larger than the output. */
		ScaleIfLarger?: boolean;
		/** Image height in pixels. */
		ImageHeight?: number;
		/** Image width in pixels. */
		ImageWidth?: number;
		/** Specifies whether the image parser should use image interpolation. Enabling image interpolation will result in higher quality for scaled images at the expense of speed. */
		ImageInterpolation?: boolean;
		/** Create multi-page TIFF file. */
		MultiPage?: boolean;
		/** Set output image quality. */
		ImageQuality?: number;
		/** Conversion timeout in seconds. */
		Timeout?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
	};
	'svg.toWebp': {
		/** SVG file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Set output image resolution in dpi. */
		ImageResolution?: number;
		/** Scale the output image. If ScaleImage is False output document will be stripped to ImageHeight / ImageWidth, if ScalePage is True output document will be scaled to ImageHeight / ImageWidth. */
		ScaleImage?: boolean;
		/** If set to true, the barcode will be generated using recommended proportions based on the larger dimension. */
		ScaleProportions?: boolean;
		/** Scaling only if the input image is larger than the output. */
		ScaleIfLarger?: boolean;
		/** Image height in pixels. */
		ImageHeight?: number;
		/** Image width in pixels. */
		ImageWidth?: number;
		/** Specifies whether the image parser should use image interpolation. Enabling image interpolation will result in higher quality for scaled images at the expense of speed. */
		ImageInterpolation?: boolean;
		/** Set image color space. */
		ColorSpace?: 'default' | 'rgb' | 'srgb' | 'cmyk' | 'gray';
		/** Set output image quality. */
		ImageQuality?: number;
		/** Conversion timeout in seconds. */
		Timeout?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
	};
	'template.toDocx': {
		/** DOCX or DOTX file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Choose the binding method. Select whether the converter should fill data from Word document properties fields or search for placeholders within the text. */
		BindingMethod?: 'properties' | 'placeholders';
		/** **Property Fields example:** JSON object containing values to be inserted into the **document's custom properties fields**. ```json [ { "Name": "ProductName", "Value": "Acme Product", "Type": "string" }, { "Name": "Price", "Value": "99.50 USD", "Type": "string" }, { "Name": "Quantity", "Value":… */
		JsonPayload: string;
		/** Conversion timeout in seconds. */
		Timeout?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
	};
	'template.toPdf': {
		/** DOCX or DOTX file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** **Property Fields example:** JSON object containing values to be inserted into the **document's custom properties fields**. ```json [ { "Name": "ProductName", "Value": "Acme Product", "Type": "string" }, { "Name": "Price", "Value": "99.50 USD", "Type": "string" }, { "Name": "Quantity", "Value":… */
		JsonPayload: string;
		/** Choose the binding method. Select whether the converter should fill data from Word document properties fields or search for placeholders within the text. */
		BindingMethod?: 'properties' | 'placeholders';
		/** Conversion timeout in seconds. */
		Timeout?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
	};
	'tiff.toJpg': {
		/** TIF or TIFF file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Set output image resolution in dpi. */
		ImageResolution?: number;
		/** Scale the output image. If ScaleImage is False output document will be stripped to ImageHeight / ImageWidth, if ScalePage is True output document will be scaled to ImageHeight / ImageWidth. */
		ScaleImage?: boolean;
		/** If set to true, the barcode will be generated using recommended proportions based on the larger dimension. */
		ScaleProportions?: boolean;
		/** Scaling only if the input image is larger than the output. */
		ScaleIfLarger?: boolean;
		/** Image height in pixels. */
		ImageHeight?: number;
		/** Image width in pixels. */
		ImageWidth?: number;
		/** Specifies whether the image parser should use image interpolation. Enabling image interpolation will result in higher quality for scaled images at the expense of speed. */
		ImageInterpolation?: boolean;
		/** Set a color on the alpha (transparent) channel. Values accepted are RGBA or CMYK hex string, color name or RGB format like this 255,255,255 (RED=255, GREEN=255, BLUE=255). */
		AlphaColor?: string;
		/** Set image color space. */
		ColorSpace?: 'default' | 'rgb' | 'srgb' | 'cmyk' | 'gray';
		/** Set output image quality. */
		ImageQuality?: number;
		/** Conversion timeout in seconds. */
		Timeout?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
	};
	'tiff.toPdf': {
		/** TIF or TIFF file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Rotate the image by a specified degree. For automatic rotation using EXIF data in TIFF and JPEG images, leave this property empty. */
		Rotate?: number;
		/** Set image color space. */
		ColorSpace?: 'default' | 'rgb' | 'srgb' | 'cmyk' | 'gray';
		/** Set image color profile. Some profiles will override the ColorSpace property. */
		ColorProfile?: 'default' | 'isocoatedv2';
		/** Set the page horizontal margin in millimeters (mm). */
		MarginHorizontal?: number;
		/** Set the page vertical margin in millimeters (mm). */
		MarginVertical?: number;
		/** The property scales each image to fit a given page size. */
		PageSize?:
			| 'default'
			| 'a0'
			| 'a1'
			| 'a2'
			| 'a3'
			| 'a4'
			| 'a5'
			| 'a6'
			| 'a7'
			| 'a8'
			| 'a9'
			| 'a10'
			| 'letter'
			| 'legal';
		/** Set page orientation. Works only with the PageSize property when it is set to a value other than the Image size. */
		PageOrientation?: 'default' | 'portrait' | 'landscape';
		/** Create PDF/A-1b compliant document. */
		Pdfa?: boolean;
		/** Enable or disable the alpha channel if available. */
		AlphaChannel?: boolean;
		/** Conversion timeout in seconds. */
		Timeout?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
	};
	'tiff.toPng': {
		/** TIF or TIFF file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Set output image resolution in dpi. */
		ImageResolution?: number;
		/** Scale the output image. If ScaleImage is False output document will be stripped to ImageHeight / ImageWidth, if ScalePage is True output document will be scaled to ImageHeight / ImageWidth. */
		ScaleImage?: boolean;
		/** If set to true, the barcode will be generated using recommended proportions based on the larger dimension. */
		ScaleProportions?: boolean;
		/** Scaling only if the input image is larger than the output. */
		ScaleIfLarger?: boolean;
		/** Image height in pixels. */
		ImageHeight?: number;
		/** Image width in pixels. */
		ImageWidth?: number;
		/** Specifies whether the image parser should use image interpolation. Enabling image interpolation will result in higher quality for scaled images at the expense of speed. */
		ImageInterpolation?: boolean;
		/** Add alpha channel to image, setting pixels matching color to transparent. Values accepted are RGBA, CMYK hex string, color name or RGB format like this 255,255,255 (RED=255, GREEN=255, BLUE=255) or 255,255,255,150 with alpha chanel. */
		TransparentColor?: string;
		/** Conversion timeout in seconds. */
		Timeout?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
	};
	'tiff.toPnm': {
		/** TIF or TIFF file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Set output image resolution in dpi. */
		ImageResolution?: number;
		/** Scale the output image. If ScaleImage is False output document will be stripped to ImageHeight / ImageWidth, if ScalePage is True output document will be scaled to ImageHeight / ImageWidth. */
		ScaleImage?: boolean;
		/** If set to true, the barcode will be generated using recommended proportions based on the larger dimension. */
		ScaleProportions?: boolean;
		/** Scaling only if the input image is larger than the output. */
		ScaleIfLarger?: boolean;
		/** Image height in pixels. */
		ImageHeight?: number;
		/** Image width in pixels. */
		ImageWidth?: number;
		/** Specifies whether the image parser should use image interpolation. Enabling image interpolation will result in higher quality for scaled images at the expense of speed. */
		ImageInterpolation?: boolean;
		/** Conversion timeout in seconds. */
		Timeout?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
	};
	'tiff.toSvg': {
		/** TIF or TIFF file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Choose a vectorization preset with general tracing settings suited for different image types. When a preset is selected, all converter options except `ColorMode` are ignored. Presets provide ready-made configurations for producing consistent and balanced SVG results. */
		Preset?:
			| 'none'
			| 'detailed'
			| 'crisp'
			| 'graphic'
			| 'illustration'
			| 'noisyScan';
		/** Determines whether the image is traced in black-and-white or in full color. */
		ColorMode?: 'color' | 'bw';
		/** Defines how color regions are arranged in the output SVG-either as cut-out layers or stacked overlays. */
		Layering?: 'cutout' | 'stacked';
		/** Removes small isolated regions during tracing. */
		FilterSpeckle?: number;
		/** Sets the quantization level for color reduction. */
		ColorPrecision?: number;
		/** Controls how gradient transitions are divided into color steps. */
		GradientStep?: number;
		/** Defines how shapes are approximated during tracing. The `Pixel` mode follows exact pixel boundaries with minimal smoothing, `Polygon` forms straight-edged paths with sharp corners, and `Spline` generates smooth, continuous curves for more natural shapes. */
		CurveMode?: 'pixel' | 'polygon' | 'spline';
		/** Determines sensitivity for detecting corners versus smooth curves. Effective only when `CurveMode` is set to **Spline**. */
		CornerThreshold?: number;
		/** Sets the average length of path segments. Effective only when `CurveMode` is set to **Spline**. */
		SegmentLength?: number;
		/** Defines the threshold for merging adjacent short path segments into longer ones. Effective only when `CurveMode` is set to **Spline**. */
		SpliceThreshold?: number;
		/** Image height in pixels. */
		ImageHeight?: number;
		/** Image width in pixels. */
		ImageWidth?: number;
		/** Conversion timeout in seconds. */
		Timeout?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
	};
	'tiff.toTiff': {
		/** TIF or TIFF file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Set output image resolution in dpi. */
		ImageResolution?: number;
		/** Scale the output image. If ScaleImage is False output document will be stripped to ImageHeight / ImageWidth, if ScalePage is True output document will be scaled to ImageHeight / ImageWidth. */
		ScaleImage?: boolean;
		/** If set to true, the barcode will be generated using recommended proportions based on the larger dimension. */
		ScaleProportions?: boolean;
		/** Scaling only if the input image is larger than the output. */
		ScaleIfLarger?: boolean;
		/** Image height in pixels. */
		ImageHeight?: number;
		/** Image width in pixels. */
		ImageWidth?: number;
		/** Specifies whether the image parser should use image interpolation. Enabling image interpolation will result in higher quality for scaled images at the expense of speed. */
		ImageInterpolation?: boolean;
		/** Create multi-page TIFF file. */
		MultiPage?: boolean;
		/** Set output image quality. */
		ImageQuality?: number;
		/** Conversion timeout in seconds. */
		Timeout?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
	};
	'tiff.toTxt': {
		/** TIF or TIFF file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Enables advanced image preprocessing (e.g., deskew, thresholding, resizing, sharpening) to enhance text clarity and improve OCR accuracy at the cost of increased processing time. Applies to the fast OCR quality only. */
		Preprocessing?: boolean;
		/** The `OcrQuality` setting controls the speed and accuracy trade-off of text recognition. `Fast` is the default and processes pages quickly. `Enhanced` uses a more advanced recognition engine that reads low quality scans, photos, small print, rotated text and clear handwriting much better, at the… */
		OcrQuality?: 'fast' | 'enhanced';
		/** Set the OCR language as a BCP 47 code, for example `en`, `fr` or `zh-Hans`. Ask support to add your language if missing. */
		OcrLanguage?:
			| 'ar'
			| 'ca'
			| 'zh-Hans'
			| 'zh-Hant'
			| 'da'
			| 'nl'
			| 'en'
			| 'fi'
			| 'fr'
			| 'de'
			| 'el'
			| 'he'
			| 'it'
			| 'ja'
			| 'ko'
			| 'lt'
			| 'no'
			| 'pl'
			| 'pt'
			| 'ro'
			| 'ru'
			| 'sl'
			| 'es'
			| 'sv'
			| 'th'
			| 'tr'
			| 'uk';
		/** Conversion timeout in seconds. */
		Timeout?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
	};
	'tiff.toWebp': {
		/** TIF or TIFF file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Set output image resolution in dpi. */
		ImageResolution?: number;
		/** Scale the output image. If ScaleImage is False output document will be stripped to ImageHeight / ImageWidth, if ScalePage is True output document will be scaled to ImageHeight / ImageWidth. */
		ScaleImage?: boolean;
		/** If set to true, the barcode will be generated using recommended proportions based on the larger dimension. */
		ScaleProportions?: boolean;
		/** Scaling only if the input image is larger than the output. */
		ScaleIfLarger?: boolean;
		/** Image height in pixels. */
		ImageHeight?: number;
		/** Image width in pixels. */
		ImageWidth?: number;
		/** Specifies whether the image parser should use image interpolation. Enabling image interpolation will result in higher quality for scaled images at the expense of speed. */
		ImageInterpolation?: boolean;
		/** Set image color space. */
		ColorSpace?: 'default' | 'rgb' | 'srgb' | 'cmyk' | 'gray';
		/** Set output image quality. */
		ImageQuality?: number;
		/** Conversion timeout in seconds. */
		Timeout?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
	};
	'txt.toJpg': {
		/** TXT file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Set page range to convert. Example 1-10. */
		PageRange?: string;
		/** Sets the password to open protected documents. */
		Password?: string;
		/** Set output image resolution in dpi. */
		ImageResolution?: number;
		/** Image height in pixels. */
		ImageHeight?: number;
		/** Image width in pixels. */
		ImageWidth?: number;
		/** Set output image quality. */
		ImageQuality?: number;
		/** Conversion timeout in seconds. */
		Timeout?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
	};
	'txt.toPdf': {
		/** TXT file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Set page range to convert. Example 1-10. */
		PageRange?: string;
		/** Specifies the text font name. Contact us if you are looking for a specific font for a text that is missing from the list. */
		FontName?:
			| 'Arial'
			| 'Bahnschrift'
			| 'Calibri'
			| 'Cambria'
			| 'Consolas'
			| 'Constantia'
			| 'CourierNew'
			| 'Georgia'
			| 'Tahoma'
			| 'TimesNewRoman'
			| 'Verdana';
		/** Specifies the text font size. */
		FontSize?: number;
		/** Set page orientation. */
		PageOrientation?: 'portrait' | 'landscape';
		/** Page size. */
		PageSize?:
			| 'letter'
			| 'lettersmall'
			| 'tabloid'
			| 'ledger'
			| 'legal'
			| 'statement'
			| 'executive'
			| 'a3'
			| 'a4'
			| 'a4small'
			| 'a5'
			| 'b4'
			| 'b5';
		/** Set the page left margin in millimeters (mm). */
		MarginLeft?: number;
		/** Set the page right margin in millimeters (mm). */
		MarginRight?: number;
		/** Set the page top margin in millimeters (mm). */
		MarginTop?: number;
		/** Set the page bottom margin in millimeters (mm). */
		MarginBottom?: number;
		/** Create PDF/A-1b compliant document. */
		Pdfa?: boolean;
		/** Conversion timeout in seconds. */
		Timeout?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
	};
	'vsdx.toJpg': {
		/** VSD or VSDX file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Set output image quality. */
		ImageQuality?: number;
		/** Set output image resolution in dpi. */
		ImageResolution?: number;
		/** Image height in pixels. */
		ImageHeight?: number;
		/** Image width in pixels. */
		ImageWidth?: number;
		/** Conversion timeout in seconds. */
		Timeout?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
	};
	'vsdx.toPdf': {
		/** VSD or VSDX file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Set PDF/A version. */
		PdfaVersion?: 'none' | 'pdfA1b' | 'pdfA2b' | 'pdfA3b';
		/** Conversion timeout in seconds. */
		Timeout?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
	};
	'vsdx.toPng': {
		/** VSD or VSDX file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Set output image resolution in dpi. */
		ImageResolution?: number;
		/** Image height in pixels. */
		ImageHeight?: number;
		/** Image width in pixels. */
		ImageWidth?: number;
		/** Applies a color to the transparent PDF background, thereby setting the background color of the generated images. You can specify a color name (e.g. `white` or `black`), or use color codes such as RGB (e.g. `255,0,0`) or HEX (e.g. `#FF0000`). To preserve transparency, set the property value to… */
		BackgroundColor?: string;
		/** Conversion timeout in seconds. */
		Timeout?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
	};
	'vsdx.toTiff': {
		/** VSD or VSDX file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Set output image resolution in dpi. */
		ImageResolution?: number;
		/** Image height in pixels. */
		ImageHeight?: number;
		/** Image width in pixels. */
		ImageWidth?: number;
		/** Applies a color to the transparent PDF background, thereby setting the background color of the generated images. You can specify a color name (e.g. `white` or `black`), or use color codes such as RGB (e.g. `255,0,0`) or HEX (e.g. `#FF0000`). To preserve transparency, set the property value to… */
		BackgroundColor?: string;
		/** Create multi-page TIFF file. */
		MultiPage?: boolean;
		/** Conversion timeout in seconds. */
		Timeout?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
	};
	'webp.toGif': {
		/** WEBP files. Each is a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		Files: Array<FileInput>;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Set output image resolution in dpi. */
		ImageResolution?: number;
		/** Scale the output image. If ScaleImage is False output document will be stripped to ImageHeight / ImageWidth, if ScalePage is True output document will be scaled to ImageHeight / ImageWidth. */
		ScaleImage?: boolean;
		/** If set to true, the barcode will be generated using recommended proportions based on the larger dimension. */
		ScaleProportions?: boolean;
		/** Scaling only if the input image is larger than the output. */
		ScaleIfLarger?: boolean;
		/** Image height in pixels. */
		ImageHeight?: number;
		/** Image width in pixels. */
		ImageWidth?: number;
		/** Specifies whether the image parser should use image interpolation. Enabling image interpolation will result in higher quality for scaled images at the expense of speed. */
		ImageInterpolation?: boolean;
		/** Read animation values AnimationIterations and AnimationDelay from GIF file. Only works if GIF file is added to file list. */
		PersistAnimation?: boolean;
		/** Delay time, in 1/100 of a second, before displaying the next frame in an animated sequence. Default is 100 (1 second). */
		AnimationDelay?: number;
		/** Set the number of iterations to loop an animation. Zero is infinity. */
		AnimationIterations?: number;
		/** Conversion timeout in seconds. */
		Timeout?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
	};
	'webp.toJpg': {
		/** WEBP file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Set output image resolution in dpi. */
		ImageResolution?: number;
		/** Scale the output image. If ScaleImage is False output document will be stripped to ImageHeight / ImageWidth, if ScalePage is True output document will be scaled to ImageHeight / ImageWidth. */
		ScaleImage?: boolean;
		/** If set to true, the barcode will be generated using recommended proportions based on the larger dimension. */
		ScaleProportions?: boolean;
		/** Scaling only if the input image is larger than the output. */
		ScaleIfLarger?: boolean;
		/** Image height in pixels. */
		ImageHeight?: number;
		/** Image width in pixels. */
		ImageWidth?: number;
		/** Specifies whether the image parser should use image interpolation. Enabling image interpolation will result in higher quality for scaled images at the expense of speed. */
		ImageInterpolation?: boolean;
		/** Set a color on the alpha (transparent) channel. Values accepted are RGBA or CMYK hex string, color name or RGB format like this 255,255,255 (RED=255, GREEN=255, BLUE=255). */
		AlphaColor?: string;
		/** Set image color space. */
		ColorSpace?: 'default' | 'rgb' | 'srgb' | 'cmyk' | 'gray';
		/** Set output image quality. */
		ImageQuality?: number;
		/** Conversion timeout in seconds. */
		Timeout?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
	};
	'webp.toPdf': {
		/** WEBP file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Rotate the image by a specified degree. For automatic rotation using EXIF data in TIFF and JPEG images, leave this property empty. */
		Rotate?: number;
		/** Set image color space. */
		ColorSpace?: 'default' | 'rgb' | 'srgb' | 'cmyk' | 'gray';
		/** Set image color profile. Some profiles will override the ColorSpace property. */
		ColorProfile?: 'default' | 'isocoatedv2';
		/** Set the page horizontal margin in millimeters (mm). */
		MarginHorizontal?: number;
		/** Set the page vertical margin in millimeters (mm). */
		MarginVertical?: number;
		/** The property scales each image to fit a given page size. */
		PageSize?:
			| 'default'
			| 'a0'
			| 'a1'
			| 'a2'
			| 'a3'
			| 'a4'
			| 'a5'
			| 'a6'
			| 'a7'
			| 'a8'
			| 'a9'
			| 'a10'
			| 'letter'
			| 'legal';
		/** Set page orientation. Works only with the PageSize property when it is set to a value other than the Image size. */
		PageOrientation?: 'default' | 'portrait' | 'landscape';
		/** Create PDF/A-1b compliant document. */
		Pdfa?: boolean;
		/** Conversion timeout in seconds. */
		Timeout?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
	};
	'webp.toPng': {
		/** WEBP file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Set output image resolution in dpi. */
		ImageResolution?: number;
		/** Scale the output image. If ScaleImage is False output document will be stripped to ImageHeight / ImageWidth, if ScalePage is True output document will be scaled to ImageHeight / ImageWidth. */
		ScaleImage?: boolean;
		/** If set to true, the barcode will be generated using recommended proportions based on the larger dimension. */
		ScaleProportions?: boolean;
		/** Scaling only if the input image is larger than the output. */
		ScaleIfLarger?: boolean;
		/** Image height in pixels. */
		ImageHeight?: number;
		/** Image width in pixels. */
		ImageWidth?: number;
		/** Specifies whether the image parser should use image interpolation. Enabling image interpolation will result in higher quality for scaled images at the expense of speed. */
		ImageInterpolation?: boolean;
		/** Add alpha channel to image, setting pixels matching color to transparent. Values accepted are RGBA, CMYK hex string, color name or RGB format like this 255,255,255 (RED=255, GREEN=255, BLUE=255) or 255,255,255,150 with alpha chanel. */
		TransparentColor?: string;
		/** Conversion timeout in seconds. */
		Timeout?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
	};
	'webp.toPnm': {
		/** WEBP file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Set output image resolution in dpi. */
		ImageResolution?: number;
		/** Scale the output image. If ScaleImage is False output document will be stripped to ImageHeight / ImageWidth, if ScalePage is True output document will be scaled to ImageHeight / ImageWidth. */
		ScaleImage?: boolean;
		/** If set to true, the barcode will be generated using recommended proportions based on the larger dimension. */
		ScaleProportions?: boolean;
		/** Scaling only if the input image is larger than the output. */
		ScaleIfLarger?: boolean;
		/** Image height in pixels. */
		ImageHeight?: number;
		/** Image width in pixels. */
		ImageWidth?: number;
		/** Specifies whether the image parser should use image interpolation. Enabling image interpolation will result in higher quality for scaled images at the expense of speed. */
		ImageInterpolation?: boolean;
		/** Conversion timeout in seconds. */
		Timeout?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
	};
	'webp.toSvg': {
		/** WEBP file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Set output image resolution in dpi. */
		ImageResolution?: number;
		/** Scale the output image. If ScaleImage is False output document will be stripped to ImageHeight / ImageWidth, if ScalePage is True output document will be scaled to ImageHeight / ImageWidth. */
		ScaleImage?: boolean;
		/** If set to true, the barcode will be generated using recommended proportions based on the larger dimension. */
		ScaleProportions?: boolean;
		/** Scaling only if the input image is larger than the output. */
		ScaleIfLarger?: boolean;
		/** Image height in pixels. */
		ImageHeight?: number;
		/** Image width in pixels. */
		ImageWidth?: number;
		/** Specifies whether the image parser should use image interpolation. Enabling image interpolation will result in higher quality for scaled images at the expense of speed. */
		ImageInterpolation?: boolean;
		/** Set image color space. */
		ColorSpace?: 'default' | 'rgb' | 'srgb' | 'cmyk' | 'gray';
		/** Set output image quality. */
		ImageQuality?: number;
		/** Conversion timeout in seconds. */
		Timeout?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
	};
	'webp.toTiff': {
		/** WEBP file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Set output image resolution in dpi. */
		ImageResolution?: number;
		/** Scale the output image. If ScaleImage is False output document will be stripped to ImageHeight / ImageWidth, if ScalePage is True output document will be scaled to ImageHeight / ImageWidth. */
		ScaleImage?: boolean;
		/** If set to true, the barcode will be generated using recommended proportions based on the larger dimension. */
		ScaleProportions?: boolean;
		/** Scaling only if the input image is larger than the output. */
		ScaleIfLarger?: boolean;
		/** Image height in pixels. */
		ImageHeight?: number;
		/** Image width in pixels. */
		ImageWidth?: number;
		/** Specifies whether the image parser should use image interpolation. Enabling image interpolation will result in higher quality for scaled images at the expense of speed. */
		ImageInterpolation?: boolean;
		/** Create multi-page TIFF file. */
		MultiPage?: boolean;
		/** Set output image quality. */
		ImageQuality?: number;
		/** Conversion timeout in seconds. */
		Timeout?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
	};
	'webp.toWebp': {
		/** WEBP file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Set output image resolution in dpi. */
		ImageResolution?: number;
		/** Scale the output image. If ScaleImage is False output document will be stripped to ImageHeight / ImageWidth, if ScalePage is True output document will be scaled to ImageHeight / ImageWidth. */
		ScaleImage?: boolean;
		/** If set to true, the barcode will be generated using recommended proportions based on the larger dimension. */
		ScaleProportions?: boolean;
		/** Scaling only if the input image is larger than the output. */
		ScaleIfLarger?: boolean;
		/** Image height in pixels. */
		ImageHeight?: number;
		/** Image width in pixels. */
		ImageWidth?: number;
		/** Specifies whether the image parser should use image interpolation. Enabling image interpolation will result in higher quality for scaled images at the expense of speed. */
		ImageInterpolation?: boolean;
		/** Set image color space. */
		ColorSpace?: 'default' | 'rgb' | 'srgb' | 'cmyk' | 'gray';
		/** Set output image quality. */
		ImageQuality?: number;
		/** Conversion timeout in seconds. */
		Timeout?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
	};
	'wpd.toPdf': {
		/** WPD file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Set page range to convert. Example 1-10. */
		PageRange?: string;
		/** Sets the password to open protected documents. */
		Password?: string;
		/** Include document markup such as tracked changes and comments in the output document. */
		IncludeMarkup?: boolean;
		/** Include document structure tags (tagged PDF) for accessibility. */
		IncludeStructureTags?: boolean;
		/** Include document metadata such as title, author, and keywords in the output document. */
		IncludeMetadata?: boolean;
		/** Specifies how bookmarks are created in the generated PDF: `None` disables bookmark creation, `Headings` generates bookmarks based on document headings, and `Bookmarks` uses existing bookmarks defined in the original file. */
		BookmarkMode?: 'none' | 'headings' | 'bookmarks';
		/** Update all tables of contents in the document before conversion. */
		UpdateTableOfContents?: boolean;
		/** Reduce the PDF size by trimming the embedded fonts to what the document uses. */
		SubsetFonts?: boolean;
		/** Create PDF/A-3a compliant document. */
		Pdfa?: boolean;
		/** Conversion timeout in seconds. */
		Timeout?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
	};
	'xls.toXls': {
		/** XLS file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Sets the password to open protected documents. */
		Password?: string;
		/** Conversion timeout in seconds. */
		Timeout?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
	};
	'xls.toXlsx': {
		/** XLS file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Sets the password to open protected documents. */
		Password?: string;
		/** Conversion timeout in seconds. */
		Timeout?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
	};
	'xlsb.toCsv': {
		/** XLSB file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Sets the password to open protected documents. */
		Password?: string;
		/** Convert only the active worksheet. When disabled, all worksheets are converted. */
		ActiveWorksheetOnly?: boolean;
		/** Set one or several worksheet indexes(number) separated by comma to convert. If value is not set all worksheet will be converted. */
		WorksheetIndex?: string;
		/** Set one or several worksheet names separated by comma to convert. If value is not set all worksheet will be converted. */
		WorksheetName?: string;
		/** Conversion timeout in seconds. */
		Timeout?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
	};
	'xlsb.toPdf': {
		/** XLSB file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Sets the password to open protected documents. */
		Password?: string;
		/** Convert only the active worksheet. When disabled, all worksheets are converted. */
		ActiveWorksheetOnly?: boolean;
		/** Set worksheet index(number) to convert. If value is not set all worksheet will be converted. */
		WorksheetIndex?: number;
		/** Set worksheet name to convert. If value is not set all worksheet will be converted. */
		WorksheetName?: string;
		/** Include document metadata such as title, author, and keywords in the output document. */
		IncludeMetadata?: boolean;
		/** Page orientation. */
		PageOrientation?: 'default' | 'portrait' | 'landscape';
		/** Page size. */
		PageSize?:
			| 'default'
			| 'letter'
			| 'lettersmall'
			| 'tabloid'
			| 'ledger'
			| 'legal'
			| 'statement'
			| 'executive'
			| 'a3'
			| 'a4'
			| 'a4small'
			| 'a5'
			| 'b4'
			| 'b5';
		/** Auto fit column widths to reduce unnecessary empty space in the table. */
		AutoFitColumns?: boolean;
		/** Automatically enlarges page size, switches to landscape when needed, trims margins, and finally scales the sheet to one-page width. If `PageSize` or `PageOrientation` are chosen, those choices are left unchanged. */
		FitToPage?: boolean;
		/** Clear the print area in the converting document. */
		ClearPrintArea?: boolean;
		/** Set content scale value in percentage. */
		Scale?: number;
		/** Ensures the header row is repeated on all pages when the sheet's content spans multiple pages in the PDF output. If a table is detected in the sheet, its header row is used; otherwise, the first row with data is treated as the header. */
		HeaderOnEachPage?: boolean;
		/** Thousands separator. */
		ThousandsSeparator?: string;
		/** Decimal separator. */
		DecimalSeparator?: string;
		/** Sets the date format for output document, overriding the default US locale (M/d/yyyy) to ensure consistency regardless of regional Excel settings. */
		DateFormat?: 'us' | 'iso' | 'eu' | 'german' | 'japanese';
		/** Create PDF/A-1b compliant document. */
		Pdfa?: boolean;
		/** Conversion timeout in seconds. */
		Timeout?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
	};
	'xlsx.protect': {
		/** XLSX file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Encrypts the Excel workbook with a password that must be entered to open it. */
		EncryptPassword: string;
		/** Conversion timeout in seconds. */
		Timeout?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
	};
	'xlsx.toCsv': {
		/** XLS or XLSX file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Sets the password to open protected documents. */
		Password?: string;
		/** Convert only the active worksheet. When disabled, all worksheets are converted. */
		ActiveWorksheetOnly?: boolean;
		/** Set one or several worksheet indexes(number) separated by comma to convert. If value is not set all worksheet will be converted. */
		WorksheetIndex?: string;
		/** Set one or several worksheet names separated by comma to convert. If value is not set all worksheet will be converted. */
		WorksheetName?: string;
		/** Conversion timeout in seconds. */
		Timeout?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
	};
	'xlsx.toJpg': {
		/** XLS or XLSX file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Sets the password to open protected documents. */
		Password?: string;
		/** Convert only the active worksheet. When disabled, all worksheets are converted. */
		ActiveWorksheetOnly?: boolean;
		/** Set worksheet index(number) to convert. If value is not set all worksheet will be converted. */
		WorksheetIndex?: number;
		/** Set worksheet name to convert. If value is not set all worksheet will be converted. */
		WorksheetName?: string;
		/** Page orientation. */
		PageOrientation?: 'default' | 'portrait' | 'landscape';
		/** Page size. */
		PageSize?:
			| 'default'
			| 'letter'
			| 'lettersmall'
			| 'tabloid'
			| 'ledger'
			| 'legal'
			| 'statement'
			| 'executive'
			| 'a3'
			| 'a4'
			| 'a4small'
			| 'a5'
			| 'b4'
			| 'b5';
		/** Clear the print area in the converting document. */
		ClearPrintArea?: boolean;
		/** Set content scale value in percentage. */
		Scale?: number;
		/** Set output image resolution in dpi. */
		ImageResolution?: number;
		/** Image height in pixels. */
		ImageHeight?: number;
		/** Image width in pixels. */
		ImageWidth?: number;
		/** Set page range or individual pages to convert. Example 1-10 or 1,2,5. */
		PageRange?: string;
		/** Set output image quality. */
		ImageQuality?: number;
		/** Conversion timeout in seconds. */
		Timeout?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
	};
	'xlsx.toMd': {
		/** XLS or XLSX file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Sets the password to open protected documents. */
		Password?: string;
		/** Controls how images are handled in the resulting Markdown. `Embed` produces a self-contained document with images embedded as base64 data URIs. `Extract` saves images as separate files referenced by relative links, the result is a zip archive with the Markdown and image files, or a plain… */
		Images?: 'embed' | 'extract' | 'remove' | 'describe';
		/** Write each worksheet's name as a Markdown heading above its table. */
		SheetHeadings?: boolean;
		/** What a cell contributes to the table. `Formatted` renders values as the spreadsheet displays them, keeping date, currency and percentage formats. `Raw` outputs the underlying values without number formatting, dates in ISO 8601. `Formulas` outputs the formula itself for formula cells and… */
		CellValues?: 'formatted' | 'raw' | 'formulas';
		/** Use the first row of each sheet as the table header. When disabled, spreadsheet column letters (A, B, C) become the header and the first row stays a data row. */
		FirstRowIsHeader?: boolean;
		/** Convert only the active worksheet. When disabled, all worksheets are converted. */
		ActiveWorksheetOnly?: boolean;
		/** Set one or several worksheet indexes(number) separated by comma to convert. If value is not set all worksheet will be converted. */
		WorksheetIndex?: string;
		/** Set one or several worksheet names separated by comma to convert. If value is not set all worksheet will be converted. */
		WorksheetName?: string;
		/** Include hidden rows in the output. */
		IncludeHiddenRows?: boolean;
		/** Include hidden columns in the output. */
		IncludeHiddenColumns?: boolean;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
		/** Conversion timeout in seconds. */
		Timeout?: number;
	};
	'xlsx.toPdf': {
		/** XLS or XLSX file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Sets the password to open protected documents. */
		Password?: string;
		/** Convert only the active worksheet. When disabled, all worksheets are converted. */
		ActiveWorksheetOnly?: boolean;
		/** Set worksheet index(number) to convert. If value is not set all worksheet will be converted. */
		WorksheetIndex?: number;
		/** Set worksheet name to convert. If value is not set all worksheet will be converted. */
		WorksheetName?: string;
		/** Include document metadata such as title, author, and keywords in the output document. */
		IncludeMetadata?: boolean;
		/** Page orientation. */
		PageOrientation?: 'default' | 'portrait' | 'landscape';
		/** Page size. */
		PageSize?:
			| 'default'
			| 'letter'
			| 'lettersmall'
			| 'tabloid'
			| 'ledger'
			| 'legal'
			| 'statement'
			| 'executive'
			| 'a3'
			| 'a4'
			| 'a4small'
			| 'a5'
			| 'b4'
			| 'b5';
		/** Auto fit column widths to reduce unnecessary empty space in the table. */
		AutoFitColumns?: boolean;
		/** Automatically enlarges page size, switches to landscape when needed, trims margins, and finally scales the sheet to one-page width. If `PageSize` or `PageOrientation` are chosen, those choices are left unchanged. */
		FitToPage?: boolean;
		/** Clear the print area in the converting document. */
		ClearPrintArea?: boolean;
		/** Set content scale value in percentage. */
		Scale?: number;
		/** Ensures the header row is repeated on all pages when the sheet's content spans multiple pages in the PDF output. If a table is detected in the sheet, its header row is used; otherwise, the first row with data is treated as the header. */
		HeaderOnEachPage?: boolean;
		/** Thousands separator. */
		ThousandsSeparator?: string;
		/** Decimal separator. */
		DecimalSeparator?: string;
		/** Sets the date format for output document, overriding the default US locale (M/d/yyyy) to ensure consistency regardless of regional Excel settings. */
		DateFormat?: 'us' | 'iso' | 'eu' | 'german' | 'japanese';
		/** Create PDF/A-1b compliant document. */
		Pdfa?: boolean;
		/** Conversion timeout in seconds. */
		Timeout?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
	};
	'xlsx.toPng': {
		/** XLS or XLSX file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Sets the password to open protected documents. */
		Password?: string;
		/** Convert only the active worksheet. When disabled, all worksheets are converted. */
		ActiveWorksheetOnly?: boolean;
		/** Set worksheet index(number) to convert. If value is not set all worksheet will be converted. */
		WorksheetIndex?: number;
		/** Set worksheet name to convert. If value is not set all worksheet will be converted. */
		WorksheetName?: string;
		/** Page orientation. */
		PageOrientation?: 'default' | 'portrait' | 'landscape';
		/** Page size. */
		PageSize?:
			| 'default'
			| 'letter'
			| 'lettersmall'
			| 'tabloid'
			| 'ledger'
			| 'legal'
			| 'statement'
			| 'executive'
			| 'a3'
			| 'a4'
			| 'a4small'
			| 'a5'
			| 'b4'
			| 'b5';
		/** Clear the print area in the converting document. */
		ClearPrintArea?: boolean;
		/** Set content scale value in percentage. */
		Scale?: number;
		/** Set output image resolution in dpi. */
		ImageResolution?: number;
		/** Image height in pixels. */
		ImageHeight?: number;
		/** Image width in pixels. */
		ImageWidth?: number;
		/** Conversion timeout in seconds. */
		Timeout?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
	};
	'xlsx.toTiff': {
		/** XLS or XLSX file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Sets the password to open protected documents. */
		Password?: string;
		/** Convert only the active worksheet. When disabled, all worksheets are converted. */
		ActiveWorksheetOnly?: boolean;
		/** Set worksheet index(number) to convert. If value is not set all worksheet will be converted. */
		WorksheetIndex?: number;
		/** Set worksheet name to convert. If value is not set all worksheet will be converted. */
		WorksheetName?: string;
		/** Page orientation. */
		PageOrientation?: 'default' | 'portrait' | 'landscape';
		/** Page size. */
		PageSize?:
			| 'default'
			| 'letter'
			| 'lettersmall'
			| 'tabloid'
			| 'ledger'
			| 'legal'
			| 'statement'
			| 'executive'
			| 'a3'
			| 'a4'
			| 'a4small'
			| 'a5'
			| 'b4'
			| 'b5';
		/** Clear the print area in the converting document. */
		ClearPrintArea?: boolean;
		/** Set content scale value in percentage. */
		Scale?: number;
		/** Set output image resolution in dpi. */
		ImageResolution?: number;
		/** Image height in pixels. */
		ImageHeight?: number;
		/** Image width in pixels. */
		ImageWidth?: number;
		/** Create multi-page TIFF file. */
		MultiPage?: boolean;
		/** Conversion timeout in seconds. */
		Timeout?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
	};
	'xlsx.toWebp': {
		/** XLS or XLSX file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Sets the password to open protected documents. */
		Password?: string;
		/** Convert only the active worksheet. When disabled, all worksheets are converted. */
		ActiveWorksheetOnly?: boolean;
		/** Set worksheet index(number) to convert. If value is not set all worksheet will be converted. */
		WorksheetIndex?: number;
		/** Set worksheet name to convert. If value is not set all worksheet will be converted. */
		WorksheetName?: string;
		/** Page orientation. */
		PageOrientation?: 'default' | 'portrait' | 'landscape';
		/** Page size. */
		PageSize?:
			| 'default'
			| 'letter'
			| 'lettersmall'
			| 'tabloid'
			| 'ledger'
			| 'legal'
			| 'statement'
			| 'executive'
			| 'a3'
			| 'a4'
			| 'a4small'
			| 'a5'
			| 'b4'
			| 'b5';
		/** Clear the print area in the converting document. */
		ClearPrintArea?: boolean;
		/** Set content scale value in percentage. */
		Scale?: number;
		/** Set output image resolution in dpi. */
		ImageResolution?: number;
		/** Image height in pixels. */
		ImageHeight?: number;
		/** Image width in pixels. */
		ImageWidth?: number;
		/** Set output image quality. */
		ImageQuality?: number;
		/** Conversion timeout in seconds. */
		Timeout?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
	};
	'xlsx.toXlsx': {
		/** XLSX file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Sets the password to open protected documents. */
		Password?: string;
		/** Conversion timeout in seconds. */
		Timeout?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
	};
	'xltx.toPdf': {
		/** XLTX file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Sets the password to open protected documents. */
		Password?: string;
		/** Convert only the active worksheet. When disabled, all worksheets are converted. */
		ActiveWorksheetOnly?: boolean;
		/** Set worksheet index(number) to convert. If value is not set all worksheet will be converted. */
		WorksheetIndex?: number;
		/** Set worksheet name to convert. If value is not set all worksheet will be converted. */
		WorksheetName?: string;
		/** Include document metadata such as title, author, and keywords in the output document. */
		IncludeMetadata?: boolean;
		/** Page orientation. */
		PageOrientation?: 'default' | 'portrait' | 'landscape';
		/** Page size. */
		PageSize?:
			| 'default'
			| 'letter'
			| 'lettersmall'
			| 'tabloid'
			| 'ledger'
			| 'legal'
			| 'statement'
			| 'executive'
			| 'a3'
			| 'a4'
			| 'a4small'
			| 'a5'
			| 'b4'
			| 'b5';
		/** Auto fit column widths to reduce unnecessary empty space in the table. */
		AutoFitColumns?: boolean;
		/** Automatically enlarges page size, switches to landscape when needed, trims margins, and finally scales the sheet to one-page width. If `PageSize` or `PageOrientation` are chosen, those choices are left unchanged. */
		FitToPage?: boolean;
		/** Clear the print area in the converting document. */
		ClearPrintArea?: boolean;
		/** Set content scale value in percentage. */
		Scale?: number;
		/** Ensures the header row is repeated on all pages when the sheet's content spans multiple pages in the PDF output. If a table is detected in the sheet, its header row is used; otherwise, the first row with data is treated as the header. */
		HeaderOnEachPage?: boolean;
		/** Thousands separator. */
		ThousandsSeparator?: string;
		/** Decimal separator. */
		DecimalSeparator?: string;
		/** Sets the date format for output document, overriding the default US locale (M/d/yyyy) to ensure consistency regardless of regional Excel settings. */
		DateFormat?: 'us' | 'iso' | 'eu' | 'german' | 'japanese';
		/** Create PDF/A-1b compliant document. */
		Pdfa?: boolean;
		/** Conversion timeout in seconds. */
		Timeout?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
	};
	'xml.toDocx': {
		/** XML file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Sets the password to open protected documents. */
		Password?: string;
		/** Update all tables of contents in the document before conversion. */
		UpdateTableOfContents?: boolean;
		/** Update all reference fields in the document. */
		UpdateReferences?: boolean;
		/** Conversion timeout in seconds. */
		Timeout?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
	};
	'zip.extract': {
		/** ZIP file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** Sets the password to open protected archive. */
		Password?: string;
		/** Conversion timeout in seconds. */
		Timeout?: number;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
	};
	'zugferd.toPeppol': {
		/** XML or PDF file: a public URL, a ConvertAPI File ID (from files.upload, or a result stored with `StoreFile`), or {base64, filename} file content. */
		File: FileInput;
		/** The `FileName` property defines the name of the output file(s) generated by the file conversion API, ensuring safe and unique file naming. It sanitizes input filenames to remove potentially harmful characters, automatically appends the correct file extension based on the target format, and… */
		FileName?: string;
		/** Sets the password to open protected documents. */
		Password?: string;
		/** When the `StoreFile` parameter is set to `True`, your converted file is written to ConvertAPI’s encrypted, temporary storage and made available via a time-limited secure download URL, valid for up to 3 hours. After this period, the file is permanently deleted. When `StoreFile` is `False`, the… */
		StoreFile?: boolean;
		/** Conversion timeout in seconds. */
		Timeout?: number;
	};
};

export type ConvertapiOperationOutputs = {
	'account.get': {
		/** User can perform conversions */
		Active?: boolean | null;
		/** User email */
		Email?: string | null;
		/** Plan conversion count */
		ConversionsTotal?: number | null;
		/** Conversions consumed */
		ConversionsConsumed?: number | null;
		SecondsLeft?: number | null;
		/** User full name */
		FullName?: string | null;
	};
	'account.listStatistics': Array<{
		/** Is conversion successful */
		Result?: boolean | null;
		/** Conversion time */
		CreatedAt?: string | null;
		/** Conversion duration */
		ExecutionTime?: number | null;
		/** File converter name */
		Converter?: string | null;
		/** Source file format (docx, pdf, jpg etc.) */
		SourceFormat?: string | null;
		/** Destination file format (docx, pdf, jpg etc.) */
		DestinationFormat?: string | null;
		/** File conversion request origin IP */
		Ip?: string | null;
		/** Source file name */
		Source?: string | null;
		/** Conversion error message */
		Error?: string | null;
		/** Conversion time. ConvertAPI sends this name; its spec says `CreatedAt`. */
		CreateAt?: string | null;
		/** The API token that ran the conversion. */
		TokenId?: string | null;
	}>;
	'ai.toJpg': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'ai.toPng': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'ai.toPnm': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'ai.toSvg': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'ai.toTiff': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'ai.toWebp': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'barcode.toData': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'bmp.toJpg': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'bmp.toPdf': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'bmp.toPng': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'bmp.toPnm': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'bmp.toSvg': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'bmp.toTiff': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'bmp.toWebp': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'csv.toPdf': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'csv.toXlsx': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'data.toBarcode': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'data.toQrcode': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'dcm.toJpg': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'dcm.toPdf': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'dcm.toPng': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'djvu.toJpg': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'djvu.toPdf': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'djvu.toPng': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'djvu.toTiff': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'djvu.toWebp': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'doc.toDocx': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'document.moderate': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'docx.compare': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'docx.merge': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'docx.protect': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'docx.toDocx': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'docx.toHtml': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'docx.toJpg': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'docx.toMd': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'docx.toOdt': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'docx.toPdf': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'docx.toPng': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'docx.toRtf': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'docx.toTiff': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'docx.toTxt': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'docx.toWebp': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'docx.toXml': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'dotx.toJpg': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'dotx.toPdf': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'dwf.toJpg': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'dwf.toPdf': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'dwf.toPng': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'dwf.toSvg': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'dwf.toTiff': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'dwf.toWebp': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'dwg.toJpg': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'dwg.toPdf': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'dwg.toPng': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'dwg.toSvg': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'dwg.toTiff': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'dwg.toWebp': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'dxf.toJpg': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'dxf.toPdf': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'dxf.toPng': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'dxf.toSvg': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'dxf.toTiff': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'dxf.toWebp': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'email.extractAttachments': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'email.getMetadata': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'eml.toJpg': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'eml.toPdf': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'eml.toPng': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'eml.toTiff': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'eml.toWebp': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'eps.toJpg': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'eps.toPdf': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'eps.toPng': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'eps.toTiff': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'epub.toJpg': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'epub.toPdf': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'epub.toPng': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'epub.toTiff': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'epub.toWebp': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'facturx.toPeppol': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'files.delete': {
		/** ConvertAPI accepted the call; it answered with no body. */
		success: true;
	};
	'files.download': FileOutput;
	'files.toMd': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'files.toPdf': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'files.toZip': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'files.upload': {
		FileName?: string | null;
		FileExt?: string | null;
		FileSize?: number | null;
		FileId?: string | null;
		Url?: string | null;
	};
	'gif.toGif': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'gif.toJpg': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'gif.toPdf': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'gif.toPng': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'gif.toPnm': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'gif.toSvg': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'gif.toTiff': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'gif.toWebp': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'heic.toJpg': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'heic.toJxl': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'heic.toPdf': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'heic.toPng': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'heic.toPnm': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'heic.toSvg': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'heic.toTiff': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'heic.toWebp': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'heif.toJpg': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'heif.toPdf': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'html.toDocx': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'html.toJpg': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'html.toMd': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'html.toPdf': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'html.toPng': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'html.toTxt': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'html.toXls': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'html.toXlsx': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'ico.toJpg': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'ico.toPdf': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'ico.toPng': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'ico.toSvg': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'ico.toWebp': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'images.join': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'images.moderate': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'images.toPdf': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'info.canConvert': {
		/** `Supported` when ConvertAPI has the converter. */
		Message?: string | null;
	};
	'jfif.toPdf': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'jpg.compress': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'jpg.toDocx': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'jpg.toGif': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'jpg.toJpg': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'jpg.toJxl': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'jpg.toPdf': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'jpg.toPng': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'jpg.toPnm': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'jpg.toPptx': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'jpg.toSvg': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'jpg.toTiff': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'jpg.toTxt': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'jpg.toWebp': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'key.toPptx': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'log.toDocx': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'log.toPdf': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'log.toTxt': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'md.toHtml': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'md.toPdf': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'mhtml.toDocx': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'mobi.toJpg': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'mobi.toPdf': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'mobi.toPng': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'mobi.toTiff': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'mobi.toWebp': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'msg.toJpg': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'msg.toPdf': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'msg.toPng': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'msg.toTiff': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'msg.toWebp': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'numbers.toCsv': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'numbers.toXlsx': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'odc.toJpg': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'odc.toPdf': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'odc.toPng': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'odf.toJpg': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'odf.toPdf': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'odf.toPng': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'odg.toPdf': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'odp.toJpg': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'odp.toPdf': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'odp.toPng': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'ods.toJpg': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'ods.toPdf': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'ods.toPng': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'odt.toDocx': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'odt.toJpg': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'odt.toPdf': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'odt.toPng': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'odt.toTxt': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'odt.toXml': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'office.toPdf': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'pages.toDocx': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'pages.toTxt': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'pdf.addImageWatermark': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'pdf.addPdfWatermark': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'pdf.addTextWatermark': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'pdf.compare': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'pdf.compress': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'pdf.crop': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'pdf.deletePages': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'pdf.exportFdf': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'pdf.extract': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'pdf.extractAttachments': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'pdf.extractImages': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'pdf.fillForm': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'pdf.flatten': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'pdf.getMetadata': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'pdf.importFdf': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'pdf.listFields': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'pdf.makeFillable': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'pdf.merge': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'pdf.ocr': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'pdf.prepareForPrint': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'pdf.protect': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'pdf.rasterize': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'pdf.redact': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'pdf.removeWatermark': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'pdf.repair': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'pdf.resize': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'pdf.rotate': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'pdf.split': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'pdf.toCsv': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'pdf.toDocx': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'pdf.toFacturx': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'pdf.toHtml': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'pdf.toJpg': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'pdf.toJson': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'pdf.toMd': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'pdf.toPcl': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'pdf.toPdf': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'pdf.toPdfa': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'pdf.toPdfua': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'pdf.toPng': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'pdf.toPptx': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'pdf.toRtf': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'pdf.toSvg': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'pdf.toTiff': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'pdf.toTiffFax': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'pdf.toTxt': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'pdf.toWebp': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'pdf.toXlsx': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'pdf.toZugferd': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'pdf.translate': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'pdf.unprotect': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'pdfa.validate': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'peppol.toPdf': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'png.compress': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'png.toDocx': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'png.toGif': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'png.toJpg': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'png.toPdf': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'png.toPng': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'png.toPnm': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'png.toPptx': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'png.toSvg': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'png.toTiff': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'png.toTxt': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'png.toWebp': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'po.translate': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'potx.toJpg': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'potx.toPdf': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'potx.toPng': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'potx.toPptx': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'potx.toTiff': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'potx.toWebp': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'ppsx.toJpg': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'ppsx.toPdf': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'ppsx.toPng': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'ppsx.toPptx': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'ppsx.toTiff': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'ppsx.toWebp': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'ppt.toPptx': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'pptx.merge': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'pptx.protect': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'pptx.toJpg': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'pptx.toMd': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'pptx.toPdf': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'pptx.toPng': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'pptx.toPptx': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'pptx.toTiff': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'pptx.toTxt': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'pptx.toWebp': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'prn.toJpg': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'prn.toPdf': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'prn.toPng': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'prn.toTiff': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'ps.toJpg': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'ps.toPdf': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'ps.toPng': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'ps.toTiff': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'psd.toJpg': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'psd.toPng': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'psd.toPnm': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'psd.toSvg': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'psd.toTiff': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'psd.toWebp': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'pub.toJpg': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'pub.toPdf': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'pub.toPng': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'pub.toTiff': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'qrcode.toData': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'rtf.toHtml': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'rtf.toJpg': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'rtf.toPdf': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'rtf.toTxt': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'svg.toJpg': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'svg.toPdf': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'svg.toPng': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'svg.toPnm': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'svg.toSvg': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'svg.toTiff': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'svg.toWebp': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'template.toDocx': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'template.toPdf': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'tiff.toJpg': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'tiff.toPdf': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'tiff.toPng': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'tiff.toPnm': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'tiff.toSvg': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'tiff.toTiff': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'tiff.toTxt': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'tiff.toWebp': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'txt.toJpg': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'txt.toPdf': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'vsdx.toJpg': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'vsdx.toPdf': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'vsdx.toPng': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'vsdx.toTiff': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'webp.toGif': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'webp.toJpg': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'webp.toPdf': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'webp.toPng': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'webp.toPnm': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'webp.toSvg': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'webp.toTiff': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'webp.toWebp': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'wpd.toPdf': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'xls.toXls': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'xls.toXlsx': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'xlsb.toCsv': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'xlsb.toPdf': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'xlsx.protect': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'xlsx.toCsv': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'xlsx.toJpg': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'xlsx.toMd': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'xlsx.toPdf': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'xlsx.toPng': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'xlsx.toTiff': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'xlsx.toWebp': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'xlsx.toXlsx': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'xltx.toPdf': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'xml.toDocx': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'zip.extract': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
	'zugferd.toPeppol': {
		/** This amount will be deducted from your balance after the conversion. */
		ConversionCost?: number | null;
		Files?: Array<{
			/** Name of the converted file. */
			FileName?: string | null;
			/** File type (file name extension) */
			FileExt?: string | null;
			/** File size */
			FileSize?: number | null;
			/** File ID */
			FileId?: string | null;
			/** File URL */
			Url?: string | null;
			/** Base64 encoded file data */
			FileData?: string | null;
		}> | null;
	};
};
