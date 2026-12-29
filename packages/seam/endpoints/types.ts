import { z } from 'zod';

/** Ids are accepted as text or as a number, so one read from a reply works as it is. */
const id = z.union([z.string().min(1), z.number()]);
// Replies: a number or text is accepted where the API documents either, so a loose field never hides a result.
const text = z.union([z.string(), z.number()]);
const count = z.union([z.number(), z.string()]);
const flag = z.union([z.boolean(), z.number(), z.string()]);
// Custom metadata, by its key.
const map = z.record(z.string(), z.json());

/** An exact moment, such as 2027-06-01T12:00:00Z. */
const instant = z.iso.datetime({ offset: true });
const email = z.email();

const accessCodeReplySchema = z.looseObject({
	access_code_id: text.nullish(),
	allow_external_modifications: flag.nullish(),
	code: text.nullish(),
	common_code_key: text.nullish(),
	created_at: text.nullish(),
	device_id: text.nullish(),
	display_status: text.nullish(),
	dormakaba_oracode_metadata: map.nullish(),
	ends_at: text.nullish(),
	errors: z
		.array(
			z.looseObject({
				created_at: text.nullish(),
				error_code: text.nullish(),
				is_access_code_error: flag.nullish(),
				message: text.nullish(),
				managed_access_code_id: text.nullish(),
				unmanaged_access_code_id: text.nullish(),
				change_type: text.nullish(),
				modified_fields: z
					.array(
						z.looseObject({
							field: text.nullish(),
							from: text.nullish(),
							to: text.nullish(),
						}),
					)
					.nullish(),
				is_connected_account_error: flag.nullish(),
				is_device_error: flag.nullish(),
				is_bridge_error: flag.nullish(),
			}),
		)
		.nullish(),
	is_backup: flag.nullish(),
	is_backup_access_code_available: flag.nullish(),
	is_issued: flag.nullish(),
	is_managed: flag.nullish(),
	is_offline_access_code: flag.nullish(),
	is_one_time_use: flag.nullish(),
	name: text.nullish(),
	pending_mutations: z
		.array(
			z.looseObject({
				created_at: text.nullish(),
				message: text.nullish(),
				mutation_code: text.nullish(),
				scheduled_at: text.nullish(),
				is_code_usable: flag.nullish(),
				from: z
					.looseObject({
						code: text.nullish(),
						name: text.nullish(),
						ends_at: text.nullish(),
						starts_at: text.nullish(),
					})
					.nullish(),
				to: z
					.looseObject({
						code: text.nullish(),
						name: text.nullish(),
						ends_at: text.nullish(),
						starts_at: text.nullish(),
					})
					.nullish(),
			}),
		)
		.nullish(),
	pulled_backup_access_code_id: text.nullish(),
	starts_at: text.nullish(),
	type: text.nullish(),
	warnings: z
		.array(
			z.looseObject({
				created_at: text.nullish(),
				message: text.nullish(),
				warning_code: text.nullish(),
				device_unreachable_since: text.nullish(),
			}),
		)
		.nullish(),
	workspace_id: text.nullish(),
});
export interface AccessCodeReply
	extends z.infer<typeof accessCodeReplySchema> {}
const accessCodeReply: z.ZodType<AccessCodeReply> = accessCodeReplySchema;
const actionAttemptReply = z.looseObject({
	action_attempt_id: text.nullish(),
	action_type: text.nullish(),
	created_at: text.nullish(),
	error: z
		.looseObject({ type: text.nullish(), message: text.nullish() })
		.nullish(),
	result: map.nullish(),
	status: text.nullish(),
});
const paginationReply = z.looseObject({
	has_next_page: flag.nullish(),
	next_page_cursor: text.nullish(),
	next_page_url: text.nullish(),
});
const unmanagedAccessCodeReplySchema = z.looseObject({
	access_code_id: text.nullish(),
	cannot_be_managed: flag.nullish(),
	cannot_delete_unmanaged_access_code: flag.nullish(),
	code: text.nullish(),
	created_at: text.nullish(),
	device_id: text.nullish(),
	display_status: text.nullish(),
	dormakaba_oracode_metadata: map.nullish(),
	ends_at: text.nullish(),
	errors: z
		.array(
			z.looseObject({
				created_at: text.nullish(),
				error_code: text.nullish(),
				is_access_code_error: flag.nullish(),
				message: text.nullish(),
				managed_access_code_id: text.nullish(),
				unmanaged_access_code_id: text.nullish(),
				change_type: text.nullish(),
				modified_fields: z
					.array(
						z.looseObject({
							field: text.nullish(),
							from: text.nullish(),
							to: text.nullish(),
						}),
					)
					.nullish(),
				is_connected_account_error: flag.nullish(),
				is_device_error: flag.nullish(),
				is_bridge_error: flag.nullish(),
			}),
		)
		.nullish(),
	is_managed: flag.nullish(),
	name: text.nullish(),
	starts_at: text.nullish(),
	type: text.nullish(),
	warnings: z
		.array(
			z.looseObject({
				created_at: text.nullish(),
				message: text.nullish(),
				warning_code: text.nullish(),
				device_unreachable_since: text.nullish(),
			}),
		)
		.nullish(),
	workspace_id: text.nullish(),
});
export interface UnmanagedAccessCodeReply
	extends z.infer<typeof unmanagedAccessCodeReplySchema> {}
const unmanagedAccessCodeReply: z.ZodType<UnmanagedAccessCodeReply> =
	unmanagedAccessCodeReplySchema;
const accessGrantReplySchema = z.looseObject({
	access_grant_id: text.nullish(),
	access_grant_key: text.nullish(),
	access_method_ids: z.array(text).nullish(),
	created_at: text.nullish(),
	customization_profile_id: text.nullish(),
	display_name: text.nullish(),
	display_status: text.nullish(),
	ends_at: text.nullish(),
	errors: z
		.array(
			z.looseObject({
				created_at: text.nullish(),
				error_code: text.nullish(),
				message: text.nullish(),
				missing_device_ids: z.array(text).nullish(),
			}),
		)
		.nullish(),
	instant_key_url: text.nullish(),
	name: text.nullish(),
	pending_mutations: z
		.array(
			z.looseObject({
				created_at: text.nullish(),
				from: z
					.looseObject({
						device_ids: z.array(text).nullish(),
						ends_at: text.nullish(),
						starts_at: text.nullish(),
					})
					.nullish(),
				message: text.nullish(),
				mutation_code: text.nullish(),
				to: z
					.looseObject({
						common_code_key: text.nullish(),
						device_ids: z.array(text).nullish(),
						ends_at: text.nullish(),
						starts_at: text.nullish(),
					})
					.nullish(),
				access_method_ids: z.array(text).nullish(),
			}),
		)
		.nullish(),
	requested_access_methods: z
		.array(
			z.looseObject({
				code: text.nullish(),
				created_access_method_ids: z.array(text).nullish(),
				created_at: text.nullish(),
				display_name: text.nullish(),
				instant_key_max_use_count: count.nullish(),
				mode: text.nullish(),
			}),
		)
		.nullish(),
	reservation_key: text.nullish(),
	space_ids: z.array(text).nullish(),
	starts_at: text.nullish(),
	user_identity_id: text.nullish(),
	warnings: z
		.array(
			z.looseObject({
				created_at: text.nullish(),
				message: text.nullish(),
				warning_code: text.nullish(),
				failed_devices: z
					.array(
						z.looseObject({
							device_id: text.nullish(),
							error_code: text.nullish(),
							message: text.nullish(),
						}),
					)
					.nullish(),
				access_method_id: text.nullish(),
				device_id: text.nullish(),
				new_code: text.nullish(),
				original_code: text.nullish(),
				reason: text.nullish(),
			}),
		)
		.nullish(),
	workspace_id: text.nullish(),
});
export interface AccessGrantReply
	extends z.infer<typeof accessGrantReplySchema> {}
const accessGrantReply: z.ZodType<AccessGrantReply> = accessGrantReplySchema;
const accessMethodReplySchema = z.looseObject({
	access_method_id: text.nullish(),
	code: text.nullish(),
	created_at: text.nullish(),
	customization_profile_id: text.nullish(),
	display_name: text.nullish(),
	display_status: text.nullish(),
	errors: z
		.array(
			z.looseObject({
				created_at: text.nullish(),
				error_code: text.nullish(),
				message: text.nullish(),
			}),
		)
		.nullish(),
	instant_key_url: text.nullish(),
	is_assignment_required: flag.nullish(),
	is_encoding_required: flag.nullish(),
	is_issued: flag.nullish(),
	is_ready_for_assignment: flag.nullish(),
	is_ready_for_encoding: flag.nullish(),
	issued_at: text.nullish(),
	mode: text.nullish(),
	pending_mutations: z
		.array(
			z.looseObject({
				created_at: text.nullish(),
				from: z
					.looseObject({
						device_ids: z.array(text).nullish(),
						ends_at: text.nullish(),
						starts_at: text.nullish(),
					})
					.nullish(),
				message: text.nullish(),
				mutation_code: text.nullish(),
				to: z
					.looseObject({
						device_ids: z.array(text).nullish(),
						ends_at: text.nullish(),
						starts_at: text.nullish(),
					})
					.nullish(),
			}),
		)
		.nullish(),
	warnings: z
		.array(
			z.looseObject({
				created_at: text.nullish(),
				message: text.nullish(),
				warning_code: text.nullish(),
				original_access_method_id: text.nullish(),
				new_code: text.nullish(),
				original_code: text.nullish(),
			}),
		)
		.nullish(),
	workspace_id: text.nullish(),
});
export interface AccessMethodReply
	extends z.infer<typeof accessMethodReplySchema> {}
const accessMethodReply: z.ZodType<AccessMethodReply> = accessMethodReplySchema;
const acsAccessGroupReplySchema = z.looseObject({
	access_schedule: z
		.looseObject({ ends_at: text.nullish(), starts_at: text.nullish() })
		.nullish(),
	acs_access_group_id: text.nullish(),
	acs_system_id: text.nullish(),
	connected_account_id: text.nullish(),
	created_at: text.nullish(),
	display_name: text.nullish(),
	errors: z
		.array(
			z.looseObject({
				created_at: text.nullish(),
				error_code: text.nullish(),
				message: text.nullish(),
			}),
		)
		.nullish(),
	external_type: text.nullish(),
	external_type_display_name: text.nullish(),
	is_managed: flag.nullish(),
	name: text.nullish(),
	pending_mutations: z
		.array(
			z.looseObject({
				created_at: text.nullish(),
				message: text.nullish(),
				mutation_code: text.nullish(),
				from: z
					.looseObject({
						name: text.nullish(),
						ends_at: text.nullish(),
						starts_at: text.nullish(),
						acs_user_id: text.nullish(),
						acs_entrance_id: text.nullish(),
					})
					.nullish(),
				to: z
					.looseObject({
						name: text.nullish(),
						ends_at: text.nullish(),
						starts_at: text.nullish(),
						acs_user_id: text.nullish(),
						acs_entrance_id: text.nullish(),
					})
					.nullish(),
				acs_user_id: text.nullish(),
				variant: text.nullish(),
			}),
		)
		.nullish(),
	warnings: z
		.array(
			z.looseObject({
				created_at: text.nullish(),
				message: text.nullish(),
				warning_code: text.nullish(),
			}),
		)
		.nullish(),
	workspace_id: text.nullish(),
});
export interface AcsAccessGroupReply
	extends z.infer<typeof acsAccessGroupReplySchema> {}
const acsAccessGroupReply: z.ZodType<AcsAccessGroupReply> =
	acsAccessGroupReplySchema;
const acsEntranceReplySchema = z.looseObject({
	acs_entrance_id: text.nullish(),
	acs_system_id: text.nullish(),
	akiles_metadata: map.nullish(),
	assa_abloy_vostio_metadata: map.nullish(),
	avigilon_alta_metadata: map.nullish(),
	brivo_metadata: map.nullish(),
	can_belong_to_reservation: flag.nullish(),
	can_unlock_with_card: flag.nullish(),
	can_unlock_with_cloud_key: flag.nullish(),
	can_unlock_with_code: flag.nullish(),
	can_unlock_with_mobile_key: flag.nullish(),
	can_unlock_with_qr_code: flag.nullish(),
	connected_account_id: text.nullish(),
	created_at: text.nullish(),
	display_name: text.nullish(),
	dormakaba_ambiance_metadata: map.nullish(),
	dormakaba_community_metadata: map.nullish(),
	errors: z
		.array(
			z.looseObject({
				created_at: text.nullish(),
				error_code: text.nullish(),
				message: text.nullish(),
			}),
		)
		.nullish(),
	hotek_metadata: map.nullish(),
	is_locked: flag.nullish(),
	latch_metadata: map.nullish(),
	salto_ks_metadata: map.nullish(),
	salto_space_metadata: map.nullish(),
	space_ids: z.array(text).nullish(),
	visionline_metadata: map.nullish(),
	warnings: z
		.array(
			z.looseObject({
				created_at: text.nullish(),
				message: text.nullish(),
				warning_code: text.nullish(),
			}),
		)
		.nullish(),
});
export interface AcsEntranceReply
	extends z.infer<typeof acsEntranceReplySchema> {}
const acsEntranceReply: z.ZodType<AcsEntranceReply> = acsEntranceReplySchema;
const acsSystemReplySchema = z.looseObject({
	acs_access_group_count: count.nullish(),
	acs_system_id: text.nullish(),
	acs_user_count: count.nullish(),
	connected_account_id: text.nullish(),
	created_at: text.nullish(),
	default_credential_manager_acs_system_id: text.nullish(),
	errors: z
		.array(
			z.looseObject({
				created_at: text.nullish(),
				error_code: text.nullish(),
				message: text.nullish(),
				is_bridge_error: flag.nullish(),
			}),
		)
		.nullish(),
	external_type: text.nullish(),
	external_type_display_name: text.nullish(),
	image_alt_text: text.nullish(),
	image_url: text.nullish(),
	is_credential_manager: flag.nullish(),
	location: z.looseObject({ time_zone: text.nullish() }).nullish(),
	name: text.nullish(),
	visionline_metadata: map.nullish(),
	warnings: z
		.array(
			z.looseObject({
				created_at: text.nullish(),
				message: text.nullish(),
				warning_code: text.nullish(),
			}),
		)
		.nullish(),
	workspace_id: text.nullish(),
});
export interface AcsSystemReply extends z.infer<typeof acsSystemReplySchema> {}
const acsSystemReply: z.ZodType<AcsSystemReply> = acsSystemReplySchema;
const connectedAccountReplySchema = z.looseObject({
	accepted_capabilities: z.array(text).nullish(),
	account_type: text.nullish(),
	account_type_display_name: text.nullish(),
	automatically_manage_new_devices: flag.nullish(),
	connected_account_id: text.nullish(),
	created_at: text.nullish(),
	custom_metadata: z.record(z.string(), z.union([text, flag])).nullish(),
	customer_key: text.nullish(),
	default_checkin_time: text.nullish(),
	default_checkout_time: text.nullish(),
	display_name: text.nullish(),
	errors: z
		.array(
			z.looseObject({
				created_at: text.nullish(),
				error_code: text.nullish(),
				is_bridge_error: flag.nullish(),
				is_connected_account_error: flag.nullish(),
				message: text.nullish(),
				salto_ks_metadata: map.nullish(),
			}),
		)
		.nullish(),
	ical_feed_origin: text.nullish(),
	image_url: text.nullish(),
	time_zone: text.nullish(),
	warnings: z
		.array(
			z.looseObject({
				created_at: text.nullish(),
				message: text.nullish(),
				warning_code: text.nullish(),
				salto_ks_metadata: map.nullish(),
			}),
		)
		.nullish(),
});
export interface ConnectedAccountReply
	extends z.infer<typeof connectedAccountReplySchema> {}
const connectedAccountReply: z.ZodType<ConnectedAccountReply> =
	connectedAccountReplySchema;
const deviceReplySchema = z.looseObject({
	air_quality_index: count.nullish(),
	can_activate_weekly_program: flag.nullish(),
	can_configure_auto_lock: flag.nullish(),
	can_control_temperature: flag.nullish(),
	can_hvac_cool: flag.nullish(),
	can_hvac_heat: flag.nullish(),
	can_hvac_heat_cool: flag.nullish(),
	can_program_offline_access_codes: flag.nullish(),
	can_program_online_access_codes: flag.nullish(),
	can_program_thermostat_programs_as_different_each_day: flag.nullish(),
	can_program_thermostat_programs_as_same_each_day: flag.nullish(),
	can_program_thermostat_programs_as_weekday_weekend: flag.nullish(),
	can_remotely_lock: flag.nullish(),
	can_remotely_unlock: flag.nullish(),
	can_run_thermostat_programs: flag.nullish(),
	can_simulate_connection: flag.nullish(),
	can_simulate_disconnection: flag.nullish(),
	can_simulate_hub_connection: flag.nullish(),
	can_simulate_hub_disconnection: flag.nullish(),
	can_simulate_paid_subscription: flag.nullish(),
	can_simulate_removal: flag.nullish(),
	can_stream_live_video: flag.nullish(),
	can_turn_off_hvac: flag.nullish(),
	can_unlock_with_code: flag.nullish(),
	capabilities_supported: z.array(text).nullish(),
	child_device_ids: z.array(text).nullish(),
	co2_ppm: count.nullish(),
	co_ppm: count.nullish(),
	connected_account_id: text.nullish(),
	created_at: text.nullish(),
	custom_metadata: z.record(z.string(), z.union([text, flag])).nullish(),
	device_id: text.nullish(),
	device_manufacturer: z
		.looseObject({
			display_name: text.nullish(),
			image_url: text.nullish(),
			manufacturer: text.nullish(),
		})
		.nullish(),
	device_provider: z
		.looseObject({
			device_provider_name: text.nullish(),
			display_name: text.nullish(),
			image_url: text.nullish(),
			provider_category: text.nullish(),
		})
		.nullish(),
	device_type: text.nullish(),
	display_name: text.nullish(),
	errors: z
		.array(
			z.looseObject({
				created_at: text.nullish(),
				error_code: text.nullish(),
				is_connected_account_error: flag.nullish(),
				is_device_error: flag.nullish(),
				message: text.nullish(),
				is_bridge_error: flag.nullish(),
			}),
		)
		.nullish(),
	estimated_occupant_count: count.nullish(),
	is_casing_tampered_with: flag.nullish(),
	is_detached_from_mounting_plate: flag.nullish(),
	is_managed: flag.nullish(),
	is_occupancy_detected: flag.nullish(),
	is_online: flag.nullish(),
	is_smoking_detected: flag.nullish(),
	is_spa: flag.nullish(),
	is_water_circulating: flag.nullish(),
	location: z
		.looseObject({
			location_name: text.nullish(),
			room_name: text.nullish(),
			time_zone: text.nullish(),
		})
		.nullish(),
	mold_display_risk: text.nullish(),
	mold_risk_index: count.nullish(),
	named_sensors: z
		.array(
			z.looseObject({
				air_quality_index: count.nullish(),
				co2_ppm: count.nullish(),
				co_ppm: count.nullish(),
				display_name: text.nullish(),
				estimated_occupant_count: count.nullish(),
				is_occupancy_detected: flag.nullish(),
				is_smoking_detected: flag.nullish(),
				mold_display_risk: text.nullish(),
				mold_risk_index: count.nullish(),
				noise_level_decibels: count.nullish(),
				noise_level_nrs: count.nullish(),
				relative_humidity: count.nullish(),
				sensor_name: text.nullish(),
				temperature_celsius: count.nullish(),
				temperature_fahrenheit: count.nullish(),
			}),
		)
		.nullish(),
	nickname: text.nullish(),
	noise_level_decibels: count.nullish(),
	noise_level_nrs: count.nullish(),
	parent_device_id: text.nullish(),
	properties: z
		.looseObject({
			accessory_keypad: z
				.looseObject({
					battery: z.looseObject({ level: count.nullish() }).nullish(),
					is_connected: flag.nullish(),
				})
				.nullish(),
			appearance: z.looseObject({ name: text.nullish() }).nullish(),
			battery: z
				.looseObject({ level: count.nullish(), status: text.nullish() })
				.nullish(),
			battery_level: count.nullish(),
			currently_triggering_noise_threshold_ids: z.array(text).nullish(),
			has_direct_power: flag.nullish(),
			image_alt_text: text.nullish(),
			image_url: text.nullish(),
			manufacturer: text.nullish(),
			model: z
				.looseObject({
					can_connect_accessory_keypad: flag.nullish(),
					display_name: text.nullish(),
					has_built_in_keypad: flag.nullish(),
					manufacturer_display_name: text.nullish(),
				})
				.nullish(),
			noise_level_decibels: count.nullish(),
			online: flag.nullish(),
			serial_number: text.nullish(),
			assa_abloy_credential_service_metadata: map.nullish(),
			salto_space_credential_service_metadata: map.nullish(),
			akiles_metadata: map.nullish(),
			aqara_metadata: map.nullish(),
			arlo_metadata: map.nullish(),
			assa_abloy_vostio_metadata: map.nullish(),
			august_metadata: map.nullish(),
			avigilon_alta_metadata: map.nullish(),
			brivo_metadata: map.nullish(),
			cielo_metadata: map.nullish(),
			controlbyweb_metadata: map.nullish(),
			dormakaba_lyazon_metadata: map.nullish(),
			dormakaba_oracode_iho_metadata: map.nullish(),
			dormakaba_oracode_metadata: map.nullish(),
			ecobee_metadata: map.nullish(),
			eufy_metadata: map.nullish(),
			four_suites_metadata: map.nullish(),
			genie_metadata: map.nullish(),
			hayward_omnilogic_metadata: map.nullish(),
			hikvision_camera_metadata: map.nullish(),
			hikvision_nvr_metadata: map.nullish(),
			honeywell_resideo_metadata: map.nullish(),
			honeywell_tcc_metadata: map.nullish(),
			igloo_metadata: map.nullish(),
			igloohome_metadata: map.nullish(),
			jandy_iaqualink_metadata: map.nullish(),
			keynest_metadata: map.nullish(),
			kisi_metadata: map.nullish(),
			korelock_metadata: map.nullish(),
			kwikset_metadata: map.nullish(),
			lockly_metadata: map.nullish(),
			minut_metadata: map.nullish(),
			nest_metadata: map.nullish(),
			noiseaware_metadata: map.nullish(),
			nuki_metadata: map.nullish(),
			omnitec_metadata: map.nullish(),
			pentair_intellicenter_metadata: map.nullish(),
			reolink_metadata: map.nullish(),
			ring_metadata: map.nullish(),
			salto_ks_metadata: map.nullish(),
			schlage_metadata: map.nullish(),
			seam_bridge_metadata: map.nullish(),
			sensi_metadata: map.nullish(),
			sensibo_metadata: map.nullish(),
			smartthings_metadata: map.nullish(),
			tado_metadata: map.nullish(),
			tapo_metadata: map.nullish(),
			tedee_metadata: map.nullish(),
			ttlock_metadata: map.nullish(),
			tuya_metadata: map.nullish(),
			two_n_metadata: map.nullish(),
			ultraloq_metadata: map.nullish(),
			unifi_protect_metadata: map.nullish(),
			visionline_metadata: map.nullish(),
			wyze_metadata: map.nullish(),
			yacan_metadata: map.nullish(),
			yale_connect_metadata: map.nullish(),
			auto_lock_delay_seconds: count.nullish(),
			auto_lock_enabled: flag.nullish(),
			backup_access_code_pool_enabled: flag.nullish(),
			code_constraints: z
				.array(
					z.looseObject({
						constraint_type: text.nullish(),
						max_length: count.nullish(),
						min_length: count.nullish(),
					}),
				)
				.nullish(),
			door_open: flag.nullish(),
			has_native_entry_events: flag.nullish(),
			locked: flag.nullish(),
			max_active_codes_supported: count.nullish(),
			offline_time_frame_options: z
				.array(
					z.looseObject({
						display_name: text.nullish(),
						end_date_recurrence_rule: text.nullish(),
						matching_start_end_time: flag.nullish(),
						max_duration: text.nullish(),
						min_duration: text.nullish(),
						start_date_recurrence_rule: text.nullish(),
						time_pairs: z
							.array(
								z.looseObject({
									display_name: text.nullish(),
									end_time: text.nullish(),
									start_time: text.nullish(),
								}),
							)
							.nullish(),
						time_zone: text.nullish(),
					}),
				)
				.nullish(),
			online_time_frame_options: z
				.array(
					z.looseObject({
						display_name: text.nullish(),
						end_date_recurrence_rule: text.nullish(),
						matching_start_end_time: flag.nullish(),
						max_duration: text.nullish(),
						min_duration: text.nullish(),
						start_date_recurrence_rule: text.nullish(),
						time_pairs: z
							.array(
								z.looseObject({
									display_name: text.nullish(),
									end_time: text.nullish(),
									start_time: text.nullish(),
								}),
							)
							.nullish(),
						time_zone: text.nullish(),
					}),
				)
				.nullish(),
			supported_code_lengths: z.array(count).nullish(),
			supports_backup_access_code_pool: flag.nullish(),
			active_thermostat_schedule_id: text.nullish(),
			available_climate_presets: z
				.array(
					z.looseObject({
						can_delete: flag.nullish(),
						can_edit: flag.nullish(),
						can_use_with_thermostat_daily_programs: flag.nullish(),
						climate_preset_key: text.nullish(),
						climate_preset_mode: text.nullish(),
						cooling_set_point_celsius: count.nullish(),
						cooling_set_point_fahrenheit: count.nullish(),
						display_name: text.nullish(),
						ecobee_metadata: map.nullish(),
						fan_mode_setting: text.nullish(),
						heating_set_point_celsius: count.nullish(),
						heating_set_point_fahrenheit: count.nullish(),
						hvac_mode_setting: text.nullish(),
						name: text.nullish(),
					}),
				)
				.nullish(),
			available_fan_mode_settings: z.array(text).nullish(),
			available_hvac_mode_settings: z.array(text).nullish(),
			current_climate_setting: z
				.looseObject({
					can_delete: flag.nullish(),
					can_edit: flag.nullish(),
					can_use_with_thermostat_daily_programs: flag.nullish(),
					climate_preset_key: text.nullish(),
					climate_preset_mode: text.nullish(),
					cooling_set_point_celsius: count.nullish(),
					cooling_set_point_fahrenheit: count.nullish(),
					display_name: text.nullish(),
					ecobee_metadata: map.nullish(),
					fan_mode_setting: text.nullish(),
					heating_set_point_celsius: count.nullish(),
					heating_set_point_fahrenheit: count.nullish(),
					hvac_mode_setting: text.nullish(),
					name: text.nullish(),
				})
				.nullish(),
			fallback_climate_preset_key: text.nullish(),
			is_cooling: flag.nullish(),
			is_fan_running: flag.nullish(),
			is_heating: flag.nullish(),
			is_temporary_manual_override_active: flag.nullish(),
			max_cooling_set_point_celsius: count.nullish(),
			max_cooling_set_point_fahrenheit: count.nullish(),
			max_heating_set_point_celsius: count.nullish(),
			max_heating_set_point_fahrenheit: count.nullish(),
			max_thermostat_daily_program_periods_per_day: count.nullish(),
			max_unique_climate_presets_per_thermostat_weekly_program: count.nullish(),
			min_cooling_set_point_celsius: count.nullish(),
			min_cooling_set_point_fahrenheit: count.nullish(),
			min_heating_cooling_delta_celsius: count.nullish(),
			min_heating_cooling_delta_fahrenheit: count.nullish(),
			min_heating_set_point_celsius: count.nullish(),
			min_heating_set_point_fahrenheit: count.nullish(),
			relative_humidity: count.nullish(),
			temperature_celsius: count.nullish(),
			temperature_fahrenheit: count.nullish(),
			temperature_threshold: z
				.looseObject({
					lower_limit_celsius: count.nullish(),
					lower_limit_fahrenheit: count.nullish(),
					upper_limit_celsius: count.nullish(),
					upper_limit_fahrenheit: count.nullish(),
				})
				.nullish(),
			thermostat_daily_program_period_precision_minutes: count.nullish(),
			thermostat_daily_programs: z
				.array(
					z.looseObject({
						created_at: text.nullish(),
						device_id: text.nullish(),
						name: text.nullish(),
						periods: z
							.array(
								z.looseObject({
									climate_preset_key: text.nullish(),
									starts_at_time: text.nullish(),
								}),
							)
							.nullish(),
						thermostat_daily_program_id: text.nullish(),
						workspace_id: text.nullish(),
					}),
				)
				.nullish(),
			thermostat_weekly_program: z
				.looseObject({
					created_at: text.nullish(),
					friday_program_id: text.nullish(),
					monday_program_id: text.nullish(),
					saturday_program_id: text.nullish(),
					sunday_program_id: text.nullish(),
					thursday_program_id: text.nullish(),
					tuesday_program_id: text.nullish(),
					wednesday_program_id: text.nullish(),
				})
				.nullish(),
		})
		.nullish(),
	relative_humidity: count.nullish(),
	salt_ppm: count.nullish(),
	space_ids: z.array(text).nullish(),
	temperature_celsius: count.nullish(),
	temperature_fahrenheit: count.nullish(),
	temperature_setting: z
		.looseObject({
			controller_mode: text.nullish(),
			heating_set_point_celsius: count.nullish(),
			heating_set_point_fahrenheit: count.nullish(),
		})
		.nullish(),
	warnings: z
		.array(
			z.looseObject({
				created_at: text.nullish(),
				message: text.nullish(),
				warning_code: text.nullish(),
				active_access_code_count: count.nullish(),
				max_active_access_code_count: count.nullish(),
			}),
		)
		.nullish(),
	workspace_id: text.nullish(),
});
export interface DeviceReply extends z.infer<typeof deviceReplySchema> {}
const deviceReply: z.ZodType<DeviceReply> = deviceReplySchema;
const spaceReplySchema = z.looseObject({
	acs_entrance_count: count.nullish(),
	created_at: text.nullish(),
	customer_data: z
		.looseObject({
			address: text.nullish(),
			default_checkin_time: text.nullish(),
			default_checkout_time: text.nullish(),
			time_zone: text.nullish(),
		})
		.nullish(),
	customer_key: text.nullish(),
	device_count: count.nullish(),
	display_name: text.nullish(),
	geolocation: z
		.looseObject({ latitude: count.nullish(), longitude: count.nullish() })
		.nullish(),
	name: text.nullish(),
	space_id: text.nullish(),
	space_key: text.nullish(),
	warnings: z
		.array(
			z.looseObject({
				created_at: text.nullish(),
				message: text.nullish(),
				warning_code: text.nullish(),
				device_ids: z.array(text).nullish(),
			}),
		)
		.nullish(),
	workspace_id: text.nullish(),
});
export interface SpaceReply extends z.infer<typeof spaceReplySchema> {}
const spaceReply: z.ZodType<SpaceReply> = spaceReplySchema;
const userIdentityReplySchema = z.looseObject({
	acs_user_ids: z.array(text).nullish(),
	created_at: text.nullish(),
	display_name: text.nullish(),
	email_address: text.nullish(),
	errors: z
		.array(
			z.looseObject({
				acs_system_id: text.nullish(),
				acs_user_id: text.nullish(),
				created_at: text.nullish(),
				error_code: text.nullish(),
				message: text.nullish(),
			}),
		)
		.nullish(),
	full_name: text.nullish(),
	merged_user_identity_ids: z.array(text).nullish(),
	merged_user_identity_keys: z.array(text).nullish(),
	phone_number: text.nullish(),
	user_identity_id: text.nullish(),
	user_identity_key: text.nullish(),
	warnings: z
		.array(
			z.looseObject({
				created_at: text.nullish(),
				message: text.nullish(),
				warning_code: text.nullish(),
			}),
		)
		.nullish(),
	workspace_id: text.nullish(),
});
export interface UserIdentityReply
	extends z.infer<typeof userIdentityReplySchema> {}
