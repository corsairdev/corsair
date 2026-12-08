// Generated from Daily's OpenAPI spec (https://docs.daily.co/openapi.json,
// fetched 2026-12-08); daily-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every field optional and nullable and keep unknown fields, matching how
// the zod output schemas parse. Regenerate rather than edit.

export type DailyJsonValue =
	| null
	| boolean
	| number
	| string
	| DailyJsonValue[]
	| { [key: string]: DailyJsonValue | undefined };

export const DAILY_OPERATION_IDS = [
	'dialIn.updatePinlessCall',
	'dialInConfigs.create',
	'dialInConfigs.delete',
	'dialInConfigs.get',
	'dialInConfigs.list',
	'dialInConfigs.update',
	'dialOut.sendDtmf',
	'dialOut.start',
	'dialOut.stop',
	'domain.get',
	'domain.update',
	'jobs.delete',
	'jobs.get',
	'jobs.getAccessLink',
	'jobs.list',
	'jobs.submit',
	'liveStreams.addDestinations',
	'liveStreams.removeDestinations',
	'liveStreams.start',
	'liveStreams.stop',
	'liveStreams.update',
	'logs.list',
	'logs.listApiRequests',
	'meetingTokens.create',
	'meetingTokens.get',
	'meetings.get',
	'meetings.list',
	'meetings.listParticipants',
	'participants.eject',
	'participants.list',
	'participants.updatePermissions',
	'phoneNumbers.buy',
	'phoneNumbers.list',
	'phoneNumbers.listAvailable',
	'phoneNumbers.release',
	'presence.list',
	'recordings.delete',
	'recordings.get',
	'recordings.getAccessLink',
	'recordings.list',
	'recordings.start',
	'recordings.stop',
	'recordings.testOciBucket',
	'recordings.update',
	'rooms.create',
	'rooms.createMany',
	'rooms.delete',
	'rooms.deleteMany',
	'rooms.get',
	'rooms.list',
	'rooms.sendMessage',
	'rooms.update',
	'sessions.getData',
	'sessions.setData',
	'sipCalls.refer',
	'sipCalls.transfer',
	'sipClients.create',
	'sipClients.delete',
	'sipClients.get',
	'sipClients.list',
	'sipClients.rotate',
	'sipTrunks.create',
	'sipTrunks.delete',
	'sipTrunks.get',
	'sipTrunks.list',
	'sipTrunks.update',
	'transcripts.delete',
	'transcripts.get',
	'transcripts.getAccessLink',
	'transcripts.list',
	'transcripts.start',
	'transcripts.stop',
	'transcripts.update',
	'webhooks.create',
	'webhooks.delete',
	'webhooks.get',
	'webhooks.list',
	'webhooks.update',
] as const;

export type DailyOperationId = (typeof DAILY_OPERATION_IDS)[number];

export type DailyDailyStreamingActiveParticipantLayoutConfigInput = {
	preset: 'active-participant';
};

export type DailyDailyStreamingCustomLayoutConfigInput = {
	preset: 'custom';
	composition_id: string;
	composition_params?: { [key: string]: boolean | number | string };
	session_assets?: { [key: string]: string };
};

export type DailyDailyStreamingDefaultLayoutConfigInput = {
	preset: 'default';
	max_cam_streams?: number;
};

export type DailyDailyStreamingEndpointInput = {
	endpoint: string;
};

export type DailyDailyStreamingLayoutConfigInput =
	| DailyDailyStreamingDefaultLayoutConfigInput
	| DailyDailyStreamingSingleParticipantLayoutConfigInput
	| DailyDailyStreamingActiveParticipantLayoutConfigInput
	| DailyDailyStreamingPortraitLayoutConfigInput
	| DailyDailyStreamingCustomLayoutConfigInput;

export type DailyDailyStreamingPortraitLayoutConfigInput = {
	preset: 'portrait';
	variant?: DailyDailyStreamingPortraitLayoutVariantInput;
	max_cam_streams?: number;
};

export type DailyDailyStreamingPortraitLayoutVariantInput =
	| 'vertical'
	| 'inset';

export type DailyDailyStreamingSingleParticipantLayoutConfigInput = {
	preset: 'single-participant';
	session_id: string;
};

/** Options to use when `auto_start_transcription` is true. See [`startTranscription()`](/products/daily-js/instance-methods/start-transcription) for available options. */
export type DailyAutoTranscriptionSettingsInput = Record<
	string,
	DailyJsonValue
>;

/** Disable the fall back behavior of rtmp_geo. When rtmp_geo is set, we first try to connect to a media server in desired region. If a media server is not available in the desired region, we fall back to default region based on SFU's region. This property disables this automatic fall back. When… */
export type DailyDisableRtmpGeoFallbackInput = boolean;

/** Configures a domain or room to use [Daily Adaptive Bitrate](/guides/building-additional-features/daily-adaptive-bitrate). When enabled, along with configuring the client to [`allowAdaptiveLayers`](/products/daily-js/instance-methods/update-send-settings#sendsettings), the Daily client will… */
export type DailyEnableAdaptiveSimulcastInput = boolean;

/** Configures a room to use multiple SFUs for a call's media. This feature enables calls to scale to large sizes and to reduce latency between participants. It is recommended specifically for interactive live streaming. See our [guide for interactive live… */
export type DailyEnableMeshSfuInput = boolean;

/** Configures a domain or room to use [Daily Adaptive Bitrate](/guides/building-additional-features/daily-adaptive-bitrate). When enabled, along with configuring the client to [`allowAdaptiveLayers`](/products/daily-js/instance-methods/update-send-settings#sendsettings), the Daily client will… */
export type DailyEnableMultipartyAdaptiveSimulcastInput = boolean;

/** Reduces the volume of log messages. This feature should be enabled when there are more than 200 participants in a meeting to help improve performance. See our [guides for supporting large experiences](/guides/scaling-calls) for additional instruction. */
export type DailyEnableTerseLoggingInput = boolean;

/** Live transcriptions generated can be saved as WebVTT. This flag controls if transcription started with [`startTranscription()`](/products/daily-js/instance-methods/start-transcription) should be saved or not. */
export type DailyEnableTranscriptionStorageInput = boolean;

/** Configures a domain or room to disallow multiple participants from having the same `user_id`. This feature can be enabled to prevent users from "sharing" meeting tokens. When enabled, a participant joining or reconnecting to a meeting will cause existing participants with the same user_id to be… */
export type DailyEnforceUniqueUserIdsInput = boolean;

/** Daily uses signaling servers to manage all of the participants in a given call session. In an SFU/server mode call, the server will send and receive all audio and video from each participant. In a peer-to-peer call, each participant sends media directly to and from each other peer, but a… */
export type DailyGeoInput = string | null;

/** Specifies the initial default permissions for a non-[meeting-owner](/guides/configurations-and-settings/controlling-who-joins-a-meeting#meeting-owner-privileges) participant joining a call. Each permission (i.e. each of the properties listed below) can be configured in the meeting token, the… */
export type DailyPermissionsInput = {
	/** Whether the participant appears as "present" in the call, i.e. whether they appear in [`participants()`](/products/daily-js/instance-methods/participants). */
	hasPresence?: boolean;
	/** Which types of media a participant should be permitted to send. Can be: - An Array containing any of `'video'`, `'audio'`, `'screenVideo'`, and `'screenAudio'` - `true` (meaning "all") - `false` (meaning "none") */
	canSend?: boolean | Array<string>;
	/** Which media the participant should be permitted to receive. [See here for `canReceive` object format](/products/daily-js/instance-methods/participants#permissionscanreceive-properties). */
	canReceive?: Record<string, DailyJsonValue>;
	/** Which admin tasks a participant is permitted to do. Can be: - An array containing any of `'participants'`, `'streaming'`, or `'transcription'` - `true` (meaning "all") - `false` (meaning "none") */
	canAdmin?: boolean | Array<string>;
};

/** **Deprecated:** Use [domain dial-in config](/rest-api/domainDialinConfig) instead. Dialin with a [PIN code](/guides/products/dial-in-dial-out/dialin-pin). This works with both the Global phone numbers and any number that you purchased. When a call comes into one of the phone numbers, the dialer… */
export type DailyPinDialinInput = Array<{
	/** Associate a purchased phone number to the dial-in with PIN workflow. Must be in E.164 format (e.g. "+18058700061"). */
	phone_number?: string;
	/** An identifier or name to associate to the workflow. */
	name_prefix?: string;
	ivr_greeting?: {
		/** message to "Say" when user call the phone_number. */
		message?: string;
	};
}>;

/** **Deprecated:** Use [domain dial-in config](/rest-api/domainDialinConfig) instead. [SIP Interconnect and Pinless Dialin](/guides/products/dial-in-dial-out/dialin-pinless#provisioning-sip-interconnect-and-pinless-dialin-workflow),i.e., without entering a PIN code when dialling a phone number or… */
export type DailyPinlessDialinInput = Array<{
	/** Associate a purchased phone number to the Pinless dial-in workflow. Must be in E.164 format (e.g. "+18058700061"). */
	phone_number?: string;
	/** The webhook URL to trigger when an incoming call arrives. Typically, you will need to spin-up a Daily meeting room and patch the incoming call to the room. Read more in the [pinless/sip interconnect guide](/guides/products/dial-in-dial-out/dialin-pinless#incoming-call-triggers-the-webhook). */
	room_creation_api?: string;
	/** An identifier or name to associate to the workflow. */
	name_prefix?: string;
	/** This is not a settable value, Daily returns the `sip_uri` in cases where you want to directly send the call to the SIP URI instead of the phone_number. If you dial in to the `phone_number` or this `sip_uri`, the [webhook will be… */
	sip_uri?: string;
	/** URL of the MP3 file to be played as hold music while the room is being created. The URL must be publicly accessible, and the file must be in MP3 format with a duration of less than 60 seconds. */
	hold_music_url?: string;
	timeout_config?: {
		/** message to say if room could not be created within timeout of the hold_music. default message is "there are no available agents to service your call". */
		message?: string;
	};
}>;

export type DailyPropertiesInput = {
	/** The room for which this token is valid. If `room_name` isn't set, the token is valid for all rooms in your domain. *You should always set `room_name` if you are using this token to control access to a meeting. */
	room_name?: string;
	/** Kick this user out of the meeting at the time this meeting token expires. If either this property or `eject_after_elapsed` are set for the token, the room's `eject` properties are overridden. _See an example in our [advanced security… */
	eject_at_token_exp?: boolean;
	/** Kick this user out of the meeting this many seconds after they join the meeting. If either this property or `eject_at_token_exp` are set for the token, the room's `eject` properties are overridden. _See an example in our [advanced security… */
	eject_after_elapsed?: number;
	/** "Not before". This is a [unix timestamp](https://stackoverflow.com/questions/20822821/what-is-a-unix-timestamp-and-why-use-it) (seconds since the epoch.) Users cannot join a meeting in with this token before this time. */
	nbf?: number;
	/** "Expires". This is a unix timestamp (seconds since the epoch.) Users cannot join a meeting with this token after this time. Daily strongly recommends adding an `exp` value to all meeting tokens. Learn more in our Daily blog post: [Add advanced security to video chats with the Daily… */
	exp?: number;
	/** The user has [meeting owner privileges](/docs/guides/privacy-and-security/controlling-who-joins-a-meeting#meeting-owner-privileges). For example, this user can send video, audio, and screenshare, and can perform administrative actions like muting other participants. */
	is_owner?: boolean;
	/** The user's name in this meeting. The name displays in the user interface when the user is muted or has turned off the camera, and in the chat window. This username is also saved in the meeting events log (meeting events are retrievable using the [analytics](/products/rest-api/meetings) API methods.) */
	user_name?: string;
	/** The user's ID for this meeting session. During a session, this ID is retrievable in the [`participants()`](/products/daily-js/instance-methods/participants) method and [related participant events](/products/daily-js/events/participant-events). Either during or after a session concludes, this ID… */
	user_id?: string;
	/** Sets whether or not the user is allowed to screen share. This setting applies for the duration of the meeting. If you're looking to dynamically control whether a user can screen share during a meeting, then use the [`permissions`](/products/rest-api/meeting-tokens/config#permissions) token property. */
	enable_screenshare?: boolean;
	/** Disable the default behavior of automatically turning on a participant's camera on a direct `join()` (i.e. without `startCamera()` first). */
	start_video_off?: boolean;
	/** Disable the default behavior of automatically turning on a participant's microphone on a direct `join()` (i.e. without `startCamera()` first). */
	start_audio_off?: boolean;
	/** Jump to [recording docs](/products/rest-api/recordings). */
	enable_recording?:
		| 'cloud'
		| 'cloud-audio-only'
		| 'local'
		| 'raw-tracks'
		| Array<'cloud' | 'cloud-audio-only' | 'local' | 'raw-tracks'>;
	/** Determines whether the participant using the meeting token enters a waiting room with a camera, mic, and browser check before joining a call. If this property is also set in the room or domain's configuration, the meeting token's configuration will take priority. ⚠️ You must be using [Daily… */
	enable_prejoin_ui?: boolean;
	/** Sets whether the participant sees a closed captions button in their Daily Prebuilt call tray. When the closed caption button is clicked, closed captions are displayed locally. When set to `true`, a closed captions button appears in the call tray. When set to `false`, the closed captions button… */
	enable_live_captions_ui?: boolean;
	/** Determines whether the participant using the meeting token can see the Recording button in Daily Prebuilt's UI, which can be found in the video call tray. If this value is `false`, the button will not be included in the tray. If it's `true`, the Recording button will be displayed. This option is… */
	enable_recording_ui?: boolean;
	enable_terse_logging?: DailyEnableTerseLoggingInput;
	/** Requires the `enable_knocking` property to be set on the room. By default, if a user joins a room with `enable_knocking` set, and with a token, they will bypass the waiting screen and join the room directly. If this property is set to `true`, the user will be required to request access, and the… */
	knocking?: boolean;
	/** Start cloud recording when the user joins the room. This can be used to always record and archive meetings, for example in a customer support context. Note: This requires the `enable_recording` property of the room or token to be set to `cloud`. If you want to automatically record calls with… */
	start_cloud_recording?: boolean;
	/** Options for use when `start_cloud_recording` is `true`. See [`startRecording`](/products/daily-js/instance-methods/start-recording) for available options. ⚠️ Specifying too many options may cause the token size to be very large. It is recommended to use token less than 2048 characters. For… */
	start_cloud_recording_opts?: Record<string, DailyJsonValue>;
	/** Start transcription when an owner joins the room. This property can be used to always transcribe meetings once an owner joins. */
	auto_start_transcription?: boolean;
	/** (For meetings that open in a separate browser tab.) When a user leaves a meeting using the button in the in-call menu bar, the browser tab closes. This can be a good way, especially on mobile, for users to be returned to a previous website flow after a call. */
	close_tab_on_exit?: boolean;
	/** (For meetings that open in a separate browser tab.) When a user leaves a meeting using the button in the in-call menu bar, the browser loads this URL. A query string that includes a parameter of the form `recent-call=<domain>/<room>` is appended to the URL. On mobile, you can redirect to a deep… */
	redirect_on_meeting_exit?: string;
	/** The default language of the [Daily prebuilt video call UI](/products/prebuilt), for this room. Setting the language at the token level will override any room or domain-level language settings you have. `*` Norwegian `"no"` and Russian `"ru"` are only available in the new Daily Prebuilt. See… */
	lang?:
		| 'da'
		| 'de'
		| 'en'
		| 'es'
		| 'fi'
		| 'fr'
		| 'it'
		| 'jp'
		| 'ka'
		| 'nl'
		| 'no'
		| 'pt'
		| 'pt-BR'
		| 'pl'
		| 'ru'
		| 'sv'
		| 'tr'
		| 'user';
	permissions?: DailyPermissionsInput;
};

