// Generated from ZohoSign's OpenAPI spec (https://api.swaggerhub.com/apis/zohosign/zohosign_api_oas/1.0.0,
// fetched 2026-12-08); zohosign-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every field optional and nullable and keep unknown fields, matching how
// the zod output schemas parse. Regenerate rather than edit.

import type { FileInput, FileOutput } from 'corsair/http';

export type ZohoSignJsonValue =
	| null
	| boolean
	| number
	| string
	| ZohoSignJsonValue[]
	| { [key: string]: ZohoSignJsonValue | undefined };

export const ZOHOSIGN_OPERATION_IDS = [
	'accounts.get',
	'documentTypes.create',
	'documentTypes.list',
	'documentTypes.update',
	'documents.create',
	'documents.createSendingLink',
	'documents.createSigningLink',
	'documents.delete',
	'documents.download',
	'documents.downloadCertificate',
	'documents.downloadFile',
	'documents.extend',
	'documents.get',
	'documents.getFieldData',
	'documents.list',
	'documents.markForCorrection',
	'documents.recall',
	'documents.remind',
	'documents.send',
	'documents.update',
	'fieldTypes.list',
	'folders.create',
	'folders.list',
	'signerGroups.create',
	'signerGroups.list',
	'signerGroups.listRecipients',
	'signerGroups.update',
	'templates.create',
	'templates.createEditingLink',
	'templates.delete',
	'templates.get',
	'templates.list',
	'templates.send',
	'templates.update',
	'users.list',
] as const;

export type ZohoSignOperationId = (typeof ZOHOSIGN_OPERATION_IDS)[number];

