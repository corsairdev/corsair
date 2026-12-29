// Official REST and OData success examples, with signed download URLs omitted.
export const examples = {
	'forms.list': [
		{
			Id: '1',
			Name: 'My Form',
			InternalName: 'MyForm',
		},
		{
			Id: '2',
			Name: 'My Form 2',
			InternalName: 'MyForm2',
		},
	],
	'documents.get': {
		Id: 'F-qvN$8d9elW8TG$skAIF29B',
		Name: 'MyForm - 1.pdf',
		ContentType: 'application/pdf',
		Size: 25768,
		Content:
			'iVBORw0KGgoAAAANSUhEUgAAAJwAAACcCAYAAACKuMJNAAAACXBIWXMAACxLAAAsSwGlPZapAAASUVORK5CYII=',
	},
	'files.upload': {
		Id: 'F-qvN$8d9elW8TG$skAIF29B',
		Name: 'MyForm - 1.pdf',
		ContentType: 'application/pdf',
		Size: 25768,
	},
	'files.get': {
		Id: 'F-qvN$8d9elW8TG$skAIF29B',
		Name: 'MyForm - 1.pdf',
		ContentType: 'application/pdf',
		Size: 25768,
		Content:
			'iVBORw0KGgoAAAANSUhEUgAAAJwAAACcCAYAAACKuMJNAAAACXBIWXMAACxLAAAsSwGlPZapAAASUVORK5CYII=',
	},
	'forms.setAvailability': {
		AvailabilityStart: '2020-01-01T00:00:00Z',
		AvailabilityEnd: '2050-01-01T00:00:00Z',
		NotAvailableMessage: 'This form is no longer available.',
	},
	'odata.listForms': {
		'@odata.context': 'https://cognitoforms.com/api/odata/$metadata#Forms',
		value: [
			{
				'@odata.id': 'https://cognitoforms.com/api/odata/Forms(1)',
				Id: 1,
				Name: 'My Form',
				InternalName: 'MyForm',
			},
			{
				'@odata.id': 'https://cognitoforms.com/api/odata/Forms(2)',
				Id: 2,
				Name: 'My Form 2',
				InternalName: 'My Form 2',
			},
		],
	},
	'odata.getForm': {
		'@odata.context':
			'https://cognitoforms.com/api/odata/$metadata#Forms/$entity',
		'@odata.id': 'https://cognitoforms.com/api/odata/Forms(1)',
		Id: 1,
		Name: 'My Form',
		InternalName: 'MyForm',
	},
	'odata.listEntries': {
		'@odata.context':
			'https://cognitoforms.com/api/odata/Forms(1)/Views(1)/$metadata#Entries',
		value: [
			{
				'@odata.id':
					'https://cognitoforms.com/api/odata/Forms(1)/Views(1)/Entries(1)',
				Id: 1,
				TextboxField: 'Textbox no.1',
				NumberField: 3,
			},
			{
				'@odata.id':
					'https://cognitoforms.com/api/odata/Forms(1)/Views(1)/Entries(2)',
				Id: 2,
				TextboxField: 'Textbox no.2',
				NumberField: 8,
			},
		],
	},
};