/** Configures an S3 bucket in which to store recordings. See the [S3 bucket guide](/guides/products/live-streaming-recording/storing-recordings-in-a-custom-s3-bucket) for more information. Properties: Supports both Amazon S3 and OCI Object Storage; select with `storage_provider`. See the [custom… */
export type DailyRecordingsBucketInput = {
	/** Which storage provider the bucket belongs to. Defaults to `aws` when omitted, so existing configurations are unaffected. Set to `oci` to store recordings in an Oracle Cloud Infrastructure Object Storage bucket — see the [custom OCI storage… */
	storage_provider?: 'aws' | 'oci';
	/** The name of the Amazon S3 bucket to use for recording storage. */
	bucket_name?: string;
	/** The region which the specified S3 bucket is located in. When `storage_provider` is `oci` this must be an OCI region such as `us-ashburn-1`, not an AWS region. */
	bucket_region?: string;
	/** **OCI only.** Your OCI Object Storage namespace. Required when `storage_provider` is `oci`, and rejected when it is `aws`. Find it in the OCI Console under Tenancy details. */
	namespace?: string;
	/** **AWS only.** The Amazon Resource Name (ARN) of the role Daily should assume when storing the recording in the specified bucket. Required when `storage_provider` is `aws`, and rejected when it is `oci`. */
	assume_role_arn?: string;
	/** Controls whether the recording will be accessible using Daily's API. */
	allow_api_access?: boolean;
	/** Specifies which [`Content-Disposition`](https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Content-Disposition) response header the recording link retrieved from the [access-link](/products/rest-api/recordings/get-recording-link) REST API endpoint will have. If… */
	allow_streaming_from_bucket?: boolean;
};

/** Cloud recordings are stored in either Daily's S3 bucket or the customer's own S3 bucket. By default recordings are stored as `{domain_name}/{room_name}/{epoch_time}`. Sometimes, the use case may call for custom recording file names to be used (for example, if you'd like to enforce the presence… */
export type DailyRecordingsTemplateInput = string | null;

export type DailyRoomPropertiesInput = {
	/** "Not before". This is a [unix timestamp](https://stackoverflow.com/questions/20822821/what-is-a-unix-timestamp-and-why-use-it) (seconds since the epoch.) Users cannot join a meeting in this room before this time. */
	nbf?: number;
	/** "Expires". This is a unix timestamp (seconds since the epoch.) Users cannot join a meeting in this room after this time. More resources: - [Add advanced security to video chats with the Daily API](https://www.daily.co/blog/add-advanced-security-features-to-video-chats-with-the-daily-api/) */
	exp?: number;
	/** How many people are allowed in a room at the same time. ⚠️ [Contact us](https://www.daily.co/contact) if you need to set the limit above 200. */
	max_participants?: number;
	/** Determines if [Daily Prebuilt](/guides/products/prebuilt) displays the People UI. When set to true, a People button in the call tray reveals a People tab in the call sidebar. The tab lists all participants, and next to each name indicates audio status and an option to pin the participant. When… */
	enable_people_ui?: boolean;
	/** Determines if [Daily Prebuilt](/guides/products/prebuilt) displays CPU warning notifications. When set to true, snackbar notifications appear when high CPU usage is detected. When set to false, these notifications are hidden. ⚠️ This flag only applies to Daily Prebuilt. It has no effect when… */
	enable_cpu_warning_notifications?: boolean;
	/** Sets whether the room can use [Daily Prebuilt](https://www.daily.co/prebuilt)'s Picture in Picture controls. When set to `true`, an additional button will be available in Daily Prebuilt's UI to toggle the Picture in Picture feature. ⚠️ This flag only applies to Daily Prebuilt. It has no effect… */
	enable_pip_ui?: boolean;
	/** Determines if [Daily Prebuilt](https://www.daily.co/prebuilt) displays the Emoji Reactions UI. When set to `true`, a Reactions button appears in the call tray. This button allows users to select and send a reaction into the call. When set to `false`, the Reactions button is hidden and the… */
	enable_emoji_reactions?: boolean;
	/** Sets whether the participants in the room can use [Daily Prebuilt](https://www.daily.co/prebuilt)'s hand raising controls. When set to `true`, an additional button will be available in Daily Prebuilt's UI to toggle a hand raise. ⚠️ This flag only applies to Daily Prebuilt. It has no effect when… */
	enable_hand_raising?: boolean;
	/** Determines whether participants enter a waiting room with a camera, mic, and browser check before joining a call. ⚠️ You must be using [Daily Prebuilt](https://daily.co/prebuilt) to use `enable_prejoin_ui`. */
	enable_prejoin_ui?: boolean;
	/** Sets whether participants in a room see a closed captions button in their Daily Prebuilt call tray. When the closed caption button is clicked, closed captions are displayed locally. When set to `true`, a closed captions button appears in the call tray. When set to `false`, the closed captions… */
	enable_live_captions_ui?: boolean;
	/** Determines whether the network button, and the network panel it reveals on click, appears in this room. ⚠️ You must be using [Daily Prebuilt](https://daily.co/prebuilt) to use `enable_network_ui`. */
	enable_network_ui?: boolean;
	/** Determines whether Daily Prebuilt displays noise cancellation controls. When set to `true`, a participant can enable microphone noise cancellation during a Daily Prebuilt call. ⚠️ This flag only applies to [Daily Prebuilt](https://daily.co/prebuilt). It has no effect when building custom video… */
	enable_noise_cancellation_ui?: boolean;
	/** Sets whether [Daily Prebuilt](https://www.daily.co/prebuilt)’s breakout rooms feature is enabled. When set to `true`, an owner in a Prebuilt call can create breakout rooms to divide participants into smaller, private groups. ⚠️ You must be using [Daily… */
	enable_breakout_rooms?: boolean;
	/** Turns on a lobby experience for private rooms. A participant without a corresponding [meeting token](/products/rest-api/meeting-tokens/config) can request to be admitted to the meeting with a "knock", and wait for the meeting owner to admit them. */
	enable_knocking?: boolean;
	/** Sets whether users in a room can screen share during a session. This property cannot be changed after a session starts. For dynamic control over permissions, use the [`updateParticipant()`](/reference/daily-js/instance-methods/update-participant#param-update-permissions) method to control user… */
	enable_screenshare?: boolean;
	/** Determines whether Daily Prebuilt displays background blur controls. When set to `true`, a participant can enable blur during a Daily Prebuilt call. ⚠️ This flag only applies to Daily Prebuilt. It has no effect when building custom video applications with the Daily call object. */
	enable_video_processing_ui?: boolean;
	/** This property is one of [multiple ways to add chat to Daily video calls](https://www.daily.co/blog/three-ways-to-add-chat-to-your-video-calls-with-the-daily-api/). */
	enable_chat?: boolean;
	/** When enabled, newly joined participants in Prebuilt calls will request chat history from remote peers, in order to view chat messages from before they joined. */
	enable_shared_chat_history?: boolean;
	/** Disable the default behavior of automatically turning on a participant's camera on a direct `join()` (i.e. without `startCamera()` first). */
	start_video_off?: boolean;
	/** Disable the default behavior of automatically turning on a participant's microphone on a direct `join()` (i.e. without `startCamera()` first). */
	start_audio_off?: boolean;
	/** Jump to [recording docs](/products/rest-api/recordings). */
	enable_recording?:
		| (
				| 'cloud'
				| 'cloud-audio-only'
				| 'local'
				| 'raw-tracks'
				| Array<'cloud' | 'cloud-audio-only' | 'local' | 'raw-tracks'>
				| null
		  )
		| null;
	/** Enable gapless transcoded audio for `raw-tracks` recordings. When set, each participant's audio track is decoded, gaps (muted mic, idle periods, packet loss) are filled with silence, and the track is re-encoded as a continuous file. Affects audio tracks only; video tracks still record as… */
	enable_raw_tracks_transcoded_audio?:
		| 'aac'
		| 'wav'
		| 'wav-48k'
		| 'wav-48k-stereo'
		| 'wav-48k-mono'
		| 'wav-44k1'
		| 'wav-44k1-stereo'
		| 'wav-44k1-mono'
		| '';
	/** If there's a meeting going on at room `exp` time, end the meeting by kicking everyone out. This behavior can be overridden by setting `eject` properties of a [meeting token](/products/rest-api/meeting-tokens). */
	eject_at_room_exp?: boolean;
	/** Eject a meeting participant this many seconds after the participant joins the meeting. You can use this is a default length limit to prevent long meetings. This can be overridden by setting `eject` properties of a [meeting token](/products/rest-api/meeting-tokens). */
	eject_after_elapsed?: number;
	/** Property that gives end users a richer chat experience. This includes: * Emoji reactions to chat messages * Emoji picker in the chat input form * Ability to send a Giphy chat message ⚠️ This flag only applies to Daily Prebuilt. It has no effect when building custom video applications with the… */
	enable_advanced_chat?: boolean;
	/** When enabled, non-owner users join a meeting with a hidden presence, meaning they won't appear as a named participant in the meeting and have no [participant events](/reference/daily-js/events/participant-events) associated to them. Additionally, these participants can _only_ receive media… */
	enable_hidden_participants?: boolean;
	enable_mesh_sfu?: DailyEnableMeshSfuInput;
	sfu_switchover?: DailySfuSwitchoverInput;
	enable_adaptive_simulcast?: DailyEnableAdaptiveSimulcastInput;
	enable_multiparty_adaptive_simulcast?: DailyEnableMultipartyAdaptiveSimulcastInput;
	enforce_unique_user_ids?: DailyEnforceUniqueUserIdsInput;
	/** Enables Daily Prebuilt to support group calls of over 1,000 participants. When set to true, Daily Prebuilt will: - Automatically mute the local user on joining - Update grid view to show a maximum of 12 users in the grid at a time - Allow only 16 users to be unmuted at the same time. When more… */
	experimental_optimize_large_calls?: boolean;
	/** The default language of the [Daily prebuilt video call UI](/guides/products/prebuilt#daily-prebuilt-ui), for this room. Setting the language at the room level will override any domain-level language settings you have. `*` Norwegian `"no"` and Russian `"ru"` are only available in the new Daily… */
	lang?:
		| 'da'
		| 'de'
		| 'en'
		| 'es'
		| 'fi'
		| 'fr'
		| 'it'
		| 'jp'
		| 'ka'
		| 'nl'
		| 'no'
		| 'pt'
		| 'pt-BR'
		| 'pl'
		| 'ru'
		| 'sv'
		| 'tr'
		| 'user';
	/** Sets a URL that will receive a webhook when a user joins a room. Default is NULL. Character limit for webhook URL is 255. ⚠️ In place of the `meeting_join_hook`, we recommend setting up a [webhook](/products/rest-api/webhooks) and listening for the… */
	meeting_join_hook?: string;
	geo?: DailyGeoInput;
	rtmp_geo?: DailyRtmpGeoInput;
	disable_rtmp_geo_fallback?: DailyDisableRtmpGeoFallbackInput;
	recordings_bucket?: DailyRecordingsBucketInput;
	enable_terse_logging?: DailyEnableTerseLoggingInput;
	auto_transcription_settings?: DailyAutoTranscriptionSettingsInput;
	enable_transcription_storage?: DailyEnableTranscriptionStorageInput;
	transcription_bucket?: DailyTranscriptionBucketInput;
	recordings_template?: DailyRecordingsTemplateInput;
	transcription_template?: DailyTranscriptionTemplateInput;
	/** Allow [dial-out](/products/daily-js/instance-methods/start-dial-out) API from the room. */
	enable_dialout?: boolean;
	/** Allow configuring [dial-out](/products/daily-js/instance-methods/start-dial-out) behaviour. */
	dialout_config?: {
		/** Setting this to true allows starting the room and initiating the dial-out even though there is no user present in the room. By default, initiating a [dial-out](/products/rest-api/rooms/dialout/start) via the REST API fails when the corresponding room is empty (without any participant). */
		allow_room_start?: boolean;
		/** The region where SFU is selected to start the room. default is taken from [`room geo`](/products/rest-api/rooms/config#geo) else from [`domain geo`](/products/rest-api/your-domain/config#geo) and if both are not defined `us-west-2` is take as default. */
		dialout_geo?: string;
		/** Number of seconds where dial-out user can be alone in the room. dial-out user can start the room and can remain in the room alone waiting for other participant for this duration, also when all the web users leave the room, room is automatically closed, this property allows dial-out user to… */
		max_idle_timeout_sec?: number;
		/** Number of seconds the dial-out participant stays in the room after the other participants have left. Has no default: when unset, `max_idle_timeout_sec` applies to both waits, which is the behaviour from before this property existed. `max_idle_timeout_sec` controls how long the participant waits… */
		max_idle_timeout_post_conversation_sec?: number;
	};
	/** An array of stream endpoint configuration objects, which allows configurations to be pre-defined without having to pass them into [`startLiveStreaming()`](/products/daily-js/instance-methods/start-live-streaming) at runtime. For example, an RTMP endpoint can be set up for YouTube as a… */
	streaming_endpoints?: Array<{
		/** Used by the `startLiveStreaming()` API to reference which stream configuration to start. */
		name?: string;
		/** Whether the streaming endpoint is `rtmp` or `hls`. */
		type?: string;
		hls_config?: {
			storage?: {
				/** The `s3Key` path prefix for where to store the recordings. Therefore, the final final master.m3u8 path template is `<bucket_name>/<path>/<mtgSessionId>/master.m3u8`, i.e. `hls_config['storage']['bucket_name']/hls_config['storage']['path']/<mtgSessionId>/master.m3u8`. */
				path?: string;
				/** `path_template` is made up of a replacement string with prefixes, suffixes, or both. `path_template` without replacement string is also valid. The currently supported replacements are: - `epoch_time`: The epoch time in seconds (optional) - `domain_name`: Your Daily domain (optional) -… */
				path_template?: string;
				bucket_name?: string;
				bucket_region?: string;
				assume_role_arn?: string;
			};
			/** If `true`, the live stream will be saved as a recording after streaming has ended. If `false`, the stream is available only until the streaming is live. */
			save_hls_recording?: boolean;
			/** An optional array of variants to generate for HLS. For most use cases this property can be omitted as Daily uses sensible defaults. The array defines the resolution, FPS, and bitrate for each variant. The following limitations apply: - There can be a maximum of one variant with 1080p resolution.… */
			variants?: Array<{
				/** Output width. Min: `32`. Max: `1920`. */
				width?: number;
				/** Output height. Min: `32`. Max: `1920`. For portrait mode, the height can be greater than the width. */
				height?: number;
				/** Output FPS. Min: `1`. Max: `30`. */
				fps?: number;
				/** Bitrate in kilobits per second (kbps). Min: `100`. Max: `5000`. */
				bitrate?: number;
				/** Whether this variant is iframe-only. One iframe is generated for each segment. If `true`, the `fps` property is ignored. */
				iframe_only?: boolean;
			}>;
		};
		rtmp_config?: {
			url?: string;
		};
	}> | null;
	permissions?: DailyPermissionsInput;
	/** Configures SIP dial-in for the room. When set, Daily provisions a SIP endpoint and returns a `sip_uri` you can use to route inbound SIP calls into the room. */
	sip?: {
		/** The display name shown for SIP participants when they join the room. */
		display_name: string;
		/** Must be `"dial-in"`. */
		sip_mode: 'dial-in';
		/** Whether to enable video for SIP dial-in participants. Defaults to `false` (audio-only). */
		video?: boolean;
		video_settings?: DailySipVideoSettingsInput;
		/** Number of SIP endpoints to provision for this room, allowing multiple simultaneous SIP dial-in connections. */
		num_endpoints?: number;
		/** Preferred audio and video codecs for the SIP connection. */
		codecs?: {
			/** Preferred audio codecs in priority order. */
			audio?: Array<'OPUS' | 'G722' | 'PCMU' | 'PCMA'>;
			/** Preferred video codecs in priority order. Only relevant when `video: true`. */
			video?: Array<'H264' | 'VP8'>;
		};
		/** The SIP provider for dial-in to this room. `"daily"` uses the Daily SIP provider, the recommended choice for SIP, and gives an endpoint like `my-room.0@<your-domain>.sip-us.daily.co`. `"signalwire"` (the default) gives an endpoint like `my-room.0@daily-<id>-app.dapp.signalwire.com`. This setting… */
		provider?: 'signalwire' | 'daily';
		/** The `user_id` to give the SIP dial-in participant. Can't be used with `num_endpoints > 1`, since each participant needs its own `user_id`. */
		user_id?: string;
		/** Sets which media the SIP dial-in participant can receive. */
		permissions?: {
			/** Which media the participant should be permitted to receive. [See here for `canReceive` object format](/reference/rest-api/meeting-tokens/create-meeting-token#body-properties-permissions). */
			canReceive: Record<string, DailyJsonValue>;
		};
	};
};