export type ZohoSignOperationInputs = {
	'accounts.get': Record<string, never>;
	'documentTypes.create': {
		data: {
			request_types: {
				request_type_name: string;
				request_type_description?: string;
			};
		};
	};
	'documentTypes.list': Record<string, never>;
	'documentTypes.update': {
		/** Request Type ID which is to be updated. */
		request_type_id: string | number;
		data: {
			request_types: {
				request_type_name: string;
				request_type_description?: string;
			};
		};
	};
	'documents.create': {
		file: FileInput;
		data: {
			requests: {
				request_name: string;
				actions?: Array<{
					recipient_name?: string;
					recipient_email?: string;
					action_type?: string;
					signing_order?: number;
					verify_recipient?: boolean;
					verification_type?: string;
					verification_code?: string;
					private_notes?: string;
					is_embedded?: boolean;
					in_person_name?: string;
					in_person_email?: string;
					language?: string;
					delivery_mode?: string;
				}>;
				expiration_days?: number;
				is_sequential: boolean;
				email_reminders?: boolean;
				reminder_period?: number;
				request_type_id?: string;
				notes?: string;
				folder_id?: string;
				description?: string;
				redirect_pages?: {
					sign_success?: string;
					sign_completed?: string;
					sign_declined?: string;
					sign_later?: string;
				};
			};
		};
		testing?: boolean;
	};
	'documents.createSendingLink': {
		request_id: string;
	};
	'documents.createSigningLink': {
		request_id: string;
		action_id: string;
		host?: string;
	};
	'documents.delete': {
		/** Request ID of document to be deleted. */
		request_id: string;
		recall_inprogress?: boolean;
		reason?: string;
	};
	'documents.download': {
		/** Request ID of the content to be downloaded */
		request_id: string;
		/** Download completion certificate along with document. */
		with_coc?: boolean;
		/** All signed documents will be merged along with the completion certificate. */
		merge?: boolean;
		/** Enter your document's password */
		password?: string;
	};
	'documents.downloadCertificate': {
		/** Request ID of the content to be downloaded */
		request_id: string;
	};
	'documents.downloadFile': {
		/** Request ID of the content. */
		request_id: string;
		/** Document ID of the file. */
		document_id: string;
	};
	'documents.extend': {
		/** Request ID of document. */
		request_id: string;
		expire_by: string;
	};
	'documents.get': {
		/** Request ID of the document for which details to be fetched. */
		request_id: string;
	};
	'documents.getFieldData': {
		/** Request ID of the document. */
		request_id: string;
	};
	'documents.list': {
		data?: {
			page_context: {
				row_count?: number;
				start_index?: number;
				sort_column?: string;
				sort_order?: 'ASC' | 'DESC';
				search_columns?: {
					request_name?: string;
					folder_name?: string;
					owner_full_name?: string;
					recipient_email?: string;
					recipient_name?: string;
					form_name?: string;
					template_name?: string;
				};
			};
		};
	};
	'documents.markForCorrection': {
		/** Request ID of the document to be corrected */
		request_id: string;
	};
	'documents.recall': {
		/** Request ID of the document which to be recalled. */
		request_id: string;
	};
	'documents.remind': {
		/** Request ID to which the reminder to be sent. */
		request_id: string;
	};
	'documents.send': {
		/** Request ID */
		request_id: string;
		data: {
			requests: {
				actions: Array<{
					verify_recipient?: boolean;
					action_id?: string;
					action_type?: string;
					private_notes?: string;
					signing_order?: number;
					fields?:
						| Record<
								string,
								Array<{
									field_type_name?: string;
									text_property?: {
										font?: string;
										font_size?: number;
										font_color?: string;
										max_field_length?: number;
										is_bold?: boolean;
										is_italic?: boolean;
									};
									field_category?: string;
									field_label?: string;
									is_mandatory?: boolean;
									page_no?: number;
									document_id?: string;
									field_name?: string;
									action_id?: string;
									x_coord?: number;
									y_coord?: number;
									abs_height?: number;
									abs_width?: number;
								}>
						  >
						| Array<{
								field_type_name?: string;
								text_property?: {
									font?: string;
									font_size?: number;
									font_color?: string;
									max_field_length?: number;
									is_bold?: boolean;
									is_italic?: boolean;
								};
								field_category?: string;
								field_label?: string;
								is_mandatory?: boolean;
								page_no?: number;
								document_id?: string;
								field_name?: string;
								action_id?: string;
								x_coord?: number;
								y_coord?: number;
								abs_height?: number;
								abs_width?: number;
						  }>;
					is_embedded?: boolean;
					in_person_name?: string;
					in_person_email?: string;
					language?: string;
					verification_code?: string;
					delivery_mode?: string;
				}>;
				request_type_id?: string;
				notes?: string;
				folder_id?: string;
				description?: string;
				redirect_pages?: {
					sign_success?: string;
					sign_completed?: string;
					sign_declined?: string;
					sign_later?: string;
				};
			};
		};
		testing?: boolean;
	};
	'documents.update': {
		/** Request ID */
		request_id: string;
		data: {
			requests: {
				request_name?: string;
				actions?: Array<{
					recipient_name?: string;
					recipient_email?: string;
					action_type?: string;
					action_id?: string;
					private_notes?: string;
					signing_order?: number;
					is_bulk?: boolean;
					verify_recipient?: boolean;
					verification_type?: string;
					is_embedded?: boolean;
					in_person_name?: string;
					in_person_email?: string;
					language?: string;
					verification_code?: string;
					delivery_mode?: string;
				}>;
				notes?: string;
				expiration_days?: number;
				is_sequential?: boolean;
				description?: string;
				email_reminders?: boolean;
				reminder_period?: number;
				validity?: number;
				request_type_id?: string;
				folder_id?: string;
				redirect_pages?: {
					sign_success?: string;
					sign_completed?: string;
					sign_declined?: string;
					sign_later?: string;
				};
			};
		};
	};
	'fieldTypes.list': Record<string, never>;
	'folders.create': {
		data: {
			folders: {
				folder_name: string;
			};
		};
	};
	'folders.list': Record<string, never>;
	'signerGroups.create': {
		data: {
			signing_group_name: string;
			recipients: Array<{
				recipient_name: string;
				recipient_email: string;
			}>;
		};
	};
	'signerGroups.list': {
		data?: {
			page_context: {
				row_count?: number;
				start_index?: number;
				sort_column?: string;
				sort_order?: 'ASC' | 'DESC';
				search_columns?: {
					signing_group_name?: string;
				};
			};
		};
	};
	'signerGroups.listRecipients': {
		signing_group_id: string;
		data?: {
			page_context: {
				row_count?: number;
				start_index?: number;
				sort_column?: string;
				sort_order?: 'ASC' | 'DESC';
				search_columns?: Record<string, ZohoSignJsonValue>;
			};
		};
	};
	'signerGroups.update': {
		signing_group_id: string;
		data: {
			signing_group_name?: string;
			recipients?: Array<{
				recipient_id?: string;
				recipient_name?: string;
				recipient_email?: string;
			}>;
			delete_ids?: Array<string>;
		};
	};
	'templates.create': {
		file: FileInput;
		data: {
			templates: {
				template_name: string;
				expiration_days?: number;
				is_sequential?: boolean;
				email_reminders?: boolean;
				reminder_period?: number;
				actions?: Array<{
					action_type?: string;
					signing_order?: number;
					role?: string;
					verify_recipient?: boolean;
					verification_type?: string;
					verification_code?: string;
					private_notes?: string;
				}>;
			};
		};
	};
	'templates.createEditingLink': {
		template_id: string;
	};
	'templates.delete': {
		/** Template ID which is to be delated. */
		template_id: string;
	};
	'templates.get': {
		/** Template ID of which the details to be fetched. */
		template_id: string;
	};
	'templates.list': {
		data?: {
			page_context: {
				row_count?: number;
				start_index?: number;
				sort_column?: string;
				sort_order?: 'ASC' | 'DESC';
				search_columns?: Record<string, ZohoSignJsonValue>;
			};
		};
	};
	'templates.send': {
		/** Template ID which is to be delated. */
		template_id: string;
		data: {
			templates: {
				actions: Array<{
					action_id?: string;
					action_type?: string;
					role?: string;
					recipient_name?: string;
					recipient_email?: string;
					verify_recipient?: boolean;
				}>;
				notes?: string;
				field_data?: {
					field_text_data?: Record<string, string>;
					field_boolean_data?: Record<string, boolean>;
					field_date_data?: Record<string, string>;
				};
			};
		};
		is_quicksend: boolean;
	};
	'templates.update': {
		/** Template ID which is to be updated. */
		template_id: string;
		data: {
			templates: {
				document_fields?: Array<{
					fields?: {
						text_fields?: Array<{
							field_type_id?: string;
							field_name?: string;
							field_label?: string;
							document_id?: string;
							field_category?: string;
							is_mandatory?: boolean;
							page_no?: number;
							x_coord?: number;
							y_coord?: number;
							abs_height?: number;
							abs_width?: number;
							text_property?: {
								font?: string;
								font_size?: number;
								font_color?: string;
							};
						}>;
					};
					document_id?: string;
				}>;
				actions?: Array<{
					action_id?: string;
					action_type?: string;
					signing_order?: number;
					role?: string;
					recipient_name?: string;
					recipient_email?: string;
					recipient_phonenumber?: string;
					recipient_countrycode?: string;
					is_embedded?: boolean;
					verify_recipient?: boolean;
					verification_type?: string;
					verification_code?: string;
					private_notes?: string;
					fields?: {
						image_fields?: Array<{
							field_type_id?: string;
							field_name?: string;
							field_type_name?: string;
							field_label?: string;
							field_category?: string;
							document_id?: string;
							action_id?: string;
							is_mandatory?: boolean;
							page_no?: number;
							x_coord?: number;
							y_coord?: number;
							abs_height?: number;
							abs_width?: number;
							is_resizable?: boolean;
						}>;
					};
				}>;
			};
		};
	};
	'users.list': {
		data?: {
			page_context: {
				row_count?: number;
				start_index?: number;
				sort_column?: string;
				sort_order?: 'ASC' | 'DESC';
				search_columns?: Record<string, ZohoSignJsonValue>;
			};
		};
	};
};

