// Generated from stripe/openapi@19469236f0bc (2026-11-18.endive). Run the Stripe generator to update.
// Entries are StripeOperation values; manifest.ts reads them.
export const operationData11: Record<string, () => unknown> = {
	'paymentMethodConfigurations.update': () => ({
		id: 'paymentMethodConfigurations.update',
		method: 'POST',
		path: '/v1/payment_method_configurations/{configuration}',
		request: 'form',
		response: 'json',
		fields: [
			['configuration', 'path', 'configuration'],
			['acss_debit', 'body', 'acss_debit'],
			['active', 'body', 'active'],
			['affirm', 'body', 'affirm'],
			['afterpay_clearpay', 'body', 'afterpay_clearpay'],
			['alipay', 'body', 'alipay'],
			['alma', 'body', 'alma'],
			['amazon_pay', 'body', 'amazon_pay'],
			['apple_pay', 'body', 'apple_pay'],
			['apple_pay_later', 'body', 'apple_pay_later'],
			['au_becs_debit', 'body', 'au_becs_debit'],
			['bacs_debit', 'body', 'bacs_debit'],
			['bancontact', 'body', 'bancontact'],
			['billie', 'body', 'billie'],
			['bizum', 'body', 'bizum'],
			['blik', 'body', 'blik'],
			['boleto', 'body', 'boleto'],
			['card', 'body', 'card'],
			['cartes_bancaires', 'body', 'cartes_bancaires'],
			['cashapp', 'body', 'cashapp'],
			['crypto', 'body', 'crypto'],
			['customer_balance', 'body', 'customer_balance'],
			['eps', 'body', 'eps'],
			['expand', 'body', 'expand'],
			['fpx', 'body', 'fpx'],
			['fr_meal_voucher_conecs', 'body', 'fr_meal_voucher_conecs'],
			['giropay', 'body', 'giropay'],
			['google_pay', 'body', 'google_pay'],
			['grabpay', 'body', 'grabpay'],
			['ideal', 'body', 'ideal'],
			['jcb', 'body', 'jcb'],
			['kakao_pay', 'body', 'kakao_pay'],
			['klarna', 'body', 'klarna'],
			['konbini', 'body', 'konbini'],
			['kr_card', 'body', 'kr_card'],
			['link', 'body', 'link'],
			['mb_way', 'body', 'mb_way'],
			['mobilepay', 'body', 'mobilepay'],
			['multibanco', 'body', 'multibanco'],
			['name', 'body', 'name'],
			['naver_pay', 'body', 'naver_pay'],
			['nz_bank_account', 'body', 'nz_bank_account'],
			['oxxo', 'body', 'oxxo'],
			['p24', 'body', 'p24'],
			['pay_by_bank', 'body', 'pay_by_bank'],
			['payco', 'body', 'payco'],
			['paynow', 'body', 'paynow'],
			['paypal', 'body', 'paypal'],
			['paypay', 'body', 'paypay'],
			['payto', 'body', 'payto'],
			['pix', 'body', 'pix'],
			['promptpay', 'body', 'promptpay'],
			['revolut_pay', 'body', 'revolut_pay'],
			['samsung_pay', 'body', 'samsung_pay'],
			['satispay', 'body', 'satispay'],
			['scalapay', 'body', 'scalapay'],
			['sepa_debit', 'body', 'sepa_debit'],
			['sequra', 'body', 'sequra'],
			['sofort', 'body', 'sofort'],
			['sunbit', 'body', 'sunbit'],
			['swish', 'body', 'swish'],
			['twint', 'body', 'twint'],
			['upi', 'body', 'upi'],
			['us_bank_account', 'body', 'us_bank_account'],
			['wechat_pay', 'body', 'wechat_pay'],
			['zip', 'body', 'zip'],
		],
		input: {
			type: 'object',
			properties: {
				configuration: {
					type: 'string',
					maxLength: 5000,
					description: 'Unique identifier for the object.',
				},
				acss_debit: {
					type: 'object',
					description:
						'Canadian pre-authorized debit payments, check this [page](https://docs.stripe.com/payments/acss-debit) for more details like country availability.',
					properties: {
						display_preference: {
							type: 'object',
							description:
								'Whether or not the payment method should be displayed.',
							properties: {
								preference: {
									type: 'string',
									description:
										"The account's preference for whether or not to display this payment method.",
									enum: ['none', 'off', 'on'],
								},
							},
						},
					},
				},
				active: {
					type: 'boolean',
					description:
						'Whether the configuration can be used for new payments.',
				},
				affirm: {
					type: 'object',
					description:
						'[Affirm](https://www.affirm.com/) gives your customers a way to split purchases over a series of payments. Depending on the purchase, they can pay with four interest-free payments (Split Pay) or pay over a longer term (Installments), which might include interest. Check this [page](https://docs.stripe.com/payments/affirm) for more details like country availability.',
					properties: {
						display_preference: {
							type: 'object',
							description:
								'Whether or not the payment method should be displayed.',
							properties: {
								preference: {
									type: 'string',
									description:
										"The account's preference for whether or not to display this payment method.",
									enum: ['none', 'off', 'on'],
								},
							},
						},
					},
				},
				afterpay_clearpay: {
					type: 'object',
					description:
						'Afterpay gives your customers a way to pay for purchases in installments, check this [page](https://docs.stripe.com/payments/afterpay-clearpay) for more details like country availability. Afterpay is particularly popular among businesses selling fashion, beauty, and sports products.',
					properties: {
						display_preference: {
							type: 'object',
							description:
								'Whether or not the payment method should be displayed.',
							properties: {
								preference: {
									type: 'string',
									description:
										"The account's preference for whether or not to display this payment method.",
									enum: ['none', 'off', 'on'],
								},
							},
						},
					},
				},
				alipay: {
					type: 'object',
					description:
						"Alipay is a digital wallet in China that has more than a billion active users worldwide. Alipay users can pay on the web or on a mobile device using login credentials or their Alipay app. Alipay has a low dispute rate and reduces fraud by authenticating payments using the customer's login credentials. Check this [page](https://docs.stripe.com/payments/alipay) for more details.",
					properties: {
						display_preference: {
							type: 'object',
							description:
								'Whether or not the payment method should be displayed.',
							properties: {
								preference: {
									type: 'string',
									description:
										"The account's preference for whether or not to display this payment method.",
									enum: ['none', 'off', 'on'],
								},
							},
						},
					},
				},
				alma: {
					type: 'object',
					description:
						'Alma is a Buy Now, Pay Later payment method that offers customers the ability to pay in 2, 3, or 4 installments.',
					properties: {
						display_preference: {
							type: 'object',
							description:
								'Whether or not the payment method should be displayed.',
							properties: {
								preference: {
									type: 'string',
									description:
										"The account's preference for whether or not to display this payment method.",
									enum: ['none', 'off', 'on'],
								},
							},
						},
					},
				},
				amazon_pay: {
					type: 'object',
					description:
						'Amazon Pay is a wallet payment method that lets your customers check out the same way as on Amazon.',
					properties: {
						display_preference: {
							type: 'object',
							description:
								'Whether or not the payment method should be displayed.',
							properties: {
								preference: {
									type: 'string',
									description:
										"The account's preference for whether or not to display this payment method.",
									enum: ['none', 'off', 'on'],
								},
							},
						},
					},
				},
				apple_pay: {
					type: 'object',
					description:
						'Stripe users can accept [Apple Pay](https://stripe.com/payments/apple-pay) in iOS applications in iOS 9 and later, and on the web in Safari starting with iOS 10 or macOS Sierra. There are no additional fees to process Apple Pay payments, and the [pricing](https://stripe.com/pricing) is the same as other card transactions. Check this [page](https://docs.stripe.com/apple-pay) for more details.',
					properties: {
						display_preference: {
							type: 'object',
							description:
								'Whether or not the payment method should be displayed.',
							properties: {
								preference: {
									type: 'string',
									description:
										"The account's preference for whether or not to display this payment method.",
									enum: ['none', 'off', 'on'],
								},
							},
						},
					},
				},
				apple_pay_later: {
					type: 'object',
					description:
						'Apple Pay Later, a payment method for customers to buy now and pay later, gives your customers a way to split purchases into four installments across six weeks.',
					properties: {
						display_preference: {
							type: 'object',
							description:
								'Whether or not the payment method should be displayed.',
							properties: {
								preference: {
									type: 'string',
									description:
										"The account's preference for whether or not to display this payment method.",
									enum: ['none', 'off', 'on'],
								},
							},
						},
					},
				},
				au_becs_debit: {
					type: 'object',
					description:
						'Stripe users in Australia can accept Bulk Electronic Clearing System (BECS) direct debit payments from customers with an Australian bank account. Check this [page](https://docs.stripe.com/payments/au-becs-debit) for more details.',
					properties: {
						display_preference: {
							type: 'object',
							description:
								'Whether or not the payment method should be displayed.',
							properties: {
								preference: {
									type: 'string',
									description:
										"The account's preference for whether or not to display this payment method.",
									enum: ['none', 'off', 'on'],
								},
							},
						},
					},
				},
				bacs_debit: {
					type: 'object',
					description:
						'Stripe users in the UK can accept Bacs Direct Debit payments from customers with a UK bank account, check this [page](https://docs.stripe.com/payments/payment-methods/bacs-debit) for more details.',
					properties: {
						display_preference: {
							type: 'object',
							description:
								'Whether or not the payment method should be displayed.',
							properties: {
								preference: {
									type: 'string',
									description:
										"The account's preference for whether or not to display this payment method.",
									enum: ['none', 'off', 'on'],
								},
							},
						},
					},
				},
				bancontact: {
					type: 'object',
					description:
						'Bancontact is the most popular online payment method in Belgium, with over 15 million cards in circulation. [Customers](https://docs.stripe.com/api/customers) use a Bancontact card or mobile app linked to a Belgian bank account to make online payments that are secure, guaranteed, and confirmed immediately. Check this [page](https://docs.stripe.com/payments/bancontact) for more details.',
					properties: {
						display_preference: {
							type: 'object',
							description:
								'Whether or not the payment method should be displayed.',
							properties: {
								preference: {
									type: 'string',
									description:
										"The account's preference for whether or not to display this payment method.",
									enum: ['none', 'off', 'on'],
								},
							},
						},
					},
				},
				billie: {
					type: 'object',
					description:
						'Billie is a [single-use](https://docs.stripe.com/payments/payment-methods#usage) payment method that offers businesses Pay by Invoice where they offer payment terms ranging from 7-120 days. Customers are redirected from your website or app, authorize the payment with Billie, then return to your website or app. You get [immediate notification](https://docs.stripe.com/payments/payment-methods#payment-notification) of whether the payment succeeded or failed.',
					properties: {
						display_preference: {
							type: 'object',
							description:
								'Whether or not the payment method should be displayed.',
							properties: {
								preference: {
									type: 'string',
									description:
										"The account's preference for whether or not to display this payment method.",
									enum: ['none', 'off', 'on'],
								},
							},
						},
					},
				},
				bizum: {
					type: 'object',
					description:
						'To enable Bizum, buyers need a Spanish IBAN from a bank connected to Bizum. Within their banking app, they can enable Bizum and link their mobile number to their IBAN.',
					properties: {
						display_preference: {
							type: 'object',
							description:
								'Whether or not the payment method should be displayed.',
							properties: {
								preference: {
									type: 'string',
									description:
										"The account's preference for whether or not to display this payment method.",
									enum: ['none', 'off', 'on'],
								},
							},
						},
					},
				},
				blik: {
					type: 'object',
					description:
						'BLIK is a [single use](https://docs.stripe.com/payments/payment-methods#usage) payment method that requires customers to authenticate their payments. When customers want to pay online using BLIK, they request a six-digit code from their banking application and enter it into the payment collection form. Check this [page](https://docs.stripe.com/payments/blik) for more details.',
					properties: {
						display_preference: {
							type: 'object',
							description:
								'Whether or not the payment method should be displayed.',
							properties: {
								preference: {
									type: 'string',
									description:
										"The account's preference for whether or not to display this payment method.",
									enum: ['none', 'off', 'on'],
								},
							},
						},
					},
				},
				boleto: {
					type: 'object',
					description:
						'Boleto is an official (regulated by the Central Bank of Brazil) payment method in Brazil. Check this [page](https://docs.stripe.com/payments/boleto) for more details.',
					properties: {
						display_preference: {
							type: 'object',
							description:
								'Whether or not the payment method should be displayed.',
							properties: {
								preference: {
									type: 'string',
									description:
										"The account's preference for whether or not to display this payment method.",
									enum: ['none', 'off', 'on'],
								},
							},
						},
					},
				},
				card: {
					type: 'object',
					description:
						'Cards are a popular way for consumers and businesses to pay online or in person. Stripe supports global and local card networks.',
					properties: {
						display_preference: {
							type: 'object',
							description:
								'Whether or not the payment method should be displayed.',
							properties: {
								preference: {
									type: 'string',
									description:
										"The account's preference for whether or not to display this payment method.",
									enum: ['none', 'off', 'on'],
								},
							},
						},
					},
				},
				cartes_bancaires: {
					type: 'object',
					description:
						"Cartes Bancaires is France's local card network. More than 95% of these cards are co-branded with either Visa or Mastercard, meaning you can process these cards over either Cartes Bancaires or the Visa or Mastercard networks. Check this [page](https://docs.stripe.com/payments/cartes-bancaires) for more details.",
					properties: {
						display_preference: {
							type: 'object',
							description:
								'Whether or not the payment method should be displayed.',
							properties: {
								preference: {
									type: 'string',
									description:
										"The account's preference for whether or not to display this payment method.",
									enum: ['none', 'off', 'on'],
								},
							},
						},
					},
				},
				cashapp: {
					type: 'object',
					description:
						'Cash App is a popular consumer app in the US that allows customers to bank, invest, send, and receive money using their digital wallet. Check this [page](https://docs.stripe.com/payments/cash-app-pay) for more details.',
					properties: {
						display_preference: {
							type: 'object',
							description:
								'Whether or not the payment method should be displayed.',
							properties: {
								preference: {
									type: 'string',
									description:
										"The account's preference for whether or not to display this payment method.",
									enum: ['none', 'off', 'on'],
								},
							},
						},
					},
				},
				crypto: {
					type: 'object',
					description:
						'[Stablecoin payments](https://docs.stripe.com/payments/stablecoin-payments) enable customers to pay in stablecoins like USDC from 100s of wallets including Phantom and Metamask.',
					properties: {
						display_preference: {
							type: 'object',
							description:
								'Whether or not the payment method should be displayed.',
							properties: {
								preference: {
									type: 'string',
									description:
										"The account's preference for whether or not to display this payment method.",
									enum: ['none', 'off', 'on'],
								},
							},
						},
					},
				},
				customer_balance: {
					type: 'object',
					description:
						'Uses a customer’s [cash balance](https://docs.stripe.com/payments/customer-balance) for the payment. The cash balance can be funded via a bank transfer. Check this [page](https://docs.stripe.com/payments/bank-transfers) for more details.',
					properties: {
						display_preference: {
							type: 'object',
							description:
								'Whether or not the payment method should be displayed.',
							properties: {
								preference: {
									type: 'string',
									description:
										"The account's preference for whether or not to display this payment method.",
									enum: ['none', 'off', 'on'],
								},
							},
						},
					},
				},
				eps: {
					type: 'object',
					description:
						'EPS is an Austria-based payment method that allows customers to complete transactions online using their bank credentials. EPS is supported by all Austrian banks and is accepted by over 80% of Austrian online retailers. Check this [page](https://docs.stripe.com/payments/eps) for more details.',
					properties: {
						display_preference: {
							type: 'object',
							description:
								'Whether or not the payment method should be displayed.',
							properties: {
								preference: {
									type: 'string',
									description:
										"The account's preference for whether or not to display this payment method.",
									enum: ['none', 'off', 'on'],
								},
							},
						},
					},
				},
				expand: {
					type: 'array',
					description:
						'Specifies which fields in the response should be expanded.',
					items: { type: 'string', maxLength: 5000 },
				},
				fpx: {
					type: 'object',
					description:
						'Financial Process Exchange (FPX) is a Malaysia-based payment method that allows customers to complete transactions online using their bank credentials. Bank Negara Malaysia (BNM), the Central Bank of Malaysia, and eleven other major Malaysian financial institutions are members of the PayNet Group, which owns and operates FPX. It is one of the most popular online payment methods in Malaysia, with nearly 90 million transactions in 2018 according to BNM. Check this [page](https://docs.stripe.com/payments/fpx) for more details.',
					properties: {
						display_preference: {
							type: 'object',
							description:
								'Whether or not the payment method should be displayed.',
							properties: {
								preference: {
									type: 'string',
									description:
										"The account's preference for whether or not to display this payment method.",
									enum: ['none', 'off', 'on'],
								},
							},
						},
					},
				},
				fr_meal_voucher_conecs: {
					type: 'object',
					description:
						'Meal vouchers in France, or “titres-restaurant”, is a local benefits program commonly offered by employers for their employees to purchase prepared food and beverages on working days. Check this [page](https://docs.stripe.com/payments/meal-vouchers/fr-meal-vouchers) for more details.',
					properties: {
						display_preference: {
							type: 'object',
							description:
								'Whether or not the payment method should be displayed.',
							properties: {
								preference: {
									type: 'string',
									description:
										"The account's preference for whether or not to display this payment method.",
									enum: ['none', 'off', 'on'],
								},
							},
						},
					},
				},
				giropay: {
					type: 'object',
					description:
						'giropay is a German payment method based on online banking, introduced in 2006. It allows customers to complete transactions online using their online banking environment, with funds debited from their bank account. Depending on their bank, customers confirm payments on giropay using a second factor of authentication or a PIN. giropay accounts for 10% of online checkouts in Germany. Check this [page](https://docs.stripe.com/payments/giropay) for more details.',
					properties: {
						display_preference: {
							type: 'object',
							description:
								'Whether or not the payment method should be displayed.',
							properties: {
								preference: {
									type: 'string',
									description:
										"The account's preference for whether or not to display this payment method.",
									enum: ['none', 'off', 'on'],
								},
							},
						},
					},
				},
				google_pay: {
					type: 'object',
					description:
						"Google Pay allows customers to make payments in your app or website using any credit or debit card saved to their Google Account, including those from Google Play, YouTube, Chrome, or an Android device. Use the Google Pay API to request any credit or debit card stored in your customer's Google account. Check this [page](https://docs.stripe.com/google-pay) for more details.",
					properties: {
						display_preference: {
							type: 'object',
							description:
								'Whether or not the payment method should be displayed.',
							properties: {
								preference: {
									type: 'string',
									description:
										"The account's preference for whether or not to display this payment method.",
									enum: ['none', 'off', 'on'],
								},
							},
						},
					},
				},
				grabpay: {
					type: 'object',
					description:
						'GrabPay is a payment method developed by [Grab](https://www.grab.com/sg/consumer/finance/pay/). GrabPay is a digital wallet - customers maintain a balance in their wallets that they pay out with. Check this [page](https://docs.stripe.com/payments/grabpay) for more details.',
					properties: {
						display_preference: {
							type: 'object',
							description:
								'Whether or not the payment method should be displayed.',
							properties: {
								preference: {
									type: 'string',
									description:
										"The account's preference for whether or not to display this payment method.",
									enum: ['none', 'off', 'on'],
								},
							},
						},
					},
				},
				ideal: {
					type: 'object',
					description:
						'iDEAL is a Netherlands-based payment method that allows customers to complete transactions online using their bank credentials. All major Dutch banks are members of Currence, the scheme that operates iDEAL, making it the most popular online payment method in the Netherlands with a share of online transactions close to 55%. Check this [page](https://docs.stripe.com/payments/ideal) for more details.',
					properties: {
						display_preference: {
							type: 'object',
							description:
								'Whether or not the payment method should be displayed.',
							properties: {
								preference: {
									type: 'string',
									description:
										"The account's preference for whether or not to display this payment method.",
									enum: ['none', 'off', 'on'],
								},
							},
						},
					},
				},
				jcb: {
					type: 'object',
					description:
						'JCB is a credit card company based in Japan. JCB is currently available in Japan to businesses approved by JCB, and available to all businesses in Australia, Canada, Hong Kong, Japan, New Zealand, Singapore, Switzerland, United Kingdom, United States, and all countries in the European Economic Area except Iceland. Check this [page](https://support.stripe.com/questions/accepting-japan-credit-bureau-%28jcb%29-payments) for more details.',
					properties: {
						display_preference: {
							type: 'object',
							description:
								'Whether or not the payment method should be displayed.',
							properties: {
								preference: {
									type: 'string',
									description:
										"The account's preference for whether or not to display this payment method.",
									enum: ['none', 'off', 'on'],
								},
							},
						},
					},
				},
				kakao_pay: {
					type: 'object',
					description:
						'Kakao Pay is a popular local wallet available in South Korea.',
					properties: {
						display_preference: {
							type: 'object',
							description:
								'Whether or not the payment method should be displayed.',
							properties: {
								preference: {
									type: 'string',
									description:
										"The account's preference for whether or not to display this payment method.",
									enum: ['none', 'off', 'on'],
								},
							},
						},
					},
				},
				klarna: {
					type: 'object',
					description:
						"Klarna gives customers a range of [payment options](https://docs.stripe.com/payments/klarna#payment-options) during checkout. Available payment options vary depending on the customer's billing address and the transaction amount. These payment options make it convenient for customers to purchase items in all price ranges. Check this [page](https://docs.stripe.com/payments/klarna) for more details.",
					properties: {
						display_preference: {
							type: 'object',
							description:
								'Whether or not the payment method should be displayed.',
							properties: {
								preference: {
									type: 'string',
									description:
										"The account's preference for whether or not to display this payment method.",
									enum: ['none', 'off', 'on'],
								},
							},
						},
					},
				},
				konbini: {
					type: 'object',
					description:
						'Konbini allows customers in Japan to pay for bills and online purchases at convenience stores with cash. Check this [page](https://docs.stripe.com/payments/konbini) for more details.',
					properties: {
						display_preference: {
							type: 'object',
							description:
								'Whether or not the payment method should be displayed.',
							properties: {
								preference: {
									type: 'string',
									description:
										"The account's preference for whether or not to display this payment method.",
									enum: ['none', 'off', 'on'],
								},
							},
						},
					},
				},
				kr_card: {
					type: 'object',
					description:
						'Korean cards let users pay using locally issued cards from South Korea.',
					properties: {
						display_preference: {
							type: 'object',
							description:
								'Whether or not the payment method should be displayed.',
							properties: {
								preference: {
									type: 'string',
									description:
										"The account's preference for whether or not to display this payment method.",
									enum: ['none', 'off', 'on'],
								},
							},
						},
					},
				},
				link: {
					type: 'object',
					description:
						'[Link](https://docs.stripe.com/payments/link) is a payment method network. With Link, users save their payment details once, then reuse that information to pay with one click for any business on the network.',
					properties: {
						display_preference: {
							type: 'object',
							description:
								'Whether or not the payment method should be displayed.',
							properties: {
								preference: {
									type: 'string',
									description:
										"The account's preference for whether or not to display this payment method.",
									enum: ['none', 'off', 'on'],
								},
							},
						},
					},
				},
				mb_way: {
					type: 'object',
					description:
						'MB WAY is the most popular wallet in Portugal. After entering their phone number in your checkout, customers approve the payment directly in their MB WAY app. Check this [page](https://docs.stripe.com/payments/mb-way) for more details.',
					properties: {
						display_preference: {
							type: 'object',
							description:
								'Whether or not the payment method should be displayed.',
							properties: {
								preference: {
									type: 'string',
									description:
										"The account's preference for whether or not to display this payment method.",
									enum: ['none', 'off', 'on'],
								},
							},
						},
					},
				},
				mobilepay: {
					type: 'object',
					description:
						'MobilePay is a [single-use](https://docs.stripe.com/payments/payment-methods#usage) card wallet payment method used in Denmark and Finland. It allows customers to [authenticate and approve](https://docs.stripe.com/payments/payment-methods#customer-actions) payments using the MobilePay app. Check this [page](https://docs.stripe.com/payments/mobilepay) for more details.',
					properties: {
						display_preference: {
							type: 'object',
							description:
								'Whether or not the payment method should be displayed.',
							properties: {
								preference: {
									type: 'string',
									description:
										"The account's preference for whether or not to display this payment method.",
									enum: ['none', 'off', 'on'],
								},
							},
						},
					},
				},
				multibanco: {
					type: 'object',
					description:
						'Stripe users in Europe and the United States can accept Multibanco payments from customers in Portugal using [Sources](https://stripe.com/docs/sources)—a single integration path for creating payments using any supported method.',
					properties: {
						display_preference: {
							type: 'object',
							description:
								'Whether or not the payment method should be displayed.',
							properties: {
								preference: {
									type: 'string',
									description:
										"The account's preference for whether or not to display this payment method.",
									enum: ['none', 'off', 'on'],
								},
							},
						},
					},
				},
				name: {
					type: 'string',
					description: 'Configuration name.',
					maxLength: 100,
				},
				naver_pay: {
					type: 'object',
					description:
						'Naver Pay is a popular local wallet available in South Korea.',
					properties: {
						display_preference: {
							type: 'object',
							description:
								'Whether or not the payment method should be displayed.',
							properties: {
								preference: {
									type: 'string',
									description:
										"The account's preference for whether or not to display this payment method.",
									enum: ['none', 'off', 'on'],
								},
							},
						},
					},
				},
				nz_bank_account: {
					type: 'object',
					description:
						'Stripe users in New Zealand can accept Bulk Electronic Clearing System (BECS) direct debit payments from customers with a New Zeland bank account. Check this [page](https://docs.stripe.com/payments/nz-bank-account) for more details.',
					properties: {
						display_preference: {
							type: 'object',
							description:
								'Whether or not the payment method should be displayed.',
							properties: {
								preference: {
									type: 'string',
									description:
										"The account's preference for whether or not to display this payment method.",
									enum: ['none', 'off', 'on'],
								},
							},
						},
					},
				},
				oxxo: {
					type: 'object',
					description:
						'OXXO is a Mexican chain of convenience stores with thousands of locations across Latin America and represents nearly 20% of online transactions in Mexico. OXXO allows customers to pay bills and online purchases in-store with cash. Check this [page](https://docs.stripe.com/payments/oxxo) for more details.',
					properties: {
						display_preference: {
							type: 'object',
							description:
								'Whether or not the payment method should be displayed.',
							properties: {
								preference: {
									type: 'string',
									description:
										"The account's preference for whether or not to display this payment method.",
									enum: ['none', 'off', 'on'],
								},
							},
						},
					},
				},
				p24: {
					type: 'object',
					description:
						'Przelewy24 is a Poland-based payment method aggregator that allows customers to complete transactions online using bank transfers and other methods. Bank transfers account for 30% of online payments in Poland and Przelewy24 provides a way for customers to pay with over 165 banks. Check this [page](https://docs.stripe.com/payments/p24) for more details.',
					properties: {
						display_preference: {
							type: 'object',
							description:
								'Whether or not the payment method should be displayed.',
							properties: {
								preference: {
									type: 'string',
									description:
										"The account's preference for whether or not to display this payment method.",
									enum: ['none', 'off', 'on'],
								},
							},
						},
					},
				},
				pay_by_bank: {
					type: 'object',
					description:
						'Pay by bank is a redirect payment method backed by bank transfers. A customer is redirected to their bank to authorize a bank transfer for a given amount. This removes a lot of the error risks inherent in waiting for the customer to initiate a transfer themselves, and is less expensive than card payments.',
					properties: {
						display_preference: {
							type: 'object',
							description:
								'Whether or not the payment method should be displayed.',
							properties: {
								preference: {
									type: 'string',
									description:
										"The account's preference for whether or not to display this payment method.",
									enum: ['none', 'off', 'on'],
								},
							},
						},
					},
				},
				payco: {
					type: 'object',
					description:
						'PAYCO is a [single-use](https://docs.stripe.com/payments/payment-methods#usage local wallet available in South Korea.',
					properties: {
						display_preference: {
							type: 'object',
							description:
								'Whether or not the payment method should be displayed.',
							properties: {
								preference: {
									type: 'string',
									description:
										"The account's preference for whether or not to display this payment method.",
									enum: ['none', 'off', 'on'],
								},
							},
						},
					},
				},
				paynow: {
					type: 'object',
					description:
						'PayNow is a Singapore-based payment method that allows customers to make a payment using their preferred app from participating banks and participating non-bank financial institutions. Check this [page](https://docs.stripe.com/payments/paynow) for more details.',
					properties: {
						display_preference: {
							type: 'object',
							description:
								'Whether or not the payment method should be displayed.',
							properties: {
								preference: {
									type: 'string',
									description:
										"The account's preference for whether or not to display this payment method.",
									enum: ['none', 'off', 'on'],
								},
							},
						},
					},
				},
				paypal: {
					type: 'object',
					description:
						'PayPal, a digital wallet popular with customers in Europe, allows your customers worldwide to pay using their PayPal account. Check this [page](https://docs.stripe.com/payments/paypal) for more details.',
					properties: {
						display_preference: {
							type: 'object',
							description:
								'Whether or not the payment method should be displayed.',
							properties: {
								preference: {
									type: 'string',
									description:
										"The account's preference for whether or not to display this payment method.",
									enum: ['none', 'off', 'on'],
								},
							},
						},
					},
				},
				paypay: {
					type: 'object',
					description:
						'Customers can pay with PayPay online or using the PayPay app.',
					properties: {
						display_preference: {
							type: 'object',
							description:
								'Whether or not the payment method should be displayed.',
							properties: {
								preference: {
									type: 'string',
									description:
										"The account's preference for whether or not to display this payment method.",
									enum: ['none', 'off', 'on'],
								},
							},
						},
					},
				},
				payto: {
					type: 'object',
					description:
						'PayTo is a [real-time](https://docs.stripe.com/payments/real-time) payment method that enables customers in Australia to pay by providing their bank account details. Customers must accept a mandate authorizing you to debit their account. Check this [page](https://docs.stripe.com/payments/payto) for more details.',
					properties: {
						display_preference: {
							type: 'object',
							description:
								'Whether or not the payment method should be displayed.',
							properties: {
								preference: {
									type: 'string',
									description:
										"The account's preference for whether or not to display this payment method.",
									enum: ['none', 'off', 'on'],
								},
							},
						},
					},
				},
				pix: {
					type: 'object',
					description:
						'Pix is a payment method popular in Brazil. When paying with Pix, customers authenticate and approve payments by scanning a QR code in their preferred banking app. Check this [page](https://docs.stripe.com/payments/pix) for more details.',
					properties: {
						display_preference: {
							type: 'object',
							description:
								'Whether or not the payment method should be displayed.',
							properties: {
								preference: {
									type: 'string',
									description:
										"The account's preference for whether or not to display this payment method.",
									enum: ['none', 'off', 'on'],
								},
							},
						},
					},
				},
				promptpay: {
					type: 'object',
					description:
						'PromptPay is a Thailand-based payment method that allows customers to make a payment using their preferred app from participating banks. Check this [page](https://docs.stripe.com/payments/promptpay) for more details.',
					properties: {
						display_preference: {
							type: 'object',
							description:
								'Whether or not the payment method should be displayed.',
							properties: {
								preference: {
									type: 'string',
									description:
										"The account's preference for whether or not to display this payment method.",
									enum: ['none', 'off', 'on'],
								},
							},
						},
					},
				},
				revolut_pay: {
					type: 'object',
					description:
						'Revolut Pay, developed by Revolut, a global finance app, is a digital wallet payment method. Revolut Pay uses the customer’s stored balance or cards to fund the payment, and offers the option for non-Revolut customers to save their details after their first purchase.',
					properties: {
						display_preference: {
							type: 'object',
							description:
								'Whether or not the payment method should be displayed.',
							properties: {
								preference: {
									type: 'string',
									description:
										"The account's preference for whether or not to display this payment method.",
									enum: ['none', 'off', 'on'],
								},
							},
						},
					},
				},
				samsung_pay: {
					type: 'object',
					description:
						'Samsung Pay is a [single-use](https://docs.stripe.com/payments/payment-methods#usage local wallet available in South Korea.',
					properties: {
						display_preference: {
							type: 'object',
							description:
								'Whether or not the payment method should be displayed.',
							properties: {
								preference: {
									type: 'string',
									description:
										"The account's preference for whether or not to display this payment method.",
									enum: ['none', 'off', 'on'],
								},
							},
						},
					},
				},
				satispay: {
					type: 'object',
					description:
						'Satispay is a [single-use](https://docs.stripe.com/payments/payment-methods#usage) payment method where customers are required to [authenticate](https://docs.stripe.com/payments/payment-methods#customer-actions) their payment. Customers pay by being redirected from your website or app, authorizing the payment with Satispay, then returning to your website or app. You get [immediate notification](https://docs.stripe.com/payments/payment-methods#payment-notification) of whether the payment succeeded or failed.',
					properties: {
						display_preference: {
							type: 'object',
							description:
								'Whether or not the payment method should be displayed.',
							properties: {
								preference: {
									type: 'string',
									description:
										"The account's preference for whether or not to display this payment method.",
									enum: ['none', 'off', 'on'],
								},
							},
						},
					},
				},
				scalapay: {
					type: 'object',
					description:
						'Scalapay is a [single-use](https://docs.stripe.com/payments/payment-methods#usage) payment method that lets customers pay in 3 or 4 installments. Customers are redirected from your website or app, authorize the payment with Scalapay, then return to your website or app. You get [immediate notification](https://docs.stripe.com/payments/payment-methods#payment-notification) of whether the payment succeeded or failed.',
					properties: {
						display_preference: {
							type: 'object',
							description:
								'Whether or not the payment method should be displayed.',
							properties: {
								preference: {
									type: 'string',
									description:
										"The account's preference for whether or not to display this payment method.",
									enum: ['none', 'off', 'on'],
								},
							},
						},
					},
				},
				sepa_debit: {
					type: 'object',
					description:
						'The [Single Euro Payments Area (SEPA)](https://en.wikipedia.org/wiki/Single_Euro_Payments_Area) is an initiative of the European Union to simplify payments within and across member countries. SEPA established and enforced banking standards to allow for the direct debiting of every EUR-denominated bank account within the SEPA region, check this [page](https://docs.stripe.com/payments/sepa-debit) for more details.',
					properties: {
						display_preference: {
							type: 'object',
							description:
								'Whether or not the payment method should be displayed.',
							properties: {
								preference: {
									type: 'string',
									description:
										"The account's preference for whether or not to display this payment method.",
									enum: ['none', 'off', 'on'],
								},
							},
						},
					},
				},
				sequra: {
					type: 'object',
					description:
						'SeQura is a [single-use](https://docs.stripe.com/payments/payment-methods#usage) payment method that offers customers payment terms ranging from 7-120 days. Customers are redirected from your website or app, authorize the payment with SeQura, then return to your website or app. You get [immediate notification](https://docs.stripe.com/payments/payment-methods#payment-notification) of whether the payment succeeded or failed.',
					properties: {
						display_preference: {
							type: 'object',
							description:
								'Whether or not the payment method should be displayed.',
							properties: {
								preference: {
									type: 'string',
									description:
										"The account's preference for whether or not to display this payment method.",
									enum: ['none', 'off', 'on'],
								},
							},
						},
					},
				},
				sofort: {
					type: 'object',
					description:
						'Stripe users in Europe and the United States can use the [Payment Intents API](https://stripe.com/docs/payments/payment-intents)—a single integration path for creating payments using any supported method—to accept [Sofort](https://www.sofort.com/) payments from customers. Check this [page](https://docs.stripe.com/payments/sofort) for more details.',
					properties: {
						display_preference: {
							type: 'object',
							description:
								'Whether or not the payment method should be displayed.',
							properties: {
								preference: {
									type: 'string',
									description:
										"The account's preference for whether or not to display this payment method.",
									enum: ['none', 'off', 'on'],
								},
							},
						},
					},
				},
				sunbit: {
					type: 'object',
					description:
						'Sunbit is a [single-use](https://docs.stripe.com/payments/payment-methods#usage) payment method where customers choose to pay in 3, 6, or 12 installments. Customers are redirected from your website or app, authorize the payment with Sunbit, then return to your website or app. You get [immediate notification](https://docs.stripe.com/payments/payment-methods#payment-notification) of whether the payment succeeded or failed.',
					properties: {
						display_preference: {
							type: 'object',
							description:
								'Whether or not the payment method should be displayed.',
							properties: {
								preference: {
									type: 'string',
									description:
										"The account's preference for whether or not to display this payment method.",
									enum: ['none', 'off', 'on'],
								},
							},
						},
					},
				},
				swish: {
					type: 'object',
					description:
						'Swish is a [real-time](https://docs.stripe.com/payments/real-time) payment method popular in Sweden. It allows customers to [authenticate and approve](https://docs.stripe.com/payments/payment-methods#customer-actions) payments using the Swish mobile app and the Swedish BankID mobile app. Check this [page](https://docs.stripe.com/payments/swish) for more details.',
					properties: {
						display_preference: {
							type: 'object',
							description:
								'Whether or not the payment method should be displayed.',
							properties: {
								preference: {
									type: 'string',
									description:
										"The account's preference for whether or not to display this payment method.",
									enum: ['none', 'off', 'on'],
								},
							},
						},
					},
				},
				twint: {
					type: 'object',
					description:
						'Twint is a payment method popular in Switzerland. It allows customers to pay using their mobile phone. Check this [page](https://docs.stripe.com/payments/twint) for more details.',
					properties: {
						display_preference: {
							type: 'object',
							description:
								'Whether or not the payment method should be displayed.',
							properties: {
								preference: {
									type: 'string',
									description:
										"The account's preference for whether or not to display this payment method.",
									enum: ['none', 'off', 'on'],
								},
							},
						},
					},
				},
				upi: {
					type: 'object',
					description:
						"Unified Payment Interface (UPI) is India's leading payment method with exponential growth since it launched in 2016.",
					properties: {
						display_preference: {
							type: 'object',
							description:
								'Whether or not the payment method should be displayed.',
							properties: {
								preference: {
									type: 'string',
									description:
										"The account's preference for whether or not to display this payment method.",
									enum: ['none', 'off', 'on'],
								},
							},
						},
					},
				},
				us_bank_account: {
					type: 'object',
					description:
						'Stripe users in the United States can accept ACH direct debit payments from customers with a US bank account using the Automated Clearing House (ACH) payments system operated by Nacha. Check this [page](https://docs.stripe.com/payments/ach-direct-debit) for more details.',
					properties: {
						display_preference: {
							type: 'object',
							description:
								'Whether or not the payment method should be displayed.',
							properties: {
								preference: {
									type: 'string',
									description:
										"The account's preference for whether or not to display this payment method.",
									enum: ['none', 'off', 'on'],
								},
							},
						},
					},
				},
				wechat_pay: {
					type: 'object',
					description:
						"WeChat, owned by Tencent, is China's leading mobile app with over 1 billion monthly active users. Chinese consumers can use WeChat Pay to pay for goods and services inside of businesses' apps and websites. WeChat Pay users buy most frequently in gaming, e-commerce, travel, online education, and food/nutrition. Check this [page](https://docs.stripe.com/payments/wechat-pay) for more details.",
					properties: {
						display_preference: {
							type: 'object',
							description:
								'Whether or not the payment method should be displayed.',
							properties: {
								preference: {
									type: 'string',
									description:
										"The account's preference for whether or not to display this payment method.",
									enum: ['none', 'off', 'on'],
								},
							},
						},
					},
				},
				zip: {
					type: 'object',
					description:
						'Zip gives your customers a way to split purchases over a series of payments. Check this [page](https://docs.stripe.com/payments/zip) for more details like country availability.',
					properties: {
						display_preference: {
							type: 'object',
							description:
								'Whether or not the payment method should be displayed.',
							properties: {
								preference: {
									type: 'string',
									description:
										"The account's preference for whether or not to display this payment method.",
									enum: ['none', 'off', 'on'],
								},
							},
						},
					},
				},
			},
			required: ['configuration'],
		},
		output: { $ref: 'payment_method_configuration' },
		empty: false,
		bodyAlternatives: [],
	}),
	'paymentMethodDomains.create': () => ({
		id: 'paymentMethodDomains.create',
		method: 'POST',
		path: '/v1/payment_method_domains',
		request: 'form',
		response: 'json',
		fields: [
			['domain_name', 'body', 'domain_name'],
			['enabled', 'body', 'enabled'],
			['expand', 'body', 'expand'],
		],
		input: {
			type: 'object',
			properties: {
				domain_name: {
					type: 'string',
					description:
						'The domain name that this payment method domain object represents.',
					maxLength: 5000,
				},
				enabled: {
					type: 'boolean',
					description:
						'Whether this payment method domain is enabled. If the domain is not enabled, payment methods that require a payment method domain will not appear in Elements or Embedded Checkout.',
				},
				expand: {
					type: 'array',
					description:
						'Specifies which fields in the response should be expanded.',
					items: { type: 'string', maxLength: 5000 },
				},
			},
			required: ['domain_name'],
		},
		output: { $ref: 'payment_method_domain' },
		empty: false,
		bodyAlternatives: [],
	}),
	'paymentMethodDomains.get': () => ({
		id: 'paymentMethodDomains.get',
		method: 'GET',
		path: '/v1/payment_method_domains/{payment_method_domain}',
		request: 'none',
		response: 'json',
		fields: [
			['expand', 'query', 'expand'],
			['payment_method_domain', 'path', 'payment_method_domain'],
		],
		input: {
			type: 'object',
			properties: {
				expand: {
					type: 'array',
					items: { type: 'string', maxLength: 5000 },
					description:
						'Specifies which fields in the response should be expanded.',
				},
				payment_method_domain: {
					type: 'string',
					maxLength: 5000,
					description: 'Unique identifier for the object.',
				},
			},
			required: ['payment_method_domain'],
		},
		output: { $ref: 'payment_method_domain' },
		empty: false,
		bodyAlternatives: [],
	}),
	'paymentMethodDomains.list': () => ({
		id: 'paymentMethodDomains.list',
		method: 'GET',
		path: '/v1/payment_method_domains',
		request: 'none',
		response: 'json',
		fields: [
			['domain_name', 'query', 'domain_name'],
			['enabled', 'query', 'enabled'],
			['ending_before', 'query', 'ending_before'],
			['expand', 'query', 'expand'],
			['limit', 'query', 'limit'],
			['starting_after', 'query', 'starting_after'],
		],
		input: {
			type: 'object',
			properties: {
				domain_name: {
					type: 'string',
					maxLength: 5000,
					description:
						'The domain name that this payment method domain object represents.',
				},
				enabled: {
					type: 'boolean',
					description:
						'Whether this payment method domain is enabled. If the domain is not enabled, payment methods will not appear in Elements or Embedded Checkout',
				},
				ending_before: {
					type: 'string',
					maxLength: 5000,
					description:
						'A cursor for use in pagination. `ending_before` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, starting with `obj_bar`, your subsequent call can include `ending_before=obj_bar` in order to fetch the previous page of the list.',
				},
				expand: {
					type: 'array',
					items: { type: 'string', maxLength: 5000 },
					description:
						'Specifies which fields in the response should be expanded.',
				},
				limit: {
					type: 'integer',
					description:
						'A limit on the number of objects to be returned. Limit can range between 1 and 100, and the default is 10.',
				},
				starting_after: {
					type: 'string',
					maxLength: 5000,
					description:
						'A cursor for use in pagination. `starting_after` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, ending with `obj_foo`, your subsequent call can include `starting_after=obj_foo` in order to fetch the next page of the list.',
				},
			},
			required: [],
		},
		output: {
			type: 'object',
			description: '',
			required: ['data', 'has_more', 'object', 'url'],
			properties: {
				data: { type: 'array', items: { $ref: 'payment_method_domain' } },
				has_more: {
					type: 'boolean',
					description:
						'True if this list has another page of items after this one that can be fetched.',
				},
				object: {
					type: 'string',
					description:
						"String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
					enum: ['list'],
				},
				url: {
					type: 'string',
					description: 'The URL where this list can be accessed.',
					maxLength: 5000,
					pattern: '^/v1/payment_method_domains',
				},
			},
		},
		empty: false,
		bodyAlternatives: [],
	}),
	'paymentMethodDomains.update': () => ({
		id: 'paymentMethodDomains.update',
		method: 'POST',
		path: '/v1/payment_method_domains/{payment_method_domain}',
		request: 'form',
		response: 'json',
		fields: [
			['payment_method_domain', 'path', 'payment_method_domain'],
			['enabled', 'body', 'enabled'],
			['expand', 'body', 'expand'],
		],
		input: {
			type: 'object',
			properties: {
				payment_method_domain: {
					type: 'string',
					maxLength: 5000,
					description: 'Unique identifier for the object.',
				},
				enabled: {
					type: 'boolean',
					description:
						'Whether this payment method domain is enabled. If the domain is not enabled, payment methods that require a payment method domain will not appear in Elements or Embedded Checkout.',
				},
				expand: {
					type: 'array',
					description:
						'Specifies which fields in the response should be expanded.',
					items: { type: 'string', maxLength: 5000 },
				},
			},
			required: ['payment_method_domain'],
		},
		output: { $ref: 'payment_method_domain' },
		empty: false,
		bodyAlternatives: [],
	}),
	'paymentMethodDomains.validate': () => ({
		id: 'paymentMethodDomains.validate',
		method: 'POST',
		path: '/v1/payment_method_domains/{payment_method_domain}/validate',
		request: 'form',
		response: 'json',
		fields: [
			['payment_method_domain', 'path', 'payment_method_domain'],
			['expand', 'body', 'expand'],
		],
		input: {
			type: 'object',
			properties: {
				payment_method_domain: {
					type: 'string',
					maxLength: 5000,
					description: 'Unique identifier for the object.',
				},
				expand: {
					type: 'array',
					description:
						'Specifies which fields in the response should be expanded.',
					items: { type: 'string', maxLength: 5000 },
				},
			},
			required: ['payment_method_domain'],
		},
		output: { $ref: 'payment_method_domain' },
		empty: false,
		bodyAlternatives: [],
	}),
	'paymentMethods.attach': () => ({
		id: 'paymentMethods.attach',
		method: 'POST',
		path: '/v1/payment_methods/{payment_method}/attach',
		request: 'form',
		response: 'json',
		fields: [
			['payment_method', 'path', 'payment_method'],
			['customer', 'body', 'customer'],
			['customer_account', 'body', 'customer_account'],
			['expand', 'body', 'expand'],
		],
		input: {
			type: 'object',
			properties: {
				payment_method: {
					type: 'string',
					maxLength: 5000,
					description: 'Unique identifier for the object.',
				},
				customer: {
					type: 'string',
					description:
						'The ID of the customer to which to attach the PaymentMethod.',
					maxLength: 5000,
				},
				customer_account: {
					type: 'string',
					description:
						'The ID of the Account representing the customer to which to attach the PaymentMethod.',
					maxLength: 5000,
				},
				expand: {
					type: 'array',
					description:
						'Specifies which fields in the response should be expanded.',
					items: { type: 'string', maxLength: 5000 },
				},
			},
			required: ['payment_method'],
		},
		output: { $ref: 'payment_method' },
		empty: false,
		bodyAlternatives: [],
	}),
	'paymentMethods.create': () => ({
		id: 'paymentMethods.create',
		method: 'POST',
		path: '/v1/payment_methods',
		request: 'form',
		response: 'json',
		fields: [
			['acss_debit', 'body', 'acss_debit'],
			['affirm', 'body', 'affirm'],
			['afterpay_clearpay', 'body', 'afterpay_clearpay'],
			['alipay', 'body', 'alipay'],
			['allow_redisplay', 'body', 'allow_redisplay'],
			['alma', 'body', 'alma'],
			['amazon_pay', 'body', 'amazon_pay'],
			['au_becs_debit', 'body', 'au_becs_debit'],
			['bacs_debit', 'body', 'bacs_debit'],
			['bancontact', 'body', 'bancontact'],
			['billie', 'body', 'billie'],
			['billing_details', 'body', 'billing_details'],
			['bizum', 'body', 'bizum'],
			['blik', 'body', 'blik'],
			['boleto', 'body', 'boleto'],
			['card', 'body', 'card'],
			['cashapp', 'body', 'cashapp'],
			['crypto', 'body', 'crypto'],
			['custom', 'body', 'custom'],
			['customer', 'body', 'customer'],
			['customer_balance', 'body', 'customer_balance'],
			['eps', 'body', 'eps'],
			['expand', 'body', 'expand'],
			['fpx', 'body', 'fpx'],
			['giropay', 'body', 'giropay'],
			['grabpay', 'body', 'grabpay'],
			['ideal', 'body', 'ideal'],
			['interac_present', 'body', 'interac_present'],
			['kakao_pay', 'body', 'kakao_pay'],
			['klarna', 'body', 'klarna'],
			['konbini', 'body', 'konbini'],
			['kr_card', 'body', 'kr_card'],
			['link', 'body', 'link'],
			['mb_way', 'body', 'mb_way'],
			['metadata', 'body', 'metadata'],
			['mobilepay', 'body', 'mobilepay'],
			['multibanco', 'body', 'multibanco'],
			['naver_pay', 'body', 'naver_pay'],
			['nz_bank_account', 'body', 'nz_bank_account'],
			['oxxo', 'body', 'oxxo'],
			['p24', 'body', 'p24'],
			['pay_by_bank', 'body', 'pay_by_bank'],
			['payco', 'body', 'payco'],
			['payment_method', 'body', 'payment_method'],
			['paynow', 'body', 'paynow'],
			['paypal', 'body', 'paypal'],
			['paypay', 'body', 'paypay'],
			['payto', 'body', 'payto'],
			['pix', 'body', 'pix'],
			['promptpay', 'body', 'promptpay'],
			['radar_options', 'body', 'radar_options'],
			['revolut_pay', 'body', 'revolut_pay'],
			['samsung_pay', 'body', 'samsung_pay'],
			['satispay', 'body', 'satispay'],
			['scalapay', 'body', 'scalapay'],
			['sepa_debit', 'body', 'sepa_debit'],
			['sequra', 'body', 'sequra'],
			['sofort', 'body', 'sofort'],
			['sunbit', 'body', 'sunbit'],
			['swish', 'body', 'swish'],
			['twint', 'body', 'twint'],
			['type', 'body', 'type'],
			['upi', 'body', 'upi'],
			['us_bank_account', 'body', 'us_bank_account'],
			['wechat_pay', 'body', 'wechat_pay'],
			['zip', 'body', 'zip'],
		],
		input: {
			type: 'object',
			properties: {
				acss_debit: {
					type: 'object',
					description:
						'If this is an `acss_debit` PaymentMethod, this hash contains details about the ACSS Debit payment method.',
					required: ['account_number', 'institution_number', 'transit_number'],
					properties: {
						account_number: {
							type: 'string',
							description: "Customer's bank account number.",
							maxLength: 5000,
						},
						institution_number: {
							type: 'string',
							description: "Institution number of the customer's bank.",
							maxLength: 5000,
						},
						transit_number: {
							type: 'string',
							description: "Transit number of the customer's bank.",
							maxLength: 5000,
						},
					},
				},
				affirm: {
					type: 'object',
					description:
						'If this is an `affirm` PaymentMethod, this hash contains details about the Affirm payment method.',
					properties: {},
				},
				afterpay_clearpay: {
					type: 'object',
					description:
						'If this is an `AfterpayClearpay` PaymentMethod, this hash contains details about the AfterpayClearpay payment method.',
					properties: {},
				},
				alipay: {
					type: 'object',
					description:
						'If this is an `Alipay` PaymentMethod, this hash contains details about the Alipay payment method.',
					properties: {},
				},
				allow_redisplay: {
					type: 'string',
					description:
						'This field indicates whether this payment method can be shown again to its customer in a checkout flow. Stripe products such as Checkout and Elements use this field to determine whether a payment method can be shown as a saved payment method in a checkout flow. The field defaults to `unspecified`.',
					enum: ['always', 'limited', 'unspecified'],
				},
				alma: {
					type: 'object',
					description:
						'If this is an Alma PaymentMethod, this hash contains details about the Alma payment method.',
					properties: {},
				},
				amazon_pay: {
					type: 'object',
					description:
						'If this is an AmazonPay PaymentMethod, this hash contains details about the AmazonPay payment method.',
					properties: {},
				},
				au_becs_debit: {
					type: 'object',
					description:
						'If this is an `au_becs_debit` PaymentMethod, this hash contains details about the bank account.',
					required: ['account_number', 'bsb_number'],
					properties: {
						account_number: {
							type: 'string',
							description: 'The account number for the bank account.',
							maxLength: 5000,
						},
						bsb_number: {
							type: 'string',
							description: 'Bank-State-Branch number of the bank account.',
							maxLength: 5000,
						},
					},
				},
				bacs_debit: {
					type: 'object',
					description:
						'If this is a `bacs_debit` PaymentMethod, this hash contains details about the Bacs Direct Debit bank account.',
					properties: {
						account_number: {
							type: 'string',
							description:
								'Account number of the bank account that the funds will be debited from.',
							maxLength: 5000,
						},
						sort_code: {
							type: 'string',
							description: 'Sort code of the bank account. (e.g., `10-20-30`)',
							maxLength: 5000,
						},
					},
				},
				bancontact: {
					type: 'object',
					description:
						'If this is a `bancontact` PaymentMethod, this hash contains details about the Bancontact payment method.',
					properties: {},
				},
				billie: {
					type: 'object',
					description:
						'If this is a `billie` PaymentMethod, this hash contains details about the Billie payment method.',
					properties: {},
				},
				billing_details: {
					type: 'object',
					description:
						'Billing information associated with the PaymentMethod that may be used or required by particular types of payment methods.',
					properties: {
						address: {
							description: 'Billing address.',
							anyOf: [
								{
									type: 'object',
									properties: {
										city: {
											type: 'string',
											description: 'City, district, suburb, town, or village.',
											maxLength: 5000,
										},
										country: {
											type: 'string',
											description:
												'Two-letter country code ([ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2)).',
											maxLength: 5000,
										},
										line1: {
											type: 'string',
											description:
												'Address line 1, such as the street, PO Box, or company name.',
											maxLength: 5000,
										},
										line2: {
											type: 'string',
											description:
												'Address line 2, such as the apartment, suite, unit, or building.',
											maxLength: 5000,
										},
										postal_code: {
											type: 'string',
											description: 'ZIP or postal code.',
											maxLength: 5000,
										},
										state: {
											type: 'string',
											description:
												'State, county, province, or region ([ISO 3166-2](https://en.wikipedia.org/wiki/ISO_3166-2)).',
											maxLength: 5000,
										},
									},
								},
								{ type: 'string', enum: [''] },
							],
						},
						email: {
							description: 'Email address.',
							anyOf: [
								{ type: 'string', maxLength: 800 },
								{ type: 'string', enum: [''] },
							],
						},
						name: {
							description: 'Full name.',
							anyOf: [
								{ type: 'string', maxLength: 5000 },
								{ type: 'string', enum: [''] },
							],
						},
						phone: {
							description: 'Billing phone number (including extension).',
							anyOf: [
								{ type: 'string', maxLength: 5000 },
								{ type: 'string', enum: [''] },
							],
						},
						tax_id: {
							type: 'string',
							description:
								'Taxpayer identification number. Used only for transactions between LATAM buyers and non-LATAM sellers.',
							maxLength: 5000,
						},
					},
				},
				bizum: {
					type: 'object',
					description:
						'If this is a `bizum` PaymentMethod, this hash contains details about the Bizum payment method.',
					properties: {},
				},
				blik: {
					type: 'object',
					description:
						'If this is a `blik` PaymentMethod, this hash contains details about the BLIK payment method.',
					properties: {},
				},
				boleto: {
					type: 'object',
					description:
						'If this is a `boleto` PaymentMethod, this hash contains details about the Boleto payment method.',
					required: ['tax_id'],
					properties: {
						tax_id: {
							type: 'string',
							description:
								'The tax ID of the customer (CPF for individual consumers or CNPJ for businesses consumers)',
							maxLength: 5000,
						},
					},
				},
				card: {
					description:
						'If this is a `card` PaymentMethod, this hash contains the user\'s card details. For backwards compatibility, you can alternatively provide a Stripe token (e.g., for Apple Pay, Amex Express Checkout, or legacy Checkout) into the card hash with format `card: {token: "tok_visa"}`. When providing a card number, you must meet the requirements for [PCI compliance](https://stripe.com/docs/security#validating-pci-compliance). We strongly recommend using Stripe.js instead of interacting with this API directly.',
					anyOf: [
						{
							type: 'object',
							required: ['exp_month', 'exp_year', 'number'],
							properties: {
								cvc: {
									type: 'string',
									description:
										"The card's CVC. It is highly recommended to always include this value.",
									maxLength: 5000,
								},
								exp_month: {
									type: 'integer',
									description:
										"Two-digit number representing the card's expiration month.",
								},
								exp_year: {
									type: 'integer',
									description:
										"Four-digit number representing the card's expiration year.",
								},
								networks: {
									type: 'object',
									description:
										'Contains information about card networks used to process the payment.',
									properties: {
										preferred: {
											type: 'string',
											description:
												"The customer's preferred card network for co-branded cards. Supports `cartes_bancaires`, `mastercard`, or `visa`. Selection of a network that does not apply to the card will be stored as `invalid_preference` on the card.",
											enum: ['cartes_bancaires', 'mastercard', 'visa'],
										},
									},
								},
								number: {
									type: 'string',
									description:
										'The card number, as a string without any separators.',
									maxLength: 5000,
								},
							},
						},
						{
							type: 'object',
							required: ['token'],
							properties: {
								token: {
									type: 'string',
									description:
										'For backwards compatibility, you can alternatively provide a Stripe token (e.g., for Apple Pay, Amex Express Checkout, or legacy Checkout) into the card hash with format card: {token: "tok_visa"}.',
									maxLength: 5000,
								},
							},
						},
					],
				},
				cashapp: {
					type: 'object',
					description:
						'If this is a `cashapp` PaymentMethod, this hash contains details about the Cash App Pay payment method.',
					properties: {},
				},
				crypto: {
					type: 'object',
					description:
						'If this is a Crypto PaymentMethod, this hash contains details about the Crypto payment method.',
					properties: {},
				},
				custom: {
					type: 'object',
					description:
						'If this is a `custom` PaymentMethod, this hash contains details about the Custom payment method.',
					required: ['type'],
					properties: {
						type: {
							type: 'string',
							description:
								"ID of the Dashboard-only CustomPaymentMethodType. This field is used by Stripe products' internal code to support CPMs.",
							maxLength: 5000,
						},
					},
				},
				customer: {
					type: 'string',
					description:
						'The `Customer` to whom the original PaymentMethod is attached.',
					maxLength: 5000,
				},
				customer_balance: {
					type: 'object',
					description:
						'If this is a `customer_balance` PaymentMethod, this hash contains details about the CustomerBalance payment method.',
					properties: {},
				},
				eps: {
					type: 'object',
					description:
						'If this is an `eps` PaymentMethod, this hash contains details about the EPS payment method.',
					properties: {
						bank: {
							type: 'string',
							description: "The customer's bank.",
							enum: [
								'arzte_und_apotheker_bank',
								'austrian_anadi_bank_ag',
								'bank_austria',
								'bankhaus_carl_spangler',
								'bankhaus_schelhammer_und_schattera_ag',
								'bawag_psk_ag',
								'bks_bank_ag',
								'brull_kallmus_bank_ag',
								'btv_vier_lander_bank',
								'capital_bank_grawe_gruppe_ag',
								'deutsche_bank_ag',
								'dolomitenbank',
								'easybank_ag',
								'erste_bank_und_sparkassen',
								'hypo_alpeadriabank_international_ag',
								'hypo_bank_burgenland_aktiengesellschaft',
								'hypo_noe_lb_fur_niederosterreich_u_wien',
								'hypo_oberosterreich_salzburg_steiermark',
								'hypo_tirol_bank_ag',
								'hypo_vorarlberg_bank_ag',
								'marchfelder_bank',
								'oberbank_ag',
								'raiffeisen_bankengruppe_osterreich',
								'schoellerbank_ag',
								'sparda_bank_wien',
								'volksbank_gruppe',
								'volkskreditbank_ag',
								'vr_bank_braunau',
							],
							maxLength: 5000,
						},
					},
				},
				expand: {
					type: 'array',
					description:
						'Specifies which fields in the response should be expanded.',
					items: { type: 'string', maxLength: 5000 },
				},
				fpx: {
					type: 'object',
					description:
						'If this is an `fpx` PaymentMethod, this hash contains details about the FPX payment method.',
					required: ['bank'],
					properties: {
						account_holder_type: {
							type: 'string',
							description: 'Account holder type for FPX transaction',
							enum: ['company', 'individual'],
							maxLength: 5000,
						},
						bank: {
							type: 'string',
							description: "The customer's bank.",
							enum: [
								'affin_bank',
								'agrobank',
								'alliance_bank',
								'ambank',
								'bank_islam',
								'bank_muamalat',
								'bank_of_china',
								'bank_rakyat',
								'bnp_paribas',
								'bsn',
								'cimb',
								'citibank',
								'deutsche_bank',
								'hong_leong_bank',
								'hsbc',
								'kfh',
								'maybank2e',
								'maybank2u',
								'mbsb_bank',
								'ocbc',
								'pb_enterprise',
								'public_bank',
								'rhb',
								'standard_chartered',
								'uob',
							],
							maxLength: 5000,
						},
					},
				},
				giropay: {
					type: 'object',
					description:
						'If this is a `giropay` PaymentMethod, this hash contains details about the Giropay payment method.',
					properties: {},
				},
				grabpay: {
					type: 'object',
					description:
						'If this is a `grabpay` PaymentMethod, this hash contains details about the GrabPay payment method.',
					properties: {},
				},
				ideal: {
					type: 'object',
					description:
						'If this is an `ideal` PaymentMethod, this hash contains details about the iDEAL payment method.',
					properties: {
						bank: {
							type: 'string',
							description:
								"The customer's bank. Only use this parameter for existing customers. Don't use it for new customers.",
							enum: [
								'abn_amro',
								'adyen',
								'asn_bank',
								'bunq',
								'buut',
								'finom',
								'handelsbanken',
								'ing',
								'knab',
								'mollie',
								'moneyou',
								'n26',
								'nn',
								'rabobank',
								'regiobank',
								'revolut',
								'sns_bank',
								'triodos_bank',
								'van_lanschot',
								'yoursafe',
							],
							maxLength: 5000,
						},
					},
				},
				interac_present: {
					type: 'object',
					description:
						'If this is an `interac_present` PaymentMethod, this hash contains details about the Interac Present payment method.',
					properties: {},
				},
				kakao_pay: {
					type: 'object',
					description:
						'If this is a `kakao_pay` PaymentMethod, this hash contains details about the Kakao Pay payment method.',
					properties: {},
				},
				klarna: {
					type: 'object',
					description:
						'If this is a `klarna` PaymentMethod, this hash contains details about the Klarna payment method.',
					properties: {
						dob: {
							type: 'object',
							description: "Customer's date of birth",
							required: ['day', 'month', 'year'],
							properties: {
								day: {
									type: 'integer',
									description: 'The day of birth, between 1 and 31.',
								},
								month: {
									type: 'integer',
									description: 'The month of birth, between 1 and 12.',
								},
								year: {
									type: 'integer',
									description: 'The four-digit year of birth.',
								},
							},
						},
					},
				},
				konbini: {
					type: 'object',
					description:
						'If this is a `konbini` PaymentMethod, this hash contains details about the Konbini payment method.',
					properties: {},
				},
				kr_card: {
					type: 'object',
					description:
						'If this is a `kr_card` PaymentMethod, this hash contains details about the Korean Card payment method.',
					properties: {},
				},
				link: {
					type: 'object',
					description:
						'If this is an `Link` PaymentMethod, this hash contains details about the Link payment method (Link is also known as Onelink in the UK).',
					properties: {},
				},
				mb_way: {
					type: 'object',
					description:
						'If this is a MB WAY PaymentMethod, this hash contains details about the MB WAY payment method.',
					properties: {},
				},
				metadata: {
					type: 'object',
					description:
						'Set of [key-value pairs](https://docs.stripe.com/api/metadata) that you can attach to an object. This can be useful for storing additional information about the object in a structured format. Individual keys can be unset by posting an empty value to them. All keys can be unset by posting an empty value to `metadata`.',
					additionalProperties: { type: 'string' },
				},
				mobilepay: {
					type: 'object',
					description:
						'If this is a `mobilepay` PaymentMethod, this hash contains details about the MobilePay payment method.',
					properties: {},
				},
				multibanco: {
					type: 'object',
					description:
						'If this is a `multibanco` PaymentMethod, this hash contains details about the Multibanco payment method.',
					properties: {},
				},
				naver_pay: {
					type: 'object',
					description:
						'If this is a `naver_pay` PaymentMethod, this hash contains details about the Naver Pay payment method.',
					properties: {
						funding: {
							type: 'string',
							description:
								'Whether to use Naver Pay points or a card to fund this transaction. If not provided, this defaults to `card`.',
							enum: ['card', 'points'],
						},
					},
				},
				nz_bank_account: {
					type: 'object',
					description:
						'If this is an nz_bank_account PaymentMethod, this hash contains details about the nz_bank_account payment method.',
					required: ['account_number', 'bank_code', 'branch_code', 'suffix'],
					properties: {
						account_holder_name: {
							type: 'string',
							description:
								'The name on the bank account. Only required if the account holder name is different from the name of the authorized signatory collected in the PaymentMethod’s billing details.',
							maxLength: 5000,
						},
						account_number: {
							type: 'string',
							description: 'The account number for the bank account.',
							maxLength: 5000,
						},
						bank_code: {
							type: 'string',
							description: "The numeric code for the bank account's bank.",
							maxLength: 5000,
						},
						branch_code: {
							type: 'string',
							description:
								"The numeric code for the bank account's bank branch.",
							maxLength: 5000,
						},
						reference: { type: 'string', maxLength: 128 },
						suffix: {
							type: 'string',
							description: 'The suffix of the bank account number.',
							maxLength: 5000,
						},
					},
				},
				oxxo: {
					type: 'object',
					description:
						'If this is an `oxxo` PaymentMethod, this hash contains details about the OXXO payment method.',
					properties: {},
				},
				p24: {
					type: 'object',
					description:
						'If this is a `p24` PaymentMethod, this hash contains details about the P24 payment method.',
					properties: {
						bank: {
							type: 'string',
							description: "The customer's bank.",
							enum: [
								'alior_bank',
								'bank_millennium',
								'bank_nowy_bfg_sa',
								'bank_pekao_sa',
								'banki_spbdzielcze',
								'blik',
								'bnp_paribas',
								'boz',
								'citi_handlowy',
								'credit_agricole',
								'envelobank',
								'etransfer_pocztowy24',
								'getin_bank',
								'ideabank',
								'ing',
								'inteligo',
								'mbank_mtransfer',
								'nest_przelew',
								'noble_pay',
								'pbac_z_ipko',
								'plus_bank',
								'santander_przelew24',
								'tmobile_usbugi_bankowe',
								'toyota_bank',
								'velobank',
								'volkswagen_bank',
							],
						},
					},
				},
				pay_by_bank: {
					type: 'object',
					description:
						'If this is a `pay_by_bank` PaymentMethod, this hash contains details about the PayByBank payment method.',
					properties: {},
				},
				payco: {
					type: 'object',
					description:
						'If this is a `payco` PaymentMethod, this hash contains details about the PAYCO payment method.',
					properties: {},
				},
				payment_method: {
					type: 'string',
					description: 'The PaymentMethod to share.',
					maxLength: 5000,
				},
				paynow: {
					type: 'object',
					description:
						'If this is a `paynow` PaymentMethod, this hash contains details about the PayNow payment method.',
					properties: {},
				},
				paypal: {
					type: 'object',
					description:
						'If this is a `paypal` PaymentMethod, this hash contains details about the PayPal payment method.',
					properties: {},
				},
				paypay: {
					type: 'object',
					description:
						'If this is a `paypay` PaymentMethod, this hash contains details about the PayPay payment method.',
					properties: {},
				},
				payto: {
					type: 'object',
					description:
						'If this is a `payto` PaymentMethod, this hash contains details about the PayTo payment method.',
					properties: {
						account_number: {
							type: 'string',
							description: 'The account number for the bank account.',
							maxLength: 5000,
						},
						bsb_number: {
							type: 'string',
							description: 'Bank-State-Branch number of the bank account.',
							maxLength: 5000,
						},
						pay_id: {
							type: 'string',
							description: 'The PayID alias for the bank account.',
							maxLength: 5000,
						},
					},
				},
				pix: {
					type: 'object',
					description:
						'If this is a `pix` PaymentMethod, this hash contains details about the Pix payment method.',
					properties: {},
				},
				promptpay: {
					type: 'object',
					description:
						'If this is a `promptpay` PaymentMethod, this hash contains details about the PromptPay payment method.',
					properties: {},
				},
				radar_options: {
					type: 'object',
					description:
						'Options to configure Radar. See [Radar Session](https://docs.stripe.com/radar/radar-session) for more information.',
					properties: {
						session: {
							type: 'string',
							description:
								'A [Radar Session](https://docs.stripe.com/radar/radar-session) is a snapshot of the browser metadata and device details that help Radar make more accurate predictions on your payments.',
							maxLength: 5000,
						},
					},
				},
				revolut_pay: {
					type: 'object',
					description:
						'If this is a `revolut_pay` PaymentMethod, this hash contains details about the Revolut Pay payment method.',
					properties: {},
				},
				samsung_pay: {
					type: 'object',
					description:
						'If this is a `samsung_pay` PaymentMethod, this hash contains details about the SamsungPay payment method.',
					properties: {},
				},
				satispay: {
					type: 'object',
					description:
						'If this is a `satispay` PaymentMethod, this hash contains details about the Satispay payment method.',
					properties: {},
				},
				scalapay: {
					type: 'object',
					description:
						'If this is a Scalapay PaymentMethod, this hash contains details about the Scalapay payment method.',
					properties: {},
				},
				sepa_debit: {
					type: 'object',
					description:
						'If this is a `sepa_debit` PaymentMethod, this hash contains details about the SEPA debit bank account.',
					required: ['iban'],
					properties: {
						iban: {
							type: 'string',
							description: 'IBAN of the bank account.',
							maxLength: 5000,
						},
					},
				},
				sequra: {
					type: 'object',
					description:
						'If this is a SeQura PaymentMethod, this hash contains details about the SeQura payment method.',
					properties: {},
				},
				sofort: {
					type: 'object',
					description:
						'If this is a `sofort` PaymentMethod, this hash contains details about the SOFORT payment method.',
					required: ['country'],
					properties: {
						country: {
							type: 'string',
							description:
								'Two-letter ISO code representing the country the bank account is located in.',
							enum: ['AT', 'BE', 'DE', 'ES', 'IT', 'NL'],
						},
					},
				},
				sunbit: {
					type: 'object',
					description:
						'If this is a `sunbit` PaymentMethod, this hash contains details about the Sunbit payment method.',
					properties: {},
				},
				swish: {
					type: 'object',
					description:
						'If this is a `swish` PaymentMethod, this hash contains details about the Swish payment method.',
					properties: {},
				},
				twint: {
					type: 'object',
					description:
						'If this is a TWINT PaymentMethod, this hash contains details about the TWINT payment method.',
					properties: {},
				},
				type: {
					type: 'string',
					description:
						'The type of the PaymentMethod. An additional hash is included on the PaymentMethod with a name matching this value. It contains additional information specific to the PaymentMethod type.',
					enum: [
						'acss_debit',
						'affirm',
						'afterpay_clearpay',
						'alipay',
						'alma',
						'amazon_pay',
						'au_becs_debit',
						'bacs_debit',
						'bancontact',
						'billie',
						'bizum',
						'blik',
						'boleto',
						'card',
						'cashapp',
						'crypto',
						'custom',
						'customer_balance',
						'eps',
						'fpx',
						'giropay',
						'grabpay',
						'ideal',
						'kakao_pay',
						'klarna',
						'konbini',
						'kr_card',
						'link',
						'mb_way',
						'mobilepay',
						'multibanco',
						'naver_pay',
						'nz_bank_account',
						'oxxo',
						'p24',
						'pay_by_bank',
						'payco',
						'paynow',
						'paypal',
						'paypay',
						'payto',
						'pix',
						'promptpay',
						'revolut_pay',
						'samsung_pay',
						'satispay',
						'scalapay',
						'sepa_debit',
						'sequra',
						'sofort',
						'sunbit',
						'swish',
						'twint',
						'upi',
						'us_bank_account',
						'wechat_pay',
						'zip',
					],
				},
				upi: {
					type: 'object',
					description:
						'If this is a `upi` PaymentMethod, this hash contains details about the UPI payment method.',
					properties: {
						mandate_options: {
							type: 'object',
							description: 'Configuration options for setting up an eMandate',
							properties: {
								amount: {
									type: 'integer',
									description: 'Amount to be charged for future payments.',
								},
								amount_type: {
									type: 'string',
									description:
										'One of `fixed` or `maximum`. If `fixed`, the `amount` param refers to the exact amount to be charged in future payments. If `maximum`, the amount charged can be up to the value passed for the `amount` param.',
									enum: ['fixed', 'maximum'],
								},
								description: {
									type: 'string',
									description:
										'A description of the mandate or subscription that is meant to be displayed to the customer.',
									maxLength: 20,
								},
								end_date: {
									type: 'integer',
									format: 'unix-time',
									description: 'End date of the mandate or subscription.',
								},
							},
						},
					},
				},
				us_bank_account: {
					type: 'object',
					description:
						'If this is an `us_bank_account` PaymentMethod, this hash contains details about the US bank account payment method.',
					properties: {
						account_holder_type: {
							type: 'string',
							description: 'Account holder type: individual or company.',
							enum: ['company', 'individual'],
						},
						account_number: {
							type: 'string',
							description: 'Account number of the bank account.',
							maxLength: 5000,
						},
						account_type: {
							type: 'string',
							description:
								'Account type: checkings or savings. Defaults to checking if omitted.',
							enum: ['checking', 'savings'],
						},
						financial_connections_account: {
							type: 'string',
							description:
								'The ID of a Financial Connections Account to use as a payment method.',
							maxLength: 5000,
						},
						routing_number: {
							type: 'string',
							description: 'Routing number of the bank account.',
							maxLength: 5000,
						},
					},
				},
				wechat_pay: {
					type: 'object',
					description:
						'If this is an `wechat_pay` PaymentMethod, this hash contains details about the wechat_pay payment method.',
					properties: {},
				},
				zip: {
					type: 'object',
					description:
						'If this is a `zip` PaymentMethod, this hash contains details about the Zip payment method.',
					properties: {},
				},
			},
			required: [],
		},
		output: { $ref: 'payment_method' },
		empty: false,
		bodyAlternatives: [],
	}),
	'paymentMethods.detach': () => ({
		id: 'paymentMethods.detach',
		method: 'POST',
		path: '/v1/payment_methods/{payment_method}/detach',
		request: 'form',
		response: 'json',
		fields: [
			['payment_method', 'path', 'payment_method'],
			['expand', 'body', 'expand'],
		],
		input: {
			type: 'object',
			properties: {
				payment_method: {
					type: 'string',
					maxLength: 5000,
					description: 'Unique identifier for the object.',
				},
				expand: {
					type: 'array',
					description:
						'Specifies which fields in the response should be expanded.',
					items: { type: 'string', maxLength: 5000 },
				},
			},
			required: ['payment_method'],
		},
		output: { $ref: 'payment_method' },
		empty: false,
		bodyAlternatives: [],
	}),
	'paymentMethods.get': () => ({
		id: 'paymentMethods.get',
		method: 'GET',
		path: '/v1/payment_methods/{payment_method}',
		request: 'none',
		response: 'json',
		fields: [
			['expand', 'query', 'expand'],
			['payment_method', 'path', 'payment_method'],
		],
		input: {
			type: 'object',
			properties: {
				expand: {
					type: 'array',
					items: { type: 'string', maxLength: 5000 },
					description:
						'Specifies which fields in the response should be expanded.',
				},
				payment_method: {
					type: 'string',
					maxLength: 5000,
					description: 'Unique identifier for the object.',
				},
			},
			required: ['payment_method'],
		},
		output: { $ref: 'payment_method' },
		empty: false,
		bodyAlternatives: [],
	}),
	'paymentMethods.list': () => ({
		id: 'paymentMethods.list',
		method: 'GET',
		path: '/v1/payment_methods',
		request: 'none',
		response: 'json',
		fields: [
			['allow_redisplay', 'query', 'allow_redisplay'],
			['customer', 'query', 'customer'],
			['customer_account', 'query', 'customer_account'],
			['ending_before', 'query', 'ending_before'],
			['expand', 'query', 'expand'],
			['limit', 'query', 'limit'],
			['starting_after', 'query', 'starting_after'],
			['type', 'query', 'type'],
		],
		input: {
			type: 'object',
			properties: {
				allow_redisplay: {
					type: 'string',
					enum: ['always', 'limited', 'unspecified'],
					description:
						'This field indicates whether this payment method can be shown again to its customer in a checkout flow. Stripe products such as Checkout and Elements use this field to determine whether a payment method can be shown as a saved payment method in a checkout flow.',
				},
				customer: {
					type: 'string',
					maxLength: 5000,
					description:
						'The ID of the customer whose PaymentMethods will be retrieved.',
				},
				customer_account: {
					type: 'string',
					maxLength: 5000,
					description:
						'The ID of the Account whose PaymentMethods will be retrieved.',
				},
				ending_before: {
					type: 'string',
					maxLength: 5000,
					description:
						'A cursor for use in pagination. `ending_before` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, starting with `obj_bar`, your subsequent call can include `ending_before=obj_bar` in order to fetch the previous page of the list.',
				},
				expand: {
					type: 'array',
					items: { type: 'string', maxLength: 5000 },
					description:
						'Specifies which fields in the response should be expanded.',
				},
				limit: {
					type: 'integer',
					description:
						'A limit on the number of objects to be returned. Limit can range between 1 and 100, and the default is 10.',
				},
				starting_after: {
					type: 'string',
					maxLength: 5000,
					description:
						'A cursor for use in pagination. `starting_after` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, ending with `obj_foo`, your subsequent call can include `starting_after=obj_foo` in order to fetch the next page of the list.',
				},
				type: {
					type: 'string',
					enum: [
						'acss_debit',
						'affirm',
						'afterpay_clearpay',
						'alipay',
						'alma',
						'amazon_pay',
						'au_becs_debit',
						'bacs_debit',
						'bancontact',
						'billie',
						'bizum',
						'blik',
						'boleto',
						'card',
						'cashapp',
						'crypto',
						'custom',
						'customer_balance',
						'eps',
						'fpx',
						'giropay',
						'grabpay',
						'ideal',
						'kakao_pay',
						'klarna',
						'konbini',
						'kr_card',
						'link',
						'mb_way',
						'mobilepay',
						'multibanco',
						'naver_pay',
						'nz_bank_account',
						'oxxo',
						'p24',
						'pay_by_bank',
						'payco',
						'paynow',
						'paypal',
						'paypay',
						'payto',
						'pix',
						'promptpay',
						'revolut_pay',
						'samsung_pay',
						'satispay',
						'scalapay',
						'sepa_debit',
						'sequra',
						'sofort',
						'sunbit',
						'swish',
						'twint',
						'upi',
						'us_bank_account',
						'wechat_pay',
						'zip',
					],
					description:
						'Filters the list by the object `type` field. Unfiltered, the list returns all payment method types except `custom`. If your integration expects only one type of payment method in the response, specify that type value in the request to reduce your payload.',
				},
			},
			required: [],
		},
		output: {
			type: 'object',
			description: '',
			required: ['data', 'has_more', 'object', 'url'],
			properties: {
				data: { type: 'array', items: { $ref: 'payment_method' } },
				has_more: {
					type: 'boolean',
					description:
						'True if this list has another page of items after this one that can be fetched.',
				},
				object: {
					type: 'string',
					description:
						"String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
					enum: ['list'],
				},
				url: {
					type: 'string',
					description: 'The URL where this list can be accessed.',
					maxLength: 5000,
					pattern: '^/v1/payment_methods',
				},
			},
		},
		empty: false,
		bodyAlternatives: [],
	}),
	'paymentMethods.update': () => ({
		id: 'paymentMethods.update',
		method: 'POST',
		path: '/v1/payment_methods/{payment_method}',
		request: 'form',
		response: 'json',
		fields: [
			['payment_method', 'path', 'payment_method'],
			['allow_redisplay', 'body', 'allow_redisplay'],
			['billing_details', 'body', 'billing_details'],
			['card', 'body', 'card'],
			['expand', 'body', 'expand'],
			['metadata', 'body', 'metadata'],
			['us_bank_account', 'body', 'us_bank_account'],
		],
		input: {
			type: 'object',
			properties: {
				payment_method: {
					type: 'string',
					maxLength: 5000,
					description: 'Unique identifier for the object.',
				},
				allow_redisplay: {
					type: 'string',
					description:
						'This field indicates whether this payment method can be shown again to its customer in a checkout flow. Stripe products such as Checkout and Elements use this field to determine whether a payment method can be shown as a saved payment method in a checkout flow. The field defaults to `unspecified`.',
					enum: ['always', 'limited', 'unspecified'],
				},
				billing_details: {
					type: 'object',
					description:
						'Billing information associated with the PaymentMethod that may be used or required by particular types of payment methods.',
					properties: {
						address: {
							description: 'Billing address.',
							anyOf: [
								{
									type: 'object',
									properties: {
										city: {
											type: 'string',
											description: 'City, district, suburb, town, or village.',
											maxLength: 5000,
										},
										country: {
											type: 'string',
											description:
												'Two-letter country code ([ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2)).',
											maxLength: 5000,
										},
										line1: {
											type: 'string',
											description:
												'Address line 1, such as the street, PO Box, or company name.',
											maxLength: 5000,
										},
										line2: {
											type: 'string',
											description:
												'Address line 2, such as the apartment, suite, unit, or building.',
											maxLength: 5000,
										},
										postal_code: {
											type: 'string',
											description: 'ZIP or postal code.',
											maxLength: 5000,
										},
										state: {
											type: 'string',
											description:
												'State, county, province, or region ([ISO 3166-2](https://en.wikipedia.org/wiki/ISO_3166-2)).',
											maxLength: 5000,
										},
									},
								},
								{ type: 'string', enum: [''] },
							],
						},
						email: {
							description: 'Email address.',
							anyOf: [
								{ type: 'string', maxLength: 800 },
								{ type: 'string', enum: [''] },
							],
						},
						name: {
							description: 'Full name.',
							anyOf: [
								{ type: 'string', maxLength: 5000 },
								{ type: 'string', enum: [''] },
							],
						},
						phone: {
							description: 'Billing phone number (including extension).',
							anyOf: [
								{ type: 'string', maxLength: 5000 },
								{ type: 'string', enum: [''] },
							],
						},
						tax_id: {
							type: 'string',
							description:
								'Taxpayer identification number. Used only for transactions between LATAM buyers and non-LATAM sellers.',
							maxLength: 5000,
						},
					},
				},
				card: {
					type: 'object',
					description:
						"If this is a `card` PaymentMethod, this hash contains the user's card details.",
					properties: {
						exp_month: {
							type: 'integer',
							description:
								"Two-digit number representing the card's expiration month.",
						},
						exp_year: {
							type: 'integer',
							description:
								"Four-digit number representing the card's expiration year.",
						},
						networks: {
							type: 'object',
							description:
								'Contains information about card networks used to process the payment.',
							properties: {
								preferred: {
									type: 'string',
									description:
										"The customer's preferred card network for co-branded cards. Supports `cartes_bancaires`, `mastercard`, or `visa`. Selection of a network that does not apply to the card will be stored as `invalid_preference` on the card.",
									enum: ['', 'cartes_bancaires', 'mastercard', 'visa'],
								},
							},
						},
					},
				},
				expand: {
					type: 'array',
					description:
						'Specifies which fields in the response should be expanded.',
					items: { type: 'string', maxLength: 5000 },
				},
				metadata: {
					description:
						'Set of [key-value pairs](https://docs.stripe.com/api/metadata) that you can attach to an object. This can be useful for storing additional information about the object in a structured format. Individual keys can be unset by posting an empty value to them. All keys can be unset by posting an empty value to `metadata`.',
					anyOf: [
						{ type: 'object', additionalProperties: { type: 'string' } },
						{ type: 'string', enum: [''] },
					],
				},
				us_bank_account: {
					type: 'object',
					description:
						'If this is an `us_bank_account` PaymentMethod, this hash contains details about the US bank account payment method.',
					properties: {
						account_holder_type: {
							type: 'string',
							description: 'Bank account holder type.',
							enum: ['company', 'individual'],
						},
						account_type: {
							type: 'string',
							description: 'Bank account type.',
							enum: ['checking', 'savings'],
						},
					},
				},
			},
			required: ['payment_method'],
		},
		output: { $ref: 'payment_method' },
		empty: false,
		bodyAlternatives: [],
	}),
	'paymentRecords.get': () => ({
		id: 'paymentRecords.get',
		method: 'GET',
		path: '/v1/payment_records/{id}',
		request: 'none',
		response: 'json',
		fields: [
			['expand', 'query', 'expand'],
			['id', 'path', 'id'],
		],
		input: {
			type: 'object',
			properties: {
				expand: {
					type: 'array',
					items: { type: 'string', maxLength: 5000 },
					description:
						'Specifies which fields in the response should be expanded.',
				},
				id: {
					type: 'string',
					maxLength: 5000,
					description: 'The ID of the Payment Record.',
				},
			},
			required: ['id'],
		},
		output: { $ref: 'payment_record' },
		empty: false,
		bodyAlternatives: [],
	}),
	'paymentRecords.list': () => ({
		id: 'paymentRecords.list',
		method: 'GET',
		path: '/v1/payment_records',
		request: 'none',
		response: 'json',
		fields: [
			['created_after', 'query', 'created_after'],
			['created_before', 'query', 'created_before'],
			['ending_before', 'query', 'ending_before'],
			['expand', 'query', 'expand'],
			['limit', 'query', 'limit'],
			['starting_after', 'query', 'starting_after'],
		],
		input: {
			type: 'object',
			properties: {
				created_after: {
					type: 'integer',
					format: 'unix-time',
					description:
						'Only return Payment Records that were created after this unix timestamp.',
				},
				created_before: {
					type: 'integer',
					format: 'unix-time',
					description:
						'Only return Payment Records that were created before this unix timestamp.',
				},
				ending_before: {
					type: 'string',
					maxLength: 5000,
					description:
						'A cursor for use in pagination. `ending_before` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, starting with `obj_bar`, your subsequent call can include `ending_before=obj_bar` in order to fetch the previous page of the list.',
				},
				expand: {
					type: 'array',
					items: { type: 'string', maxLength: 5000 },
					description:
						'Specifies which fields in the response should be expanded.',
				},
				limit: {
					type: 'integer',
					description:
						'A limit on the number of objects to be returned. Limit can range between 1 and 100, and the default is 10.',
				},
				starting_after: {
					type: 'string',
					maxLength: 5000,
					description:
						'A cursor for use in pagination. `starting_after` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, ending with `obj_foo`, your subsequent call can include `starting_after=obj_foo` in order to fetch the next page of the list.',
				},
			},
			required: [],
		},
		output: {
			type: 'object',
			description: 'A list of PaymentRecords.',
			required: ['data', 'has_more', 'object', 'url'],
			properties: {
				data: { type: 'array', items: { $ref: 'payment_record' } },
				has_more: {
					type: 'boolean',
					description:
						'True if this list has another page of items after this one that can be fetched.',
				},
				object: {
					type: 'string',
					description:
						"String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
					enum: ['list'],
				},
				url: {
					type: 'string',
					description: 'The URL where this list can be accessed.',
					maxLength: 5000,
				},
			},
		},
		empty: false,
		bodyAlternatives: [],
	}),
	'paymentRecords.reportPayment': () => ({
		id: 'paymentRecords.reportPayment',
		method: 'POST',
		path: '/v1/payment_records/report_payment',
		request: 'form',
		response: 'json',
		fields: [
			['amount_requested', 'body', 'amount_requested'],
			['canceled', 'body', 'canceled'],
			['customer_details', 'body', 'customer_details'],
			['customer_presence', 'body', 'customer_presence'],
			['description', 'body', 'description'],
			['expand', 'body', 'expand'],
			['failed', 'body', 'failed'],
			['guaranteed', 'body', 'guaranteed'],
			['initiated_at', 'body', 'initiated_at'],
			['metadata', 'body', 'metadata'],
			['outcome', 'body', 'outcome'],
			['payment_method_details', 'body', 'payment_method_details'],
			['processor_details', 'body', 'processor_details'],
			['shipping_details', 'body', 'shipping_details'],
		],
		input: {
			type: 'object',
			properties: {
				amount_requested: {
					type: 'object',
					description: 'The amount you initially requested for this payment.',
					required: ['currency', 'value'],
					properties: {
						currency: {
							type: 'string',
							format: 'currency',
							description:
								'Three-letter [ISO currency code](https://www.iso.org/iso-4217-currency-codes.html), in lowercase. Must be a [supported currency](https://stripe.com/docs/currencies).',
						},
						value: {
							type: 'integer',
							description:
								"A positive integer representing the amount in the currency's [minor unit](https://docs.stripe.com/currencies#zero-decimal). For example, `100` can represent 1 USD or 100 JPY.",
						},
					},
				},
				canceled: {
					type: 'object',
					description: 'Information about the payment attempt cancelation.',
					required: ['canceled_at'],
					properties: {
						canceled_at: {
							type: 'integer',
							format: 'unix-time',
							description:
								'When the reported payment was canceled. Measured in seconds since the Unix epoch.',
						},
					},
				},
				customer_details: {
					type: 'object',
					description: 'Customer information for this payment.',
					properties: {
						customer: {
							type: 'string',
							description: 'The customer who made the payment.',
							maxLength: 5000,
						},
						email: {
							type: 'string',
							description: "The customer's email address.",
							maxLength: 800,
						},
						name: {
							type: 'string',
							description: "The customer's name.",
							maxLength: 5000,
						},
						phone: {
							type: 'string',
							description: "The customer's phone number.",
						},
					},
				},
				customer_presence: {
					type: 'string',
					description:
						'Indicates whether the customer was present in your checkout flow during this payment.',
					enum: ['off_session', 'on_session'],
				},
				description: {
					type: 'string',
					description:
						'An arbitrary string attached to the object. Often useful for displaying to users.',
					maxLength: 5000,
				},
				expand: {
					type: 'array',
					description:
						'Specifies which fields in the response should be expanded.',
					items: { type: 'string', maxLength: 5000 },
				},
				failed: {
					type: 'object',
					description: 'Information about the payment attempt failure.',
					required: ['failed_at'],
					properties: {
						failed_at: {
							type: 'integer',
							format: 'unix-time',
							description:
								'When the reported payment failed. Measured in seconds since the Unix epoch.',
						},
					},
				},
				guaranteed: {
					type: 'object',
					description: 'Information about the payment attempt guarantee.',
					required: ['guaranteed_at'],
					properties: {
						guaranteed_at: {
							type: 'integer',
							format: 'unix-time',
							description:
								'When the reported payment was guaranteed. Measured in seconds since the Unix epoch.',
						},
					},
				},
				initiated_at: {
					type: 'integer',
					format: 'unix-time',
					description:
						'When the reported payment was initiated. Measured in seconds since the Unix epoch.',
				},
				metadata: {
					description:
						'Set of [key-value pairs](https://docs.stripe.com/api/metadata) that you can attach to an object. This can be useful for storing additional information about the object in a structured format. Individual keys can be unset by posting an empty value to them. All keys can be unset by posting an empty value to `metadata`.',
					anyOf: [
						{ type: 'object', additionalProperties: { type: 'string' } },
						{ type: 'string', enum: [''] },
					],
				},
				outcome: {
					type: 'string',
					description: 'The outcome of the reported payment.',
					enum: ['canceled', 'failed', 'guaranteed'],
				},
				payment_method_details: {
					type: 'object',
					description:
						'Information about the Payment Method debited for this payment.',
					properties: {
						billing_details: {
							type: 'object',
							description:
								'The billing details associated with the method of payment.',
							properties: {
								address: {
									type: 'object',
									description:
										'The billing address associated with the method of payment.',
									properties: {
										city: {
											type: 'string',
											description: 'City, district, suburb, town, or village.',
											maxLength: 5000,
										},
										country: {
											type: 'string',
											description:
												'Two-letter country code ([ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2)).',
											maxLength: 5000,
										},
										line1: {
											type: 'string',
											description:
												'Address line 1, such as the street, PO Box, or company name.',
											maxLength: 5000,
										},
										line2: {
											type: 'string',
											description:
												'Address line 2, such as the apartment, suite, unit, or building.',
											maxLength: 5000,
										},
										postal_code: {
											type: 'string',
											description: 'ZIP or postal code.',
											maxLength: 5000,
										},
										state: {
											type: 'string',
											description:
												'State, county, province, or region ([ISO 3166-2](https://en.wikipedia.org/wiki/ISO_3166-2)).',
											maxLength: 5000,
										},
									},
								},
								email: {
									type: 'string',
									description:
										'The billing email associated with the method of payment.',
									maxLength: 800,
								},
								name: {
									type: 'string',
									description:
										'The billing name associated with the method of payment.',
									maxLength: 5000,
								},
								phone: {
									type: 'string',
									description:
										'The billing phone number associated with the method of payment.',
								},
							},
						},
						custom: {
							type: 'object',
							description:
								'Information about the custom (user-defined) payment method used to make this payment.',
							properties: {
								display_name: {
									type: 'string',
									description:
										'Display name for the custom (user-defined) payment method type used to make this payment.',
									maxLength: 5000,
								},
								type: {
									type: 'string',
									description:
										'The custom payment method type associated with this payment.',
									maxLength: 5000,
								},
							},
						},
						payment_method: {
							type: 'string',
							description:
								'ID of the Stripe Payment Method used to make this payment.',
							maxLength: 5000,
						},
						type: {
							type: 'string',
							description:
								'The type of the payment method details. An additional hash is included on the payment_method_details with a name matching this value. It contains additional information specific to the type.',
							enum: ['custom'],
						},
					},
				},
				processor_details: {
					type: 'object',
					description: 'Processor information for this payment.',
					required: ['type'],
					properties: {
						custom: {
							type: 'object',
							description:
								'Information about the custom processor used to make this payment.',
							required: ['payment_reference'],
							properties: {
								payment_reference: {
									type: 'string',
									description:
										'An opaque string for manual reconciliation of this payment, for example a check number or a payment processor ID.',
									maxLength: 5000,
								},
							},
						},
						type: {
							type: 'string',
							description:
								'The type of the processor details. An additional hash is included on processor_details with a name matching this value. It contains additional information specific to the processor.',
							enum: ['custom'],
						},
					},
				},
				shipping_details: {
					type: 'object',
					description: 'Shipping information for this payment.',
					properties: {
						address: {
							type: 'object',
							description: 'The physical shipping address.',
							properties: {
								city: {
									type: 'string',
									description: 'City, district, suburb, town, or village.',
									maxLength: 5000,
								},
								country: {
									type: 'string',
									description:
										'Two-letter country code ([ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2)).',
									maxLength: 5000,
								},
								line1: {
									type: 'string',
									description:
										'Address line 1, such as the street, PO Box, or company name.',
									maxLength: 5000,
								},
								line2: {
									type: 'string',
									description:
										'Address line 2, such as the apartment, suite, unit, or building.',
									maxLength: 5000,
								},
								postal_code: {
									type: 'string',
									description: 'ZIP or postal code.',
									maxLength: 5000,
								},
								state: {
									type: 'string',
									description:
										'State, county, province, or region ([ISO 3166-2](https://en.wikipedia.org/wiki/ISO_3166-2)).',
									maxLength: 5000,
								},
							},
						},
						name: {
							type: 'string',
							description: "The shipping recipient's name.",
							maxLength: 5000,
						},
						phone: {
							type: 'string',
							description: "The shipping recipient's phone number.",
						},
					},
				},
			},
			required: ['amount_requested', 'initiated_at', 'payment_method_details'],
		},
		output: { $ref: 'payment_record' },
		empty: false,
		bodyAlternatives: [],
	}),
	'paymentRecords.reportPaymentAttempt': () => ({
		id: 'paymentRecords.reportPaymentAttempt',
		method: 'POST',
		path: '/v1/payment_records/{id}/report_payment_attempt',
		request: 'form',
		response: 'json',
		fields: [
			['id', 'path', 'id'],
			['canceled', 'body', 'canceled'],
			['description', 'body', 'description'],
			['expand', 'body', 'expand'],
			['failed', 'body', 'failed'],
			['guaranteed', 'body', 'guaranteed'],
			['initiated_at', 'body', 'initiated_at'],
			['metadata', 'body', 'metadata'],
			['outcome', 'body', 'outcome'],
			['payment_method_details', 'body', 'payment_method_details'],
			['shipping_details', 'body', 'shipping_details'],
		],
		input: {
			type: 'object',
			properties: {
				id: {
					type: 'string',
					maxLength: 5000,
					description: 'The ID of the Payment Record.',
				},
				canceled: {
					type: 'object',
					description: 'Information about the payment attempt cancelation.',
					required: ['canceled_at'],
					properties: {
						canceled_at: {
							type: 'integer',
							format: 'unix-time',
							description:
								'When the reported payment was canceled. Measured in seconds since the Unix epoch.',
						},
					},
				},
				description: {
					type: 'string',
					description:
						'An arbitrary string attached to the object. Often useful for displaying to users.',
					maxLength: 5000,
				},
				expand: {
					type: 'array',
					description:
						'Specifies which fields in the response should be expanded.',
					items: { type: 'string', maxLength: 5000 },
				},
				failed: {
					type: 'object',
					description: 'Information about the payment attempt failure.',
					required: ['failed_at'],
					properties: {
						failed_at: {
							type: 'integer',
							format: 'unix-time',
							description:
								'When the reported payment failed. Measured in seconds since the Unix epoch.',
						},
					},
				},
				guaranteed: {
					type: 'object',
					description: 'Information about the payment attempt guarantee.',
					required: ['guaranteed_at'],
					properties: {
						guaranteed_at: {
							type: 'integer',
							format: 'unix-time',
							description:
								'When the reported payment was guaranteed. Measured in seconds since the Unix epoch.',
						},
					},
				},
				initiated_at: {
					type: 'integer',
					format: 'unix-time',
					description:
						'When the reported payment was initiated. Measured in seconds since the Unix epoch.',
				},
				metadata: {
					description:
						'Set of [key-value pairs](https://docs.stripe.com/api/metadata) that you can attach to an object. This can be useful for storing additional information about the object in a structured format. Individual keys can be unset by posting an empty value to them. All keys can be unset by posting an empty value to `metadata`.',
					anyOf: [
						{ type: 'object', additionalProperties: { type: 'string' } },
						{ type: 'string', enum: [''] },
					],
				},
				outcome: {
					type: 'string',
					description: 'The outcome of the reported payment.',
					enum: ['canceled', 'failed', 'guaranteed'],
				},
				payment_method_details: {
					type: 'object',
					description:
						'Information about the Payment Method debited for this payment.',
					properties: {
						billing_details: {
							type: 'object',
							description:
								'The billing details associated with the method of payment.',
							properties: {
								address: {
									type: 'object',
									description:
										'The billing address associated with the method of payment.',
									properties: {
										city: {
											type: 'string',
											description: 'City, district, suburb, town, or village.',
											maxLength: 5000,
										},
										country: {
											type: 'string',
											description:
												'Two-letter country code ([ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2)).',
											maxLength: 5000,
										},
										line1: {
											type: 'string',
											description:
												'Address line 1, such as the street, PO Box, or company name.',
											maxLength: 5000,
										},
										line2: {
											type: 'string',
											description:
												'Address line 2, such as the apartment, suite, unit, or building.',
											maxLength: 5000,
										},
										postal_code: {
											type: 'string',
											description: 'ZIP or postal code.',
											maxLength: 5000,
										},
										state: {
											type: 'string',
											description:
												'State, county, province, or region ([ISO 3166-2](https://en.wikipedia.org/wiki/ISO_3166-2)).',
											maxLength: 5000,
										},
									},
								},
								email: {
									type: 'string',
									description:
										'The billing email associated with the method of payment.',
									maxLength: 800,
								},
								name: {
									type: 'string',
									description:
										'The billing name associated with the method of payment.',
									maxLength: 5000,
								},
								phone: {
									type: 'string',
									description:
										'The billing phone number associated with the method of payment.',
								},
							},
						},
						custom: {
							type: 'object',
							description:
								'Information about the custom (user-defined) payment method used to make this payment.',
							properties: {
								display_name: {
									type: 'string',
									description:
										'Display name for the custom (user-defined) payment method type used to make this payment.',
									maxLength: 5000,
								},
								type: {
									type: 'string',
									description:
										'The custom payment method type associated with this payment.',
									maxLength: 5000,
								},
							},
						},
						payment_method: {
							type: 'string',
							description:
								'ID of the Stripe Payment Method used to make this payment.',
							maxLength: 5000,
						},
						type: {
							type: 'string',
							description:
								'The type of the payment method details. An additional hash is included on the payment_method_details with a name matching this value. It contains additional information specific to the type.',
							enum: ['custom'],
						},
					},
				},
				shipping_details: {
					type: 'object',
					description: 'Shipping information for this payment.',
					properties: {
						address: {
							type: 'object',
							description: 'The physical shipping address.',
							properties: {
								city: {
									type: 'string',
									description: 'City, district, suburb, town, or village.',
									maxLength: 5000,
								},
								country: {
									type: 'string',
									description:
										'Two-letter country code ([ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2)).',
									maxLength: 5000,
								},
								line1: {
									type: 'string',
									description:
										'Address line 1, such as the street, PO Box, or company name.',
									maxLength: 5000,
								},
								line2: {
									type: 'string',
									description:
										'Address line 2, such as the apartment, suite, unit, or building.',
									maxLength: 5000,
								},
								postal_code: {
									type: 'string',
									description: 'ZIP or postal code.',
									maxLength: 5000,
								},
								state: {
									type: 'string',
									description:
										'State, county, province, or region ([ISO 3166-2](https://en.wikipedia.org/wiki/ISO_3166-2)).',
									maxLength: 5000,
								},
							},
						},
						name: {
							type: 'string',
							description: "The shipping recipient's name.",
							maxLength: 5000,
						},
						phone: {
							type: 'string',
							description: "The shipping recipient's phone number.",
						},
					},
				},
			},
			required: ['id', 'initiated_at'],
		},
		output: { $ref: 'payment_record' },
		empty: false,
		bodyAlternatives: [],
	}),
	'paymentRecords.reportPaymentAttemptCanceled': () => ({
		id: 'paymentRecords.reportPaymentAttemptCanceled',
		method: 'POST',
		path: '/v1/payment_records/{id}/report_payment_attempt_canceled',
		request: 'form',
		response: 'json',
		fields: [
			['id', 'path', 'id'],
			['canceled_at', 'body', 'canceled_at'],
			['expand', 'body', 'expand'],
			['metadata', 'body', 'metadata'],
		],
		input: {
			type: 'object',
			properties: {
				id: {
					type: 'string',
					maxLength: 5000,
					description: 'The ID of the Payment Record.',
				},
				canceled_at: {
					type: 'integer',
					format: 'unix-time',
					description:
						'When the reported payment was canceled. Measured in seconds since the Unix epoch.',
				},
				expand: {
					type: 'array',
					description:
						'Specifies which fields in the response should be expanded.',
					items: { type: 'string', maxLength: 5000 },
				},
				metadata: {
					description:
						'Set of [key-value pairs](https://docs.stripe.com/api/metadata) that you can attach to an object. This can be useful for storing additional information about the object in a structured format. Individual keys can be unset by posting an empty value to them. All keys can be unset by posting an empty value to `metadata`.',
					anyOf: [
						{ type: 'object', additionalProperties: { type: 'string' } },
						{ type: 'string', enum: [''] },
					],
				},
			},
			required: ['canceled_at', 'id'],
		},
		output: { $ref: 'payment_record' },
		empty: false,
		bodyAlternatives: [],
	}),
	'paymentRecords.reportPaymentAttemptFailed': () => ({
		id: 'paymentRecords.reportPaymentAttemptFailed',
		method: 'POST',
		path: '/v1/payment_records/{id}/report_payment_attempt_failed',
		request: 'form',
		response: 'json',
		fields: [
			['id', 'path', 'id'],
			['expand', 'body', 'expand'],
			['failed_at', 'body', 'failed_at'],
			['metadata', 'body', 'metadata'],
		],
		input: {
			type: 'object',
			properties: {
				id: {
					type: 'string',
					maxLength: 5000,
					description: 'The ID of the Payment Record.',
				},
				expand: {
					type: 'array',
					description:
						'Specifies which fields in the response should be expanded.',
					items: { type: 'string', maxLength: 5000 },
				},
				failed_at: {
					type: 'integer',
					format: 'unix-time',
					description:
						'When the reported payment failed. Measured in seconds since the Unix epoch.',
				},
				metadata: {
					description:
						'Set of [key-value pairs](https://docs.stripe.com/api/metadata) that you can attach to an object. This can be useful for storing additional information about the object in a structured format. Individual keys can be unset by posting an empty value to them. All keys can be unset by posting an empty value to `metadata`.',
					anyOf: [
						{ type: 'object', additionalProperties: { type: 'string' } },
						{ type: 'string', enum: [''] },
					],
				},
			},
			required: ['failed_at', 'id'],
		},
		output: { $ref: 'payment_record' },
		empty: false,
		bodyAlternatives: [],
	}),
	'paymentRecords.reportPaymentAttemptGuaranteed': () => ({
		id: 'paymentRecords.reportPaymentAttemptGuaranteed',
		method: 'POST',
		path: '/v1/payment_records/{id}/report_payment_attempt_guaranteed',
		request: 'form',
		response: 'json',
		fields: [
			['id', 'path', 'id'],
			['expand', 'body', 'expand'],
			['guaranteed_at', 'body', 'guaranteed_at'],
			['metadata', 'body', 'metadata'],
		],
		input: {
			type: 'object',
			properties: {
				id: {
					type: 'string',
					maxLength: 5000,
					description: 'The ID of the Payment Record.',
				},
				expand: {
					type: 'array',
					description:
						'Specifies which fields in the response should be expanded.',
					items: { type: 'string', maxLength: 5000 },
				},
				guaranteed_at: {
					type: 'integer',
					format: 'unix-time',
					description:
						'When the reported payment was guaranteed. Measured in seconds since the Unix epoch.',
				},
				metadata: {
					description:
						'Set of [key-value pairs](https://docs.stripe.com/api/metadata) that you can attach to an object. This can be useful for storing additional information about the object in a structured format. Individual keys can be unset by posting an empty value to them. All keys can be unset by posting an empty value to `metadata`.',
					anyOf: [
						{ type: 'object', additionalProperties: { type: 'string' } },
						{ type: 'string', enum: [''] },
					],
				},
			},
			required: ['guaranteed_at', 'id'],
		},
		output: { $ref: 'payment_record' },
		empty: false,
		bodyAlternatives: [],
	}),
	'paymentRecords.reportPaymentAttemptInformational': () => ({
		id: 'paymentRecords.reportPaymentAttemptInformational',
		method: 'POST',
		path: '/v1/payment_records/{id}/report_payment_attempt_informational',
		request: 'form',
		response: 'json',
		fields: [
			['id', 'path', 'id'],
			['customer_details', 'body', 'customer_details'],
			['description', 'body', 'description'],
			['expand', 'body', 'expand'],
			['metadata', 'body', 'metadata'],
			['shipping_details', 'body', 'shipping_details'],
		],
		input: {
			type: 'object',
			properties: {
				id: {
					type: 'string',
					maxLength: 5000,
					description: 'The ID of the Payment Record.',
				},
				customer_details: {
					type: 'object',
					description: 'Customer information for this payment.',
					properties: {
						customer: {
							type: 'string',
							description: 'The customer who made the payment.',
							maxLength: 5000,
						},
						email: {
							type: 'string',
							description: "The customer's email address.",
							maxLength: 800,
						},
						name: {
							type: 'string',
							description: "The customer's name.",
							maxLength: 5000,
						},
						phone: {
							type: 'string',
							description: "The customer's phone number.",
						},
					},
				},
				description: {
					description:
						'An arbitrary string attached to the object. Often useful for displaying to users.',
					anyOf: [
						{ type: 'string', maxLength: 5000 },
						{ type: 'string', enum: [''] },
					],
				},
				expand: {
					type: 'array',
					description:
						'Specifies which fields in the response should be expanded.',
					items: { type: 'string', maxLength: 5000 },
				},
				metadata: {
					description:
						'Set of [key-value pairs](https://docs.stripe.com/api/metadata) that you can attach to an object. This can be useful for storing additional information about the object in a structured format. Individual keys can be unset by posting an empty value to them. All keys can be unset by posting an empty value to `metadata`.',
					anyOf: [
						{ type: 'object', additionalProperties: { type: 'string' } },
						{ type: 'string', enum: [''] },
					],
				},
				shipping_details: {
					description: 'Shipping information for this payment.',
					anyOf: [
						{
							type: 'object',
							properties: {
								address: {
									type: 'object',
									description: 'The physical shipping address.',
									properties: {
										city: {
											type: 'string',
											description: 'City, district, suburb, town, or village.',
											maxLength: 5000,
										},
										country: {
											type: 'string',
											description:
												'Two-letter country code ([ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2)).',
											maxLength: 5000,
										},
										line1: {
											type: 'string',
											description:
												'Address line 1, such as the street, PO Box, or company name.',
											maxLength: 5000,
										},
										line2: {
											type: 'string',
											description:
												'Address line 2, such as the apartment, suite, unit, or building.',
											maxLength: 5000,
										},
										postal_code: {
											type: 'string',
											description: 'ZIP or postal code.',
											maxLength: 5000,
										},
										state: {
											type: 'string',
											description:
												'State, county, province, or region ([ISO 3166-2](https://en.wikipedia.org/wiki/ISO_3166-2)).',
											maxLength: 5000,
										},
									},
								},
								name: {
									type: 'string',
									description: "The shipping recipient's name.",
									maxLength: 5000,
								},
								phone: {
									type: 'string',
									description: "The shipping recipient's phone number.",
								},
							},
						},
						{ type: 'string', enum: [''] },
					],
				},
			},
			required: ['id'],
		},
		output: { $ref: 'payment_record' },
		empty: false,
		bodyAlternatives: [],
	}),
	'paymentRecords.reportRefund': () => ({
		id: 'paymentRecords.reportRefund',
		method: 'POST',
		path: '/v1/payment_records/{id}/report_refund',
		request: 'form',
		response: 'json',
		fields: [
			['id', 'path', 'id'],
			['amount', 'body', 'amount'],
			['expand', 'body', 'expand'],
			['initiated_at', 'body', 'initiated_at'],
			['metadata', 'body', 'metadata'],
			['outcome', 'body', 'outcome'],
			['processor_details', 'body', 'processor_details'],
			['refunded', 'body', 'refunded'],
		],
		input: {
			type: 'object',
			properties: {
				id: {
					type: 'string',
					maxLength: 5000,
					description: 'The ID of the Payment Record.',
				},
				amount: {
					type: 'object',
					description:
						'A positive integer in the [smallest currency unit](https://docs.stripe.com/currencies#zero-decimal) representing how much of this payment to refund. Can refund only up to the remaining, unrefunded amount of the payment.',
					required: ['currency', 'value'],
					properties: {
						currency: {
							type: 'string',
							format: 'currency',
							description:
								'Three-letter [ISO currency code](https://www.iso.org/iso-4217-currency-codes.html), in lowercase. Must be a [supported currency](https://stripe.com/docs/currencies).',
						},
						value: {
							type: 'integer',
							description:
								"A positive integer representing the amount in the currency's [minor unit](https://docs.stripe.com/currencies#zero-decimal). For example, `100` can represent 1 USD or 100 JPY.",
						},
					},
				},
				expand: {
					type: 'array',
					description:
						'Specifies which fields in the response should be expanded.',
					items: { type: 'string', maxLength: 5000 },
				},
				initiated_at: {
					type: 'integer',
					format: 'unix-time',
					description:
						'When the reported refund was initiated. Measured in seconds since the Unix epoch.',
				},
				metadata: {
					description:
						'Set of [key-value pairs](https://docs.stripe.com/api/metadata) that you can attach to an object. This can be useful for storing additional information about the object in a structured format. Individual keys can be unset by posting an empty value to them. All keys can be unset by posting an empty value to `metadata`.',
					anyOf: [
						{ type: 'object', additionalProperties: { type: 'string' } },
						{ type: 'string', enum: [''] },
					],
				},
				outcome: {
					type: 'string',
					description: 'The outcome of the reported refund.',
					enum: ['refunded'],
				},
				processor_details: {
					type: 'object',
					description: 'Processor information for this refund.',
					required: ['type'],
					properties: {
						custom: {
							type: 'object',
							description:
								'Information about the custom processor used to make this refund.',
							required: ['refund_reference'],
							properties: {
								refund_reference: {
									type: 'string',
									description:
										'A reference to the external refund. This field must be unique across all refunds.',
									maxLength: 5000,
								},
							},
						},
						type: {
							type: 'string',
							description:
								'The type of the processor details. An additional hash is included on processor_details with a name matching this value. It contains additional information specific to the processor.',
							enum: ['custom'],
						},
					},
				},
				refunded: {
					type: 'object',
					description: 'Information about the payment attempt refund.',
					required: ['refunded_at'],
					properties: {
						refunded_at: {
							type: 'integer',
							format: 'unix-time',
							description:
								'When the reported refund completed. Measured in seconds since the Unix epoch.',
						},
					},
				},
			},
			required: ['id', 'outcome', 'processor_details'],
		},
		output: { $ref: 'payment_record' },
		empty: false,
		bodyAlternatives: [],
	}),
	'payouts.cancel': () => ({
		id: 'payouts.cancel',
		method: 'POST',
		path: '/v1/payouts/{payout}/cancel',
		request: 'form',
		response: 'json',
		fields: [
			['payout', 'path', 'payout'],
			['expand', 'body', 'expand'],
		],
		input: {
			type: 'object',
			properties: {
				payout: {
					type: 'string',
					maxLength: 5000,
					description: 'Unique identifier for the object.',
				},
				expand: {
					type: 'array',
					description:
						'Specifies which fields in the response should be expanded.',
					items: { type: 'string', maxLength: 5000 },
				},
			},
			required: ['payout'],
		},
		output: { $ref: 'payout' },
		empty: false,
		bodyAlternatives: [],
	}),
	'payouts.create': () => ({
		id: 'payouts.create',
		method: 'POST',
		path: '/v1/payouts',
		request: 'form',
		response: 'json',
		fields: [
			['amount', 'body', 'amount'],
			['currency', 'body', 'currency'],
			['description', 'body', 'description'],
			['destination', 'body', 'destination'],
			['expand', 'body', 'expand'],
			['metadata', 'body', 'metadata'],
			['method', 'body', 'method'],
			['payout_method', 'body', 'payout_method'],
			['source_type', 'body', 'source_type'],
			['statement_descriptor', 'body', 'statement_descriptor'],
		],
		input: {
			type: 'object',
			properties: {
				amount: {
					type: 'integer',
					description:
						'A positive integer in cents representing how much to pay out.',
				},
				currency: {
					type: 'string',
					format: 'currency',
					description:
						'Three-letter [ISO currency code](https://www.iso.org/iso-4217-currency-codes.html), in lowercase. Must be a [supported currency](https://stripe.com/docs/currencies).',
				},
				description: {
					type: 'string',
					description:
						'An arbitrary string attached to the object. Often useful for displaying to users.',
					maxLength: 5000,
				},
				destination: {
					type: 'string',
					description:
						"The ID of a bank account or a card to send the payout to. If you don't provide a destination, we use the default external account for the specified currency.",
				},
				expand: {
					type: 'array',
					description:
						'Specifies which fields in the response should be expanded.',
					items: { type: 'string', maxLength: 5000 },
				},
				metadata: {
					type: 'object',
					description:
						'Set of [key-value pairs](https://docs.stripe.com/api/metadata) that you can attach to an object. This can be useful for storing additional information about the object in a structured format. Individual keys can be unset by posting an empty value to them. All keys can be unset by posting an empty value to `metadata`.',
					additionalProperties: { type: 'string' },
				},
				method: {
					type: 'string',
					description:
						'The method used to send this payout, which is `standard` or `instant`. We support `instant` for payouts to debit cards and bank accounts in certain countries. Learn more about [bank support for Instant Payouts](https://stripe.com/docs/payouts/instant-payouts-banks).',
					enum: ['instant', 'standard'],
					maxLength: 5000,
				},
				payout_method: {
					type: 'string',
					description: 'The ID of a v2 FinancialAccount to send funds to.',
				},
				source_type: {
					type: 'string',
					description:
						'The balance type of your Stripe balance to draw this payout from. Balances for different payment sources are kept separately. You can find the amounts with the Balances API. One of `bank_account`, `card`, or `fpx`.',
					enum: ['bank_account', 'card', 'fpx'],
					maxLength: 5000,
				},
				statement_descriptor: {
					type: 'string',
					description:
						"A string that displays on the recipient's bank or card statement (up to 22 characters). A `statement_descriptor` that's longer than 22 characters return an error. Most banks truncate this information and display it inconsistently. Some banks might not display it at all. For US ACH payouts, this maps to the ACH Company Entry Description field, which the NACHA standard limits to 10 characters. Stripe truncates descriptors longer than 10 characters for US ACH payouts.",
					maxLength: 22,
				},
			},
			required: ['amount', 'currency'],
		},
		output: { $ref: 'payout' },
		empty: false,
		bodyAlternatives: [],
	}),
	'payouts.get': () => ({
		id: 'payouts.get',
		method: 'GET',
		path: '/v1/payouts/{payout}',
		request: 'none',
		response: 'json',
		fields: [
			['expand', 'query', 'expand'],
			['payout', 'path', 'payout'],
		],
		input: {
			type: 'object',
			properties: {
				expand: {
					type: 'array',
					items: { type: 'string', maxLength: 5000 },
					description:
						'Specifies which fields in the response should be expanded.',
				},
				payout: {
					type: 'string',
					maxLength: 5000,
					description: 'Unique identifier for the object.',
				},
			},
			required: ['payout'],
		},
		output: { $ref: 'payout' },
		empty: false,
		bodyAlternatives: [],
	}),
	'payouts.list': () => ({
		id: 'payouts.list',
		method: 'GET',
		path: '/v1/payouts',
		request: 'none',
		response: 'json',
		fields: [
			['arrival_date', 'query', 'arrival_date'],
			['created', 'query', 'created'],
			['destination', 'query', 'destination'],
			['ending_before', 'query', 'ending_before'],
			['expand', 'query', 'expand'],
			['limit', 'query', 'limit'],
			['starting_after', 'query', 'starting_after'],
			['status', 'query', 'status'],
		],
		input: {
			type: 'object',
			properties: {
				arrival_date: {
					anyOf: [
						{
							type: 'object',
							properties: {
								gt: {
									type: 'integer',
									description: 'Minimum value to filter by (exclusive)',
								},
								gte: {
									type: 'integer',
									description: 'Minimum value to filter by (inclusive)',
								},
								lt: {
									type: 'integer',
									description: 'Maximum value to filter by (exclusive)',
								},
								lte: {
									type: 'integer',
									description: 'Maximum value to filter by (inclusive)',
								},
							},
						},
						{ type: 'integer' },
					],
					description:
						'Only return payouts that are expected to arrive during the given date interval.',
				},
				created: {
					anyOf: [
						{
							type: 'object',
							properties: {
								gt: {
									type: 'integer',
									description: 'Minimum value to filter by (exclusive)',
								},
								gte: {
									type: 'integer',
									description: 'Minimum value to filter by (inclusive)',
								},
								lt: {
									type: 'integer',
									description: 'Maximum value to filter by (exclusive)',
								},
								lte: {
									type: 'integer',
									description: 'Maximum value to filter by (inclusive)',
								},
							},
						},
						{ type: 'integer' },
					],
					description:
						'Only return payouts that were created during the given date interval.',
				},
				destination: {
					type: 'string',
					description:
						'The ID of an external account - only return payouts sent to this external account.',
				},
				ending_before: {
					type: 'string',
					maxLength: 5000,
					description:
						'A cursor for use in pagination. `ending_before` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, starting with `obj_bar`, your subsequent call can include `ending_before=obj_bar` in order to fetch the previous page of the list.',
				},
				expand: {
					type: 'array',
					items: { type: 'string', maxLength: 5000 },
					description:
						'Specifies which fields in the response should be expanded.',
				},
				limit: {
					type: 'integer',
					description:
						'A limit on the number of objects to be returned. Limit can range between 1 and 100, and the default is 10.',
				},
				starting_after: {
					type: 'string',
					maxLength: 5000,
					description:
						'A cursor for use in pagination. `starting_after` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, ending with `obj_foo`, your subsequent call can include `starting_after=obj_foo` in order to fetch the next page of the list.',
				},
				status: {
					type: 'string',
					maxLength: 5000,
					description:
						'Only return payouts that have the given status: `pending`, `paid`, `failed`, or `canceled`.',
				},
			},
			required: [],
		},
		output: {
			type: 'object',
			description: '',
			required: ['data', 'has_more', 'object', 'url'],
			properties: {
				data: { type: 'array', items: { $ref: 'payout' } },
				has_more: {
					type: 'boolean',
					description:
						'True if this list has another page of items after this one that can be fetched.',
				},
				object: {
					type: 'string',
					description:
						"String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
					enum: ['list'],
				},
				url: {
					type: 'string',
					description: 'The URL where this list can be accessed.',
					maxLength: 5000,
					pattern: '^/v1/payouts',
				},
			},
		},
		empty: false,
		bodyAlternatives: [],
	}),
	'payouts.reverse': () => ({
		id: 'payouts.reverse',
		method: 'POST',
		path: '/v1/payouts/{payout}/reverse',
		request: 'form',
		response: 'json',
		fields: [
			['payout', 'path', 'payout'],
			['expand', 'body', 'expand'],
			['metadata', 'body', 'metadata'],
		],
		input: {
			type: 'object',
			properties: {
				payout: {
					type: 'string',
					maxLength: 5000,
					description: 'Unique identifier for the object.',
				},
				expand: {
					type: 'array',
					description:
						'Specifies which fields in the response should be expanded.',
					items: { type: 'string', maxLength: 5000 },
				},
				metadata: {
					type: 'object',
					description:
						'Set of [key-value pairs](https://docs.stripe.com/api/metadata) that you can attach to an object. This can be useful for storing additional information about the object in a structured format. Individual keys can be unset by posting an empty value to them. All keys can be unset by posting an empty value to `metadata`.',
					additionalProperties: { type: 'string' },
				},
			},
			required: ['payout'],
		},
		output: { $ref: 'payout' },
		empty: false,
		bodyAlternatives: [],
	}),
	'payouts.update': () => ({
		id: 'payouts.update',
		method: 'POST',
		path: '/v1/payouts/{payout}',
		request: 'form',
		response: 'json',
		fields: [
			['payout', 'path', 'payout'],
			['expand', 'body', 'expand'],
			['metadata', 'body', 'metadata'],
		],
		input: {
			type: 'object',
			properties: {
				payout: {
					type: 'string',
					maxLength: 5000,
					description: 'Unique identifier for the object.',
				},
				expand: {
					type: 'array',
					description:
						'Specifies which fields in the response should be expanded.',
					items: { type: 'string', maxLength: 5000 },
				},
				metadata: {
					description:
						'Set of [key-value pairs](https://docs.stripe.com/api/metadata) that you can attach to an object. This can be useful for storing additional information about the object in a structured format. Individual keys can be unset by posting an empty value to them. All keys can be unset by posting an empty value to `metadata`.',
					anyOf: [
						{ type: 'object', additionalProperties: { type: 'string' } },
						{ type: 'string', enum: [''] },
					],
				},
			},
			required: ['payout'],
		},
		output: { $ref: 'payout' },
		empty: false,
		bodyAlternatives: [],
	}),
	'plans.create': () => ({
		id: 'plans.create',
		method: 'POST',
		path: '/v1/plans',
		request: 'form',
		response: 'json',
		fields: [
			['active', 'body', 'active'],
			['amount', 'body', 'amount'],
			['amount_decimal', 'body', 'amount_decimal'],
			['billing_scheme', 'body', 'billing_scheme'],
			['currency', 'body', 'currency'],
			['expand', 'body', 'expand'],
			['id', 'body', 'id'],
			['interval', 'body', 'interval'],
			['interval_count', 'body', 'interval_count'],
			['metadata', 'body', 'metadata'],
			['meter', 'body', 'meter'],
			['nickname', 'body', 'nickname'],
			['product', 'body', 'product'],
			['tiers', 'body', 'tiers'],
			['tiers_mode', 'body', 'tiers_mode'],
			['transform_usage', 'body', 'transform_usage'],
			['trial_period_days', 'body', 'trial_period_days'],
			['usage_type', 'body', 'usage_type'],
		],
		input: {
			type: 'object',
			properties: {
				active: {
					type: 'boolean',
					description:
						'Whether the plan is currently available for new subscriptions. Defaults to `true`.',
				},
				amount: {
					type: 'integer',
					description:
						'A positive integer in cents (or local equivalent) (or 0 for a free plan) representing how much to charge on a recurring basis.',
				},
				amount_decimal: {
					type: 'string',
					format: 'decimal',
					description:
						'Same as `amount`, but accepts a decimal value with at most 12 decimal places. Only one of `amount` and `amount_decimal` can be set.',
				},
				billing_scheme: {
					type: 'string',
					description:
						'Describes how to compute the price per period. Either `per_unit` or `tiered`. `per_unit` indicates that the fixed amount (specified in `amount`) will be charged per unit in `quantity` (for plans with `usage_type=licensed`), or per unit of total usage (for plans with `usage_type=metered`). `tiered` indicates that the unit pricing will be computed using a tiering strategy as defined using the `tiers` and `tiers_mode` attributes.',
					enum: ['per_unit', 'tiered'],
				},
				currency: {
					type: 'string',
					format: 'currency',
					description:
						'Three-letter [ISO currency code](https://www.iso.org/iso-4217-currency-codes.html), in lowercase. Must be a [supported currency](https://stripe.com/docs/currencies).',
				},
				expand: {
					type: 'array',
					description:
						'Specifies which fields in the response should be expanded.',
					items: { type: 'string', maxLength: 5000 },
				},
				id: {
					type: 'string',
					description:
						'An identifier randomly generated by Stripe. Used to identify this plan when subscribing a customer. You can optionally override this ID, but the ID must be unique across all plans in your Stripe account. You can use the same plan ID in live mode and in your sandboxes.',
					maxLength: 5000,
				},
				interval: {
					type: 'string',
					description:
						'Specifies billing frequency. Either `day`, `week`, `month` or `year`.',
					enum: ['day', 'month', 'week', 'year'],
				},
				interval_count: {
					type: 'integer',
					description:
						'The number of intervals between subscription billings. For example, `interval=month` and `interval_count=3` bills every 3 months. Maximum of three years interval allowed (3 years, 36 months, or 156 weeks).',
				},
				metadata: {
					description:
						'Set of [key-value pairs](https://docs.stripe.com/api/metadata) that you can attach to an object. This can be useful for storing additional information about the object in a structured format. Individual keys can be unset by posting an empty value to them. All keys can be unset by posting an empty value to `metadata`.',
					anyOf: [
						{ type: 'object', additionalProperties: { type: 'string' } },
						{ type: 'string', enum: [''] },
					],
				},
				meter: {
					type: 'string',
					description: 'The meter tracking the usage of a metered price',
					maxLength: 5000,
				},
				nickname: {
					type: 'string',
					description:
						'A brief description of the plan, hidden from customers.',
					maxLength: 5000,
				},
				product: {
					anyOf: [
						{
							type: 'object',
							description:
								'The product whose pricing the created plan will represent. This can either be the ID of an existing product, or a dictionary containing fields used to create a [service product](https://docs.stripe.com/api#product_object-type).',
							required: ['name'],
							properties: {
								active: {
									type: 'boolean',
									description:
										'Whether the product is currently available for purchase. Defaults to `true`.',
								},
								id: {
									type: 'string',
									description:
										'The identifier for the product. Must be unique. If not provided, an identifier will be randomly generated.',
									maxLength: 5000,
								},
								metadata: {
									type: 'object',
									description:
										'Set of [key-value pairs](https://docs.stripe.com/api/metadata) that you can attach to an object. This can be useful for storing additional information about the object in a structured format. Individual keys can be unset by posting an empty value to them. All keys can be unset by posting an empty value to `metadata`.',
									additionalProperties: { type: 'string' },
								},
								name: {
									type: 'string',
									description:
										"The product's name, meant to be displayable to the customer.",
									maxLength: 5000,
								},
								statement_descriptor: {
									type: 'string',
									description:
										"An arbitrary string to be displayed on your customer's credit card or bank statement. While most banks display this information consistently, some may display it incorrectly or not at all. This may be up to 22 characters. The statement description may not include ``, `\\`, `\"`, `'` characters, and will appear on your customer's statement in capital letters. Non-ASCII characters are automatically stripped.",
									maxLength: 22,
								},
								tax_code: {
									type: 'string',
									description:
										'A [tax code](https://docs.stripe.com/tax/tax-categories) ID.',
									maxLength: 5000,
								},
								tax_details: {
									type: 'object',
									description:
										'Tax details for this product, including the [tax code](https://docs.stripe.com/tax/tax-codes) and an optional performance location.',
									properties: {
										performance_location: {
											type: 'string',
											description:
												'A tax location ID. Depending on the [tax code](https://docs.stripe.com/tax/tax-for-tickets/reference/tax-location-performance), this is required, optional, or not supported.',
											maxLength: 5000,
										},
										tax_code: {
											description:
												'A [tax code](https://docs.stripe.com/tax/tax-categories) ID.',
											anyOf: [
												{ type: 'string' },
												{ type: 'string', enum: [''] },
											],
										},
									},
								},
								unit_label: {
									type: 'string',
									description:
										"A label that represents units of this product. When set, this will be included in customers' receipts, invoices, Checkout, and the customer portal.",
									maxLength: 12,
								},
							},
						},
						{
							type: 'string',
							description:
								'The ID of the product whose pricing the created plan will represent.',
							maxLength: 5000,
						},
					],
				},
				tiers: {
					type: 'array',
					description:
						'Each element represents a pricing tier. This parameter requires `billing_scheme` to be set to `tiered`. See also the documentation for `billing_scheme`.',
					items: {
						type: 'object',
						required: ['up_to'],
						properties: {
							flat_amount: {
								type: 'integer',
								description:
									'The flat billing amount for an entire tier, regardless of the number of units in the tier.',
							},
							flat_amount_decimal: {
								type: 'string',
								format: 'decimal',
								description:
									'Same as `flat_amount`, but accepts a decimal value representing an integer in the minor units of the currency. Only one of `flat_amount` and `flat_amount_decimal` can be set.',
							},
							unit_amount: {
								type: 'integer',
								description:
									'The per unit billing amount for each individual unit for which this tier applies.',
							},
							unit_amount_decimal: {
								type: 'string',
								format: 'decimal',
								description:
									'Same as `unit_amount`, but accepts a decimal value in cents (or local equivalent) with at most 12 decimal places. Only one of `unit_amount` and `unit_amount_decimal` can be set.',
							},
							up_to: {
								description:
									'Specifies the upper bound of this tier. The lower bound of a tier is the upper bound of the previous tier adding one. Use `inf` to define a fallback tier.',
								anyOf: [
									{ type: 'string', enum: ['inf'], maxLength: 5000 },
									{ type: 'integer' },
								],
							},
						},
					},
				},
				tiers_mode: {
					type: 'string',
					description:
						'Defines if the tiering price should be `graduated` or `volume` based. In `volume`-based tiering, the maximum quantity within a period determines the per unit price, in `graduated` tiering pricing can successively change as the quantity grows.',
					enum: ['graduated', 'volume'],
				},
				transform_usage: {
					type: 'object',
					description:
						'Apply a transformation to the reported usage or set quantity before computing the billed price. Cannot be combined with `tiers`.',
					required: ['divide_by', 'round'],
					properties: {
						divide_by: {
							type: 'integer',
							description: 'Divide usage by this number.',
						},
						round: {
							type: 'string',
							description:
								'After division, either round the result `up` or `down`.',
							enum: ['down', 'up'],
						},
					},
				},
				trial_period_days: {
					type: 'integer',
					description:
						'Default number of trial days when subscribing a customer to this plan using [`trial_from_plan=true`](https://docs.stripe.com/api#create_subscription-trial_from_plan).',
				},
				usage_type: {
					type: 'string',
					description:
						'Configures how the quantity per period should be determined. Can be either `metered` or `licensed`. `licensed` automatically bills the `quantity` set when adding it to a subscription. `metered` aggregates the total usage based on usage records. Defaults to `licensed`.',
					enum: ['licensed', 'metered'],
				},
			},
			required: ['currency', 'interval'],
		},
		output: { $ref: 'plan' },
		empty: false,
		bodyAlternatives: [],
	}),
	'plans.delete': () => ({
		id: 'plans.delete',
		method: 'DELETE',
		path: '/v1/plans/{plan}',
		request: 'none',
		response: 'json',
		fields: [['plan', 'path', 'plan']],
		input: {
			type: 'object',
			properties: {
				plan: {
					type: 'string',
					maxLength: 5000,
					description: 'Unique identifier for the object.',
				},
			},
			required: ['plan'],
		},
		output: { $ref: 'deleted_plan' },
		empty: false,
		bodyAlternatives: [],
	}),
	'plans.get': () => ({
		id: 'plans.get',
		method: 'GET',
		path: '/v1/plans/{plan}',
		request: 'none',
		response: 'json',
		fields: [
			['expand', 'query', 'expand'],
			['plan', 'path', 'plan'],
		],
		input: {
			type: 'object',
			properties: {
				expand: {
					type: 'array',
					items: { type: 'string', maxLength: 5000 },
					description:
						'Specifies which fields in the response should be expanded.',
				},
				plan: {
					type: 'string',
					maxLength: 5000,
					description: 'Unique identifier for the object.',
				},
			},
			required: ['plan'],
		},
		output: { $ref: 'plan' },
		empty: false,
		bodyAlternatives: [],
	}),
	'plans.list': () => ({
		id: 'plans.list',
		method: 'GET',
		path: '/v1/plans',
		request: 'none',
		response: 'json',
		fields: [
			['active', 'query', 'active'],
			['created', 'query', 'created'],
			['ending_before', 'query', 'ending_before'],
			['expand', 'query', 'expand'],
			['limit', 'query', 'limit'],
			['product', 'query', 'product'],
			['starting_after', 'query', 'starting_after'],
		],
		input: {
			type: 'object',
			properties: {
				active: {
					type: 'boolean',
					description:
						'Only return plans that are active or inactive (e.g., pass `false` to list all inactive plans).',
				},
				created: {
					anyOf: [
						{
							type: 'object',
							properties: {
								gt: {
									type: 'integer',
									description: 'Minimum value to filter by (exclusive)',
								},
								gte: {
									type: 'integer',
									description: 'Minimum value to filter by (inclusive)',
								},
								lt: {
									type: 'integer',
									description: 'Maximum value to filter by (exclusive)',
								},
								lte: {
									type: 'integer',
									description: 'Maximum value to filter by (inclusive)',
								},
							},
						},
						{ type: 'integer' },
					],
					description:
						'A filter on the list, based on the object `created` field. The value can be a string with an integer Unix timestamp, or it can be a dictionary with a number of different query options.',
				},
				ending_before: {
					type: 'string',
					maxLength: 5000,
					description:
						'A cursor for use in pagination. `ending_before` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, starting with `obj_bar`, your subsequent call can include `ending_before=obj_bar` in order to fetch the previous page of the list.',
				},
				expand: {
					type: 'array',
					items: { type: 'string', maxLength: 5000 },
					description:
						'Specifies which fields in the response should be expanded.',
				},
				limit: {
					type: 'integer',
					description:
						'A limit on the number of objects to be returned. Limit can range between 1 and 100, and the default is 10.',
				},
				product: {
					type: 'string',
					maxLength: 5000,
					description: 'Only return plans for the given product.',
				},
				starting_after: {
					type: 'string',
					maxLength: 5000,
					description:
						'A cursor for use in pagination. `starting_after` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, ending with `obj_foo`, your subsequent call can include `starting_after=obj_foo` in order to fetch the next page of the list.',
				},
			},
			required: [],
		},
		output: {
			type: 'object',
			description: '',
			required: ['data', 'has_more', 'object', 'url'],
			properties: {
				data: {
					type: 'array',
					description: 'Details about each object.',
					items: { $ref: 'plan' },
				},
				has_more: {
					type: 'boolean',
					description:
						'True if this list has another page of items after this one that can be fetched.',
				},
				object: {
					type: 'string',
					description:
						"String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
					enum: ['list'],
				},
				url: {
					type: 'string',
					description: 'The URL where this list can be accessed.',
					maxLength: 5000,
					pattern: '^/v1/plans',
				},
			},
		},
		empty: false,
		bodyAlternatives: [],
	}),
	'plans.update': () => ({
		id: 'plans.update',
		method: 'POST',
		path: '/v1/plans/{plan}',
		request: 'form',
		response: 'json',
		fields: [
			['plan', 'path', 'plan'],
			['active', 'body', 'active'],
			['expand', 'body', 'expand'],
			['metadata', 'body', 'metadata'],
			['nickname', 'body', 'nickname'],
			['product', 'body', 'product'],
			['trial_period_days', 'body', 'trial_period_days'],
		],
		input: {
			type: 'object',
			properties: {
				plan: {
					type: 'string',
					maxLength: 5000,
					description: 'Unique identifier for the object.',
				},
				active: {
					type: 'boolean',
					description:
						'Whether the plan is currently available for new subscriptions.',
				},
				expand: {
					type: 'array',
					description:
						'Specifies which fields in the response should be expanded.',
					items: { type: 'string', maxLength: 5000 },
				},
				metadata: {
					description:
						'Set of [key-value pairs](https://docs.stripe.com/api/metadata) that you can attach to an object. This can be useful for storing additional information about the object in a structured format. Individual keys can be unset by posting an empty value to them. All keys can be unset by posting an empty value to `metadata`.',
					anyOf: [
						{ type: 'object', additionalProperties: { type: 'string' } },
						{ type: 'string', enum: [''] },
					],
				},
				nickname: {
					type: 'string',
					description:
						'A brief description of the plan, hidden from customers.',
					maxLength: 5000,
				},
				product: {
					type: 'string',
					description:
						'The product the plan belongs to. This cannot be changed once it has been used in a subscription or subscription schedule.',
					maxLength: 5000,
				},
				trial_period_days: {
					type: 'integer',
					description:
						'Default number of trial days when subscribing a customer to this plan using [`trial_from_plan=true`](https://docs.stripe.com/api#create_subscription-trial_from_plan).',
				},
			},
			required: ['plan'],
		},
		output: { $ref: 'plan' },
		empty: false,
		bodyAlternatives: [],
	}),
	'prices.get': () => ({
		id: 'prices.get',
		method: 'GET',
		path: '/v1/prices/{price}',
		request: 'none',
		response: 'json',
		fields: [
			['expand', 'query', 'expand'],
			['price', 'path', 'price'],
		],
		input: {
			type: 'object',
			properties: {
				expand: {
					type: 'array',
					items: { type: 'string', maxLength: 5000 },
					description:
						'Specifies which fields in the response should be expanded.',
				},
				price: {
					type: 'string',
					maxLength: 5000,
					description: 'Unique identifier for the object.',
				},
			},
			required: ['price'],
		},
		output: { $ref: 'price' },
		empty: false,
		bodyAlternatives: [],
	}),
	'prices.search': () => ({
		id: 'prices.search',
		method: 'GET',
		path: '/v1/prices/search',
		request: 'none',
		response: 'json',
		fields: [
			['expand', 'query', 'expand'],
			['limit', 'query', 'limit'],
			['page', 'query', 'page'],
			['query', 'query', 'query'],
		],
		input: {
			type: 'object',
			properties: {
				expand: {
					type: 'array',
					items: { type: 'string', maxLength: 5000 },
					description:
						'Specifies which fields in the response should be expanded.',
				},
				limit: {
					type: 'integer',
					description:
						'A limit on the number of objects to be returned. Limit can range between 1 and 100, and the default is 10.',
				},
				page: {
					type: 'string',
					maxLength: 5000,
					description:
						"A cursor for pagination across multiple pages of results. Don't include this parameter on the first call. Use the next_page value returned in a previous response to request subsequent results.",
				},
				query: {
					type: 'string',
					maxLength: 5000,
					description:
						'The search query string. See [search query language](https://docs.stripe.com/search#search-query-language) and the list of supported [query fields for prices](https://docs.stripe.com/search#query-fields-for-prices).',
				},
			},
			required: ['query'],
		},
		output: {
			type: 'object',
			description: '',
			required: ['data', 'has_more', 'next_page', 'object', 'url'],
			properties: {
				data: { type: 'array', items: { $ref: 'price' } },
				has_more: { type: 'boolean' },
				next_page: { type: 'string', nullable: true, maxLength: 5000 },
				object: {
					type: 'string',
					description:
						"String representing the object's type. Objects of the same type share the same value.",
					enum: ['search_result'],
				},
				total_count: {
					type: 'integer',
					description:
						'The total number of objects that match the query, only accurate up to 10,000.',
				},
				url: { type: 'string', maxLength: 5000 },
			},
		},
		empty: false,
		bodyAlternatives: [],
	}),
};
