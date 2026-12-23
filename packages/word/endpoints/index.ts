import { add as commentsAdd, list as commentsList } from './comments';
import {
	create as documentsCreate,
	deleteBlocks as documentsDeleteBlocks,
	download as documentsDownload,
	exportPdf as documentsExportPdf,
	fillTemplate as documentsFillTemplate,
	insertContent as documentsInsertContent,
	list as documentsList,
	read as documentsRead,
	replaceText as documentsReplaceText,
	updateParagraph as documentsUpdateParagraph,
	upload as documentsUpload,
} from './documents';
import {
	addRows as tablesAddRows,
	deleteRows as tablesDeleteRows,
	updateCell as tablesUpdateCell,
} from './tables';

export const Documents = {
	list: documentsList,
	read: documentsRead,
	create: documentsCreate,
	upload: documentsUpload,
	download: documentsDownload,
	exportPdf: documentsExportPdf,
	replaceText: documentsReplaceText,
	fillTemplate: documentsFillTemplate,
	insertContent: documentsInsertContent,
	updateParagraph: documentsUpdateParagraph,
	deleteBlocks: documentsDeleteBlocks,
};

export const Tables = {
	updateCell: tablesUpdateCell,
	addRows: tablesAddRows,
	deleteRows: tablesDeleteRows,
};

export const Comments = {
	list: commentsList,
	add: commentsAdd,
};

export * from './types';
