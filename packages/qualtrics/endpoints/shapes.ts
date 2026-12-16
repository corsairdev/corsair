import { z } from 'zod';

export const surveyId = z.string().regex(/^SV_[a-z0-9]+$/i);
export const blockId = z.string().regex(/^BL_[a-z0-9]+$/i);
export const questionId = z.string().regex(/^QID[a-z0-9]+$/i);
export const responseId = z.string().regex(/^R_[a-z0-9]+$/i);
export const versionId = z.string().regex(/^[\w-]+$/);
export const id = z.string().regex(/^[\w-]+$/);
export const language = z.string().regex(/^[A-Za-z]{2,3}(?:-[A-Za-z]{1,4})?$/);
export const dateTime = z.iso.datetime({ offset: true });
export const localDateTime = z.iso
	.datetime({ offset: true, local: true })
	.or(z.string().regex(/^\d{4}-\d\d-\d\d \d\d:\d\d:\d\d$/));
export const text = z.string();
export const flag = z.boolean();
export const number = z.number();
export const integer = z.int();
export const page = z.int().min(0);

export const questionType = z.enum([
	'MC',
	'TE',
	'DB',
	'Matrix',
	'Slider',
	'RO',
	'SBS',
	'DD',
	'Timing',
	'CS',
	'SS',
	'GAP',
	'HotSpot',
	'HeatMap',
	'Highlight',
	'Meta',
	'Captcha',
	'FileUpload',
	'PGR',
	'RankOrder',
	'Signature',
	'DrillDown',
	'NPS',
	'Text',
	'Graphic',
	'DescriptiveText',
]);
const choice = z.strictObject({
	Display: text,
	Image: text.optional(),
	TextEntry: z.boolean().optional(),
	Exclusive: z.boolean().optional(),
	Recode: text.optional(),
});
export const question = z.strictObject({
	QuestionText: text,
	QuestionDescription: text.optional(),
	QuestionType: questionType,
	Selector: id,
	SubSelector: id.optional(),
	Choices: z.record(z.string(), choice).optional(),
	ChoiceOrder: z.array(z.string()).optional(),
	Answers: z.record(z.string(), choice).optional(),
	AnswerOrder: z.array(z.string()).optional(),
	Configuration: z
		.strictObject({
			QuestionDescriptionOption: z.enum(['UseText', 'SpecifyLabel']).optional(),
			TextPosition: text.optional(),
			ChoiceColumnWidth: z.number().optional(),
			RepeatHeaders: text.optional(),
			WhiteSpace: text.optional(),
			LabelPosition: text.optional(),
			NumColumns: z.int().optional(),
			MobileFirst: z.boolean().optional(),
		})
		.optional(),
	Language: z
		.union([z.array(language), z.record(z.string(), z.json())])
		.optional(),
	Validation: z
		.strictObject({
			Settings: z.strictObject({
				ForceResponse: text.optional(),
				ForceResponseType: text.optional(),
				Type: text.optional(),
			}),
		})
		.optional(),
	DataExportTag: text.optional(),
	NextAnswerId: z.int().optional(),
	NextChoiceId: z.int().optional(),
	QuestionID: questionId.optional(),
	RecodeValues: z.record(z.string(), z.union([text, z.number()])).optional(),
});
export const block = z.strictObject({
	Description: text,
	Type: z.enum(['Standard', 'Default', 'Trash']),
	ID: blockId.optional(),
	SubType: z.literal('Reference').optional(),
	LibraryID: id.optional(),
	ReferencedBlockID: id.optional(),
	BlockElements: z
		.array(
			z.discriminatedUnion('Type', [
				z.strictObject({ Type: z.literal('Question'), QuestionID: questionId }),
				z.strictObject({ Type: z.literal('Page Break') }),
			]),
		)
		.optional(),
	Options: z
		.strictObject({
			BlockLocking: text.optional(),
			RandomizeQuestions: text.optional(),
			BlockVisiblity: text.optional(),
		})
		.optional(),
});
export const listResult = z.looseObject({
	elements: z.array(z.looseObject({})).nullish(),
	nextPage: z.string().nullish(),
});
const meta = z.looseObject({
	requestId: z.string().nullish(),
	httpStatus: z.string().nullish(),
});
export const envelope = <T extends z.ZodType>(result: T) =>
	z.looseObject({ meta: meta.nullish(), result: result.nullish() });
export const resultObject = z.looseObject({});
export const accepted = z.looseObject({ meta: meta.nullish() });
export const exportStatus = z.looseObject({
	progressId: z.string().nullish(),
	fileId: z.string().nullish(),
	status: z.enum(['inProgress', 'complete', 'failed']).nullish(),
	percentComplete: z.number().nullish(),
	continuationToken: z.string().nullish(),
});
