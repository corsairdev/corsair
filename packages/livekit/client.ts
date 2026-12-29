// The vendor supplies different record shapes per operation. Validate each at the boundary before using its fields.

import { createHmac } from 'node:crypto';
import { FileInputSchema, resolveFileInput, toFileOutput } from 'corsair/http';

function sign(key: string, apiId: string, video: object, sip?: object) {
	const now = Math.floor(Date.now() / 1000);
	const token = [
		{ alg: 'HS256', typ: 'JWT' },
		{ iss: apiId, nbf: now - 5, exp: now + 120, video, sip },
	]
		.map((v) => Buffer.from(JSON.stringify(v)).toString('base64url'))
		.join('.');
	return (
		token + '.' + createHmac('sha256', key).update(token).digest('base64url')
	);
}

import { ApiError } from 'corsair/http';
import { routes } from './endpoints/routes';

function retryAfter(response: Response) {
	const header = response.headers.get('Retry-After');
	if (!header) return undefined;
	const ms = Number.isFinite(Number(header))
		? Number(header) * 1000
		: Date.parse(header) - Date.now();
	return Number.isFinite(ms) ? Math.max(0, ms) : undefined;
}

class ResponseTooLarge extends Error {
	constructor() {
		super(
			'Response too large. The maximum is 128 MiB. Check the outcome before retrying a write.',
		);
	}
}
async function readBytes(response: Response) {
	const max = 128 * 1024 * 1024;
	if (Number(response.headers.get('content-length')) > max) {
		await response.body?.cancel().catch(() => undefined);
		throw new ResponseTooLarge();
	}
	const reader = response.body?.getReader();
	if (!reader) return Buffer.alloc(0);
	const parts: Uint8Array[] = [];
	let size = 0;
	try {
		while (true) {
			const chunk = await reader.read();
			if (chunk.done) break;
			size += chunk.value.byteLength;
			if (size > max) {
				await reader.cancel();
				throw new ResponseTooLarge();
			}
			parts.push(chunk.value);
		}
		return Buffer.concat(parts);
	} finally {
		reader.releaseLock();
	}
}
async function read(response: Response) {
	return (await readBytes(response)).toString('utf8');
}
const privateField =
	/^(?:turnPassword|turn_password|access_key|account_key|session_token|assumeRoleExternalId|assume_role_external_id|authPassword|auth_password|password|apiKey|accessKey|secret|sessionToken|credentials|streamKey|stream_key|stream|streamOutputs|webhooks|storage|pin|authToken|sasToken|accountKey|secretKey|__proto__|constructor|prototype)$/i;
const userMap =
	/^(?:headers|headersToAttributes|attributesToHeaders|participantAttributes|metadata|tags|labels|attributes|properties|workflows|categories|preferences|custom_fields|customFields|variables|vars)$/;
