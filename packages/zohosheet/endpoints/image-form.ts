import type { FileInput } from 'corsair/http';
import { z } from 'zod';

const imageReference = z
	.looseObject({
		image_id: z.string().min(1).optional(),
		image_file_name: z.string().min(1).optional(),
	})
	.refine(
		(image) => Boolean(image.image_id ?? image.image_file_name),
		'Specify an image_id or image_file_name',
	);

export async function buildImageForm(
	body: Record<string, unknown>,
	readFile: (file: FileInput) => Promise<{ file: Blob }>,
): Promise<FormData> {
	const images = z.array(imageReference).parse(body.image_json);
	const uploadNames = Array.from(
		new Set(
			images.flatMap((image) =>
				!image.image_id && image.image_file_name ? [image.image_file_name] : [],
			),
		),
	);
	// The endpoint schema already validated each input using Corsair's file schema.
	const files = (body.imagefiles ?? []) as FileInput[];
	if (files.length !== uploadNames.length) {
		throw new Error(
			'Provide one image file per distinct image_file_name without an image_id.',
		);
	}

	const form = new FormData();
	form.set('image_json', JSON.stringify(images));
	for (const [index, name] of uploadNames.entries()) {
		const file = files[index];
		if (!file) throw new Error('An image upload is missing.');
		const resolved = await readFile(file);
		form.append(name, resolved.file, name);
	}
	return form;
}