/** Used to select the region where an RTMP stream should originate. In cases where RTMP streaming services aren't available in the desired region, we'll attempt to fall back to the default region based on the SFU being used for the meeting. Available regions: - `"us-west-2"` (Oregon) -… */
export type DailyRtmpGeoInput = string | null;

/** Dictates the participant count after which room topology automatically switches from Peer-to-Peer (P2P) to Selective Forwarding Unit (SFU) mode, or vice versa. For example, if `sfu_switchover` is set to `2` and the current network topology is P2P, the topology will switch to SFU mode when the… */
export type DailySfuSwitchoverInput = number;

/** What the SIP participant sees and hears. Pick a preset, then narrow it with participant references. A participant reference is a participant's `user_id` or session id; the `user_id` is matched first, so it survives a rejoin and may name a participant who has not joined yet. The SIP participant… */
export type DailySipVideoLayoutInput = {
	/** `sip-active`: the most recently active cameras, current speaker large. `sip-grid`: cameras in `participants.video` order, in a grid. `sip-single`: one participant's video and audio. `sip-portrait`: a 720x1280 composition unless `width` (up to 720) or `height` (up to 1280) is given, two cameras… */
	preset: 'sip-active' | 'sip-grid' | 'sip-single' | 'sip-portrait';
	/** Cameras to composite. `sip-active` and `sip-grid`: 1 to 4, default 4. `sip-portrait`: 1 to 2, default 2, and must be 2 with `insetParticipant`. Not allowed with `sip-single`. */
	maxCamStreams?: number;
	/** Who to include. Not allowed with `sip-single`. Entries are `*` (everyone), `owners`, or participant references, in order. */
	participants?: {
		/** Cameras, up to 50 entries. Default `["*"]`; `sip-portrait` defaults to `["owners", "*"]`. */
		video?: Array<string>;
		/** Audio sources, up to 50 entries. Default `["*"]`. */
		audio?: Array<string>;
	};
	/** `sip-single` only, required. The participant whose video is sent; also the audio source unless `audioParticipant` is set. */
	videoParticipant?: string;
	/** `sip-single` only. The participant whose audio is sent instead of `videoParticipant`'s. */
	audioParticipant?: string;
	/** `sip-portrait` only. `vertical` stacks up to two cameras; `inset` shows one camera full-frame with the other in a small tile. */
	variant?: 'vertical' | 'inset';
	/** `sip-portrait` with `variant: "inset"` only. Pins a participant full-frame. Unpinned, the main slot follows the most recent speaker. */
	mainParticipant?: string;
	/** `sip-portrait` with `variant: "inset"` only. Pins a participant to the small tile; must differ from `mainParticipant`. Unpinned, the tile shows the first participant `participants.video` selects. */
	insetParticipant?: string;
};

/** Video settings for the SIP participant. Only applicable when `video` is `true`. */
export type DailySipVideoSettingsInput = {
	/** Video width in pixels. Default and maximum: 1280, or 720 with `sip-portrait`. */
	width?: number;
	/** Video height in pixels. Default and maximum: 720, or 1280 with `sip-portrait`. */
	height?: number;
	/** Video frame rate. Default: 15. Maximum: 30. */
	fps?: number;
	/** Video bitrate in kbps. Default: 900. Maximum: 1000. */
	videoBitrate?: number;
	layout?: DailySipVideoLayoutInput;
};

/** Configures an S3 bucket in which to store transcriptions. See the [S3 bucket guide](/guides/products/live-streaming-recording/storing-recordings-in-a-custom-s3-bucket) for more information. Supports both Amazon S3 and OCI Object Storage; select with `storage_provider`. See the [custom OCI… */
export type DailyTranscriptionBucketInput = {
	/** Which storage provider the bucket belongs to. Defaults to `aws` when omitted, so existing configurations are unaffected. Set to `oci` to store transcriptions in an Oracle Cloud Infrastructure Object Storage bucket — see the [custom OCI storage… */
	storage_provider?: 'aws' | 'oci';
	/** The name of the Amazon S3 bucket to use for transcription storage. */
	bucket_name?: string;
	/** The region which the specified S3 bucket is located in. When `storage_provider` is `oci` this must be an OCI region such as `us-ashburn-1`, not an AWS region. */
	bucket_region?: string;
	/** **OCI only.** Your OCI Object Storage namespace. Required when `storage_provider` is `oci`, and rejected when it is `aws`. Find it in the OCI Console under Tenancy details. */
	namespace?: string;
	/** **AWS only.** The Amazon Resource Name (ARN) of the role Daily should assume when storing the transcription in the specified bucket. Required when `storage_provider` is `aws`, and rejected when it is `oci`. */
	assume_role_arn?: string;
	/** Whether the transcription should be accessible using Daily's API. */
	allow_api_access?: boolean;
};

/** transcriptions can be stored in either Daily's S3 bucket or the customer's own S3 bucket. By default transcriptions are stored as `{domain_name}/{room_name}/{epoch_time}.vtt`. Sometimes, the use case may call for custom file path to be used (for example, if you'd like to map stored transcription… */
export type DailyTranscriptionTemplateInput = string | null;

/** Options to use when `auto_start_transcription` is true. See [`startTranscription()`](/products/daily-js/instance-methods/start-transcription) for available options. */
export type DailyAutoTranscriptionSettings = Record<string, DailyJsonValue>;

export type DailyDailyRoomConfig = {
	/** "Not before". This is a [unix timestamp](https://stackoverflow.com/questions/20822821/what-is-a-unix-timestamp-and-why-use-it) (seconds since the epoch.) Users cannot join a meeting in this room before this time. */
	nbf?: number | null;
	/** "Expires". This is a unix timestamp (seconds since the epoch.) Users cannot join a meeting in this room after this time. More resources: - [Add advanced security to video chats with the Daily API](https://www.daily.co/blog/add-advanced-security-features-to-video-chats-with-the-daily-api/) */
	exp?: number | null;
	/** How many people are allowed in a room at the same time. ⚠️ [Contact us](https://www.daily.co/contact) if you need to set the limit above 200. */
	max_participants?: number | null;
	/** Determines if [Daily Prebuilt](/guides/products/prebuilt) displays the People UI. When set to true, a People button in the call tray reveals a People tab in the call sidebar. The tab lists all participants, and next to each name indicates audio status and an option to pin the participant. When… */
	enable_people_ui?: boolean | null;
	/** Determines if [Daily Prebuilt](/guides/products/prebuilt) displays CPU warning notifications. When set to true, snackbar notifications appear when high CPU usage is detected. When set to false, these notifications are hidden. ⚠️ This flag only applies to Daily Prebuilt. It has no effect when… */
	enable_cpu_warning_notifications?: boolean | null;
	/** Sets whether the room can use [Daily Prebuilt](https://www.daily.co/prebuilt)'s Picture in Picture controls. When set to `true`, an additional button will be available in Daily Prebuilt's UI to toggle the Picture in Picture feature. ⚠️ This flag only applies to Daily Prebuilt. It has no effect… */
	enable_pip_ui?: boolean | null;
	/** Determines if [Daily Prebuilt](https://www.daily.co/prebuilt) displays the Emoji Reactions UI. When set to `true`, a Reactions button appears in the call tray. This button allows users to select and send a reaction into the call. When set to `false`, the Reactions button is hidden and the… */
	enable_emoji_reactions?: boolean | null;
	/** Sets whether the participants in the room can use [Daily Prebuilt](https://www.daily.co/prebuilt)'s hand raising controls. When set to `true`, an additional button will be available in Daily Prebuilt's UI to toggle a hand raise. ⚠️ This flag only applies to Daily Prebuilt. It has no effect when… */
	enable_hand_raising?: boolean | null;
	/** Determines whether participants enter a waiting room with a camera, mic, and browser check before joining a call. ⚠️ You must be using [Daily Prebuilt](https://daily.co/prebuilt) to use `enable_prejoin_ui`. */
	enable_prejoin_ui?: boolean | null;
	/** Sets whether participants in a room see a closed captions button in their Daily Prebuilt call tray. When the closed caption button is clicked, closed captions are displayed locally. When set to `true`, a closed captions button appears in the call tray. When set to `false`, the closed captions… */
	enable_live_captions_ui?: boolean | null;
	/** Determines whether the network button, and the network panel it reveals on click, appears in this room. ⚠️ You must be using [Daily Prebuilt](https://daily.co/prebuilt) to use `enable_network_ui`. */
	enable_network_ui?: boolean | null;
	/** Determines whether Daily Prebuilt displays noise cancellation controls. When set to `true`, a participant can enable microphone noise cancellation during a Daily Prebuilt call. ⚠️ This flag only applies to [Daily Prebuilt](https://daily.co/prebuilt). It has no effect when building custom video… */
	enable_noise_cancellation_ui?: boolean | null;
	/** Sets whether [Daily Prebuilt](https://www.daily.co/prebuilt)’s breakout rooms feature is enabled. When set to `true`, an owner in a Prebuilt call can create breakout rooms to divide participants into smaller, private groups. ⚠️ You must be using [Daily… */
	enable_breakout_rooms?: boolean | null;
	/** Turns on a lobby experience for private rooms. A participant without a corresponding [meeting token](/products/rest-api/meeting-tokens/config) can request to be admitted to the meeting with a "knock", and wait for the meeting owner to admit them. */
	enable_knocking?: boolean | null;
	/** Sets whether users in a room can screen share during a session. This property cannot be changed after a session starts. For dynamic control over permissions, use the [`updateParticipant()`](/products/daily-js/instance-methods/update-participant#param-update-permissions) method to control user… */
	enable_screenshare?: boolean | null;
	/** Determines whether Daily Prebuilt displays background blur controls. When set to `true`, a participant can enable blur during a Daily Prebuilt call. ⚠️ This flag only applies to Daily Prebuilt. It has no effect when building custom video applications with the Daily call object. */
	enable_video_processing_ui?: boolean | null;
	/** This property is one of [multiple ways to add chat to Daily video calls](https://www.daily.co/blog/three-ways-to-add-chat-to-your-video-calls-with-the-daily-api/). */
	enable_chat?: boolean | null;
	/** When enabled, newly joined participants in Prebuilt calls will request chat history from remote peers, in order to view chat messages from before they joined. */
	enable_shared_chat_history?: boolean | null;
	/** Disable the default behavior of automatically turning on a participant's camera on a direct `join()` (i.e. without `startCamera()` first). */
	start_video_off?: boolean | null;
	/** Disable the default behavior of automatically turning on a participant's microphone on a direct `join()` (i.e. without `startCamera()` first). */
	start_audio_off?: boolean | null;
	/** Jump to [recording docs](/products/rest-api/recordings). */
	enable_recording?: (string | Array<string>) | null;
	/** Enable gapless transcoded audio for `raw-tracks` recordings. When set, each participant's audio track is decoded, gaps (muted mic, idle periods, packet loss) are filled with silence, and the track is re-encoded as a continuous file. Affects audio tracks only; video tracks still record as… */
	enable_raw_tracks_transcoded_audio?: string | null;
	/** If there's a meeting going on at room `exp` time, end the meeting by kicking everyone out. This behavior can be overridden by setting `eject` properties of a [meeting token](/products/rest-api/meeting-tokens). */
	eject_at_room_exp?: boolean | null;
	/** Eject a meeting participant this many seconds after the participant joins the meeting. You can use this is a default length limit to prevent long meetings. This can be overridden by setting `eject` properties of a [meeting token](/products/rest-api/meeting-tokens). */
	eject_after_elapsed?: number | null;
	/** Property that gives end users a richer chat experience. This includes: * Emoji reactions to chat messages * Emoji picker in the chat input form * Ability to send a Giphy chat message ⚠️ This flag only applies to Daily Prebuilt. It has no effect when building custom video applications with the… */
	enable_advanced_chat?: boolean | null;
	/** When enabled, non-owner users join a meeting with a hidden presence, meaning they won't appear as a named participant in the meeting and have no [participant events](/reference/daily-js/events/participant-events) associated to them. Additionally, these participants can _only_ receive media… */
	enable_hidden_participants?: boolean | null;
	enable_mesh_sfu?: DailyEnableMeshSfu | null;
	sfu_switchover?: DailySfuSwitchover | null;
	enable_adaptive_simulcast?: DailyEnableAdaptiveSimulcast | null;
	enable_multiparty_adaptive_simulcast?: DailyEnableMultipartyAdaptiveSimulcast | null;
	enforce_unique_user_ids?: DailyEnforceUniqueUserIds | null;
	/** Enables Daily Prebuilt to support group calls of over 1,000 participants. When set to true, Daily Prebuilt will: - Automatically mute the local user on joining - Update grid view to show a maximum of 12 users in the grid at a time - Allow only 16 users to be unmuted at the same time. When more… */
	experimental_optimize_large_calls?: boolean | null;
	/** The default language of the [Daily prebuilt video call UI](/guides/products/prebuilt#daily-prebuilt-ui), for this room. Setting the language at the room level will override any domain-level language settings you have. `*` Norwegian `"no"` and Russian `"ru"` are only available in the new Daily… */
	lang?: string | null;
	/** Sets a URL that will receive a webhook when a user joins a room. Default is NULL. Character limit for webhook URL is 255. ⚠️ In place of the `meeting_join_hook`, we recommend setting up a [webhook](/products/rest-api/webhooks) and listening for the… */
	meeting_join_hook?: string | null;
	geo?: DailyGeo | null;
	rtmp_geo?: DailyRtmpGeo | null;
	disable_rtmp_geo_fallback?: DailyDisableRtmpGeoFallback | null;
	recordings_bucket?: DailyRecordingsBucket | null;
	enable_terse_logging?: DailyEnableTerseLogging | null;
	auto_transcription_settings?: DailyAutoTranscriptionSettings | null;
	enable_transcription_storage?: DailyEnableTranscriptionStorage | null;
	transcription_bucket?: DailyTranscriptionBucket | null;
	recordings_template?: DailyRecordingsTemplate | null;
	transcription_template?: DailyTranscriptionTemplate | null;
	/** Allow [dial-out](/products/daily-js/instance-methods/start-dial-out) API from the room. */
	enable_dialout?: boolean | null;
	/** Allow configuring [dial-out](/products/daily-js/instance-methods/start-dial-out) behaviour. */
	dialout_config?: {
		/** Setting this to true allows starting the room and initiating the dial-out even though there is no user present in the room. By default, initiating a [dial-out](/products/rest-api/rooms/dialout/start) via the REST API fails when the corresponding room is empty (without any participant). */
		allow_room_start?: boolean | null;
		/** The region where SFU is selected to start the room. default is taken from [`room geo`](/products/rest-api/rooms/config#geo) else from [`domain geo`](/products/rest-api/your-domain/config#geo) and if both are not defined `us-west-2` is take as default. */
		dialout_geo?: string | null;
		/** Number of seconds where dial-out user can be alone in the room. dial-out user can start the room and can remain in the room alone waiting for other participant for this duration, also when all the web users leave the room, room is automatically closed, this property allows dial-out user to… */
		max_idle_timeout_sec?: number | null;
		/** Number of seconds the dial-out participant stays in the room after the other participants have left. Has no default: when unset, `max_idle_timeout_sec` applies to both waits, which is the behaviour from before this property existed. `max_idle_timeout_sec` controls how long the participant waits… */
		max_idle_timeout_post_conversation_sec?: number | null;
	} | null;
	/** An array of stream endpoint configuration objects, which allows configurations to be pre-defined without having to pass them into [`startLiveStreaming()`](/products/daily-js/instance-methods/start-live-streaming) at runtime. For example, an RTMP endpoint can be set up for YouTube as a… */
	streaming_endpoints?: Array<{
		/** Used by the `startLiveStreaming()` API to reference which stream configuration to start. */
		name?: string | null;
		/** Whether the streaming endpoint is `rtmp` or `hls`. */
		type?: string | null;
		hls_config?: {
			storage?: {
				/** The `s3Key` path prefix for where to store the recordings. Therefore, the final final master.m3u8 path template is `<bucket_name>/<path>/<mtgSessionId>/master.m3u8`, i.e. `hls_config['storage']['bucket_name']/hls_config['storage']['path']/<mtgSessionId>/master.m3u8`. */
				path?: string | null;
				/** `path_template` is made up of a replacement string with prefixes, suffixes, or both. `path_template` without replacement string is also valid. The currently supported replacements are: - `epoch_time`: The epoch time in seconds (optional) - `domain_name`: Your Daily domain (optional) -… */
				path_template?: string | null;
				bucket_name?: string | null;
				bucket_region?: string | null;
				assume_role_arn?: string | null;
			} | null;
			/** If `true`, the live stream will be saved as a recording after streaming has ended. If `false`, the stream is available only until the streaming is live. */
			save_hls_recording?: boolean | null;
			/** An optional array of variants to generate for HLS. For most use cases this property can be omitted as Daily uses sensible defaults. The array defines the resolution, FPS, and bitrate for each variant. The following limitations apply: - There can be a maximum of one variant with 1080p resolution.… */
			variants?: Array<{
				/** Output width. Min: `32`. Max: `1920`. */
				width?: number | null;
				/** Output height. Min: `32`. Max: `1920`. For portrait mode, the height can be greater than the width. */
				height?: number | null;
				/** Output FPS. Min: `1`. Max: `30`. */
				fps?: number | null;
				/** Bitrate in kilobits per second (kbps). Min: `100`. Max: `5000`. */
				bitrate?: number | null;
				/** Whether this variant is iframe-only. One iframe is generated for each segment. If `true`, the `fps` property is ignored. */
				iframe_only?: boolean | null;
			}> | null;
		} | null;
		rtmp_config?: {
			url?: string | null;
		} | null;
	}> | null;
	permissions?: DailyPermissions | null;
	/** Read-only. The SIP URI(s) provisioned for this room after setting the `sip` property. Use `endpoint` (and `extra_endpoints` when `num_endpoints > 1`) to route inbound SIP calls to this room. */
	sip_uri?: {
		/** The primary SIP URI for this room (e.g. `my-room.0@daily-abc123.sip.signalwire.com`). */
		endpoint?: string | null;
		/** Additional SIP URIs when `num_endpoints > 1`. */
		extra_endpoints?: Array<string> | null;
	} | null;
};

