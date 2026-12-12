// Generated from EagleDoc's OpenAPI spec (https://www.eagle-doc.com/en/documentation/,
// fetched 2026-12-12); eagledoc-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every declared field optional and nullable. Zod preserves additional
// response fields at runtime. Regenerate rather than edit.

import type { FileInput } from 'corsair/http';

export type EagleDocJsonValue =
	| null
	| boolean
	| number
	| string
	| EagleDocJsonValue[]
	| { [key: string]: EagleDocJsonValue | undefined };

export const EAGLEDOC_OPERATION_IDS = [
	'businessKeys.list',
	'businessKeys.rename',
	'businessKeys.revoke',
	'businessUsage.getBreakdown',
	'businessUsage.getCurrent',
	'businessUsage.listMonths',
	'businessUsage.listRequests',
	'businesses.list',
	'clients.create',
	'clients.delete',
	'clients.list',
	'clients.update',
	'documents.classify',
	'documents.extract',
	'documents.extractSignatures',
	'documents.extractWithConfidence',
	'documents.split',
	'finance.extract',
	'invoices.extract',
	'invoices.extractBase64',
	'learning.addInstructions',
	'learning.submitCorrection',
	'receipts.extract',
	'tasks.delete',
	'tasks.get',
	'tasks.startDocuments',
	'tasks.startFinance',
	'usage.getCurrent',
	'usage.listMonths',
	'usage.listRequests',
] as const;

export type EagleDocOperationId = (typeof EAGLEDOC_OPERATION_IDS)[number];

export type EagleDocOperationInputs = {
	'businessKeys.list': {
		businessId: string;
	};
	'businessKeys.rename': {
		businessId: string;
		keyId: string;
		name: string;
	};
	'businessKeys.revoke': {
		businessId: string;
		keyId: string;
	};
	'businessUsage.getBreakdown': {
		businessId: string;
		period?: string;
	};
	'businessUsage.getCurrent': {
		businessId: string;
	};
	'businessUsage.listMonths': {
		businessId: string;
	};
	'businessUsage.listRequests': {
		businessId: string;
		/** Return requests for one client within the selected business. */
		subBusinessId?: string;
	};
	'businesses.list': Record<string, never>;
	'clients.create': {
		businessId: string;
		name: string;
		description?: string;
		externalClientRef?: string;
	};
	'clients.delete': {
		businessId: string;
		subBusinessId: string;
	};
	'clients.list': {
		businessId: string;
	};
	'clients.update': {
		businessId: string;
		subBusinessId: string;
		name?: string;
		description?: string;
		externalClientRef?: string;
	};
	'documents.classify': {
		privacy?: boolean;
		subBusinessRef?: string;
		subBusinessId?: string;
		file: Array<FileInput>;
	};
	'documents.extract': {
		privacy?: boolean;
		saveResult?: boolean;
		configId?: string;
		docType?:
			| 'BankStatement'
			| 'TravelTicket'
			| 'Passport'
			| 'BusinessCard'
			| 'EmployeeIDCard'
			| 'StudentIDCard'
			| 'DrivingLicense'
			| 'BirthCertificate'
			| 'DeliverySheet'
			| 'Resume';
		subBusinessRef?: string;
		subBusinessId?: string;
		file: Array<FileInput>;
	};
	'documents.extractSignatures': {
		subBusinessRef?: string;
		subBusinessId?: string;
		file: Array<FileInput>;
	};
	'documents.extractWithConfidence': {
		privacy?: boolean;
		saveResult?: boolean;
		configId?: string;
		docType?:
			| 'BankStatement'
			| 'TravelTicket'
			| 'Passport'
			| 'BusinessCard'
			| 'EmployeeIDCard'
			| 'StudentIDCard'
			| 'DrivingLicense'
			| 'BirthCertificate'
			| 'DeliverySheet'
			| 'Resume';
		subBusinessRef?: string;
		subBusinessId?: string;
		file: Array<FileInput>;
	};
	'documents.split': {
		subBusinessRef?: string;
		subBusinessId?: string;
		file: Array<FileInput>;
	};
	'finance.extract': {
		privacy?: boolean;
		polygon?: boolean;
		fullText?: boolean;
		signature?: boolean;
		subBusinessRef?: string;
		subBusinessId?: string;
		file: Array<FileInput>;
	};
	'invoices.extract': {
		privacy?: boolean;
		polygon?: boolean;
		fullText?: boolean;
		signature?: boolean;
		subBusinessRef?: string;
		subBusinessId?: string;
		file: Array<FileInput>;
	};
	'invoices.extractBase64': {
		privacy?: boolean;
		polygon?: boolean;
		fullText?: boolean;
		subBusinessRef?: string;
		subBusinessId?: string;
		base64: string;
	};
	'learning.addInstructions': {
		instructions: string;
		overwrite?: boolean;
		subBusinessRef?: string;
		subBusinessId?: string;
		corrected: FileInput;
	};
	'learning.submitCorrection': {
		subBusinessRef?: string;
		subBusinessId?: string;
		file: Array<FileInput>;
		original: FileInput;
		corrected: FileInput;
	};
	'receipts.extract': {
		privacy?: boolean;
		polygon?: boolean;
		fullText?: boolean;
		speed?: boolean;
		subBusinessRef?: string;
		subBusinessId?: string;
		file: Array<FileInput>;
	};
	'tasks.delete': {
		taskId: string;
		subBusinessRef?: string;
		subBusinessId?: string;
	};
	'tasks.get': {
		taskId: string;
		subBusinessRef?: string;
		subBusinessId?: string;
	};
	'tasks.startDocuments': {
		privacy?: boolean;
		docType?:
			| 'BankStatement'
			| 'TravelTicket'
			| 'Passport'
			| 'BusinessCard'
			| 'EmployeeIDCard'
			| 'StudentIDCard'
			| 'DrivingLicense'
			| 'BirthCertificate'
			| 'DeliverySheet'
			| 'Resume';
		configId?: string;
		subBusinessRef?: string;
		subBusinessId?: string;
		file: Array<FileInput>;
	};
	'tasks.startFinance': {
		privacy?: boolean;
		polygon?: boolean;
		fullText?: boolean;
		docType?: 'Invoice' | 'Receipt';
		subBusinessRef?: string;
		subBusinessId?: string;
		file: Array<FileInput>;
	};
	'usage.getCurrent': Record<string, never>;
	'usage.listMonths': Record<string, never>;
	'usage.listRequests': Record<string, never>;
};