function scrub(value: unknown): unknown {
	if (Array.isArray(value)) return value.map(scrub);
	if (!value || typeof value !== 'object') return value;
	return Object.fromEntries(
		Object.entries(value)
			.filter(
				([k, v]) =>
					!privateField.test(k) ||
					v === null ||
					(typeof v !== 'object' && typeof v !== 'string'),
			)
			.map(([k, v]) => [
				k,
				k === 'streamResults' && Array.isArray(v)
					? v.map(
							({
								id,
								status,
								error,
								startedAt,
								endedAt,
								duration,
								lastRetryAt,
								retries,
							}) => ({
								id,
								status,
								error,
								startedAt,
								endedAt,
								duration,
								lastRetryAt,
								retries,
							}),
						)
					: userMap.test(k)
						? v
						: callbackField.test(k) && typeof v === 'string'
							? callback(v, false)
							: scrub(v),
			]),
	);
}
// The transport decodes untrusted data. Only the endpoint parser knows the expected response shape.
export async function send(
	resolved: string,
	id: keyof typeof routes,
	// Endpoint schemas determine the field types. The shared serializer handles several request shapes.
	args: Record<string, unknown>,
): Promise<unknown> {
	const route = routes[id];
	const { method, path } = route;
	checkCallbacks(args);
	const fields = { ...args };
	const target = path.replace(/\{([\w-]+)\}/g, (_, name: string) => {
		const value = fields[name];
		if (
			(typeof value !== 'string' && typeof value !== 'number') ||
			!String(value) ||
			/^(?:\.|\.\.)$|[\\/\u0000-\u001f\u007f]/.test(String(value))
		)
			throw new Error('Invalid LiveKit path');
		delete fields[name];
		return encodeURIComponent(String(value));
	});
	const { key, apiId, baseUrl } = JSON.parse(resolved) as {
		key: string;
		apiId: string;
		baseUrl: string;
	};
	if (!key || /[^\x21-\x7e]/.test(key))
		throw new Error('Invalid credential characters');
	const headers = new Headers({ Accept: 'application/json' });
	const server = new URL(
		(baseUrl.includes('://') ? baseUrl : 'https://' + baseUrl).replace(
			/^ws(s?):/i,
			'http$1:',
		),
	);
	if (
		server.username ||
		server.password ||
		/[\\@]/.test(baseUrl.split(/[?#]/)[0] ?? '') ||
		server.pathname !== '/' ||
		!(
			server.protocol === 'https:' ||
			(server.protocol === 'http:' &&
				['localhost', '127.0.0.1', '[::1]'].includes(server.hostname))
		)
	)
		throw new Error('Invalid LiveKit server');
	const url = new URL(server.origin + target);
	const permissions = id.startsWith('egress.')
		? { roomRecord: true }
		: id.startsWith('ingress.')
			? { ingressAdmin: true }
			: id === 'sip.transferParticipant'
				? { roomAdmin: true, room: args.roomName }
				: id.startsWith('sip.')
					? {}
					: id === 'rooms.list'
						? { roomList: true }
						: id === 'rooms.create' ||
								id === 'rooms.createWithPreset' ||
								id === 'rooms.remove'
							? { roomCreate: true }
							: {
									roomAdmin: true,
									room: args.room,
									destinationRoom: args.destinationRoom,
								};
	const sip = id.startsWith('sip.')
		? id.endsWith('Participant')
			? { call: true }
			: { admin: true }
		: undefined;
	headers.set('Authorization', 'Bearer ' + sign(key, apiId, permissions, sip));
	headers.set('Content-Type', 'application/json');
	const body = JSON.stringify(
		id === 'egress.downloadRecording' ? { egressId: args.egressId } : args,
	);
	let response: Response;
	try {
		response = await fetch(url.toString(), {
			method,
			headers,
			body: body,
			redirect: 'manual',
			credentials: 'omit',
			signal: AbortSignal.timeout(60000),
		});
	} catch {
		throw new Error(
			'LiveKit connection failed.' +
				(route.riskLevel === 'read'
					? ''
					: ' Check the outcome before retrying.'),
		);
	}
	if (!response.ok) {
		const code = await errorCode(response);
		throw new ApiError(
			{ method, url: id },
			{
				status: response.status,
				ok: false,
				statusText: 'Request failed',
				url: id,
				body: undefined,
			},
			'LiveKit ' +
				id +
				' failed (' +
				response.status +
				')' +
				(code ? ' ' + code : '') +
				(route.riskLevel !== 'read' && response.status >= 500
					? '. Check the outcome before retrying.'
					: ''),
			{ retryAfter: retryAfter(response) },
		);
	}
	try {
		if (route.empty && (!response.body || response.status === 204)) return null;
		if (route.empty) {
			const data = await read(response);
			if (!data.trim()) return null;
			return scrub(JSON.parse(data));
		}
		const text = await read(response);
		const value = fromProto(JSON.parse(text)) as {
			streamKey?: string;
			items?: {
				egressId?: string;
				fileResults?: { location?: string; size?: string }[];
			}[];
		};
		if (id === 'egress.downloadRecording') {
			const index = Number(args.index ?? 0);
			const file = value?.items?.find(
				(item: { egressId?: string }) => item.egressId === args.egressId,
			)?.fileResults?.[index];
			const location = file?.location;
			if (typeof location !== 'string' || !location.startsWith('https://'))
				throw new StorageError(
					'No downloadable recording at that index. For private files use your storage provider.',
				);
			return recording(location, Number(file?.size) || undefined);
		}
		const clean = scrub(value);
		if (
			id === 'ingress.create' &&
			value.streamKey &&
			clean &&
			typeof clean === 'object'
		)
			return { ...clean, streamKey: value.streamKey };
		return clean;
	} catch (error) {
		if (error instanceof StorageError || error instanceof ResponseTooLarge)
			throw error;
		return undefined;
	}
}
class StorageError extends Error {}
async function recording(location: string, size?: number) {
	const over = {
		message:
			'Recording too large for a 128 MiB download. Open it in your storage provider.',
		size,
		location,
	};
	if (size && size > 128 * 1024 * 1024) return over;
	try {
		const got = await resolveFileInput(
			{ url: location },
			{ maxBytes: 128 * 1024 * 1024, httpsOnly: true },
		);
		return toFileOutput(got.bytes, got.contentType, {
			filename: got.filename,
			maxBytes: 128 * 1024 * 1024,
		});
	} catch (error) {
		if (error instanceof Error && /larger|limit|too large/i.test(error.message))
			return over;
		throw new StorageError(
			'Could not download this recording. Open private files through your storage provider.',
		);
	}
}
function fixedCode(value: unknown): string | undefined {
	return (typeof value === 'string' || typeof value === 'number') &&
		/^[a-zA-Z0-9_.:-]{1,96}$/.test(String(value))
		? String(value)
		: undefined;
}
function details(payload: unknown) {
	const obj =
		payload && typeof payload === 'object'
			? (payload as Record<string, unknown>)
			: {};
	const item = Array.isArray(obj.errors) ? obj.errors[0] : undefined;
	const error =
		obj.error && typeof obj.error === 'object'
			? (obj.error as Record<string, unknown>)
			: undefined;
	const code = fixedCode(
		obj.errorcode ??
			obj.code ??
			obj.errorCode ??
			obj['error-code'] ??
			item?.code ??
			error?.code ??
			obj.type,
	);
	const type = fixedCode(item?.type);
	return [...new Set([code, type].filter(Boolean))].join(' ');
}
async function errorCode(response: Response) {
	try {
		return details(JSON.parse(await read(response)));
	} catch {
		return '';
	}
}

const callbackField = /^webhookUrl$/i;
function callback(value: unknown, writing: boolean) {
	if (typeof value !== 'string' || !/^https?:\/\//i.test(value)) return value;
	let u: URL;
	try {
		u = new URL(value);
	} catch {
		return value;
	}
	if (!u.password) return value;
	if (writing) {
		if (/^(?:\*|%2a){3}$/i.test(u.password))
			throw new Error('Enter the real password for the callback URL.');
		return value;
	}
	return value.replace(/^(https?:\/\/[^\/@]*?:)[^\/@]*@/i, '$1***@');
}
function checkCallbacks(value: unknown): void {
	if (!value || typeof value !== 'object') return;
	for (const [field, entry] of Object.entries(value)) {
		if (userMap.test(field)) continue;
		if (callbackField.test(field)) callback(entry, true);
		else checkCallbacks(entry);
	}
}

// Twirp uses protobuf names by default. Do not rename customer-defined map keys.
const wireFields = new Set([
	'access_key',
	'account_key',
	'account_name',
	'active_recording',
	'add_destinations',
	'add_output_urls',
	'after_id',
	'agent_dispatches',
	'agent_name',
	'agent_protocol',
	'agent_split',
	'allowed_addresses',
	'allowed_numbers',
	'assume_role_arn',
	'assume_role_external_id',
	'at_adjusted',
	'attached_stream_ids',
	'attributes_to_headers',
	'audio_bitrate',
	'audio_codec',
	'audio_features',
	'audio_frequency',
	'audio_mixing',
	'audio_only',
	'audio_quality',
	'audio_track_id',
	'auth_password',
	'auth_realm',
	'auth_username',
	'average_bitrate',
	'await_start_signal',
	'backup_codec_policy',
	'backup_storage_used',
	'bitrate_duplicate',
	'bitrate_padding',
	'browser_version',
	'bypass_transcoding',
	'byte_header',
	'bytes_duplicate',
	'bytes_padding',
	'call_context',
	'call_direction',
	'call_id',
	'call_status',
	'call_status_code',
	'can_manage_agent_session',
	'can_publish',
	'can_publish_data',
	'can_publish_sources',
	'can_receive_sensitive_data',
	'can_subscribe',
	'can_subscribe_metrics',
	'can_update_metadata',
	'capture_all',
	'capture_data',
	'capture_interval',
	'chat_message',
	'chunk_index',
	'client_protocol',
	'clock_rate',
	'compressed_payload',
	'container_name',
	'content_disposition',
	'created_at',
	'created_at_ns',
	'creation_time',
	'creation_time_ms',
	'custom_base_url',
	'data_stream_actual_sender_identity',
	'data_stream_on_behalf_of_identity',
	'data_tracks',
	'debug_info',
	'deleted_at',
	'departure_timeout',
	'dependency_descriptor_forwarder',
	'destination_country',
	'destination_identities',
	'destination_identity',
	'destination_room',
	'destination_sids',
	'device_model',
	'disable_dtx',
	'disable_manifest',
	'disable_red',
	'disabled_codecs',
	'disconnect_reason',
	'dispatch_id',
	'dispatch_rule',
	'dispatch_rule_callee',
	'dispatch_rule_direct',
	'dispatch_rule_id',
	'dispatch_rule_ids',
	'dispatch_rule_individual',
	'display_name',
	'drift_ms',
	'drift_samples',
	'drop_audio_during_dtmf',
	'dummy_start_timestamp_offset',
	'edit_timestamp',
	'egress_id',
	'empty_timeout',
	'enable_transcoding',
	'enabled_codecs',
	'enabled_features',
	'encrypted_packet',
	'encrypted_value',
	'encryption_type',
	'end_offset_ms',
	'end_time',
	'end_timestamp',
	'ended_at',
	'ended_at_ns',
	'error_code',
	'exclude_events',
	'ext_first_timestamp',
	'ext_last_frame_number',
	'ext_last_picture_id',
	'ext_last_sequence_number',
	'ext_last_timestamp',
	'ext_second_last_sequence_number',
	'ext_second_last_timestamp',
	'fec_bytes',
	'fec_packets',
	'fec_packets_discarded',
	'fec_packets_recovered',
	'file_outputs',
	'file_results',
	'file_type',
	'filename_prefix',
	'filename_suffix',
	'filter_params',
	'fmtp_line',
	'force_path_style',
	'force_relay',
	'frame_encoding',
	'frame_rate',
	'from_host',
	'from_uri',
	'gap_histogram',
	'hardware_encoder',
	'header_bytes',
	'header_bytes_duplicate',
	'header_bytes_padding',
	'headers_to_attributes',
	'hide_phone_number',
	'image_codec',
	'image_count',
	'image_outputs',
	'image_results',
	'inbound_addresses',
	'inbound_numbers',
	'inbound_numbers_regex',
	'inbound_password',
	'inbound_username',
	'include_events',
	'include_headers',
	'ingress_id',
	'inline_content',
	'input_type',
	'is_publisher',
	'jitter_current',
	'jitter_max',
	'joined_at',
	'joined_at_ms',
	'key_frame_interval',
	'key_frames',
	'key_idx_used',
	'key_index',
	'kind_details',
	'krisp_enabled',
	'last_fir',
	'last_key_frame',
	'last_key_idx',
	'last_layer_lock_pli',
	'last_marker',
	'last_pli',
	'last_retry_at',
	'last_tl0_pic_idx',
	'layer_lock_plis',
	'live_playlist_location',
	'live_playlist_name',
	'manifest_location',
	'max_call_duration',
	'max_participants',
	'max_playout_delay',
	'media_encryption',
	'media_timeout',
	'mime_type',
	'min_playout_delay',
	'nack_acks',
	'nack_misses',
	'nack_repeated',
	'next_page_token',
	'no_randomness',
	'node_id',
	'ntp_report_drift',
	'ntp_timestamp',
	'num_participants',
	'num_publishers',
	'only_listed_codecs',
	'operation_type',
	'os_version',
	'other_sdks',
	'outbound_address',
	'outbound_number',
	'outbound_password',
	'outbound_username',
	'packet_drift',
	'packet_duplicate_rate',
	'packet_loss_percentage',
	'packet_loss_rate',
	'packet_padding_rate',
	'packet_rate',
	'packet_trailer_features',
	'packets_duplicate',
	'packets_lost',
	'packets_out_of_order',
	'packets_padding',
	'page_token',
	'participant_attributes',
	'participant_egress',
	'participant_id',
	'participant_identity',
	'participant_kind',
	'participant_metadata',
	'participant_name',
	'participant_sid',
	'participant_tracks',
	'participant_video',
	'pcap_file_link',
	'picture_id_used',
	'play_dialtone',
	'play_ringtone',
	'playlist_location',
	'playlist_name',
	'pre_start_time',
	'prefer_screen_share',
	'prevent_transfer',
	'provider_info',
	'pub_handle',
	'rebased_report_drift',
	'received_report_drift',
	'reference_layer_spatial',
	'remove_output_urls',
	'repair_ssrc',
	'replay_enabled',
	'replay_id',
	'reply_to_stream_id',
	'request_id',
	'resource_id',
	'response_timeout_ms',
	'restart_policy',
	'resume_connection',
	'retry_count',
	'revoke_token_ts',
	'ringing_timeout',
	'ringing_timeout_status',
	'room_composite',
	'room_config',
	'room_egress',
	'room_id',
	'room_name',
	'room_prefix',
	'room_preset',
	'rpc_ack',
	'rpc_request',
	'rpc_response',
	'rtp_clock_ticks',
	'rtp_munger',
	'rtp_timestamp',
	'rtp_timestamp_ext',
	'rtt_current',
	'rtt_max',
	'sample_rate',
	'schema_id',
	'screen_share',
	'sdp_cid',
	'second_last_marker',
	'segment_count',
	'segment_duration',
	'segment_outputs',
	'segment_results',
	'sender_report_state',
	'sensitive_input_id',
	'sensitive_inputs',
	'session_token',
	'signing_key',
	'sip_call_id',
	'sip_call_to',
	'sip_dispatch_rule_id',
	'sip_dtmf',
	'sip_from_header',
	'sip_number',
	'sip_request_uri',
	'sip_source_call_id',
	'sip_status',
	'sip_to_header',
	'sip_trunk_id',
	'source_type',
	'spatial_layer',
	'start_offset_ms',
	'start_time',
	'start_timestamp',
	'started_at',
	'started_at_ns',
	'stream_chunk',
	'stream_header',
	'stream_id',
	'stream_key',
	'stream_outputs',
	'stream_results',
	'stream_trailer',
	'sync_streams',
	'target_fps',
	'text_header',
	'thread_id',
	'thread_session_channel',
	'tid_used',
	'tl0_pic_idx_used',
	'to_uri',
	'to_user_override',
	'total_length',
	'track_composite',
	'track_egress',
	'track_id',
	'track_name',
	'track_sid',
	'track_sids',
	'transcribed_participant_identity',
	'transfer_completed_at_ns',
	'transfer_id',
	'transfer_initiated_at_ns',
	'transfer_status',
	'transfer_status_code',
	'transfer_to',
	'trunk_id',
	'trunk_ids',
	'turn_password',
	'unix_micro',
	'updated_at',
	'video_bitrate',
	'video_codec',
	'video_layer_mode',
	'video_only',
	'video_quality',
	'video_track_id',
	'vp8_munger',
	'wait_until_answered',
	'websocket_url',
	'well_known',
]);
function fromProto(value: unknown): unknown {
	if (Array.isArray(value)) return value.map(fromProto);
	if (!value || typeof value !== 'object') return value;
	return Object.fromEntries(
		Object.entries(value).map(([field, data]) => {
			const key = wireFields.has(field)
				? field.replace(/_([a-z])/g, (_, letter: string) =>
						letter.toUpperCase(),
					)
				: field;
			return [key, userMap.test(key) ? data : fromProto(data)];
		}),
	);
}