const userIdentityReply: z.ZodType<UserIdentityReply> = userIdentityReplySchema;
const unmanagedAccessGrantReplySchema = z.looseObject({
	access_grant_id: text.nullish(),
	access_method_ids: z.array(text).nullish(),
	created_at: text.nullish(),
	display_name: text.nullish(),
	ends_at: text.nullish(),
	errors: z
		.array(
			z.looseObject({
				created_at: text.nullish(),
				error_code: text.nullish(),
				message: text.nullish(),
				missing_device_ids: z.array(text).nullish(),
			}),
		)
		.nullish(),
	name: text.nullish(),
	pending_mutations: z
		.array(
			z.looseObject({
				created_at: text.nullish(),
				from: z
					.looseObject({
						device_ids: z.array(text).nullish(),
						ends_at: text.nullish(),
						starts_at: text.nullish(),
					})
					.nullish(),
				message: text.nullish(),
				mutation_code: text.nullish(),
				to: z
					.looseObject({
						common_code_key: text.nullish(),
						device_ids: z.array(text).nullish(),
						ends_at: text.nullish(),
						starts_at: text.nullish(),
					})
					.nullish(),
				access_method_ids: z.array(text).nullish(),
			}),
		)
		.nullish(),
	requested_access_methods: z
		.array(
			z.looseObject({
				code: text.nullish(),
				created_access_method_ids: z.array(text).nullish(),
				created_at: text.nullish(),
				display_name: text.nullish(),
				instant_key_max_use_count: count.nullish(),
				mode: text.nullish(),
			}),
		)
		.nullish(),
	reservation_key: text.nullish(),
	space_ids: z.array(text).nullish(),
	starts_at: text.nullish(),
	user_identity_id: text.nullish(),
	warnings: z
		.array(
			z.looseObject({
				created_at: text.nullish(),
				message: text.nullish(),
				warning_code: text.nullish(),
				failed_devices: z
					.array(
						z.looseObject({
							device_id: text.nullish(),
							error_code: text.nullish(),
							message: text.nullish(),
						}),
					)
					.nullish(),
				access_method_id: text.nullish(),
				device_id: text.nullish(),
				new_code: text.nullish(),
				original_code: text.nullish(),
				reason: text.nullish(),
			}),
		)
		.nullish(),
	workspace_id: text.nullish(),
});
export interface UnmanagedAccessGrantReply
	extends z.infer<typeof unmanagedAccessGrantReplySchema> {}
const unmanagedAccessGrantReply: z.ZodType<UnmanagedAccessGrantReply> =
	unmanagedAccessGrantReplySchema;
const acsCredentialReplySchema = z.looseObject({
	access_method: text.nullish(),
	acs_credential_id: text.nullish(),
	acs_credential_pool_id: text.nullish(),
	acs_system_id: text.nullish(),
	acs_user_id: text.nullish(),
	akiles_metadata: map.nullish(),
	assa_abloy_vostio_metadata: map.nullish(),
	card_number: text.nullish(),
	code: text.nullish(),
	connected_account_id: text.nullish(),
	created_at: text.nullish(),
	display_name: text.nullish(),
	ends_at: text.nullish(),
	errors: z
		.array(
			z.looseObject({
				created_at: text.nullish(),
				error_code: text.nullish(),
				message: text.nullish(),
			}),
		)
		.nullish(),
	external_type: text.nullish(),
	external_type_display_name: text.nullish(),
	is_issued: flag.nullish(),
	is_latest_desired_state_synced_with_provider: flag.nullish(),
	is_managed: flag.nullish(),
	is_multi_phone_sync_credential: flag.nullish(),
	is_one_time_use: flag.nullish(),
	issued_at: text.nullish(),
	latest_desired_state_synced_with_provider_at: text.nullish(),
	parent_acs_credential_id: text.nullish(),
	starts_at: text.nullish(),
	user_identity_id: text.nullish(),
	visionline_metadata: map.nullish(),
	warnings: z
		.array(
			z.looseObject({
				created_at: text.nullish(),
				message: text.nullish(),
				warning_code: text.nullish(),
				new_code: text.nullish(),
				original_code: text.nullish(),
			}),
		)
		.nullish(),
	workspace_id: text.nullish(),
});
export interface AcsCredentialReply
	extends z.infer<typeof acsCredentialReplySchema> {}
const acsCredentialReply: z.ZodType<AcsCredentialReply> =
	acsCredentialReplySchema;
const clientSessionReply = z.looseObject({
	client_session_id: text.nullish(),
	connect_webview_ids: z.array(text).nullish(),
	connected_account_ids: z.array(text).nullish(),
	created_at: text.nullish(),
	customer_key: text.nullish(),
	device_count: count.nullish(),
	expires_at: text.nullish(),
	user_identifier_key: text.nullish(),
	user_identity_id: text.nullish(),
	workspace_id: text.nullish(),
});
const instantKeyReplySchema = z.looseObject({
	client_session_id: text.nullish(),
	created_at: text.nullish(),
	customization: z
		.looseObject({
			logo_url: text.nullish(),
			primary_color: text.nullish(),
			secondary_color: text.nullish(),
		})
		.nullish(),
	customization_profile_id: text.nullish(),
	expires_at: text.nullish(),
	instant_key_id: text.nullish(),
	instant_key_url: text.nullish(),
	user_identity_id: text.nullish(),
	workspace_id: text.nullish(),
});
export interface InstantKeyReply
	extends z.infer<typeof instantKeyReplySchema> {}
const instantKeyReply: z.ZodType<InstantKeyReply> = instantKeyReplySchema;
const unmanagedAccessMethodReplySchema = z.looseObject({
	access_method_id: text.nullish(),
	code: text.nullish(),
	created_at: text.nullish(),
	display_name: text.nullish(),
	display_status: text.nullish(),
	errors: z
		.array(
			z.looseObject({
				created_at: text.nullish(),
				error_code: text.nullish(),
				message: text.nullish(),
			}),
		)
		.nullish(),
	is_assignment_required: flag.nullish(),
	is_encoding_required: flag.nullish(),
	is_issued: flag.nullish(),
	is_ready_for_assignment: flag.nullish(),
	is_ready_for_encoding: flag.nullish(),
	issued_at: text.nullish(),
	mode: text.nullish(),
	pending_mutations: z
		.array(
			z.looseObject({
				created_at: text.nullish(),
				from: z
					.looseObject({
						device_ids: z.array(text).nullish(),
						ends_at: text.nullish(),
						starts_at: text.nullish(),
					})
					.nullish(),
				message: text.nullish(),
				mutation_code: text.nullish(),
				to: z
					.looseObject({
						device_ids: z.array(text).nullish(),
						ends_at: text.nullish(),
						starts_at: text.nullish(),
					})
					.nullish(),
			}),
		)
		.nullish(),
	warnings: z
		.array(
			z.looseObject({
				created_at: text.nullish(),
				message: text.nullish(),
				warning_code: text.nullish(),
				original_access_method_id: text.nullish(),
				new_code: text.nullish(),
				original_code: text.nullish(),
			}),
		)
		.nullish(),
	workspace_id: text.nullish(),
});
export interface UnmanagedAccessMethodReply
	extends z.infer<typeof unmanagedAccessMethodReplySchema> {}
const unmanagedAccessMethodReply: z.ZodType<UnmanagedAccessMethodReply> =
	unmanagedAccessMethodReplySchema;
const acsUserReplySchema = z.looseObject({
	access_schedule: z
		.looseObject({ ends_at: text.nullish(), starts_at: text.nullish() })
		.nullish(),
	acs_system_id: text.nullish(),
	acs_user_id: text.nullish(),
	connected_account_id: text.nullish(),
	created_at: text.nullish(),
	display_name: text.nullish(),
	email_address: text.nullish(),
	errors: z
		.array(
			z.looseObject({
				created_at: text.nullish(),
				error_code: text.nullish(),
				message: text.nullish(),
			}),
		)
		.nullish(),
	external_type: text.nullish(),
	external_type_display_name: text.nullish(),
	full_name: text.nullish(),
	hid_acs_system_id: text.nullish(),
	is_managed: flag.nullish(),
	is_suspended: flag.nullish(),
	pending_mutations: z
		.array(
			z.looseObject({
				created_at: text.nullish(),
				message: text.nullish(),
				mutation_code: text.nullish(),
				scheduled_at: text.nullish(),
				from: z
					.looseObject({
						email_address: text.nullish(),
						full_name: text.nullish(),
						phone_number: text.nullish(),
						ends_at: text.nullish(),
						starts_at: text.nullish(),
						is_suspended: flag.nullish(),
						acs_access_group_id: text.nullish(),
						acs_credential_id: text.nullish(),
					})
					.nullish(),
				to: z
					.looseObject({
						email_address: text.nullish(),
						full_name: text.nullish(),
						phone_number: text.nullish(),
						ends_at: text.nullish(),
						starts_at: text.nullish(),
						is_suspended: flag.nullish(),
						acs_access_group_id: text.nullish(),
						acs_credential_id: text.nullish(),
					})
					.nullish(),
				acs_access_group_id: text.nullish(),
				variant: text.nullish(),
			}),
		)
		.nullish(),
	phone_number: text.nullish(),
	salto_ks_metadata: map.nullish(),
	salto_space_metadata: map.nullish(),
	user_identity_email_address: text.nullish(),
	user_identity_full_name: text.nullish(),
	user_identity_id: text.nullish(),
	user_identity_phone_number: text.nullish(),
	warnings: z
		.array(
			z.looseObject({
				created_at: text.nullish(),
				message: text.nullish(),
				warning_code: text.nullish(),
			}),
		)
		.nullish(),
	workspace_id: text.nullish(),
});
export interface AcsUserReply extends z.infer<typeof acsUserReplySchema> {}
const acsUserReply: z.ZodType<AcsUserReply> = acsUserReplySchema;
const acsEncoderReply = z.looseObject({
	acs_encoder_id: text.nullish(),
	acs_system_id: text.nullish(),
	connected_account_id: text.nullish(),
	created_at: text.nullish(),
	display_name: text.nullish(),
	errors: z
		.array(
			z.looseObject({
				created_at: text.nullish(),
				error_code: text.nullish(),
				message: text.nullish(),
			}),
		)
		.nullish(),
	workspace_id: text.nullish(),
});
const clientSessionWithTokenReply = z.looseObject({
	client_session_id: text.nullish(),
	connect_webview_ids: z.array(text).nullish(),
	connected_account_ids: z.array(text).nullish(),
	created_at: text.nullish(),
	customer_key: text.nullish(),
	device_count: count.nullish(),
	expires_at: text.nullish(),
	token: text.nullish(),
	user_identifier_key: text.nullish(),
	user_identity_id: text.nullish(),
	workspace_id: text.nullish(),
});
const connectWebviewReplySchema = z.looseObject({
	accepted_capabilities: z.array(text).nullish(),
	any_provider_allowed: flag.nullish(),
	authorized_at: text.nullish(),
	automatically_manage_new_devices: flag.nullish(),
	connect_webview_id: text.nullish(),
	connected_account_id: text.nullish(),
	created_at: text.nullish(),
	custom_metadata: z.record(z.string(), z.union([text, flag])).nullish(),
	custom_redirect_failure_url: text.nullish(),
	custom_redirect_url: text.nullish(),
	customer_key: text.nullish(),
	login_successful: flag.nullish(),
	selected_provider: text.nullish(),
	status: text.nullish(),
	url: text.nullish(),
	wait_for_device_creation: flag.nullish(),
	workspace_id: text.nullish(),
});
export interface ConnectWebviewReply
	extends z.infer<typeof connectWebviewReplySchema> {}
const connectWebviewReply: z.ZodType<ConnectWebviewReply> =
	connectWebviewReplySchema;
const deviceProviderReplySchema = z.looseObject({
	can_activate_weekly_program: flag.nullish(),
	can_configure_auto_lock: flag.nullish(),
	can_control_temperature: flag.nullish(),
	can_hvac_cool: flag.nullish(),
	can_hvac_heat: flag.nullish(),
	can_hvac_heat_cool: flag.nullish(),
	can_program_offline_access_codes: flag.nullish(),
	can_program_online_access_codes: flag.nullish(),
	can_program_thermostat_programs_as_different_each_day: flag.nullish(),
	can_program_thermostat_programs_as_same_each_day: flag.nullish(),
	can_program_thermostat_programs_as_weekday_weekend: flag.nullish(),
	can_remotely_lock: flag.nullish(),
	can_remotely_unlock: flag.nullish(),
	can_run_thermostat_programs: flag.nullish(),
	can_simulate_connection: flag.nullish(),
	can_simulate_disconnection: flag.nullish(),
	can_simulate_hub_connection: flag.nullish(),
	can_simulate_hub_disconnection: flag.nullish(),
	can_simulate_paid_subscription: flag.nullish(),
	can_simulate_removal: flag.nullish(),
	can_stream_live_video: flag.nullish(),
	can_turn_off_hvac: flag.nullish(),
	can_unlock_with_code: flag.nullish(),
	device_provider_name: text.nullish(),
	display_name: text.nullish(),
	image_url: text.nullish(),
	provider_categories: z.array(text).nullish(),
});
export interface DeviceProviderReply
	extends z.infer<typeof deviceProviderReplySchema> {}
const deviceProviderReply: z.ZodType<DeviceProviderReply> =
	deviceProviderReplySchema;
const unmanagedDeviceReplySchema = z.looseObject({
	can_activate_weekly_program: flag.nullish(),
	can_configure_auto_lock: flag.nullish(),
	can_control_temperature: flag.nullish(),
	can_hvac_cool: flag.nullish(),
	can_hvac_heat: flag.nullish(),
	can_hvac_heat_cool: flag.nullish(),
	can_program_offline_access_codes: flag.nullish(),
	can_program_online_access_codes: flag.nullish(),
	can_program_thermostat_programs_as_different_each_day: flag.nullish(),
	can_program_thermostat_programs_as_same_each_day: flag.nullish(),
	can_program_thermostat_programs_as_weekday_weekend: flag.nullish(),
	can_remotely_lock: flag.nullish(),
	can_remotely_unlock: flag.nullish(),
	can_run_thermostat_programs: flag.nullish(),
	can_simulate_connection: flag.nullish(),
	can_simulate_disconnection: flag.nullish(),
	can_simulate_hub_connection: flag.nullish(),
	can_simulate_hub_disconnection: flag.nullish(),
	can_simulate_paid_subscription: flag.nullish(),
	can_simulate_removal: flag.nullish(),
	can_stream_live_video: flag.nullish(),
	can_turn_off_hvac: flag.nullish(),
	can_unlock_with_code: flag.nullish(),
	capabilities_supported: z.array(text).nullish(),
	connected_account_id: text.nullish(),
	created_at: text.nullish(),
	custom_metadata: z.record(z.string(), z.union([text, flag])).nullish(),
	device_id: text.nullish(),
	device_type: text.nullish(),
	display_name: text.nullish(),
	errors: z
		.array(
			z.looseObject({
				created_at: text.nullish(),
				error_code: text.nullish(),
				is_connected_account_error: flag.nullish(),
				is_device_error: flag.nullish(),
				message: text.nullish(),
				is_bridge_error: flag.nullish(),
			}),
		)
		.nullish(),
	is_managed: flag.nullish(),
	is_online: flag.nullish(),
	location: z
		.looseObject({
			location_name: text.nullish(),
			room_name: text.nullish(),
			time_zone: text.nullish(),
		})
		.nullish(),
	properties: z
		.looseObject({
			accessory_keypad: z
				.looseObject({
					battery: z.looseObject({ level: count.nullish() }).nullish(),
					is_connected: flag.nullish(),
				})
				.nullish(),
			battery: z
				.looseObject({ level: count.nullish(), status: text.nullish() })
				.nullish(),
			battery_level: count.nullish(),
			image_alt_text: text.nullish(),
			image_url: text.nullish(),
			manufacturer: text.nullish(),
			model: z
				.looseObject({
					can_connect_accessory_keypad: flag.nullish(),
					display_name: text.nullish(),
					has_built_in_keypad: flag.nullish(),
					manufacturer_display_name: text.nullish(),
				})
				.nullish(),
			online: flag.nullish(),
		})
		.nullish(),
	warnings: z
		.array(
			z.looseObject({
				created_at: text.nullish(),
				message: text.nullish(),
				warning_code: text.nullish(),
				active_access_code_count: count.nullish(),
				max_active_access_code_count: count.nullish(),
			}),
		)
		.nullish(),
	workspace_id: text.nullish(),
});
export interface UnmanagedDeviceReply
	extends z.infer<typeof unmanagedDeviceReplySchema> {}
const unmanagedDeviceReply: z.ZodType<UnmanagedDeviceReply> =
	unmanagedDeviceReplySchema;
const eventReplySchema = z.looseObject({
	access_code_id: text.nullish(),
	connected_account_custom_metadata: z
		.record(z.string(), z.union([text, flag]))
		.nullish(),
	connected_account_id: text.nullish(),
	created_at: text.nullish(),
	device_custom_metadata: z.record(z.string(), z.union([text, flag])).nullish(),
	device_id: text.nullish(),
	event_description: text.nullish(),
	event_id: text.nullish(),
	event_type: text.nullish(),
	occurred_at: text.nullish(),
	workspace_id: text.nullish(),
	change_reason: text.nullish(),
	changed_properties: z
		.array(
			z.looseObject({
				from: text.nullish(),
				property: text.nullish(),
				to: text.nullish(),
			}),
		)
		.nullish(),
	description: text.nullish(),
	from: z
		.looseObject({
			name: text.nullish(),
			code: text.nullish(),
			ends_at: text.nullish(),
			starts_at: text.nullish(),
		})
		.nullish(),
	to: z
		.looseObject({
			name: text.nullish(),
			code: text.nullish(),
			ends_at: text.nullish(),
			starts_at: text.nullish(),
		})
		.nullish(),
	requested_mutations: z
		.array(
			z.looseObject({
				from: map.nullish(),
				mutation_code: text.nullish(),
				to: map.nullish(),
			}),
		)
		.nullish(),
	code: text.nullish(),
	access_code_errors: z
		.array(
			z.looseObject({
				created_at: text.nullish(),
				error_code: text.nullish(),
				message: text.nullish(),
			}),
		)
		.nullish(),
	access_code_warnings: z
		.array(
			z.looseObject({
				created_at: text.nullish(),
				message: text.nullish(),
				warning_code: text.nullish(),
			}),
		)
		.nullish(),
	connected_account_errors: z
		.array(
			z.looseObject({
				created_at: text.nullish(),
				error_code: text.nullish(),
				message: text.nullish(),
			}),
		)
		.nullish(),
	connected_account_warnings: z
		.array(
			z.looseObject({
				created_at: text.nullish(),
				message: text.nullish(),
				warning_code: text.nullish(),
			}),
		)
		.nullish(),
	device_errors: z
		.array(
			z.looseObject({
				created_at: text.nullish(),
				error_code: text.nullish(),
				message: text.nullish(),
			}),
		)
		.nullish(),
	device_warnings: z
		.array(
			z.looseObject({
				created_at: text.nullish(),
				message: text.nullish(),
				warning_code: text.nullish(),
			}),
		)
		.nullish(),
	is_access_code_deactivated_externally: flag.nullish(),
	is_access_code_deleted_externally: flag.nullish(),
	modified_from: z
		.looseObject({
			code: text.nullish(),
			ends_at: text.nullish(),
			starts_at: text.nullish(),
		})
		.nullish(),
	modified_to: z
		.looseObject({
			code: text.nullish(),
			ends_at: text.nullish(),
			starts_at: text.nullish(),
		})
		.nullish(),
	backup_access_code_id: text.nullish(),
	access_grant_id: text.nullish(),
	acs_entrance_id: text.nullish(),
	access_grant_key: text.nullish(),
	ends_at: text.nullish(),
	starts_at: text.nullish(),
	error_message: text.nullish(),
	missing_device_ids: z.array(text).nullish(),
	access_grant_ids: z.array(text).nullish(),
	access_grant_keys: z.array(text).nullish(),
	access_method_id: text.nullish(),
	is_backup_code: flag.nullish(),
	mode: text.nullish(),
	failed_to_delete_access_code_ids: z.array(text).nullish(),
	acs_system_id: text.nullish(),
	acs_system_errors: z
		.array(
			z.looseObject({
				created_at: text.nullish(),
				error_code: text.nullish(),
				message: text.nullish(),
			}),
		)
		.nullish(),
	acs_system_warnings: z
		.array(
			z.looseObject({
				created_at: text.nullish(),
				message: text.nullish(),
				warning_code: text.nullish(),
			}),
		)
		.nullish(),
	acs_credential_id: text.nullish(),
	acs_user_id: text.nullish(),
	acs_encoder_id: text.nullish(),
	acs_access_group_id: text.nullish(),
	client_session_id: text.nullish(),
	connect_webview_id: text.nullish(),
	customer_key: text.nullish(),
	action_attempt_id: text.nullish(),
	action_type: text.nullish(),
	status: text.nullish(),
	error_code: text.nullish(),
	is_casing_tampered_with: flag.nullish(),
	is_detached_from_mounting_plate: flag.nullish(),
	accessory_keypad_battery_level: count.nullish(),
	device_battery_level: count.nullish(),
	battery_level: count.nullish(),
	battery_status: text.nullish(),
	device_name: text.nullish(),
	minut_metadata: map.nullish(),
	noise_level_decibels: count.nullish(),
	noise_level_nrs: count.nullish(),
	noise_threshold_id: text.nullish(),
	noise_threshold_name: text.nullish(),
	noiseaware_metadata: map.nullish(),
	access_code_is_managed: flag.nullish(),
	actuation_labels: z.array(text).nullish(),
	is_via_bluetooth: flag.nullish(),
	is_via_nfc: flag.nullish(),
	method: text.nullish(),
	reason: z
		.looseObject({ message: text.nullish(), reason_code: text.nullish() })
		.nullish(),
	climate_preset_key: text.nullish(),
	is_fallback_climate_preset: flag.nullish(),
	thermostat_schedule_id: text.nullish(),
	cooling_set_point_celsius: count.nullish(),
	cooling_set_point_fahrenheit: count.nullish(),
	fan_mode_setting: text.nullish(),
	heating_set_point_celsius: count.nullish(),
	heating_set_point_fahrenheit: count.nullish(),
	hvac_mode_setting: text.nullish(),
	thermostat_schedule_ends_at: text.nullish(),
	thermostat_schedule_starts_at: text.nullish(),
	lower_limit_celsius: count.nullish(),
	lower_limit_fahrenheit: count.nullish(),
	temperature_celsius: count.nullish(),
	temperature_fahrenheit: count.nullish(),
	upper_limit_celsius: count.nullish(),
	upper_limit_fahrenheit: count.nullish(),
	desired_temperature_celsius: count.nullish(),
	desired_temperature_fahrenheit: count.nullish(),
	controller_mode: text.nullish(),
	can_get_clip: flag.nullish(),
	can_get_image: flag.nullish(),
	detected_objects: z.array(text).nullish(),
	is_motion_detected: flag.nullish(),
	enrollment_automation_id: text.nullish(),
	acs_entrance_ids: z.array(text).nullish(),
	device_ids: z.array(text).nullish(),
	space_id: text.nullish(),
	space_key: text.nullish(),
});
export interface EventReply extends z.infer<typeof eventReplySchema> {}
const eventReply: z.ZodType<EventReply> = eventReplySchema;
const noiseThresholdReply = z.looseObject({
	device_id: text.nullish(),
	ends_daily_at: text.nullish(),
	name: text.nullish(),
	noise_threshold_decibels: count.nullish(),
	noise_threshold_id: text.nullish(),
	noise_threshold_nrs: count.nullish(),
	starts_daily_at: text.nullish(),
});
const phoneReplySchema = z.looseObject({
	created_at: text.nullish(),
	custom_metadata: z.record(z.string(), z.union([text, flag])).nullish(),
	device_id: text.nullish(),
	device_type: text.nullish(),
	display_name: text.nullish(),
	errors: z
		.array(
			z.looseObject({
				created_at: text.nullish(),
				error_code: text.nullish(),
				is_connected_account_error: flag.nullish(),
				is_device_error: flag.nullish(),
				message: text.nullish(),
				is_bridge_error: flag.nullish(),
			}),
		)
		.nullish(),
	nickname: text.nullish(),
	properties: z
		.looseObject({
			assa_abloy_credential_service_metadata: map.nullish(),
			salto_space_credential_service_metadata: map.nullish(),
		})
		.nullish(),
	warnings: z
		.array(
			z.looseObject({
				created_at: text.nullish(),
				message: text.nullish(),
				warning_code: text.nullish(),
				active_access_code_count: count.nullish(),
				max_active_access_code_count: count.nullish(),
			}),
		)
		.nullish(),
	workspace_id: text.nullish(),
});
export interface PhoneReply extends z.infer<typeof phoneReplySchema> {}
const phoneReply: z.ZodType<PhoneReply> = phoneReplySchema;
const poolScheduleReplySchema = z.looseObject({
	created_at: text.nullish(),
	device_id: text.nullish(),
	ends_at: text.nullish(),
	errors: z
		.array(
			z.looseObject({
				created_at: text.nullish(),
				error_code: text.nullish(),
				message: text.nullish(),
			}),
		)
		.nullish(),
	name: text.nullish(),
	pool_schedule_id: text.nullish(),
	pool_schedule_key: text.nullish(),
	starts_at: text.nullish(),
	temperature_setting: z
		.looseObject({
			heating_set_point_celsius: count.nullish(),
			heating_set_point_fahrenheit: count.nullish(),
		})
		.nullish(),
	warnings: z
		.array(
			z.looseObject({
				created_at: text.nullish(),
				message: text.nullish(),
				warning_code: text.nullish(),
			}),
		)
		.nullish(),
	workspace_id: text.nullish(),
});
export interface PoolScheduleReply
	extends z.infer<typeof poolScheduleReplySchema> {}
