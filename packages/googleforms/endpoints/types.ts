// Generated from Google Discovery documents.
export type In_forms_ChoiceQuestion = {
	type: 'CHOICE_TYPE_UNSPECIFIED' | 'RADIO' | 'CHECKBOX' | 'DROP_DOWN';
	options: Array<In_forms_Option>;
	shuffle?: boolean;
};
export type In_forms_CloudPubsubTopic = { topicName: string };
export type In_forms_CorrectAnswer = { value: string };
export type In_forms_CorrectAnswers = {
	answers?: Array<In_forms_CorrectAnswer>;
};
export type In_forms_CreateItemRequest = {
	location: In_forms_Location;
	item: In_forms_Item;
};
export type In_forms_DateQuestion = {
	includeYear?: boolean;
	includeTime?: boolean;
};
export type In_forms_DeleteItemRequest = { location: In_forms_Location };
export type In_forms_ExtraMaterial = {
	video?: In_forms_VideoLink;
	link?: In_forms_TextLink;
};
export type In_forms_Feedback = {
	text: string;
	material?: Array<In_forms_ExtraMaterial>;
};
export type In_forms_FileUploadQuestion = {
	maxFileSize?: string;
	types?: Array<
		| 'FILE_TYPE_UNSPECIFIED'
		| 'ANY'
		| 'DOCUMENT'
		| 'PRESENTATION'
		| 'SPREADSHEET'
		| 'DRAWING'
		| 'PDF'
		| 'IMAGE'
		| 'VIDEO'
		| 'AUDIO'
	>;
	folderId: string;
	maxFiles?: number;
};
export type In_forms_FormSettings = {
	quizSettings?: In_forms_QuizSettings;
	emailCollectionType?:
		| 'EMAIL_COLLECTION_TYPE_UNSPECIFIED'
		| 'DO_NOT_COLLECT'
		| 'VERIFIED'
		| 'RESPONDER_INPUT';
};
export type In_forms_Grading = {
	generalFeedback?: In_forms_Feedback;
	pointValue: number;
	whenWrong?: In_forms_Feedback;
	whenRight?: In_forms_Feedback;
	correctAnswers: In_forms_CorrectAnswers;
};
export type In_forms_Grid = {
	columns: In_forms_ChoiceQuestion;
	shuffleQuestions?: boolean;
};
export type In_forms_Image = {
	altText?: string;
	properties?: In_forms_MediaProperties;
	sourceUri?: string;
	contentUri?: string;
};
export type In_forms_ImageItem = { image: In_forms_Image };
export type In_forms_Info = { title?: string; description?: string };
export type In_forms_Item = {
	description?: string;
	videoItem?: In_forms_VideoItem;
	questionItem?: In_forms_QuestionItem;
	imageItem?: In_forms_ImageItem;
	pageBreakItem?: In_forms_PageBreakItem;
	title?: string;
	textItem?: In_forms_TextItem;
	itemId?: string;
	questionGroupItem?: In_forms_QuestionGroupItem;
};
export type In_forms_Location = { index?: number };
export type In_forms_MediaProperties = {
	width?: number;
	alignment?: 'ALIGNMENT_UNSPECIFIED' | 'LEFT' | 'RIGHT' | 'CENTER';
};
export type In_forms_MoveItemRequest = {
	newLocation: In_forms_Location;
	originalLocation: In_forms_Location;
};
export type In_forms_Option = {
	goToAction?:
		| 'GO_TO_ACTION_UNSPECIFIED'
		| 'NEXT_SECTION'
		| 'RESTART_FORM'
		| 'SUBMIT_FORM';
	value: string;
	isOther?: boolean;
	goToSectionId?: string;
	image?: In_forms_Image;
};
export type In_forms_PageBreakItem = Record<string, never>;
export type In_forms_PublishSettings = { publishState?: In_forms_PublishState };
export type In_forms_PublishState = {
	isAcceptingResponses: boolean;
	isPublished: boolean;
};
export type In_forms_Question = {
	required?: boolean;
	textQuestion?: In_forms_TextQuestion;
	ratingQuestion?: In_forms_RatingQuestion;
	rowQuestion?: In_forms_RowQuestion;
	fileUploadQuestion?: In_forms_FileUploadQuestion;
	dateQuestion?: In_forms_DateQuestion;
	timeQuestion?: In_forms_TimeQuestion;
	grading?: In_forms_Grading;
	choiceQuestion?: In_forms_ChoiceQuestion;
	scaleQuestion?: In_forms_ScaleQuestion;
	questionId?: string;
};
export type In_forms_QuestionGroupItem = {
	grid?: In_forms_Grid;
	questions: Array<In_forms_Question>;
	image?: In_forms_Image;
};
export type In_forms_QuestionItem = {
	question: In_forms_Question;
	image?: In_forms_Image;
};
export type In_forms_QuizSettings = { isQuiz?: boolean };
export type In_forms_RatingQuestion = {
	iconType: 'RATING_ICON_TYPE_UNSPECIFIED' | 'STAR' | 'HEART' | 'THUMB_UP';
	ratingScaleLevel: number;
};
export type In_forms_Request = {
	updateSettings?: In_forms_UpdateSettingsRequest;
	moveItem?: In_forms_MoveItemRequest;
	createItem?: In_forms_CreateItemRequest;
	updateItem?: In_forms_UpdateItemRequest;
	updateFormInfo?: In_forms_UpdateFormInfoRequest;
	deleteItem?: In_forms_DeleteItemRequest;
};
export type In_forms_RowQuestion = { title: string };
export type In_forms_ScaleQuestion = {
	high: number;
	highLabel?: string;
	low: number;
	lowLabel?: string;
};
export type In_forms_TextItem = Record<string, never>;
export type In_forms_TextLink = { displayText: string; uri: string };
export type In_forms_TextQuestion = { paragraph?: boolean };
export type In_forms_TimeQuestion = { duration?: boolean };
export type In_forms_UpdateFormInfoRequest = {
	updateMask: string;
	info?: In_forms_Info;
};
export type In_forms_UpdateItemRequest = {
	item: In_forms_Item;
	location: In_forms_Location;
	updateMask: string;
};
export type In_forms_UpdateSettingsRequest = {
	updateMask: string;
	settings: In_forms_FormSettings;
};
export type In_forms_Video = {
	youtubeUri: string;
	properties?: In_forms_MediaProperties;
};
export type In_forms_VideoItem = { caption?: string; video: In_forms_Video };
export type In_forms_VideoLink = { youtubeUri?: string; displayText: string };
export type In_forms_Watch = {
	target: In_forms_WatchTarget;
	eventType: 'EVENT_TYPE_UNSPECIFIED' | 'SCHEMA' | 'RESPONSES';
};
export type In_forms_WatchTarget = { topic?: In_forms_CloudPubsubTopic };
export type In_forms_WriteControl = {
	requiredRevisionId?: string;
	targetRevisionId?: string;
};