/** Disable the fall back behavior of rtmp_geo. When rtmp_geo is set, we first try to connect to a media server in desired region. If a media server is not available in the desired region, we fall back to default region based on SFU's region. This property disables this automatic fall back. When… */
export type DailyDisableRtmpGeoFallback = boolean;

/** the configuration object passed to the POST API that creates the dial-in config. */
export type DailyDomainDialinConfigCreateReq = {
	/** The type of dial-in configuration to create. */
	type?: string | null;
	/** The phone number to configure for pinless_dialin or pin_dialin, in E.164 format (e.g. "+18058700061"). If the same number is used by any other config then the API will fail. Required for pinless_dialin, optional for pin_dialin. */
	phone_number?: string | null;
	/** friendly name for the configuration. */
	name_prefix?: string | null;
	/** The [HMAC signature](/guides/products/dial-in-dial-out/dialin-pinless#hmac) used to verify the webhook called to "room_creation_api". (only for pinless_dialin type) */
	hmac?: string | null;
	/** The API to request when a call is received on configured phoneNumber or sip_uri. (only for pinless_dialin type). flow is described [here](/guides/products/dial-in-dial-out/dialin-pinless#quick-overview) */
	room_creation_api?: string | null;
	/** The URL to the hold music to play when the call is received, (only for pinless_dialin type). The hold music must be a publicly accessible URL in MP3 format. The hold music must be less than 10MB in size and less than 60 seconds in duration. In pinless_dialin, the hold music will be played twice. */
	hold_music_url?: string | null;
	/** The timeout configuration for the dial-in config. */
	timeout_config?: {
		/** If room_creation_api does not respond within the timeout period, this message will be played to the caller. */
		message?: string | null;
	} | null;
	/** configuration when the call is received on phone number (only for pin_dialin). */
	ivr_greeting?: {
		/** The message to play when call first connects. */
		message?: string | null;
	} | null;
};

export type DailyDomainDialinConfigInfoRes = {
	/** A unique, opaque ID for this object. You can use this ID in API calls, and in paginated list operations. */
	id?: string | null;
	/** describes the type of configuration. It can be pinless_dialin or pin_dialin. */
	type?: string | null;
	config?: DailyDomainDialinConfigCreateReq | null;
};

/** Configures a domain or room to use [Daily Adaptive Bitrate](/guides/building-additional-features/daily-adaptive-bitrate). When enabled, along with configuring the client to [`allowAdaptiveLayers`](/products/daily-js/instance-methods/update-send-settings#sendsettings), the Daily client will… */
export type DailyEnableAdaptiveSimulcast = boolean;

/** Configures a room to use multiple SFUs for a call's media. This feature enables calls to scale to large sizes and to reduce latency between participants. It is recommended specifically for interactive live streaming. See our [guide for interactive live… */
export type DailyEnableMeshSfu = boolean;

/** Configures a domain or room to use [Daily Adaptive Bitrate](/guides/building-additional-features/daily-adaptive-bitrate). When enabled, along with configuring the client to [`allowAdaptiveLayers`](/products/daily-js/instance-methods/update-send-settings#sendsettings), the Daily client will… */
export type DailyEnableMultipartyAdaptiveSimulcast = boolean;

/** Reduces the volume of log messages. This feature should be enabled when there are more than 200 participants in a meeting to help improve performance. See our [guides for supporting large experiences](/guides/scaling-calls) for additional instruction. */
export type DailyEnableTerseLogging = boolean;

/** Live transcriptions generated can be saved as WebVTT. This flag controls if transcription started with [`startTranscription()`](/products/daily-js/instance-methods/start-transcription) should be saved or not. */
export type DailyEnableTranscriptionStorage = boolean;

/** Configures a domain or room to disallow multiple participants from having the same `user_id`. This feature can be enabled to prevent users from "sharing" meeting tokens. When enabled, a participant joining or reconnecting to a meeting will cause existing participants with the same user_id to be… */
export type DailyEnforceUniqueUserIds = boolean;

/** Daily uses signaling servers to manage all of the participants in a given call session. In an SFU/server mode call, the server will send and receive all audio and video from each participant. In a peer-to-peer call, each participant sends media directly to and from each other peer, but a… */
export type DailyGeo = string | null;

export type DailyMeetingParticipantsGetRes = {
	data?: Array<{
		participant_id?: string | null;
		user_id?: string | null;
		user_name?: string | null;
		join_time?: number | null;
		duration?: number | null;
	}> | null;
};

export type DailyMeetingsMeetingGetRes = {
	id?: string | null;
	room?: string | null;
	start_time?: number | null;
	duration?: number | null;
	ongoing?: boolean | null;
	max_participants?: number | null;
};

/** Specifies the initial default permissions for a non-[meeting-owner](/guides/configurations-and-settings/controlling-who-joins-a-meeting#meeting-owner-privileges) participant joining a call. Each permission (i.e. each of the properties listed below) can be configured in the meeting token, the… */
export type DailyPermissions = {
	/** Whether the participant appears as "present" in the call, i.e. whether they appear in [`participants()`](/products/daily-js/instance-methods/participants). */
	hasPresence?: boolean | null;
	/** Which types of media a participant should be permitted to send. Can be: - An Array containing any of `'video'`, `'audio'`, `'screenVideo'`, and `'screenAudio'` - `true` (meaning "all") - `false` (meaning "none") */
	canSend?: (boolean | Array<string>) | null;
	/** Which media the participant should be permitted to receive. [See here for `canReceive` object format](/products/daily-js/instance-methods/participants#permissionscanreceive-properties). */
	canReceive?: Record<string, DailyJsonValue> | null;
	/** Which admin tasks a participant is permitted to do. Can be: - An array containing any of `'participants'`, `'streaming'`, or `'transcription'` - `true` (meaning "all") - `false` (meaning "none") */
	canAdmin?: (boolean | Array<string>) | null;
};

/** Configures an S3 bucket in which to store recordings. See the [S3 bucket guide](/guides/products/live-streaming-recording/storing-recordings-in-a-custom-s3-bucket) for more information. Properties: Supports both Amazon S3 and OCI Object Storage; select with `storage_provider`. See the [custom… */
export type DailyRecordingsBucket = {
	/** Which storage provider the bucket belongs to. Defaults to `aws` when omitted, so existing configurations are unaffected. Set to `oci` to store recordings in an Oracle Cloud Infrastructure Object Storage bucket — see the [custom OCI storage… */
	storage_provider?: string | null;
	/** The name of the Amazon S3 bucket to use for recording storage. */
	bucket_name?: string | null;
	/** The region which the specified S3 bucket is located in. When `storage_provider` is `oci` this must be an OCI region such as `us-ashburn-1`, not an AWS region. */
	bucket_region?: string | null;
	/** **OCI only.** Your OCI Object Storage namespace. Required when `storage_provider` is `oci`, and rejected when it is `aws`. Find it in the OCI Console under Tenancy details. */
	namespace?: string | null;
	/** **AWS only.** The Amazon Resource Name (ARN) of the role Daily should assume when storing the recording in the specified bucket. Required when `storage_provider` is `aws`, and rejected when it is `oci`. */
	assume_role_arn?: string | null;
	/** Controls whether the recording will be accessible using Daily's API. */
	allow_api_access?: boolean | null;
	/** Specifies which [`Content-Disposition`](https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Content-Disposition) response header the recording link retrieved from the [access-link](/products/rest-api/recordings/get-recording-link) REST API endpoint will have. If… */
	allow_streaming_from_bucket?: boolean | null;
};

/** Cloud recordings are stored in either Daily's S3 bucket or the customer's own S3 bucket. By default recordings are stored as `{domain_name}/{room_name}/{epoch_time}`. Sometimes, the use case may call for custom recording file names to be used (for example, if you'd like to enforce the presence… */
export type DailyRecordingsTemplate = string | null;

export type DailyRoomsRoomNameGetRes = {
	id?: string | null;
	name?: string | null;
	api_created?: boolean | null;
	privacy?: string | null;
	url?: string | null;
	created_at?: string | null;
	config?: DailyDailyRoomConfig | null;
};

export type DailyRoomsRoomNamePresenceGetRes = {
	total_count?: number | null;
	data?: Array<{
		id?: string | null;
		room?: string | null;
		userId?: string | null;
		userName?: string | null;
		mtgSessionId?: string | null;
		joinTime?: string | null;
		duration?: number | null;
	}> | null;
};

/** Used to select the region where an RTMP stream should originate. In cases where RTMP streaming services aren't available in the desired region, we'll attempt to fall back to the default region based on the SFU being used for the meeting. Available regions: - `"us-west-2"` (Oregon) -… */
export type DailyRtmpGeo = string | null;

/** Dictates the participant count after which room topology automatically switches from Peer-to-Peer (P2P) to Selective Forwarding Unit (SFU) mode, or vice versa. For example, if `sfu_switchover` is set to `2` and the current network topology is P2P, the topology will switch to SFU mode when the… */
export type DailySfuSwitchover = number;

/** A short-lived signed download URL that must be used exactly as returned. See the [access links guide](/docs/rest-api/access-links) for more information. */
export type DailySignedRecordingLink = string;

/** A short-lived signed download URL that must be used exactly as returned. See the [access links guide](/docs/rest-api/access-links) for more information. */
export type DailySignedTranscriptLink = string;

/** Configures an S3 bucket in which to store transcriptions. See the [S3 bucket guide](/guides/products/live-streaming-recording/storing-recordings-in-a-custom-s3-bucket) for more information. Supports both Amazon S3 and OCI Object Storage; select with `storage_provider`. See the [custom OCI… */
export type DailyTranscriptionBucket = {
	/** Which storage provider the bucket belongs to. Defaults to `aws` when omitted, so existing configurations are unaffected. Set to `oci` to store transcriptions in an Oracle Cloud Infrastructure Object Storage bucket — see the [custom OCI storage… */
	storage_provider?: string | null;
	/** The name of the Amazon S3 bucket to use for transcription storage. */
	bucket_name?: string | null;
	/** The region which the specified S3 bucket is located in. When `storage_provider` is `oci` this must be an OCI region such as `us-ashburn-1`, not an AWS region. */
	bucket_region?: string | null;
	/** **OCI only.** Your OCI Object Storage namespace. Required when `storage_provider` is `oci`, and rejected when it is `aws`. Find it in the OCI Console under Tenancy details. */
	namespace?: string | null;
	/** **AWS only.** The Amazon Resource Name (ARN) of the role Daily should assume when storing the transcription in the specified bucket. Required when `storage_provider` is `aws`, and rejected when it is `oci`. */
	assume_role_arn?: string | null;
	/** Whether the transcription should be accessible using Daily's API. */
	allow_api_access?: boolean | null;
};

/** transcriptions can be stored in either Daily's S3 bucket or the customer's own S3 bucket. By default transcriptions are stored as `{domain_name}/{room_name}/{epoch_time}.vtt`. Sometimes, the use case may call for custom file path to be used (for example, if you'd like to map stored transcription… */
export type DailyTranscriptionTemplate = string | null;

export type DailyWebhook = {
	/** The unique identifier for this webhook. */
	uuid?: string | null;
	/** The webhook server endpoint that was provided. */
	url?: string | null;
	/** A secret that can be used to verify the signature of the webhook. */
	hmac?: string | null;
	/** The basic auth credentials that will be used to POST to the webhook URL. */
	basicAuth?: string | null;
	/** The retry configuration for this webhook endpoint to use. The default is circuit-breaker. */
	retryType?: string | null;
	/** The set of event types this webhook is subscribed to. Deliveries can be duplicated, and in rare cases a duplicate `participant.joined` or `participant.left` delivery carries a different `id` than the original. Deduplicate those two events on the event `type` plus the payload's `session_id`… */
	eventTypes?: Array<string> | null;
	/** The current state of the webhook. "FAILED" | "ACTIVE" */
	state?: string | null;
	/** The number of consecutive failures this webhook has made. */
	failedCount?: number | null;
	/** The ISO 8601 time of the last moment an event was pushed to the webhook server. */
	lastMomentPushed?: string | null;
	/** The domain ID this webhook is associated with. */
	domainId?: string | null;
	/** The ISO 8601 time of when this webhook was created. */
	createdAt?: string | null;
	/** The ISO 8601 time of when this webhook was last updated. */
	updatedAt?: string | null;
};

