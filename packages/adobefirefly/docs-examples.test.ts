import { adobefireflyOperations } from './endpoints/manifest';
import { getAdobeFireflyInputSchema } from './endpoints/openapi-schema';

// jest-yaml-transform turns the yaml into a plain object.
const docs = require('./plugin-docs.yaml') as {
	domain: string;
	examples: Record<string, { path: string; args: Record<string, unknown> }>;
	// `unknown` because example args are free-form YAML values.
	apiExamples: Record<string, { args: Record<string, unknown> }>;
};

describe('plugin-docs.yaml', () => {
	it('names the vendor domain for the catalog icon', () => {
		expect(docs.domain).toBe('adobe.com');
	});

	it('has one example per operation and nothing else', () => {
		expect(Object.keys(docs.apiExamples).sort()).toEqual(
			adobefireflyOperations.map((o) => o.id).sort(),
		);
	});

	it('gives examples every input schema accepts', () => {
		const failed: string[] = [];
		for (const [id, example] of Object.entries(docs.apiExamples)) {
			if (!getAdobeFireflyInputSchema(id).safeParse(example.args).success) {
				failed.push(id);
			}
		}
		for (const example of Object.values(docs.examples)) {
			if (
				!getAdobeFireflyInputSchema(example.path).safeParse(example.args)
					.success
			) {
				failed.push(example.path);
			}
		}
		expect(failed).toEqual([]);
	});
	it('uploads a PNG whose chunk checksums are valid', () => {
		const file = docs.apiExamples['storage.uploadImage']?.args.file as {
			base64: string;
		};
		const png = Buffer.from(file.base64, 'base64');
		expect(png.subarray(0, 8).toString('hex')).toBe('89504e470d0a1a0a');
		const table = Array.from({ length: 256 }, (_, n) => {
			let c = n;
			for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
			return c >>> 0;
		});
		const crc32 = (bytes: Buffer) => {
			let c = 0xffffffff;
			for (const byte of bytes) c = (table[(c ^ byte) & 0xff] ?? 0) ^ (c >>> 8);
			return (c ^ 0xffffffff) >>> 0;
		};
		const chunks: string[] = [];
		for (let at = 8; at < png.length; ) {
			const length = png.readUInt32BE(at);
			const typeAndData = png.subarray(at + 4, at + 8 + length);
			expect(crc32(typeAndData)).toBe(png.readUInt32BE(at + 8 + length));
			chunks.push(typeAndData.subarray(0, 4).toString('latin1'));
			at += 12 + length;
		}
		expect(chunks).toEqual(['IHDR', 'IDAT', 'IEND']);
	});
});