const poolScheduleReply: z.ZodType<PoolScheduleReply> = poolScheduleReplySchema;
const thermostatDailyProgramReply = z.looseObject({
	created_at: text.nullish(),
	device_id: text.nullish(),
	name: text.nullish(),
	periods: z
		.array(
			z.looseObject({
				climate_preset_key: text.nullish(),
				starts_at_time: text.nullish(),
			}),
		)
		.nullish(),
	thermostat_daily_program_id: text.nullish(),
	workspace_id: text.nullish(),
});
const thermostatScheduleReplySchema = z.looseObject({
	climate_preset_key: text.nullish(),
	created_at: text.nullish(),
	device_id: text.nullish(),
	ends_at: text.nullish(),
	errors: z
		.array(
			z.looseObject({
				created_at: text.nullish(),
				error_code: text.nullish(),
				message: text.nullish(),
			}),
		)
		.nullish(),
	is_override_allowed: flag.nullish(),
	max_override_period_minutes: count.nullish(),
	name: text.nullish(),
	starts_at: text.nullish(),
	thermostat_schedule_id: text.nullish(),
	warnings: z
		.array(
			z.looseObject({
				created_at: text.nullish(),
				message: text.nullish(),
				warning_code: text.nullish(),
			}),
		)
		.nullish(),
	workspace_id: text.nullish(),
});
export interface ThermostatScheduleReply
	extends z.infer<typeof thermostatScheduleReplySchema> {}
const thermostatScheduleReply: z.ZodType<ThermostatScheduleReply> =
	thermostatScheduleReplySchema;
const unmanagedUserIdentityReplySchema = z.looseObject({
	acs_user_ids: z.array(text).nullish(),
	created_at: text.nullish(),
	display_name: text.nullish(),
	email_address: text.nullish(),
	errors: z
		.array(
			z.looseObject({
				acs_system_id: text.nullish(),
				acs_user_id: text.nullish(),
				created_at: text.nullish(),
				error_code: text.nullish(),
				message: text.nullish(),
			}),
		)
		.nullish(),
	full_name: text.nullish(),
	merged_user_identity_ids: z.array(text).nullish(),
	merged_user_identity_keys: z.array(text).nullish(),
	phone_number: text.nullish(),
	user_identity_id: text.nullish(),
	warnings: z
		.array(
			z.looseObject({
				created_at: text.nullish(),
				message: text.nullish(),
				warning_code: text.nullish(),
			}),
		)
		.nullish(),
	workspace_id: text.nullish(),
});
export interface UnmanagedUserIdentityReply
	extends z.infer<typeof unmanagedUserIdentityReplySchema> {}
const unmanagedUserIdentityReply: z.ZodType<UnmanagedUserIdentityReply> =
	unmanagedUserIdentityReplySchema;
const webhookReply = z.looseObject({
	event_types: z.array(text).nullish(),
	secret: text.nullish(),
	url: text.nullish(),
	webhook_id: text.nullish(),
});
const workspaceReplySchema = z.looseObject({
	connect_partner_name: text.nullish(),
	connect_webview_customization: z
		.looseObject({
			inviter_logo_url: text.nullish(),
			logo_shape: text.nullish(),
			primary_button_color: text.nullish(),
			primary_button_text_color: text.nullish(),
			success_message: text.nullish(),
		})
		.nullish(),
	is_publishable_key_auth_enabled: flag.nullish(),
	is_sandbox: flag.nullish(),
	is_suspended: flag.nullish(),
	name: text.nullish(),
	organization_id: text.nullish(),
	publishable_key: text.nullish(),
	workspace_id: text.nullish(),
});
export interface WorkspaceReply extends z.infer<typeof workspaceReplySchema> {}
const workspaceReply: z.ZodType<WorkspaceReply> = workspaceReplySchema;

