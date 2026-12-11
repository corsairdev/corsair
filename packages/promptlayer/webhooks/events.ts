export const eventDescriptions = {
	prompt_template_version_created:
		'When a new version of a prompt template is created.',
	prompt_template_name_changed: "When a prompt template's name is changed.",
	prompt_template_deleted: 'When a prompt template is deleted.',
	prompt_template_label_created:
		'When a new release label for a prompt template is created.',
	prompt_template_label_deleted:
		'When a release label for a prompt template is deleted.',
	prompt_template_label_moved:
		'When a release label is moved between prompt template versions.',
	prompt_template_label_change_requested:
		'When a change to a protected release label is requested and requires approval.',
	prompt_template_label_change_approved:
		'When a pending change to a protected release label is approved.',
	prompt_template_label_change_denied:
		'When a pending change to a protected release label is denied.',
	prompt_template_updated:
		'When a snippet imported in a prompt template is updated.',
	agent_run_finished: 'When an agent (workflow) run is completed.',
	report_finished: 'When a evaluation report is completed.',
	dataset_version_created_by_file:
		'When a dataset version is successfully created from a file upload.',
	dataset_version_created_by_file_failed:
		'When file processing fails for a draft dataset.',
	dataset_version_created_from_filter_params:
		'When a dataset version is created from filter parameters.',
	table_sheet_created_from_file: 'When a Table sheet file import succeeds.',
	table_sheet_created_from_file_failed: 'When a Table sheet file import fails.',
	table_sheet_created_from_request_history:
		'When a Table sheet request history import succeeds.',
	table_sheet_created_from_request_history_failed:
		'When a Table sheet request history import fails.',
	skill_collection_files_changed:
		'When a Skill Collection is created, a new version is saved, a collection is deleted, or a version is restored.',
} as const;
