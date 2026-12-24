import { generateSpeech, listVoices } from './audio';
import {
	batchEmbedContents,
	countTokens,
	embedContent,
	generateContent,
} from './content';
import { create as createDecision } from './decisions';
import * as files from './files';
import { generateImage } from './images';
import * as interactions from './interactions';
import { getModel, listModels } from './models';
import { generateVideos, getVideosOperation, waitForVideo } from './videos';

export const Content = {
	countTokens,
	embedContent,
	batchEmbedContents,
	generateContent,
};
export const Decisions = { create: createDecision };
export const Interactions = {
	create: interactions.create,
	get: interactions.get,
	cancel: interactions.cancel,
	delete: interactions.deleteInteraction,
};
export const Images = { generateImage };
export const Audio = { generateSpeech, listVoices };
export const Videos = { generateVideos, getVideosOperation, waitForVideo };
export const Files = {
	upload: files.upload,
	list: files.list,
	get: files.get,
	delete: files.deleteFile,
};
export const Models = { listModels, getModel };

export * from './types';