export const seamEndpointInputSchemas = {
	'accessCodes.create': z.strictObject({
		allow_external_modifications: z
			.boolean()
			.optional()
			.describe(
				'Indicates whether external modifications of the code are allowed. Default: false.',
			),
		attempt_for_offline_device: z.boolean().optional(),
		code: z
			.string()
			.min(4)
			.max(12)
			.optional()
			.describe('Code to be used for access.'),
		common_code_key: z
			.string()
			.min(1)
			.optional()
			.describe(
				'Key to identify access codes that should have the same code. Any two access codes with the same common_code_key are guaranteed to have the same code.',
			),
		device_id: id.describe(
			'ID of the device for which you want to create the new access code.',
		),
		ends_at: instant
			.optional()
			.describe(
				'Date and time at which the validity of the new access code ends, in ISO 8601 format. Must be a time in the future and after starts_at.',
			),
		is_offline_access_code: z
			.boolean()
			.optional()
			.describe(
				'Whether to make an offline access code. Seam cannot change or delete an offline code once it exists.',
			),
		is_one_time_use: z
			.boolean()
			.optional()
			.describe(
				'Indicates whether the offline access code is a single-use access code.',
			),
		max_time_rounding: z
			.enum(['1hour', '1day', '1h', '1d'])
			.optional()
			.describe(
				'Maximum rounding adjustment. To create a daily-bound offline access code for devices that support this feature, set this parameter to 1d.',
			),
		name: z
			.string()
			.optional()
			.describe(
				"Name of the new access code. Enables administrators and users to identify the access code easily, especially when there are numerous access codes. Note that the name provided on Seam is used to identify the code on Seam and is not necessarily the name that will appear in the lock provider's app or on the device. This is because lock providers may have constraints on names, such as length, uniqueness, or characters that can be used. In addition, some lock providers may break down names into components such as first_name and last_name.",
			),
		prefer_native_scheduling: z
			.boolean()
			.optional()
			.describe(
				'Indicates whether native scheduling should be used for time-bound codes when supported by the provider. Default: true.',
			),
		preferred_code_length: z
			.number()
			.optional()
			.describe(
				'Preferred code length. Only applicable if you do not specify a code. If the affected device does not support the preferred code length, Seam reverts to using the shortest supported code length.',
			),
		starts_at: instant
			.optional()
			.describe(
				'Date and time at which the validity of the new access code starts, in ISO 8601 format.',
			),
		use_backup_access_code_pool: z
			.boolean()
			.optional()
			.describe(
				'Indicates whether to use a backup access code pool provided by Seam. If true, you can use /access_codes/pull_backup_access_code.',
			),
	}),
	'accessCodes.createMultiple': z.strictObject({
		allow_external_modifications: z
			.boolean()
			.optional()
			.describe(
				'Indicates whether external modifications of the code are allowed. Default: false.',
			),
		attempt_for_offline_device: z.boolean().optional(),
		behavior_when_code_cannot_be_shared: z
			.enum(['throw', 'create_random_code'])
			.optional()
			.describe(
				'Desired behavior if any device cannot share a code. If throw (default), no access codes will be created if any device cannot share a code. If create_random_code, a random code will be created on devices that cannot share a code.',
			),
		code: z
			.string()
			.min(4)
			.max(12)
			.optional()
			.describe('Code to be used for access.'),
		device_ids: z
			.array(id)
			.describe(
				'IDs of the devices for which you want to create the new access codes.',
			),
		ends_at: instant
			.optional()
			.describe(
				'Date and time at which the validity of the new access code ends, in ISO 8601 format. Must be a time in the future and after starts_at.',
			),
		name: z
			.string()
			.optional()
			.describe(
				"Name of the new access code. Enables administrators and users to identify the access code easily, especially when there are numerous access codes. Note that the name provided on Seam is used to identify the code on Seam and is not necessarily the name that will appear in the lock provider's app or on the device. This is because lock providers may have constraints on names, such as length, uniqueness, or characters that can be used. In addition, some lock providers may break down names into components such as first_name and last_name.",
			),
		prefer_native_scheduling: z
			.boolean()
			.optional()
			.describe(
				'Indicates whether native scheduling should be used for time-bound codes when supported by the provider. Default: true.',
			),
		preferred_code_length: z
			.number()
			.optional()
			.describe(
				'Preferred code length. If the affected devices do not support the preferred code length, Seam reverts to using the shortest supported code length.',
			),
		starts_at: instant
			.optional()
			.describe(
				'Date and time at which the validity of the new access code starts, in ISO 8601 format.',
			),
		use_backup_access_code_pool: z
			.boolean()
			.optional()
			.describe(
				'Indicates whether to use a backup access code pool provided by Seam. If true, you can use /access_codes/pull_backup_access_code.',
			),
	}),
	'accessCodes.delete': z.strictObject({
		device_id: id
			.optional()
			.describe(
				'ID of the device for which you want to delete the access code.',
			),
		access_code_id: id.describe(
			'ID of the access code that you want to delete.',
		),
	}),
	'accessCodes.suggest': z.strictObject({
		device_id: id.describe(
			'ID of the device for which you want to generate a code.',
		),
	}),
	'accessCodes.get': z
		.strictObject({
			device_id: id
				.optional()
				.describe(
					'ID of the device containing the access code that you want to get. You must specify either access_code_id or both device_id and code.',
				),
			access_code_id: id
				.optional()
				.describe(
					'ID of the access code that you want to get. You must specify either access_code_id or both device_id and code.',
				),
			code: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Code of the access code that you want to get. You must specify either access_code_id or both device_id and code.',
				),
		})
		.refine(
			(value) =>
				value.access_code_id !== undefined ||
				(value.device_id !== undefined && value.code !== undefined),
			'Give access_code_id, or device_id with code',
		),
	'accessCodes.list': z.strictObject({
		customer_key: z
			.string()
			.min(1)
			.optional()
			.describe('Customer key for which you want to list access codes.'),
		device_id: id
			.optional()
			.describe('ID of the device for which you want to list access codes.'),
		access_code_ids: z
			.array(id)
			.min(1)
			.optional()
			.describe('IDs of the access codes that you want to retrieve.'),
		access_method_id: id
			.optional()
			.describe(
				'ID of the access method for which you want to list access codes.',
			),
		access_grant_id: id
			.optional()
			.describe(
				'ID of the access grant for which you want to list access codes.',
			),
		access_grant_key: z
			.string()
			.min(1)
			.optional()
			.describe(
				'Key of the access grant for which you want to list access codes.',
			),
		user_identifier_key: z
			.string()
			.min(1)
			.optional()
			.describe('Your user ID for the user by which to filter access codes.'),
		limit: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Records per page. Default: 55000.'),
		search: z
			.string()
			.min(1)
			.optional()
			.describe(
				'String for which to search. Filters returned access codes to include all records that satisfy a partial match using name, code or access_code_id.',
			),
		page_cursor: z
			.string()
			.optional()
			.describe('pagination.next_page_cursor of the page before.'),
	}),
	'accessCodes.pullBackup': z.strictObject({
		access_code_id: id.describe(
			'ID of the access code for which you want to pull a backup access code.',
		),
	}),
	'sandbox.createCodeOutsideSeam': z.strictObject({
		code: z
			.string()
			.min(4)
			.max(8)
			.describe('Code of the simulated unmanaged access code.'),
		device_id: id.describe(
			'ID of the device for which you want to simulate the creation of an unmanaged access code.',
		),
		name: z.string().describe('Name of the simulated unmanaged access code.'),
	}),
	'unmanagedAccessCodes.takeOver': z.strictObject({
		access_code_id: id.describe(
			'ID of the unmanaged access code that you want to convert to a managed access code.',
		),
		allow_external_modifications: z
			.boolean()
			.optional()
			.describe(
				'Indicates whether external modifications of the access code are allowed.',
			),
		force: z
			.boolean()
			.optional()
			.describe(
				'Indicates whether to force the access code conversion. To switch management of an access code from one Seam workspace to another, set force to true.',
			),
	}),
	'unmanagedAccessCodes.delete': z.strictObject({
		access_code_id: id.describe(
			'ID of the unmanaged access code that you want to delete.',
		),
	}),
	'unmanagedAccessCodes.get': z
		.strictObject({
			device_id: id
				.optional()
				.describe(
					'ID of the device containing the unmanaged access code that you want to get. You must specify either access_code_id or both device_id and code.',
				),
			access_code_id: id
				.optional()
				.describe(
					'ID of the unmanaged access code that you want to get. You must specify either access_code_id or both device_id and code.',
				),
			code: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Code of the unmanaged access code that you want to get. You must specify either access_code_id or both device_id and code.',
				),
		})
		.refine(
			(value) =>
				value.access_code_id !== undefined ||
				(value.device_id !== undefined && value.code !== undefined),
			'Give access_code_id, or device_id with code',
		),
	'unmanagedAccessCodes.list': z.strictObject({
		device_id: id.describe(
			'ID of the device for which you want to list unmanaged access codes.',
		),
		user_identifier_key: z
			.string()
			.min(1)
			.optional()
			.describe(
				'Your user ID for the user by which to filter unmanaged access codes.',
			),
		limit: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Records per page. Default: 300000.'),
		search: z
			.string()
			.min(1)
			.optional()
			.describe(
				'String for which to search. Filters returned access codes to include all records that satisfy a partial match using name, code or access_code_id.',
			),
		page_cursor: z
			.string()
			.optional()
			.describe('pagination.next_page_cursor of the page before.'),
	}),
	'unmanagedAccessCodes.update': z.strictObject({
		access_code_id: id.describe(
			'ID of the unmanaged access code that you want to update.',
		),
		allow_external_modifications: z
			.boolean()
			.optional()
			.describe(
				'Indicates whether external modifications of the code are allowed.',
			),
		force: z
			.boolean()
			.optional()
			.describe('Indicates whether to force the unmanaged access code update.'),
		is_managed: z.boolean(),
	}),
	'accessCodes.update': z
		.strictObject({
			access_code_id: id.describe(
				'ID of the access code that you want to update.',
			),
			allow_external_modifications: z
				.boolean()
				.optional()
				.describe(
					'Indicates whether external modifications of the code are allowed. Default: false.',
				),
			attempt_for_offline_device: z.boolean().optional(),
			code: z
				.string()
				.min(4)
				.max(12)
				.optional()
				.describe('Code to be used for access.'),
			device_id: id
				.optional()
				.describe(
					'ID of the device containing the access code that you want to update.',
				),
			ends_at: instant
				.optional()
				.describe(
					'Date and time at which the validity of the new access code ends, in ISO 8601 format. Must be a time in the future and after starts_at.',
				),
			name: z
				.string()
				.optional()
				.describe(
					"Name of the new access code. Enables administrators and users to identify the access code easily, especially when there are numerous access codes. Note that the name provided on Seam is used to identify the code on Seam and is not necessarily the name that will appear in the lock provider's app or on the device. This is because lock providers may have constraints on names, such as length, uniqueness, or characters that can be used. In addition, some lock providers may break down names into components such as first_name and last_name.",
				),
			starts_at: instant
				.optional()
				.describe(
					'Date and time at which the validity of the new access code starts, in ISO 8601 format.',
				),
			type: z
				.enum(['ongoing', 'time_bound'])
				.optional()
				.describe(
					'ongoing turns a code with an end into one that never expires, time_bound the other way round.',
				),
		})
		.refine(
			(value) => Object.keys(value).length > 1,
			'Give at least one value to change',
		),
	'accessCodes.updateMultiple': z
		.strictObject({
			common_code_key: z
				.string()
				.min(1)
				.describe(
					'Key that links the group of access codes, assigned on creation by /access_codes/create_multiple.',
				),
			ends_at: instant
				.optional()
				.describe(
					'Date and time at which the validity of the new access code ends, in ISO 8601 format. Must be a time in the future and after starts_at.',
				),
			name: z
				.string()
				.optional()
				.describe(
					"Name of the new access code. Enables administrators and users to identify the access code easily, especially when there are numerous access codes. Note that the name provided on Seam is used to identify the code on Seam and is not necessarily the name that will appear in the lock provider's app or on the device. This is because lock providers may have constraints on names, such as length, uniqueness, or characters that can be used. In addition, some lock providers may break down names into components such as first_name and last_name.",
				),
			starts_at: instant
				.optional()
				.describe(
					'Date and time at which the validity of the new access code starts, in ISO 8601 format.',
				),
		})
		.refine(
			(value) => Object.keys(value).length > 1,
			'Give at least one value to change',
		),
	'accessGrants.create': z
		.strictObject({
			user_identity_id: id
				.optional()
				.describe('ID of user identity for whom access is being granted.'),
			user_identity: z
				.strictObject({
					email_address: email
						.nullable()
						.optional()
						.describe('Unique email address for the user identity.'),
					full_name: z
						.string()
						.min(1)
						.nullable()
						.optional()
						.describe(
							'Full name of the user associated with the user identity.',
						),
					phone_number: z
						.string()
						.nullable()
						.optional()
						.describe(
							'Unique phone number for the user identity in E.164 format (for example, +15555550100).',
						),
					user_identity_key: z
						.string()
						.min(1)
						.nullable()
						.optional()
						.describe('Unique key for the user identity.'),
				})
				.optional()
				.describe(
					'When used, creates a new user identity with the given details, and grants them access.',
				),
			access_grant_key: z
				.string()
				.min(1)
				.optional()
				.describe('Unique key for the access grant within the workspace.'),
			acs_entrance_ids: z
				.array(id)
				.max(500)
				.optional()
				.describe(
					'Set of IDs of the entrances to which access is being granted.',
				),
			customer_key: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Customer key of the customer that owns the new Access Grant. The spaces, devices, and entrances must belong to this customer or to no customer. Not allowed with a client session that already belongs to a customer.',
				),
			customization_profile_id: id
				.optional()
				.describe(
					'ID of the customization profile to apply to the Access Grant and its access methods.',
				),
			device_ids: z
				.array(id)
				.max(500)
				.optional()
				.describe(
					'Set of IDs of the devices to which access is being granted.',
				),
			ends_at: instant
				.nullable()
				.optional()
				.describe(
					'Date and time at which the validity of the new grant ends, in ISO 8601 format. Must be a time in the future and after starts_at.',
				),
			name: z
				.string()
				.nullable()
				.optional()
				.describe('Name for the access grant.'),
			requested_access_methods: z.array(
				z.strictObject({
					code: z
						.string()
						.min(4)
						.max(9)
						.optional()
						.describe(
							"Specific PIN code to use for this access method. Only applicable when mode is 'code'.",
						),
					instant_key_max_use_count: z
						.number()
						.int()
						.min(1)
						.optional()
						.describe(
							"Maximum number of times the instant key can be used. Only applicable when mode is 'mobile_key'. Defaults to 1 if not specified.",
						),
					mode: z
						.enum(['code', 'card', 'mobile_key', 'cloud_key', 'qr_code'])
						.describe(
							'Access method mode. Supported values: code, card, mobile_key, cloud_key, qr_code.',
						),
				}),
			),
			reservation_key: z
				.string()
				.min(1)
				.optional()
				.describe('Reservation key for the access grant.'),
			space_ids: z
				.array(id)
				.max(500)
				.optional()
				.describe(
					'Set of IDs of existing spaces to which access is being granted.',
				),
			space_keys: z
				.array(z.string().min(1))
				.max(500)
				.optional()
				.describe(
					'Set of keys of existing spaces to which access is being granted.',
				),
			starts_at: instant
				.optional()
				.describe(
					'Date and time at which the validity of the new grant starts, in ISO 8601 format.',
				),
			workflow_key: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Your key for the workflow this Access Grant belongs to, for example a guest stay and the cleaning and inspection visits that serve it. Access codes that Access Grants with the same workflow_key place on the same device use credits once, for Access Grants created within 30 days of the first one with that key. Access Grants created from reservations you push with /customers/push_data are billed by reservation and do not share credits with Access Grants created here.',
				),
		})
		.refine(
			(value) =>
				(value.user_identity !== undefined) !==
				(value.user_identity_id !== undefined),
			'Give user_identity_id or user_identity, not both',
		)
		.refine(
			(value) =>
				[
					value.device_ids,
					value.acs_entrance_ids,
					value.space_ids,
					value.space_keys,
				].some((ids) => ids?.length),
			'Give device_ids, acs_entrance_ids, space_ids or space_keys',
		),
	'accessGrants.delete': z.strictObject({
		access_grant_id: id.describe('ID of Access Grant to delete.'),
	}),
	'accessGrants.get': z
		.strictObject({
			access_grant_id: id.optional().describe('ID of Access Grant to get.'),
			access_grant_key: z
				.string()
				.min(1)
				.optional()
				.describe('Unique key of Access Grant to get.'),
		})
		.refine(
			(value) =>
				value.access_grant_id !== undefined ||
				value.access_grant_key !== undefined,
			'Give access_grant_id or access_grant_key',
		),
	'accessGrants.getRelated': z
		.strictObject({
			access_grant_ids: z
				.array(id)
				.min(1)
				.optional()
				.describe(
					'IDs of the access grants that you want to get along with their related resources.',
				),
			access_grant_keys: z
				.array(z.string().min(1))
				.min(1)
				.optional()
				.describe(
					'Keys of the access grants that you want to get along with their related resources.',
				),
			include: z
				.array(
					z.enum([
						'spaces',
						'devices',
						'acs_entrances',
						'connected_accounts',
						'acs_systems',
						'user_identities',
						'acs_access_groups',
						'access_methods',
					]),
				)
				.min(1)
				.optional(),
			exclude: z
				.array(
					z.enum([
						'spaces',
						'devices',
						'acs_entrances',
						'connected_accounts',
						'acs_systems',
						'user_identities',
						'acs_access_groups',
						'access_methods',
					]),
				)
				.min(1)
				.optional(),
		})
		.refine(
			(value) =>
				value.access_grant_ids !== undefined ||
				value.access_grant_keys !== undefined,
			'Give access_grant_ids or access_grant_keys',
		),
	'accessGrants.list': z.strictObject({
		access_grant_ids: z
			.array(id)
			.min(1)
			.optional()
			.describe('IDs of the access grants to retrieve.'),
		customer_key: z
			.string()
			.min(1)
			.optional()
			.describe('Customer key for which you want to list access grants.'),
		limit: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Records per page. Default: 500.'),
		page_cursor: z
			.string()
			.optional()
			.describe('pagination.next_page_cursor of the page before.'),
		user_identity_id: id
			.optional()
			.describe(
				'ID of user identity by which you want to filter the list of Access Grants.',
			),
		acs_system_id: id
			.optional()
			.describe(
				'ID of the access system by which you want to filter the list of Access Grants.',
			),
		acs_entrance_id: id
			.optional()
			.describe(
				'ID of the entrance by which you want to filter the list of Access Grants.',
			),
		device_id: id
			.optional()
			.describe(
				'ID of the device by which you want to filter the list of Access Grants.',
			),
		space_id: id
			.optional()
			.describe(
				'ID of the space by which you want to filter the list of Access Grants.',
			),
		access_code_id: id
			.optional()
			.describe(
				'ID of the access code by which you want to filter the list of Access Grants.',
			),
		access_grant_key: z
			.string()
			.min(1)
			.nullable()
			.optional()
			.describe(
				'Filter Access Grants by access_grant_key. Use null to filter for Access Grants without an access_grant_key.',
			),
		reservation_key: z
			.string()
			.min(1)
			.optional()
			.describe('Filter Access Grants by reservation_key.'),
		search: z
			.string()
			.min(1)
			.optional()
			.describe(
				'String for which to search. Filters returned Access Grants to include all records that satisfy a partial match using name, access_grant_key, reservation_key, access_grant_id, user_identity_id, user_identity_full_name, user_identity_email_address or user_identity_phone_number.',
			),
	}),
	'accessGrants.addMethods': z.strictObject({
		access_grant_id: id.describe(
			'ID of the Access Grant to add access methods to.',
		),
		requested_access_methods: z
			.array(
				z.strictObject({
					code: z
						.string()
						.min(4)
						.max(9)
						.optional()
						.describe(
							"Specific PIN code to use for this access method. Only applicable when mode is 'code'.",
						),
					instant_key_max_use_count: z
						.number()
						.int()
						.min(1)
						.optional()
						.describe(
							"Maximum number of times the instant key can be used. Only applicable when mode is 'mobile_key'. Defaults to 1 if not specified.",
						),
					mode: z
						.enum(['code', 'card', 'mobile_key', 'cloud_key', 'qr_code'])
						.describe(
							'Access method mode. Supported values: code, card, mobile_key, cloud_key, qr_code.',
						),
				}),
			)
			.min(1)
			.describe(
				'Array of requested access methods to add to the access grant.',
			),
	}),
	'unmanagedAccessGrants.get': z.strictObject({
		access_grant_id: id.describe('ID of unmanaged Access Grant to get.'),
	}),
	'unmanagedAccessGrants.list': z.strictObject({
		customer_key: z
			.string()
			.min(1)
			.optional()
			.describe(
				'Customer key for which you want to list unmanaged Access Grants.',
			),
		user_identity_id: id
			.optional()
			.describe(
				'ID of user identity by which you want to filter the list of unmanaged Access Grants.',
			),
		acs_system_id: id
			.optional()
			.describe(
				'ID of the access system by which you want to filter the list of unmanaged Access Grants.',
			),
		acs_entrance_id: id
			.optional()
			.describe(
				'ID of the entrance by which you want to filter the list of unmanaged Access Grants.',
			),
		reservation_key: z
			.string()
			.min(1)
			.optional()
			.describe('Filter unmanaged Access Grants by reservation_key.'),
		limit: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Records per page. Default: 500.'),
		page_cursor: z
			.string()
			.optional()
			.describe('pagination.next_page_cursor of the page before.'),
	}),
	'unmanagedAccessGrants.update': z.strictObject({
		access_grant_id: id.describe('ID of the unmanaged Access Grant to update.'),
		access_grant_key: z
			.string()
			.min(1)
			.optional()
			.describe(
				'Unique key for the access grant. If not provided, the existing key will be preserved.',
			),
		is_managed: z
			.boolean()
			.describe(
				'Must be set to true to convert the unmanaged access grant to managed.',
			),
	}),
	'accessGrants.update': z
		.strictObject({
			access_grant_id: id
				.optional()
				.describe(
					'ID of the Access Grant to update. Provide either access_grant_id or access_grant_key.',
				),
			access_grant_key: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Key of the Access Grant to update. Provide either access_grant_id or access_grant_key.',
				),
			ends_at: instant
				.nullable()
				.optional()
				.describe(
					'Date and time at which the validity of the grant ends, in ISO 8601 format. Must be a time in the future and after starts_at.',
				),
			name: z
				.string()
				.nullable()
				.optional()
				.describe('Display name for the access grant.'),
			starts_at: instant
				.optional()
				.describe(
					'Date and time at which the validity of the grant starts, in ISO 8601 format.',
				),
		})
		.refine(
			(value) =>
				(value.access_grant_id !== undefined) !==
				(value.access_grant_key !== undefined),
			'Give access_grant_id or access_grant_key, not both',
		)
		.refine(
			(value) =>
				value.name !== undefined ||
				value.starts_at !== undefined ||
				value.ends_at !== undefined,
			'Give name or starts_at or ends_at',
		),
	'accessMethods.assignCard': z.strictObject({
		access_method_id: id.describe(
			'ID of the access_method to assign the credential to.',
		),
		card_number: z
			.string()
			.describe('Card number of the credential to assign.'),
	}),
	'accessMethods.delete': z.strictObject({
		access_method_id: id.describe('ID of access method to delete.'),
	}),
	'accessMethods.encodeCard': z.strictObject({
		access_method_id: id.describe(
			'ID of the access_method to encode onto a card.',
		),
		acs_encoder_id: id.describe(
			'ID of the acs_encoder to use to encode the access_method.',
		),
	}),
	'accessMethods.get': z.strictObject({
		access_method_id: id.describe('ID of access method to get.'),
	}),
	'accessMethods.getQrCode': z.strictObject({
		access_method_id: id.describe(
			'ID of the qr_code access method whose QR code to get.',
		),
	}),
	'accessMethods.getRelated': z.strictObject({
		access_method_ids: z
			.array(id)
			.min(1)
			.describe(
				'IDs of the access methods that you want to get along with their related resources.',
			),
		include: z
			.array(
				z.enum([
					'spaces',
					'devices',
					'acs_entrances',
					'access_grants',
					'access_methods',
					'instant_keys',
					'client_sessions',
					'acs_credentials',
				]),
			)
			.min(1)
			.optional(),
		exclude: z
			.array(
				z.enum([
					'spaces',
					'devices',
					'acs_entrances',
					'access_grants',
					'access_methods',
					'instant_keys',
					'client_sessions',
					'acs_credentials',
				]),
			)
			.min(1)
			.optional(),
	}),
	'accessMethods.list': z.strictObject({
		customer_key: z
			.string()
			.min(1)
			.optional()
			.describe('Customer key for which you want to list access methods.'),
		access_grant_id: id
			.optional()
			.describe('ID of Access Grant to list access methods for.'),
		access_grant_key: z
			.string()
			.min(1)
			.optional()
			.describe('Key of Access Grant to list access methods for.'),
		device_id: id
			.optional()
			.describe(
				'ID of the device by which to filter the returned access methods. Must be combined with access_grant_id, access_grant_key, or acs_entrance_id.',
			),
		acs_entrance_id: id
			.optional()
			.describe(
				'ID of the entrance for which you want to retrieve all access methods that grant access to it.',
			),
		space_id: id
			.optional()
			.describe(
				'ID of the space by which to filter the returned access methods. Must be combined with access_grant_id, access_grant_key, or acs_entrance_id.',
			),
		access_code_id: id
			.optional()
			.describe(
				'ID of the access code by which to filter the returned access methods. Must be combined with access_grant_id, access_grant_key, or acs_entrance_id.',
			),
		limit: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Records per page. Default: 500.'),
		page_cursor: z
			.string()
			.optional()
			.describe('pagination.next_page_cursor of the page before.'),
	}),
	'accessMethods.unlock': z.strictObject({
		access_method_id: id.describe(
			'ID of the cloud_key access_method to use for the unlock operation.',
		),
		acs_entrance_id: id.describe('ID of the entrance to unlock.'),
	}),
	'unmanagedAccessMethods.get': z.strictObject({
		access_method_id: id.describe('ID of unmanaged access method to get.'),
	}),
	'unmanagedAccessMethods.list': z.strictObject({
		access_grant_id: id.describe(
			'ID of Access Grant to list unmanaged access methods for.',
		),
		device_id: id
			.optional()
			.describe(
				'ID of the device for which you want to retrieve all unmanaged access methods.',
			),
		acs_entrance_id: id
			.optional()
			.describe(
				'ID of the entrance for which you want to retrieve all unmanaged access methods.',
			),
		space_id: id
			.optional()
			.describe(
				'ID of the space for which you want to retrieve all unmanaged access methods.',
			),
	}),
	'accessGroups.delete': z.strictObject({
		acs_access_group_id: id.describe(
			'ID of the access group that you want to delete.',
		),
	}),
	'accessGroups.get': z.strictObject({
		acs_access_group_id: id.describe(
			'ID of the access group that you want to get.',
		),
	}),
	'accessGroups.list': z.strictObject({
		acs_system_id: id
			.optional()
			.describe(
				'ID of the access system for which you want to retrieve all access groups.',
			),
		acs_user_id: id
			.optional()
			.describe(
				'ID of the access system user for which you want to retrieve all access groups.',
			),
		user_identity_id: id
			.optional()
			.describe(
				'ID of the user identity for which you want to retrieve all access groups.',
			),
		search: z
			.string()
			.min(1)
			.optional()
			.describe(
				'String for which to search. Filters returned access groups to include all records that satisfy a partial match using name or acs_access_group_id.',
			),
	}),
	'accessGroups.listEntrances': z.strictObject({
		acs_access_group_id: id.describe(
			'ID of the access group for which you want to retrieve all accessible entrances.',
		),
	}),
	'accessGroups.listUsers': z.strictObject({
		acs_access_group_id: id.describe(
			'ID of the access group for which you want to retrieve all access system users.',
		),
	}),
	'credentials.assign': z
		.strictObject({
			acs_credential_id: id.describe(
				'ID of the credential that you want to assign to an access system user.',
			),
			acs_user_id: id
				.optional()
				.describe(
					'ID of the access system user to whom you want to assign a credential. You can only provide one of acs_user_id or user_identity_id.',
				),
			user_identity_id: id
				.optional()
				.describe(
					'ID of the user identity to whom you want to assign a credential. You can only provide one of acs_user_id or user_identity_id. If the ACS system contains an ACS user with the same email_address or phone_number as the user identity that you specify, they are linked, and the credential belongs to the ACS user. If the ACS system does not have a corresponding ACS user, one is created.',
				),
		})
		.refine(
			(value) =>
				(value.acs_user_id !== undefined) !==
				(value.user_identity_id !== undefined),
			'Give acs_user_id or user_identity_id, not both',
		),
	'credentials.create': z
		.strictObject({
			access_method: z
				.enum(['code', 'card', 'mobile_key', 'cloud_key'])
				.describe(
					'Access method for the new credential. Supported values: code, card, mobile_key, cloud_key.',
				),
			acs_system_id: id
				.optional()
				.describe(
					'ID of the access system to which the new credential belongs. You must provide either acs_user_id or the combination of user_identity_id and acs_system_id.',
				),
			acs_user_id: id
				.optional()
				.describe(
					'ID of the access system user to whom the new credential belongs. You must provide either acs_user_id or the combination of user_identity_id and acs_system_id.',
				),
			allowed_acs_entrance_ids: z
				.array(id)
				.optional()
				.describe(
					'Set of IDs of the entrances for which the new credential grants access.',
				),
			assa_abloy_vostio_metadata: z
				.strictObject({
					auto_join: z.boolean().optional(),
					override_guest_acs_entrance_ids: z.array(id).optional(),
				})
				.optional()
				.describe('Vostio-specific metadata for the new credential.'),
			code: z
				.string()
				.optional()
				.describe(
					'Access (PIN) code for the new credential. There may be manufacturer-specific code restrictions. For details, see the applicable device or system integration guide.',
				),
			credential_manager_acs_system_id: id
				.optional()
				.describe(
					'ACS system ID of the credential manager for the new credential.',
				),
			ends_at: instant
				.optional()
				.describe(
					'Date and time at which the validity of the new credential ends, in ISO 8601 format. Must be a time in the future and after starts_at.',
				),
			is_multi_phone_sync_credential: z
				.boolean()
				.optional()
				.describe(
					'Indicates whether the new credential is a multi-phone sync credential.',
				),
			salto_space_metadata: z
				.strictObject({
					assign_new_key: z
						.boolean()
						.optional()
						.describe(
							'Indicates whether to assign a first, new card to a user.',
						),
				})
				.optional()
				.describe('Salto Space-specific metadata for the new credential.'),
			starts_at: instant
				.optional()
				.describe(
					'Date and time at which the validity of the new credential starts, in ISO 8601 format.',
				),
			user_identity_id: id
				.optional()
				.describe(
					'ID of the user identity to whom the new credential belongs. You must provide either acs_user_id or the combination of user_identity_id and acs_system_id. If the access system contains a user with the same email_address or phone_number as the user identity that you specify, they are linked, and the credential belongs to the access system user. If the access system does not have a corresponding user, one is created.',
				),
			visionline_metadata: z
				.strictObject({
					auto_join: z.boolean().optional(),
					card_format: z.enum(['TLCode', 'rfid48']).optional(),
					card_function_type: z.enum(['guest', 'staff']).optional(),
					joiner_acs_credential_ids: z.array(id).optional(),
					override: z.boolean().optional(),
				})
				.optional()
				.describe('Visionline-specific metadata for the new credential.'),
		})
		.refine(
			(value) =>
				value.acs_user_id !== undefined
					? value.user_identity_id === undefined &&
						value.acs_system_id === undefined
					: value.user_identity_id !== undefined &&
						value.acs_system_id !== undefined,
			'Give acs_user_id, or acs_system_id with user_identity_id',
		),
	'credentials.delete': z.strictObject({
		acs_credential_id: id.describe(
			'ID of the credential that you want to delete.',
		),
	}),
	'credentials.get': z.strictObject({
		acs_credential_id: id.describe(
			'ID of the credential that you want to get.',
		),
	}),
	'credentials.list': z.strictObject({
		acs_user_id: id
			.optional()
			.describe(
				'ID of the access system user for which you want to retrieve all credentials.',
			),
		acs_system_id: id
			.optional()
			.describe(
				'ID of the access system for which you want to retrieve all credentials.',
			),
		user_identity_id: id
			.optional()
			.describe(
				'ID of the user identity for which you want to retrieve all credentials.',
			),
		limit: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Records per page. Default: 500.'),
		created_before: instant
			.optional()
			.describe(
				'Date and time, in ISO 8601 format, before which events to return were created.',
			),
		is_multi_phone_sync_credential: z
			.boolean()
			.optional()
			.describe(
				'Indicates whether you want to retrieve only multi-phone sync credentials or non-multi-phone sync credentials.',
			),
		search: z
			.string()
			.min(1)
			.optional()
			.describe(
				'String for which to search. Filters returned credentials to include all records that satisfy a partial match using display_name, code, card_number, acs_user_id or acs_credential_id.',
			),
		page_cursor: z
			.string()
			.optional()
			.describe('pagination.next_page_cursor of the page before.'),
	}),
	'credentials.listEntrances': z.strictObject({
		acs_credential_id: id.describe(
			'ID of the credential for which you want to retrieve all entrances to which the credential grants access.',
		),
	}),
	'credentials.unassign': z
		.strictObject({
			acs_credential_id: id.describe(
				'ID of the credential that you want to unassign from an access system user.',
			),
			acs_user_id: id
				.optional()
				.describe(
					'ID of the access system user from which you want to unassign a credential. You can only provide one of acs_user_id or user_identity_id.',
				),
			user_identity_id: id
				.optional()
				.describe(
					'ID of the user identity from which you want to unassign a credential. You can only provide one of acs_user_id or user_identity_id.',
				),
		})
		.refine(
			(value) =>
				(value.acs_user_id !== undefined) !==
				(value.user_identity_id !== undefined),
			'Give acs_user_id or user_identity_id, not both',
		),
	'credentials.update': z.strictObject({
		acs_credential_id: id.describe(
			'ID of the credential that you want to update.',
		),
		code: z
			.string()
			.optional()
			.describe(
				'Replacement access (PIN) code for the credential that you want to update.',
			),
		ends_at: instant
			.optional()
			.describe(
				'Replacement date and time at which the validity of the credential ends, in ISO 8601 format. Must be a time in the future and after the starts_at value that you set when creating the credential.',
			),
	}),
	'encoders.encode': z
		.strictObject({
			access_method_id: id
				.optional()
				.describe('ID of the access_method to encode onto a card.'),
			acs_credential_id: id
				.optional()
				.describe('ID of the acs_credential to encode onto a card.'),
			acs_encoder_id: id.describe(
				'ID of the acs_encoder to use to encode the acs_credential.',
			),
		})
		.refine(
			(value) =>
				(value.acs_credential_id !== undefined) !==
				(value.access_method_id !== undefined),
			'Give acs_credential_id or access_method_id, not both',
		),
	'encoders.get': z.strictObject({
		acs_encoder_id: id.describe('ID of the encoder that you want to get.'),
	}),
	'encoders.list': z.strictObject({
		acs_system_id: id
			.optional()
			.describe(
				'ID of the access system for which you want to retrieve all encoders.',
			),
		acs_system_ids: z
			.array(id)
			.min(1)
			.optional()
			.describe(
				'IDs of the access systems for which you want to retrieve all encoders.',
			),
		acs_encoder_ids: z
			.array(id)
			.min(1)
			.optional()
			.describe('IDs of the encoders that you want to retrieve.'),
		limit: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Records per page. Default: 500.'),
		page_cursor: z
			.string()
			.optional()
			.describe('pagination.next_page_cursor of the page before.'),
	}),
	'encoders.scan': z.strictObject({
		acs_encoder_id: id.describe('ID of the encoder to use for the scan.'),
		salto_ks_metadata: z
			.strictObject({
				detect_new_tags: z
					.boolean()
					.optional()
					.describe(
						'When true, activates tag registration mode on the encoder to detect new, unregistered tags. When false, only detects existing tags already registered in the system. Defaults to false.',
					),
			})
			.optional()
			.describe('Salto KS-specific metadata for the scan action.'),
	}),
	'encoders.scanToAssign': z
		.strictObject({
			acs_encoder_id: id.describe(
				'ID of the acs_encoder to use to scan the credential.',
			),
			acs_user_id: id
				.optional()
				.describe('ID of the acs_user to assign the scanned credential to.'),
			salto_ks_metadata: z
				.strictObject({
					detect_new_tags: z
						.boolean()
						.optional()
						.describe(
							'When true, activates tag registration mode on the encoder to detect new, unregistered tags. When false, only detects existing tags already registered in the system. Defaults to false.',
						),
				})
				.optional()
				.describe('Salto KS-specific metadata for the scan action.'),
			user_identity_id: id
				.optional()
				.describe(
					'ID of the user_identity to assign the scanned credential to. If the ACS system contains an ACS user linked to this user identity, it is used. Otherwise, one is created.',
				),
		})
		.refine(
			(value) =>
				(value.acs_user_id !== undefined) !==
				(value.user_identity_id !== undefined),
			'Give acs_user_id or user_identity_id, not both',
		),
	'entrances.get': z.strictObject({
		acs_entrance_id: id.describe('ID of the entrance that you want to get.'),
	}),
	'entrances.grantAccess': z
		.strictObject({
			acs_entrance_id: id.describe(
				'ID of the entrance to which you want to grant an access system user access.',
			),
			acs_user_id: id
				.optional()
				.describe(
					'ID of the access system user to whom you want to grant access to an entrance. You can only provide one of acs_user_id or user_identity_id.',
				),
			user_identity_id: id
				.optional()
				.describe(
					'ID of the user identity to whom you want to grant access to an entrance. You can only provide one of acs_user_id or user_identity_id. If the ACS system contains an ACS user with the same email_address or phone_number as the user identity that you specify, they are linked, and the access group membership belongs to the ACS user. If the ACS system does not have a corresponding ACS user, one is created.',
				),
		})
		.refine(
			(value) =>
				(value.acs_user_id !== undefined) !==
				(value.user_identity_id !== undefined),
			'Give acs_user_id or user_identity_id, not both',
		),
	'entrances.list': z.strictObject({
		customer_key: z
			.string()
			.min(1)
			.optional()
			.describe('Customer key for which you want to list entrances.'),
		acs_system_id: id
			.optional()
			.describe(
				'ID of the access system for which you want to retrieve all entrances.',
			),
		acs_credential_id: id
			.optional()
			.describe(
				'ID of the credential for which you want to retrieve all entrances.',
			),
		access_method_id: id
			.optional()
			.describe(
				'ID of the access method for which you want to retrieve all entrances to which it grants access.',
			),
		space_id: id
			.optional()
			.describe('ID of the space for which you want to list entrances.'),
		connected_account_id: id
			.optional()
			.describe(
				'ID of the connected account for which you want to retrieve all entrances.',
			),
		acs_entrance_ids: z
			.array(id)
			.min(1)
			.optional()
			.describe(
				'IDs of the entrances for which you want to retrieve all entrances.',
			),
		search: z
			.string()
			.min(1)
			.optional()
			.describe(
				'String for which to search. Filters returned entrances to include all records that satisfy a partial match using display_name.',
			),
		limit: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Records per page. Default: 900.'),
		page_cursor: z
			.string()
			.optional()
			.describe('pagination.next_page_cursor of the page before.'),
	}),
	'entrances.listCredentials': z.strictObject({
		acs_entrance_id: id.describe(
			'ID of the entrance for which you want to list all credentials that grant access.',
		),
		include_if: z
			.array(z.enum(['visionline_metadata.is_valid']))
			.min(1)
			.optional()
			.describe(
				'Conditions that credentials must meet to be included in the returned list.',
			),
	}),
	'entrances.unlock': z.strictObject({
		acs_credential_id: id.describe(
			'ID of the cloud_key credential to use for the unlock operation.',
		),
		acs_entrance_id: id.describe('ID of the entrance to unlock.'),
	}),
	'systems.get': z.strictObject({
		acs_system_id: id.describe('ID of the access system that you want to get.'),
	}),
	'systems.list': z.strictObject({
		customer_key: z
			.string()
			.min(1)
			.optional()
			.describe('Customer key for which you want to list access systems.'),
		connected_account_id: id
			.optional()
			.describe(
				'ID of the connected account by which you want to filter the list of access systems.',
			),
		search: z
			.string()
			.min(1)
			.optional()
			.describe(
				'String for which to search. Filters returned access systems to include all records that satisfy a partial match using name or acs_system_id.',
			),
	}),
	'systems.listCredentialManagers': z.strictObject({
		acs_system_id: id.describe(
			'ID of the access system for which you want to retrieve all compatible credential manager systems.',
		),
	}),
	'systemUsers.addToGroup': z.strictObject({
		acs_access_group_id: id.describe(
			'ID of the access group to which you want to add an access system user.',
		),
		acs_user_id: id.describe(
			'ID of the access system user that you want to add to an access group.',
		),
	}),
	'systemUsers.create': z.strictObject({
		access_schedule: z
			.strictObject({
				ends_at: instant
					.nullable()
					.optional()
					.describe(
						"Ending timestamp for the new access system user's access.",
					),
				starts_at: instant
					.optional()
					.describe(
						"Starting timestamp for the new access system user's access.",
					),
			})
			.optional()
			.describe(
				"starts_at and ends_at timestamps for the new access system user's access. If you specify an access_schedule, you may include both starts_at and ends_at. If you omit starts_at, it defaults to the current time. ends_at is optional and must be a time in the future and after starts_at.",
			),
		acs_access_group_ids: z
			.array(id)
			.optional()
			.describe(
				'Array of access group IDs to indicate the access groups to which you want to add the new access system user.',
			),
		acs_system_id: id.describe(
			'ID of the access system to which you want to add the new access system user.',
		),
		email_address: email
			.optional()
			.describe('Email address of the access system user.'),
		full_name: z.string().describe('Full name of the new access system user.'),
		phone_number: z
			.string()
			.optional()
			.describe(
				'Phone number of the access system user in E.164 format (for example, +15555550100).',
			),
		user_identity_id: id
			.optional()
			.describe(
				'ID of the user identity with which you want to associate the new access system user.',
			),
	}),
	'systemUsers.delete': z
		.strictObject({
			acs_user_id: id
				.optional()
				.describe(
					'ID of the access system user that you want to delete. You must provide either acs_user_id or user_identity_id',
				),
			user_identity_id: id
				.optional()
				.describe(
					'ID of the user identity that you want to delete. You must provide either acs_user_id or user_identity_id. If you provide user_identity_id, you must also provide acs_system_id.',
				),
			acs_system_id: id
				.optional()
				.describe(
					'ID of the access system that you want to delete. You must provide acs_system_id with user_identity_id.',
				),
		})
		.refine(
			(value) =>
				value.acs_user_id !== undefined
					? value.user_identity_id === undefined &&
						value.acs_system_id === undefined
					: value.user_identity_id !== undefined &&
						value.acs_system_id !== undefined,
			'Give acs_user_id, or acs_system_id with user_identity_id',
		),
	'systemUsers.get': z
		.strictObject({
			acs_user_id: id
				.optional()
				.describe(
					'ID of the access system user that you want to get. You can only provide acs_user_id or user_identity_id.',
				),
			user_identity_id: id
				.optional()
				.describe(
					'ID of the user identity that you want to get. You can only provide acs_user_id or user_identity_id.',
				),
			acs_system_id: id
				.optional()
				.describe(
					'ID of the access system that you want to get. You can only provide acs_user_id or user_identity_id.',
				),
		})
		.refine(
			(value) =>
				(value.acs_user_id !== undefined) !==
				(value.user_identity_id !== undefined),
			'Give acs_user_id or user_identity_id, not both',
		),
	'systemUsers.list': z.strictObject({
		user_identity_id: id
			.optional()
			.describe(
				'ID of the user identity for which you want to retrieve all access system users.',
			),
		user_identity_phone_number: z
			.string()
			.nullable()
			.optional()
			.describe(
				'Phone number of the user identity for which you want to retrieve all access system users, in E.164 format (for example, +15555550100). Specify null to retrieve access system users whose user identity has no phone number.',
			),
		user_identity_email_address: z
			.string()
			.nullable()
			.optional()
			.describe(
				'Email address of the user identity for which you want to retrieve all access system users. Specify null to retrieve access system users whose user identity has no email address.',
			),
		acs_system_id: id
			.optional()
			.describe(
				'ID of the acs_system for which you want to retrieve all access system users.',
			),
		search: z
			.string()
			.min(1)
			.optional()
			.describe(
				'String for which to search. Filters returned access system users to include all records that satisfy a partial match using full_name, phone_number, email_address, acs_user_id, user_identity_id, user_identity_full_name or user_identity_phone_number.',
			),
		limit: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Records per page. Default: 500.'),
		created_before: instant
			.optional()
			.describe(
				'Timestamp by which to limit returned access system users. Returns users created before this timestamp.',
			),
		page_cursor: z
			.string()
			.optional()
			.describe('pagination.next_page_cursor of the page before.'),
	}),
	'systemUsers.listEntrances': z
		.strictObject({
			acs_user_id: id
				.optional()
				.describe(
					'ID of the access system user for whom you want to list accessible entrances. You can only provide acs_user_id or user_identity_id.',
				),
			user_identity_id: id
				.optional()
				.describe(
					'ID of the user identity for whom you want to list accessible entrances. You can only provide acs_user_id or user_identity_id.',
				),
			acs_system_id: id
				.optional()
				.describe(
					'ID of the access system for which you want to list accessible entrances. You can only provide acs_system_id with user_identity_id.',
				),
		})
		.refine(
			(value) =>
				(value.acs_user_id !== undefined) !==
				(value.user_identity_id !== undefined),
			'Give acs_user_id or user_identity_id, not both',
		),
	'systemUsers.removeFromGroup': z
		.strictObject({
			acs_user_id: id
				.optional()
				.describe(
					'ID of the access system user that you want to remove from an access group. You can only provide acs_user_id or user_identity_id.',
				),
			user_identity_id: id
				.optional()
				.describe(
					'ID of the user identity that you want to remove from an access group. You can only provide acs_user_id or user_identity_id.',
				),
			acs_access_group_id: id.describe(
				'ID of the access group from which you want to remove an access system user.',
			),
		})
		.refine(
			(value) =>
				(value.acs_user_id !== undefined) !==
				(value.user_identity_id !== undefined),
			'Give acs_user_id or user_identity_id, not both',
		),
	'systemUsers.revokeAll': z
		.strictObject({
			acs_system_id: id
				.optional()
				.describe(
					'ID of the access system for which you want to revoke access. You can only provide acs_system_id with user_identity_id.',
				),
			acs_user_id: id
				.optional()
				.describe(
					'ID of the access system user for whom you want to revoke access. You can only provide acs_user_id or user_identity_id.',
				),
			user_identity_id: id
				.optional()
				.describe(
					'ID of the user identity for whom you want to revoke access. You can only provide acs_user_id or user_identity_id.',
				),
		})
		.refine(
			(value) =>
				value.acs_user_id !== undefined
					? value.user_identity_id === undefined &&
						value.acs_system_id === undefined
					: value.user_identity_id !== undefined &&
						value.acs_system_id !== undefined,
			'Give acs_user_id, or acs_system_id with user_identity_id',
		),
	'systemUsers.suspend': z
		.strictObject({
			acs_system_id: id
				.optional()
				.describe(
					'ID of the access system that you want to suspend. You can only provide acs_user_id or the combination of acs_system_id and user_identity_id.',
				),
			acs_user_id: id
				.optional()
				.describe(
					'ID of the access system user that you want to suspend. You can only provide acs_user_id or the combination of acs_system_id and user_identity_id.',
				),
			user_identity_id: id
				.optional()
				.describe(
					'ID of the user identity that you want to suspend. You can only provide acs_user_id or the combination of acs_system_id and user_identity_id.',
				),
		})
		.refine(
			(value) =>
				value.acs_user_id !== undefined
					? value.user_identity_id === undefined &&
						value.acs_system_id === undefined
					: value.user_identity_id !== undefined &&
						value.acs_system_id !== undefined,
			'Give acs_user_id, or acs_system_id with user_identity_id',
		),
	'systemUsers.unsuspend': z
		.strictObject({
			acs_system_id: id
				.optional()
				.describe(
					'ID of the access system of the user that you want to unsuspend. You can only provide acs_system_id with user_identity_id.',
				),
			acs_user_id: id
				.optional()
				.describe(
					'ID of the access system user that you want to unsuspend. You can only provide acs_user_id or the combination of acs_system_id and user_identity_id.',
				),
			user_identity_id: id
				.optional()
				.describe(
					'ID of the user identity that you want to unsuspend. You can only provide acs_user_id or the combination of acs_system_id and user_identity_id.',
				),
		})
		.refine(
			(value) =>
				value.acs_user_id !== undefined
					? value.user_identity_id === undefined &&
						value.acs_system_id === undefined
					: value.user_identity_id !== undefined &&
						value.acs_system_id !== undefined,
			'Give acs_user_id, or acs_system_id with user_identity_id',
		),
	'systemUsers.update': z
		.strictObject({
			access_schedule: z
				.strictObject({
					ends_at: instant
						.optional()
						.describe("Ending timestamp for the access system user's access."),
					starts_at: instant
						.optional()
						.describe(
							"Starting timestamp for the access system user's access.",
						),
				})
				.nullable()
				.optional()
				.describe(
					"starts_at and ends_at timestamps for the access system user's access. If you specify an access_schedule, you may include both starts_at and ends_at. If you omit starts_at, it defaults to the current time. ends_at is optional and must be a time in the future and after starts_at.",
				),
			acs_system_id: id
				.optional()
				.describe(
					'ID of the access system that you want to update. You can only provide acs_system_id with user_identity_id.',
				),
			acs_user_id: id
				.optional()
				.describe(
					'ID of the access system user that you want to update. You can only provide acs_user_id or user_identity_id.',
				),
			email_address: email
				.optional()
				.describe('Email address of the access system user.'),
			full_name: z
				.string()
				.min(1)
				.optional()
				.describe('Full name of the access system user.'),
			hid_acs_system_id: id
				.optional()
				.describe(
					'ID of the HID access control system associated with the user.',
				),
			phone_number: z
				.string()
				.optional()
				.describe(
					'Phone number of the access system user in E.164 format (for example, +15555550100).',
				),
			user_identity_id: id
				.optional()
				.describe(
					'ID of the user identity that you want to update. You can only provide acs_user_id or user_identity_id. If you provide user_identity_id, you must also provide acs_system_id.',
				),
		})
		.refine(
			(value) =>
				value.acs_user_id !== undefined
					? value.user_identity_id === undefined &&
						value.acs_system_id === undefined
					: value.user_identity_id !== undefined &&
						value.acs_system_id !== undefined,
			'Give acs_user_id, or acs_system_id with user_identity_id',
		),
	'actionAttempts.get': z.strictObject({
		action_attempt_id: id.describe(
			'ID of the action attempt that you want to get.',
		),
	}),
	'actionAttempts.list': z.strictObject({
		action_attempt_ids: z
			.array(id)
			.min(1)
			.optional()
			.describe('IDs of the action attempts that you want to retrieve.'),
		device_id: id
			.optional()
			.describe('ID of the device to filter action attempts by.'),
		action_types: z
			.array(z.string())
			.min(1)
			.optional()
			.describe('Types of action, such as UNLOCK_DOOR.'),
		limit: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Records per page. Default: 500.'),
		page_cursor: z
			.string()
			.optional()
			.describe('pagination.next_page_cursor of the page before.'),
	}),
	'cameras.getClip': z.strictObject({
		event_id: id.describe(
			'ID of the camera event whose clip you want to retrieve.',
		),
	}),
	'cameras.getImage': z.strictObject({
		event_id: id.describe(
			'ID of the camera event whose image you want to retrieve.',
		),
	}),
	'clientSessions.create': z
		.strictObject({
			connect_webview_ids: z
				.array(id)
				.optional()
				.describe(
					'IDs of the Connect Webviews for which you want to create a client session.',
				),
			connected_account_ids: z
				.array(id)
				.optional()
				.describe(
					'IDs of the connected accounts for which you want to create a client session.',
				),
			customer_id: id
				.optional()
				.describe(
					'Customer ID that you want to associate with the new client session.',
				),
			customer_key: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Customer key that you want to associate with the new client session.',
				),
			expires_at: instant
				.optional()
				.describe(
					'Date and time at which the client session should expire, in ISO 8601 format.',
				),
			user_identifier_key: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Your user ID for the user for whom you want to create a client session. When you authenticate with a publishable key, the user_identifier_key must be a high-entropy secret that only the user knows, such as a UUIDv4 or a salted hash. Do not use an email address, name, phone number, or other guessable value, because anyone who knows the user_identifier_key can retrieve the client session.',
				),
			user_identity_id: id
				.optional()
				.describe(
					'ID of the user identity for which you want to create a client session.',
				),
		})
		.refine(
			(value) =>
				value.user_identity_id !== undefined ||
				value.user_identifier_key !== undefined ||
				value.customer_key !== undefined ||
				value.customer_id !== undefined ||
				value.connected_account_ids !== undefined ||
				value.connect_webview_ids !== undefined,
			'Give user_identity_id or user_identifier_key or customer_key or customer_id or connected_account_ids or connect_webview_ids',
		),
	'clientSessions.delete': z.strictObject({
		client_session_id: id.describe(
			'ID of the client session that you want to delete.',
		),
	}),
	'clientSessions.get': z
		.strictObject({
			client_session_id: id
				.optional()
				.describe('ID of the client session that you want to get.'),
			user_identifier_key: z
				.string()
				.min(1)
				.optional()
				.describe(
					'User identifier key associated with the client session that you want to get.',
				),
		})
		.refine(
			(value) =>
				value.client_session_id !== undefined ||
				value.user_identifier_key !== undefined,
			'Give client_session_id or user_identifier_key',
		),
	'clientSessions.getOrCreate': z
		.strictObject({
			connect_webview_ids: z
				.array(id)
				.optional()
				.describe(
					'IDs of the Connect Webviews that you want to associate with the client session (or that are already associated with the existing client session).',
				),
			connected_account_ids: z
				.array(id)
				.optional()
				.describe(
					'IDs of the connected accounts that you want to associate with the client session (or that are already associated with the existing client session).',
				),
			expires_at: instant
				.optional()
				.describe(
					'Date and time at which the client session should expire in ISO 8601 format. If the client session already exists, this will update the expiration before returning it.',
				),
			user_identifier_key: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Your user ID for the user that you want to associate with the client session (or that is already associated with the existing client session). When you authenticate with a publishable key, the user_identifier_key must be a high-entropy secret that only the user knows, such as a UUIDv4 or a salted hash. Do not use an email address, name, phone number, or other guessable value, because anyone who knows the user_identifier_key can retrieve the client session.',
				),
			user_identity_id: id
				.optional()
				.describe(
					'ID of the user identity that you want to associate with the client session (or that are already associated with the existing client session).',
				),
		})
		.refine(
			(value) =>
				value.user_identity_id !== undefined ||
				value.user_identifier_key !== undefined ||
				value.connected_account_ids !== undefined ||
				value.connect_webview_ids !== undefined,
			'Give user_identity_id or user_identifier_key or connected_account_ids or connect_webview_ids',
		),
	'clientSessions.grantAccess': z
		.strictObject({
			client_session_id: id
				.optional()
				.describe(
					'ID of the client session to which you want to grant access to resources.',
				),
			connect_webview_ids: z
				.array(id)
				.optional()
				.describe(
					'IDs of the Connect Webviews that you want to associate with the client session.',
				),
			connected_account_ids: z
				.array(id)
				.optional()
				.describe(
					'IDs of the connected accounts that you want to associate with the client session.',
				),
			user_identifier_key: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Your user ID for the user that you want to associate with the client session.',
				),
			user_identity_id: id
				.optional()
				.describe(
					'ID of the user identity that you want to associate with the client session.',
				),
		})
		.refine(
			(value) =>
				value.client_session_id !== undefined ||
				value.user_identifier_key !== undefined,
			'Give client_session_id or user_identifier_key',
		),
	'clientSessions.list': z.strictObject({
		customer_key: z
			.string()
			.min(1)
			.optional()
			.describe('Customer key for which you want to list client sessions.'),
		client_session_id: id
			.optional()
			.describe('ID of the client session that you want to retrieve.'),
		user_identifier_key: z
			.string()
			.min(1)
			.optional()
			.describe(
				'Your user ID for the user by which you want to filter client sessions.',
			),
		connect_webview_id: id
			.nullable()
			.optional()
			.describe(
				'ID of the Connect Webview for which you want to retrieve client sessions. Specify null to retrieve client sessions that are not associated with a Connect Webview.',
			),
		without_user_identifier_key: z
			.boolean()
			.optional()
			.describe(
				'Indicates whether to retrieve only client sessions without associated user identifier keys.',
			),
		user_identity_id: id
			.nullable()
			.optional()
			.describe(
				'ID of the user identity for which you want to retrieve client sessions. Specify null to retrieve client sessions that are not associated with a user identity.',
			),
		limit: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Records per page. Default: 50000.'),
		page_cursor: z
			.string()
			.optional()
			.describe('pagination.next_page_cursor of the page before.'),
	}),
	'clientSessions.revoke': z.strictObject({
		client_session_id: id.describe(
			'ID of the client session that you want to revoke.',
		),
	}),
	'connectWebviews.create': z.strictObject({
		accepted_capabilities: z
			.array(
				z.enum([
					'lock',
					'thermostat',
					'noise_sensor',
					'access_control',
					'camera',
					'speaker',
					'pool',
				]),
			)
			.optional()
			.describe(
				'List of accepted device capabilities that restrict the types of devices that can be connected through the Connect Webview. If not provided, defaults will be determined based on the accepted providers.',
			),
		automatically_manage_new_devices: z
			.boolean()
			.optional()
			.describe(
				'Indicates whether newly-added devices should appear as managed devices.',
			),
		custom_metadata: z
			.record(
				z.string(),
				z.union([z.string().max(500), z.boolean()]).nullable(),
			)
			.optional()
			.describe(
				'Custom metadata that you want to associate with the Connect Webview. Supports up to 50 JSON key:value pairs, with key names up to 40 characters long that cannot contain a period (.). Adding custom metadata to a Connect Webview enables you to store custom information, like customer details or internal IDs from your application. The custom metadata is then transferred to any connected accounts that were connected using the Connect Webview, making it easy to find and filter these resources in your workspace. You can also filter Connect Webviews by custom metadata.',
			),
		custom_redirect_failure_url: z
			.string()
			.optional()
			.describe(
				'Alternative URL that you want to redirect the user to on an error. If you do not set this parameter, the Connect Webview falls back to the custom_redirect_url.',
			),
		custom_redirect_url: z
			.string()
			.optional()
			.describe(
				'URL that you want to redirect the user to after the provider login is complete.',
			),
		customer_key: z
			.string()
			.min(1)
			.optional()
			.describe(
				'Associate the Connect Webview, the connected account, and all resources under the connected account with a customer. If the connected account already exists, it will be associated with the customer. If the connected account already exists, but is already associated with a customer, the Connect Webview will show an error.',
			),
		provider_category: z
			.enum([
				'stable',
				'consumer_smartlocks',
				'beta',
				'thermostats',
				'noise_sensors',
				'access_control_systems',
				'cameras',
				'pools',
				'connectors',
				'internal_beta',
			])
			.optional()
			.describe(
				'Specifies the category of providers that you want to include. To list all providers within a category, use /devices/list_device_providers with the desired provider_category filter.',
			),
		wait_for_device_creation: z
			.boolean()
			.optional()
			.describe(
				'Indicates whether Seam should finish syncing all devices in a newly-connected account before completing the associated Connect Webview.',
			),
	}),
	'connectWebviews.delete': z.strictObject({
		connect_webview_id: id.describe(
			'ID of the Connect Webview that you want to delete.',
		),
	}),
	'connectWebviews.get': z.strictObject({
		connect_webview_id: id.describe(
			'ID of the Connect Webview that you want to get.',
		),
	}),
	'connectWebviews.list': z.strictObject({
		customer_key: z
			.string()
			.min(1)
			.optional()
			.describe('Customer key for which you want to list connect webviews.'),
		user_identifier_key: z
			.string()
			.min(1)
			.optional()
			.describe(
				'Your user ID for the user by which you want to filter Connect Webviews.',
			),
		search: z
			.string()
			.min(1)
			.optional()
			.describe(
				'String for which to search. Filters returned Connect Webviews to include all records that satisfy a partial match using connect_webview_id, accepted_providers, custom_metadata, or customer_key.',
			),
		limit: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Records per page. Default: 500.'),
		page_cursor: z
			.string()
			.optional()
			.describe('pagination.next_page_cursor of the page before.'),
	}),
	'connectWebviews.reconnect': z.strictObject({
		connected_account_id: id.describe(
			'ID of the connected account that you want to reconnect.',
		),
		custom_redirect_failure_url: z
			.string()
			.optional()
			.describe(
				'Alternative URL that you want to redirect the user to on an error. If you do not set this parameter, the Connect Webview falls back to the custom_redirect_url.',
			),
		custom_redirect_url: z
			.string()
			.optional()
			.describe(
				'URL that you want to redirect the user to after the provider login is complete.',
			),
	}),
	'connectedAccounts.delete': z.strictObject({
		connected_account_id: id.describe(
			'ID of the connected account that you want to delete.',
		),
	}),
	'connectedAccounts.get': z
		.strictObject({
			connected_account_id: id
				.optional()
				.describe('ID of the connected account that you want to get.'),
			email: email
				.optional()
				.describe(
					'Email address associated with the connected account that you want to get.',
				),
		})
		.refine(
			(value) =>
				value.connected_account_id !== undefined || value.email !== undefined,
			'Give connected_account_id or email',
		),
	'connectedAccounts.list': z.strictObject({
		user_identifier_key: z
			.string()
			.min(1)
			.optional()
			.describe(
				'Your user ID for the user by which you want to filter connected accounts.',
			),
		customer_key: z
			.string()
			.min(1)
			.optional()
			.describe('Customer key by which you want to filter connected accounts.'),
		space_id: id
			.optional()
			.describe(
				'ID of the space by which you want to filter connected accounts.',
			),
		search: z
			.string()
			.min(1)
			.optional()
			.describe(
				'String for which to search. Filters returned connected accounts to include all records that satisfy a partial match using connected_account_id, account_type, customer_key, custom_metadata, user_identifier.username, user_identifier.email or user_identifier.phone.',
			),
		limit: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Records per page. Default: 11000.'),
		page_cursor: z
			.string()
			.optional()
			.describe('pagination.next_page_cursor of the page before.'),
	}),
	'sandbox.disconnectAccount': z.strictObject({
		connected_account_id: id.describe(
			'ID of the connected account you want to simulate as disconnected.',
		),
	}),
	'connectedAccounts.sync': z.strictObject({
		connected_account_id: id.describe(
			'ID of the connected account that you want to sync.',
		),
	}),
	'connectedAccounts.update': z
		.strictObject({
			accepted_capabilities: z
				.array(
					z.enum([
						'lock',
						'thermostat',
						'noise_sensor',
						'access_control',
						'camera',
						'speaker',
						'pool',
					]),
				)
				.optional()
				.describe(
					'List of accepted device capabilities that restrict the types of devices that can be connected through this connected account. Valid values are lock, thermostat, noise_sensor, and access_control.',
				),
			automatically_manage_new_devices: z
				.boolean()
				.optional()
				.describe(
					'Indicates whether newly-added devices should appear as managed devices.',
				),
			connected_account_id: id.describe(
				'ID of the connected account that you want to update.',
			),
			custom_metadata: z
				.record(
					z.string(),
					z.union([z.string().max(500), z.boolean()]).nullable(),
				)
				.optional()
				.describe(
					'Custom metadata that you want to associate with the connected account. Entirely replaces the existing custom metadata object. If a new Connect Webview contains custom metadata and is used to reconnect a connected account, the custom metadata from the Connect Webview will entirely replace the entire custom metadata object on the connected account. Supports up to 50 JSON key:value pairs, with key names up to 40 characters long that cannot contain a period (.).',
				),
			customer_key: z
				.string()
				.min(1)
				.optional()
				.describe(
					'The customer key to associate with this connected account. If provided, the connected account and all resources under the connected account will be moved to this customer. May only be provided if the connected account is not already associated with a customer.',
				),
			display_name: z
				.string()
				.min(1)
				.max(255)
				.optional()
				.describe(
					'Human-readable name for the connected account, shown in the dashboard. For example, Booking from Airbnb House 1.',
				),
		})
		.refine(
			(value) => Object.keys(value).length > 1,
			'Give at least one value to change',
		),
	'devices.get': z
		.strictObject({
			device_id: id
				.optional()
				.describe('ID of the device that you want to get.'),
			name: z
				.string()
				.min(1)
				.optional()
				.describe('Name of the device that you want to get.'),
		})
		.refine(
			(value) => value.device_id !== undefined || value.name !== undefined,
			'Give device_id or name',
		),
	'devices.list': z.strictObject({
		customer_key: z
			.string()
			.min(1)
			.optional()
			.describe('Customer key for which you want to list devices.'),
		connected_account_id: id
			.optional()
			.describe(
				'ID of the connected account for which you want to list devices.',
			),
		connected_account_ids: z
			.array(id)
			.min(1)
			.optional()
			.describe(
				'Array of IDs of the connected accounts for which you want to list devices.',
			),
		connect_webview_id: id
			.optional()
			.describe(
				'ID of the Connect Webview for which you want to list devices.',
			),
		device_type: z
			.string()
			.optional()
			.describe('Type of device, such as august_lock.'),
		device_types: z
			.array(z.string())
			.min(1)
			.optional()
			.describe('Types of device, such as august_lock.'),
		manufacturer: z
			.enum([
				'akuvox',
				'august',
				'avigilon_alta',
				'brivo',
				'butterflymx',
				'doorking',
				'four_suites',
				'genie',
				'igloo',
				'keywe',
				'kwikset',
				'linear',
				'nuki',
				'philia',
				'salto',
				'samsung',
				'schlage',
				'seam',
				'unknown',
				'wyze',
				'yale',
				'two_n',
				'ttlock',
				'igloohome',
				'controlbyweb',
				'tedee',
				'keyincode',
				'ubiquiti',
				'trane',
				'american_standard',
				'hikvision',
				'akiles',
				'aqara',
				'ecobee',
				'eufy',
				'dormakaba_oracode',
				'dormakaba_oracode_iho',
				'honeywell_resideo',
				'honeywell_tcc',
				'nexia',
				'mysa',
				'keynest',
				'korelock',
				'lockly',
				'minut',
				'cielo',
				'nest',
				'noiseaware',
				'sensi',
				'sensibo',
				'smartthings',
				'tado',
				'ultraloq',
				'ring',
				'tapo',
				'arlo',
				'reolink',
				'unifi_protect',
				'yale_connect',
				'alertify',
				'ical',
				'lodgify',
				'hostaway',
				'guesty',
				'acuity_scheduling',
				'omnitec',
				'dormakaba_lyazon',
				'kisi',
				'slack',
				'yacan',
				'sonos',
				'hayward_omnilogic',
				'jandy_iaqualink',
				'pentair_intellicenter',
				'hikvision_terminal',
				'hikvision_camera',
				'hikvision_nvr',
				'tuya',
			])
			.optional()
			.describe('Manufacturer for which you want to list devices.'),
		device_ids: z
			.array(id)
			.min(1)
			.optional()
			.describe('Array of device IDs for which you want to list devices.'),
		limit: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Records per page. Default: 500.'),
		created_before: instant
			.optional()
			.describe(
				'Timestamp by which to limit returned devices. Returns devices created before this timestamp.',
			),
		user_identifier_key: z
			.string()
			.min(1)
			.optional()
			.describe(
				'Your own internal user ID for the user for which you want to list devices.',
			),
		page_cursor: z
			.string()
			.optional()
			.describe('pagination.next_page_cursor of the page before.'),
		space_id: id
			.optional()
			.describe('ID of the space for which you want to list devices.'),
		search: z
			.string()
			.min(1)
			.optional()
			.describe(
				'String for which to search. Filters returned devices to include all records that satisfy a partial match using device_id (full or partial UUID prefix, minimum 4 characters), connected_account_id, display_name, custom_metadata or location.location_name.',
			),
		has_errors_or_warnings: z
			.boolean()
			.optional()
			.describe(
				'Filters devices by whether they have any errors or warnings. Specify true to list only devices with at least one error or warning, or false to list only devices with none.',
			),
		has_error_or_warning_codes: z
			.array(z.string())
			.min(1)
			.optional()
			.describe(
				'Codes of errors or warnings a device has, such as device_offline.',
			),
	}),
	'devices.listProviders': z.strictObject({
		provider_category: z
			.enum([
				'stable',
				'consumer_smartlocks',
				'beta',
				'thermostats',
				'noise_sensors',
				'access_control_systems',
				'cameras',
				'pools',
				'connectors',
			])
			.optional()
			.describe('Category for which you want to list providers.'),
	}),
	'sandbox.connectDevice': z.strictObject({
		device_id: id.describe(
			'ID of the device that you want to simulate connecting to Seam.',
		),
	}),
	'sandbox.disconnectDevice': z.strictObject({
		device_id: id.describe(
			'ID of the device that you want to simulate disconnecting from Seam.',
		),
	}),
	'sandbox.removeDevice': z.strictObject({
		device_id: id.describe(
			'ID of the device that you want to simulate removing from Seam.',
		),
	}),
	'unmanagedDevices.get': z
		.strictObject({
			device_id: id
				.optional()
				.describe('ID of the unmanaged device that you want to get.'),
			name: z
				.string()
				.min(1)
				.optional()
				.describe('Name of the unmanaged device that you want to get.'),
		})
		.refine(
			(value) => value.device_id !== undefined || value.name !== undefined,
			'Give device_id or name',
		),
	'unmanagedDevices.list': z.strictObject({
		customer_key: z
			.string()
			.min(1)
			.optional()
			.describe('Customer key for which you want to list devices.'),
		connected_account_id: id
			.optional()
			.describe(
				'ID of the connected account for which you want to list devices.',
			),
		connected_account_ids: z
			.array(id)
			.min(1)
			.optional()
			.describe(
				'Array of IDs of the connected accounts for which you want to list devices.',
			),
		connect_webview_id: id
			.optional()
			.describe(
				'ID of the Connect Webview for which you want to list devices.',
			),
		device_type: z
			.string()
			.optional()
			.describe('Type of device, such as august_lock.'),
		device_types: z
			.array(z.string())
			.min(1)
			.optional()
			.describe('Types of device, such as august_lock.'),
		manufacturer: z
			.enum([
				'akuvox',
				'august',
				'avigilon_alta',
				'brivo',
				'butterflymx',
				'doorking',
				'four_suites',
				'genie',
				'igloo',
				'keywe',
				'kwikset',
				'linear',
				'nuki',
				'philia',
				'salto',
				'samsung',
				'schlage',
				'seam',
				'unknown',
				'wyze',
				'yale',
				'two_n',
				'ttlock',
				'igloohome',
				'controlbyweb',
				'tedee',
				'keyincode',
				'ubiquiti',
				'trane',
				'american_standard',
				'hikvision',
				'akiles',
				'aqara',
				'ecobee',
				'eufy',
				'dormakaba_oracode',
				'dormakaba_oracode_iho',
				'honeywell_resideo',
				'honeywell_tcc',
				'nexia',
				'mysa',
				'keynest',
				'korelock',
				'lockly',
				'minut',
				'cielo',
				'nest',
				'noiseaware',
				'sensi',
				'sensibo',
				'smartthings',
				'tado',
				'ultraloq',
				'ring',
				'tapo',
				'arlo',
				'reolink',
				'unifi_protect',
				'yale_connect',
				'alertify',
				'ical',
				'lodgify',
				'hostaway',
				'guesty',
				'acuity_scheduling',
				'omnitec',
				'dormakaba_lyazon',
				'kisi',
				'slack',
				'yacan',
				'sonos',
				'hayward_omnilogic',
				'jandy_iaqualink',
				'pentair_intellicenter',
				'hikvision_terminal',
				'hikvision_camera',
				'hikvision_nvr',
				'tuya',
			])
			.optional()
			.describe('Manufacturer for which you want to list devices.'),
		device_ids: z
			.array(id)
			.min(1)
			.optional()
			.describe('Array of device IDs for which you want to list devices.'),
		created_before: instant
			.optional()
			.describe(
				'Timestamp by which to limit returned devices. Returns devices created before this timestamp.',
			),
		page_cursor: z
			.string()
			.optional()
			.describe('pagination.next_page_cursor of the page before.'),
		search: z
			.string()
			.min(1)
			.optional()
			.describe(
				'String for which to search. Filters returned devices to include all records that satisfy a partial match using device_id (full or partial UUID prefix, minimum 4 characters), connected_account_id, display_name, custom_metadata or location.location_name.',
			),
		limit: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Records per page. Default: 22900.'),
	}),
	'unmanagedDevices.update': z.strictObject({
		custom_metadata: z
			.record(
				z.string(),
				z.union([z.string().max(500), z.boolean()]).nullable(),
			)
			.optional()
			.describe(
				'Custom metadata that you want to associate with the device. Supports up to 50 JSON key:value pairs, with key names up to 40 characters long that cannot contain a period (.). Set a key to null or to an empty string to remove that key from the custom metadata.',
			),
		device_id: id.describe(
			'ID of the unmanaged device that you want to update.',
		),
		is_managed: z
			.boolean()
			.optional()
			.describe(
				'Indicates whether the device is managed. Set this parameter to true to convert an unmanaged device to managed.',
			),
	}),
	'devices.update': z
		.strictObject({
			custom_metadata: z
				.record(
					z.string(),
					z.union([z.string().max(500), z.boolean()]).nullable(),
				)
				.optional()
				.describe(
					'Custom metadata that you want to associate with the device. Supports up to 50 JSON key:value pairs, with key names up to 40 characters long that cannot contain a period (.). Adding custom metadata to a device enables you to store custom information, like customer details or internal IDs from your application. Then, you can filter devices by the desired metadata. Set a key to null or to an empty string to remove that key from the custom metadata.',
				),
			device_id: id.describe('ID of the device that you want to update.'),
			name: z.string().nullable().optional().describe('Name for the device.'),
		})
		.refine(
			(value) => Object.keys(value).length > 1,
			'Give at least one value to change',
		),
	'devices.setManaged': z
		.strictObject({
			backup_access_code_pool_enabled: z
				.boolean()
				.optional()
				.describe(
					"Indicates whether the device's backup access code pool is enabled. Set to false to disable the pool: Seam stops refilling it and removes any backup codes that have not yet been pulled into active use.",
				),
			device_id: id.describe('ID of the device that you want to update.'),
			is_managed: z
				.boolean()
				.optional()
				.describe(
					'Indicates whether the device is managed. To unmanage a device, set is_managed to false.',
				),
		})
		.refine(
			(value) => Object.keys(value).length > 1,
			'Give at least one value to change',
		),
	'events.get': z
		.strictObject({
			event_id: id
				.optional()
				.describe('Unique identifier for the event that you want to get.'),
			event_type: z
				.string()
				.optional()
				.describe('Type of event, such as lock.unlocked.'),
			device_id: id
				.optional()
				.describe(
					'Unique identifier for the device that triggered the event that you want to get.',
				),
		})
		.refine(
			(value) =>
				value.event_id !== undefined ||
				value.event_type !== undefined ||
				value.device_id !== undefined,
			'Give event_id or event_type or device_id',
		),
	'events.list': z
		.strictObject({
			customer_key: z
				.string()
				.min(1)
				.optional()
				.describe('Customer key for which you want to list events.'),
			since: instant
				.optional()
				.describe(
					'Timestamp to indicate the beginning generation time for the events that you want to list. You must include since or between. Only events from the last 90 days are returned, so a since older than 90 days is treated as 90 days ago.',
				),
			between: z
				.array(instant)
				.min(2)
				.max(2)
				.optional()
				.describe(
					'Lower and upper timestamps to define an exclusive interval containing the events that you want to list. You must include since or between. Only events from the last 90 days are returned, so a lower timestamp older than 90 days is treated as 90 days ago.',
				),
			device_id: id
				.optional()
				.describe('ID of the device for which you want to list events.'),
			device_ids: z
				.array(id)
				.min(1)
				.optional()
				.describe('IDs of the devices for which you want to list events.'),
			acs_system_id: id
				.optional()
				.describe('ID of the access system for which you want to list events.'),
			acs_system_ids: z
				.array(id)
				.min(1)
				.optional()
				.describe(
					'IDs of the access systems for which you want to list events.',
				),
			access_code_id: id
				.optional()
				.describe('ID of the access code for which you want to list events.'),
			access_code_ids: z
				.array(id)
				.min(1)
				.optional()
				.describe('IDs of the access codes for which you want to list events.'),
			event_type: z
				.string()
				.optional()
				.describe('Type of event, such as lock.unlocked.'),
			event_types: z
				.array(z.string())
				.min(1)
				.optional()
				.describe('Types of event, such as lock.unlocked.'),
			connected_account_id: id
				.optional()
				.describe(
					'ID of the connected account for which you want to list events.',
				),
			connect_webview_id: id
				.optional()
				.describe(
					'ID of the Connect Webview for which you want to list events.',
				),
			limit: z
				.number()
				.int()
				.min(1)
				.optional()
				.describe('Records per page. Default: 500.'),
			event_ids: z
				.array(id)
				.min(1)
				.optional()
				.describe('IDs of the events that you want to list.'),
			acs_entrance_id: id
				.optional()
				.describe('ID of the ACS entrance for which you want to list events.'),
			acs_user_id: id
				.optional()
				.describe('ID of the ACS user for which you want to list events.'),
			user_identity_id: id
				.optional()
				.describe('ID of the user identity for which you want to list events.'),
			access_grant_id: id
				.optional()
				.describe('ID of the access grant for which you want to list events.'),
			access_grant_ids: z
				.array(id)
				.min(1)
				.max(100)
				.optional()
				.describe(
					'IDs of the access grants for which you want to list events.',
				),
			access_method_id: id
				.optional()
				.describe('ID of the access method for which you want to list events.'),
			access_method_ids: z
				.array(id)
				.min(1)
				.max(100)
				.optional()
				.describe(
					'IDs of the access methods for which you want to list events.',
				),
			acs_credential_id: id
				.optional()
				.describe(
					'ID of the ACS credential for which you want to list events.',
				),
			space_id: id
				.optional()
				.describe('ID of the space for which you want to list events.'),
			space_ids: z
				.array(id)
				.min(1)
				.max(100)
				.optional()
				.describe('IDs of the spaces for which you want to list events.'),
			acs_access_group_id: id
				.optional()
				.describe(
					'ID of the ACS access group for which you want to list events.',
				),
			acs_encoder_id: id
				.optional()
				.describe('ID of the ACS encoder for which you want to list events.'),
		})
		.refine(
			(value) => value.since !== undefined || value.between !== undefined,
			'Give since or between',
		),
	'instantKeys.delete': z.strictObject({
		instant_key_id: id.describe(
			'ID of the Instant Key that you want to delete.',
		),
	}),
	'instantKeys.get': z
		.strictObject({
			instant_key_id: id.optional().describe('ID of the instant key to get.'),
			instant_key_url: z
				.string()
				.optional()
				.describe('URL of the instant key to get.'),
		})
		.refine(
			(value) =>
				value.instant_key_id !== undefined ||
				value.instant_key_url !== undefined,
			'Give instant_key_id or instant_key_url',
		),
	'instantKeys.list': z.strictObject({
		user_identity_id: id
			.optional()
			.describe(
				'ID of the user identity by which you want to filter the list of Instant Keys.',
			),
	}),
	'locks.setAutoLock': z
		.strictObject({
			auto_lock_delay_seconds: z
				.number()
				.min(1)
				.max(60)
				.optional()
				.describe(
					'Delay in seconds before the lock automatically locks. Required when enabling auto-lock. Must be between 1 and 60.',
				),
			auto_lock_enabled: z
				.boolean()
				.describe('Whether to enable or disable auto-lock.'),
			device_id: id.describe(
				'ID of the lock for which you want to configure the auto-lock.',
			),
		})
		.refine(
			(value) =>
				!value.auto_lock_enabled || value.auto_lock_delay_seconds !== undefined,
			'Give auto_lock_delay_seconds',
		),
	'locks.list': z.strictObject({
		customer_key: z
			.string()
			.min(1)
			.optional()
			.describe('Customer key for which you want to list devices.'),
		connected_account_id: id
			.optional()
			.describe(
				'ID of the connected account for which you want to list devices.',
			),
		connect_webview_id: id
			.optional()
			.describe(
				'ID of the Connect Webview for which you want to list devices.',
			),
		device_type: z
			.string()
			.optional()
			.describe('Type of device, such as august_lock.'),
		device_types: z
			.array(z.string())
			.min(1)
			.optional()
			.describe('Types of device, such as august_lock.'),
		manufacturer: z
			.enum([
				'akuvox',
				'august',
				'brivo',
				'butterflymx',
				'avigilon_alta',
				'doorking',
				'genie',
				'igloo',
				'linear',
				'kwikset',
				'nuki',
				'salto',
				'schlage',
				'seam',
				'wyze',
				'yale',
				'two_n',
				'controlbyweb',
				'ttlock',
				'igloohome',
				'four_suites',
				'tedee',
				'keyincode',
				'akiles',
				'aqara',
				'eufy',
				'dormakaba_oracode',
				'dormakaba_oracode_iho',
				'korelock',
				'lockly',
				'smartthings',
				'ultraloq',
				'yale_connect',
				'omnitec',
				'dormakaba_lyazon',
				'kisi',
				'yacan',
				'tuya',
			])
			.optional()
			.describe('Manufacturer of the locks that you want to list.'),
	}),
	'locks.lock': z.strictObject({
		device_id: id.describe('ID of the lock that you want to lock.'),
	}),
	'sandbox.enterCode': z.strictObject({
		code: z
			.string()
			.describe('Code that you want to simulate entering on a keypad.'),
		device_id: id.describe(
			'ID of the device for which you want to simulate a keypad code entry.',
		),
	}),
	'sandbox.lockByKeypad': z.strictObject({
		device_id: id.describe(
			'ID of the device for which you want to simulate a manual lock action using a keypad.',
		),
	}),
	'locks.unlock': z.strictObject({
		device_id: id.describe('ID of the lock that you want to unlock.'),
	}),
	'noiseSensors.list': z.strictObject({
		customer_key: z
			.string()
			.min(1)
			.optional()
			.describe('Customer key for which you want to list devices.'),
		connected_account_id: id
			.optional()
			.describe(
				'ID of the connected account for which you want to list devices.',
			),
		connect_webview_id: id
			.optional()
			.describe(
				'ID of the Connect Webview for which you want to list devices.',
			),
		device_type: z
			.string()
			.optional()
			.describe('Type of device, such as august_lock.'),
		device_types: z
			.array(z.string())
			.min(1)
			.optional()
			.describe('Types of device, such as august_lock.'),
		manufacturer: z
			.enum(['minut', 'noiseaware', 'alertify'])
			.optional()
			.describe('Manufacturers of the noise sensors that you want to list.'),
	}),
	'noiseThresholds.create': z.strictObject({
		device_id: id.describe(
			'ID of the device for which you want to create a noise threshold.',
		),
		ends_daily_at: z
			.string()
			.describe(
				'Time at which the new noise threshold should become inactive daily.',
			),
		name: z.string().optional().describe('Name of the new noise threshold.'),
		noise_threshold_decibels: z
			.number()
			.optional()
			.describe('Noise level in decibels for the new noise threshold.'),
		noise_threshold_nrs: z
			.number()
			.optional()
			.describe(
				'Noise level in Noiseaware Noise Risk Score (NRS) for the new noise threshold. This parameter is only relevant for Noiseaware sensors.',
			),
		starts_daily_at: z
			.string()
			.describe(
				'Time at which the new noise threshold should become active daily.',
			),
	}),
	'noiseThresholds.delete': z.strictObject({
		noise_threshold_id: id.describe(
			'ID of the noise threshold that you want to delete.',
		),
		device_id: id.describe(
			'ID of the device that contains the noise threshold that you want to delete.',
		),
	}),
	'noiseThresholds.get': z.strictObject({
		noise_threshold_id: id.describe(
			'ID of the noise threshold that you want to get.',
		),
	}),
	'noiseThresholds.list': z.strictObject({
		device_id: id.describe(
			'ID of the device for which you want to list noise thresholds.',
		),
	}),
	'noiseThresholds.update': z.strictObject({
		device_id: id.describe(
			'ID of the device that contains the noise threshold that you want to update.',
		),
		ends_daily_at: z
			.string()
			.optional()
			.describe(
				'Time at which the noise threshold should become inactive daily.',
			),
		name: z
			.string()
			.optional()
			.describe('Name of the noise threshold that you want to update.'),
		noise_threshold_decibels: z
			.number()
			.optional()
			.describe('Noise level in decibels for the noise threshold.'),
		noise_threshold_id: id.describe(
			'ID of the noise threshold that you want to update.',
		),
		noise_threshold_nrs: z
			.number()
			.optional()
			.describe(
				'Noise level in Noiseaware Noise Risk Score (NRS) for the noise threshold. This parameter is only relevant for Noiseaware sensors.',
			),
		starts_daily_at: z
			.string()
			.optional()
			.describe(
				'Time at which the noise threshold should become active daily.',
			),
	}),
	'sandbox.triggerNoise': z.strictObject({
		device_id: id.describe(
			'ID of the device for which you want to simulate the triggering of a noise threshold.',
		),
	}),
	'phones.deactivate': z.strictObject({
		device_id: id.describe(
			'Device ID of the phone that you want to deactivate.',
		),
	}),
	'phones.get': z.strictObject({
		device_id: id.describe('Device ID of the phone that you want to get.'),
	}),
	'phones.list': z.strictObject({
		owner_user_identity_id: id
			.optional()
			.describe(
				'ID of the user identity that represents the owner by which you want to filter the list of returned phones.',
			),
		acs_credential_id: id
			.optional()
			.describe(
				'ID of the credential by which you want to filter the list of returned phones.',
			),
	}),
	'sandbox.createPhone': z.strictObject({
		assa_abloy_metadata: z
			.strictObject({
				application_version: z
					.string()
					.optional()
					.describe(
						'Application version that you want to use for the simulated phone.',
					),
				ble_capability: z
					.boolean()
					.optional()
					.describe(
						'Indicates whether the simulated phone should have Bluetooth low energy (BLE) capability.',
					),
				hce_capability: z
					.boolean()
					.optional()
					.describe(
						'Indicates whether the simulated phone should have host card emulation (HCE) capability.',
					),
				nfc_capability: z
					.boolean()
					.optional()
					.describe(
						'Indicates whether the simulated phone should have near-field communication (NFC) capability.',
					),
				seos_applet_version: z
					.string()
					.optional()
					.describe(
						'SEOS applet version that you want to use for the simulated phone.',
					),
				seos_tsm_endpoint_id: id
					.optional()
					.describe(
						'ID of the SEOS trusted service manager (TSM) endpoint that you want to use for the simulated phone.',
					),
			})
			.optional()
			.describe(
				'ASSA ABLOY metadata that you want to associate with the simulated phone.',
			),
		custom_sdk_installation_id: id
			.optional()
			.describe(
				'ID of the custom SDK installation that you want to use for the simulated phone.',
			),
		phone_metadata: z
			.strictObject({
				device_manufacturer: z
					.string()
					.optional()
					.describe(
						'Manufacturer that you want to use for the simulated phone.',
					),
				device_model: z
					.string()
					.optional()
					.describe(
						'Device model that you want to use for the simulated phone.',
					),
				operating_system: z
					.enum(['android', 'ios'])
					.optional()
					.describe(
						'Mobile operating system that you want to use for the simulated phone.',
					),
				os_version: z
					.string()
					.optional()
					.describe(
						'Mobile operating system version that you want to use for the simulated phone.',
					),
			})
			.optional()
			.describe(
				'Metadata that you want to associate with the simulated phone.',
			),
		user_identity_id: id.describe(
			'ID of the user identity that you want to associate with the simulated phone.',
		),
	}),
	'pools.heat': z
		.strictObject({
			device_id: id.describe(
				'ID of the device for the pool or spa water that you want to heat.',
			),
			heating_set_point_celsius: z
				.number()
				.optional()
				.describe(
					'Target water temperature in °C. Provide exactly one of heating_set_point_celsius and heating_set_point_fahrenheit.',
				),
			heating_set_point_fahrenheit: z
				.number()
				.optional()
				.describe(
					'Target water temperature in °F. Provide exactly one of heating_set_point_celsius and heating_set_point_fahrenheit.',
				),
			will_start_circulation: z
				.boolean()
				.optional()
				.describe(
					'Indicates whether Seam starts water circulation if the water is not circulating when heating is requested. A heater only heats water that is flowing through it. Seam asks the pool controller to stop the circulation that it started once the water reaches the set point, heating is turned off, or 72 hours pass, and never stops circulation that it did not start. If the controller is offline, Seam sends the stop when it reconnects. Seam starts circulation only when it handles this request; if circulation stops later, Seam does not start it again.',
				),
		})
		.refine(
			(value) =>
				(value.heating_set_point_celsius !== undefined) !==
				(value.heating_set_point_fahrenheit !== undefined),
			'Give heating_set_point_celsius or heating_set_point_fahrenheit, not both',
		),
	'pools.list': z.strictObject({
		customer_key: z
			.string()
			.min(1)
			.optional()
			.describe('Customer key for which you want to list devices.'),
		connected_account_id: id
			.optional()
			.describe(
				'ID of the connected account for which you want to list devices.',
			),
		connect_webview_id: id
			.optional()
			.describe(
				'ID of the Connect Webview for which you want to list devices.',
			),
		device_type: z
			.string()
			.optional()
			.describe('Type of device, such as august_lock.'),
		device_types: z
			.array(z.string())
			.min(1)
			.optional()
			.describe('Types of device, such as august_lock.'),
	}),
	'poolSchedules.create': z
		.strictObject({
			device_id: id.describe(
				'ID of the device for the pool or spa water that the schedule heats.',
			),
			ends_at: instant.describe(
				'Date and time at which Seam stops heating for this schedule, in ISO 8601 format.',
			),
			name: z.string().optional().describe('Name of the pool schedule.'),
			pool_schedule_key: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Your key for the pool schedule, for example the ID of the reservation it heats the pool for. Use it to find the schedule with /pools/schedules/list.',
				),
			starts_at: instant.describe(
				'Date and time at which Seam starts heating the water, in ISO 8601 format. Heating can take hours, so set this early enough for the water to reach the set point.',
			),
			temperature_setting: z
				.strictObject({
					heating_set_point_celsius: z
						.number()
						.optional()
						.describe(
							'Temperature to which Seam heats the water, in °C. Provide exactly one of heating_set_point_celsius and heating_set_point_fahrenheit.',
						),
					heating_set_point_fahrenheit: z
						.number()
						.optional()
						.describe(
							'Temperature to which Seam heats the water, in °F. Provide exactly one of heating_set_point_celsius and heating_set_point_fahrenheit.',
						),
				})
				.describe('Temperature setting that Seam applies during the schedule.'),
		})
		.refine(
			({ temperature_setting: set }) =>
				!set ||
				(set.heating_set_point_celsius !== undefined) !==
					(set.heating_set_point_fahrenheit !== undefined),
			'Give heating_set_point_celsius or heating_set_point_fahrenheit, not both',
		),
	'poolSchedules.delete': z.strictObject({
		pool_schedule_id: id.describe(
			'ID of the pool schedule that you want to delete.',
		),
	}),
	'poolSchedules.get': z.strictObject({
		pool_schedule_id: id.describe(
			'ID of the pool schedule that you want to get.',
		),
	}),
	'poolSchedules.list': z.strictObject({
		device_ids: z
			.array(id)
			.min(1)
			.max(100)
			.optional()
			.describe(
				'IDs of the pool or spa devices for which you want to list schedules.',
			),
		pool_schedule_key: z
			.string()
			.min(1)
			.optional()
			.describe('Key of the pool schedules that you want to list.'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(500)
			.optional()
			.describe('Records per page. Default: 500.'),
		page_cursor: z
			.string()
			.optional()
			.describe('pagination.next_page_cursor of the page before.'),
	}),
	'poolSchedules.update': z
		.strictObject({
			ends_at: instant
				.optional()
				.describe(
					'Date and time at which Seam stops heating for this schedule, in ISO 8601 format.',
				),
			name: z.string().optional().describe('Name of the pool schedule.'),
			pool_schedule_id: id.describe(
				'ID of the pool schedule that you want to update.',
			),
			pool_schedule_key: z
				.string()
				.min(1)
				.optional()
				.describe('Your key for the pool schedule.'),
			starts_at: instant
				.optional()
				.describe(
					'Date and time at which Seam starts heating the water, in ISO 8601 format.',
				),
			temperature_setting: z
				.strictObject({
					heating_set_point_celsius: z
						.number()
						.optional()
						.describe(
							'Temperature to which Seam heats the water, in °C. Provide exactly one of heating_set_point_celsius and heating_set_point_fahrenheit.',
						),
					heating_set_point_fahrenheit: z
						.number()
						.optional()
						.describe(
							'Temperature to which Seam heats the water, in °F. Provide exactly one of heating_set_point_celsius and heating_set_point_fahrenheit.',
						),
				})
				.optional()
				.describe('Temperature setting that Seam applies during the schedule.'),
		})
		.refine(
			(value) => Object.keys(value).length > 1,
			'Give at least one value to change',
		)
		.refine(
			({ temperature_setting: set }) =>
				!set ||
				(set.heating_set_point_celsius !== undefined) !==
					(set.heating_set_point_fahrenheit !== undefined),
			'Give heating_set_point_celsius or heating_set_point_fahrenheit, not both',
		),
	'pools.turnOff': z.strictObject({
		device_id: id.describe(
			'ID of the device for the pool or spa water that you want to turn off.',
		),
		temperature_controller_mode: z
			.enum(['off'])
			.optional()
			.describe(
				'Pass off to turn off the temperature controller of the water. If you omit every equipment option, Seam turns off all equipment that it controls for the water.',
			),
	}),
	'spaces.addEntrances': z.strictObject({
		acs_entrance_ids: z
			.array(id)
			.min(1)
			.describe('IDs of the entrances that you want to add to the space.'),
		space_id: id.describe(
			'ID of the space to which you want to add entrances.',
		),
	}),
	'spaces.addAccount': z.strictObject({
		connected_account_id: id.describe(
			'ID of the connected account that you want to add to the space.',
		),
		space_id: id.describe(
			'ID of the space to which you want to add the connected account.',
		),
	}),
	'spaces.addDevices': z.strictObject({
		device_ids: z
			.array(id)
			.min(1)
			.describe('IDs of the devices that you want to add to the space.'),
		space_id: id.describe('ID of the space to which you want to add devices.'),
	}),
	'spaces.create': z.strictObject({
		acs_entrance_ids: z
			.array(id)
			.optional()
			.describe('IDs of the entrances that you want to add to the new space.'),
		connected_account_ids: z
			.array(id)
			.optional()
			.describe(
				'IDs of connected accounts to associate with the new space. Persisted on seam.location_third_party_account so the UI can show which provider account(s) a space came from.',
			),
		customer_data: z
			.strictObject({
				address: z
					.string()
					.nullable()
					.optional()
					.describe('Postal address for the space.'),
				default_checkin_time: z
					.string()
					.nullable()
					.optional()
					.describe(
						'Default check-in time for reservations at the space, as HH:mm or HH:mm:ss.',
					),
				default_checkout_time: z
					.string()
					.nullable()
					.optional()
					.describe(
						'Default check-out time for reservations at the space, as HH:mm or HH:mm:ss.',
					),
				time_zone: z
					.string()
					.nullable()
					.optional()
					.describe('IANA time zone for the space, e.g. America/Los_Angeles.'),
			})
			.optional()
			.describe('Reservation/stay-related defaults for the space.'),
		customer_key: z
			.string()
			.min(1)
			.optional()
			.describe('Customer key for which you want to create the space.'),
		device_ids: z
			.array(id)
			.optional()
			.describe('IDs of the devices that you want to add to the new space.'),
		name: z.string().describe('Name of the space that you want to create.'),
		space_key: z
			.string()
			.min(1)
			.optional()
			.describe('Unique key for the space within the workspace.'),
	}),
	'spaces.delete': z.strictObject({
		space_id: id.describe('ID of the space that you want to delete.'),
	}),
	'spaces.get': z
		.strictObject({
			space_id: id.optional().describe('ID of the space that you want to get.'),
			space_key: z
				.string()
				.min(1)
				.optional()
				.describe('Unique key of the space that you want to get.'),
		})
		.refine(
			(value) => value.space_id !== undefined || value.space_key !== undefined,
			'Give space_id or space_key',
		),
	'spaces.getRelated': z
		.strictObject({
			space_ids: z
				.array(id)
				.min(1)
				.optional()
				.describe(
					'IDs of the spaces that you want to get along with their related resources.',
				),
			space_keys: z
				.array(z.string().min(1))
				.min(1)
				.optional()
				.describe(
					'Keys of the spaces that you want to get along with their related resources.',
				),
			include: z
				.array(
					z.enum([
						'spaces',
						'devices',
						'acs_entrances',
						'connected_accounts',
						'acs_systems',
						'access_methods',
					]),
				)
				.min(1)
				.optional(),
			exclude: z
				.array(
					z.enum([
						'spaces',
						'devices',
						'acs_entrances',
						'connected_accounts',
						'acs_systems',
						'access_methods',
					]),
				)
				.min(1)
				.optional(),
		})
		.refine(
			(value) =>
				value.space_ids !== undefined || value.space_keys !== undefined,
			'Give space_ids or space_keys',
		),
	'spaces.list': z.strictObject({
		customer_key: z
			.string()
			.min(1)
			.optional()
			.describe('Customer key for which you want to list spaces.'),
		search: z
			.string()
			.min(1)
			.optional()
			.describe(
				'String for which to search. Filters returned spaces to include all records that satisfy a partial match using name, space_key, or customer_key.',
			),
		space_key: z
			.string()
			.min(1)
			.optional()
			.describe('Filter spaces by space_key.'),
		limit: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Records per page. Default: 500.'),
		page_cursor: z
			.string()
			.optional()
			.describe('pagination.next_page_cursor of the page before.'),
	}),
	'spaces.removeEntrances': z.strictObject({
		space_id: id.describe(
			'ID of the space from which you want to remove entrances.',
		),
		acs_entrance_ids: z
			.array(id)
			.min(1)
			.describe('IDs of the entrances that you want to remove from the space.'),
	}),
	'spaces.removeAccount': z.strictObject({
		space_id: id.describe(
			'ID of the space from which you want to remove the connected account.',
		),
		connected_account_id: id.describe(
			'ID of the connected account that you want to remove from the space.',
		),
	}),
	'spaces.removeDevices': z.strictObject({
		space_id: id.describe(
			'ID of the space from which you want to remove devices.',
		),
		device_ids: z
			.array(id)
			.min(1)
			.describe('IDs of the devices that you want to remove from the space.'),
	}),
	'spaces.update': z
		.strictObject({
			acs_entrance_ids: z
				.array(id)
				.optional()
				.describe(
					'IDs of the entrances that you want to set for the space. If specified, this will replace all existing entrances.',
				),
			customer_data: z
				.strictObject({
					address: z
						.string()
						.nullable()
						.optional()
						.describe('Postal address for the space.'),
					default_checkin_time: z
						.string()
						.nullable()
						.optional()
						.describe(
							'Default check-in time for reservations at the space, as HH:mm or HH:mm:ss.',
						),
					default_checkout_time: z
						.string()
						.nullable()
						.optional()
						.describe(
							'Default check-out time for reservations at the space, as HH:mm or HH:mm:ss.',
						),
					time_zone: z
						.string()
						.nullable()
						.optional()
						.describe(
							'IANA time zone for the space, e.g. America/Los_Angeles.',
						),
				})
				.optional()
				.describe(
					'Reservation/stay-related defaults for the space. Only the keys you provide are updated; omit a key to leave it unchanged. Pass null on a key to clear it.',
				),
			device_ids: z
				.array(id)
				.optional()
				.describe(
					'IDs of the devices that you want to set for the space. If specified, this will replace all existing devices.',
				),
			geolocation: z
				.strictObject({
					latitude: z
						.number()
						.min(-90)
						.max(90)
						.describe('Latitude of the space, in decimal degrees.'),
					longitude: z
						.number()
						.min(-180)
						.max(180)
						.describe('Longitude of the space, in decimal degrees.'),
				})
				.nullable()
				.optional()
				.describe(
					'Geographic coordinates of the space. Pass null to clear them. Seam keeps this value until a connector syncs different coordinates for the space.',
				),
			name: z.string().optional().describe('Name of the space.'),
			space_id: id
				.optional()
				.describe('ID of the space that you want to update.'),
			space_key: z
				.string()
				.min(1)
				.optional()
				.describe('Unique key of the space that you want to update.'),
		})
		.refine(
			(value) => value.space_id !== undefined || value.space_key !== undefined,
			'Give space_id or space_key',
		),
	'thermostats.activatePreset': z.strictObject({
		climate_preset_key: z
			.string()
			.min(1)
			.describe(
				'Climate preset key of the climate preset that you want to activate.',
			),
		device_id: id.describe(
			'ID of the thermostat device for which you want to activate a climate preset.',
		),
	}),
	'thermostats.activateWeeklyProgram': z.strictObject({
		device_id: id.describe(
			'ID of the thermostat device that you want to return to its weekly program.',
		),
	}),
	'thermostats.cool': z
		.strictObject({
			cooling_set_point_celsius: z
				.number()
				.optional()
				.describe(
					'Cooling set point in °C that you want to set for the thermostat. You must set one of the cooling_set_point parameters.',
				),
			cooling_set_point_fahrenheit: z
				.number()
				.optional()
				.describe(
					'Cooling set point in °F that you want to set for the thermostat. You must set one of the cooling_set_point parameters.',
				),
			device_id: id.describe(
				'ID of the thermostat device that you want to set to cool mode.',
			),
		})
		.refine(
			(value) =>
				(value.cooling_set_point_celsius !== undefined) !==
				(value.cooling_set_point_fahrenheit !== undefined),
			'Give cooling_set_point_celsius or cooling_set_point_fahrenheit, not both',
		),
	'thermostats.createPreset': z.strictObject({
		climate_preset_key: z
			.string()
			.describe('Unique key to identify the climate preset.'),
		climate_preset_mode: z
			.enum(['home', 'away', 'wake', 'sleep', 'occupied', 'unoccupied'])
			.optional()
			.describe(
				'The climate preset mode for the thermostat, based on the available climate preset modes reported by the device.',
			),
		cooling_set_point_celsius: z
			.number()
			.optional()
			.describe('Temperature to which the thermostat should cool (in °C).'),
		cooling_set_point_fahrenheit: z
			.number()
			.optional()
			.describe('Temperature to which the thermostat should cool (in °F).'),
		device_id: id.describe(
			'ID of the thermostat device for which you want create a climate preset.',
		),
		ecobee_metadata: z
			.strictObject({
				climate_ref: z
					.string()
					.optional()
					.describe('Reference to the Ecobee climate, if applicable.'),
				is_optimized: z
					.boolean()
					.optional()
					.describe('Indicates if the climate preset is optimized by Ecobee.'),
				owner: z
					.enum(['user', 'system'])
					.optional()
					.describe(
						'Indicates whether the climate preset is owned by the user or the system.',
					),
			})
			.optional()
			.describe('Metadata specific to the Ecobee climate, if applicable.'),
		fan_mode_setting: z
			.enum(['auto', 'on', 'circulate'])
			.optional()
			.describe('Desired fan mode setting, such as on, auto, or circulate.'),
		heating_set_point_celsius: z
			.number()
			.optional()
			.describe('Temperature to which the thermostat should heat (in °C).'),
		heating_set_point_fahrenheit: z
			.number()
			.optional()
			.describe('Temperature to which the thermostat should heat (in °F).'),
		hvac_mode_setting: z
			.enum(['off', 'heat', 'cool', 'heat_cool', 'eco'])
			.optional()
			.describe(
				'Desired HVAC mode setting, such as heat, cool, heat_cool, or off.',
			),
		name: z
			.string()
			.nullable()
			.optional()
			.describe('User-friendly name to identify the climate preset.'),
	}),
	'dailyPrograms.create': z.strictObject({
		device_id: id.describe(
			'ID of the thermostat device for which you want to create a daily program.',
		),
		name: z.string().describe('Name of the thermostat daily program.'),
		periods: z
			.array(
				z.strictObject({
					climate_preset_key: z
						.string()
						.describe(
							'Key of the climate preset to activate at the starts_at_time.',
						),
					starts_at_time: z
						.string()
						.describe(
							'Time at which the thermostat daily program period starts, in ISO 8601 format.',
						),
				}),
			)
			.describe('Array of thermostat daily program periods.'),
	}),
	'dailyPrograms.delete': z.strictObject({
		thermostat_daily_program_id: id.describe(
			'ID of the thermostat daily program that you want to delete.',
		),
	}),
	'dailyPrograms.update': z.strictObject({
		name: z
			.string()
			.describe(
				'Name of the thermostat daily program that you want to update.',
			),
		periods: z
			.array(
				z.strictObject({
					climate_preset_key: z
						.string()
						.describe(
							'Key of the climate preset to activate at the starts_at_time.',
						),
					starts_at_time: z
						.string()
						.describe(
							'Time at which the thermostat daily program period starts, in ISO 8601 format.',
						),
				}),
			)
			.describe(
				'Array of thermostat daily program periods. The periods that you specify overwrite any existing periods for the daily program.',
			),
		thermostat_daily_program_id: id.describe(
			'ID of the thermostat daily program that you want to update.',
		),
	}),
	'thermostats.deletePreset': z.strictObject({
		device_id: id.describe(
			'ID of the thermostat device for which you want to delete a climate preset.',
		),
		climate_preset_key: z
			.string()
			.min(1)
			.describe(
				'Climate preset key of the climate preset that you want to delete.',
			),
	}),
	'thermostats.heat': z
		.strictObject({
			device_id: id.describe(
				'ID of the thermostat device that you want to set to heat mode.',
			),
			heating_set_point_celsius: z
				.number()
				.optional()
				.describe(
					'Heating set point in °C that you want to set for the thermostat. You must set one of the heating_set_point parameters.',
				),
			heating_set_point_fahrenheit: z
				.number()
				.optional()
				.describe(
					'Heating set point in °F that you want to set for the thermostat. You must set one of the heating_set_point parameters.',
				),
		})
		.refine(
			(value) =>
				(value.heating_set_point_celsius !== undefined) !==
				(value.heating_set_point_fahrenheit !== undefined),
			'Give heating_set_point_celsius or heating_set_point_fahrenheit, not both',
		),
	'thermostats.heatCool': z
		.strictObject({
			cooling_set_point_celsius: z
				.number()
				.optional()
				.describe(
					'Cooling set point in °C that you want to set for the thermostat. You must set one of the cooling_set_point parameters.',
				),
			cooling_set_point_fahrenheit: z
				.number()
				.optional()
				.describe(
					'Cooling set point in °F that you want to set for the thermostat. You must set one of the cooling_set_point parameters.',
				),
			device_id: id.describe(
				'ID of the thermostat device that you want to set to heat-cool mode.',
			),
			heating_set_point_celsius: z
				.number()
				.optional()
				.describe(
					'Heating set point in °C that you want to set for the thermostat. You must set one of the heating_set_point parameters.',
				),
			heating_set_point_fahrenheit: z
				.number()
				.optional()
				.describe(
					'Heating set point in °F that you want to set for the thermostat. You must set one of the heating_set_point parameters.',
				),
		})
		.refine(
			(value) =>
				(value.heating_set_point_celsius !== undefined) !==
				(value.heating_set_point_fahrenheit !== undefined),
			'Give heating_set_point_celsius or heating_set_point_fahrenheit, not both',
		)
		.refine(
			(value) =>
				(value.cooling_set_point_celsius !== undefined) !==
				(value.cooling_set_point_fahrenheit !== undefined),
			'Give cooling_set_point_celsius or cooling_set_point_fahrenheit, not both',
		),
	'thermostats.list': z.strictObject({
		customer_key: z
			.string()
			.min(1)
			.optional()
			.describe('Customer key for which you want to list devices.'),
		connected_account_id: id
			.optional()
			.describe(
				'ID of the connected account for which you want to list devices.',
			),
		connect_webview_id: id
			.optional()
			.describe(
				'ID of the Connect Webview for which you want to list devices.',
			),
		device_type: z
			.string()
			.optional()
			.describe('Type of device, such as august_lock.'),
		device_types: z
			.array(z.string())
			.min(1)
			.optional()
			.describe('Types of device, such as august_lock.'),
		manufacturer: z
			.enum([
				'trane',
				'american_standard',
				'ecobee',
				'honeywell_resideo',
				'honeywell_tcc',
				'nexia',
				'mysa',
				'cielo',
				'nest',
				'sensi',
				'sensibo',
				'smartthings',
				'tado',
			])
			.optional()
			.describe('Manufacturer by which you want to filter thermostat devices.'),
	}),
	'thermostats.turnOff': z.strictObject({
		device_id: id.describe(
			'ID of the thermostat device that you want to set to off mode.',
		),
	}),
	'thermostatSchedules.create': z.strictObject({
		climate_preset_key: z
			.string()
			.min(1)
			.describe(
				'Key of the climate preset to use for the new thermostat schedule.',
			),
		device_id: id.describe(
			'ID of the thermostat device for which you want to create a schedule.',
		),
		ends_at: instant.describe(
			'Date and time at which the new thermostat schedule ends, in ISO 8601 format.',
		),
		is_override_allowed: z
			.boolean()
			.optional()
			.describe(
				"Indicates whether a person at the thermostat or using the API can change the thermostat's settings while the new schedule is active.",
			),
		max_override_period_minutes: z
			.number()
			.int()
			.min(0)
			.nullable()
			.optional()
			.describe(
				"Number of minutes for which a person at the thermostat or using the API can change the thermostat's settings after the activation of the scheduled climate preset.",
			),
		name: z.string().optional().describe('Name of the thermostat schedule.'),
		starts_at: instant.describe(
			'Date and time at which the new thermostat schedule starts, in ISO 8601 format.',
		),
	}),
	'thermostatSchedules.delete': z.strictObject({
		thermostat_schedule_id: id.describe(
			'ID of the thermostat schedule that you want to delete.',
		),
	}),
	'thermostatSchedules.get': z.strictObject({
		thermostat_schedule_id: id.describe(
			'ID of the thermostat schedule that you want to get.',
		),
	}),
	'thermostatSchedules.list': z.strictObject({
		device_id: id.describe(
			'ID of the thermostat device for which you want to list schedules.',
		),
		user_identifier_key: z
			.string()
			.min(1)
			.optional()
			.describe(
				'User identifier key by which to filter the list of returned thermostat schedules.',
			),
	}),
	'thermostatSchedules.update': z
		.strictObject({
			climate_preset_key: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Key of the climate preset to use for the thermostat schedule.',
				),
			ends_at: instant
				.optional()
				.describe(
					'Date and time at which the thermostat schedule ends, in ISO 8601 format.',
				),
			is_override_allowed: z
				.boolean()
				.optional()
				.describe(
					"Indicates whether a person at the thermostat or using the API can change the thermostat's settings while the schedule is active.",
				),
			max_override_period_minutes: z
				.number()
				.int()
				.min(0)
				.nullable()
				.optional()
				.describe(
					"Number of minutes for which a person at the thermostat or using the API can change the thermostat's settings after the activation of the scheduled climate preset.",
				),
			name: z.string().optional().describe('Name of the thermostat schedule.'),
			starts_at: instant
				.optional()
				.describe(
					'Date and time at which the thermostat schedule starts, in ISO 8601 format.',
				),
			thermostat_schedule_id: id.describe(
				'ID of the thermostat schedule that you want to update.',
			),
		})
		.refine(
			(value) => Object.keys(value).length > 1,
			'Give at least one value to change',
		),
	'thermostats.setFallbackPreset': z.strictObject({
		climate_preset_key: z
			.string()
			.min(1)
			.describe(
				'Climate preset key of the climate preset that you want to set as the fallback climate preset.',
			),
		device_id: id.describe(
			'ID of the thermostat device for which you want to set the fallback climate preset.',
		),
	}),
	'thermostats.setFanMode': z.strictObject({
		device_id: id.describe(
			'ID of the thermostat device for which you want to set the fan mode.',
		),
		fan_mode_setting: z
			.enum(['auto', 'on', 'circulate'])
			.optional()
			.describe('Fan mode setting that you want to set for the thermostat.'),
	}),
	'thermostats.setMode': z
		.strictObject({
			device_id: id.describe(
				'ID of the thermostat device for which you want to set the HVAC mode.',
			),
			hvac_mode_setting: z.enum(['off', 'cool', 'heat', 'heat_cool', 'eco']),
			cooling_set_point_celsius: z
				.number()
				.optional()
				.describe(
					'Cooling set point in °C. The modes cool and heat_cool need one, in °C or °F. Leave it out for the others.',
				),
			cooling_set_point_fahrenheit: z
				.number()
				.optional()
				.describe(
					'Cooling set point in °F. The modes cool and heat_cool need one, in °C or °F. Leave it out for the others.',
				),
			heating_set_point_celsius: z
				.number()
				.optional()
				.describe(
					'Heating set point in °C. The modes heat and heat_cool need one, in °C or °F. Leave it out for the others.',
				),
			heating_set_point_fahrenheit: z
				.number()
				.optional()
				.describe(
					'Heating set point in °F. The modes heat and heat_cool need one, in °C or °F. Leave it out for the others.',
				),
		})
		.refine(
			(value) =>
				!['heat', 'heat_cool'].includes(value.hvac_mode_setting) ||
				value.heating_set_point_celsius !== undefined ||
				value.heating_set_point_fahrenheit !== undefined,
			'Give heating_set_point_celsius or heating_set_point_fahrenheit',
		)
		.refine(
			(value) =>
				!['cool', 'heat_cool'].includes(value.hvac_mode_setting) ||
				value.cooling_set_point_celsius !== undefined ||
				value.cooling_set_point_fahrenheit !== undefined,
			'Give cooling_set_point_celsius or cooling_set_point_fahrenheit',
		)
		.refine(
			(value) =>
				value.heating_set_point_celsius === undefined ||
				value.heating_set_point_fahrenheit === undefined,
			'Give heating_set_point_celsius or heating_set_point_fahrenheit, not both',
		)
		.refine(
			(value) =>
				value.cooling_set_point_celsius === undefined ||
				value.cooling_set_point_fahrenheit === undefined,
			'Give cooling_set_point_celsius or cooling_set_point_fahrenheit, not both',
		),
	'thermostats.setAlertRange': z
		.strictObject({
			device_id: id.describe(
				'ID of the thermostat device for which you want to set a temperature threshold.',
			),
			lower_limit_celsius: z
				.number()
				.nullable()
				.optional()
				.describe(
					'Lower limit in °C. Seam sends an event when it is colder. Required in °C or °F, not both. null means no limit.',
				),
			lower_limit_fahrenheit: z
				.number()
				.nullable()
				.optional()
				.describe(
					'Lower limit in °F. Seam sends an event when it is colder. Required in °C or °F, not both. null means no limit.',
				),
			upper_limit_celsius: z
				.number()
				.nullable()
				.optional()
				.describe(
					'Upper limit in °C. Seam sends an event when it is warmer. Required in °C or °F, not both. null means no limit.',
				),
			upper_limit_fahrenheit: z
				.number()
				.nullable()
				.optional()
				.describe(
					'Upper limit in °F. Seam sends an event when it is warmer. Required in °C or °F, not both. null means no limit.',
				),
		})
		.refine(
			(value) =>
				(value.lower_limit_celsius !== undefined) !==
				(value.lower_limit_fahrenheit !== undefined),
			'Give lower_limit_celsius or lower_limit_fahrenheit, null for no limit',
		)
		.refine(
			(value) =>
				(value.upper_limit_celsius !== undefined) !==
				(value.upper_limit_fahrenheit !== undefined),
			'Give upper_limit_celsius or upper_limit_fahrenheit, null for no limit',
		),
	'sandbox.adjustThermostat': z
		.strictObject({
			device_id: id.describe(
				'ID of the thermostat device for which you want to simulate having adjusted the HVAC mode.',
			),
			hvac_mode: z
				.enum(['off', 'cool', 'heat', 'heat_cool'])
				.describe('HVAC mode that you want to simulate.'),
			cooling_set_point_celsius: z
				.number()
				.optional()
				.describe(
					'Cooling set point in °C. The modes cool and heat_cool need one, in °C or °F. Leave it out for the others.',
				),
			cooling_set_point_fahrenheit: z
				.number()
				.optional()
				.describe(
					'Cooling set point in °F. The modes cool and heat_cool need one, in °C or °F. Leave it out for the others.',
				),
			heating_set_point_celsius: z
				.number()
				.optional()
				.describe(
					'Heating set point in °C. The modes heat and heat_cool need one, in °C or °F. Leave it out for the others.',
				),
			heating_set_point_fahrenheit: z
				.number()
				.optional()
				.describe(
					'Heating set point in °F. The modes heat and heat_cool need one, in °C or °F. Leave it out for the others.',
				),
		})
		.refine(
			(value) =>
				!['heat', 'heat_cool'].includes(value.hvac_mode) ||
				value.heating_set_point_celsius !== undefined ||
				value.heating_set_point_fahrenheit !== undefined,
			'Give heating_set_point_celsius or heating_set_point_fahrenheit',
		)
		.refine(
			(value) =>
				!['cool', 'heat_cool'].includes(value.hvac_mode) ||
				value.cooling_set_point_celsius !== undefined ||
				value.cooling_set_point_fahrenheit !== undefined,
			'Give cooling_set_point_celsius or cooling_set_point_fahrenheit',
		)
		.refine(
			(value) =>
				value.heating_set_point_celsius === undefined ||
				value.heating_set_point_fahrenheit === undefined,
			'Give heating_set_point_celsius or heating_set_point_fahrenheit, not both',
		)
		.refine(
			(value) =>
				value.cooling_set_point_celsius === undefined ||
				value.cooling_set_point_fahrenheit === undefined,
			'Give cooling_set_point_celsius or cooling_set_point_fahrenheit, not both',
		),
	'sandbox.reachTemperature': z.strictObject({
		device_id: id.describe(
			'ID of the thermostat device that you want to simulate reaching a specified temperature.',
		),
		temperature_celsius: z
			.number()
			.optional()
			.describe(
				'Temperature in °C that you want simulate the thermostat reaching. You must set temperature_celsius or temperature_fahrenheit.',
			),
		temperature_fahrenheit: z
			.number()
			.optional()
			.describe(
				'Temperature in °F that you want simulate the thermostat reaching. You must set temperature_fahrenheit or temperature_celsius.',
			),
	}),
	'thermostats.updatePreset': z.strictObject({
		climate_preset_key: z
			.string()
			.describe('Unique key to identify the climate preset.'),
		climate_preset_mode: z
			.enum(['home', 'away', 'wake', 'sleep', 'occupied', 'unoccupied'])
			.optional()
			.describe(
				'The climate preset mode for the thermostat, based on the available climate preset modes reported by the device.',
			),
		cooling_set_point_celsius: z
			.number()
			.optional()
			.describe('Temperature to which the thermostat should cool (in °C).'),
		cooling_set_point_fahrenheit: z
			.number()
			.optional()
			.describe('Temperature to which the thermostat should cool (in °F).'),
		device_id: id.describe(
			'ID of the thermostat device for which you want to update a climate preset.',
		),
		ecobee_metadata: z
			.strictObject({
				climate_ref: z
					.string()
					.optional()
					.describe('Reference to the Ecobee climate, if applicable.'),
				is_optimized: z
					.boolean()
					.optional()
					.describe('Indicates if the climate preset is optimized by Ecobee.'),
				owner: z
					.enum(['user', 'system'])
					.optional()
					.describe(
						'Indicates whether the climate preset is owned by the user or the system.',
					),
			})
			.optional()
			.describe('Metadata specific to the Ecobee climate, if applicable.'),
		fan_mode_setting: z
			.enum(['auto', 'on', 'circulate'])
			.optional()
			.describe('Desired fan mode setting, such as on, auto, or circulate.'),
		heating_set_point_celsius: z
			.number()
			.optional()
			.describe('Temperature to which the thermostat should heat (in °C).'),
		heating_set_point_fahrenheit: z
			.number()
			.optional()
			.describe('Temperature to which the thermostat should heat (in °F).'),
		hvac_mode_setting: z
			.enum(['off', 'heat', 'cool', 'heat_cool', 'eco'])
			.optional()
			.describe(
				'Desired HVAC mode setting, such as heat, cool, heat_cool, or off.',
			),
		name: z
			.string()
			.nullable()
			.optional()
			.describe('User-friendly name to identify the climate preset.'),
	}),
	'thermostats.setWeeklyProgram': z.strictObject({
		device_id: id.describe(
			'ID of the thermostat device for which you want to update the weekly program.',
		),
		friday_program_id: id
			.nullable()
			.optional()
			.describe('ID of the thermostat daily program to run on Fridays.'),
		monday_program_id: id
			.nullable()
			.optional()
			.describe('ID of the thermostat daily program to run on Mondays.'),
		saturday_program_id: id
			.nullable()
			.optional()
			.describe('ID of the thermostat daily program to run on Saturdays.'),
		sunday_program_id: id
			.nullable()
			.optional()
			.describe('ID of the thermostat daily program to run on Sundays.'),
		thursday_program_id: id
			.nullable()
			.optional()
			.describe('ID of the thermostat daily program to run on Thursdays.'),
		tuesday_program_id: id
			.nullable()
			.optional()
			.describe('ID of the thermostat daily program to run on Tuesdays.'),
		wednesday_program_id: id
			.nullable()
			.optional()
			.describe('ID of the thermostat daily program to run on Wednesdays.'),
	}),
	'userIdentities.addSystemUser': z
		.strictObject({
			acs_user_id: id.describe(
				'ID of the access system user that you want to add to the user identity.',
			),
			user_identity_id: id
				.optional()
				.describe(
					'ID of the user identity to which you want to add an access system user.',
				),
			user_identity_key: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Key of the user identity to which you want to add an access system user.',
				),
		})
		.refine(
			(value) =>
				(value.user_identity_id !== undefined) !==
				(value.user_identity_key !== undefined),
			'Give user_identity_id or user_identity_key, not both',
		),
	'userIdentities.create': z.strictObject({
		customer_key: z
			.string()
			.min(1)
			.optional()
			.describe(
				"Customer key of the customer that owns the new user identity. Set it when the user identity will be used in access grants created through that customer's client session or Customer Portal.",
			),
		email_address: email
			.nullable()
			.optional()
			.describe('Unique email address for the new user identity.'),
		full_name: z
			.string()
			.min(1)
			.nullable()
			.optional()
			.describe('Full name of the user associated with the new user identity.'),
		phone_number: z
			.string()
			.nullable()
			.optional()
			.describe(
				'Unique phone number for the new user identity in E.164 format (for example, +15555550100).',
			),
		user_identity_key: z
			.string()
			.min(1)
			.nullable()
			.optional()
			.describe('Unique key for the new user identity.'),
	}),
	'userIdentities.delete': z.strictObject({
		user_identity_id: id.describe(
			'ID of the user identity that you want to delete.',
		),
	}),
	'userIdentities.generateInstantKey': z.strictObject({
		customization_profile_id: id.optional(),
		max_use_count: z
			.number()
			.optional()
			.describe(
				'Maximum number of times the instant key can be used. Default: 1.',
			),
		user_identity_id: id.describe(
			'ID of the user identity for which you want to generate an instant key.',
		),
	}),
	'userIdentities.get': z
		.strictObject({
			user_identity_id: id
				.optional()
				.describe('ID of the user identity that you want to get.'),
			user_identity_key: z.string().min(1).optional(),
		})
		.refine(
			(value) =>
				value.user_identity_id !== undefined ||
				value.user_identity_key !== undefined,
			'Give user_identity_id or user_identity_key',
		),
	'userIdentities.grantDevice': z.strictObject({
		device_id: id.describe(
			'ID of the managed device to which you want to grant access to the user identity.',
		),
		user_identity_id: id.describe(
			'ID of the user identity that you want to grant access to a device.',
		),
	}),
	'userIdentities.list': z.strictObject({
		customer_key: z
			.string()
			.min(1)
			.optional()
			.describe('Customer key for which you want to list user identities.'),
		user_identity_ids: z
			.array(id)
			.min(1)
			.optional()
			.describe(
				'Array of user identity IDs by which to filter the list of user identities.',
			),
		search: z
			.string()
			.min(1)
			.optional()
			.describe(
				'String for which to search. Filters returned user identities to include all records that satisfy a partial match using full_name, phone_number, email_address or user_identity_id.',
			),
		credential_manager_acs_system_id: id
			.optional()
			.describe(
				'acs_system_id of the credential manager by which you want to filter the list of user identities.',
			),
		limit: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Records per page. Default: 500.'),
		created_before: instant
			.optional()
			.describe(
				'Timestamp by which to limit returned user identities. Returns user identities created before this timestamp.',
			),
		page_cursor: z
			.string()
			.optional()
			.describe('pagination.next_page_cursor of the page before.'),
	}),
	'userIdentities.listDevices': z.strictObject({
		user_identity_id: id.describe(
			'ID of the user identity for which you want to retrieve all accessible devices.',
		),
	}),
	'userIdentities.listEntrances': z.strictObject({
		user_identity_id: id.describe(
			'ID of the user identity for which you want to retrieve all accessible entrances.',
		),
	}),
	'userIdentities.listSystems': z.strictObject({
		user_identity_id: id.describe(
			'ID of the user identity for which you want to retrieve all access systems.',
		),
	}),
	'userIdentities.listSystemUsers': z.strictObject({
		user_identity_id: id.describe(
			'ID of the user identity for which you want to retrieve all access system users.',
		),
	}),
	'userIdentities.merge': z
		.strictObject({
			merged_user_identity_ids: z
				.array(id)
				.min(1)
				.max(20)
				.optional()
				.describe(
					'IDs of the user identities to merge into the primary user identity. These user identities are deleted.',
				),
			user_identity_id: id
				.optional()
				.describe('ID of the primary user identity to keep.'),
			merged_user_identity_keys: z
				.array(z.string().min(1))
				.min(1)
				.max(20)
				.optional()
				.describe(
					'Keys of the user identities to merge into the primary user identity. These user identities are deleted.',
				),
			user_identity_key: z
				.string()
				.min(1)
				.optional()
				.describe('Key of the primary user identity to keep.'),
		})
		.refine(
			(value) =>
				(value.user_identity_id !== undefined &&
					value.merged_user_identity_ids !== undefined &&
					value.user_identity_key === undefined &&
					value.merged_user_identity_keys === undefined) ||
				(value.user_identity_key !== undefined &&
					value.merged_user_identity_keys !== undefined &&
					value.user_identity_id === undefined &&
					value.merged_user_identity_ids === undefined),
			'Give user_identity_id with merged_user_identity_ids, or user_identity_key with merged_user_identity_keys',
		),
	'userIdentities.removeSystemUser': z.strictObject({
		user_identity_id: id.describe(
			'ID of the user identity from which you want to remove an access system user.',
		),
		acs_user_id: id.describe(
			'ID of the access system user that you want to remove from the user identity..',
		),
	}),
	'userIdentities.revokeDevice': z.strictObject({
		user_identity_id: id.describe(
			'ID of the user identity from which you want to revoke access to a device.',
		),
		device_id: id.describe(
			'ID of the managed device to which you want to revoke access from the user identity.',
		),
	}),
	'unmanagedUserIdentities.get': z.strictObject({
		user_identity_id: id.describe(
			'ID of the unmanaged user identity that you want to get.',
		),
	}),
	'unmanagedUserIdentities.list': z.strictObject({
		search: z
			.string()
			.min(1)
			.optional()
			.describe(
				'String for which to search. Filters returned unmanaged user identities to include all records that satisfy a partial match using full_name, phone_number, email_address, user_identity_id or acs_system_id.',
			),
		limit: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Records per page. Default: 500.'),
		created_before: instant
			.optional()
			.describe(
				'Timestamp by which to limit returned unmanaged user identities. Returns user identities created before this timestamp.',
			),
		page_cursor: z
			.string()
			.optional()
			.describe('pagination.next_page_cursor of the page before.'),
	}),
	'unmanagedUserIdentities.update': z.strictObject({
		is_managed: z
			.boolean()
			.describe(
				'Must be set to true to convert the unmanaged user identity to managed.',
			),
		user_identity_id: id.describe(
			'ID of the unmanaged user identity that you want to update.',
		),
		user_identity_key: z
			.string()
			.min(1)
			.optional()
			.describe(
				'Unique key for the user identity. If not provided, the existing key will be preserved.',
			),
	}),
	'userIdentities.update': z
		.strictObject({
			email_address: email
				.nullable()
				.optional()
				.describe('Unique email address for the user identity.'),
			full_name: z
				.string()
				.min(1)
				.nullable()
				.optional()
				.describe('Full name of the user associated with the user identity.'),
			phone_number: z
				.string()
				.nullable()
				.optional()
				.describe('Unique phone number for the user identity.'),
			user_identity_id: id.describe(
				'ID of the user identity that you want to update.',
			),
			user_identity_key: z
				.string()
				.min(1)
				.nullable()
				.optional()
				.describe('Unique key for the user identity.'),
		})
		.refine(
			(value) => Object.keys(value).length > 1,
			'Give at least one value to change',
		),
	'webhooks.create': z.strictObject({
		event_types: z
			.array(z.string())
			.describe(
				'The types of event to send, such as lock.unlocked. [""] means all of them, door codes included.',
			),
		url: z.string().describe('URL for the new webhook.'),
	}),
	'webhooks.delete': z.strictObject({
		webhook_id: id.describe('ID of the webhook that you want to delete.'),
	}),
	'webhooks.get': z.strictObject({
		webhook_id: id.describe('ID of the webhook that you want to get.'),
	}),
	'webhooks.list': z.strictObject({}),
	'webhooks.update': z.strictObject({
		event_types: z
			.array(z.string())
			.describe('Types of event, such as lock.unlocked.'),
		webhook_id: id.describe('ID of the webhook that you want to update.'),
	}),
	'workspace.get': z.strictObject({}),
	'workspace.list': z.strictObject({}),
	'workspace.resetSandbox': z.strictObject({}),
	'workspace.update': z
		.strictObject({
			connect_partner_name: z
				.string()
				.optional()
				.describe('Connect partner name for the workspace.'),
			connect_webview_customization: z
				.strictObject({
					inviter_logo_url: z
						.string()
						.nullable()
						.optional()
						.describe(
							'URL of the inviter logo for Connect Webviews in the workspace. Pass null to remove it.',
						),
					logo_shape: z
						.enum(['circle', 'square'])
						.nullable()
						.optional()
						.describe('Logo shape for Connect Webviews in the workspace.'),
					primary_button_color: z
						.string()
						.nullable()
						.optional()
						.describe(
							'Primary button color for Connect Webviews in the workspace.',
						),
					primary_button_text_color: z
						.string()
						.nullable()
						.optional()
						.describe(
							'Primary button text color for Connect Webviews in the workspace.',
						),
					success_message: z
						.string()
						.nullable()
						.optional()
						.describe('Success message for Connect Webviews in the workspace.'),
				})
				.optional()
				.describe('Connect Webview customizations for the workspace.'),
			is_publishable_key_auth_enabled: z
				.boolean()
				.optional()
				.describe(
					'Indicates whether publishable key authentication is enabled for this workspace.',
				),
			is_suspended: z
				.boolean()
				.optional()
				.describe('Indicates whether the workspace is suspended.'),
			name: z.string().optional().describe('Name of the workspace.'),
			organization_id: id
				.optional()
				.describe(
					'ID of the organization to assign the workspace to. The authenticated user must be the owner of the workspace and an admin of the target organization.',
				),
		})
		.refine(
			(value) => Object.keys(value).length > 0,
			'Give at least one value to change',
		),
};

