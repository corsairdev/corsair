import type { z } from 'zod';
import { endpointSchemas } from './catalog';
export const EndpointInputSchemas = {
	'cleanAudio.submit': endpointSchemas['cleanAudio.submit'].input,
	'cleanAudioVideo.submit': endpointSchemas['cleanAudioVideo.submit'].input,
	'cleanAudioVideo.get': endpointSchemas['cleanAudioVideo.get'].input,
	'cleanAudio.get': endpointSchemas['cleanAudio.get'].input,
	'dubbing.submit': endpointSchemas['dubbing.submit'].input,
	'dubbingPro.submit': endpointSchemas['dubbingPro.submit'].input,
	'dubbingPro.get': endpointSchemas['dubbingPro.get'].input,
	'dubbing.get': endpointSchemas['dubbing.get'].input,
	'fabric.submit': endpointSchemas['fabric.submit'].input,
	'fabric.get': endpointSchemas['fabric.get'].input,
	'fabricH3.submit': endpointSchemas['fabricH3.submit'].input,
	'fabricH3.get': endpointSchemas['fabricH3.get'].input,
	'lipsync.submit': endpointSchemas['lipsync.submit'].input,
	'lipsync.get': endpointSchemas['lipsync.get'].input,
	'reframe.submit': endpointSchemas['reframe.submit'].input,
	'reframe.get': endpointSchemas['reframe.get'].input,
	'backgroundRemoval.submit': endpointSchemas['backgroundRemoval.submit'].input,
	'backgroundRemovalFast.submit':
		endpointSchemas['backgroundRemovalFast.submit'].input,
	'backgroundRemovalFast.get':
		endpointSchemas['backgroundRemovalFast.get'].input,
	'backgroundRemovalGreenScreen.submit':
		endpointSchemas['backgroundRemovalGreenScreen.submit'].input,
	'backgroundRemovalGreenScreen.get':
		endpointSchemas['backgroundRemovalGreenScreen.get'].input,
	'backgroundRemoval.get': endpointSchemas['backgroundRemoval.get'].input,
	'media.download': endpointSchemas['media.download'].input,
};
export const EndpointOutputSchemas = {
	'cleanAudio.submit': endpointSchemas['cleanAudio.submit'].output,
	'cleanAudioVideo.submit': endpointSchemas['cleanAudioVideo.submit'].output,
	'cleanAudioVideo.get': endpointSchemas['cleanAudioVideo.get'].output,
	'cleanAudio.get': endpointSchemas['cleanAudio.get'].output,
	'dubbing.submit': endpointSchemas['dubbing.submit'].output,
	'dubbingPro.submit': endpointSchemas['dubbingPro.submit'].output,
	'dubbingPro.get': endpointSchemas['dubbingPro.get'].output,
	'dubbing.get': endpointSchemas['dubbing.get'].output,
	'fabric.submit': endpointSchemas['fabric.submit'].output,
	'fabric.get': endpointSchemas['fabric.get'].output,
	'fabricH3.submit': endpointSchemas['fabricH3.submit'].output,
	'fabricH3.get': endpointSchemas['fabricH3.get'].output,
	'lipsync.submit': endpointSchemas['lipsync.submit'].output,
	'lipsync.get': endpointSchemas['lipsync.get'].output,
	'reframe.submit': endpointSchemas['reframe.submit'].output,
	'reframe.get': endpointSchemas['reframe.get'].output,
	'backgroundRemoval.submit':
		endpointSchemas['backgroundRemoval.submit'].output,
	'backgroundRemovalFast.submit':
		endpointSchemas['backgroundRemovalFast.submit'].output,
	'backgroundRemovalFast.get':
		endpointSchemas['backgroundRemovalFast.get'].output,
	'backgroundRemovalGreenScreen.submit':
		endpointSchemas['backgroundRemovalGreenScreen.submit'].output,
	'backgroundRemovalGreenScreen.get':
		endpointSchemas['backgroundRemovalGreenScreen.get'].output,
	'backgroundRemoval.get': endpointSchemas['backgroundRemoval.get'].output,
	'media.download': endpointSchemas['media.download'].output,
};
export type VeedOperationId = keyof typeof EndpointInputSchemas;
export type VeedEndpointInputs = {
	[K in VeedOperationId]: z.input<(typeof EndpointInputSchemas)[K]>;
};
export type VeedEndpointOutputs = {
	[K in VeedOperationId]: z.output<(typeof EndpointOutputSchemas)[K]>;
};