export type DailyOperationInputs = {
	'dialIn.updatePinlessCall': {
		/** CallId is represented by UUID and represents the sessionId in the SIP Network. This is obtained from the [webhook payload](/guides/features/dial-in-dial-out/sip-interconnect-pinless). */
		callId?: string;
		/** Call Domain is represented by UUID and represents your Daily Domain on the SIP Network. This is obtained from the [webhook payload](/guides/features/dial-in-dial-out/sip-interconnect-pinless). */
		callDomain?: string;
		/** This SIP URI is associated to the Daily Room that you want to forward the SIP Interconnect call to. */
		sipUri?: string;
	};
	'dialInConfigs.create': {
		/** The type of dial-in configuration to create. */
		type: 'pin_dialin' | 'pinless_dialin';
		/** The phone number to configure for pinless_dialin or pin_dialin, in E.164 format (e.g. "+18058700061"). If the same number is used by any other config then the API will fail. Required for pinless_dialin, optional for pin_dialin. */
		phone_number: string;
		/** friendly name for the configuration. */
		name_prefix?: string;
		/** The [HMAC signature](/guides/products/dial-in-dial-out/dialin-pinless#hmac) used to verify the webhook called to "room_creation_api". (only for pinless_dialin type) */
		hmac?: string;
		/** The API to request when a call is received on configured phoneNumber or sip_uri. (only for pinless_dialin type). flow is described [here](/guides/products/dial-in-dial-out/dialin-pinless#quick-overview) */
		room_creation_api?: string;
		/** The URL to the hold music to play when the call is received, (only for pinless_dialin type). The hold music must be a publicly accessible URL in MP3 format. The hold music must be less than 10MB in size and less than 60 seconds in duration. In pinless_dialin, the hold music will be played twice. */
		hold_music_url?: string;
		/** The timeout configuration for the dial-in config. */
		timeout_config?: {
			/** If room_creation_api does not respond within the timeout period, this message will be played to the caller. */
			message?: string;
		};
		/** configuration when the call is received on phone number (only for pin_dialin). */
		ivr_greeting?: {
			/** The message to play when call first connects. */
			message?: string;
		};
	};
	'dialInConfigs.delete': {
		id: string;
	};
	'dialInConfigs.get': {
		id: string;
	};
	'dialInConfigs.list': {
		limit?: number;
		ending_before?: string;
		starting_after?: string;
		phone_number?: string;
		/** a comma separated list of phone numbers to filter by. The filter will match any phone number that contains the provided numbers as a substring (partial match). */
		phone_numbers?: string;
		/** The sip username associated with this dial-in config (only the username part of the sip uri) */
		sip_username?: string;
		name_prefix?: string;
		/** The type of dial-in config. It can be pinless_dialin or pin_dialin. */
		type?: string;
	};
	'dialInConfigs.update': {
		id: string;
		/** The phone number to update to the existing dial-in config, in E.164 format (e.g. "+18058700061"). If the same number is used by any other config then the API will fail. */
		phone_number?: string;
		/** Update the name_prefix of an existing config. */
		name_prefix?: string;
		/** The [HMAC signature](/guides/products/dial-in-dial-out/dialin-pinless#hmac) used to verify the webhook called to "room_creation_api". (only for pinless_dialin type). */
		hmac?: string;
		/** The URL to call when a call is received on configured phoneNumber or sip_uri. (only for pinless_dialin type). flow is described [here](/guides/products/dial-in-dial-out/dialin-pinless#quick-overview) */
		room_creation_api?: string;
		/** The URL to the hold music to play when the call is received, (only for pinless_dialin type). The hold music must be a publicly accessible URL in MP3 format. The hold music must be less than 10MB in size and less than 60 seconds in duration. In pinless_dialin, the hold music will be played twice. */
		hold_music_url?: string;
		/** The timeout configuration for the dial-in config. */
		timeout_config?: {
			/** If room_creation_api does not respond within the timeout period, this message will be played to the caller. */
			message?: string;
		};
		/** configuration when the call is received on phone number (only for pin_dialin). */
		ivr_greeting?: {
			/** The message to play when call first connects. */
			message?: string;
		};
	};
	'dialOut.sendDtmf': {
		room_name: string;
		/** The participant ID of the dialOut session */
		sessionId: string;
		/** Combined string of DTMF tones to send (e.g., "1234#"). Maximum 20 characters. */
		tones: string;
		/** Duration in milliseconds that Daily signals for each DTMF digit. This is not the gap between digits: when several tones are sent in one request over SIP INFO, Daily waits a fixed 100ms between them and that gap is not configurable. Must be between 50 and 2000. The default duration is 500ms. */
		digitDurationMs?: number;
	};
	'dialOut.start': {
		room_name: string;
		/** sipUri to call. uri should start with `sip:`. Query parameters appended to the sipUri will appear as SIP Headers in the INTIVE message at the remote SIP endpoint. Headers must start with "X-", e.g. to append a header "myexampleHeader" it is appended to sipUri as… */
		sipUri?: string;
		/** phone number to call. number must start with country code e.g `+1` */
		phoneNumber?: string;
		/** the extension to dial after dialed number is connected. e.g. `1234` */
		extension?: string;
		/** number of seconds to wait before dialing the extension, once dialed number is connected. */
		waitBeforeExtensionDialSec?: number;
		/** The sipUri or The phone participant is shown with this name in the web UI. */
		displayName?: string;
		/** userId to assign to the participant. default `userId` is null. */
		userId?: string;
		/** The `id` of a [purchased phone number](/reference/rest-api/phone-numbers/list-purchased) on the domain, not the phone number itself. The phone number associated with this `id` is displayed as the caller ID on the called phone. */
		callerId?: string;
		/** SIP only. The name the called device shows for the incoming call: the display-name of the SIP `From` header. Independent of `displayName`, which names the participant inside the room. Max 70 characters; `"`, `\` and control characters are rejected. Not allowed with `phoneNumber`. A back-to-back… */
		callerName?: string;
		/** Enable SIP video in the room, only available for sipUri. */
		video?: boolean;
		videoSettings?: DailySipVideoSettingsInput;
		/** The SIP provider for this dial-out. Applies to `sipUri` dial-out only. `"daily"` dials the `sipUri` through the Daily SIP provider, the recommended choice for SIP dial-out. A `phoneNumber` dial-out with `"daily"` returns `400`. See [SIP… */
		provider?: 'signalwire' | 'daily';
		/** Specify the codecs to use for dial-out. */
		codecs?: {
			/** Specify the audio codecs to use for dial-out. Default codec is PCMU/PCMA. If the set codec is not supported by the remote party, the media stream will be transcoded and a transcoding charge will be applied. ['OPUS', 'G722', 'PCMU', 'PCMA'] */
			audio?: Array<'OPUS' | 'G722' | 'PCMU' | 'PCMA'>;
			/** Specify the video codecs to use for dial-out. Default coded is VP8. If the set codec is not supported by the remote party, the media stream will be transcoded and a transcoding charge will be applied. ['H264', 'VP8']. */
			video?: Array<'H264' | 'VP8'>;
		};
		/** Sets which media the dialed participant can receive. */
		permissions?: {
			/** Which media the participant should be permitted to receive. [See here for `canReceive` object format](/reference/rest-api/meeting-tokens/create-meeting-token#body-properties-permissions). */
			canReceive: Record<string, DailyJsonValue>;
		};
	};
	'dialOut.stop': {
		room_name: string;
		sessionId?: string;
	};
	'domain.get': Record<string, never>;
	'domain.update': {
		properties?: {
			/** Property that gives end users a richer chat experience. This includes: * Emoji reactions to chat messages * Emoji picker in the chat input form * Ability to send a Giphy chat message ⚠️ This flag only applies to Daily Prebuilt. It has no effect when building custom video applications with the… */
			enable_advanced_chat?: boolean;
			/** Determines if [Daily Prebuilt](/guides/products/prebuilt) displays the People UI. When set to true, a People button in the call tray reveals a People tab in the call sidebar. The tab lists all participants, and next to each name indicates audio status and an option to pin the participant. When… */
			enable_people_ui?: boolean;
			/** Determines if [Daily Prebuilt](/guides/products/prebuilt) displays CPU warning notifications. When set to true, snackbar notifications appear when high CPU usage is detected. When set to false, these notifications are hidden. ⚠️ This flag only applies to Daily Prebuilt. It has no effect when… */
			enable_cpu_warning_notifications?: boolean;
			/** Sets whether rooms for this domain can use [Daily Prebuilt](https://www.daily.co/prebuilt)'s Picture in Picture controls. When set to `true`, an additional button will be available in Daily Prebuilt's UI to toggle the Picture in Picture feature. ⚠️ This flag only applies to Daily Prebuilt. It… */
			enable_pip_ui?: boolean;
			/** Determines if [Daily Prebuilt](https://www.daily.co/prebuilt) displays the Emoji Reactions UI. When set to `true`, a Reactions button appears in the call tray. This button allows users to select and send a reaction into the call. When set to `false`, the Reactions button is hidden and the… */
			enable_emoji_reactions?: boolean;
			/** Sets whether the participants in the room can use [Daily Prebuilt](https://www.daily.co/prebuilt)'s hand raising controls. When set to `true`, an additional button will be available in Daily Prebuilt's UI to toggle a hand raise. ⚠️ This flag only applies to Daily Prebuilt. It has no effect when… */
			enable_hand_raising?: boolean;
			/** Determines whether participants enter a waiting room with a camera, mic, and browser check before joining a call in any room under this domain. ⚠️ You must be using [Daily Prebuilt](https://daily.co/blog/daily-prebuilt-video-chat) to use `enable_prejoin_ui`. */
			enable_prejoin_ui?: boolean;
			/** Sets whether rooms for this domain have [Daily Prebuilt](https://www.daily.co/prebuilt)’s breakout rooms feature enabled. When set to `true`, an owner in a Prebuilt call can create breakout rooms to divide participants into smaller, private groups. ⚠️ You must be using [Daily… */
			enable_breakout_rooms?: boolean;
			/** Sets whether participants in a room see a closed captions button in their Daily Prebuilt call tray. When the closed caption button is clicked, closed captions are displayed locally. When set to `true`, a closed captions button appears in the call tray. When set to `false`, the closed captions… */
			enable_live_captions_ui?: boolean;
			/** Determines whether the network button, and the network panel it reveals on click, appears across all rooms belonging to this domain. ⚠️ You must be using [Daily Prebuilt](https://daily.co/blog/daily-prebuilt-video-chat) to use `enable_network_ui`. */
			enable_network_ui?: boolean;
			/** Determines whether Daily Prebuilt displays noise cancellation controls. When set to `true`, a participant can enable microphone noise cancellation during a Daily Prebuilt call. ⚠️ This flag only applies to Daily Prebuilt. It has no effect when building custom video applications with the Daily… */
			enable_noise_cancellation_ui?: boolean;
			/** Determines whether Daily Prebuilt displays background blur controls. When set to `true`, a participant can enable blur during a Daily Prebuilt call. ⚠️ This flag only applies to Daily Prebuilt. It has no effect when building custom video applications with the Daily call object. */
			enable_video_processing_ui?: boolean;
			/** Whether "Powered by Daily" displays in the in-call UI. */
			hide_daily_branding?: boolean;
			/** (For meetings that open in a separate browser tab.) When a user clicks on the in-call menu bar's "leave meeting" button, the browser loads this URL. A query string that includes a parameter of the form `recent-call=<domain>/<room>` is appended to the URL. On mobile, you can redirect to a deep… */
			redirect_on_meeting_exit?: string;
			/** Optional allowlist restricting where `redirect_on_meeting_exit` may send participants. It governs the domain-level property, the meeting-token property, and [self-signed tokens](/docs/guides/privacy-and-security/self-signing-tokens). - Unset (the default): any destination is permitted. - An… */
			redirect_on_meeting_exit_allowed_hosts?: Array<string>;
			/** Email us at help@daily.co to turn on HIPAA. Learn more about [our HIPAA compliance](https://www.daily.co/hipaa-compliance). */
			hipaa?: boolean;
			/** Whether to automatically start recording when an Intercom support agent joins an Intercom-created call. Please see our [Intercom Messenger App page](https://www.daily.co/intercom) for more information. ⚠️This method is read-only; please contact us if you'd like to enable intercom call… */
			intercom_auto_record?: boolean;
			/** The default language for the video call UI, for all calls. If you set the language at this domain level, you can still override the setting for specific rooms in [a room's configuration properties](/products/rest-api/rooms/config), or for a specific participant in a [meeting… */
			lang?:
				| 'da'
				| 'de'
				| 'en'
				| 'es'
				| 'fi'
				| 'fr'
				| 'it'
				| 'jp'
				| 'ka'
				| 'nl'
				| 'no'
				| 'pt'
				| 'pt-BR'
				| 'pl'
				| 'ru'
				| 'sv'
				| 'tr'
				| 'user';
			/** Sets a URL that will receive a webhook when a user joins a room. ⚠️ In place of the `meeting_join_hook`, we recommend setting up a [webhook](/products/rest-api/webhooks) and listening for the [`participant.joined`](/products/rest-api/webhooks/events/participant-joined) event. */
			meeting_join_hook?: string | null;
			geo?: DailyGeoInput;
			rtmp_geo?: DailyRtmpGeoInput;
			disable_rtmp_geo_fallback?: DailyDisableRtmpGeoFallbackInput;
			enable_terse_logging?: DailyEnableTerseLoggingInput;
			enable_transcription_storage?: DailyEnableTranscriptionStorageInput;
			transcription_bucket?: DailyTranscriptionBucketInput;
			recordings_template?: DailyRecordingsTemplateInput;
			transcription_template?: DailyTranscriptionTemplateInput;
			enable_mesh_sfu?: DailyEnableMeshSfuInput;
			sfu_switchover?: DailySfuSwitchoverInput;
			enable_adaptive_simulcast?: DailyEnableAdaptiveSimulcastInput;
			enable_multiparty_adaptive_simulcast?: DailyEnableMultipartyAdaptiveSimulcastInput;
			enforce_unique_user_ids?: DailyEnforceUniqueUserIdsInput;
			recordings_bucket?: DailyRecordingsBucketInput;
			permissions?: DailyPermissionsInput;
			/** Defines a custom S3 bucket where the batch processor will write its output */
			batch_processor_bucket?: Record<string, DailyJsonValue>;
			/** Enables the use of Opus in-band FEC (Forward Error Correction) when encoding audio to send, where possible. This can make audio quality more resilient to packet loss. */
			enable_opus_fec?: boolean;
			pinless_dialin?: DailyPinlessDialinInput;
			pin_dialin?: DailyPinDialinInput;
			/** Enable gapless transcoded audio for `raw-tracks` recordings in all rooms under this domain. When set, each participant's audio track is decoded, gaps (muted mic, idle periods, packet loss) are filled with silence, and the track is re-encoded as a continuous file. Affects audio tracks only; video… */
			enable_raw_tracks_transcoded_audio?:
				| 'aac'
				| 'wav'
				| 'wav-48k'
				| 'wav-48k-stereo'
				| 'wav-48k-mono'
				| 'wav-44k1'
				| 'wav-44k1-stereo'
				| 'wav-44k1-mono'
				| '';
		};
	};
	'jobs.delete': {
		job_id: string;
	};
	'jobs.get': {
		job_id: string;
	};
	'jobs.getAccessLink': {
		job_id: string;
	};
	'jobs.list': {
		limit?: number;
		starting_after?: string;
		ending_before?: string;
		recordingId?: string;
	};
	'jobs.submit': {
		preset: 'transcript' | 'summarize';
		inParams:
			| {
					sourceType: 'uri';
					uri: string;
					language?: string;
			  }
			| {
					sourceType: 'recordingId';
					recordingId: string;
					language?: string;
			  };
		outParams: Record<string, DailyJsonValue>;
		transformParams?: Record<string, DailyJsonValue>;
	};
	'liveStreams.addDestinations': {
		room_name: string;
		/** The destinations to add or remove. Each `endpoint` is the `name` of an `rtmp` entry in the room's `streaming_endpoints` property. */
		endpoints: Array<DailyDailyStreamingEndpointInput>;
		/** UUID of the live streaming instance to change. Required when several live streams are running in the room; otherwise the default instance is used. */
		instanceId?: string;
	};
	'liveStreams.removeDestinations': {
		room_name: string;
		/** The destinations to add or remove. Each `endpoint` is the `name` of an `rtmp` entry in the room's `streaming_endpoints` property. */
		endpoints: Array<DailyDailyStreamingEndpointInput>;
		/** UUID of the live streaming instance to change. Required when several live streams are running in the room; otherwise the default instance is used. */
		instanceId?: string;
	};
	'liveStreams.start': {
		room_name: string;
		/** Property that specifies the output width of the given stream. */
		width?: number;
		/** Property that specifies the output height of the given stream. */
		height?: number;
		/** Property that specifies the video frame rate per second. */
		fps?: number;
		/** Property that specifies the video bitrate for the output video in kilobits per second (kbps). */
		videoBitrate?: number;
		/** Property that specifies the audio bitrate for the output audio in kilobits per second (kbps). */
		audioBitrate?: number;
		/** Amount of time in seconds to wait before ending a recording or live stream when the room is idle (e.g. when all users have muted video and audio). Default: 300 (seconds). Note: Once the timeout has been reached, it typically takes an additional 1-3 minutes for the recording or live stream to be… */
		minIdleTimeOut?: number;
		/** Maximum duration in seconds after which recording/streaming is forcefully stopped. Default: \`15000\` seconds (3 hours). This is a preventive circuit breaker to prevent billing surprises in case a user starts recording/streaming and leaves the room. */
		maxDuration?: number;
		/** Specifies the background color of the stream, formatted as \#rrggbb or \#aarrggbb string. */
		backgroundColor?: string;
		/** UUID for a streaming or recording session. Used when multiple streaming or recording sessions are running for single room. */
		instanceId?: string;
		/** The type of recording that will be started. */
		type?: 'cloud' | 'cloud-audio-only' | 'raw-tracks';
		/** An object specifying the way participants' videos are laid out in the live stream. See given layout configs for description of fields. Preset must be defined. */
		layout?: DailyDailyStreamingLayoutConfigInput;
		/** Specifies the types of recording-associated data outputs ("event-json", "transcript-webvtt", "chat-webvtt") to start. Value must be an array listing the requested data outputs. */
		dataOutputs?: Array<string>;
		rtmpUrl?: string | Array<string>;
		endpoints?: Array<DailyDailyStreamingEndpointInput>;
	};
	'liveStreams.stop': {
		room_name: string;
	};
	'liveStreams.update': {
		room_name: string;
		/** Property that specifies the output width of the given stream. */
		width?: number;
		/** Property that specifies the output height of the given stream. */
		height?: number;
		/** Property that specifies the video frame rate per second. */
		fps?: number;
		/** Property that specifies the video bitrate for the output video in kilobits per second (kbps). */
		videoBitrate?: number;
		/** Property that specifies the audio bitrate for the output audio in kilobits per second (kbps). */
		audioBitrate?: number;
		/** Amount of time in seconds to wait before ending a recording or live stream when the room is idle (e.g. when all users have muted video and audio). Default: 300 (seconds). Note: Once the timeout has been reached, it typically takes an additional 1-3 minutes for the recording or live stream to be… */
		minIdleTimeOut?: number;
		/** Maximum duration in seconds after which recording/streaming is forcefully stopped. Default: \`15000\` seconds (3 hours). This is a preventive circuit breaker to prevent billing surprises in case a user starts recording/streaming and leaves the room. */
		maxDuration?: number;
		/** Specifies the background color of the stream, formatted as \#rrggbb or \#aarrggbb string. */
		backgroundColor?: string;
		/** UUID for a streaming or recording session. Used when multiple streaming or recording sessions are running for single room. */
		instanceId?: string;
		/** The type of recording that will be started. */
		type?: 'cloud' | 'cloud-audio-only' | 'raw-tracks';
		/** An object specifying the way participants' videos are laid out in the live stream. See given layout configs for description of fields. Preset must be defined. */
		layout?: DailyDailyStreamingLayoutConfigInput;
		/** Specifies the types of recording-associated data outputs ("event-json", "transcript-webvtt", "chat-webvtt") to start. Value must be an array listing the requested data outputs. */
		dataOutputs?: Array<string>;
		rtmpUrl?: string | Array<string>;
		endpoints?: Array<DailyDailyStreamingEndpointInput>;
	};
	'logs.list': {
		/** If true, you get a "logs" array in the results */
		includeLogs?: boolean;
		/** If true, results have "metrics" array */
		includeMetrics?: boolean;
		/** Filters by this user ID (aka "participant ID"). Required if `mtgSessionId` is not present in the request */
		userSessionId?: string;
		/** Filters by this Session ID. Required if `userSessionId` is not present in the request */
		mtgSessionId?: string;
		/** Filters by the given log level name */
		logLevel?: 'ERROR' | 'INFO' | 'DEBUG';
		/** ASC or DESC, case insensitive */
		order?: string;
		/** A JS timestamp (ms since epoch in UTC) */
		startTime?: number;
		/** A JS timestamp (ms since epoch), defaults to the current time */
		endTime?: number;
		/** Limit the number of logs and/or metrics returned */
		limit?: number;
		/** Number of records to skip before returning results */
		offset?: number;
	} & (
		| { userSessionId: string; mtgSessionId?: string }
		| { userSessionId?: string; mtgSessionId: string }
	);
	'logs.listApiRequests': {
		/** Given the log ID, will return all records after that ID. See [pagination docs](/docs/rest-api#pagination) */
		starting_after?: string;
		/** Given the log ID, will return all records before that ID. See [pagination docs](/docs/rest-api#pagination) */
		ending_before?: string;
		/** Limit the number of logs and/or metrics returned */
		limit?: number;
		/** The source of the given logs, either `"api"` or `"webhook"` */
		source?: string;
		/** Either the webhook server URL, or the API endpoint that was logged */
		url?: string;
	};
	'meetingTokens.create': {
		properties?: DailyPropertiesInput;
	};
	'meetingTokens.get': {
		meeting_token: string;
		/** Ignore the `nbf` in a JWT, if given */
		ignoreNbf?: boolean;
	};
	'meetings.get': {
		/** the ID of the meeting session */
		meeting: string;
	};
	'meetings.list': {
		/** A room name to filter meetings by. May be repeated (e.g. ?room=a&room=b) to filter by multiple rooms, up to a maximum of 100. */
		room?: Array<string>;
		timeframe_start?: number;
		timeframe_end?: number;
		limit?: number;
		starting_after?: string;
		ending_before?: string;
		ongoing?: boolean;
		no_participants?: boolean;
	};
	'meetings.listParticipants': {
		/** the ID of the meeting session */
		meeting: string;
		/** the largest number of participant records to return */
		limit?: number;
		/** limit to participants who joined after the given participant, identified by `participant_id` */
		joined_after?: string;
		/** limit to participants who joined before the given participant, identified by `participant_id` */
		joined_before?: string;
	};
	'participants.eject': {
		room_name: string;
		/** List of participant ids (max 100) to eject from the existing meeting session. */
		ids?: Array<string>;
		/** List of user_ids (max 100) to eject from the existing meeting session. */
		user_ids?: Array<string>;
		/** If true, participants are prevented from (re)joining with the given user_ids. */
		ban?: boolean;
	};
	'participants.list': {
		/** The name of the room */
		room_name: string;
		/** Sets the number of participants returned. */
		limit?: number;
		/** Returns presence for the user with the given userId, if available. The userId is specified via a [meeting token](/products/rest-api/meeting-tokens/config#user_id). */
		userId?: string;
		/** Returns presence for the user with the given name, if available. */
		userName?: string;
	};
	'participants.updatePermissions': {
		room_name: string;
		data?: {
			[key: string]: {
				hasPresence?: boolean;
				canSend?: boolean | Array<string>;
				canReceive?: Record<string, DailyJsonValue>;
				canAdmin?: boolean | Array<string>;
			};
		};
	};
	'phoneNumbers.buy': {
		/** The phone number to purchase, in E.164 format (e.g. "+18058700061"). If not provided, a random US number will be purchased. */
		number?: string;
	};
	'phoneNumbers.list': {
		limit?: number;
		ending_before?: string;
		starting_after?: string;
		filter_name?: string;
		filter_number?: string;
	};
	'phoneNumbers.listAvailable': {
		/** An areacode to search within. */
		areacode?: string;
		/** A region or state to search within. Must be an ISO 3166-2 alpha-2 code, i.e. CA for California. Cannot be used in combination with areacode. */
		region?: string;
		/** City name such as New York. Use with region. Cannot be combined with areacode, starts_with, contains, or ends_with. */
		city?: string;
		/** A string of 3 to 7 digits that should appear somewhere in the number. */
		contains?: string;
		/** A string of 3 to 7 digits that should be used as the start of a number. Cannot be used in combination with contains or ends_with. */
		starts_with?: string;
		/** A string of 3 to 7 digits that should be used as the end of a number. Cannot be used in combination with starts_with or contains. */
		ends_with?: string;
	};
	'phoneNumbers.release': {
		id: string;
	};
	'presence.list': Record<string, never>;
	'recordings.delete': {
		recording_id: string;
	};
	'recordings.get': {
		recording_id: string;
	};
	'recordings.getAccessLink': {
		recording_id: string;
		/** How long the returned `download_link` remains valid, in seconds. Accepts 900 (15 minutes) through 43200 (12 hours). A value outside that range returns a `400`. Read the response's `expires` field rather than adding `valid_for_secs` to the current time. `expires` is the Unix timestamp at which… */
		valid_for_secs?: number;
	};
	'recordings.list': {
		limit?: number;
		ending_before?: string;
		starting_after?: string;
		room_name?: string;
	};
	'recordings.start': {
		room_name: string;
		/** Property that specifies the output width of the given stream. */
		width?: number;
		/** Property that specifies the output height of the given stream. */
		height?: number;
		/** Property that specifies the video frame rate per second. */
		fps?: number;
		/** Property that specifies the video bitrate for the output video in kilobits per second (kbps). */
		videoBitrate?: number;
		/** Property that specifies the audio bitrate for the output audio in kilobits per second (kbps). */
		audioBitrate?: number;
		/** Amount of time in seconds to wait before ending a recording or live stream when the room is idle (e.g. when all users have muted video and audio). Default: 300 (seconds). Note: Once the timeout has been reached, it typically takes an additional 1-3 minutes for the recording or live stream to be… */
		minIdleTimeOut?: number;
		/** Maximum duration in seconds after which recording/streaming is forcefully stopped. Default: \`15000\` seconds (3 hours). This is a preventive circuit breaker to prevent billing surprises in case a user starts recording/streaming and leaves the room. */
		maxDuration?: number;
		/** Specifies the background color of the stream, formatted as \#rrggbb or \#aarrggbb string. */
		backgroundColor?: string;
		/** UUID for a streaming or recording session. Used when multiple streaming or recording sessions are running for single room. */
		instanceId?: string;
		/** The type of recording that will be started. */
		type?: 'cloud' | 'cloud-audio-only' | 'raw-tracks';
		/** An object specifying the way participants’ videos are laid out in the live stream. See given layout configs for description of fields. Preset must be defined. */
		layout?: DailyDailyStreamingLayoutConfigInput;
		/** Specifies the types of recording-associated data outputs ("event-json", "transcript-webvtt", "chat-webvtt") to start. Value must be an array listing the requested data outputs. */
		dataOutputs?: Array<string>;
	};
	'recordings.stop': {
		room_name: string;
	};
	'recordings.testOciBucket': {
		/** Which bucket property to test. Defaults to `recordings_bucket`. */
		property?: 'recordings_bucket' | 'transcription_bucket';
		/** Test the property set on this room instead of the domain-level property. There is no fallback to the domain configuration: if the room does not set the property, the request returns a `400`. */
		roomName?: string;
	};
	'recordings.update': {
		room_name: string;
		/** Property that specifies the output width of the given stream. */
		width?: number;
		/** Property that specifies the output height of the given stream. */
		height?: number;
		/** Property that specifies the video frame rate per second. */
		fps?: number;
		/** Property that specifies the video bitrate for the output video in kilobits per second (kbps). */
		videoBitrate?: number;
		/** Property that specifies the audio bitrate for the output audio in kilobits per second (kbps). */
		audioBitrate?: number;
		/** Amount of time in seconds to wait before ending a recording or live stream when the room is idle (e.g. when all users have muted video and audio). Default: 300 (seconds). Note: Once the timeout has been reached, it typically takes an additional 1-3 minutes for the recording or live stream to be… */
		minIdleTimeOut?: number;
		/** Maximum duration in seconds after which recording/streaming is forcefully stopped. Default: \`15000\` seconds (3 hours). This is a preventive circuit breaker to prevent billing surprises in case a user starts recording/streaming and leaves the room. */
		maxDuration?: number;
		/** Specifies the background color of the stream, formatted as \#rrggbb or \#aarrggbb string. */
		backgroundColor?: string;
		/** UUID for a streaming or recording session. Used when multiple streaming or recording sessions are running for single room. */
		instanceId?: string;
		/** specify type of recording (`cloud`, `raw-tracks`, `local`) to start. Particular recording type must be enabled for the room or domain with enable_recording property. */
		type?: string;
		/** An object specifying the way participants’ videos are laid out in the live stream. See given layout configs for description of fields. Preset must be defined. */
		layout?: DailyDailyStreamingLayoutConfigInput;
	};
	'rooms.create': {
		name?: string;
		privacy?: string;
		properties?: DailyRoomPropertiesInput;
	};
	'rooms.createMany': {
		rooms?: Array<{
			name?: string;
			privacy?: string;
			properties?: DailyRoomPropertiesInput;
		}>;
	};
	'rooms.delete': {
		room_name: string;
	};
	'rooms.deleteMany': Record<string, never>;
	'rooms.get': {
		room_name: string;
	};
	'rooms.list': {
		/** Sets the number of rooms listed */
		limit?: number;
		/** Returns room objects created before a provided room id */
		ending_before?: string;
		/** Returns room objects created after a provided room id */
		starting_after?: string;
	};
	'rooms.sendMessage': {
		room_name: string;
		/** A javascript object that can be serialized into JSON. Data sent must be within the 4kb size limit. */
		data?: Record<string, DailyJsonValue>;
		/** Determines who will recieve the message. It can be either a participant session_id, or `*`. The `*` value is the default, and means that the message is a "broadcast" message intended for all participants. */
		recipient?: string;
	};
	'rooms.update': {
		room_name: string;
		privacy?: string;
		properties?: DailyRoomPropertiesInput;
	};
	'sessions.getData': {
		room_name: string;
	};
	'sessions.setData': {
		room_name: string;
		/** A javascript object that can be serialized into JSON. Defaults to `{}`. */
		data?: Record<string, DailyJsonValue>;
		/** `replace` to replace the existing meeting session data object or `shallow-merge` to merge with it. */
		mergeStrategy?: 'replace' | 'shallow-merge';
		/** Optional list of keys to delete from the existing meeting session data object when using `shallow-merge`. */
		keysToDelete?: Array<string>;
	};
	'sipCalls.refer': {
		room_name: string;
		sessionId?: string;
		toEndPoint?: string;
	};
	'sipCalls.transfer': {
		room_name: string;
		sessionId?: string;
		/** the SIP/phoneNumber endpoint to transfer the call to. */
		toEndPoint?: string;
		/** The `id` of a [purchased phone number](/reference/rest-api/phone-numbers/list-purchased) on the domain, not the phone number itself. The phone number associated with this `id` is displayed as the caller ID on the called phone. */
		callerId?: string;
		/** The name the destination device shows for the incoming call: the display-name of the SIP `From` header. Only valid when `toEndPoint` is a SIP address, and not accepted by `/sipRefer`. Max 70 characters; `"`, `\` and control characters are rejected. A back-to-back user agent (B2BUA) between Daily… */
		callerName?: string;
		/** number of seconds to wait before dialing the extension, once dialed number is connected. */
		waitBeforeExtensionDialSec?: number;
		/** the extension to dial after dialed number is connected. e.g. `1234` */
		extension?: string;
	};
	'sipClients.create': {
		/** SIP username: letters, digits, '-' and '_' (a room name), optionally followed by .<number> (e.g. myroom.0). Up to 64 chars. Must be unique within your domain. */
		username: string;
		/** Optional. 12-64 chars with at least one letter and one digit. If omitted, a password is generated and returned once in the response. */
		password?: string;
		/** Optional TTL in seconds (60-2592000). The client is removed automatically after it elapses. Omit for a long-lived client. */
		expires_in_seconds?: number;
	};
	'sipClients.delete': {
		username: string;
	};
	'sipClients.get': {
		username: string;
	};
	'sipClients.list': {
		/** Max results (1-100, default 50). */
		limit?: number;
		/** Number of results to skip (default 0). */
		offset?: number;
	};
	'sipClients.rotate': {
		username: string;
		/** Optional. 12-64 chars with at least one letter and one digit. If omitted, a new password is generated. */
		password?: string;
	};
	'sipTrunks.create': {
		/** Lowercase alphanumeric, 3-63 chars, no hyphens; the combined `<domain>-<trunk_name>` label must be <= 63 chars. Immutable after create. */
		trunk_name: string;
		/** Free text (max 2048). Echoed to your webhook as trunk.description. */
		description?: string;
		/** Room-creation properties, passed to room create. An optional `sip` block (applied at dial-in start) may set display name, codecs, video_settings, dialin_config, etc. Trunk rooms always use the Daily SIP provider, so `sip.provider`, if set, must be `"daily"`. Absolute `exp`/`nbf` are rejected -… */
		room_template: Record<string, DailyJsonValue>;
		notification: {
			/** HTTPS URL Daily POSTs sip_trunk.incoming to. Required. */
			webhook_url: string;
			/** Base64 secret for the X-Siptrunk-Signature header. Optional - Daily generates one if omitted. */
			hmac?: string;
		};
		trunk_config?: {
			/** IPv4 addresses or canonical CIDR blocks (max 25) allowed to send INVITEs. */
			allowed_ips?: Array<string>;
			credential?: {
				username?: string;
				/** Write-only (never returned by GET). 12-64 chars, at least one letter and one digit. */
				password?: string;
			};
			/** Set true to accept calls with NO admission control (dev/testing only). A trunk must be gated (allowed_ips and/or credential) XOR explicitly open. */
			is_open?: boolean;
			/** Provisioned-room lifetime in seconds (60-86400). */
			exp_offset?: number;
		};
		enabled?: boolean;
	};
	'sipTrunks.delete': {
		id: string;
	};
	'sipTrunks.get': {
		id: string;
	};
	'sipTrunks.list': {
		/** Max results (1-100, default 20). */
		limit?: number;
		starting_after?: string;
		ending_before?: string;
		/** Substring match. */
		trunk_name?: string;
		/** Substring match. */
		description?: string;
		enabled?: boolean;
	};
	'sipTrunks.update': {
		id: string;
		description?: string;
		room_template?: Record<string, DailyJsonValue>;
		notification?: {
			webhook_url?: string;
			/** A base64 value sets it; null rotates it (fresh secret); omit to keep the current one. */
			hmac?: string | null;
		};
		trunk_config?: {
			allowed_ips?: Array<string>;
			credential?: {
				username?: string;
				password?: string;
			} | null;
			is_open?: boolean;
			exp_offset?: number;
		};
		enabled?: boolean;
	};
	'transcripts.delete': {
		transcriptId: string;
	};
	'transcripts.get': {
		transcriptId: string;
	};
	'transcripts.getAccessLink': {
		transcriptId: string;
	};
	'transcripts.list': {
		limit?: number;
		ending_before?: string;
		starting_after?: string;
		roomId?: string;
		room_name?: string;
		mtgSessionId?: string;
	};
	'transcripts.start': {
		room_name: string;
		/** See Deepgram's documentation for [`language`](https://developers.deepgram.com/docs/language) */
		language?: string;
		/** See Deepgram's documentation for [`model`](https://developers.deepgram.com/docs/model) */
		model?: string;
		/** This field is deprecated, use `model` instead */
		tier?: string;
		/** See Deepgram's documentation for [`profanity filter`](https://developers.deepgram.com/docs/profanity-filter) */
		profanity_filter?: boolean;
		/** See Deepgram's documentation for [`punctuate`](https://developers.deepgram.com/docs/punctuation) */
		punctuate?: boolean;
		/** See Deepgram's documentation for [`endpointing`](https://developers.deepgram.com/docs/endpointing) */
		endpointing?: number | boolean;
		/** See Deepgram's documentation for [`redact`](https://developers.deepgram.com/docs/redaction) */
		redact?: boolean | Array<string> | Array<boolean>;
		/** Specify any Deepgram parameters. See Deepgram's documentation for [available streaming options](https://developers.deepgram.com/docs/features-overview) */
		extra?: Record<string, DailyJsonValue>;
		/** Whether Deepgram's raw response should be included in all transcription messages */
		includeRawResponse?: boolean;
		/** A developer provided ID of an instance, which is used for multi-instance transcription. */
		instanceId?: string;
		/** A list of participant IDs to be transcribed. Only the participant IDs included in this array will be processed. */
		participants?: Array<string>;
		/** The geographic region where transcription is processed. Set to `eu` to ensure transcription data stays within the European Union. */
		transcription_geo?: 'global' | 'eu';
	};
	'transcripts.stop': {
		room_name: string;
		instanceId?: string;
	};
	'transcripts.update': {
		room_name: string;
		/** instanceId to be updated. */
		instanceId?: string;
		/** A list of participant IDs to be transcribed. Only the participant IDs included in this array will be processed */
		participants?: Array<string>;
	};
	'webhooks.create': {
		/** The webhook server endpoint that was provided. */
		url?: string;
		/** The basic auth credentials that will be used to POST to the webhook URL. */
		basicAuth?: string;
		/** The retry configuration for this webhook endpoint to use. The default is circuit-breaker. */
		retryType?: 'circuit-breaker' | 'exponential';
		/** The set of event types this webhook is subscribed to. Deliveries can be duplicated, and in rare cases a duplicate `participant.joined` or `participant.left` delivery carries a different `id` than the original. Deduplicate those two events on the event `type` plus the payload's `session_id`… */
		eventTypes?: Array<
			| 'recording.ready-to-download'
			| 'recording.started'
			| 'recording.error'
			| 'streaming.started'
			| 'streaming.updated'
			| 'streaming.ended'
			| 'streaming.error'
			| 'streaming.warning'
			| 'meeting.started'
			| 'meeting.ended'
			| 'participant.joined'
			| 'participant.left'
			| 'waiting-participant.joined'
			| 'waiting-participant.left'
			| 'batch-processor.job-finished'
			| 'batch-processor.error'
			| 'dialout.connected'
			| 'dialout.error'
			| 'dialout.stopped'
			| 'dialout.warning'
			| 'dialout.answered'
			| 'dialin.ready'
			| 'dialin.connected'
			| 'dialin.error'
			| 'dialin.stopped'
			| 'dialin.warning'
			| 'transcript.ready-to-download'
			| 'transcript.started'
			| 'transcript.error'
			| 'calltransfer.triggered'
			| 'calltransfer.initiated'
			| 'calltransfer.answered'
			| 'calltransfer.completed'
		>;
		/** A secret that can be used to verify the signature of the webhook. If not provided, an hmac will be provisioned for you and returned. */
		hmac?: string;
	};
	'webhooks.delete': {
		id: string;
	};
	'webhooks.get': {
		id: string;
	};
	'webhooks.list': Record<string, never>;
	'webhooks.update': {
		id: string;
		/** The webhook server endpoint that was provided. */
		url?: string;
		/** The basic auth credentials that will be used to POST to the webhook URL. */
		basicAuth?: string;
		/** The retry configuration for this webhook endpoint to use. The default is circuit-breaker. */
		retryType?: 'circuit-breaker' | 'exponential';
		/** The set of event types this webhook is subscribed to. Deliveries can be duplicated, and in rare cases a duplicate `participant.joined` or `participant.left` delivery carries a different `id` than the original. Deduplicate those two events on the event `type` plus the payload's `session_id`… */
		eventTypes?: Array<
			| 'recording.ready-to-download'
			| 'recording.started'
			| 'recording.error'
			| 'streaming.started'
			| 'streaming.updated'
			| 'streaming.ended'
			| 'streaming.error'
			| 'streaming.warning'
			| 'meeting.started'
			| 'meeting.ended'
			| 'participant.joined'
			| 'participant.left'
			| 'waiting-participant.joined'
			| 'waiting-participant.left'
			| 'batch-processor.job-finished'
			| 'batch-processor.error'
			| 'dialout.connected'
			| 'dialout.error'
			| 'dialout.stopped'
			| 'dialout.warning'
			| 'dialout.answered'
			| 'dialin.ready'
			| 'dialin.connected'
			| 'dialin.error'
			| 'dialin.stopped'
			| 'dialin.warning'
			| 'transcript.ready-to-download'
			| 'transcript.started'
			| 'transcript.error'
			| 'calltransfer.triggered'
			| 'calltransfer.initiated'
			| 'calltransfer.answered'
			| 'calltransfer.completed'
		>;
		/** A secret that can be used to verify the signature of the webhook. */
		hmac?: string;
	};
};