export const seamEndpointOutputSchemas = {
	'accessCodes.create': z.looseObject({
		access_code: accessCodeReply.nullish(),
		action_attempt: actionAttemptReply.nullish(),
		ok: flag.nullish(),
	}),
	'accessCodes.createMultiple': z.looseObject({
		access_codes: z.array(accessCodeReply),
		ok: flag.nullish(),
	}),
	'accessCodes.delete': z.looseObject({
		action_attempt: actionAttemptReply.nullish(),
		ok: flag.nullish(),
	}),
	'accessCodes.suggest': z.looseObject({
		generated_code: accessCodeReply.nullish(),
		ok: flag.nullish(),
	}),
	'accessCodes.get': z.looseObject({
		access_code: accessCodeReply.nullish(),
		ok: flag.nullish(),
	}),
	'accessCodes.list': z.looseObject({
		access_codes: z.array(accessCodeReply),
		ok: flag.nullish(),
		pagination: paginationReply.nullish(),
	}),
	'accessCodes.pullBackup': z.looseObject({
		access_code: accessCodeReply.nullish(),
		backup_access_code: accessCodeReply.nullish(),
		ok: flag.nullish(),
	}),
	'sandbox.createCodeOutsideSeam': z.looseObject({
		access_code: unmanagedAccessCodeReply.nullish(),
		ok: flag.nullish(),
	}),
	'unmanagedAccessCodes.takeOver': z.looseObject({ ok: flag }),
	'unmanagedAccessCodes.delete': z.looseObject({
		action_attempt: actionAttemptReply.nullish(),
		ok: flag.nullish(),
	}),
	'unmanagedAccessCodes.get': z.looseObject({
		access_code: unmanagedAccessCodeReply.nullish(),
		ok: flag.nullish(),
	}),
	'unmanagedAccessCodes.list': z.looseObject({
		access_codes: z.array(unmanagedAccessCodeReply),
		ok: flag.nullish(),
		pagination: paginationReply.nullish(),
	}),
	'unmanagedAccessCodes.update': z.looseObject({ ok: flag }),
	'accessCodes.update': z.looseObject({
		action_attempt: actionAttemptReply.nullish(),
		ok: flag.nullish(),
	}),
	'accessCodes.updateMultiple': z.looseObject({ ok: flag }),
	'accessGrants.create': z.looseObject({
		access_grant: accessGrantReply.nullish(),
		ok: flag.nullish(),
	}),
	'accessGrants.delete': z.looseObject({ ok: flag }),
	'accessGrants.get': z.looseObject({
		access_grant: accessGrantReply.nullish(),
		ok: flag.nullish(),
	}),
	'accessGrants.getRelated': z.looseObject({
		batch: z
			.looseObject({
				access_methods: z.array(accessMethodReply).nullish(),
				acs_access_groups: z.array(acsAccessGroupReply).nullish(),
				acs_entrances: z.array(acsEntranceReply).nullish(),
				acs_systems: z.array(acsSystemReply).nullish(),
				connected_accounts: z.array(connectedAccountReply).nullish(),
				devices: z.array(deviceReply).nullish(),
				spaces: z.array(spaceReply).nullish(),
				user_identities: z.array(userIdentityReply).nullish(),
			})
			.nullish(),
		ok: flag.nullish(),
	}),
	'accessGrants.list': z.looseObject({
		access_grants: z.array(accessGrantReply),
		ok: flag.nullish(),
		pagination: paginationReply.nullish(),
	}),
	'accessGrants.addMethods': z.looseObject({
		access_grant: accessGrantReply.nullish(),
		ok: flag.nullish(),
	}),
	'unmanagedAccessGrants.get': z.looseObject({
		access_grant: unmanagedAccessGrantReply.nullish(),
		ok: flag.nullish(),
	}),
	'unmanagedAccessGrants.list': z.looseObject({
		access_grants: z.array(unmanagedAccessGrantReply),
		ok: flag.nullish(),
		pagination: paginationReply.nullish(),
	}),
	'unmanagedAccessGrants.update': z.looseObject({ ok: flag }),
	'accessGrants.update': z.looseObject({ ok: flag }),
	'accessMethods.assignCard': z.looseObject({
		action_attempt: actionAttemptReply.nullish(),
		ok: flag.nullish(),
	}),
	'accessMethods.delete': z.looseObject({ ok: flag }),
	'accessMethods.encodeCard': z.looseObject({
		action_attempt: actionAttemptReply.nullish(),
		ok: flag.nullish(),
	}),
	'accessMethods.get': z.looseObject({
		access_method: accessMethodReply.nullish(),
		ok: flag.nullish(),
	}),
	'accessMethods.getQrCode': z.looseObject({
		action_attempt: actionAttemptReply.nullish(),
		ok: flag.nullish(),
	}),
	'accessMethods.getRelated': z.looseObject({
		batch: z
			.looseObject({
				access_grants: z.array(accessGrantReply).nullish(),
				access_methods: z.array(accessMethodReply).nullish(),
				acs_credentials: z.array(acsCredentialReply).nullish(),
				acs_entrances: z.array(acsEntranceReply).nullish(),
				client_sessions: z.array(clientSessionReply).nullish(),
				devices: z.array(deviceReply).nullish(),
				instant_keys: z.array(instantKeyReply).nullish(),
				spaces: z.array(spaceReply).nullish(),
			})
			.nullish(),
		ok: flag.nullish(),
	}),
	'accessMethods.list': z.looseObject({
		access_methods: z.array(accessMethodReply),
		ok: flag.nullish(),
		pagination: paginationReply.nullish(),
	}),
	'accessMethods.unlock': z.looseObject({
		action_attempt: actionAttemptReply.nullish(),
		ok: flag.nullish(),
	}),
	'unmanagedAccessMethods.get': z.looseObject({
		access_method: unmanagedAccessMethodReply.nullish(),
		ok: flag.nullish(),
	}),
	'unmanagedAccessMethods.list': z.looseObject({
		access_methods: z.array(unmanagedAccessMethodReply),
		ok: flag.nullish(),
	}),
	'accessGroups.delete': z.looseObject({ ok: flag }),
	'accessGroups.get': z.looseObject({
		acs_access_group: acsAccessGroupReply.nullish(),
		ok: flag.nullish(),
	}),
	'accessGroups.list': z.looseObject({
		acs_access_groups: z.array(acsAccessGroupReply),
		ok: flag.nullish(),
	}),
	'accessGroups.listEntrances': z.looseObject({
		acs_entrances: z.array(acsEntranceReply),
		ok: flag.nullish(),
	}),
	'accessGroups.listUsers': z.looseObject({
		acs_users: z.array(acsUserReply),
		ok: flag.nullish(),
	}),
	'credentials.assign': z.looseObject({
		acs_credential: acsCredentialReply.nullish(),
		ok: flag.nullish(),
	}),
	'credentials.create': z.looseObject({
		acs_credential: acsCredentialReply.nullish(),
		ok: flag.nullish(),
	}),
	'credentials.delete': z.looseObject({ ok: flag }),
	'credentials.get': z.looseObject({
		acs_credential: acsCredentialReply.nullish(),
		ok: flag.nullish(),
	}),
	'credentials.list': z.looseObject({
		acs_credentials: z.array(acsCredentialReply),
		ok: flag.nullish(),
		pagination: paginationReply.nullish(),
	}),
	'credentials.listEntrances': z.looseObject({
		acs_entrances: z.array(acsEntranceReply),
		ok: flag.nullish(),
	}),
	'credentials.unassign': z.looseObject({
		acs_credential: acsCredentialReply.nullish(),
		ok: flag.nullish(),
	}),
	'credentials.update': z.looseObject({
		acs_credential: acsCredentialReply.nullish(),
		ok: flag.nullish(),
	}),
	'encoders.encode': z.looseObject({
		action_attempt: actionAttemptReply.nullish(),
		ok: flag.nullish(),
	}),
	'encoders.get': z.looseObject({
		acs_encoder: acsEncoderReply.nullish(),
		ok: flag.nullish(),
	}),
	'encoders.list': z.looseObject({
		acs_encoders: z.array(acsEncoderReply),
		ok: flag.nullish(),
		pagination: paginationReply.nullish(),
	}),
	'encoders.scan': z.looseObject({
		action_attempt: actionAttemptReply.nullish(),
		ok: flag.nullish(),
	}),
	'encoders.scanToAssign': z.looseObject({
		action_attempt: actionAttemptReply.nullish(),
		ok: flag.nullish(),
	}),
	'entrances.get': z.looseObject({
		acs_entrance: acsEntranceReply.nullish(),
		ok: flag.nullish(),
	}),
	'entrances.grantAccess': z.looseObject({ ok: flag }),
	'entrances.list': z.looseObject({
		acs_entrances: z.array(acsEntranceReply),
		ok: flag.nullish(),
		pagination: paginationReply.nullish(),
	}),
	'entrances.listCredentials': z.looseObject({
		acs_credentials: z.array(acsCredentialReply),
		ok: flag.nullish(),
	}),
	'entrances.unlock': z.looseObject({
		action_attempt: actionAttemptReply.nullish(),
		ok: flag.nullish(),
	}),
	'systems.get': z.looseObject({
		acs_system: acsSystemReply.nullish(),
		ok: flag.nullish(),
	}),
	'systems.list': z.looseObject({
		acs_systems: z.array(acsSystemReply),
		ok: flag.nullish(),
	}),
	'systems.listCredentialManagers': z.looseObject({
		acs_systems: z.array(acsSystemReply),
		ok: flag.nullish(),
	}),
	'systemUsers.addToGroup': z.looseObject({ ok: flag }),
	'systemUsers.create': z.looseObject({
		acs_user: acsUserReply.nullish(),
		ok: flag.nullish(),
	}),
	'systemUsers.delete': z.looseObject({ ok: flag }),
	'systemUsers.get': z.looseObject({
		acs_user: acsUserReply.nullish(),
		ok: flag.nullish(),
	}),
	'systemUsers.list': z.looseObject({
		acs_users: z.array(acsUserReply),
		ok: flag.nullish(),
		pagination: paginationReply.nullish(),
	}),
	'systemUsers.listEntrances': z.looseObject({
		acs_entrances: z.array(acsEntranceReply),
		ok: flag.nullish(),
	}),
	'systemUsers.removeFromGroup': z.looseObject({ ok: flag }),
	'systemUsers.revokeAll': z.looseObject({ ok: flag }),
	'systemUsers.suspend': z.looseObject({ ok: flag }),
	'systemUsers.unsuspend': z.looseObject({ ok: flag }),
	'systemUsers.update': z.looseObject({ ok: flag }),
	'actionAttempts.get': z.looseObject({
		action_attempt: actionAttemptReply.nullish(),
		ok: flag.nullish(),
	}),
	'actionAttempts.list': z.looseObject({
		action_attempts: z.array(actionAttemptReply),
		ok: flag.nullish(),
		pagination: paginationReply.nullish(),
	}),
	'cameras.getClip': z.looseObject({
		action_attempt: actionAttemptReply.nullish(),
		ok: flag.nullish(),
	}),
	'cameras.getImage': z.looseObject({
		action_attempt: actionAttemptReply.nullish(),
		ok: flag.nullish(),
	}),
	'clientSessions.create': z.looseObject({
		client_session: clientSessionWithTokenReply.nullish(),
		ok: flag.nullish(),
	}),
	'clientSessions.delete': z.looseObject({ ok: flag }),
	'clientSessions.get': z.looseObject({
		client_session: clientSessionReply.nullish(),
		ok: flag.nullish(),
	}),
	'clientSessions.getOrCreate': z.looseObject({
		client_session: clientSessionWithTokenReply.nullish(),
		ok: flag.nullish(),
	}),
	'clientSessions.grantAccess': z.looseObject({
		client_session: clientSessionReply.nullish(),
		ok: flag.nullish(),
	}),
	'clientSessions.list': z.looseObject({
		client_sessions: z.array(clientSessionReply),
		ok: flag.nullish(),
		pagination: paginationReply.nullish(),
	}),
	'clientSessions.revoke': z.looseObject({ ok: flag }),
	'connectWebviews.create': z.looseObject({
		connect_webview: connectWebviewReply.nullish(),
		ok: flag.nullish(),
	}),
	'connectWebviews.delete': z.looseObject({ ok: flag }),
	'connectWebviews.get': z.looseObject({
		connect_webview: connectWebviewReply.nullish(),
		ok: flag.nullish(),
	}),
	'connectWebviews.list': z.looseObject({
		connect_webviews: z.array(connectWebviewReply),
		ok: flag.nullish(),
		pagination: paginationReply.nullish(),
	}),
	'connectWebviews.reconnect': z.looseObject({
		connect_webview: connectWebviewReply.nullish(),
		ok: flag.nullish(),
	}),
	'connectedAccounts.delete': z.looseObject({ ok: flag }),
	'connectedAccounts.get': z.looseObject({
		connected_account: connectedAccountReply.nullish(),
		ok: flag.nullish(),
	}),
	'connectedAccounts.list': z.looseObject({
		connected_accounts: z.array(connectedAccountReply),
		ok: flag.nullish(),
		pagination: paginationReply.nullish(),
	}),
	'sandbox.disconnectAccount': z.looseObject({ ok: flag }),
	'connectedAccounts.sync': z.looseObject({ ok: flag }),
	'connectedAccounts.update': z.looseObject({
		connected_account: connectedAccountReply.nullish(),
		ok: flag.nullish(),
	}),
	'devices.get': z.looseObject({
		device: deviceReply.nullish(),
		ok: flag.nullish(),
	}),
	'devices.list': z.looseObject({
		devices: z.array(deviceReply),
		ok: flag.nullish(),
		pagination: paginationReply.nullish(),
	}),
	'devices.listProviders': z.looseObject({
		device_providers: z.array(deviceProviderReply),
		ok: flag.nullish(),
	}),
	'sandbox.connectDevice': z.looseObject({ ok: flag }),
	'sandbox.disconnectDevice': z.looseObject({ ok: flag }),
	'sandbox.removeDevice': z.looseObject({ ok: flag }),
	'unmanagedDevices.get': z.looseObject({
		device: unmanagedDeviceReply.nullish(),
		ok: flag.nullish(),
	}),
	'unmanagedDevices.list': z.looseObject({
		devices: z.array(unmanagedDeviceReply),
		ok: flag.nullish(),
		pagination: paginationReply.nullish(),
	}),
	'unmanagedDevices.update': z.looseObject({ ok: flag }),
	'devices.update': z.looseObject({ ok: flag }),
	'devices.setManaged': z.looseObject({ ok: flag }),
	'events.get': z.looseObject({
		event: eventReply.nullish(),
		message: text.nullish(),
		ok: flag.nullish(),
	}),
	'events.list': z.looseObject({
		events: z.array(eventReply),
		ok: flag.nullish(),
	}),
	'instantKeys.delete': z.looseObject({ ok: flag }),
	'instantKeys.get': z.looseObject({
		instant_key: instantKeyReply.nullish(),
		ok: flag.nullish(),
	}),
	'instantKeys.list': z.looseObject({
		instant_keys: z.array(instantKeyReply),
		ok: flag.nullish(),
	}),
	'locks.setAutoLock': z.looseObject({
		action_attempt: actionAttemptReply.nullish(),
		ok: flag.nullish(),
	}),
	'locks.list': z.looseObject({
		devices: z.array(deviceReply),
		locks: z.array(deviceReply),
		ok: flag.nullish(),
	}),
	'locks.lock': z.looseObject({
		action_attempt: actionAttemptReply.nullish(),
		ok: flag.nullish(),
	}),
	'sandbox.enterCode': z.looseObject({
		action_attempt: actionAttemptReply.nullish(),
		ok: flag.nullish(),
	}),
	'sandbox.lockByKeypad': z.looseObject({
		action_attempt: actionAttemptReply.nullish(),
		ok: flag.nullish(),
	}),
	'locks.unlock': z.looseObject({
		action_attempt: actionAttemptReply.nullish(),
		ok: flag.nullish(),
	}),
	'noiseSensors.list': z.looseObject({
		devices: z.array(deviceReply),
		noise_sensors: z.array(deviceReply),
		ok: flag.nullish(),
	}),
	'noiseThresholds.create': z.looseObject({
		action_attempt: actionAttemptReply.nullish(),
		noise_threshold: noiseThresholdReply.nullish(),
		ok: flag.nullish(),
	}),
	'noiseThresholds.delete': z.looseObject({
		action_attempt: actionAttemptReply.nullish(),
		ok: flag.nullish(),
	}),
	'noiseThresholds.get': z.looseObject({
		noise_threshold: noiseThresholdReply.nullish(),
		ok: flag.nullish(),
	}),
	'noiseThresholds.list': z.looseObject({
		noise_thresholds: z.array(noiseThresholdReply),
		ok: flag.nullish(),
	}),
	'noiseThresholds.update': z.looseObject({
		action_attempt: actionAttemptReply.nullish(),
		ok: flag.nullish(),
	}),
	'sandbox.triggerNoise': z.looseObject({ ok: flag }),
	'phones.deactivate': z.looseObject({ ok: flag }),
	'phones.get': z.looseObject({
		ok: flag.nullish(),
		phone: phoneReply.nullish(),
	}),
	'phones.list': z.looseObject({
		ok: flag.nullish(),
		phones: z.array(phoneReply),
	}),
	'sandbox.createPhone': z.looseObject({
		ok: flag.nullish(),
		phone: phoneReply.nullish(),
	}),
	'pools.heat': z.looseObject({
		action_attempt: actionAttemptReply.nullish(),
		ok: flag.nullish(),
	}),
	'pools.list': z.looseObject({
		devices: z.array(deviceReply),
		ok: flag.nullish(),
	}),
	'poolSchedules.create': z.looseObject({
		ok: flag.nullish(),
		pool_schedule: poolScheduleReply.nullish(),
	}),
	'poolSchedules.delete': z.looseObject({ ok: flag }),
	'poolSchedules.get': z.looseObject({
		ok: flag.nullish(),
		pool_schedule: poolScheduleReply.nullish(),
	}),
	'poolSchedules.list': z.looseObject({
		ok: flag.nullish(),
		pagination: paginationReply.nullish(),
		pool_schedules: z.array(poolScheduleReply),
	}),
	'poolSchedules.update': z.looseObject({ ok: flag }),
	'pools.turnOff': z.looseObject({
		action_attempt: actionAttemptReply.nullish(),
		ok: flag.nullish(),
	}),
	'spaces.addEntrances': z.looseObject({ ok: flag }),
	'spaces.addAccount': z.looseObject({ ok: flag }),
	'spaces.addDevices': z.looseObject({ ok: flag }),
	'spaces.create': z.looseObject({
		ok: flag.nullish(),
		space: spaceReply.nullish(),
	}),
	'spaces.delete': z.looseObject({ ok: flag }),
	'spaces.get': z.looseObject({
		ok: flag.nullish(),
		space: spaceReply.nullish(),
	}),
	'spaces.getRelated': z.looseObject({
		batch: z
			.looseObject({
				access_methods: z.array(accessMethodReply).nullish(),
				acs_entrances: z.array(acsEntranceReply).nullish(),
				acs_systems: z.array(acsSystemReply).nullish(),
				connected_accounts: z.array(connectedAccountReply).nullish(),
				devices: z.array(deviceReply).nullish(),
				spaces: z.array(spaceReply).nullish(),
			})
			.nullish(),
		ok: flag.nullish(),
	}),
	'spaces.list': z.looseObject({
		ok: flag.nullish(),
		pagination: paginationReply.nullish(),
		spaces: z.array(spaceReply),
	}),
	'spaces.removeEntrances': z.looseObject({ ok: flag }),
	'spaces.removeAccount': z.looseObject({ ok: flag }),
	'spaces.removeDevices': z.looseObject({ ok: flag }),
	'spaces.update': z.looseObject({
		ok: flag.nullish(),
		space: spaceReply.nullish(),
	}),
	'thermostats.activatePreset': z.looseObject({
		action_attempt: actionAttemptReply.nullish(),
		ok: flag.nullish(),
	}),
	'thermostats.activateWeeklyProgram': z.looseObject({
		action_attempt: actionAttemptReply.nullish(),
		ok: flag.nullish(),
	}),
	'thermostats.cool': z.looseObject({
		action_attempt: actionAttemptReply.nullish(),
		ok: flag.nullish(),
	}),
	'thermostats.createPreset': z.looseObject({ ok: flag }),
	'dailyPrograms.create': z.looseObject({
		ok: flag.nullish(),
		thermostat_daily_program: thermostatDailyProgramReply.nullish(),
	}),
	'dailyPrograms.delete': z.looseObject({ ok: flag }),
	'dailyPrograms.update': z.looseObject({
		action_attempt: actionAttemptReply.nullish(),
		ok: flag.nullish(),
	}),
	'thermostats.deletePreset': z.looseObject({ ok: flag }),
	'thermostats.heat': z.looseObject({
		action_attempt: actionAttemptReply.nullish(),
		ok: flag.nullish(),
	}),
	'thermostats.heatCool': z.looseObject({
		action_attempt: actionAttemptReply.nullish(),
		ok: flag.nullish(),
	}),
	'thermostats.list': z.looseObject({
		devices: z.array(deviceReply),
		ok: flag.nullish(),
		thermostats: z.array(deviceReply),
	}),
	'thermostats.turnOff': z.looseObject({
		action_attempt: actionAttemptReply.nullish(),
		ok: flag.nullish(),
	}),
	'thermostatSchedules.create': z.looseObject({
		ok: flag.nullish(),
		thermostat_schedule: thermostatScheduleReply.nullish(),
	}),
	'thermostatSchedules.delete': z.looseObject({ ok: flag }),
	'thermostatSchedules.get': z.looseObject({
		ok: flag.nullish(),
		thermostat_schedule: thermostatScheduleReply.nullish(),
	}),
	'thermostatSchedules.list': z.looseObject({
		ok: flag.nullish(),
		thermostat_schedules: z.array(thermostatScheduleReply),
	}),
	'thermostatSchedules.update': z.looseObject({ ok: flag }),
	'thermostats.setFallbackPreset': z.looseObject({ ok: flag }),
	'thermostats.setFanMode': z.looseObject({
		action_attempt: actionAttemptReply.nullish(),
		ok: flag.nullish(),
	}),
	'thermostats.setMode': z.looseObject({
		action_attempt: actionAttemptReply.nullish(),
		ok: flag.nullish(),
	}),
	'thermostats.setAlertRange': z.looseObject({ ok: flag }),
	'sandbox.adjustThermostat': z.looseObject({ ok: flag }),
	'sandbox.reachTemperature': z.looseObject({ ok: flag }),
	'thermostats.updatePreset': z.looseObject({ ok: flag }),
	'thermostats.setWeeklyProgram': z.looseObject({
		action_attempt: actionAttemptReply.nullish(),
		ok: flag.nullish(),
	}),
	'userIdentities.addSystemUser': z.looseObject({ ok: flag }),
	'userIdentities.create': z.looseObject({
		ok: flag.nullish(),
		user_identity: userIdentityReply.nullish(),
	}),
	'userIdentities.delete': z.looseObject({ ok: flag }),
	'userIdentities.generateInstantKey': z.looseObject({
		instant_key: instantKeyReply.nullish(),
		ok: flag.nullish(),
	}),
	'userIdentities.get': z.looseObject({
		ok: flag.nullish(),
		user_identity: userIdentityReply.nullish(),
	}),
	'userIdentities.grantDevice': z.looseObject({ ok: flag }),
	'userIdentities.list': z.looseObject({
		ok: flag.nullish(),
		pagination: paginationReply.nullish(),
		user_identities: z.array(userIdentityReply),
	}),
	'userIdentities.listDevices': z.looseObject({
		accessible_devices: z.array(deviceReply),
		devices: z.array(deviceReply),
		ok: flag.nullish(),
	}),
	'userIdentities.listEntrances': z.looseObject({
		acs_entrances: z.array(acsEntranceReply),
		ok: flag.nullish(),
	}),
	'userIdentities.listSystems': z.looseObject({
		acs_systems: z.array(acsSystemReply),
		ok: flag.nullish(),
	}),
	'userIdentities.listSystemUsers': z.looseObject({
		acs_users: z.array(acsUserReply),
		ok: flag.nullish(),
	}),
	'userIdentities.merge': z.looseObject({ ok: flag }),
	'userIdentities.removeSystemUser': z.looseObject({ ok: flag }),
	'userIdentities.revokeDevice': z.looseObject({ ok: flag }),
	'unmanagedUserIdentities.get': z.looseObject({
		ok: flag.nullish(),
		user_identity: unmanagedUserIdentityReply.nullish(),
	}),
	'unmanagedUserIdentities.list': z.looseObject({
		ok: flag.nullish(),
		pagination: paginationReply.nullish(),
		user_identities: z.array(unmanagedUserIdentityReply),
	}),
	'unmanagedUserIdentities.update': z.looseObject({ ok: flag }),
	'userIdentities.update': z.looseObject({ ok: flag }),
	'webhooks.create': z.looseObject({
		ok: flag.nullish(),
		webhook: webhookReply.nullish(),
	}),
	'webhooks.delete': z.looseObject({ ok: flag }),
	'webhooks.get': z.looseObject({
		ok: flag.nullish(),
		webhook: webhookReply.nullish(),
	}),
	'webhooks.list': z.looseObject({
		ok: flag.nullish(),
		webhooks: z.array(webhookReply),
	}),
	'webhooks.update': z.looseObject({ ok: flag }),
	'workspace.get': z.looseObject({
		ok: flag.nullish(),
		workspace: workspaceReply.nullish(),
	}),
	'workspace.list': z.looseObject({
		ok: flag.nullish(),
		workspaces: z.array(workspaceReply),
	}),
	'workspace.resetSandbox': z.looseObject({
		action_attempt: actionAttemptReply.nullish(),
		ok: flag.nullish(),
	}),
	'workspace.update': z.null(),
};
