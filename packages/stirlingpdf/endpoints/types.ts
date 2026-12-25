import { FileInputSchema, FileOutputSchema } from 'corsair/http';
import { z } from 'zod';

/** The server counts its records from 1. A number is taken as text too, so an id from a reply works as it is. */
const whole = z.union([
	z.number().int().min(1),
	z.string().regex(/^[1-9]\d{0,14}$/),
]);
/** Ids are accepted as text or as a number, so one read from a reply works as it is. */
const id = z.union([z.string().min(1), z.number()]);
// Replies: a number or text is accepted where the API documents either, so a loose field never hides a result.
const text = z.union([z.string(), z.number()]);
const count = z.union([z.number(), z.string()]);
const flag = z.union([z.boolean(), z.number(), z.string()]);
// Values the API reference leaves open: custom fields and settings that differ per account.
const open = z.json();
// Named values that differ per account.
const map = z.record(z.string(), z.json());

export const stirlingpdfEndpointInputSchemas = {
	'security.checkStandards': z.strictObject({
		file: FileInputSchema.describe('The PDF'),
	}),
	'security.checkSignatures': z.strictObject({
		file: FileInputSchema.describe('The PDF'),
		certFile: FileInputSchema.optional().describe(
			'Certificate to trust, for one that is not publicly known',
		),
	}),
	'security.addTimestamp': z.strictObject({
		file: FileInputSchema.describe('The PDF'),
		tsaUrl: z
			.url({ protocol: /^https?$/ })
			.optional()
			.describe(
				'Address of the timestamp service, one that the server allows. Left out, the one set on the server',
			),
	}),
	'pdfs.sanitize': z.strictObject({
		file: FileInputSchema.describe('The PDF'),
		removeJavaScript: z
			.boolean()
			.optional()
			.describe('false keeps JavaScript. Left out, it goes'),
		removeEmbeddedFiles: z
			.boolean()
			.optional()
			.describe('false keeps attached files. Left out, they go'),
		removeXMPMetadata: z
			.boolean()
			.optional()
			.describe('true removes the XMP metadata'),
		removeMetadata: z
			.boolean()
			.optional()
			.describe(
				'true removes the title, author and other document information',
			),
		removeLinks: z.boolean().optional().describe('true removes links'),
		removeFonts: z
			.boolean()
			.optional()
			.describe(
				'true takes the fonts out of the pages. Text may not show at all then',
			),
	}),
	'security.removePassword': z.strictObject({
		file: FileInputSchema.describe('The PDF'),
		password: z.string().min(1).describe('Password it has now'),
		removeAll: z
			.boolean()
			.optional()
			.describe(
				'true also removes the limits on printing, copying and changing',
			),
	}),
	'security.removeSignatures': z.strictObject({
		file: FileInputSchema.describe('The PDF'),
	}),
	'security.redactAreas': z
		.strictObject({
			file: FileInputSchema.describe('The PDF'),
			areas: z
				.array(
					z.strictObject({
						pageIndex: z.number().int().min(0).describe('Page, counted from 0'),
						x1: z.number().min(0).describe('Left edge in points'),
						y1: z
							.number()
							.min(0)
							.describe('Lower edge in points, from the bottom of the page'),
						x2: z.number().min(0).describe('Right edge in points'),
						y2: z
							.number()
							.min(0)
							.describe('Upper edge in points, from the bottom of the page'),
					}),
				)
				.min(1)
				.optional()
				.describe('Areas to black out'),
			wipePages: z
				.array(z.number().int().min(1))
				.min(1)
				.optional()
				.describe('Pages to empty completely, counted from 1'),
			imagesOnPages: z
				.array(z.number().int().min(1))
				.min(1)
				.optional()
				.describe('Pages whose images to black out, counted from 1'),
			color: z
				.string()
				.regex(/^#[0-9a-f]{6}$/i)
				.optional()
				.describe('Color of the bars. Left out, black'),
			convertToImage: z
				.boolean()
				.optional()
				.describe(
					'For wipePages alone: true also turns every page into an image, without bookmarks and attached files. With areas or imagesOnPages this always happens',
				),
		})
		.refine(
			(value) =>
				value.areas !== undefined ||
				value.wipePages !== undefined ||
				value.imagesOnPages !== undefined,
			'Give areas, wipePages or imagesOnPages',
		)
		.refine(
			(value) =>
				value.convertToImage !== false ||
				(value.areas === undefined && value.imagesOnPages === undefined),
			'With areas or imagesOnPages the pages always become images',
		)
		.refine(
			(value) =>
				(value.areas ?? []).every(
					(area) => area.x1 < area.x2 && area.y1 < area.y2,
				),
			'An area needs x1 below x2 and y1 below y2',
		),
	'pdfs.getDetails': z.strictObject({
		file: FileInputSchema.describe('The PDF'),
	}),
	'security.sign': z
		.strictObject({
			file: FileInputSchema.describe('The PDF'),
			certType: z
				.enum(['SERVER', 'PEM', 'PKCS12', 'JKS'])
				.describe(
					'Certificate to sign with: SERVER is the one of the server, PEM takes certFile and privateKeyFile, PKCS12 takes p12File (.p12 or .pfx), JKS takes jksFile',
				),
			certFile: FileInputSchema.optional().describe('For PEM: the certificate'),
			privateKeyFile: FileInputSchema.optional().describe(
				'For PEM: the private key',
			),
			p12File: FileInputSchema.optional().describe(
				'For PKCS12: the .p12 or .pfx file',
			),
			jksFile: FileInputSchema.optional().describe(
				'For JKS: the Java keystore',
			),
			password: z
				.string()
				.min(1)
				.optional()
				.describe('Password of the key or keystore, if it has one'),
			name: z
				.string()
				.min(1)
				.optional()
				.describe('Name of the signer. Left out, the one on the certificate'),
			reason: z.string().min(1).optional().describe('Why it is signed'),
			location: z.string().min(1).optional().describe('Where it is signed'),
			showSignature: z
				.boolean()
				.optional()
				.describe(
					'true also draws a signature box on the page. Left out, the signature is not visible',
				),
			pageNumber: z
				.number()
				.int()
				.min(1)
				.optional()
				.describe('Page of the box, counted from 1. Left out, 1'),
			x: z
				.number()
				.min(0)
				.optional()
				.describe(
					'Left edge of the box in points. Give x, y, width and height together. Left out, it is at the bottom right',
				),
			y: z
				.number()
				.min(0)
				.optional()
				.describe(
					'Lower edge of the box in points, from the bottom of the page',
				),
			width: z
				.number()
				.min(1)
				.optional()
				.describe('Width of the box in points'),
			height: z
				.number()
				.min(1)
				.optional()
				.describe('Height of the box in points'),
			fieldName: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Empty signature field to sign in, in place of a page and box',
				),
			stampGraphic: z
				.enum(['NAME', 'IMAGE', 'NONE'])
				.optional()
				.describe('What the box shows beside the details. Left out, NAME'),
			signatureImage: FileInputSchema.optional().describe(
				'For IMAGE: a picture of the signature',
			),
			showWatermark: z
				.boolean()
				.optional()
				.describe(
					'true draws the logo of the server behind the box. Left out, it is not there',
				),
			timeZone: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Time zone for the date in the box, such as Europe/Berlin. Left out, the one of the server',
				),
		})
		.refine(
			(value) =>
				[value.certFile, value.privateKeyFile].every(
					(item) => item === undefined,
				) || value.certType === 'PEM',
			'certFile and privateKeyFile go with PEM',
		)
		.refine(
			(value) => value.p12File === undefined || value.certType === 'PKCS12',
			'p12File goes with PKCS12',
		)
		.refine(
			(value) => value.jksFile === undefined || value.certType === 'JKS',
			'jksFile goes with JKS',
		)
		.refine(
			(value) =>
				value.certType !== 'PEM' ||
				(value.certFile !== undefined && value.privateKeyFile !== undefined),
			'PEM needs certFile and privateKeyFile',
		)
		.refine(
			(value) => value.certType !== 'PKCS12' || value.p12File !== undefined,
			'PKCS12 needs p12File',
		)
		.refine(
			(value) => value.certType !== 'JKS' || value.jksFile !== undefined,
			'JKS needs jksFile',
		)
		.refine(
			(value) =>
				new Set(
					[value.x, value.y, value.width, value.height].map(
						(item) => item === undefined,
					),
				).size === 1,
			'x, y, width and height go together',
		)
		.refine(
			(value) =>
				value.fieldName === undefined ||
				(value.x === undefined && value.pageNumber === undefined),
			'fieldName takes the page and box of the field',
		)
		.refine(
			(value) =>
				(value.stampGraphic === 'IMAGE') ===
				(value.signatureImage !== undefined),
			'signatureImage goes with stampGraphic IMAGE',
		)
		.refine(
			(value) =>
				value.showSignature === true ||
				[
					value.x,
					value.pageNumber,
					value.fieldName,
					value.stampGraphic,
					value.showWatermark,
					value.timeZone,
				].every((item) => item === undefined),
			'The box needs showSignature true',
		),
	'security.describeCertificate': z
		.strictObject({
			certType: z
				.enum(['PEM', 'PKCS12', 'JKS'])
				.describe(
					'Kind of file: PEM takes certFile, PKCS12 takes p12File (.p12 or .pfx), JKS takes jksFile',
				),
			certFile: FileInputSchema.optional().describe('For PEM: the certificate'),
			p12File: FileInputSchema.optional().describe(
				'For PKCS12: the .p12 or .pfx file',
			),
			jksFile: FileInputSchema.optional().describe(
				'For JKS: the Java keystore',
			),
			password: z
				.string()
				.min(1)
				.optional()
				.describe('Password of the key or keystore, if it has one'),
		})
		.refine(
			(value) => value.certFile === undefined || value.certType === 'PEM',
			'certFile goes with PEM',
		)
		.refine(
			(value) => value.p12File === undefined || value.certType === 'PKCS12',
			'p12File goes with PKCS12',
		)
		.refine(
			(value) => value.jksFile === undefined || value.certType === 'JKS',
			'jksFile goes with JKS',
		)
		.refine(
			(value) => value.certType !== 'PEM' || value.certFile !== undefined,
			'PEM needs certFile',
		)
		.refine(
			(value) => value.certType !== 'PKCS12' || value.p12File !== undefined,
			'PKCS12 needs p12File',
		)
		.refine(
			(value) => value.certType !== 'JKS' || value.jksFile !== undefined,
			'JKS needs jksFile',
		),
	'security.redactText': z.strictObject({
		file: FileInputSchema.describe('The PDF'),
		words: z
			.array(z.string().regex(/^[^\r\n]*\S[^\r\n]*$/))
			.min(1)
			.describe(
				'Words to black out, or patterns with useRegex. Each one on its own, without line breaks',
			),
		useRegex: z
			.boolean()
			.optional()
			.describe('true reads words as regular expressions'),
		wholeWordSearch: z
			.boolean()
			.optional()
			.describe('true skips words that contain them, such as Reeds for Reed'),
		caseSensitive: z
			.boolean()
			.optional()
			.describe('true tells capital letters apart'),
		redactColor: z
			.string()
			.regex(/^#[0-9a-f]{6}$/i)
			.optional()
			.describe('Color of the bars. Left out, black'),
		customPadding: z
			.number()
			.min(0)
			.max(100)
			.optional()
			.describe('Extra space around each bar in points. Left out, 0'),
		convertPDFToImage: z
			.boolean()
			.optional()
			.describe(
				'true also turns every page into an image. Bookmarks, attached files and form fields are gone then, but what a field or comment shows stays as a picture',
			),
	}),
	'pdfs.addWatermark': z
		.strictObject({
			file: FileInputSchema.describe('The PDF'),
			text: z
				.string()
				.min(1)
				.optional()
				.describe('Text of the watermark. Give text or image'),
			image: FileInputSchema.optional().describe(
				'Image to use in place of a text',
			),
			alphabet: z
				.enum(['roman', 'arabic', 'japanese', 'korean', 'chinese', 'thai'])
				.optional()
				.describe(
					'Writing system of the text. Left out, roman, which is for Latin letters',
				),
			fontSize: z
				.number()
				.min(1)
				.max(1000)
				.optional()
				.describe('Height of the text or image in points. Left out, 12'),
			rotation: z
				.number()
				.min(-360)
				.max(360)
				.optional()
				.describe('Turns it, in degrees. Left out, 0'),
			opacity: z
				.number()
				.min(0)
				.max(1)
				.optional()
				.describe('From 0, which cannot be seen, to 1. Left out, 0.5'),
			customColor: z
				.string()
				.regex(/^#[0-9a-f]{6}$/i)
				.optional()
				.describe('Color of the text. Left out, light gray'),
			widthSpacer: z
				.number()
				.int()
				.min(0)
				.max(5000)
				.optional()
				.describe(
					'Space between them from side to side, in points. Left out, 50',
				),
			heightSpacer: z
				.number()
				.int()
				.min(0)
				.max(5000)
				.optional()
				.describe(
					'Space between them from top to bottom, in points. Left out, 50',
				),
			convertPDFToImage: z
				.boolean()
				.optional()
				.describe(
					'true turns the pages into images, so that the watermark is hard to remove and text can no longer be selected',
				),
		})
		.refine(
			(value) => (value.text === undefined) !== (value.image === undefined),
			'Give text or image',
		),
	'security.addPassword': z
		.strictObject({
			file: FileInputSchema.describe('The PDF'),
			password: z
				.string()
				.min(1)
				.optional()
				.describe('Password needed to open it'),
			ownerPassword: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Password needed to change the limits. It has to differ from password',
				),
			currentPassword: z
				.string()
				.min(1)
				.optional()
				.describe('Password the PDF has now, if any'),
			preventPrinting: z.boolean().optional().describe('true forbids printing'),
			preventModify: z.boolean().optional().describe('true forbids changes'),
			preventExtractContent: z
				.boolean()
				.optional()
				.describe('true forbids copying text and images'),
			preventModifyAnnotations: z
				.boolean()
				.optional()
				.describe('true forbids comments'),
			preventFillInForm: z
				.boolean()
				.optional()
				.describe('true forbids filling in forms'),
			preventAssembly: z
				.boolean()
				.optional()
				.describe('true forbids adding, removing and turning pages'),
			preventPrintingFaithful: z
				.boolean()
				.optional()
				.describe('true forbids printing in high quality'),
			preventExtractForAccessibility: z
				.boolean()
				.optional()
				.describe('true also keeps screen readers out'),
			keyLength: z
				.literal([40, 128, 256])
				.optional()
				.describe(
					'Strength of the encryption. Left out, 256; the others are old and weak',
				),
		})
		.refine(
			(value) =>
				value.password !== undefined || value.ownerPassword !== undefined,
			'Give password or ownerPassword',
		)
		.refine(
			(value) => value.password !== value.ownerPassword,
			'The two passwords have to differ',
		)
		.refine(
			(value) =>
				value.ownerPassword !== undefined ||
				!Object.entries(value).some(
					([name, item]) => name.startsWith('prevent') && item === true,
				),
			'Limits need an ownerPassword',
		),
	'security.checkAccessibility': z.strictObject({
		file: FileInputSchema.describe('The PDF'),
		profile: z
			.enum(['ua1', 'ua2'])
			.optional()
			.describe('Rules to check. Left out, ua1'),
	}),
	'pdfs.updateMetadata': z
		.strictObject({
			file: FileInputSchema.describe('The PDF'),
			title: z.string().min(1).optional().describe('Title'),
			author: z.string().min(1).optional().describe('Author'),
			subject: z.string().min(1).optional().describe('Subject'),
			keywords: z.string().min(1).optional().describe('Keywords'),
			creator: z
				.string()
				.min(1)
				.optional()
				.describe('Program the document was written in'),
			producer: z
				.string()
				.min(1)
				.optional()
				.describe('Program the PDF was made with'),
			creationDate: z.iso
				.datetime({ local: true, precision: 0 })
				.regex(/\d$/)
				.optional()
				.describe('When it was made, in the time zone of the server'),
			modificationDate: z.iso
				.datetime({ local: true, precision: 0 })
				.regex(/\d$/)
				.optional()
				.describe('When it was changed, in the time zone of the server'),
			custom: z
				.record(z.string(), z.string().min(1))
				.optional()
				.describe('Values of your own by name. Others the file has stay'),
		})
		.refine(
			({ file: _, ...rest }) =>
				Object.values(rest).some((value) => value !== undefined),
			'Give at least one value to change',
		)
		.refine(
			(value) =>
				!Object.keys(value.custom ?? {}).some((name) =>
					/^(author|creationdate|creator|keywords|moddate|modificationdate|producer|subject|title|trapped|custom(key|value).*)$/i.test(
						name,
					),
				),
			'custom has a name with a field of its own',
		),
	'pdfs.clearMetadata': z.strictObject({
		file: FileInputSchema.describe('The PDF'),
	}),
	'forms.unlock': z.strictObject({ file: FileInputSchema.describe('The PDF') }),
	'pdfs.getJavascript': z.strictObject({
		file: FileInputSchema.describe('The PDF'),
	}),
	'pdfs.applyScannerEffect': z.strictObject({
		file: FileInputSchema.describe('The PDF'),
		quality: z
			.enum(['low', 'medium', 'high'])
			.optional()
			.describe('How good the scan looks. Left out, high'),
		rotation: z
			.enum(['none', 'slight', 'moderate', 'severe'])
			.optional()
			.describe('How crooked the pages lie. Left out, slight'),
		colorspace: z
			.enum(['grayscale', 'color'])
			.optional()
			.describe('Colors. Left out, grayscale'),
		border: z
			.number()
			.int()
			.min(0)
			.max(500)
			.optional()
			.describe('Width of the border in pixels. Left out, 20'),
		yellowish: z
			.boolean()
			.optional()
			.describe('true makes the paper yellowish'),
	}),
	'pdfs.changeColors': z
		.strictObject({
			file: FileInputSchema.describe('The PDF'),
			replaceAndInvertOption: z
				.enum([
					'HIGH_CONTRAST_COLOR',
					'CUSTOM_COLOR',
					'FULL_INVERSION',
					'COLOR_SPACE_CONVERSION',
				])
				.describe(
					'What to do. HIGH_CONTRAST_COLOR takes highContrastColorCombination, CUSTOM_COLOR takes textColor and backgroundColor, FULL_INVERSION turns all colors around, COLOR_SPACE_CONVERSION makes them CMYK',
				),
			highContrastColorCombination: z
				.enum([
					'WHITE_TEXT_ON_BLACK',
					'BLACK_TEXT_ON_WHITE',
					'YELLOW_TEXT_ON_BLACK',
					'GREEN_TEXT_ON_BLACK',
				])
				.optional()
				.describe('For HIGH_CONTRAST_COLOR. Left out, white text on black'),
			textColor: z
				.string()
				.regex(/^#[0-9a-f]{6}$/i)
				.optional()
				.describe('For CUSTOM_COLOR: color of the text'),
			backgroundColor: z
				.string()
				.regex(/^#[0-9a-f]{6}$/i)
				.optional()
				.describe('For CUSTOM_COLOR: color of the page'),
		})
		.refine(
			(value) =>
				value.replaceAndInvertOption !== 'CUSTOM_COLOR' ||
				(value.textColor !== undefined && value.backgroundColor !== undefined),
			'CUSTOM_COLOR needs textColor and backgroundColor',
		),
	'pdfs.repair': z.strictObject({ file: FileInputSchema.describe('The PDF') }),
	'attachments.rename': z.strictObject({
		file: FileInputSchema.describe('The PDF'),
		attachmentName: z
			.string()
			.min(1)
			.describe('Name of the file, from attachments.list'),
		newName: z.string().min(1).describe('New name'),
	}),
	'pages.removeBlanks': z.strictObject({
		file: FileInputSchema.describe('The PDF'),
		threshold: z
			.number()
			.int()
			.min(0)
			.max(255)
			.optional()
			.describe(
				'How far from white a spot may be and still count as white, from 0 to 255. Left out, 10',
			),
		whitePercent: z
			.number()
			.min(0)
			.max(100)
			.optional()
			.describe(
				'How much of the page has to be white, in percent. Left out, 99.9',
			),
	}),
	'pdfs.recognizeText': z.strictObject({
		file: FileInputSchema.describe('The PDF'),
		languages: z
			.array(z.string().regex(/^[A-Za-z_]{3,}$/))
			.min(1)
			.optional()
			.describe(
				'Languages on the pages, by the codes server.listOcrLanguages gives. Left out, English',
			),
		ocrType: z
			.enum(['skip-text', 'force-ocr', 'Normal'])
			.optional()
			.describe(
				'skip-text reads only pages without text. force-ocr turns every page into an image and reads it. Normal reads every page and refuses files that have text already. Left out, skip-text',
			),
		deskew: z.boolean().optional().describe('true straightens crooked scans'),
		rotatePages: z
			.boolean()
			.optional()
			.describe('true turns pages the right way up'),
		clean: z
			.boolean()
			.optional()
			.describe('true removes specks before reading; the pages look the same'),
		cleanFinal: z
			.boolean()
			.optional()
			.describe('true removes specks from the pages too'),
		sidecar: z
			.boolean()
			.optional()
			.describe('true also gives the text as a file, both in one zip file'),
		removeImagesAfter: z
			.boolean()
			.optional()
			.describe('true takes the images out of the result, scans included'),
	}),
	'attachments.list': z.strictObject({
		file: FileInputSchema.describe('The PDF'),
	}),
	'pdfs.flattenToImages': z.strictObject({
		file: FileInputSchema.describe('The PDF'),
		renderDpi: z
			.number()
			.int()
			.min(72)
			.max(600)
			.optional()
			.describe('Sharpness in dots per inch. Left out, 300'),
	}),
	'forms.flatten': z.strictObject({
		file: FileInputSchema.describe('The PDF'),
	}),
	'attachments.flattenPortfolio': z.strictObject({
		file: FileInputSchema.describe('The PDF'),
	}),
	'attachments.extract': z.strictObject({
		file: FileInputSchema.describe('The PDF'),
		attachmentName: z
			.string()
			.min(1)
			.describe('Name of the file, from attachments.list'),
	}),
	'images.extract': z.strictObject({
		file: FileInputSchema.describe('The PDF'),
		format: z
			.enum(['png', 'jpeg', 'gif'])
			.optional()
			.describe('Format of the images. Left out, png'),
	}),
	'images.extractPhotos': z.strictObject({
		file: FileInputSchema.describe('The scan: a PDF or an image'),
	}),
	'attachments.extractAll': z.strictObject({
		file: FileInputSchema.describe('The PDF'),
	}),
	'pdfs.embedFonts': z.strictObject({
		file: FileInputSchema.describe('The PDF'),
	}),
	'attachments.remove': z.strictObject({
		file: FileInputSchema.describe('The PDF'),
		attachmentName: z
			.string()
			.min(1)
			.describe('Name of the file, from attachments.list'),
	}),
	'pdfs.decompress': z.strictObject({
		file: FileInputSchema.describe('The PDF'),
	}),
	'attachments.createPortfolio': z.strictObject({
		files: z.array(FileInputSchema).min(1).describe('Files to bundle'),
		coverTitle: z
			.string()
			.min(1)
			.optional()
			.describe('Title on the cover page. Left out, PDF Portfolio'),
	}),
	'pdfs.compress': z
		.strictObject({
			file: FileInputSchema.describe('The PDF'),
			level: z
				.number()
				.int()
				.min(1)
				.max(9)
				.optional()
				.describe(
					'From 1, which changes the least, to 9, the smallest file. Left out, 5',
				),
			targetSize: z
				.string()
				.regex(/^[1-9]\d*(\.\d+)?(KB|MB)$/)
				.optional()
				.describe(
					'Size to reach, such as 500KB or 2MB, in place of level. It may not get there',
				),
			grayscale: z.boolean().optional().describe('true takes out the colors'),
			lineArt: z
				.boolean()
				.optional()
				.describe('true turns images into black and white lines'),
			lineArtThreshold: z
				.number()
				.min(0)
				.max(100)
				.optional()
				.describe(
					'For lineArt: how dark a spot has to be, from 0 to 100. Left out, 55',
				),
			lineArtEdgeLevel: z
				.number()
				.int()
				.min(1)
				.max(3)
				.optional()
				.describe(
					'For lineArt: how strongly edges count, from 1 to 3. Left out, 1',
				),
			linearize: z
				.boolean()
				.optional()
				.describe(
					'true lets the first page show before the whole file is loaded',
				),
			normalize: z
				.boolean()
				.optional()
				.describe('true rewrites the content so more programs can read it'),
		})
		.refine(
			(value) => value.level === undefined || value.targetSize === undefined,
			'Give level or targetSize',
		),
	'pages.splitAtDividers': z.strictObject({
		file: FileInputSchema.describe('The PDF'),
		duplexMode: z
			.boolean()
			.optional()
			.describe('true also drops the back of each divider'),
	}),
	'pages.rotateSome': z
		.strictObject({
			file: FileInputSchema.describe('The PDF'),
			pages: z
				.array(
					z.strictObject({
						pageNumber: z
							.number()
							.int()
							.min(1)
							.describe('Page, counted from 1'),
						rotation: z.literal([90, 180, 270]).describe('Degrees to turn by'),
					}),
				)
				.min(1)
				.describe('The pages, each once'),
		})
		.refine(
			(value) =>
				new Set(value.pages.map((page) => page.pageNumber)).size ===
				value.pages.length,
			'Name each page once',
		),
	'pages.straighten': z.strictObject({
		file: FileInputSchema.describe('The PDF'),
		detectionMode: z
			.enum(['auto', 'text', 'osd'])
			.optional()
			.describe(
				'How to tell which side is up. text looks at the letters in the PDF, osd at the picture of the page, auto at both. Left out, auto',
			),
		confidenceThreshold: z
			.number()
			.min(0)
			.max(100)
			.optional()
			.describe('How sure osd has to be to turn a page. Left out, 14'),
		inferUndetected: z
			.boolean()
			.optional()
			.describe(
				'false leaves pages it cannot tell alone. Left out, they are turned like the others when those agree',
			),
	}),
	'pages.checkRotation': z.strictObject({
		file: FileInputSchema.describe('The PDF'),
		detectionMode: z
			.enum(['auto', 'text', 'osd'])
			.optional()
			.describe(
				'How to tell which side is up. text looks at the letters in the PDF, osd at the picture of the page, auto at both. Left out, auto',
			),
		confidenceThreshold: z
			.number()
			.min(0)
			.max(100)
			.optional()
			.describe('How sure osd has to be to turn a page. Left out, 14'),
		inferUndetected: z
			.boolean()
			.optional()
			.describe(
				'false leaves pages it cannot tell alone. Left out, they are turned like the others when those agree',
			),
	}),
	'pdfs.rename': z.strictObject({
		file: FileInputSchema.describe('The PDF'),
		useFirstTextAsFallback: z
			.boolean()
			.optional()
			.describe(
				'true uses the first text when there is no heading. Otherwise the name stays',
			),
	}),
	'pdfs.addStamp': z
		.strictObject({
			file: FileInputSchema.describe('The PDF'),
			text: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Text to put on. @page, @total_pages, @date, @time, @filename, @title and @author are filled in, @@ is a plain @, and \\n starts a new line. Give text, qrCode or image',
				),
			qrCode: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Content of a QR code, such as a link. The same @ words are filled in',
				),
			image: FileInputSchema.optional().describe('Image to put on'),
			pageNumbers: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Pages to put it on. Left out, all, such as 1,3-5 or 2n for every second page',
				),
			position: z
				.enum([
					'top-left',
					'top',
					'top-right',
					'left',
					'center',
					'right',
					'bottom-left',
					'bottom',
					'bottom-right',
				])
				.optional()
				.describe('Where on the page. Left out, center'),
			x: z
				.number()
				.min(0)
				.optional()
				.describe(
					'Place from the left in points, in place of position. Give y too',
				),
			y: z
				.number()
				.min(0)
				.optional()
				.describe('Place from the bottom in points'),
			customMargin: z
				.enum(['small', 'medium', 'large', 'x-large'])
				.optional()
				.describe('Distance to the edge of the page. Left out, medium'),
			fontSize: z
				.number()
				.min(1)
				.max(2000)
				.optional()
				.describe('Height of the text or image in points. Left out, 40'),
			opacity: z
				.number()
				.min(0)
				.max(1)
				.optional()
				.describe('From 0, which cannot be seen, to 1. Left out, 0.5'),
			rotation: z
				.number()
				.min(-360)
				.max(360)
				.optional()
				.describe('Turns it, in degrees. Left out, 0'),
			customColor: z
				.string()
				.regex(/^#[0-9a-f]{6}$/i)
				.optional()
				.describe('Color of the text. Left out, light gray'),
			alphabet: z
				.enum(['roman', 'arabic', 'japanese', 'korean', 'chinese', 'thai'])
				.optional()
				.describe(
					'Writing system of the text. Left out, roman, which is for Latin letters',
				),
		})
		.refine(
			(value) =>
				[value.text, value.qrCode, value.image].filter(
					(item) => item !== undefined,
				).length === 1,
			'Give text, qrCode or image',
		)
		.refine(
			(value) => (value.x === undefined) === (value.y === undefined),
			'x and y go together',
		),
	'pages.addNumbers': z.strictObject({
		file: FileInputSchema.describe('The PDF'),
		position: z
			.enum([
				'top-left',
				'top',
				'top-right',
				'left',
				'center',
				'right',
				'bottom-left',
				'bottom',
				'bottom-right',
			])
			.optional()
			.describe('Where on the page. Left out, bottom'),
		customText: z
			.string()
			.min(1)
			.optional()
			.describe(
				'What to put on. {n} is the number, {total} the number of pages in the file, {filename} its name. Left out, only the number',
			),
		pageNumbers: z
			.string()
			.min(1)
			.optional()
			.describe(
				'Pages to number. Left out, all, such as 1,3-5 or 2n for every second page',
			),
		startingNumber: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('First number. Left out, 1'),
		zeroPad: z
			.number()
			.int()
			.min(0)
			.max(50)
			.optional()
			.describe(
				'Digits to fill up with zeros, such as 6 for 000001. Left out, none',
			),
		fontType: z
			.enum(['helvetica', 'courier', 'times'])
			.optional()
			.describe('Font. Left out, helvetica'),
		fontSize: z
			.number()
			.min(1)
			.max(500)
			.optional()
			.describe('Size in points. Left out, 12'),
		fontColor: z
			.string()
			.regex(/^#[0-9a-f]{6}$/i)
			.optional()
			.describe('Color. Left out, black'),
		customMargin: z
			.enum(['small', 'medium', 'large', 'x-large'])
			.optional()
			.describe('Distance to the edge of the page. Left out, medium'),
	}),
	'pdfs.addImage': z.strictObject({
		file: FileInputSchema.describe('The PDF'),
		image: FileInputSchema.describe('Image: PNG, JPEG or SVG'),
		x: z.number().describe('Left edge in points'),
		y: z.number().describe('Lower edge in points, from the bottom of the page'),
		everyPage: z
			.boolean()
			.optional()
			.describe('true puts it on every page. Left out, only on the first'),
	}),
	'pdfs.addComments': z
		.strictObject({
			file: FileInputSchema.describe('The PDF'),
			comments: z
				.array(
					z.strictObject({
						pageIndex: z.number().int().min(0).describe('Page, counted from 0'),
						text: z.string().min(1).describe('What the note says'),
						author: z.string().min(1).optional().describe('Name to show'),
						subject: z.string().min(1).optional().describe('Subject to show'),
						anchorText: z
							.string()
							.min(1)
							.optional()
							.describe(
								'Words on the page to put it beside. When they are not found, x and y count',
							),
						x: z
							.number()
							.optional()
							.describe('Left edge in points. Left out, 72'),
						y: z
							.number()
							.optional()
							.describe(
								'Lower edge in points, from the bottom of the page. Left out, 720',
							),
					}),
				)
				.min(1)
				.describe('The notes'),
		})
		.refine(
			(value) => value.comments.every((comment) => comment.text.trim()),
			'A note needs text',
		),
	'attachments.add': z.strictObject({
		file: FileInputSchema.describe('The PDF'),
		attachments: z.array(FileInputSchema).min(1).describe('Files to attach'),
		convertToPdfA3b: z
			.boolean()
			.optional()
			.describe('true also makes it a PDF/A-3b, as electronic invoices need'),
	}),
	'pages.splitIntoSections': z
		.strictObject({
			file: FileInputSchema.describe('The PDF'),
			horizontalDivisions: z
				.number()
				.int()
				.min(0)
				.max(50)
				.describe(
					'Cuts from side to side: 0 for none, 1 for two pieces above each other',
				),
			verticalDivisions: z
				.number()
				.int()
				.min(0)
				.max(50)
				.describe(
					'Cuts from top to bottom: 0 for none, 1 for two pieces side by side',
				),
			merge: z
				.boolean()
				.optional()
				.describe(
					'true puts all pieces into one PDF. Left out, there is a file for each',
				),
			splitMode: z
				.enum([
					'SPLIT_ALL',
					'SPLIT_ALL_EXCEPT_FIRST',
					'SPLIT_ALL_EXCEPT_LAST',
					'SPLIT_ALL_EXCEPT_FIRST_AND_LAST',
					'CUSTOM',
				])
				.optional()
				.describe('Pages to cut. CUSTOM takes pageNumbers. Left out, all'),
			pageNumbers: z
				.string()
				.min(1)
				.optional()
				.describe(
					'For CUSTOM: pages to cut, such as 1,3-5 or 2n for every second page',
				),
		})
		.refine(
			(value) => value.horizontalDivisions + value.verticalDivisions > 0,
			'Give at least one cut',
		)
		.refine(
			(value) =>
				(value.splitMode === 'CUSTOM') === (value.pageNumbers !== undefined),
			'pageNumbers goes with splitMode CUSTOM',
		),
	'pages.splitByBookmarks': z.strictObject({
		file: FileInputSchema.describe('The PDF'),
		bookmarkLevel: z
			.number()
			.int()
			.min(0)
			.max(20)
			.optional()
			.describe(
				'0 cuts at the top bookmarks only, 1 also at the ones under them, and so on. Left out, 1',
			),
		includeMetadata: z
			.boolean()
			.optional()
			.describe('true copies the metadata into the parts'),
		allowDuplicates: z
			.boolean()
			.optional()
			.describe('true gives a page with two bookmarks to both parts'),
	}),
	'pages.split': z.strictObject({
		file: FileInputSchema.describe('The PDF'),
		pageNumbers: z
			.string()
			.min(1)
			.describe(
				'Pages to cut after: 2,5 gives pages 1-2, 3-5 and the rest. 3-5 cuts after each of 3, 4 and 5, and all after every page',
			),
	}),
	'pages.splitForPoster': z.strictObject({
		file: FileInputSchema.describe('The PDF'),
		pageSize: z
			.enum(['A4', 'Letter', 'A3', 'A5', 'Legal', 'Tabloid'])
			.describe('Paper to print on'),
		xFactor: z
			.number()
			.int()
			.min(1)
			.max(50)
			.optional()
			.describe('Sheets side by side. Left out, 2'),
		yFactor: z
			.number()
			.int()
			.min(1)
			.max(50)
			.optional()
			.describe('Sheets above each other. Left out, 2'),
		rightToLeft: z
			.boolean()
			.optional()
			.describe('true counts the sheets from the right'),
	}),
	'pages.splitEvenly': z
		.strictObject({
			file: FileInputSchema.describe('The PDF'),
			pagesPerFile: z
				.number()
				.int()
				.min(1)
				.optional()
				.describe('Pages in each part. Give this or parts'),
			parts: z.number().int().min(1).optional().describe('Number of parts'),
		})
		.refine(
			(value) =>
				(value.pagesPerFile === undefined) !== (value.parts === undefined),
			'Give pagesPerFile or parts',
		),
	'pages.splitBySize': z.strictObject({
		file: FileInputSchema.describe('The PDF'),
		maxSize: z
			.string()
			.regex(/^[1-9]\d*(\.\d+)?(KB|MB)$/)
			.describe('Largest size of a part, such as 500KB or 10MB'),
	}),
	'pages.scale': z
		.strictObject({
			file: FileInputSchema.describe('The PDF'),
			pageSize: z
				.enum([
					'A0',
					'A1',
					'A2',
					'A3',
					'A4',
					'A5',
					'A6',
					'LETTER',
					'LEGAL',
					'KEEP',
					'CUSTOM',
				])
				.optional()
				.describe(
					'New page size. KEEP leaves the size, CUSTOM takes customWidth and customHeight. Left out, KEEP',
				),
			orientation: z
				.enum(['PORTRAIT', 'LANDSCAPE'])
				.optional()
				.describe('For a named size. Left out, PORTRAIT'),
			scaleFactor: z
				.number()
				.min(0.01)
				.max(100)
				.optional()
				.describe(
					'Size of what is on the page: 0.9 makes it a tenth smaller. Left out, 1',
				),
			customWidth: z
				.number()
				.min(0.1)
				.optional()
				.describe('For CUSTOM: width in customUnit'),
			customHeight: z
				.number()
				.min(0.1)
				.optional()
				.describe('For CUSTOM: height in customUnit'),
			customUnit: z
				.enum(['mm', 'cm', 'in'])
				.optional()
				.describe('Left out, mm'),
		})
		.refine(
			(value) =>
				(value.pageSize === 'CUSTOM') ===
				(value.customWidth !== undefined && value.customHeight !== undefined),
			'customWidth and customHeight go with pageSize CUSTOM',
		)
		.refine(
			(value) =>
				(value.pageSize ?? 'KEEP') !== 'KEEP' ||
				value.scaleFactor !== undefined,
			'Give a pageSize or scaleFactor',
		),
	'pages.rotate': z.strictObject({
		file: FileInputSchema.describe('The PDF'),
		angle: z
			.literal([90, 180, 270])
			.describe('Degrees to turn by, on top of how the pages lie now'),
	}),
	'pages.remove': z.strictObject({
		file: FileInputSchema.describe('The PDF'),
		pageNumbers: z
			.string()
			.min(1)
			.describe(
				'Pages to leave out, such as 1,3-5 or 2n for every second page',
			),
	}),
	'pdfs.removeImages': z.strictObject({
		file: FileInputSchema.describe('The PDF'),
	}),
	'pages.arrange': z.strictObject({
		file: FileInputSchema.describe('The PDF'),
		pageNumbers: z
			.string()
			.min(1)
			.describe(
				'Pages in the order to have them, such as 3,1,2 or 3-7. A page named twice is there once',
			),
	}),
	'pages.reorder': z
		.strictObject({
			file: FileInputSchema.describe('The PDF'),
			order: z
				.enum([
					'REVERSE_ORDER',
					'DUPLEX_SORT',
					'BOOKLET_SORT',
					'SIDE_STITCH_BOOKLET_SORT',
					'ODD_EVEN_SPLIT',
					'ODD_EVEN_MERGE',
					'REMOVE_FIRST',
					'REMOVE_LAST',
					'REMOVE_FIRST_AND_LAST',
					'DUPLICATE',
				])
				.describe(
					'REVERSE_ORDER turns the order around. DUPLEX_SORT is for backs that were scanned in reverse. BOOKLET_SORT and SIDE_STITCH_BOOKLET_SORT are for printing a booklet. ODD_EVEN_SPLIT puts odd pages first, ODD_EVEN_MERGE undoes that. DUPLICATE repeats each page',
				),
			copies: z
				.number()
				.int()
				.min(2)
				.max(1000)
				.optional()
				.describe('For DUPLICATE: how often each page is there. Left out, 2'),
		})
		.refine(
			(value) => value.copies === undefined || value.order === 'DUPLICATE',
			'copies goes with DUPLICATE',
		),
	'pages.toSinglePage': z.strictObject({
		file: FileInputSchema.describe('The PDF'),
	}),
	'pages.overlay': z
		.strictObject({
			file: FileInputSchema.describe('The PDF'),
			overlays: z
				.array(FileInputSchema)
				.min(1)
				.describe('PDFs to lay over it, in order'),
			overlayMode: z
				.enum(['SequentialOverlay', 'InterleavedOverlay', 'FixedRepeatOverlay'])
				.describe(
					'How the pages are matched when there are several. With one file, each page gets the next page of it, again from the start at the end. SequentialOverlay takes the files one after the other but starts with the second. InterleavedOverlay takes them in turn. FixedRepeatOverlay uses each as often as counts says',
				),
			counts: z
				.array(z.number().int().min(1).max(100000))
				.min(1)
				.optional()
				.describe(
					'For FixedRepeatOverlay: one number for each file in overlays',
				),
			position: z
				.enum(['front', 'back'])
				.describe('front covers what is on the page, back lies behind it'),
		})
		.refine(
			(value) =>
				(value.overlayMode === 'FixedRepeatOverlay'
					? value.overlays.length
					: undefined) === value.counts?.length,
			'counts goes with FixedRepeatOverlay and has one number for each overlay',
		),
	'pages.combineOnSheet': z
		.strictObject({
			file: FileInputSchema.describe('The PDF'),
			pagesPerSheet: z
				.literal([2, 4, 9, 16])
				.optional()
				.describe('Pages on a sheet. Give this or rows and cols'),
			rows: z
				.number()
				.int()
				.min(1)
				.max(50)
				.optional()
				.describe('Rows on a sheet'),
			cols: z
				.number()
				.int()
				.min(1)
				.max(50)
				.optional()
				.describe('Columns on a sheet'),
			orientation: z
				.enum(['PORTRAIT', 'LANDSCAPE'])
				.optional()
				.describe('How the sheets lie. Left out, PORTRAIT'),
			arrangement: z
				.enum(['BY_ROWS', 'BY_COLUMNS'])
				.optional()
				.describe('Order of the pages. Left out, BY_ROWS'),
			readingDirection: z
				.enum(['LTR', 'RTL'])
				.optional()
				.describe('LTR starts at the left, RTL at the right. Left out, LTR'),
			addBorder: z
				.boolean()
				.optional()
				.describe('true draws a line around each page'),
			borderWidth: z
				.number()
				.int()
				.min(1)
				.max(50)
				.optional()
				.describe('Width of that line in points. Left out, 1'),
			innerMargin: z
				.number()
				.int()
				.min(0)
				.max(1000)
				.optional()
				.describe('Space around each page in points. Left out, 0'),
		})
		.refine(
			(value) =>
				(value.pagesPerSheet === undefined) !== (value.rows === undefined) &&
				(value.rows === undefined) === (value.cols === undefined),
			'Give pagesPerSheet, or rows and cols',
		),
	'pages.merge': z.strictObject({
		files: z.array(FileInputSchema).min(2).describe('The files, in order'),
		generateBookmarks: z
			.boolean()
			.optional()
			.describe('true makes a bookmark for each file, with its name'),
		generateTocPage: z
			.boolean()
			.optional()
			.describe('true puts a page with a table of contents first'),
		removeCertSign: z
			.boolean()
			.optional()
			.describe(
				'false keeps the look of digital signatures. They are no longer valid either way. Left out, they go',
			),
	}),
	'pdfs.getBookmarks': z.strictObject({
		file: FileInputSchema.describe('The PDF'),
	}),
	'pdfs.setBookmarks': z.strictObject({
		file: FileInputSchema.describe('The PDF'),
		bookmarks: z
			.array(
				z.strictObject({
					title: z.string().describe('Text of the bookmark'),
					pageNumber: z
						.number()
						.int()
						.min(1)
						.describe(
							'Page it leads to, counted from 1. A number past the end leads to the last page',
						),
					children: z
						.array(
							z.strictObject({
								title: z.string().describe('Text of the bookmark'),
								pageNumber: z
									.number()
									.int()
									.min(1)
									.describe(
										'Page it leads to, counted from 1. A number past the end leads to the last page',
									),
								children: z
									.array(
										z.strictObject({
											title: z.string(),
											pageNumber: z.number().int().min(1),
											children: z
												.array(
													z.strictObject({
														title: z.string(),
														pageNumber: z.number().int().min(1),
														children: z
															.array(
																z.strictObject({
																	title: z.string(),
																	pageNumber: z.number().int().min(1),
																	children: z
																		.array(z.string())
																		.max(0)
																		.optional(),
																}),
															)
															.optional(),
													}),
												)
												.optional(),
										}),
									)
									.optional()
									.describe('Bookmarks under this one'),
							}),
						)
						.optional()
						.describe('Bookmarks under this one'),
				}),
			)
			.describe('All bookmarks, in order, up to five levels deep'),
	}),
	'pages.crop': z
		.strictObject({
			file: FileInputSchema.describe('The PDF'),
			autoCrop: z
				.boolean()
				.optional()
				.describe(
					'true finds the edges by itself. Give this or x, y, width and height',
				),
			x: z.number().optional().describe('Left edge of what stays, in points'),
			y: z
				.number()
				.optional()
				.describe(
					'Lower edge of what stays, in points from the bottom of the page',
				),
			width: z
				.number()
				.min(1)
				.optional()
				.describe('Width of what stays, in points'),
			height: z
				.number()
				.min(1)
				.optional()
				.describe('Height of what stays, in points'),
			pageNumbers: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Pages to crop. Left out, all, such as 1,3-5 or 2n for every second page',
				),
			removeDataOutsideCrop: z
				.boolean()
				.optional()
				.describe(
					'Left out, a server with Ghostscript writes the pages anew, which does not reliably take away what is outside. false never does that',
				),
		})
		.refine(
			(value) =>
				[value.x, value.y, value.width, value.height].every(
					(item) => (item === undefined) === (value.autoCrop === true),
				),
			'Give autoCrop true, or x, y, width and height',
		),
	'pages.makeBooklet': z.strictObject({
		file: FileInputSchema.describe('The PDF'),
		doubleSided: z
			.boolean()
			.optional()
			.describe('false gives only one side of the sheets. Left out, both'),
		duplexPass: z
			.enum(['BOTH', 'FIRST', 'SECOND'])
			.optional()
			.describe(
				'For a printer that prints one side at a time: FIRST gives the fronts, SECOND the backs. Left out, BOTH',
			),
		spineLocation: z
			.enum(['LEFT', 'RIGHT'])
			.optional()
			.describe(
				'Side of the spine. Left out, LEFT; RIGHT is for books read from right to left',
			),
		flipOnShortEdge: z
			.boolean()
			.optional()
			.describe('true is for printers that turn the sheet over the short edge'),
		addBorder: z
			.boolean()
			.optional()
			.describe('true draws a line around each page'),
		gutterSize: z
			.number()
			.min(1)
			.max(500)
			.optional()
			.describe('Extra space at the spine in points. Left out, none'),
	}),
	'forms.changeFields': z.strictObject({
		file: FileInputSchema.describe('The PDF'),
		changes: z
			.array(
				z.strictObject({
					targetName: z
						.string()
						.min(1)
						.describe('Name of the field, from forms.list'),
					name: z.string().min(1).optional().describe('New name'),
					label: z.string().min(1).optional().describe('Name to show'),
					type: z
						.enum([
							'text',
							'checkbox',
							'combobox',
							'listbox',
							'radio',
							'signature',
						])
						.optional()
						.describe('Kind of field'),
					x: z.number().min(0).optional().describe('Left edge in points'),
					y: z
						.number()
						.min(0)
						.optional()
						.describe('Lower edge in points, from the bottom of the page'),
					width: z.number().min(1).optional().describe('Width in points'),
					height: z.number().min(1).optional().describe('Height in points'),
					required: z.boolean().optional().describe('true asks for a value'),
					readOnly: z.boolean().optional().describe('true lets nobody fill it'),
					options: z
						.array(z.string().min(1))
						.min(1)
						.optional()
						.describe('Choices of a combobox, listbox or radio field'),
					multiSelect: z
						.boolean()
						.optional()
						.describe('For a listbox: true allows several choices'),
					defaultValue: z.string().optional().describe('Value it starts with'),
					tooltip: z
						.string()
						.min(1)
						.optional()
						.describe('Hint shown over the field'),
					fontSize: z
						.number()
						.min(1)
						.max(500)
						.optional()
						.describe('Size of the text in points'),
					multiline: z
						.boolean()
						.optional()
						.describe('For text: true allows several lines'),
					maxLength: z
						.number()
						.int()
						.min(1)
						.optional()
						.describe('For text: most characters'),
				}),
			)
			.min(1)
			.describe('The changes'),
	}),
	'forms.fill': z
		.strictObject({
			file: FileInputSchema.describe('The PDF'),
			values: z
				.record(
					z.string(),
					z.union([
						z.string(),
						z.number(),
						z.boolean(),
						z.array(z.string().min(1)).min(1),
					]),
				)
				.describe(
					'Values by the name of the field, from forms.list: text, true or false for a checkbox, one of the options for a choice, or a list of them where multiSelect is true. Empty text clears a field',
				),
			flatten: z
				.boolean()
				.optional()
				.describe(
					'true makes the values part of the page, so that nobody can change them there. Signatures and other fields are flattened too',
				),
		})
		.refine(
			(value) => Object.keys(value.values).length > 0,
			'Give at least one value',
		),
	'forms.list': z.strictObject({ file: FileInputSchema.describe('The PDF') }),
	'forms.listPositions': z.strictObject({
		file: FileInputSchema.describe('The PDF'),
	}),
	'forms.toExcel': z.strictObject({
		file: FileInputSchema.describe('The PDF'),
	}),
	'forms.toCsv': z.strictObject({ file: FileInputSchema.describe('The PDF') }),
	'forms.removeFields': z.strictObject({
		file: FileInputSchema.describe('The PDF'),
		names: z
			.array(z.string().min(1))
			.min(1)
			.describe('Names of the fields, from forms.list'),
	}),
	'forms.addFields': z.strictObject({
		file: FileInputSchema.describe('The PDF'),
		fields: z
			.array(
				z.strictObject({
					name: z
						.string()
						.min(1)
						.describe('Name of the field. A name that is taken gets a number'),
					label: z.string().min(1).optional().describe('Name to show'),
					type: z
						.enum([
							'text',
							'checkbox',
							'combobox',
							'listbox',
							'radio',
							'signature',
						])
						.describe('Kind of field'),
					pageIndex: z.number().int().min(0).describe('Page, counted from 0'),
					x: z.number().min(0).describe('Left edge in points'),
					y: z
						.number()
						.min(0)
						.describe('Lower edge in points, from the bottom of the page'),
					width: z.number().min(1).describe('Width in points'),
					height: z.number().min(1).describe('Height in points'),
					required: z.boolean().optional().describe('true asks for a value'),
					readOnly: z.boolean().optional().describe('true lets nobody fill it'),
					options: z
						.array(z.string().min(1))
						.min(1)
						.optional()
						.describe('Choices of a combobox, listbox or radio field'),
					multiSelect: z
						.boolean()
						.optional()
						.describe('For a listbox: true allows several choices'),
					defaultValue: z.string().optional().describe('Value it starts with'),
					tooltip: z
						.string()
						.min(1)
						.optional()
						.describe('Hint shown over the field'),
					fontSize: z
						.number()
						.min(1)
						.max(500)
						.optional()
						.describe('Size of the text in points'),
					multiline: z
						.boolean()
						.optional()
						.describe('For text: true allows several lines'),
					maxLength: z
						.number()
						.int()
						.min(1)
						.optional()
						.describe('For text: most characters'),
				}),
			)
			.min(1)
			.describe('The new fields'),
	}),
	'pdfs.containsText': z.strictObject({
		file: FileInputSchema.describe('The PDF'),
		text: z
			.string()
			.min(1)
			.describe('Text to look for, with the same capital letters'),
		pageNumbers: z
			.string()
			.min(1)
			.optional()
			.describe(
				'Pages to look on. Left out, all, such as 1,3-5 or 2n for every second page',
			),
	}),
	'pdfs.containsImage': z.strictObject({
		file: FileInputSchema.describe('The PDF'),
		pageNumbers: z
			.string()
			.min(1)
			.optional()
			.describe(
				'Pages to look on. Left out, all, such as 1,3-5 or 2n for every second page',
			),
	}),
	'convert.svgToPdf': z.strictObject({
		file: FileInputSchema.describe('The SVG drawing'),
	}),
	'convert.toXml': z.strictObject({
		file: FileInputSchema.describe('The PDF'),
	}),
	'convert.tablesToExcel': z.strictObject({
		file: FileInputSchema.describe('The PDF'),
		pageNumbers: z
			.string()
			.min(1)
			.optional()
			.describe(
				'Pages to look on. Left out, all, such as 1,3-5 or 2n for every second page',
			),
		tableDetection: z
			.enum(['STRICT', 'BALANCED', 'LENIENT'])
			.optional()
			.describe(
				'How sure it has to be that something is a table: STRICT takes the fewest, LENIENT the most. Left out, BALANCED',
			),
		sheetLayout: z
			.enum(['TABLE', 'PAGE', 'SINGLE'])
			.optional()
			.describe(
				'TABLE makes a sheet for each table, PAGE one for each page, SINGLE one for all. Left out, TABLE',
			),
	}),
	'convert.toWord': z.strictObject({
		file: FileInputSchema.describe('The PDF'),
		outputFormat: z.enum(['docx', 'odt']).describe('Format'),
	}),
	'convert.toAccessiblePdf': z.strictObject({
		file: FileInputSchema.describe('The PDF'),
		profile: z
			.enum(['ua1', 'ua2'])
			.optional()
			.describe('Version of the standard. Left out, ua1'),
		title: z
			.string()
			.min(1)
			.optional()
			.describe('Title. Left out, the first heading or the file name'),
		language: z
			.string()
			.regex(/^[A-Za-z]{2,3}(-[A-Za-z0-9]{2,8})*$/)
			.optional()
			.describe(
				'Language of the text, when the PDF does not say it. Left out, en-US',
			),
		overrideLanguage: z
			.boolean()
			.optional()
			.describe('true uses language also when the PDF says another'),
		existingTags: z
			.enum(['auto', 'keep', 'rebuild'])
			.optional()
			.describe('What to do with markup it has already. Left out, auto'),
		figurePolicy: z
			.enum(['require-alt', 'mark-decorative'])
			.optional()
			.describe(
				'Images without a description: require-alt reports them, mark-decorative hides them from screen readers. Left out, require-alt',
			),
		embedFonts: z
			.boolean()
			.optional()
			.describe('false leaves missing fonts out. Left out, they are put in'),
		altText: z
			.record(z.string(), z.string().regex(/^[^\r\n]*\S[^\r\n]*$/))
			.optional()
			.describe(
				'Descriptions of images by their key, from figuresNeedingDescription of security.checkAccessibility',
			),
	}),
	'convert.toText': z.strictObject({
		file: FileInputSchema.describe('The PDF'),
		outputFormat: z.enum(['txt', 'rtf']).describe('Format'),
	}),
	'convert.toPresentation': z.strictObject({
		file: FileInputSchema.describe('The PDF'),
		outputFormat: z.enum(['pptx', 'ppt', 'odp']).describe('Format'),
	}),
	'convert.toArchivePdf': z.strictObject({
		file: FileInputSchema.describe('The PDF'),
		outputFormat: z
			.enum([
				'pdfa-1',
				'pdfa-1a',
				'pdfa-2b',
				'pdfa-2a',
				'pdfa-3b',
				'pdfa-3a',
				'pdfx',
			])
			.describe(
				'pdfa-2b is the usual choice. pdfa-1 is the oldest, pdfa-3b may have files attached, those with an a are also marked up for screen readers, and pdfx is for printing',
			),
		strict: z
			.boolean()
			.optional()
			.describe(
				'true fails when the result does not follow the standard completely. Otherwise you get the closest it can do',
			),
	}),
	'convert.toMarkdown': z.strictObject({
		file: FileInputSchema.describe('The PDF'),
	}),
	'convert.toImages': z.strictObject({
		file: FileInputSchema.describe('The PDF'),
		pageNumbers: z
			.string()
			.min(1)
			.optional()
			.describe(
				'Pages to take. Left out, all, such as 1,3-5 or 2n for every second page',
			),
		imageFormat: z
			.enum(['png', 'jpeg', 'gif', 'webp'])
			.optional()
			.describe('Format. Left out, png'),
		singleOrMultiple: z
			.enum(['multiple', 'single'])
			.optional()
			.describe('single puts all pages into one image. Left out, multiple'),
		colorType: z
			.enum(['color', 'greyscale', 'blackwhite'])
			.optional()
			.describe('Colors. Left out, color'),
		dpi: z
			.number()
			.int()
			.min(10)
			.max(1200)
			.optional()
			.describe('Sharpness in dots per inch. Left out, 300'),
		includeAnnotations: z
			.boolean()
			.optional()
			.describe('true also draws comments'),
	}),
	'convert.toHtml': z.strictObject({
		file: FileInputSchema.describe('The PDF'),
	}),
	'convert.toEbook': z.strictObject({
		file: FileInputSchema.describe('The PDF'),
		outputFormat: z
			.enum(['EPUB', 'AZW3'])
			.optional()
			.describe('EPUB, or AZW3 for Kindle. Left out, EPUB'),
		targetDevice: z
			.enum(['TABLET_PHONE_IMAGES', 'KINDLE_EINK_TEXT'])
			.optional()
			.describe('Reader it is for. Left out, a tablet or phone'),
		detectChapters: z
			.boolean()
			.optional()
			.describe(
				'false does not start a page at each chapter. Left out, it does',
			),
	}),
	'convert.tablesToCsv': z.strictObject({
		file: FileInputSchema.describe('The PDF'),
		pageNumbers: z
			.string()
			.min(1)
			.optional()
			.describe(
				'Pages to look on. Left out, all, such as 1,3-5 or 2n for every second page',
			),
		tableDetection: z
			.enum(['STRICT', 'BALANCED', 'LENIENT'])
			.optional()
			.describe(
				'How sure it has to be that something is a table: STRICT takes the fewest, LENIENT the most. Left out, BALANCED',
			),
		singleFile: z
			.boolean()
			.optional()
			.describe(
				'true puts all tables into one CSV file, with an empty line between them',
			),
	}),
	'convert.toComicBook': z.strictObject({
		file: FileInputSchema.describe('The PDF'),
		dpi: z
			.number()
			.int()
			.min(10)
			.max(1200)
			.optional()
			.describe('Sharpness in dots per inch. Left out, 150'),
	}),
	'convert.markdownToPdf': z.strictObject({
		file: FileInputSchema.describe('The Markdown or zip file'),
	}),
	'convert.imagesToPdf': z.strictObject({
		files: z.array(FileInputSchema).min(1).describe('The images, in order'),
		fitOption: z
			.enum(['fillPage', 'fitDocumentToImage', 'maintainAspectRatio'])
			.optional()
			.describe(
				'fillPage stretches an image over the page, maintainAspectRatio fits it in without stretching, fitDocumentToImage gives the page the size of the image. Left out, maintainAspectRatio',
			),
		colorType: z
			.enum(['color', 'greyscale', 'blackwhite'])
			.optional()
			.describe('Colors. Left out, color'),
		autoRotate: z
			.boolean()
			.optional()
			.describe('true turns wide images, so that they fit the page better'),
	}),
	'convert.htmlToPdf': z.strictObject({
		file: FileInputSchema.describe('The HTML or zip file'),
		zoom: z
			.number()
			.min(0.1)
			.max(10)
			.optional()
			.describe('Size of the page content. Left out, 1'),
	}),
	'convert.officeToPdf': z.strictObject({
		file: FileInputSchema.describe('The document'),
	}),
	'convert.emailToPdf': z.strictObject({
		file: FileInputSchema.describe('The .eml or .msg file'),
		includeAttachments: z
			.boolean()
			.optional()
			.describe('true puts the attached files into the PDF'),
		maxAttachmentSizeMB: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Largest attached file to put in, in MB. Left out, 10'),
		includeAllRecipients: z
			.boolean()
			.optional()
			.describe('false leaves CC and BCC out. Left out, they are shown'),
	}),
	'convert.ebookToPdf': z.strictObject({
		file: FileInputSchema.describe('The e-book'),
		includeTableOfContents: z
			.boolean()
			.optional()
			.describe('true adds a table of contents'),
		includePageNumbers: z
			.boolean()
			.optional()
			.describe('true adds page numbers'),
		optimizeForEbook: z
			.boolean()
			.optional()
			.describe('true makes a smaller file for e-readers'),
	}),
	'convert.cbzToPdf': z.strictObject({
		file: FileInputSchema.describe('The .cbz or .zip file'),
		optimizeForEbook: z
			.boolean()
			.optional()
			.describe('true makes a smaller file for e-readers'),
	}),
	'convert.cbrToPdf': z.strictObject({
		file: FileInputSchema.describe('The .cbr file'),
		optimizeForEbook: z
			.boolean()
			.optional()
			.describe('true makes a smaller file for e-readers'),
	}),
	'pdfs.getSecurity': z.strictObject({
		file: FileInputSchema.describe('The PDF'),
	}),
	'pdfs.getPageSizes': z.strictObject({
		file: FileInputSchema.describe('The PDF'),
	}),
	'pdfs.getBasicInfo': z.strictObject({
		file: FileInputSchema.describe('The PDF'),
	}),
	'pdfs.getAnnotations': z.strictObject({
		file: FileInputSchema.describe('The PDF'),
	}),
	'server.listOcrLanguages': z.strictObject({}),
	'server.getCertificate': z.strictObject({}),
	'server.getStatus': z.strictObject({}),
	'account.get': z.strictObject({}),
};