export type DailyOperationOutputs = {
	'dialIn.updatePinlessCall': DailyJsonValue;
	'dialInConfigs.create': DailyDomainDialinConfigInfoRes;
	'dialInConfigs.delete': {
		status?: string | null;
	};
	'dialInConfigs.get': DailyDomainDialinConfigInfoRes;
	'dialInConfigs.list': {
		total_count?: number | null;
		data?: Array<{
			/** A unique, opaque ID for this object. You can use this ID in API calls, and in paginated list operations. */
			id?: string | null;
			/** describe the type of configuration. It can be pinless_dialin or pin_dialin. */
			type?: string | null;
			config?: DailyDomainDialinConfigCreateReq | null;
		}> | null;
	};
	'dialInConfigs.update': DailyDomainDialinConfigInfoRes;
	'dialOut.sendDtmf': DailyJsonValue;
	'dialOut.start': {
		ok?: string | null;
		sessionId?: string | null;
	};
	'dialOut.stop': DailyJsonValue;
	'domain.get': {
		domain_name?: string | null;
		domain_id?: string | null;
		config?: {
			/** Whether "Powered by Daily" displays in the in-call UI. */
			hide_daily_branding?: boolean | null;
			/** (For meetings that open in a separate browser tab.) When a user clicks on the in-call menu bar's "leave meeting" button, the browser loads this URL. A query string that includes a parameter of the form `recent-call=<domain>/<room>` is appended to the URL. On mobile, you can redirect to a deep… */
			redirect_on_meeting_exit?: string | null;
			/** Optional allowlist restricting where `redirect_on_meeting_exit` may send participants, including from [self-signed tokens](/docs/guides/privacy-and-security/self-signing-tokens). Unset (the default) permits any destination; an empty array permits none. Entries are hostnames, optionally prefixed… */
			redirect_on_meeting_exit_allowed_hosts?: Array<string> | null;
			/** Sets a URL that will receive a webhook when a user joins a room. ⚠️ In place of the `meeting_join_hook`, we recommend setting up a [webhook](/products/rest-api/webhooks) and listening for the [`participant.joined`](/products/rest-api/webhooks/events/participant-joined) event. */
			meeting_join_hook?: string | null;
			/** Email us at help@daily.co to turn on HIPAA. Learn more about [our HIPAA compliance](https://www.daily.co/hipaa-compliance). */
			hipaa?: boolean | null;
			/** Whether to automatically start recording when an Intercom support agent joins an Intercom-created call. Please see our [Intercom Messenger App page](https://www.daily.co/intercom) for more information. ⚠️This method is read-only; please contact us if you'd like to enable intercom call… */
			intercom_auto_record?: boolean | null;
			intercom_manual_record?: string | null;
			sfu_impl?: string | null;
			sfu_switchover?: number | null;
			switchover_impl?: string | null;
			/** The default language for the video call UI, for all calls. If you set the language at this domain level, you can still override the setting for specific rooms in [a room's configuration properties](/products/rest-api/rooms/config), or for a specific participant in a [meeting… */
			lang?: string | null;
			webhook_meeting_end?: string | null;
			recordings_bucket?: {
				bucket_name?: string | null;
				bucket_region?: string | null;
			} | null;
			max_live_streams?: number | null;
			max_streaming_instances_per_room?: number | null;
			enable_daily_logger?: boolean | null;
			/** Determines whether participants enter a waiting room with a camera, mic, and browser check before joining a call in any room under this domain. ⚠️ You must be using [Daily Prebuilt](https://daily.co/blog/daily-prebuilt-video-chat) to use `enable_prejoin_ui`. */
			enable_prejoin_ui?: boolean | null;
			/** Sets whether participants in a room see a closed captions button in their Daily Prebuilt call tray. When the closed caption button is clicked, closed captions are displayed locally. When set to `true`, a closed captions button appears in the call tray. When set to `false`, the closed captions… */
			enable_live_captions_ui?: boolean | null;
			/** Determines whether the network button, and the network panel it reveals on click, appears across all rooms belonging to this domain. ⚠️ You must be using [Daily Prebuilt](https://daily.co/blog/daily-prebuilt-video-chat) to use `enable_network_ui`. */
			enable_network_ui?: boolean | null;
			disable_rate_limiting?: boolean | null;
			attach_callobject_to_window?: boolean | null;
			/** Enable gapless transcoded audio for `raw-tracks` recordings in all rooms under this domain. When set, each participant's audio track is decoded, gaps (muted mic, idle periods, packet loss) are filled with silence, and the track is re-encoded as a continuous file. Affects audio tracks only; video… */
			enable_raw_tracks_transcoded_audio?: string | null;
		} | null;
	};
	'domain.update': DailyJsonValue;
	'jobs.delete': {
		id?: string | null;
		jobId?: string | null;
		status?: string | null;
		preset?: string | null;
		created_at?: number | null;
		updated_at?: number | null;
		error?: Record<string, DailyJsonValue> | null;
	};
	'jobs.get': {
		id?: string | null;
		jobId?: string | null;
		status?: string | null;
		preset?: string | null;
		created_at?: number | null;
		updated_at?: number | null;
		error?: Record<string, DailyJsonValue> | null;
	};
	'jobs.getAccessLink': {
		download_link?: string | null;
		expires?: number | null;
	};
	'jobs.list': {
		data?: Array<{
			id?: string | null;
			jobId?: string | null;
			status?: string | null;
			preset?: string | null;
			created_at?: number | null;
			updated_at?: number | null;
			error?: Record<string, DailyJsonValue> | null;
		}> | null;
		total_count?: number | null;
	};
	'jobs.submit': {
		id?: string | null;
		jobId?: string | null;
		status?: string | null;
		preset?: string | null;
		created_at?: number | null;
		updated_at?: number | null;
		error?: Record<string, DailyJsonValue> | null;
	};
	'liveStreams.addDestinations': DailyJsonValue;
	'liveStreams.removeDestinations': DailyJsonValue;
	'liveStreams.start': DailyJsonValue;
	'liveStreams.stop': DailyJsonValue;
	'liveStreams.update': DailyJsonValue;
	'logs.list': {
		logs?: Array<{
			time?: string | null;
			clientTime?: string | null;
			message?: string | null;
			mtgSessionId?: string | null;
			userSessionId?: string | null;
			peerId?: string | null;
			domainName?: string | null;
			level?: number | null;
			code?: number | null;
		}> | null;
	};
	'logs.listApiRequests': Array<{
		/** An ID identifying the log that was generated. */
		id?: string | null;
		/** The user ID associated with the owner of the account. */
		userId?: string | null;
		/** The domain ID associated with this log statement. */
		domainId?: string | null;
		/** The source of this log statement. This will be `"api"` or `"webhook"`. */
		source?: string | null;
		/** The originating IP address of this request. */
		ip?: string | null;
		/** The HTTP method used for this request. */
		method?: string | null;
		/** The API route that was queried. */
		url?: string | null;
		/** The HTTP status code returned by the endpoint. */
		status?: number | null;
		/** The timestamp representing when the record was created. */
		createdAt?: string | null;
		/** A JSON string representing the request body of this API request. */
		request?: string | null;
		/** A JSON string representing the response body of this API request. */
		response?: string | null;
	}>;
	'meetingTokens.create': {
		token?: string | null;
	};
	'meetingTokens.get': {
		room_name?: string | null;
		is_owner?: boolean | null;
		user_name?: string | null;
		start_video_off?: boolean | null;
		start_audio_off?: boolean | null;
		lang?: string | null;
	};
	'meetings.get': DailyMeetingsMeetingGetRes;
	'meetings.list': {
		/** Total number of meetings matching the query. */
		total_count?: number | null;
		data?: Array<{
			/** Unique meeting session ID. */
			id?: string | null;
			/** The room name the meeting took place in. */
			room?: string | null;
			/** Unix timestamp of when the meeting started. */
			start_time?: number | null;
			/** Duration of the meeting in seconds. */
			duration?: number | null;
			/** Whether the meeting is currently in progress. */
			ongoing?: boolean | null;
			/** Peak number of simultaneous participants during the meeting. */
			max_participants?: number | null;
			participants?: Array<{
				/** The user ID if set on the meeting token, otherwise null. */
				user_id?: string | null;
				/** Unique participant session ID. */
				participant_id?: string | null;
				/** Display name of the participant. */
				user_name?: string | null;
				/** Unix timestamp of when this participant joined. */
				join_time?: number | null;
				/** How long this participant was in the meeting, in seconds. */
				duration?: number | null;
			}> | null;
		}> | null;
	};
	'meetings.listParticipants': DailyMeetingParticipantsGetRes;
	'participants.eject': {
		ejectedIds?: Array<string> | null;
	};
	'participants.list': DailyRoomsRoomNamePresenceGetRes;
	'participants.updatePermissions': DailyJsonValue;
	'phoneNumbers.buy': Record<string, DailyJsonValue>;
	'phoneNumbers.list': DailyJsonValue;
	'phoneNumbers.listAvailable': DailyJsonValue;
	'phoneNumbers.release': {
		status?: string | null;
	};
	'presence.list': {
		[key: string]: Array<{
			/** The room name. */
			room?: string | null;
			/** Unique participant session ID. */
			id?: string | null;
			/** The user ID if set on the meeting token, otherwise null. */
			userId?: string | null;
			/** Display name of the participant. */
			userName?: string | null;
			/** The meeting session ID. */
			mtgSessionId?: string | null;
			/** ISO 8601 timestamp of when this participant joined. */
			joinTime?: string | null;
			/** How long this participant has been in the meeting, in seconds. */
			duration?: number | null;
		}>;
	};
	'recordings.delete': {
		deleted?: boolean | null;
		id?: string | null;
		s3_bucket?: string | null;
		s3_region?: string | null;
		s3_key?: string | null;
		/** The storage provider the recording was written to. `aws` for Amazon S3 (including Daily's own storage), `oci` for OCI Object Storage. Returned only for recordings stored in a customer-managed bucket; absent for recordings held in Daily's own storage. */
		storage_provider?: string | null;
	};
	'recordings.get': {
		/** A unique, opaque ID for this object. You can use this ID in API calls, and in paginated list operations. */
		id?: string | null;
		/** The name of the [room](/reference/rest-api/rooms). */
		room_name?: string | null;
		/** When the recording started. This is a unix timestamp (seconds since the epoch). */
		start_ts?: number | null;
		status?: string | null;
		/** The maximum number of participants that were ever in this room together during the meeting session that was recorded. */
		max_participants?: number | null;
		/** How many seconds long the recording is, approximately. This property is not returned for recordings that are in-progress. */
		duration?: number | null;
		/** Deprecated. */
		share_token?: string | null;
		/** The S3 Key associated with this recording. */
		s3key?: string | null;
		/** The meeting session ID for this recording. */
		mtgSessionId?: string | null;
		/** If the recording is a raw-tracks recording, a tracks field will be provided. If role permissions have been removed, the tracks field may be null. */
		tracks?: Array<{
			/** The size of the file. */
			size?: number | null;
			/** The type of track file, audio or video. */
			type?: string | null;
			/** The S3 Key associated with this partiicular track file. */
			s3key?: string | null;
		}> | null;
		/** The storage provider the recording was written to. `aws` for Amazon S3 (including Daily's own storage), `oci` for OCI Object Storage. */
		storage_provider?: string | null;
	};
	'recordings.getAccessLink': {
		download_link?: DailySignedRecordingLink | null;
		expires?: number | null;
		/** The storage provider the recording was written to. `aws` for Amazon S3 (including Daily's own storage), `oci` for OCI Object Storage. */
		storage_provider?: string | null;
		/** Present and `true` only when the requested `valid_for_secs` exceeded the maximum lifetime allowed for where this recording is stored, and the link was signed for the shorter lifetime instead. Absent otherwise. `expires` always reports the lifetime actually granted, so a client that reads… */
		validity_capped?: boolean | null;
	};
	'recordings.list': {
		total_count?: number | null;
		data?: Array<{
			id?: string | null;
			start_ts?: number | null;
			status?: string | null;
			max_participants?: number | null;
			share_token?: string | null;
			s3key?: string | null;
			mtgSessionId?: string | null;
			/** The storage provider the recording was written to. `aws` for Amazon S3 (including Daily's own storage), `oci` for OCI Object Storage. */
			storage_provider?: string | null;
		}> | null;
	};
	'recordings.start': DailyJsonValue;
	'recordings.stop': DailyJsonValue;
	'recordings.testOciBucket': {
		success?: boolean | null;
		/** The configuration that was tested. Returned **only** when `property` is `recordings_bucket` (the default). Exactly one of `recordings_bucket` or `transcription_bucket` is present in a response, never both. */
		recordings_bucket?: DailyRecordingsBucket | null;
		/** The configuration that was tested. Returned **only** when `property` is `transcription_bucket`. Exactly one of `recordings_bucket` or `transcription_bucket` is present in a response, never both. */
		transcription_bucket?: DailyTranscriptionBucket | null;
		/** The object key of the test file written to your bucket. */
		test_file_key?: string | null;
		/** A presigned link to the test file, valid for one hour. Only a real link when `allow_api_access` is `true`; otherwise a short string explaining that no link was generated. */
		download_link?: string | null;
		/** When `download_link` expires, as a unix timestamp. Returned only when `allow_api_access` is `true`. */
		expires?: number | null;
	};
	'recordings.update': DailyJsonValue;
	'rooms.create': {
		id?: string | null;
		name?: string | null;
		api_created?: boolean | null;
		privacy?: string | null;
		url?: string | null;
		created_at?: string | null;
		config?: DailyDailyRoomConfig | null;
	};
	'rooms.createMany': Array<DailyRoomsRoomNameGetRes>;
	'rooms.delete': {
		deleted?: boolean | null;
		name?: string | null;
	};
	'rooms.deleteMany': {
		deleted_count?: number | null;
	};
	'rooms.get': DailyRoomsRoomNameGetRes;
	'rooms.list': {
		total_count?: number | null;
		data?: Array<{
			id?: string | null;
			name?: string | null;
			api_created?: boolean | null;
			privacy?: string | null;
			url?: string | null;
			created_at?: string | null;
			config?: {
				start_video_off?: boolean | null;
			} | null;
		}> | null;
	};
	'rooms.sendMessage': DailyJsonValue;
	'rooms.update': DailyJsonValue;
	'sessions.getData': DailyJsonValue;
	'sessions.setData': DailyJsonValue;
	'sipCalls.refer': {
		error?: string | null;
		info?: string | null;
	};
	'sipCalls.transfer': DailyJsonValue;
	'sipClients.create': {
		username?: string | null;
		domain?: string | null;
		sip_uri?: string | null;
		password?: string | null;
		expires_at?: string | null;
	};
	'sipClients.delete': {
		status?: string | null;
	};
	'sipClients.get': {
		username?: string | null;
		domain?: string | null;
		sip_uri?: string | null;
		expires_at?: string | null;
	};
	'sipClients.list': {
		sip_clients?: Array<{
			username?: string | null;
			domain?: string | null;
			sip_uri?: string | null;
			expires_at?: string | null;
		}> | null;
		total?: number | null;
		limit?: number | null;
		offset?: number | null;
	};
	'sipClients.rotate': {
		username?: string | null;
		domain?: string | null;
		sip_uri?: string | null;
		password?: string | null;
		expires_at?: string | null;
	};
	'sipTrunks.create': {
		id?: string | null;
		description?: string | null;
		trunk_name?: string | null;
		sip_uri?: string | null;
		enabled?: boolean | null;
		config?: Record<string, DailyJsonValue> | null;
	};
	'sipTrunks.delete': {
		/** Daily accepted the call; it answered with no body. */
		success: true;
	};
	'sipTrunks.get': {
		id?: string | null;
		description?: string | null;
		trunk_name?: string | null;
		sip_uri?: string | null;
		enabled?: boolean | null;
		config?: Record<string, DailyJsonValue> | null;
	};
	'sipTrunks.list': {
		total_count?: number | null;
		data?: Array<{
			id?: string | null;
			description?: string | null;
			trunk_name?: string | null;
			sip_uri?: string | null;
			enabled?: boolean | null;
			config?: Record<string, DailyJsonValue> | null;
		}> | null;
	};
	'sipTrunks.update': {
		id?: string | null;
		description?: string | null;
		trunk_name?: string | null;
		sip_uri?: string | null;
		enabled?: boolean | null;
		config?: Record<string, DailyJsonValue> | null;
	};
	'transcripts.delete': {
		/** A unique, opaque ID for this object. You can use this ID in API calls, and in paginated list operations. */
		transcriptId?: string | null;
		/** The ID of the domain [domain](/reference/rest-api/domain). */
		domainId?: string | null;
		/** The ID of the room [room](/reference/rest-api/rooms). */
		roomId?: string | null;
		/** The meeting session ID for this transcription. */
		mtgSessionId?: string | null;
		status?: string | null;
		/** Whether the transcription has been stored in a WebVTT file. See [transcription storage](/docs/guides/features/transcription#storage). */
		isVttAvailable?: boolean | null;
		/** Transcription length in seconds */
		duration?: number | null;
		/** Object representing the storage location for the transcript if `transcription_bucket` is defined. */
		outParams?: {
			s3key?: string | null;
			bucket?: string | null;
			region?: string | null;
			/** The storage provider the transcript was written to. `aws` for Amazon S3 (including Daily's own storage), `oci` for OCI Object Storage. */
			storage_provider?: string | null;
		} | null;
		/** When the transcript record was created (i.e. transcription started). */
		created_at?: string | null;
	};
	'transcripts.get': {
		/** A unique, opaque ID for this object. You can use this ID in API calls, and in paginated list operations. */
		transcriptId?: string | null;
		/** The Id of the [domain](/reference/rest-api/domain). */
		domainId?: string | null;
		/** The id of the [room](/reference/rest-api/rooms). */
		roomId?: string | null;
		/** The meeting session ID for this transcription. */
		mtgSessionId?: string | null;
		status?: string | null;
		/** Whether the transcription has been stored in a WebVTT file. See [transcription storage](/docs/guides/features/transcription#storage). */
		isVttAvailable?: boolean | null;
		/** How many seconds long the transcription is, approximately. */
		duration?: number | null;
		/** Object representing the storage location for the transcript if `transcription_bucket` is defined. */
		outParams?: {
			s3key?: string | null;
			bucket?: string | null;
			region?: string | null;
			/** The storage provider the transcript was written to. `aws` for Amazon S3 (including Daily's own storage), `oci` for OCI Object Storage. */
			storage_provider?: string | null;
		} | null;
		/** If `status` is `t_error`, this provide the description of the error, otherwise `null`. */
		error?: string | null;
		/** When the transcript record was created (i.e. transcription started). */
		created_at?: string | null;
		/** When the transcript record was last updated. */
		updated_at?: string | null;
	};
	'transcripts.getAccessLink': {
		/** A unique, opaque ID for this object. You can use this ID in API calls, and in paginated list operations. */
		transcriptId?: string | null;
		link?: DailySignedTranscriptLink | null;
		/** Object representing the storage location for the transcript if `transcription_bucket` is defined. */
		outParams?: {
			s3key?: string | null;
			bucket?: string | null;
			region?: string | null;
			/** The storage provider the transcript was written to. `aws` for Amazon S3 (including Daily's own storage), `oci` for OCI Object Storage. */
			storage_provider?: string | null;
		} | null;
	};
	'transcripts.list': {
		total_count?: number | null;
		data?: Array<{
			/** A unique, opaque ID for this object. You can use this ID in API calls, and in paginated list operations. */
			transcriptId?: string | null;
			/** The Id of the domain [domain](/reference/rest-api/domain). */
			domainId?: string | null;
			/** The id of the room [room](/reference/rest-api/rooms). */
			roomId?: string | null;
			/** The meeting session ID for this transcription. */
			mtgSessionId?: string | null;
			status?: string | null;
			/** Whether the transcription has been stored in a WebVTT file. See [transcription storage](/docs/guides/features/transcription#storage). */
			isVttAvailable?: boolean | null;
			/** How many seconds long the transcription is, approximately. */
			duration?: number | null;
			/** When the transcript record was created (i.e. transcription started). */
			created_at?: string | null;
			/** When the transcript record was last updated. */
			updated_at?: string | null;
		}> | null;
	};
	'transcripts.start': DailyJsonValue;
	'transcripts.stop': DailyJsonValue;
	'transcripts.update': DailyJsonValue;
	'webhooks.create': DailyWebhook;
	'webhooks.delete': {
		/** Daily accepted the call; it answered with no body. */
		success: true;
	};
	'webhooks.get': Array<DailyWebhook>;
	'webhooks.list': Array<DailyWebhook>;
	'webhooks.update': DailyWebhook;
};