export type EagleDocOperationOutputs = {
	'businessKeys.list': Array<{
		id?: string | null;
		name?: string | null;
		enabled?: boolean | null;
		createdAt?: string | null;
		lastUsedAt?: string | null;
	}>;
	'businessKeys.rename': {
		id?: string | null;
		name?: string | null;
		enabled?: boolean | null;
		createdAt?: string | null;
		lastUsedAt?: string | null;
	};
	'businessKeys.revoke': {
		message?: string | null;
		messageCode?: number | null;
	};
	'businessUsage.getBreakdown': Array<{
		subBusinessId?: string | null;
		subBusinessName?: string | null;
		externalClientRef?: string | null;
		pages?: number | null;
		pageCredits?: number | null;
		requests?: number | null;
	}>;
	'businessUsage.getCurrent': {
		currentMonth?: string | null;
		contractQuota?: number | null;
		quotaUsed?: number | null;
		overUsageAllowed?: boolean | null;
		hardLimit?: number | null;
		overUsage?: number | null;
		pricePerPageOverUsage?: number | null;
		overUsageCost?: number | null;
	};
	'businessUsage.listMonths': Array<{
		quotaUsed?: number | null;
		quotaDate?: string | null;
		additionalInfo?: {
			PricePerPageOverUsage?: number | null;
			ContractQuota?: number | null;
		} | null;
	}>;
	'businessUsage.listRequests': Array<{
		pages?: number | null;
		time?: string | null;
		timeRequested?: string | null;
	}>;
	'businesses.list': Array<{
		id?: string | null;
		name?: string | null;
		description?: string | null;
		myRole?: string | null;
		externalClientRef?: string | null;
		billingMode?: string | null;
		parentBusinessId?: string | null;
		wrapsPersonalAccount?: boolean | null;
		createdAt?: string | null;
		updatedAt?: string | null;
	}>;
	'clients.create': {
		id?: string | null;
		name?: string | null;
		description?: string | null;
		myRole?: string | null;
		externalClientRef?: string | null;
		billingMode?: string | null;
		parentBusinessId?: string | null;
		wrapsPersonalAccount?: boolean | null;
		createdAt?: string | null;
		updatedAt?: string | null;
	};
	'clients.delete': {
		message?: string | null;
		messageCode?: number | null;
	};
	'clients.list': Array<{
		id?: string | null;
		name?: string | null;
		description?: string | null;
		myRole?: string | null;
		externalClientRef?: string | null;
		billingMode?: string | null;
		parentBusinessId?: string | null;
		wrapsPersonalAccount?: boolean | null;
		createdAt?: string | null;
		updatedAt?: string | null;
	}>;
	'clients.update': {
		id?: string | null;
		name?: string | null;
		description?: string | null;
		myRole?: string | null;
		externalClientRef?: string | null;
		billingMode?: string | null;
		parentBusinessId?: string | null;
		wrapsPersonalAccount?: boolean | null;
		createdAt?: string | null;
		updatedAt?: string | null;
	};
	'documents.classify': {
		DocType?: string | null;
		NumberOfPages?: number | null;
		FileHash?: string | null;
		Duration?: number | null;
		Version?: string | null;
	};
	'documents.extract': {
		docType?: string | null;
		general?: {
			BankName?: string | null;
			AccountHolderName?: string | null;
			AccountNumber?: string | null;
			StatementPeriod?: string | null;
			OpeningBalance?: string | null;
			ClosingBalance?: string | null;
			TotalDeposits?: string | null;
			TotalWithdrawals?: string | null;
			BranchAddress?: string | null;
			BranchCode?: string | null;
			IFSCCode?: string | null;
			MICRCode?: string | null;
			SWIFTCode?: string | null;
			Currency?: string | null;
			AccountType?: string | null;
			InterestEarned?: string | null;
			FeesCharged?: string | null;
			MinimumBalanceRequired?: string | null;
			AccountStatus?: string | null;
		} | null;
		lists?: {
			TransactionList?: Array<{
				TransactionAmount?: string | null;
				TransactionType?: string | null;
				TransactionDescription?: string | null;
				TransactionDate?: string | null;
			}> | null;
		} | null;
		verification?: {
			NonDuplication?: {
				flagValid?: boolean | null;
				message?: string | null;
			} | null;
		} | null;
		processingInfo?: {
			Language?: string | null;
			Version?: string | null;
			FileHash?: string | null;
			Duration?: string | null;
			NumberOfPages?: string | null;
			DocType?: string | null;
			DocConfigId?: string | null;
		} | null;
	};
	'documents.extractSignatures': {
		signatures?: Array<{
			image?: string | null;
			binary?: string | null;
			boundingBox?: Array<number> | null;
			page?: number | null;
			confidence?: number | null;
			signatureColor?: Array<number> | null;
			numberOfSignaturesExpected?: number | null;
			hasVisibleBoxSurrounding?: boolean | null;
			hasSignatureLabelsNearby?: boolean | null;
		}> | null;
		fileHash?: string | null;
		version?: string | null;
		numberOfPages?: number | null;
	};
	'documents.extractWithConfidence': {
		docType?: string | null;
		general?: {
			DeliveryNoteNumber?: {
				value?: string | null;
				confidence?: string | null;
				ocrConfidence?: number | null;
				page?: number | null;
				polygon?: {
					p1?: Array<number> | null;
					p2?: Array<number> | null;
					p3?: Array<number> | null;
					p4?: Array<number> | null;
				} | null;
				agentRounds?: Array<EagleDocJsonValue> | null;
			} | null;
			DeliveryDate?: {
				value?: string | null;
				confidence?: string | null;
				ocrConfidence?: number | null;
				page?: number | null;
				polygon?: {
					p1?: Array<number> | null;
					p2?: Array<number> | null;
					p3?: Array<number> | null;
					p4?: Array<number> | null;
				} | null;
				agentRounds?: Array<EagleDocJsonValue> | null;
			} | null;
		} | null;
		lists?: {
			ProductList?: Array<{
				ProductName?: {
					value?: string | null;
					confidence?: string | null;
					ocrConfidence?: number | null;
					page?: number | null;
					polygon?: {
						p1?: Array<number> | null;
						p2?: Array<number> | null;
						p3?: Array<number> | null;
						p4?: Array<number> | null;
					} | null;
					agentRounds?: Array<EagleDocJsonValue> | null;
				} | null;
				Quantity?: {
					value?: string | null;
					confidence?: string | null;
					ocrConfidence?: number | null;
					page?: number | null;
					polygon?: {
						p1?: Array<number> | null;
						p2?: Array<number> | null;
						p3?: Array<number> | null;
						p4?: Array<number> | null;
					} | null;
					agentRounds?: Array<EagleDocJsonValue> | null;
				} | null;
			}> | null;
		} | null;
		verification?: {
			NonDuplication?: {
				flagValid?: boolean | null;
				message?: string | null;
			} | null;
		} | null;
		fullText?: Array<string> | null;
		processingInfo?: {
			Language?: string | null;
			Version?: string | null;
			FileHash?: string | null;
			Duration?: string | null;
			NumberOfPages?: string | null;
			DocType?: string | null;
			DocConfigId?: string | null;
			AgenticLoopCount?: number | null;
			SignatureDetectionEnabled?: boolean | null;
		} | null;
	};
	'documents.split': {
		splits?: Array<Array<number>> | null;
		meta?: {
			emptyPages?: Array<number> | null;
		} | null;
	};
	'finance.extract': {
		docType?: string | null;
		fullText?: Array<Array<string>> | null;
		messages?: Array<string> | null;
		general?: Record<
			string,
			{
				value?: EagleDocJsonValue | null;
				page?: number | null;
				confidence?: number | null;
				polygon?: EagleDocJsonValue | null;
			}
		> | null;
		productItems?: Array<
			Record<
				string,
				{
					value?: EagleDocJsonValue | null;
					page?: number | null;
					confidence?: number | null;
					polygon?: EagleDocJsonValue | null;
				}
			>
		> | null;
		taxes?: Array<
			Record<
				string,
				{
					value?: EagleDocJsonValue | null;
					page?: number | null;
					confidence?: number | null;
					polygon?: EagleDocJsonValue | null;
				}
			>
		> | null;
		payments?: Array<
			Record<
				string,
				{
					value?: EagleDocJsonValue | null;
					page?: number | null;
					confidence?: number | null;
					polygon?: EagleDocJsonValue | null;
				}
			>
		> | null;
		paymentBanks?: Array<
			Record<
				string,
				{
					value?: EagleDocJsonValue | null;
					page?: number | null;
					confidence?: number | null;
					polygon?: EagleDocJsonValue | null;
				}
			>
		> | null;
		languages?: Array<string> | null;
		mainLanguage?: string | null;
		fileHash?: string | null;
		numberOfPages?: number | null;
	};
	'invoices.extract': {
		docType?: string | null;
		fullText?: Array<Array<string>> | null;
		messages?: Array<string> | null;
		general?: Record<
			string,
			{
				value?: EagleDocJsonValue | null;
				page?: number | null;
				confidence?: number | null;
				polygon?: EagleDocJsonValue | null;
			}
		> | null;
		productItems?: Array<
			Record<
				string,
				{
					value?: EagleDocJsonValue | null;
					page?: number | null;
					confidence?: number | null;
					polygon?: EagleDocJsonValue | null;
				}
			>
		> | null;
		taxes?: Array<
			Record<
				string,
				{
					value?: EagleDocJsonValue | null;
					page?: number | null;
					confidence?: number | null;
					polygon?: EagleDocJsonValue | null;
				}
			>
		> | null;
		payments?: Array<
			Record<
				string,
				{
					value?: EagleDocJsonValue | null;
					page?: number | null;
					confidence?: number | null;
					polygon?: EagleDocJsonValue | null;
				}
			>
		> | null;
		paymentBanks?: Array<
			Record<
				string,
				{
					value?: EagleDocJsonValue | null;
					page?: number | null;
					confidence?: number | null;
					polygon?: EagleDocJsonValue | null;
				}
			>
		> | null;
		languages?: Array<string> | null;
		mainLanguage?: string | null;
		fileHash?: string | null;
		numberOfPages?: number | null;
	};
	'invoices.extractBase64': {
		docType?: string | null;
		fullText?: Array<Array<string>> | null;
		general?: Record<
			string,
			{
				value?: EagleDocJsonValue | null;
				page?: number | null;
				confidence?: number | null;
				polygon?: EagleDocJsonValue | null;
			}
		> | null;
		productItems?: Array<
			Record<
				string,
				{
					value?: EagleDocJsonValue | null;
					page?: number | null;
					confidence?: number | null;
					polygon?: EagleDocJsonValue | null;
				}
			>
		> | null;
		taxes?: Array<
			Record<
				string,
				{
					value?: EagleDocJsonValue | null;
					page?: number | null;
					confidence?: number | null;
					polygon?: EagleDocJsonValue | null;
				}
			>
		> | null;
		payments?: Array<
			Record<
				string,
				{
					value?: EagleDocJsonValue | null;
					page?: number | null;
					confidence?: number | null;
					polygon?: EagleDocJsonValue | null;
				}
			>
		> | null;
		paymentBanks?: Array<
			Record<
				string,
				{
					value?: EagleDocJsonValue | null;
					page?: number | null;
					confidence?: number | null;
					polygon?: EagleDocJsonValue | null;
				}
			>
		> | null;
		languages?: Array<string> | null;
		mainLanguage?: string | null;
		fileHash?: string | null;
		numberOfPages?: number | null;
	};
	'learning.addInstructions': {
		message?: string | null;
		messageCode?: number | null;
	};
	'learning.submitCorrection': {
		message?: string | null;
		messageCode?: number | null;
	};
	'receipts.extract': {
		general?: {
			ShopName?: {
				value?: string | null;
				polygon?: {
					p1?: {
						x?: number | null;
						y?: number | null;
					} | null;
					p2?: {
						x?: number | null;
						y?: number | null;
					} | null;
					p3?: {
						x?: number | null;
						y?: number | null;
					} | null;
					p4?: {
						x?: number | null;
						y?: number | null;
					} | null;
				} | null;
				page?: number | null;
			} | null;
			ShopStreet?: {
				value?: string | null;
				polygon?: {
					p1?: {
						x?: number | null;
						y?: number | null;
					} | null;
					p2?: {
						x?: number | null;
						y?: number | null;
					} | null;
					p3?: {
						x?: number | null;
						y?: number | null;
					} | null;
					p4?: {
						x?: number | null;
						y?: number | null;
					} | null;
				} | null;
				page?: number | null;
			} | null;
			ShopCity?: {
				value?: string | null;
				polygon?: {
					p1?: {
						x?: number | null;
						y?: number | null;
					} | null;
					p2?: {
						x?: number | null;
						y?: number | null;
					} | null;
					p3?: {
						x?: number | null;
						y?: number | null;
					} | null;
					p4?: {
						x?: number | null;
						y?: number | null;
					} | null;
				} | null;
				page?: number | null;
			} | null;
			ShopZip?: {
				value?: string | null;
				polygon?: {
					p1?: {
						x?: number | null;
						y?: number | null;
					} | null;
					p2?: {
						x?: number | null;
						y?: number | null;
					} | null;
					p3?: {
						x?: number | null;
						y?: number | null;
					} | null;
					p4?: {
						x?: number | null;
						y?: number | null;
					} | null;
				} | null;
				page?: number | null;
			} | null;
			ShopTel?: {
				value?: string | null;
				polygon?: {
					p1?: {
						x?: number | null;
						y?: number | null;
					} | null;
					p2?: {
						x?: number | null;
						y?: number | null;
					} | null;
					p3?: {
						x?: number | null;
						y?: number | null;
					} | null;
					p4?: {
						x?: number | null;
						y?: number | null;
					} | null;
				} | null;
				page?: number | null;
			} | null;
			ShopEmail?: {
				value?: string | null;
				polygon?: {
					p1?: {
						x?: number | null;
						y?: number | null;
					} | null;
					p2?: {
						x?: number | null;
						y?: number | null;
					} | null;
					p3?: {
						x?: number | null;
						y?: number | null;
					} | null;
					p4?: {
						x?: number | null;
						y?: number | null;
					} | null;
				} | null;
				page?: number | null;
			} | null;
			Date?: {
				value?: string | null;
				polygon?: {
					p1?: {
						x?: number | null;
						y?: number | null;
					} | null;
					p2?: {
						x?: number | null;
						y?: number | null;
					} | null;
					p3?: {
						x?: number | null;
						y?: number | null;
					} | null;
					p4?: {
						x?: number | null;
						y?: number | null;
					} | null;
				} | null;
				page?: number | null;
			} | null;
			Time?: {
				value?: string | null;
				polygon?: {
					p1?: {
						x?: number | null;
						y?: number | null;
					} | null;
					p2?: {
						x?: number | null;
						y?: number | null;
					} | null;
					p3?: {
						x?: number | null;
						y?: number | null;
					} | null;
					p4?: {
						x?: number | null;
						y?: number | null;
					} | null;
				} | null;
				page?: number | null;
			} | null;
			ReceiptNumber?: {
				value?: string | null;
				polygon?: {
					p1?: {
						x?: number | null;
						y?: number | null;
					} | null;
					p2?: {
						x?: number | null;
						y?: number | null;
					} | null;
					p3?: {
						x?: number | null;
						y?: number | null;
					} | null;
					p4?: {
						x?: number | null;
						y?: number | null;
					} | null;
				} | null;
				page?: number | null;
			} | null;
			TotalPrice?: {
				value?: string | null;
				polygon?: {
					p1?: {
						x?: number | null;
						y?: number | null;
					} | null;
					p2?: {
						x?: number | null;
						y?: number | null;
					} | null;
					p3?: {
						x?: number | null;
						y?: number | null;
					} | null;
					p4?: {
						x?: number | null;
						y?: number | null;
					} | null;
				} | null;
				page?: number | null;
			} | null;
			Currency?: {
				value?: string | null;
				polygon?: {
					p1?: {
						x?: number | null;
						y?: number | null;
					} | null;
					p2?: {
						x?: number | null;
						y?: number | null;
					} | null;
					p3?: {
						x?: number | null;
						y?: number | null;
					} | null;
					p4?: {
						x?: number | null;
						y?: number | null;
					} | null;
				} | null;
				page?: number | null;
			} | null;
		} | null;
		productItems?: Array<{
			TaxPercentage?: {
				value?: string | null;
				polygon?: {
					p1?: {
						x?: number | null;
						y?: number | null;
					} | null;
					p2?: {
						x?: number | null;
						y?: number | null;
					} | null;
					p3?: {
						x?: number | null;
						y?: number | null;
					} | null;
					p4?: {
						x?: number | null;
						y?: number | null;
					} | null;
				} | null;
				page?: number | null;
			} | null;
			ProductName?: {
				value?: string | null;
				polygon?: {
					p1?: {
						x?: number | null;
						y?: number | null;
					} | null;
					p2?: {
						x?: number | null;
						y?: number | null;
					} | null;
					p3?: {
						x?: number | null;
						y?: number | null;
					} | null;
					p4?: {
						x?: number | null;
						y?: number | null;
					} | null;
				} | null;
				page?: number | null;
			} | null;
			ProductPrice?: {
				value?: string | null;
				polygon?: {
					p1?: {
						x?: number | null;
						y?: number | null;
					} | null;
					p2?: {
						x?: number | null;
						y?: number | null;
					} | null;
					p3?: {
						x?: number | null;
						y?: number | null;
					} | null;
					p4?: {
						x?: number | null;
						y?: number | null;
					} | null;
				} | null;
				page?: number | null;
			} | null;
		}> | null;
		taxes?: Array<{
			TaxAmount?: {
				value?: string | null;
				polygon?: {
					p1?: {
						x?: number | null;
						y?: number | null;
					} | null;
					p2?: {
						x?: number | null;
						y?: number | null;
					} | null;
					p3?: {
						x?: number | null;
						y?: number | null;
					} | null;
					p4?: {
						x?: number | null;
						y?: number | null;
					} | null;
				} | null;
				page?: number | null;
			} | null;
			TaxNetAmount?: {
				value?: string | null;
				polygon?: {
					p1?: {
						x?: number | null;
						y?: number | null;
					} | null;
					p2?: {
						x?: number | null;
						y?: number | null;
					} | null;
					p3?: {
						x?: number | null;
						y?: number | null;
					} | null;
					p4?: {
						x?: number | null;
						y?: number | null;
					} | null;
				} | null;
				page?: number | null;
			} | null;
			TaxGrossAmount?: {
				value?: string | null;
				polygon?: {
					p1?: {
						x?: number | null;
						y?: number | null;
					} | null;
					p2?: {
						x?: number | null;
						y?: number | null;
					} | null;
					p3?: {
						x?: number | null;
						y?: number | null;
					} | null;
					p4?: {
						x?: number | null;
						y?: number | null;
					} | null;
				} | null;
				page?: number | null;
			} | null;
			TaxPercentage?: {
				value?: string | null;
				polygon?: {
					p1?: {
						x?: number | null;
						y?: number | null;
					} | null;
					p2?: {
						x?: number | null;
						y?: number | null;
					} | null;
					p3?: {
						x?: number | null;
						y?: number | null;
					} | null;
					p4?: {
						x?: number | null;
						y?: number | null;
					} | null;
				} | null;
				page?: number | null;
			} | null;
		}> | null;
		payments?: Array<{
			PaymentMethod?: {
				value?: string | null;
				polygon?: {
					p1?: {
						x?: number | null;
						y?: number | null;
					} | null;
					p2?: {
						x?: number | null;
						y?: number | null;
					} | null;
					p3?: {
						x?: number | null;
						y?: number | null;
					} | null;
					p4?: {
						x?: number | null;
						y?: number | null;
					} | null;
				} | null;
				page?: number | null;
			} | null;
			PaymentCardNumber?: {
				value?: string | null;
				polygon?: {
					p1?: {
						x?: number | null;
						y?: number | null;
					} | null;
					p2?: {
						x?: number | null;
						y?: number | null;
					} | null;
					p3?: {
						x?: number | null;
						y?: number | null;
					} | null;
					p4?: {
						x?: number | null;
						y?: number | null;
					} | null;
				} | null;
				page?: number | null;
			} | null;
		}> | null;
		performanceOption?: string | null;
		fileHash?: string | null;
		version?: string | null;
		numberOfPages?: number | null;
		fullText?: Array<Array<string>> | null;
	};
	'tasks.delete': {
		message?: string | null;
		messageCode?: number | null;
		ok?: boolean | null;
		status?: number | null;
	};
	'tasks.get': {
		createdTime?: string | null;
		finishedTime?: string | null;
		numberOfFiles?: number | null;
		numberOfPages?: number | null;
		result?: EagleDocJsonValue | null;
		results?: Array<EagleDocJsonValue> | null;
		queryParams?: Record<string, EagleDocJsonValue> | null;
		messages?: Array<string> | null;
		status?: string | null;
		/** Eagle Doc task ID. Supply this value as taskId to poll or delete the task. */
		id?: string | null;
	};
	'tasks.startDocuments': {
		createdTime?: string | null;
		finishedTime?: string | null;
		numberOfFiles?: number | null;
		numberOfPages?: number | null;
		result?: EagleDocJsonValue | null;
		results?: Array<EagleDocJsonValue> | null;
		queryParams?: Record<string, EagleDocJsonValue> | null;
		messages?: Array<string> | null;
		status?: string | null;
		/** Eagle Doc task ID. Supply this value as taskId to poll or delete the task. */
		id?: string | null;
	};
	'tasks.startFinance': {
		createdTime?: string | null;
		finishedTime?: string | null;
		numberOfFiles?: number | null;
		numberOfPages?: number | null;
		result?: EagleDocJsonValue | null;
		results?: Array<EagleDocJsonValue> | null;
		queryParams?: Record<string, EagleDocJsonValue> | null;
		messages?: Array<string> | null;
		status?: string | null;
		/** Eagle Doc task ID. Supply this value as taskId to poll or delete the task. */
		id?: string | null;
	};
	'usage.getCurrent': {
		currentMonth?: string | null;
		contractQuota?: number | null;
		quotaUsed?: number | null;
		overUsageAllowed?: boolean | null;
		hardLimit?: number | null;
		overUsage?: number | null;
		pricePerPageOverUsage?: number | null;
		overUsageCost?: number | null;
	};
	'usage.listMonths': Array<{
		quotaUsed?: number | null;
		quotaDate?: string | null;
		additionalInfo?: {
			PricePerPageOverUsage?: number | null;
			ContractQuota?: number | null;
		} | null;
	}>;
	'usage.listRequests': Array<{
		pages?: number | null;
		time?: string | null;
		timeRequested?: string | null;
	}>;
};