export type GoogleFormsEndpointInputs = {
	'forms.batchUpdate': {
		formId: string;
		body: {
			requests: Array<In_forms_Request>;
			includeFormInResponse?: boolean;
			writeControl?: In_forms_WriteControl;
		};
	};
	'forms.create': {
		unpublished?: boolean;
		body: { info: { title: string; documentTitle?: string } };
	};
	'forms.get': { formId: string };
	'forms.setPublishSettings': {
		formId: string;
		body: { updateMask?: string; publishSettings: In_forms_PublishSettings };
	};
	'responses.get': { responseId: string; formId: string };
	'responses.list': {
		pageToken?: string;
		formId: string;
		filter?: string;
		pageSize?: number;
	};
	'watches.create': {
		formId: string;
		body: { watchId?: string; watch: In_forms_Watch };
	};
	'watches.delete': { formId: string; watchId: string };
	'watches.list': { formId: string };
	'watches.renew': {
		formId: string;
		watchId: string;
		body?: Record<string, never>;
	};
};

export type Out_forms_Answer = {
	textAnswers?: Out_forms_TextAnswers | null;
	grade?: Out_forms_Grade | null;
	fileUploadAnswers?: Out_forms_FileUploadAnswers | null;
	questionId?: string | null;
	[key: string]: unknown;
};
export type Out_forms_BatchUpdateFormResponse = {
	form?: Out_forms_Form | null;
	writeControl?: Out_forms_WriteControl | null;
	replies?: Array<Out_forms_Response | null> | null;
	[key: string]: unknown;
};
export type Out_forms_ChoiceQuestion = {
	type?: string | null;
	options?: Array<Out_forms_Option | null> | null;
	shuffle?: boolean | null;
	[key: string]: unknown;
};
export type Out_forms_CloudPubsubTopic = {
	topicName?: string | null;
	[key: string]: unknown;
};
export type Out_forms_CorrectAnswer = {
	value?: string | null;
	[key: string]: unknown;
};
export type Out_forms_CorrectAnswers = {
	answers?: Array<Out_forms_CorrectAnswer | null> | null;
	[key: string]: unknown;
};
export type Out_forms_CreateItemResponse = {
	itemId?: string | null;
	questionId?: Array<string | null> | null;
	[key: string]: unknown;
};
export type Out_forms_DateQuestion = {
	includeYear?: boolean | null;
	includeTime?: boolean | null;
	[key: string]: unknown;
};
export type Out_forms_Empty = { [key: string]: unknown };
export type Out_forms_ExtraMaterial = {
	video?: Out_forms_VideoLink | null;
	link?: Out_forms_TextLink | null;
	[key: string]: unknown;
};
export type Out_forms_Feedback = {
	text?: string | null;
	material?: Array<Out_forms_ExtraMaterial | null> | null;
	[key: string]: unknown;
};
export type Out_forms_FileUploadAnswer = {
	mimeType?: string | null;
	fileName?: string | null;
	fileId?: string | null;
	[key: string]: unknown;
};
export type Out_forms_FileUploadAnswers = {
	answers?: Array<Out_forms_FileUploadAnswer | null> | null;
	[key: string]: unknown;
};
export type Out_forms_FileUploadQuestion = {
	maxFileSize?: string | null;
	types?: Array<string | null> | null;
	folderId?: string | null;
	maxFiles?: number | null;
	[key: string]: unknown;
};
export type Out_forms_Form = {
	formId?: string | null;
	settings?: Out_forms_FormSettings | null;
	publishSettings?: Out_forms_PublishSettings | null;
	revisionId?: string | null;
	responderUri?: string | null;
	items?: Array<Out_forms_Item | null> | null;
	linkedSheetId?: string | null;
	info?: Out_forms_Info | null;
	[key: string]: unknown;
};
export type Out_forms_FormResponse = {
	respondentEmail?: string | null;
	lastSubmittedTime?: string | null;
	totalScore?: number | null;
	answers?: { [key: string]: Out_forms_Answer | null } | null;
	formId?: string | null;
	responseId?: string | null;
	createTime?: string | null;
	[key: string]: unknown;
};
export type Out_forms_FormSettings = {
	quizSettings?: Out_forms_QuizSettings | null;
	emailCollectionType?: string | null;
	[key: string]: unknown;
};
export type Out_forms_Grade = {
	score?: number | null;
	correct?: boolean | null;
	feedback?: Out_forms_Feedback | null;
	[key: string]: unknown;
};
export type Out_forms_Grading = {
	generalFeedback?: Out_forms_Feedback | null;
	pointValue?: number | null;
	whenWrong?: Out_forms_Feedback | null;
	whenRight?: Out_forms_Feedback | null;
	correctAnswers?: Out_forms_CorrectAnswers | null;
	[key: string]: unknown;
};
export type Out_forms_Grid = {
	columns?: Out_forms_ChoiceQuestion | null;
	shuffleQuestions?: boolean | null;
	[key: string]: unknown;
};
export type Out_forms_Image = {
	contentUri?: string | null;
	altText?: string | null;
	properties?: Out_forms_MediaProperties | null;
	sourceUri?: string | null;
	[key: string]: unknown;
};
export type Out_forms_ImageItem = {
	image?: Out_forms_Image | null;
	[key: string]: unknown;
};
export type Out_forms_Info = {
	title?: string | null;
	description?: string | null;
	documentTitle?: string | null;
	[key: string]: unknown;
};
export type Out_forms_Item = {
	description?: string | null;
	videoItem?: Out_forms_VideoItem | null;
	questionItem?: Out_forms_QuestionItem | null;
	imageItem?: Out_forms_ImageItem | null;
	pageBreakItem?: Out_forms_PageBreakItem | null;
	title?: string | null;
	textItem?: Out_forms_TextItem | null;
	itemId?: string | null;
	questionGroupItem?: Out_forms_QuestionGroupItem | null;
	[key: string]: unknown;
};
export type Out_forms_ListFormResponsesResponse = {
	responses?: Array<Out_forms_FormResponse | null> | null;
	nextPageToken?: string | null;
	[key: string]: unknown;
};
export type Out_forms_ListWatchesResponse = {
	watches?: Array<Out_forms_Watch | null> | null;
	[key: string]: unknown;
};
export type Out_forms_MediaProperties = {
	width?: number | null;
	alignment?: string | null;
	[key: string]: unknown;
};
export type Out_forms_Option = {
	goToAction?: string | null;
	value?: string | null;
	isOther?: boolean | null;
	goToSectionId?: string | null;
	image?: Out_forms_Image | null;
	[key: string]: unknown;
};
export type Out_forms_PageBreakItem = { [key: string]: unknown };
export type Out_forms_PublishSettings = {
	publishState?: Out_forms_PublishState | null;
	[key: string]: unknown;
};
export type Out_forms_PublishState = {
	isAcceptingResponses?: boolean | null;
	isPublished?: boolean | null;
	[key: string]: unknown;
};
export type Out_forms_Question = {
	required?: boolean | null;
	textQuestion?: Out_forms_TextQuestion | null;
	ratingQuestion?: Out_forms_RatingQuestion | null;
	rowQuestion?: Out_forms_RowQuestion | null;
	fileUploadQuestion?: Out_forms_FileUploadQuestion | null;
	dateQuestion?: Out_forms_DateQuestion | null;
	timeQuestion?: Out_forms_TimeQuestion | null;
	grading?: Out_forms_Grading | null;
	choiceQuestion?: Out_forms_ChoiceQuestion | null;
	scaleQuestion?: Out_forms_ScaleQuestion | null;
	questionId?: string | null;
	[key: string]: unknown;
};
export type Out_forms_QuestionGroupItem = {
	grid?: Out_forms_Grid | null;
	questions?: Array<Out_forms_Question | null> | null;
	image?: Out_forms_Image | null;
	[key: string]: unknown;
};
export type Out_forms_QuestionItem = {
	question?: Out_forms_Question | null;
	image?: Out_forms_Image | null;
	[key: string]: unknown;
};
export type Out_forms_QuizSettings = {
	isQuiz?: boolean | null;
	[key: string]: unknown;
};
export type Out_forms_RatingQuestion = {
	iconType?: string | null;
	ratingScaleLevel?: number | null;
	[key: string]: unknown;
};
export type Out_forms_Response = {
	createItem?: Out_forms_CreateItemResponse | null;
	[key: string]: unknown;
};
export type Out_forms_RowQuestion = {
	title?: string | null;
	[key: string]: unknown;
};
export type Out_forms_ScaleQuestion = {
	high?: number | null;
	highLabel?: string | null;
	low?: number | null;
	lowLabel?: string | null;
	[key: string]: unknown;
};
export type Out_forms_SetPublishSettingsResponse = {
	publishSettings?: Out_forms_PublishSettings | null;
	formId?: string | null;
	[key: string]: unknown;
};
export type Out_forms_TextAnswer = {
	value?: string | null;
	[key: string]: unknown;
};
export type Out_forms_TextAnswers = {
	answers?: Array<Out_forms_TextAnswer | null> | null;
	[key: string]: unknown;
};
export type Out_forms_TextItem = { [key: string]: unknown };
export type Out_forms_TextLink = {
	displayText?: string | null;
	uri?: string | null;
	[key: string]: unknown;
};
export type Out_forms_TextQuestion = {
	paragraph?: boolean | null;
	[key: string]: unknown;
};
export type Out_forms_TimeQuestion = {
	duration?: boolean | null;
	[key: string]: unknown;
};
export type Out_forms_Video = {
	youtubeUri?: string | null;
	properties?: Out_forms_MediaProperties | null;
	[key: string]: unknown;
};
export type Out_forms_VideoItem = {
	caption?: string | null;
	video?: Out_forms_Video | null;
	[key: string]: unknown;
};
export type Out_forms_VideoLink = {
	youtubeUri?: string | null;
	displayText?: string | null;
	[key: string]: unknown;
};
export type Out_forms_Watch = {
	target?: Out_forms_WatchTarget | null;
	expireTime?: string | null;
	id?: string | null;
	state?: string | null;
	errorType?: string | null;
	createTime?: string | null;
	eventType?: string | null;
	[key: string]: unknown;
};
export type Out_forms_WatchTarget = {
	topic?: Out_forms_CloudPubsubTopic | null;
	[key: string]: unknown;
};
export type Out_forms_WriteControl = {
	requiredRevisionId?: string | null;
	targetRevisionId?: string | null;
	[key: string]: unknown;
};

export type GoogleFormsEndpointOutputs = {
	'forms.batchUpdate': Out_forms_BatchUpdateFormResponse | null;
	'forms.create': Out_forms_Form | null;
	'forms.get': Out_forms_Form | null;
	'forms.setPublishSettings': Out_forms_SetPublishSettingsResponse | null;
	'responses.get': Out_forms_FormResponse | null;
	'responses.list': Out_forms_ListFormResponsesResponse | null;
	'watches.create': Out_forms_Watch | null;
	'watches.delete': Out_forms_Empty;
	'watches.list': Out_forms_ListWatchesResponse | null;
	'watches.renew': Out_forms_Watch | null;
};

export type OperationId = keyof GoogleFormsEndpointInputs;
export {
	inputSchemas as GoogleFormsEndpointInputSchemas,
	outputSchemas as GoogleFormsEndpointOutputSchemas,
} from './schemas';