export const stirlingpdfEndpointOutputSchemas = {
	'security.checkStandards': z.array(
		z.looseObject({
			standard: text.nullish(),
			standardName: text.nullish(),
			validationProfile: text.nullish(),
			validationProfileName: text.nullish(),
			complianceSummary: text.nullish(),
			declaredPdfa: flag.nullish(),
			compliant: flag.nullish(),
			totalFailures: count.nullish(),
			totalWarnings: count.nullish(),
			failures: z
				.array(
					z.looseObject({
						ruleId: id.nullish(),
						message: text.nullish(),
						location: text.nullish(),
						specification: text.nullish(),
						clause: text.nullish(),
						testNumber: text.nullish(),
					}),
				)
				.nullish(),
			warnings: z
				.array(
					z.looseObject({
						ruleId: id.nullish(),
						message: text.nullish(),
						location: text.nullish(),
						specification: text.nullish(),
						clause: text.nullish(),
						testNumber: text.nullish(),
					}),
				)
				.nullish(),
		}),
	),
	'security.checkSignatures': z.array(
		z.looseObject({
			valid: flag.nullish(),
			chainValid: flag.nullish(),
			trustValid: flag.nullish(),
			chainValidationError: text.nullish(),
			certPathLength: count.nullish(),
			notExpired: flag.nullish(),
			coversEntireDocument: flag.nullish(),
			revocationChecked: flag.nullish(),
			revocationStatus: text.nullish(),
			validationTimeSource: text.nullish(),
			signerName: text.nullish(),
			signatureDate: text.nullish(),
			reason: text.nullish(),
			location: text.nullish(),
			errorMessage: text.nullish(),
			issuerDN: text.nullish(),
			subjectDN: text.nullish(),
			serialNumber: text.nullish(),
			validFrom: text.nullish(),
			validUntil: text.nullish(),
			signatureAlgorithm: text.nullish(),
			keySize: count.nullish(),
			version: text.nullish(),
			keyUsages: z.array(text).nullish(),
			selfSigned: flag.nullish(),
		}),
	),
	'security.addTimestamp': FileOutputSchema,
	'pdfs.sanitize': FileOutputSchema,
	'security.removePassword': FileOutputSchema,
	'security.removeSignatures': FileOutputSchema,
	'security.redactAreas': FileOutputSchema,
	'pdfs.getDetails': z.looseObject({
		Metadata: map.nullish(),
		BasicInfo: map,
		DocumentInfo: map.nullish(),
		Compliancy: map.nullish(),
		Encryption: map.nullish(),
		Permissions: map.nullish(),
		FormFields: map.nullish(),
		Other: map.nullish(),
		PerPageInfo: map.nullish(),
		SummaryData: map.nullish(),
	}),
	'security.sign': FileOutputSchema,
	'security.describeCertificate': z.looseObject({
		alias: text.nullish(),
		source: text.nullish(),
		subject: text,
		displaySubject: text.nullish(),
		issuer: text.nullish(),
		subjectCommonName: text.nullish(),
		issuerCommonName: text.nullish(),
		serialNumber: text.nullish(),
		keyAlgorithm: text.nullish(),
		notBefore: text.nullish(),
		notAfter: text.nullish(),
		expired: flag.nullish(),
		notYetValid: flag.nullish(),
		onToken: flag.nullish(),
		sha256: text.nullish(),
		loginOnly: flag.nullish(),
	}),
	'security.redactText': FileOutputSchema,
	'pdfs.addWatermark': FileOutputSchema,
	'security.addPassword': FileOutputSchema,
	'security.checkAccessibility': z.looseObject({
		declaresConformance: flag.nullish(),
		automaticallyFixable: count.nullish(),
		checks: z
			.looseObject({
				total: count.nullish(),
				passed: count.nullish(),
				failed: count.nullish(),
				rulesFailed: count.nullish(),
				rulesInProfile: count.nullish(),
			})
			.nullish(),
		issues: z.array(
			z.looseObject({
				message: text.nullish(),
				errorMessage: text.nullish(),
				technicalMessage: text.nullish(),
				severity: text.nullish(),
				autoFixable: flag.nullish(),
				occurrences: count.nullish(),
				pages: z.array(count).nullish(),
				pagesComplete: flag.nullish(),
				location: text.nullish(),
				object: text.nullish(),
				clause: text.nullish(),
				specification: text.nullish(),
				test: text.nullish(),
				testNumber: text.nullish(),
				tags: z.array(text).nullish(),
				references: z.array(text).nullish(),
			}),
		),
		figuresNeedingDescription: z.array(open).nullish(),
		humanChecks: z.array(text).nullish(),
	}),
	'pdfs.updateMetadata': FileOutputSchema,
	'pdfs.clearMetadata': FileOutputSchema,
	'forms.unlock': FileOutputSchema,
	'pdfs.getJavascript': open,
	'pdfs.applyScannerEffect': FileOutputSchema,
	'pdfs.changeColors': FileOutputSchema,
	'pdfs.repair': FileOutputSchema,
	'attachments.rename': FileOutputSchema,
	'pages.removeBlanks': FileOutputSchema,
	'pdfs.recognizeText': FileOutputSchema,
	'attachments.list': z.array(
		z.looseObject({
			filename: text.nullish(),
			size: count.nullish(),
			contentType: text.nullish(),
			description: text.nullish(),
			creationDate: text.nullish(),
			modificationDate: text.nullish(),
		}),
	),
	'pdfs.flattenToImages': FileOutputSchema,
	'forms.flatten': FileOutputSchema,
	'attachments.flattenPortfolio': FileOutputSchema,
	'attachments.extract': FileOutputSchema,
	'images.extract': FileOutputSchema,
	'images.extractPhotos': FileOutputSchema,
	'attachments.extractAll': FileOutputSchema,
	'pdfs.embedFonts': FileOutputSchema,
	'attachments.remove': FileOutputSchema,
	'pdfs.decompress': FileOutputSchema,
	'attachments.createPortfolio': FileOutputSchema,
	'pdfs.compress': FileOutputSchema,
	'pages.splitAtDividers': FileOutputSchema,
	'pages.rotateSome': FileOutputSchema,
	'pages.straighten': FileOutputSchema,
	'pages.checkRotation': z.looseObject({
		pages: z.array(
			z.looseObject({
				pageNumber: count.nullish(),
				currentRotation: count.nullish(),
				correction: count.nullish(),
				confidence: count.nullish(),
				method: text.nullish(),
				apply: flag.nullish(),
				note: text.nullish(),
			}),
		),
		totalPages: count.nullish(),
		pagesToRotate: count.nullish(),
		detectedByText: count.nullish(),
		detectedByOsd: count.nullish(),
		inferred: count.nullish(),
		undetected: count.nullish(),
	}),
	'pdfs.rename': FileOutputSchema,
	'pdfs.addStamp': FileOutputSchema,
	'pages.addNumbers': FileOutputSchema,
	'pdfs.addImage': FileOutputSchema,
	'pdfs.addComments': FileOutputSchema,
	'attachments.add': FileOutputSchema,
	'pages.splitIntoSections': FileOutputSchema,
	'pages.splitByBookmarks': FileOutputSchema,
	'pages.split': FileOutputSchema,
	'pages.splitForPoster': FileOutputSchema,
	'pages.splitEvenly': FileOutputSchema,
	'pages.splitBySize': FileOutputSchema,
	'pages.scale': FileOutputSchema,
	'pages.rotate': FileOutputSchema,
	'pages.remove': FileOutputSchema,
	'pdfs.removeImages': FileOutputSchema,
	'pages.arrange': FileOutputSchema,
	'pages.reorder': FileOutputSchema,
	'pages.toSinglePage': FileOutputSchema,
	'pages.overlay': FileOutputSchema,
	'pages.combineOnSheet': FileOutputSchema,
	'pages.merge': FileOutputSchema,
	'pdfs.getBookmarks': z.array(
		z.looseObject({
			title: text.nullish(),
			pageNumber: count.nullish(),
			children: z
				.array(
					z.looseObject({
						title: text.nullish(),
						pageNumber: count.nullish(),
						children: z
							.array(
								z.looseObject({
									title: text.nullish(),
									pageNumber: count.nullish(),
									children: z
										.array(
											z.looseObject({
												title: text.nullish(),
												pageNumber: count.nullish(),
												children: z
													.array(
														z.looseObject({
															title: text.nullish(),
															pageNumber: count.nullish(),
															children: z.array(open).nullish(),
														}),
													)
													.nullish(),
											}),
										)
										.nullish(),
								}),
							)
							.nullish(),
					}),
				)
				.nullish(),
		}),
	),
	'pdfs.setBookmarks': FileOutputSchema,
	'pages.crop': FileOutputSchema,
	'pages.makeBooklet': FileOutputSchema,
	'forms.changeFields': FileOutputSchema,
	'forms.fill': FileOutputSchema,
	'forms.list': z.looseObject({
		fields: z.array(
			z.looseObject({
				name: text.nullish(),
				label: text.nullish(),
				type: text.nullish(),
				value: text.nullish(),
				options: z.array(text).nullish(),
				displayOptions: z.array(text).nullish(),
				required: flag.nullish(),
				readOnly: flag.nullish(),
				multiSelect: flag.nullish(),
				multiline: flag.nullish(),
				tooltip: text.nullish(),
				pageIndex: count.nullish(),
				pageOrder: count.nullish(),
			}),
		),
		template: map.nullish(),
	}),
	'forms.listPositions': z.array(
		z.looseObject({
			name: text.nullish(),
			label: text.nullish(),
			type: text.nullish(),
			value: text.nullish(),
			options: z.array(text).nullish(),
			displayOptions: z.array(text).nullish(),
			required: flag.nullish(),
			readOnly: flag.nullish(),
			multiSelect: flag.nullish(),
			multiline: flag.nullish(),
			tooltip: text.nullish(),
			pageIndex: count.nullish(),
			pageOrder: count.nullish(),
			widgets: z
				.array(
					z.looseObject({
						pageIndex: count.nullish(),
						x: count.nullish(),
						y: count.nullish(),
						width: count.nullish(),
						height: count.nullish(),
						exportValue: text.nullish(),
						fontSize: count.nullish(),
						cropBoxHeight: count.nullish(),
					}),
				)
				.nullish(),
		}),
	),
	'forms.toExcel': FileOutputSchema,
	'forms.toCsv': FileOutputSchema,
	'forms.removeFields': FileOutputSchema,
	'forms.addFields': FileOutputSchema,
	'pdfs.containsText': z.looseObject({ found: flag }),
	'pdfs.containsImage': z.looseObject({ found: flag }),
	'convert.svgToPdf': FileOutputSchema,
	'convert.toXml': FileOutputSchema,
	'convert.tablesToExcel': FileOutputSchema,
	'convert.toWord': FileOutputSchema,
	'convert.toAccessiblePdf': FileOutputSchema,
	'convert.toText': FileOutputSchema,
	'convert.toPresentation': FileOutputSchema,
	'convert.toArchivePdf': FileOutputSchema,
	'convert.toMarkdown': FileOutputSchema,
	'convert.toImages': FileOutputSchema,
	'convert.toHtml': FileOutputSchema,
	'convert.toEbook': FileOutputSchema,
	'convert.tablesToCsv': FileOutputSchema,
	'convert.toComicBook': FileOutputSchema,
	'convert.markdownToPdf': FileOutputSchema,
	'convert.imagesToPdf': FileOutputSchema,
	'convert.htmlToPdf': FileOutputSchema,
	'convert.officeToPdf': FileOutputSchema,
	'convert.emailToPdf': FileOutputSchema,
	'convert.ebookToPdf': FileOutputSchema,
	'convert.cbzToPdf': FileOutputSchema,
	'convert.cbrToPdf': FileOutputSchema,
	'pdfs.getSecurity': z.looseObject({
		isEncrypted: flag,
		keyLength: count.nullish(),
		permissions: z.record(z.string(), flag).nullish(),
	}),
	'pdfs.getPageSizes': z.array(
		z.looseObject({ width: count.nullish(), height: count.nullish() }),
	),
	'pdfs.getBasicInfo': z.looseObject({
		pageCount: count,
		pdfVersion: count.nullish(),
		fileSize: count.nullish(),
	}),
	'pdfs.getAnnotations': z.looseObject({
		totalCount: count,
		typeBreakdown: z.record(z.string(), count).nullish(),
	}),
	'server.listOcrLanguages': z.looseObject({
		installed: z.array(text),
		installable: z.array(text).nullish(),
		canInstall: flag.nullish(),
	}),
	'server.getCertificate': z.looseObject({
		alias: text.nullish(),
		source: text.nullish(),
		subject: text,
		displaySubject: text.nullish(),
		issuer: text.nullish(),
		subjectCommonName: text.nullish(),
		issuerCommonName: text.nullish(),
		serialNumber: text.nullish(),
		keyAlgorithm: text.nullish(),
		notBefore: text.nullish(),
		notAfter: text.nullish(),
		expired: flag.nullish(),
		notYetValid: flag.nullish(),
		onToken: flag.nullish(),
		sha256: text.nullish(),
		loginOnly: flag.nullish(),
	}),
	'server.getStatus': z.looseObject({ status: text, version: text.nullish() }),
	'account.get': z.looseObject({
		user: z.looseObject({
			id: id.nullish(),
			username: text.nullish(),
			email: text.nullish(),
			role: text.nullish(),
			enabled: flag.nullish(),
			team: z.looseObject({ id: id.nullish(), name: text.nullish() }).nullish(),
			authenticationType: text.nullish(),
			orgOwner: flag.nullish(),
			teamLead: flag.nullish(),
		}),
	}),
};