export type ZohoSignOperationOutputs = {
	'accounts.get': {
		code?: number | null;
		message?: string | null;
		status?: string | null;
		accounts?: Record<string, ZohoSignJsonValue> | null;
	};
	'documentTypes.create': {
		code?: number | null;
		request_types?: Array<{
			request_type_description?: string | null;
			request_type_name?: string | null;
			request_type_id?: (number | string) | null;
		}> | null;
		message?: string | null;
		status?: string | null;
	};
	'documentTypes.list': {
		code?: number | null;
		request_types?: Array<{
			request_type_description?: string | null;
			request_type_name?: string | null;
			request_type_id?: (number | string) | null;
		}> | null;
		message?: string | null;
		status?: string | null;
	};
	'documentTypes.update': {
		code?: number | null;
		request_types?: Array<{
			request_type_description?: string | null;
			request_type_name?: string | null;
			request_type_id?: (number | string) | null;
		}> | null;
		message?: string | null;
		status?: string | null;
	};
	'documents.create': {
		code?: number | null;
		requests?: {
			request_status?: string | null;
			notes?: string | null;
			reminder_period?: number | null;
			owner_id?: string | null;
			description?: string | null;
			request_name?: string | null;
			modified_time?: number | null;
			is_deleted?: boolean | null;
			expiration_days?: number | null;
			is_sequential?: boolean | null;
			owner_first_name?: string | null;
			sign_percentage?: number | null;
			owner_email?: string | null;
			created_time?: number | null;
			email_reminders?: boolean | null;
			document_ids?: Array<{
				image_string?: string | null;
				document_name?: string | null;
				pages?: Array<{
					image_string?: string | null;
					page?: number | null;
					is_thumbanil?: boolean | null;
				}> | null;
				document_size?: number | null;
				document_order?: string | null;
				is_editable?: boolean | null;
				total_pages?: number | null;
				document_id?: string | null;
			}> | null;
			self_sign?: boolean | null;
			in_process?: boolean | null;
			validity?: number | null;
			request_type_name?: string | null;
			request_id?: string | null;
			request_type_id?: string | null;
			owner_last_name?: string | null;
			actions?: Array<{
				verify_recipient?: boolean | null;
				is_bulk?: boolean | null;
				action_id?: string | null;
				action_type?: string | null;
				recipient_email?: string | null;
				signing_order?: number | null;
				send_completed_document?: boolean | null;
				recipient_name?: string | null;
				allow_signing?: boolean | null;
				action_status?: string | null;
			}> | null;
			attachment_size?: number | null;
		} | null;
		message?: string | null;
		status?: string | null;
	};
	'documents.createSendingLink': {
		code?: number | null;
		message?: string | null;
		status?: string | null;
		send_url?: string | null;
	};
	'documents.createSigningLink': {
		code?: number | null;
		message?: string | null;
		status?: string | null;
		sign_url?: string | null;
	};
	'documents.delete': {
		code?: number | null;
		message?: string | null;
		status?: string | null;
	};
	'documents.download': FileOutput;
	'documents.downloadCertificate': FileOutput;
	'documents.downloadFile': FileOutput;
	'documents.extend': {
		code?: number | null;
		message?: string | null;
		status?: string | null;
	};
	'documents.get': {
		code?: number | null;
		requests?: {
			request_status?: string | null;
			notes?: string | null;
			reminder_period?: number | null;
			owner_id?: string | null;
			description?: string | null;
			request_name?: string | null;
			modified_time?: number | null;
			is_deleted?: boolean | null;
			expiration_days?: number | null;
			is_sequential?: boolean | null;
			owner_first_name?: string | null;
			sign_percentage?: number | null;
			owner_email?: string | null;
			created_time?: number | null;
			email_reminders?: boolean | null;
			document_ids?: Array<{
				document_name?: string | null;
				document_size?: number | null;
				document_order?: string | null;
				is_editable?: boolean | null;
				total_pages?: number | null;
				document_id?: string | null;
			}> | null;
			self_sign?: boolean | null;
			in_process?: boolean | null;
			validity?: number | null;
			request_type_name?: string | null;
			request_id?: string | null;
			request_type_id?: string | null;
			owner_last_name?: string | null;
			actions?: Array<{
				verify_recipient?: boolean | null;
				is_bulk?: boolean | null;
				action_id?: string | null;
				action_type?: string | null;
				recipient_email?: string | null;
				signing_order?: number | null;
				send_completed_document?: boolean | null;
				recipient_name?: string | null;
				allow_signing?: boolean | null;
				action_status?: string | null;
			}> | null;
			attachment_size?: number | null;
		} | null;
		message?: string | null;
		status?: string | null;
	};
	'documents.getFieldData': {
		code?: number | null;
		document_form_data?: {
			request_name?: string | null;
			zsdocumentid?: string | null;
			actions?: Array<{
				signed_time?: string | null;
				action_type?: string | null;
				recipient_email?: string | null;
				recipient_name?: string | null;
				fields?: Array<{
					field_label?: string | null;
					field_value?: string | null;
				}> | null;
			}> | null;
		} | null;
		status?: string | null;
	};
	'documents.list': {
		code?: number | null;
		requests?: Array<{
			request_status?: string | null;
			notes?: string | null;
			reminder_period?: number | null;
			owner_id?: string | null;
			description?: string | null;
			request_name?: string | null;
			modified_time?: number | null;
			is_deleted?: boolean | null;
			expiration_days?: number | null;
			is_sequential?: boolean | null;
			owner_first_name?: string | null;
			sign_percentage?: number | null;
			owner_email?: string | null;
			created_time?: number | null;
			email_reminders?: boolean | null;
			document_ids?: Array<{
				document_name?: string | null;
				document_size?: number | null;
				document_order?: string | null;
				is_editable?: boolean | null;
				total_pages?: number | null;
				document_id?: string | null;
			}> | null;
			self_sign?: boolean | null;
			in_process?: boolean | null;
			validity?: number | null;
			request_type_name?: string | null;
			request_id?: string | null;
			request_type_id?: string | null;
			owner_last_name?: string | null;
			actions?: Array<{
				verify_recipient?: boolean | null;
				is_bulk?: boolean | null;
				action_id?: string | null;
				action_type?: string | null;
				recipient_email?: string | null;
				signing_order?: number | null;
				send_completed_document?: boolean | null;
				recipient_name?: string | null;
				allow_signing?: boolean | null;
				action_status?: string | null;
			}> | null;
			attachment_size?: number | null;
		}> | null;
		message?: string | null;
		status?: string | null;
		page_context?: {
			has_more_rows?: boolean | null;
			row_count?: number | null;
			start_index?: number | null;
			total_count?: number | null;
			sort_column?: string | null;
			sort_order?: string | null;
		} | null;
	};
	'documents.markForCorrection': {
		code?: number | null;
		request_status?: string | null;
		message?: string | null;
		status?: string | null;
	};
	'documents.recall': {
		code?: number | null;
		action_time?: number | null;
		message?: string | null;
		status?: string | null;
	};
	'documents.remind': {
		code?: number | null;
		message?: string | null;
		status?: string | null;
	};
	'documents.send': {
		code?: number | null;
		requests?: {
			request_status?: string | null;
			notes?: string | null;
			reminder_period?: number | null;
			owner_id?: string | null;
			description?: string | null;
			request_name?: string | null;
			modified_time?: number | null;
			is_deleted?: boolean | null;
			expiration_days?: number | null;
			is_sequential?: boolean | null;
			owner_first_name?: string | null;
			sign_percentage?: number | null;
			owner_email?: string | null;
			created_time?: number | null;
			email_reminders?: boolean | null;
			document_ids?: Array<{
				image_string?: string | null;
				document_name?: string | null;
				pages?: Array<{
					image_string?: string | null;
					page?: number | null;
					is_thumbanil?: boolean | null;
				}> | null;
				document_size?: number | null;
				document_order?: string | null;
				is_editable?: boolean | null;
				total_pages?: number | null;
				document_id?: string | null;
			}> | null;
			self_sign?: boolean | null;
			in_process?: boolean | null;
			validity?: number | null;
			request_type_name?: string | null;
			request_id?: string | null;
			request_type_id?: string | null;
			owner_last_name?: string | null;
			actions?: Array<{
				verify_recipient?: boolean | null;
				is_bulk?: boolean | null;
				action_id?: string | null;
				action_type?: string | null;
				recipient_email?: string | null;
				signing_order?: number | null;
				send_completed_document?: boolean | null;
				allow_signing?: boolean | null;
				fields?: Array<{
					field_id?: string | null;
					field_type_id?: string | null;
					text_property?: {
						font?: string | null;
						font_size?: number | null;
						font_color?: string | null;
						max_field_length?: number | null;
						is_bold?: boolean | null;
						is_italic?: boolean | null;
						is_read_only?: boolean | null;
					} | null;
					field_category?: string | null;
					field_label?: string | null;
					is_mandatory?: boolean | null;
					page_no?: number | null;
					document_id?: string | null;
					field_name?: string | null;
					abs_width?: number | null;
					action_id?: string | null;
					y_coord?: number | null;
					field_type_name?: string | null;
					x_coord?: number | null;
					abs_height?: number | null;
				}> | null;
				recipient_name?: string | null;
				action_status?: string | null;
			}> | null;
			attachment_size?: number | null;
		} | null;
		message?: string | null;
		status?: string | null;
	};
	'documents.update': {
		code?: number | null;
		requests?: {
			request_status?: string | null;
			notes?: string | null;
			reminder_period?: number | null;
			owner_id?: string | null;
			description?: string | null;
			request_name?: string | null;
			modified_time?: number | null;
			is_deleted?: boolean | null;
			expiration_days?: number | null;
			is_sequential?: boolean | null;
			owner_first_name?: string | null;
			sign_percentage?: number | null;
			owner_email?: string | null;
			created_time?: number | null;
			email_reminders?: boolean | null;
			document_ids?: Array<{
				image_string?: string | null;
				document_name?: string | null;
				pages?: Array<{
					image_string?: string | null;
					page?: number | null;
					is_thumbanil?: boolean | null;
				}> | null;
				document_size?: number | null;
				document_order?: string | null;
				is_editable?: boolean | null;
				total_pages?: number | null;
				document_id?: string | null;
			}> | null;
			self_sign?: boolean | null;
			in_process?: boolean | null;
			validity?: number | null;
			request_type_name?: string | null;
			request_id?: string | null;
			request_type_id?: string | null;
			owner_last_name?: string | null;
			actions?: Array<{
				verify_recipient?: boolean | null;
				is_bulk?: boolean | null;
				action_id?: string | null;
				action_type?: string | null;
				recipient_email?: string | null;
				signing_order?: number | null;
				send_completed_document?: boolean | null;
				recipient_name?: string | null;
				allow_signing?: boolean | null;
				action_status?: string | null;
			}> | null;
			attachment_size?: number | null;
		} | null;
		message?: string | null;
		status?: string | null;
	};
	'fieldTypes.list': {
		field_types?: Array<{
			field_type_id?: (number | string) | null;
			field_category?: string | null;
			is_mandatory?: boolean | null;
			field_type_name?: string | null;
		}> | null;
		code?: number | null;
		message?: string | null;
		status?: string | null;
	};
	'folders.create': {
		code?: number | null;
		folders?: {
			folder_name?: string | null;
			folder_id?: (number | string) | null;
		} | null;
		message?: string | null;
		status?: string | null;
	};
	'folders.list': {
		code?: number | null;
		folders?: Array<{
			folder_name?: string | null;
			folder_id?: (number | string) | null;
		}> | null;
		message?: string | null;
		status?: string | null;
	};
	'signerGroups.create': {
		code?: number | null;
		message?: string | null;
		status?: string | null;
		signing_groups?: {
			signing_group_id?: string | null;
			signing_group_name?: string | null;
			signing_group_count?: number | null;
			recipients?: Array<{
				recipient_name?: string | null;
				recipient_email?: string | null;
			}> | null;
		} | null;
	};
	'signerGroups.list': {
		code?: number | null;
		message?: string | null;
		status?: string | null;
		signing_groups?: Array<{
			signing_group_id?: string | null;
			signing_group_name?: string | null;
			signing_group_count?: number | null;
			recipients?: Array<{
				recipient_name?: string | null;
				recipient_email?: string | null;
			}> | null;
		}> | null;
		page_context?: {
			has_more_rows?: boolean | null;
			row_count?: number | null;
			start_index?: number | null;
			total_count?: number | null;
			sort_column?: string | null;
			sort_order?: string | null;
		} | null;
	};
	'signerGroups.listRecipients': {
		code?: number | null;
		message?: string | null;
		status?: string | null;
		recipients?: Array<{
			recipient_name?: string | null;
			recipient_email?: string | null;
		}> | null;
		page_context?: {
			has_more_rows?: boolean | null;
			row_count?: number | null;
			start_index?: number | null;
			total_count?: number | null;
			sort_column?: string | null;
			sort_order?: string | null;
		} | null;
	};
	'signerGroups.update': {
		code?: number | null;
		message?: string | null;
		status?: string | null;
		signing_groups?: {
			signing_group_id?: string | null;
			signing_group_name?: string | null;
			signing_group_count?: number | null;
			recipients?: Array<{
				recipient_name?: string | null;
				recipient_email?: string | null;
			}> | null;
		} | null;
	};
	'templates.create': {
		code?: number | null;
		templates?: {
			owner_email?: string | null;
			created_time?: number | null;
			email_reminders?: boolean | null;
			document_ids?: Array<{
				image_string?: string | null;
				document_name?: string | null;
				pages?: Array<{
					image_string?: string | null;
					page?: number | null;
					is_thumbanil?: boolean | null;
				}> | null;
				document_size?: number | null;
				document_order?: string | null;
				is_editable?: boolean | null;
				total_pages?: number | null;
				document_id?: string | null;
			}> | null;
			notes?: string | null;
			reminder_period?: number | null;
			owner_id?: string | null;
			description?: string | null;
			template_name?: string | null;
			modified_time?: number | null;
			is_deleted?: boolean | null;
			expiration_days?: number | null;
			is_sequential?: boolean | null;
			template_id?: string | null;
			validity?: number | null;
			request_type_name?: string | null;
			owner_first_name?: string | null;
			request_type_id?: string | null;
			owner_last_name?: string | null;
			actions?: Array<{
				is_host?: boolean | null;
				verify_recipient?: boolean | null;
				role?: string | null;
				action_id?: string | null;
				action_type?: string | null;
				private_notes?: string | null;
				signing_order?: number | null;
			}> | null;
		} | null;
		message?: string | null;
		status?: string | null;
	};
	'templates.createEditingLink': {
		code?: number | null;
		message?: string | null;
		status?: string | null;
		send_url?: string | null;
	};
	'templates.delete': {
		code?: number | null;
		message?: string | null;
		status?: string | null;
	};
	'templates.get': {
		code?: number | null;
		templates?: {
			owner_email?: string | null;
			created_time?: number | null;
			email_reminders?: boolean | null;
			document_ids?: Array<{
				image_string?: string | null;
				document_name?: string | null;
				pages?: Array<{
					image_string?: string | null;
					page?: number | null;
					is_thumbanil?: boolean | null;
				}> | null;
				document_size?: number | null;
				document_order?: string | null;
				is_editable?: boolean | null;
				total_pages?: number | null;
				document_id?: string | null;
			}> | null;
			notes?: string | null;
			reminder_period?: number | null;
			owner_id?: string | null;
			document_fields?: Array<{
				document_id?: string | null;
				fields?: Array<{
					field_id?: string | null;
					field_type_id?: string | null;
					text_property?: {
						font?: string | null;
						font_size?: number | null;
						font_color?: string | null;
						max_field_length?: number | null;
						is_bold?: boolean | null;
						is_italic?: boolean | null;
						is_read_only?: boolean | null;
					} | null;
					field_category?: string | null;
					field_label?: string | null;
					is_mandatory?: boolean | null;
					page_no?: number | null;
					document_id?: string | null;
					field_name?: string | null;
					abs_width?: number | null;
					action_id?: string | null;
					y_coord?: number | null;
					field_type_name?: string | null;
					x_coord?: number | null;
					abs_height?: number | null;
				}> | null;
			}> | null;
			description?: string | null;
			template_name?: string | null;
			modified_time?: number | null;
			is_deleted?: boolean | null;
			expiration_days?: number | null;
			is_sequential?: boolean | null;
			template_id?: string | null;
			validity?: number | null;
			request_type_name?: string | null;
			owner_first_name?: string | null;
			request_type_id?: string | null;
			owner_last_name?: string | null;
			actions?: Array<{
				is_host?: boolean | null;
				verify_recipient?: boolean | null;
				role?: string | null;
				recipient_email?: string | null;
				action_id?: string | null;
				action_type?: string | null;
				private_notes?: string | null;
				signing_order?: number | null;
				recipient_name?: string | null;
				fields?: Array<{
					field_id?: string | null;
					field_type_id?: string | null;
					field_category?: string | null;
					field_label?: string | null;
					is_mandatory?: boolean | null;
					page_no?: number | null;
					document_id?: string | null;
					field_name?: string | null;
					abs_width?: number | null;
					action_id?: string | null;
					y_coord?: number | null;
					field_type_name?: string | null;
					x_coord?: number | null;
					abs_height?: number | null;
				}> | null;
			}> | null;
		} | null;
		message?: string | null;
		status?: string | null;
	};
	'templates.list': {
		code?: number | null;
		templates?: Array<{
			owner_email?: string | null;
			created_time?: number | null;
			email_reminders?: boolean | null;
			document_ids?: Array<{
				document_name?: string | null;
				document_size?: number | null;
				document_order?: string | null;
				is_editable?: boolean | null;
				total_pages?: number | null;
				document_id?: string | null;
			}> | null;
			notes?: string | null;
			reminder_period?: number | null;
			owner_id?: string | null;
			description?: string | null;
			template_name?: string | null;
			modified_time?: number | null;
			is_deleted?: boolean | null;
			expiration_days?: number | null;
			is_sequential?: boolean | null;
			template_id?: string | null;
			validity?: number | null;
			request_type_name?: string | null;
			owner_first_name?: string | null;
			request_type_id?: string | null;
			owner_last_name?: string | null;
			actions?: Array<{
				is_host?: boolean | null;
				verify_recipient?: boolean | null;
				role?: string | null;
				action_id?: string | null;
				action_type?: string | null;
				private_notes?: string | null;
				signing_order?: number | null;
			}> | null;
		}> | null;
		message?: string | null;
		status?: string | null;
		page_context?: {
			has_more_rows?: boolean | null;
			row_count?: number | null;
			start_index?: number | null;
			total_count?: number | null;
			sort_column?: string | null;
			sort_order?: string | null;
		} | null;
	};
	'templates.send': {
		code?: number | null;
		message?: string | null;
		status?: string | null;
		requests?: {
			request_status?: string | null;
			notes?: string | null;
			reminder_period?: number | null;
			owner_id?: string | null;
			description?: string | null;
			request_name?: string | null;
			modified_time?: number | null;
			is_deleted?: boolean | null;
			expiration_days?: number | null;
			is_sequential?: boolean | null;
			owner_first_name?: string | null;
			sign_percentage?: number | null;
			owner_email?: string | null;
			created_time?: number | null;
			email_reminders?: boolean | null;
			document_ids?: Array<{
				document_name?: string | null;
				document_size?: number | null;
				document_order?: string | null;
				is_editable?: boolean | null;
				total_pages?: number | null;
				document_id?: string | null;
				pages?: Array<{
					image_string?: string | null;
					page?: number | null;
					is_thumbnail?: boolean | null;
				}> | null;
			}> | null;
			self_sign?: boolean | null;
			in_process?: boolean | null;
			validity?: number | null;
			request_type_name?: string | null;
			request_id?: string | null;
			request_type_id?: string | null;
			owner_last_name?: string | null;
			actions?: Array<{
				verify_recipient?: boolean | null;
				is_bulk?: boolean | null;
				action_id?: string | null;
				action_type?: string | null;
				recipient_email?: string | null;
				signing_order?: number | null;
				send_completed_document?: boolean | null;
				recipient_name?: string | null;
				allow_signing?: boolean | null;
				action_status?: string | null;
				fields?: Array<{
					field_id?: string | null;
					field_name?: string | null;
					field_category?: string | null;
					field_label?: string | null;
					document_id?: string | null;
					action_id?: string | null;
					page_no?: number | null;
					is_mandatory?: boolean | null;
				}> | null;
			}> | null;
			expire_by?: number | null;
			attachment_size?: number | null;
		} | null;
	};
	'templates.update': {
		code?: number | null;
		templates?: {
			owner_email?: string | null;
			created_time?: number | null;
			email_reminders?: boolean | null;
			document_ids?: Array<{
				image_string?: string | null;
				document_name?: string | null;
				pages?: Array<{
					image_string?: string | null;
					page?: number | null;
					is_thumbanil?: boolean | null;
				}> | null;
				document_size?: number | null;
				document_order?: string | null;
				is_editable?: boolean | null;
				total_pages?: number | null;
				document_id?: string | null;
			}> | null;
			notes?: string | null;
			reminder_period?: number | null;
			owner_id?: string | null;
			document_fields?: Array<{
				document_id?: string | null;
				fields?: Array<{
					field_id?: string | null;
					field_type_id?: string | null;
					text_property?: {
						font?: string | null;
						font_size?: number | null;
						font_color?: string | null;
						max_field_length?: number | null;
						is_bold?: boolean | null;
						is_italic?: boolean | null;
						is_read_only?: boolean | null;
					} | null;
					field_category?: string | null;
					field_label?: string | null;
					is_mandatory?: boolean | null;
					page_no?: number | null;
					document_id?: string | null;
					field_name?: string | null;
					abs_width?: number | null;
					action_id?: string | null;
					y_coord?: number | null;
					field_type_name?: string | null;
					x_coord?: number | null;
					abs_height?: number | null;
				}> | null;
			}> | null;
			description?: string | null;
			template_name?: string | null;
			modified_time?: number | null;
			is_deleted?: boolean | null;
			expiration_days?: number | null;
			is_sequential?: boolean | null;
			template_id?: string | null;
			validity?: number | null;
			request_type_name?: string | null;
			owner_first_name?: string | null;
			request_type_id?: string | null;
			owner_last_name?: string | null;
			actions?: Array<{
				is_host?: boolean | null;
				verify_recipient?: boolean | null;
				role?: string | null;
				recipient_email?: string | null;
				action_id?: string | null;
				action_type?: string | null;
				private_notes?: string | null;
				signing_order?: number | null;
				recipient_name?: string | null;
				fields?: Array<{
					field_id?: string | null;
					field_type_id?: string | null;
					field_category?: string | null;
					field_label?: string | null;
					is_mandatory?: boolean | null;
					page_no?: number | null;
					document_id?: string | null;
					field_name?: string | null;
					abs_width?: number | null;
					action_id?: string | null;
					y_coord?: number | null;
					field_type_name?: string | null;
					x_coord?: number | null;
					abs_height?: number | null;
				}> | null;
			}> | null;
		} | null;
		message?: string | null;
		status?: string | null;
	};
	'users.list': {
		code?: number | null;
		message?: string | null;
		status?: string | null;
		users?: Array<Record<string, ZohoSignJsonValue>> | null;
		page_context?: {
			has_more_rows?: boolean | null;
			row_count?: number | null;
			start_index?: number | null;
			total_count?: number | null;
			sort_column?: string | null;
			sort_order?: string | null;
		} | null;
	};
};
