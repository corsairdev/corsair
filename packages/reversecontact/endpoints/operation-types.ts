// Generated from Reversecontact's OpenAPI spec (https://docs.reversecontact.com/openapi.json,
// fetched 2026-12-12); reversecontact-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every declared field optional and nullable. Zod preserves additional
// response fields at runtime. Regenerate rather than edit.

import type { FileOutput } from 'corsair/http';

export type ReversecontactJsonValue =
	| null
	| boolean
	| number
	| string
	| ReversecontactJsonValue[]
	| { [key: string]: ReversecontactJsonValue | undefined };

export const REVERSECONTACT_OPERATION_IDS = [
	'companies.checkProfile',
	'companies.count',
	'companies.enrich',
	'companies.getProfile',
	'companies.getSearchFields',
	'companies.search',
	'companies.searchByPrompt',
	'companies.startLiveProfile',
	'contacts.startEmailSearch',
	'contacts.startEmailVerification',
	'contacts.startPhoneSearch',
	'credits.getUsage',
	'feedback.send',
	'lists.addMembers',
	'lists.cancelImport',
	'lists.create',
	'lists.exportFile',
	'lists.get',
	'lists.getImport',
	'lists.list',
	'lists.listMembers',
	'lists.remove',
	'lists.removeMembers',
	'lists.startImport',
	'lookups.getResult',
	'people.autocomplete',
	'people.checkProfile',
	'people.count',
	'people.enrich',
	'people.findSimilar',
	'people.getProfile',
	'people.getSearchFields',
	'people.search',
	'people.searchByPrompt',
	'people.startLiveProfile',
	'tasks.cancel',
	'tasks.downloadResults',
	'tasks.get',
	'tasks.list',
	'tasks.listRows',
	'tasks.startEnrichment',
] as const;

export type ReversecontactOperationId =
	(typeof REVERSECONTACT_OPERATION_IDS)[number];

/** Zone id: main region (MR), UN region (GR) or subregion (GSR), market cluster (MC), institutional or economic group (IG). See docs.reversecontact.com/reference/areas */
export type ReversecontactAreaInput =
	| 'MR:APAC'
	| 'MR:EMEA'
	| 'MR:AMER'
	| 'MR:NAMER'
	| 'MR:LATAM'
	| 'GR:AFR'
	| 'GR:ASI'
	| 'GR:EUR'
	| 'GR:OCE'
	| 'GR:AMR'
	| 'GSR:ANZ'
	| 'GSR:CAM'
	| 'GSR:CAR'
	| 'GSR:CAS'
	| 'GSR:EAF'
	| 'GSR:EAS'
	| 'GSR:EEU'
	| 'GSR:MAF'
	| 'GSR:MEL'
	| 'GSR:MIC'
	| 'GSR:NAF'
	| 'GSR:NEU'
	| 'GSR:POLY'
	| 'GSR:SAF'
	| 'GSR:SAM'
	| 'GSR:SEA'
	| 'GSR:SEU'
	| 'GSR:SSA'
	| 'GSR:WAF'
	| 'GSR:WAS'
	| 'GSR:WEU'
	| 'GSR:NOAM'
	| 'GSR:LAC'
	| 'GSR:SAS'
	| 'MC:BALT'
	| 'MC:BENELUX'
	| 'MC:CEE'
	| 'MC:DACH'
	| 'MC:ENAFR'
	| 'MC:FRAFR'
	| 'MC:GCR'
	| 'MC:IBER'
	| 'MC:INSC'
	| 'MC:JPKR'
	| 'MC:LUSAFR'
	| 'MC:MAGH'
	| 'MC:ME'
	| 'MC:MENA'
	| 'MC:NORD'
	| 'MC:PACI'
	| 'MC:SCAN'
	| 'MC:SEE'
	| 'MC:UKI'
	| 'IG:APEC'
	| 'IG:EEA'
	| 'IG:EFTA'
	| 'IG:EU'
	| 'IG:EZ'
	| 'IG:GCC'
	| 'IG:RCEP'
	| 'IG:SCH'
	| 'IG:USMCA';

/** Contract type declared on a position */
export type ReversecontactContractTypeInput =
	| 'full-time'
	| 'part-time'
	| 'permanent'
	| 'contract'
	| 'internship'
	| 'self-employed'
	| 'freelance'
	| 'apprenticeship';

/** ISO 3166-1 alpha-2 country code, plus XK for Kosovo */
export type ReversecontactCountryCodeInput =
	| 'AF'
	| 'AL'
	| 'DZ'
	| 'AS'
	| 'AD'
	| 'AO'
	| 'AI'
	| 'AQ'
	| 'AG'
	| 'AR'
	| 'AM'
	| 'AW'
	| 'AU'
	| 'AT'
	| 'AZ'
	| 'BS'
	| 'BH'
	| 'BD'
	| 'BB'
	| 'BY'
	| 'BE'
	| 'BZ'
	| 'BJ'
	| 'BM'
	| 'BT'
	| 'BO'
	| 'BQ'
	| 'BA'
	| 'BW'
	| 'BV'
	| 'BR'
	| 'IO'
	| 'BN'
	| 'BG'
	| 'BF'
	| 'BI'
	| 'CV'
	| 'KH'
	| 'CM'
	| 'CA'
	| 'KY'
	| 'CF'
	| 'TD'
	| 'CL'
	| 'CN'
	| 'CX'
	| 'CC'
	| 'CO'
	| 'KM'
	| 'CG'
	| 'CD'
	| 'CK'
	| 'CR'
	| 'HR'
	| 'CU'
	| 'CW'
	| 'CY'
	| 'CZ'
	| 'CI'
	| 'DK'
	| 'DJ'
	| 'DM'
	| 'DO'
	| 'EC'
	| 'EG'
	| 'SV'
	| 'GQ'
	| 'ER'
	| 'EE'
	| 'SZ'
	| 'ET'
	| 'FK'
	| 'FO'
	| 'FJ'
	| 'FI'
	| 'FR'
	| 'GF'
	| 'PF'
	| 'TF'
	| 'GA'
	| 'GM'
	| 'GE'
	| 'DE'
	| 'GH'
	| 'GI'
	| 'GR'
	| 'GL'
	| 'GD'
	| 'GP'
	| 'GU'
	| 'GT'
	| 'GG'
	| 'GN'
	| 'GW'
	| 'GY'
	| 'HT'
	| 'HM'
	| 'VA'
	| 'HN'
	| 'HK'
	| 'HU'
	| 'IS'
	| 'IN'
	| 'ID'
	| 'IR'
	| 'IQ'
	| 'IE'
	| 'IM'
	| 'IL'
	| 'IT'
	| 'JM'
	| 'JP'
	| 'JE'
	| 'JO'
	| 'KZ'
	| 'KE'
	| 'KI'
	| 'KP'
	| 'KR'
	| 'XK'
	| 'KW'
	| 'KG'
	| 'LA'
	| 'LV'
	| 'LB'
	| 'LS'
	| 'LR'
	| 'LY'
	| 'LI'
	| 'LT'
	| 'LU'
	| 'MO'
	| 'MG'
	| 'MW'
	| 'MY'
	| 'MV'
	| 'ML'
	| 'MT'
	| 'MH'
	| 'MQ'
	| 'MR'
	| 'MU'
	| 'YT'
	| 'MX'
	| 'FM'
	| 'MD'
	| 'MC'
	| 'MN'
	| 'ME'
	| 'MS'
	| 'MA'
	| 'MZ'
	| 'MM'
	| 'NA'
	| 'NR'
	| 'NP'
	| 'NL'
	| 'NC'
	| 'NZ'
	| 'NI'
	| 'NE'
	| 'NG'
	| 'NU'
	| 'NF'
	| 'MK'
	| 'MP'
	| 'NO'
	| 'OM'
	| 'PK'
	| 'PW'
	| 'PS'
	| 'PA'
	| 'PG'
	| 'PY'
	| 'PE'
	| 'PH'
	| 'PN'
	| 'PL'
	| 'PT'
	| 'PR'
	| 'QA'
	| 'RO'
	| 'RU'
	| 'RW'
	| 'RE'
	| 'BL'
	| 'SH'
	| 'KN'
	| 'LC'
	| 'MF'
	| 'PM'
	| 'VC'
	| 'WS'
	| 'SM'
	| 'ST'
	| 'SA'
	| 'SN'
	| 'RS'
	| 'SC'
	| 'SL'
	| 'SG'
	| 'SX'
	| 'SK'
	| 'SI'
	| 'SB'
	| 'SO'
	| 'ZA'
	| 'GS'
	| 'SS'
	| 'ES'
	| 'LK'
	| 'SD'
	| 'SR'
	| 'SJ'
	| 'SE'
	| 'CH'
	| 'SY'
	| 'TW'
	| 'TJ'
	| 'TZ'
	| 'TH'
	| 'TL'
	| 'TG'
	| 'TK'
	| 'TO'
	| 'TT'
	| 'TN'
	| 'TM'
	| 'TC'
	| 'TV'
	| 'TR'
	| 'UG'
	| 'UA'
	| 'AE'
	| 'GB'
	| 'UM'
	| 'US'
	| 'UY'
	| 'UZ'
	| 'VU'
	| 'VE'
	| 'VN'
	| 'VG'
	| 'VI'
	| 'WF'
	| 'EH'
	| 'YE'
	| 'ZM'
	| 'ZW'
	| 'AX';

/** Kind of email to find: 'professional', 'personal', or 'any' to accept either */
export type ReversecontactEmailTypeInput = 'professional' | 'personal' | 'any';

/** Industry from the published taxonomy (see docs.reversecontact.com/guides/industries) */
export type ReversecontactIndustryInput =
	| 'Abrasives and Nonmetallic Minerals Manufacturing'
	| 'Accessible Architecture and Design'
	| 'Accessible Hardware Manufacturing'
	| 'Accommodation and Food Services'
	| 'Accounting'
	| 'Administration of Justice'
	| 'Administrative and Support Services'
	| 'Advertising Services'
	| 'Agricultural Chemical Manufacturing'
	| 'Agriculture, Construction, Mining Machinery Manufacturing'
	| 'Airlines and Aviation'
	| 'Air, Water, and Waste Program Management'
	| 'Alternative Dispute Resolution'
	| 'Alternative Fuel Vehicle Manufacturing'
	| 'Alternative Medicine'
	| 'Ambulance Services'
	| 'Amusement Parks and Arcades'
	| 'Animal Feed Manufacturing'
	| 'Animation'
	| 'Animation and Post-production'
	| 'Apparel & Fashion'
	| 'Apparel Manufacturing'
	| 'Appliances, Electrical, and Electronics Manufacturing'
	| 'Architectural and Structural Metal Manufacturing'
	| 'Architecture and Planning'
	| 'Armed Forces'
	| 'Artificial Rubber and Synthetic Fiber Manufacturing'
	| 'Artists and Writers'
	| 'Arts & Crafts'
	| 'Audio and Video Equipment Manufacturing'
	| 'Automation Machinery Manufacturing'
	| 'Automotive'
	| 'Aviation & Aerospace'
	| 'Aviation and Aerospace Component Manufacturing'
	| 'Baked Goods Manufacturing'
	| 'Banking'
	| 'Bars, Taverns, and Nightclubs'
	| 'Bed-and-Breakfasts, Hostels, Homestays'
	| 'Beverage Manufacturing'
	| 'Biomass Electric Power Generation'
	| 'Biotechnology'
	| 'Biotechnology Research'
	| 'Blockchain Services'
	| 'Blogs'
	| 'Boilers, Tanks, and Shipping Container Manufacturing'
	| 'Book and Periodical Publishing'
	| 'Book Publishing'
	| 'Breweries'
	| 'Broadcast Media Production and Distribution'
	| 'Building Construction'
	| 'Building Equipment Contractors'
	| 'Building Finishing Contractors'
	| 'Building Materials'
	| 'Building Structure and Exterior Contractors'
	| 'Business Consulting and Services'
	| 'Business Content'
	| 'Business Intelligence Platforms'
	| 'Business Supplies & Equipment'
	| 'Cable and Satellite Programming'
	| 'Capital Markets'
	| 'Caterers'
	| 'Chemical Manufacturing'
	| 'Chemical Raw Materials Manufacturing'
	| 'Child Day Care Services'
	| 'Chiropractors'
	| 'Circuses and Magic Shows'
	| 'Civic and Social Organizations'
	| 'Civil Engineering'
	| 'Claims Adjusting, Actuarial Services'
	| 'Clay and Refractory Products Manufacturing'
	| 'Climate Data and Analytics'
	| 'Climate Technology Product Manufacturing'
	| 'Coal Mining'
	| 'Collection Agencies'
	| 'Commercial and Industrial Equipment Rental'
	| 'Commercial and Industrial Machinery Maintenance'
	| 'Commercial and Service Industry Machinery Manufacturing'
	| 'Commercial Real Estate'
	| 'Communications Equipment Manufacturing'
	| 'Community Development and Urban Planning'
	| 'Community Services'
	| 'Computer and Network Security'
	| 'Computer Games'
	| 'Computer Hardware'
	| 'Computer Hardware Manufacturing'
	| 'Computer Networking'
	| 'Computer Networking Products'
	| 'Computers and Electronics Manufacturing'
	| 'Conservation Programs'
	| 'Construction'
	| 'Construction Hardware Manufacturing'
	| 'Consumer Electronics'
	| 'Consumer Goods'
	| 'Consumer Goods Rental'
	| 'Consumer Services'
	| 'Correctional Institutions'
	| 'Cosmetics'
	| 'Cosmetology and Barber Schools'
	| 'Courts of Law'
	| 'Credit Intermediation'
	| 'Cutlery and Handtool Manufacturing'
	| 'Dairy'
	| 'Dairy Product Manufacturing'
	| 'Dance Companies'
	| 'Data Infrastructure and Analytics'
	| 'Data Security Software Products'
	| 'Death Care Services'
	| 'Defense and Space Manufacturing'
	| 'Defense & Space'
	| 'Dentists'
	| 'Design'
	| 'Design Services'
	| 'Desktop Computing Software Products'
	| 'Digital Accessibility Services'
	| 'Distilleries'
	| 'Economic Programs'
	| 'Education'
	| 'Education Administration Programs'
	| 'Education Management'
	| 'E-learning'
	| 'E-Learning Providers'
	| 'Electrical Equipment Manufacturing'
	| 'Electric Lighting Equipment Manufacturing'
	| 'Electric Power Generation'
	| 'Electric Power Transmission, Control, and Distribution'
	| 'Electronic and Precision Equipment Maintenance'
	| 'Embedded Software Products'
	| 'Emergency and Relief Services'
	| 'Energy Technology'
	| 'Engineering Services'
	| 'Engines and Power Transmission Equipment Manufacturing'
	| 'Entertainment'
	| 'Entertainment Providers'
	| 'Environmental Quality Programs'
	| 'Environmental Services'
	| 'Equipment Rental Services'
	| 'Events Services'
	| 'Executive Offices'
	| 'Executive Search Services'
	| 'Fabricated Metal Products'
	| 'Facilities Services'
	| 'Family Planning Centers'
	| 'Farming'
	| 'Farming, Ranching, Forestry'
	| 'Fashion Accessories Manufacturing'
	| 'Financial Services'
	| 'Fine Art'
	| 'Fine Arts Schools'
	| 'Fire Protection'
	| 'Fisheries'
	| 'Flight Training'
	| 'Food and Beverage Manufacturing'
	| 'Food and Beverage Retail'
	| 'Food and Beverage Services'
	| 'Food & Beverages'
	| 'Food Production'
	| 'Footwear and Leather Goods Repair'
	| 'Footwear Manufacturing'
	| 'Forestry and Logging'
	| 'Fossil Fuel Electric Power Generation'
	| 'Freight and Package Transportation'
	| 'Fruit and Vegetable Preserves Manufacturing'
	| 'Fuel Cell Manufacturing'
	| 'Fundraising'
	| 'Funds and Trusts'
	| 'Funeral Services'
	| 'Furniture'
	| 'Furniture and Home Furnishings Manufacturing'
	| 'Gambling Facilities and Casinos'
	| 'Geothermal Electric Power Generation'
	| 'Glass, Ceramics and Concrete Manufacturing'
	| 'Glass Product Manufacturing'
	| 'Golf Courses and Country Clubs'
	| 'Government Administration'
	| 'Government Relations'
	| 'Government Relations Services'
	| 'Graphic Design'
	| 'Ground Passenger Transportation'
	| 'Health and Human Services'
	| 'Health Wellness & Fitness'
	| 'Higher Education'
	| 'Highway, Street, and Bridge Construction'
	| 'Historical Sites'
	| 'Holding Companies'
	| 'Home Health Care Services'
	| 'Horticulture'
	| 'Hospitality'
	| 'Hospitals'
	| 'Hospitals and Health Care'
	| 'Hotels and Motels'
	| 'Household and Institutional Furniture Manufacturing'
	| 'Household Appliance Manufacturing'
	| 'Household Services'
	| 'Housing and Community Development'
	| 'Housing Programs'
	| 'Human Resources'
	| 'Human Resources Services'
	| 'HVAC and Refrigeration Equipment Manufacturing'
	| 'Hydroelectric Power Generation'
	| 'Import & Export'
	| 'Individual and Family Services'
	| 'Industrial Automation'
	| 'Industrial Machinery Manufacturing'
	| 'Industry Associations'
	| 'Information Services'
	| 'Information Technology & Services'
	| 'Insurance'
	| 'Insurance Agencies and Brokerages'
	| 'Insurance and Employee Benefit Funds'
	| 'Insurance Carriers'
	| 'Interior Design'
	| 'International Affairs'
	| 'International Trade and Development'
	| 'Internet Marketplace Platforms'
	| 'Internet News'
	| 'Internet Publishing'
	| 'Interurban and Rural Bus Services'
	| 'Investment Advice'
	| 'Investment Banking'
	| 'Investment Management'
	| 'IT Services and IT Consulting'
	| 'IT System Custom Software Development'
	| 'IT System Data Services'
	| 'IT System Design Services'
	| 'IT System Installation and Disposal'
	| 'IT System Operations and Maintenance'
	| 'IT System Testing and Evaluation'
	| 'IT System Training and Support'
	| 'Janitorial Services'
	| 'Landscaping Services'
	| 'Language Schools'
	| 'Laundry and Drycleaning Services'
	| 'Law Enforcement'
	| 'Law Practice'
	| 'Leasing Non-residential Real Estate'
	| 'Leasing Residential Real Estate'
	| 'Leather Product Manufacturing'
	| 'Legal Services'
	| 'Legislative Offices'
	| 'Leisure, Travel & Tourism'
	| 'Libraries'
	| 'Lime and Gypsum Products Manufacturing'
	| 'Loan Brokers'
	| 'Luxury Goods & Jewelry'
	| 'Machinery Manufacturing'
	| 'Magnetic and Optical Media Manufacturing'
	| 'Manufacturing'
	| 'Maritime'
	| 'Maritime Transportation'
	| 'Marketing Services'
	| 'Market Research'
	| 'Mattress and Blinds Manufacturing'
	| 'Measuring and Control Instrument Manufacturing'
	| 'Meat Products Manufacturing'
	| 'Mechanical Or Industrial Engineering'
	| 'Media and Telecommunications'
	| 'Media Production'
	| 'Medical and Diagnostic Laboratories'
	| 'Medical Device'
	| 'Medical Equipment Manufacturing'
	| 'Medical Practices'
	| 'Mental Health Care'
	| 'Metal Ore Mining'
	| 'Metal Treatments'
	| 'Metal Valve, Ball, and Roller Manufacturing'
	| 'Metalworking Machinery Manufacturing'
	| 'Military and International Affairs'
	| 'Mining'
	| 'Mobile Computing Software Products'
	| 'Mobile Food Services'
	| 'Mobile Gaming Apps'
	| 'Motor Vehicle Manufacturing'
	| 'Motor Vehicle Parts Manufacturing'
	| 'Movies and Sound Recording'
	| 'Movies, Videos and Sound'
	| 'Museums'
	| 'Museums, Historical Sites, and Zoos'
	| 'Music'
	| 'Musicians'
	| 'Nanotechnology Research'
	| 'Natural Gas Distribution'
	| 'Natural Gas Extraction'
	| 'Newspaper Publishing'
	| 'Nonmetallic Mineral Mining'
	| 'Non-profit Organization Management'
	| 'Non-profit Organizations'
	| 'Nonresidential Building Construction'
	| 'Nuclear Electric Power Generation'
	| 'Nursing Homes and Residential Care Facilities'
	| 'Office Administration'
	| 'Office Furniture and Fixtures Manufacturing'
	| 'Oil and Coal Product Manufacturing'
	| 'Oil and Gas'
	| 'Oil Extraction'
	| 'Oil, Gas, and Mining'
	| 'Online and Mail Order Retail'
	| 'Online Audio and Video Media'
	| 'Online Media'
	| 'Operations Consulting'
	| 'Optometrists'
	| 'Outpatient Care Centers'
	| 'Outsourcing and Offshoring Consulting'
	| 'Outsourcing/Offshoring'
	| 'Packaging and Containers Manufacturing'
	| 'Packaging & Containers'
	| 'Paint, Coating, and Adhesive Manufacturing'
	| 'Paper and Forest Product Manufacturing'
	| 'Paper & Forest Products'
	| 'Pension Funds'
	| 'Performing Arts'
	| 'Performing Arts and Spectator Sports'
	| 'Periodical Publishing'
	| 'Personal and Laundry Services'
	| 'Personal Care Product Manufacturing'
	| 'Personal Care Services'
	| 'Pet Services'
	| 'Pharmaceutical Manufacturing'
	| 'Philanthropic Fundraising Services'
	| 'Philanthropy'
	| 'Photography'
	| 'Physical, Occupational and Speech Therapists'
	| 'Physicians'
	| 'Pipeline Transportation'
	| 'Plastics and Rubber Product Manufacturing'
	| 'Plastics Manufacturing'
	| 'Political Organizations'
	| 'Postal Services'
	| 'Primary and Secondary Education'
	| 'Primary Metal Manufacturing'
	| 'Printing Services'
	| 'Professional Organizations'
	| 'Professional Services'
	| 'Professional Training and Coaching'
	| 'Program Development'
	| 'Public Assistance Programs'
	| 'Public Health'
	| 'Public Policy'
	| 'Public Policy Offices'
	| 'Public Relations and Communications Services'
	| 'Public Safety'
	| 'Racetracks'
	| 'Radio and Television Broadcasting'
	| 'Railroad Equipment Manufacturing'
	| 'Rail Transportation'
	| 'Ranching'
	| 'Ranching and Fisheries'
	| 'Real Estate'
	| 'Real Estate Agents and Brokers'
	| 'Real Estate and Equipment Rental Services'
	| 'Recreational Facilities'
	| 'Regenerative Design'
	| 'Religious Institutions'
	| 'Renewable Energy Equipment Manufacturing'
	| 'Renewable Energy Power Generation'
	| 'Renewable Energy Semiconductor Manufacturing'
	| 'Renewables & Environment'
	| 'Repair and Maintenance'
	| 'Research'
	| 'Research Services'
	| 'Residential Building Construction'
	| 'Restaurants'
	| 'Retail'
	| 'Retail Apparel and Fashion'
	| 'Retail Appliances, Electrical, and Electronic Equipment'
	| 'Retail Art Dealers'
	| 'Retail Art Supplies'
	| 'Retail Books and Printed News'
	| 'Retail Building Materials and Garden Equipment'
	| 'Retail Florists'
	| 'Retail Furniture and Home Furnishings'
	| 'Retail Gasoline'
	| 'Retail Groceries'
	| 'Retail Health and Personal Care Products'
	| 'Retail Luxury Goods and Jewelry'
	| 'Retail Motor Vehicles'
	| 'Retail Musical Instruments'
	| 'Retail Office Equipment'
	| 'Retail Office Supplies and Gifts'
	| 'Retail Pharmacies'
	| 'Retail Recyclable Materials & Used Merchandise'
	| 'Reupholstery and Furniture Repair'
	| 'Robotics Engineering'
	| 'Robot Manufacturing'
	| 'Rubber Products Manufacturing'
	| 'Satellite Telecommunications'
	| 'Savings Institutions'
	| 'School and Employee Bus Services'
	| 'Seafood Product Manufacturing'
	| 'Secretarial Schools'
	| 'Securities and Commodity Exchanges'
	| 'Security and Investigations'
	| 'Security Guards and Patrol Services'
	| 'Security Systems Services'
	| 'Semiconductor Manufacturing'
	| 'Semiconductors'
	| 'Services for Renewable Energy'
	| 'Services for the Elderly and Disabled'
	| 'Sheet Music Publishing'
	| 'Shipbuilding'
	| 'Shuttles and Special Needs Transportation Services'
	| 'Sightseeing Transportation'
	| 'Skiing Facilities'
	| 'Smart Meter Manufacturing'
	| 'Soap and Cleaning Product Manufacturing'
	| 'Social Networking Platforms'
	| 'Software Development'
	| 'Solar Electric Power Generation'
	| 'Sound Recording'
	| 'Space Research and Technology'
	| 'Specialty Trade Contractors'
	| 'Spectator Sports'
	| 'Sporting Goods'
	| 'Sporting Goods Manufacturing'
	| 'Sports and Recreation Instruction'
	| 'Sports Teams and Clubs'
	| 'Spring and Wire Product Manufacturing'
	| 'Staffing and Recruiting'
	| 'Steam and Air-Conditioning Supply'
	| 'Strategic Management Services'
	| 'Subdivision of Land'
	| 'Sugar and Confectionery Product Manufacturing'
	| 'Surveying and Mapping Services'
	| 'Taxi and Limousine Services'
	| 'Technical and Vocational Training'
	| 'Technology, Information and Internet'
	| 'Technology, Information and Media'
	| 'Telecommunications'
	| 'Telecommunications Carriers'
	| 'Telephone Call Centers'
	| 'Temporary Help Services'
	| 'Textile Manufacturing'
	| 'Theater Companies'
	| 'Think Tanks'
	| 'Tobacco'
	| 'Tobacco Manufacturing'
	| 'Translation and Localization'
	| 'Transportation Equipment Manufacturing'
	| 'Transportation, Logistics, Supply Chain and Storage'
	| 'Transportation Programs'
	| 'Transportation/Trucking/Railroad'
	| 'Travel Arrangements'
	| 'Truck Transportation'
	| 'Trusts and Estates'
	| 'Turned Products and Fastener Manufacturing'
	| 'Urban Transit Services'
	| 'Utilities'
	| 'Utilities Administration'
	| 'Utility System Construction'
	| 'Vehicle Repair and Maintenance'
	| 'Venture Capital and Private Equity Principals'
	| 'Veterinary'
	| 'Veterinary Services'
	| 'Vocational Rehabilitation Services'
	| 'Warehousing'
	| 'Warehousing and Storage'
	| 'Waste Collection'
	| 'Waste Treatment and Disposal'
	| 'Water Supply and Irrigation Systems'
	| 'Water, Waste, Steam, and Air Conditioning Services'
	| 'Wellness and Fitness Services'
	| 'Wholesale'
	| 'Wholesale Alcoholic Beverages'
	| 'Wholesale Apparel and Sewing Supplies'
	| 'Wholesale Appliances, Electrical, and Electronics'
	| 'Wholesale Building Materials'
	| 'Wholesale Chemical and Allied Products'
	| 'Wholesale Computer Equipment'
	| 'Wholesale Drugs and Sundries'
	| 'Wholesale Food and Beverage'
	| 'Wholesale Footwear'
	| 'Wholesale Furniture and Home Furnishings'
	| 'Wholesale Hardware, Plumbing, Heating Equipment'
	| 'Wholesale Import and Export'
	| 'Wholesale Luxury Goods and Jewelry'
	| 'Wholesale Machinery'
	| 'Wholesale Metals and Minerals'
	| 'Wholesale Motor Vehicles and Parts'
	| 'Wholesale Paper Products'
	| 'Wholesale Petroleum and Petroleum Products'
	| 'Wholesale Photography Equipment and Supplies'
	| 'Wholesale Raw Farm Products'
	| 'Wholesale Recyclable Materials'
	| 'Wind Electric Power Generation'
	| 'Wineries'
	| 'Wine & Spirits'
	| 'Wireless Services'
	| "Women's Handbag Manufacturing"
	| 'Wood Product Manufacturing'
	| 'Writing and Editing'
	| 'Zoos and Botanical Gardens';

/** Function of a position, from the position taxonomy */
export type ReversecontactJobFunctionInput =
	| 'Administrative'
	| 'Agriculture and Environment'
	| 'Construction and Trades'
	| 'Consulting and Advisory'
	| 'Customer Service'
	| 'Design'
	| 'Education'
	| 'Energy and Utilities'
	| 'Entertainment and Gaming'
	| 'Executive and Leadership'
	| 'Finance'
	| 'Hospitality and Tourism'
	| 'Human Resources'
	| 'Legal'
	| 'Marketing'
	| 'Media and Communications'
	| 'Medical and Health'
	| 'Nonprofit and Government'
	| 'Not Employed'
	| 'Operations'
	| 'Other'
	| 'Personal and Home Services'
	| 'Product'
	| 'Project and Program Management'
	| 'Public Safety and Security'
	| 'Real Estate'
	| 'Research and Science'
	| 'Retail and Consumer'
	| 'Sales'
	| 'Software'
	| 'Traditional Engineering'
	| 'Transportation and Logistics';

/** Sub-function of a position, from the position taxonomy */
export type ReversecontactJobSubFunctionInput =
	| 'Academia'
	| 'Academic and Scholarly Research'
	| 'Account Executive'
	| 'Account Management'
	| 'Accounting'
	| 'Advertising'
	| 'Advocacy'
	| 'Aerospace Engineering'
	| 'Agile and Scrum'
	| 'Agriculture and Landscaping'
	| 'Allied Healthcare'
	| 'Anesthesiology'
	| 'Animal and Livestock Operations'
	| 'Architectural Design'
	| 'Architectural Engineering'
	| 'Audio and Sound'
	| 'Audit'
	| 'Automotive Engineering'
	| 'Backend and API Engineering'
	| 'Banking and Finance'
	| 'Bartender'
	| 'Beauty and Hair Services'
	| 'Billing and Collections'
	| 'Biomedical Engineering'
	| 'Branch and Regional Operations'
	| 'Brand Design'
	| 'Brand Marketing'
	| 'Broadcasting'
	| 'Business Analysis'
	| 'Business Applications ERP and CRM'
	| 'Business Continuity and Risk Operations'
	| 'Business Development'
	| 'Business Operations'
	| 'Call Center'
	| 'Cardiology'
	| 'Career Break'
	| 'Carpenter'
	| 'Cashier'
	| 'Certification and Regulatory Engineering'
	| 'Channel Sales'
	| 'Chef and Culinary'
	| 'Chemical Engineering'
	| 'Chief of Staff'
	| 'Childcare'
	| 'Civil Engineering'
	| 'Claims and Actuarial'
	| 'Cleaning and Janitorial'
	| 'Client Services'
	| 'Clinical Operations and Trials'
	| 'Clinical Research'
	| 'Clinical and Research Project Management'
	| 'Cloud and Platform Engineering'
	| 'Coaching'
	| 'Commercial Real Estate'
	| 'Community Outreach'
	| 'Compensation and Benefits'
	| 'Compliance'
	| 'Construction Project Management'
	| 'Construction Safety and HSE'
	| 'Content Creator'
	| 'Content Marketing'
	| 'Contracts'
	| 'Controllers'
	| 'Controls Automation and Instrumentation'
	| 'Copywriting'
	| 'Corporate Communications'
	| 'Corporate Development and Mergers and Acquisitions'
	| 'Corporate Finance'
	| 'Corporate Law'
	| 'Corporate and Business Strategy'
	| 'Corrections'
	| 'Creative Design'
	| 'Credit Analysis'
	| 'Cultural Institutions and Programs'
	| 'Curriculum Development'
	| 'Customer Experience'
	| 'Customer Onboarding and Implementation'
	| 'Customer Operations'
	| 'Customer Service Leadership'
	| 'Customer Success'
	| 'Customer Support'
	| 'Customs and Import Export'
	| 'Cybersecurity and Security Engineering'
	| 'Data Engineering and Analytics'
	| 'Data Entry'
	| 'Data Science and AI'
	| 'Data and AI Product Management'
	| 'Database Engineering and Administration'
	| 'Delivery Driver'
	| 'Demand Generation and ABM'
	| 'Dental'
	| 'DevOps and Site Reliability'
	| 'Digital and Performance Marketing'
	| 'Dispatcher'
	| 'Diversity and Inclusion'
	| 'Domestic Care'
	| 'E-commerce Operations'
	| 'EMT and Paramedic'
	| 'Early Childhood Education'
	| 'Editing'
	| 'Education - Teaching'
	| 'Educational Administration'
	| 'Eldercare'
	| 'Electrical Engineering'
	| 'Electrician'
	| 'Email Lifecycle and CRM Marketing'
	| 'Embedded Systems Firmware and Hardware'
	| 'Emergency Management and Disaster Relief'
	| 'Emergency Medicine'
	| 'Employee Relations'
	| 'Employment Law'
	| 'Energy Power and Nuclear Engineering'
	| 'Engineering Technician'
	| 'Enterprise Sales'
	| 'Enterprise and Solutions Architecture'
	| 'Entertainment Production'
	| 'Environmental Engineering'
	| 'Environmental Science'
	| 'Environmental Sustainability'
	| 'Event and Field Marketing'
	| 'Events and Hospitality Planning'
	| 'Executive Assistant'
	| 'Facilities Management'
	| 'Fashion Design'
	| 'Field Sales'
	| 'Field and Service Operations'
	| 'Film and Media Entertainment'
	| 'Finance Leadership'
	| 'Financial Consulting'
	| 'Financial Planning and Analysis'
	| 'Financial Reporting'
	| 'Firefighter'
	| 'Fitness and Wellness'
	| 'Fleet Management'
	| 'Food Service'
	| 'Forestry Fisheries and Aquaculture'
	| 'Freelancer'
	| 'Freight Forwarding'
	| 'Front Desk'
	| 'Frontend Engineering'
	| 'Full Stack and Application Engineering'
	| 'Fundraising'
	| 'Funeral and Personal Services'
	| 'Game Development'
	| 'General Administrative'
	| 'General Advisory'
	| 'General Clinical Care'
	| 'General Contractor'
	| 'General Customer Service'
	| 'General HR'
	| 'General Legal'
	| 'General Management'
	| 'General Marketing'
	| 'General Sales'
	| 'Global Mobility and Immigration'
	| 'Governance and Board Operations'
	| 'Government Administration'
	| 'Grant Writing'
	| 'Graphic Design'
	| 'Growth Marketing'
	| 'Growth Product Management'
	| 'HR Business Partner'
	| 'HR Compliance'
	| 'HR Consulting'
	| 'HR Leadership'
	| 'HR Operations'
	| 'HRIS and People Systems'
	| 'HVAC'
	| 'Hardware Product Management'
	| 'Healthcare Consulting'
	| 'Healthcare Quality and Patient Safety'
	| 'Heavy Equipment Operators'
	| 'Help Desk and IT Support'
	| 'Higher Education'
	| 'Home Health and Caregiving'
	| 'Home Repair'
	| 'Hotels and Hospitality Management'
	| 'Housekeeping'
	| 'IT Infrastructure Systems and Networks'
	| 'IT Management and Service Operations'
	| 'IT Procurement'
	| 'IT Project Management'
	| 'Illustration'
	| 'Implementation Consulting'
	| 'Implementation and Delivery Management'
	| 'Industrial Design'
	| 'Inside Sales and Telesales'
	| 'Insurance and Financial Sales'
	| 'Insurance and Underwriting'
	| 'Intellectual Property'
	| 'Intelligence Homeland and Border Security'
	| 'Interaction Design'
	| 'Interior Design'
	| 'International Development'
	| 'Investment Banking'
	| 'Investment Management'
	| 'Investor Relations'
	| 'Job Seeker'
	| 'Journalism'
	| 'K-12 Teaching'
	| 'Laboratory and Experimental Research'
	| 'Land and Site Development'
	| 'Last Mile and Reverse Logistics'
	| 'Learning and Development'
	| 'Leasing'
	| 'Library Services'
	| 'Life Sciences'
	| 'Litigation'
	| 'Logistics and Distribution'
	| 'Loss Prevention'
	| 'Management Consulting'
	| 'Manufacturing Engineering'
	| 'Marine and Naval Engineering'
	| 'Maritime'
	| 'Market Research and Consumer Insights'
	| 'Marketing Automation'
	| 'Marketing Leadership'
	| 'Marketing Operations'
	| 'Marketing and Sales Consulting'
	| 'Mason'
	| 'Massage Therapy'
	| 'Materials Engineering'
	| 'Mechanical Engineering'
	| 'Medical Administration'
	| 'Medical Affairs and Pharmacovigilance'
	| 'Medical Research'
	| 'Military'
	| 'Mining and Extraction'
	| 'Mobile Engineering'
	| 'Mortgage and Real Estate Finance'
	| 'Motion 3D and Animation Design'
	| 'Museums and Cultural Institutions'
	| 'Nonprofit and Volunteer Program Management'
	| 'Nuclear'
	| 'Nursing'
	| 'Office Management'
	| 'Oil and Gas'
	| 'Oncology'
	| 'Operations Consulting'
	| 'Operations Leadership'
	| 'Organizational Development'
	| 'Other'
	| 'Painter'
	| 'Paralegal'
	| 'Partner and Community Marketing'
	| 'Partnership Sales'
	| 'Payments and Fintech'
	| 'Payroll'
	| 'Pediatrics'
	| 'People Analytics'
	| 'Performing Arts'
	| 'Personal Assistant'
	| 'Personal Training'
	| 'Pet Services'
	| 'Petroleum and Mining Engineering'
	| 'Pharmacy'
	| 'Photography'
	| 'Physical Occupational and Speech Therapy'
	| 'Physical Security'
	| 'Physicians and Doctors'
	| 'Pilot and Flight Operations'
	| 'Plumber'
	| 'Police and Law Enforcement'
	| 'Policy and Economic Research'
	| 'Portfolio and PMO'
	| 'Power Generation'
	| 'Privacy and Data Protection'
	| 'Private Equity and Venture Capital'
	| 'Private Investigation'
	| 'Private Tutoring'
	| 'Process Improvement and Operational Excellence'
	| 'Product Analytics'
	| 'Product Discovery and Research'
	| 'Product Leadership'
	| 'Product Management and Ownership'
	| 'Product Marketing'
	| 'Product Operations'
	| 'Product Portfolio and Lifecycle'
	| 'Product Strategy'
	| 'Program Management'
	| 'Project Controls and Planning'
	| 'Project Management'
	| 'Property Appraisal and Valuation'
	| 'Property and Tenant Management'
	| 'Psychiatry Psychology and Mental Health'
	| 'Public Affairs'
	| 'Public Health and Preventive Care'
	| 'Public Policy'
	| 'Public Relations'
	| 'Public Safety Inspection'
	| 'Quality Management'
	| 'Quantitative and Survey Research'
	| 'Radiology'
	| 'Real Estate Acquisitions and Investment'
	| 'Real Estate Advisory and Research'
	| 'Real Estate Brokerage and Sales'
	| 'Real Estate Development'
	| 'Receptionist'
	| 'Records Management'
	| 'Recruiting and Talent Acquisition'
	| 'Regulatory Affairs'
	| 'Regulatory Inspection'
	| 'Religious and Community Ministry'
	| 'Renewable Energy'
	| 'Renewals and Retention'
	| 'Research Operations and Administration'
	| 'Residential Real Estate'
	| 'Restaurant Management'
	| 'Retail Buying and Merchandising'
	| 'Retail Sales'
	| 'Retail and Store Operations'
	| 'Retired'
	| 'Revenue Operations'
	| 'Risk Management'
	| 'Robotics and Mechatronics Engineering'
	| 'Roofer'
	| 'SDR and BDR'
	| 'SEO and SEM'
	| 'Safety and HSE Operations'
	| 'Sales Enablement'
	| 'Sales Engineering and Pre-Sales'
	| 'Sales Leadership'
	| 'Sales Operations'
	| 'Scheduling'
	| 'Scientific Research and Development'
	| 'Security Guard'
	| 'Server and Waitstaff'
	| 'Site Supervisor'
	| 'Social Media Management'
	| 'Social Media and Influencer Marketing'
	| 'Social Work and Services'
	| 'Social and Behavioral Science'
	| 'Software Engineering'
	| 'Software QA Testing and Automation'
	| 'Special Education'
	| 'Sports and Esports'
	| 'Store Management'
	| 'Strategic Planning'
	| 'Strategy Consulting'
	| 'Structural Engineering'
	| 'Student'
	| 'Supply Chain Consulting'
	| 'Supply Chain Planning'
	| 'Supply Chain and Procurement'
	| 'Surgery'
	| 'Surveyor'
	| 'Sustainability Operations'
	| 'Sustainability and ESG Consulting'
	| 'Sustainability and ESG Leadership'
	| 'Sustainable Finance'
	| 'Talent Management'
	| 'Tax'
	| 'Tax Law'
	| 'Technical Product Management'
	| 'Technical Support'
	| 'Technical Writing'
	| 'Technology and Engineering Leadership'
	| 'Technology and IT Consulting'
	| 'Title and Escrow'
	| 'Tour Guide'
	| 'Traditional Crafts'
	| 'Train Operator'
	| 'Training and Facilitation'
	| 'Transformation and Change Management'
	| 'Transformation and Innovation'
	| 'Translation and Localization'
	| 'Transportation Operations'
	| 'Travel and Tourism Services'
	| 'Treasury'
	| 'Truck Driver'
	| 'Trust and Safety'
	| 'UI and UX Design'
	| 'UX Research'
	| 'Utilities Operations'
	| 'Vendor Management'
	| 'Veterinary Medicine'
	| 'Video Games and Gaming'
	| 'Video Production'
	| 'Virtual Assistant'
	| 'Visual Design'
	| 'Visual Merchandising'
	| 'Warehousing and Inventory'
	| 'Welder'
	| 'Wholesale and Distribution'
	| 'Workforce Planning'
	| 'Workplace and Real Estate Strategy';

/** Seniority of a position, from the position taxonomy */
export type ReversecontactSeniorityInput =
	| 'CXO'
	| 'VP'
	| 'Director'
	| 'Head'
	| 'Manager'
	| 'Partner'
	| 'Owner / Founder'
	| 'Individual Contributor'
	| 'Intern'
	| 'Other';

/** Zone id: main region (MR), UN region (GR) or subregion (GSR), market cluster (MC), institutional or economic group (IG). See docs.reversecontact.com/reference/areas */
export type ReversecontactArea = string;

export type ReversecontactCheckCompanyData = {
	/** true if the company exists in the database */
	exists?: boolean | null;
	lastUpdate?: string | null;
	/** Number of company specialties when exists is true */
	specialityCount?: number | null;
};

export type ReversecontactCheckPersonData = {
	/** true if the profile exists in the database */
	exists?: boolean | null;
	lastUpdate?: string | null;
	/** Number of experience entries when exists is true */
	experienceCount?: number | null;
	/** Number of skills when exists is true */
	skillCount?: number | null;
	/** Number of education entries when exists is true */
	schoolCount?: number | null;
};

/** Full company profile shape returned by fetch. */
export type ReversecontactCompanyFull = {
	/** Reverse Contact company id (com_...) */
	id?: string | null;
	/** Company display name */
	companyName?: string | null;
	linkedinId?: string | null;
	/** Social public slug / universal name */
	publicId?: string | null;
	linkedinUrl?: string | null;
	/** Employee count */
	employeesCount?: number | null;
	/** Follower count */
	followersCount?: number | null;
	employeeCountRange?: {
		start?: number | null;
		end?: number | null;
	} | null;
	websiteUrl?: string | null;
	tagline?: string | null;
	description?: string | null;
	industry?: string | null;
	phone?: string | null;
	specialities?: Array<string> | null;
	headquarter?: {
		street1?: string | null;
		street2?: string | null;
		postalCode?: string | null;
		city?: string | null;
		geographicArea?: string | null;
		country?: string | null;
	} | null;
	logoUrl?: string | null;
	foundedOn?: {
		year?: number | null;
	} | null;
	locations?: Array<{
		street1?: string | null;
		street2?: string | null;
		postalCode?: string | null;
		city?: string | null;
		state?: string | null;
		country?: string | null;
	}> | null;
	backgroundUrl?: string | null;
};

/** Immediate acknowledgement for the asynchronous Contact Email Finder. */
export type ReversecontactContactEmailAckData = {
	/** Task acknowledgement status */
	status?: string | null;
	/** Unique task id (UUID). Poll GET /v2/webhooks/{webhookId} for the result, or use it to correlate the optional webhook callback. */
	webhookId?: string | null;
	/** Convenience path to the polling endpoint for this task */
	pollUrl?: string | null;
};

/** Immediate acknowledgement for the asynchronous Email Verification. */
export type ReversecontactContactEmailVerifyAckData = {
	/** Task acknowledgement status */
	status?: string | null;
	/** Unique task id (UUID). Poll GET /v2/webhooks/{webhookId} for the result, or use it to correlate the optional webhook callback. */
	webhookId?: string | null;
	/** Convenience path to the polling endpoint for this task */
	pollUrl?: string | null;
};

/** Immediate acknowledgement for the asynchronous Contact Phone Finder. */
export type ReversecontactContactPhoneAckData = {
	/** Task acknowledgement status */
	status?: string | null;
	/** Unique task id (UUID). Poll GET /v2/webhooks/{webhookId} for the result, or use it to correlate the optional webhook callback. */
	webhookId?: string | null;
	/** Convenience path to the polling endpoint for this task */
	pollUrl?: string | null;
};

/** Contract type declared on a position */
export type ReversecontactContractType = string;

/** ISO 3166-1 alpha-2 country code, plus XK for Kosovo */
export type ReversecontactCountryCode = string;

/** Nested under the top-level V2 data field: response.data.company. */
export type ReversecontactEnrichCompanyData = {
	/** Matched company: the full company (data.isFullProfile true), or the light shape when the full company could not be assembled (data.isFullProfile false). */
	company?:
		| (ReversecontactEnrichedCompanyFull | ReversecontactEnrichedCompanyLight)
		| null;
	/** True when data.company is the full company, false when only the light shape could be returned. */
	isFullProfile?: boolean | null;
};

/** Nested under the top-level V2 data field: response.data.person and response.data.alternativePersons. */
export type ReversecontactEnrichPersonData = {
	/** Matched person: the full profile (data.isFullProfile true), or the light shape when the full profile could not be assembled (data.isFullProfile false). */
	person?:
		| (ReversecontactEnrichedPersonFull | ReversecontactEnrichedPersonLight)
		| null;
	/** Other candidates ranked best first, each with its full profile (it carries experience), or the light shape when its full profile could not be retrieved in time. Always an array (empty when unique). */
	alternativePersons?: Array<
		ReversecontactEnrichedPersonFull | ReversecontactEnrichedPersonLight
	> | null;
	/** True when data.person is the full profile, false when only the light shape could be returned. */
	isFullProfile?: boolean | null;
};

/** Full company returned by enrich: the fetch profile plus the name, update date and location fields of the light shape, so a client reading either shape finds its keys. */
export type ReversecontactEnrichedCompanyFull = ReversecontactCompanyFull & {
	/** Company display name */
	name?: string | null;
	companyUpdateDate?: string | null;
	location?: {
		city?: string | null;
		country?: string | null;
	} | null;
};

/** Light company enrich shape (identity and headline metrics). */
export type ReversecontactEnrichedCompanyLight = {
	/** Reverse Contact company id (com_...) */
	id?: string | null;
	/** Company display name */
	name?: string | null;
	/** Social public slug / universal name */
	publicId?: string | null;
	linkedinId?: string | null;
	linkedinUrl?: string | null;
	employeesCount?: number | null;
	followersCount?: number | null;
	employeeCountRange?: {
		start?: number | null;
		end?: number | null;
	} | null;
	websiteUrl?: string | null;
	tagline?: string | null;
	industry?: string | null;
	companyUpdateDate?: string | null;
	location?: {
		city?: string | null;
		country?: string | null;
	} | null;
};

/** Full person returned by enrich: the fetch profile plus the identity and current-role fields of the light shape, so a client reading either shape finds its keys. */
export type ReversecontactEnrichedPersonFull = ReversecontactPersonFull & {
	currentPositionTitle?: string | null;
	currentCompanyId?: string | null;
	currentCompanyName?: string | null;
	currentCompanyLinkedinId?: string | null;
	updateDate?: string | null;
};

/** Light enrich shape: identity and current role. Used for data.person when the full profile could not be assembled (data.isFullProfile is false), and for an alternative candidate whose full profile could not be retrieved in time. */
export type ReversecontactEnrichedPersonLight = {
	/** Reverse Contact person id (prs_...) */
	id?: string | null;
	/** Social public slug */
	publicId?: string | null;
	/** Public Social profile URL */
	linkedinUrl?: string | null;
	firstName?: string | null;
	lastName?: string | null;
	headline?: string | null;
	currentPositionTitle?: string | null;
	currentCompanyId?: string | null;
	currentCompanyName?: string | null;
	currentCompanyLinkedinId?: string | null;
	updateDate?: string | null;
	location?: ReversecontactPersonLocation | null;
};

/** Industry from the published taxonomy (see docs.reversecontact.com/guides/industries) */
export type ReversecontactIndustry = string;

/** Function of a position, from the position taxonomy */
export type ReversecontactJobFunction = string;

/** Sub-function of a position, from the position taxonomy */
export type ReversecontactJobSubFunction = string;

/** Full person profile shape returned by fetch. */
export type ReversecontactPersonFull = {
	/** Reverse Contact person id (prs_...) */
	id?: string | null;
	/** Social public slug */
	publicId?: string | null;
	/** Upstream member identifier when available */
	memberId?: string | null;
	/** Public Social profile URL */
	linkedinUrl?: string | null;
	firstName?: string | null;
	lastName?: string | null;
	headline?: string | null;
	summary?: string | null;
	pronoun?: string | null;
	/** Whether the profile is flagged open to work */
	isOpenToWork?: boolean | null;
	/** Whether the profile has Social Premium */
	hasPremium?: boolean | null;
	/** Whether the profile has a verification badge */
	hasVerificationBadge?: boolean | null;
	/** Whether the profile is in remembrance */
	isInRemembrance?: boolean | null;
	photoUrl?: string | null;
	backgroundUrl?: string | null;
	creationDate?: string | null;
	followersCount?: number | null;
	connectionsCount?: number | null;
	location?: ReversecontactPersonLocation | null;
	currentPosition?: {
		title?: string | null;
		description?: string | null;
		contractType?: string | null;
		companyId?: string | null;
		companyName?: string | null;
		companyLinkedinId?: string | null;
		companyUrl?: string | null;
		companyLocation?: string | null;
		companyLogoUrl?: string | null;
		startEndDate?: {
			start?: string | null;
			end?: string | null;
		} | null;
	} | null;
	experience?: Array<{
		title?: string | null;
		description?: string | null;
		contractType?: string | null;
		companyId?: string | null;
		companyName?: string | null;
		companyLinkedinId?: string | null;
		companyUrl?: string | null;
		companyLocation?: string | null;
		companyLogoUrl?: string | null;
		startEndDate?: {
			start?: string | null;
			end?: string | null;
		} | null;
	}> | null;
	education?: Array<{
		degreeName?: string | null;
		fieldOfStudy?: string | null;
		description?: string | null;
		grade?: string | null;
		schoolName?: string | null;
		schoolUrl?: string | null;
		schoolLogoUrl?: string | null;
		startEndDate?: {
			start?: string | null;
			end?: string | null;
		} | null;
	}> | null;
	skills?: Array<string> | null;
	languages?: Array<{
		language?: string | null;
		proficiency?: string | null;
	}> | null;
	certifications?: Array<{
		name?: string | null;
		organizationName?: string | null;
		organizationUrl?: string | null;
		issuedDate?: string | null;
	}> | null;
	recommendations?: Array<{
		caption?: string | null;
		description?: string | null;
		authorFullname?: string | null;
		authorUrl?: string | null;
	}> | null;
	testScores?: Array<{
		testTitle?: string | null;
		score?: string | null;
		date?: string | null;
	}> | null;
};

export type ReversecontactPersonLocation = {
	city?: string | null;
	state?: string | null;
	country?: string | null;
	countryCode?: string | null;
	rawLocation?: string | null;
};

export type ReversecontactPollWebhookData = {
	/** Task identifier */
	webhookId?: string | null;
	/** Task status. created and in_progress are not final; succeeded and errored are. */
	status?: string | null;
	/** Kind of task */
	eventType?: string | null;
	errorCode?: string | null;
	deliveryStatus?: string | null;
	/** When the task was created (ISO 8601) */
	createdAt?: string | null;
	/** Task result: a profile object for live fetches, an array for the contact finders. Set when status is succeeded; an errored task returns the payload it stored, if any; null otherwise. */
	result?: ReversecontactJsonValue | null;
	/** Credits charged for the task, net of refunds: 0 while the task runs, final once it succeeded or errored */
	creditsConsumed?: number | null;
};

export type ReversecontactSearchFieldsData = {
	object?: string | null;
	entity?: string | null;
	fields?: Array<{
		/** Filter field name */
		name?: string | null;
		/** Field type */
		type?: string | null;
		/** Human-readable description */
		description?: string | null;
		/** Optional constrained values */
		allowedValues?: Array<ReversecontactJsonValue> | null;
		/** Nested property metadata for object filters */
		properties?: Record<string, ReversecontactJsonValue> | null;
	}> | null;
};

export type ReversecontactSearchOrganizationsCountData = {
	/** Total organizations matching the supplied filters */
	count?: number | null;
};

/** Nested envelope: results are at data.data and pagination at data.metadata (top-level data is this object). */
export type ReversecontactSearchOrganizationsData = {
	/** Full organization profiles returned for this page */
	data?: Array<ReversecontactCompanyFull> | null;
	metadata?: {
		/** Organizations requested per page */
		perPage?: number | null;
		/** Organizations returned in this page */
		count?: number | null;
		nextCursor?: string | null;
	} | null;
};

export type ReversecontactSearchOrganizationsFilters = {
	/** Filter by organization name */
	companyName?: string | null;
	/** Filter by website domain (e.g. acme.com) */
	companyDomain?: string | null;
	/** Industry name or array of industries. Matched exactly against the published taxonomy (see docs.reversecontact.com/guides/industries); an unlisted value is rejected with 422 INVALID_FILTER_VALUE and suggestions. */
	industry?: (ReversecontactIndustry | Array<ReversecontactIndustry>) | null;
	/** Speciality listed on the organization profile, or an array of specialities (OR matching) */
	specialities?: (string | Array<string>) | null;
	employeeCountRange?: {
		/** Minimum employees, inclusive */
		min?: number | null;
		/** Maximum employees, inclusive */
		max?: number | null;
	} | null;
	foundedYear?: {
		/** Earliest founding year, inclusive */
		min?: number | null;
		/** Latest founding year, inclusive */
		max?: number | null;
	} | null;
	followersCount?: {
		/** Minimum followers, inclusive */
		min?: number | null;
		/** Maximum followers, inclusive */
		max?: number | null;
	} | null;
	/** Headquarters location; each property accepts one value or an OR-matched list */
	location?: {
		country?: (string | Array<string>) | null;
		countryCode?:
			| (ReversecontactCountryCode | Array<ReversecontactCountryCode>)
			| null;
		/** Zone id, or a list (e.g. "MR:EMEA", ["MC:DACH", "MC:NORD"]): main regions, UN regions and subregions, market clusters, institutional groups. Each zone matches the headquarters' country among its member countries; zones add up with each other and with countryCode, and combine with region and… */
		area?: (ReversecontactArea | Array<ReversecontactArea>) | null;
		region?: (string | Array<string>) | null;
		city?: (string | Array<string>) | null;
	} | null;
	/** ISO 8601 datetime. Only returns organizations refreshed after this date. Needs at least one other filter. */
	maxDataAgeDate?: string | null;
};

/** Organization Search page (results at data.data, pagination at data.metadata) plus the interpretation of the prompt at data.interpretation. */
export type ReversecontactSearchOrganizationsPromptData = {
	/** Full organization profiles returned for this page */
	data?: Array<ReversecontactCompanyFull> | null;
	metadata?: {
		/** Organizations requested per page */
		perPage?: number | null;
		/** Organizations returned in this page */
		count?: number | null;
		nextCursor?: string | null;
	} | null;
	interpretation?: {
		/** Organization Search filters read from the prompt; the page was searched with exactly these. */
		filters?: ReversecontactSearchOrganizationsFilters | null;
		/** Parts of the prompt left out of the filters, and why. Empty when everything mapped. */
		warnings?: Array<string> | null;
	} | null;
};

export type ReversecontactSearchPeopleAutoCompletionData = {
	object?: string | null;
	entity?: string | null;
	/** The filter completed */
	field?: string | null;
	/** Values completing the query, best first */
	completions?: Array<{
		/** The value to send as it is in the filter: a skill, a language, a job title, a company name, a school, a city, a region, an industry, an ISO country code (FR) or an area id (MC:DACH). The values read from the profiles are in lowercase (software engineer, sao paulo) */
		value?: string | null;
		/** The value to show: the country name (France) or the area name (Germany, Austria & Switzerland), and the value itself for every other field */
		label?: string | null;
	}> | null;
};

export type ReversecontactSearchPeopleCountData = {
	/** Total profiles matching the supplied filters */
	count?: number | null;
};

/** Nested envelope: results are at data.data and pagination at data.metadata (top-level data is this object). */
export type ReversecontactSearchPeopleData = {
	/** Full profiles returned for this page */
	data?: Array<ReversecontactPersonFull> | null;
	metadata?: {
		/** Profiles requested per page */
		perPage?: number | null;
		/** Profiles returned in this page */
		count?: number | null;
		nextCursor?: string | null;
	} | null;
};

export type ReversecontactSearchPeopleFilters = {
	/** Filter by first name */
	firstName?: string | null;
	/** Filter by last name */
	lastName?: string | null;
	/** Match text in the profile headline */
	headline?: string | null;
	/** Restrict to profiles flagged open to work */
	isOpenToWork?: boolean | null;
	/** Filter by whether a profile has a current employer */
	isCurrentlyEmployed?: boolean | null;
	/** Restrict to Social Premium members */
	isPremium?: boolean | null;
	/** Restrict to profiles with a verification badge */
	isVerified?: boolean | null;
	followersCount?: {
		/** Minimum followers, inclusive */
		min?: number | null;
		/** Maximum followers, inclusive */
		max?: number | null;
	} | null;
	/** Connection count range, bounds inclusive. One bound is enough: { "min": 501 } keeps profiles with more than 500 connections */
	connectionsCount?: {
		/** Minimum connections, inclusive */
		min?: number | null;
		/** Maximum connections, inclusive */
		max?: number | null;
	} | null;
	/** Current or past position title */
	positionTitle?: (string | Array<string>) | null;
	/** Current or past position title to exclude */
	excludePositionTitle?: (string | Array<string>) | null;
	/** Current or past company name */
	companyName?: (string | Array<string>) | null;
	/** Current or past company name to exclude */
	excludeCompanyName?: (string | Array<string>) | null;
	/** Current or past company industry from the published taxonomy */
	companyIndustry?:
		| (ReversecontactIndustry | Array<ReversecontactIndustry>)
		| null;
	/** Current or past company industry to exclude */
	excludeCompanyIndustry?:
		| (ReversecontactIndustry | Array<ReversecontactIndustry>)
		| null;
	/** Current or past company com_ id */
	companyId?: (string | Array<string>) | null;
	/** Current or past company com_ id to exclude */
	excludeCompanyId?: (string | Array<string>) | null;
	/** Current or past company Social identifier */
	companyLinkedinId?: (string | Array<string>) | null;
	/** Current or past company Social identifier to exclude */
	excludeCompanyLinkedinId?: (string | Array<string>) | null;
	/** Current or past company public id or slug */
	companyPublicId?: (string | Array<string>) | null;
	/** Current or past company public id or slug to exclude */
	excludeCompanyPublicId?: (string | Array<string>) | null;
	/** Current position title only */
	currentPositionTitle?: (string | Array<string>) | null;
	/** Current position title to exclude */
	excludeCurrentPositionTitle?: (string | Array<string>) | null;
	/** Current employer name */
	currentCompanyName?: string | null;
	/** Current employer name to exclude */
	excludeCurrentCompanyName?: string | null;
	/** Current employer com_ id */
	currentCompanyId?: (string | Array<string>) | null;
	/** Current employer com_ id to exclude */
	excludeCurrentCompanyId?: (string | Array<string>) | null;
	/** Current employer Social identifier */
	currentCompanyLinkedinId?: (string | Array<string>) | null;
	/** Current employer Social identifier to exclude */
	excludeCurrentCompanyLinkedinId?: (string | Array<string>) | null;
	/** Current employer public id or slug */
	currentCompanyPublicId?: (string | Array<string>) | null;
	/** Current employer public id or slug to exclude */
	excludeCurrentCompanyPublicId?: (string | Array<string>) | null;
	/** Current employer industry from the published taxonomy */
	currentCompanyIndustry?:
		| (ReversecontactIndustry | Array<ReversecontactIndustry>)
		| null;
	currentCompanyEmployeeCountRange?: {
		/** Minimum current-employer size */
		min?: number | null;
		/** Maximum current-employer size */
		max?: number | null;
	} | null;
	/** Current function taxonomy value */
	currentFunction?:
		| (ReversecontactJobFunction | Array<ReversecontactJobFunction>)
		| null;
	/** Current function taxonomy value to exclude */
	excludeCurrentFunction?:
		| (ReversecontactJobFunction | Array<ReversecontactJobFunction>)
		| null;
	/** Current sub-function taxonomy value */
	currentSubFunction?:
		| (ReversecontactJobSubFunction | Array<ReversecontactJobSubFunction>)
		| null;
	/** Current sub-function taxonomy value to exclude */
	excludeCurrentSubFunction?:
		| (ReversecontactJobSubFunction | Array<ReversecontactJobSubFunction>)
		| null;
	/** Current seniority taxonomy value */
	currentSeniority?:
		| (ReversecontactSeniority | Array<ReversecontactSeniority>)
		| null;
	/** Current seniority taxonomy value to exclude */
	excludeCurrentSeniority?:
		| (ReversecontactSeniority | Array<ReversecontactSeniority>)
		| null;
	/** Contract type of the current position, or OR-matched types. A position that declares no contract type never matches */
	currentContractType?:
		| (ReversecontactContractType | Array<ReversecontactContractType>)
		| null;
	/** Contract type of the current position to exclude. Needs a positive filter next to it */
	excludeCurrentContractType?:
		| (ReversecontactContractType | Array<ReversecontactContractType>)
		| null;
	/** Contract type of any position, current or past, or OR-matched types. A position that declares no contract type never matches */
	contractType?:
		| (ReversecontactContractType | Array<ReversecontactContractType>)
		| null;
	/** Contract type held in any position, current or past, to exclude. Needs a positive filter next to it */
	excludeContractType?:
		| (ReversecontactContractType | Array<ReversecontactContractType>)
		| null;
	/** School name, or OR-matched names, matched against every education entry. Whole words; every word must appear in the same school */
	schoolName?: (string | Array<string>) | null;
	/** Reverse Contact school id (sch_ followed by 26 characters), or OR-matched ids, matched against every education entry */
	schoolId?: (string | Array<string>) | null;
	/** School Social identifier, or OR-matched identifiers, matched against every education entry. Some education entries do not carry one */
	schoolLinkedinId?: (string | Array<string>) | null;
	totalExperienceMonths?: {
		/** Minimum total career length in months */
		min?: number | null;
		/** Maximum total career length in months */
		max?: number | null;
	} | null;
	/** Past-experience requirements; all entries are AND-combined */
	experience?: Array<{
		/** Taxonomy dimension */
		dimension?: string | null;
		/** Value from the selected taxonomy */
		value?: string | null;
		/** Minimum tenure in months */
		minMonths?: number | null;
	}> | null;
	/** Skill name or OR-matched skill names. Whole-value, case-insensitive match: "Java" does not match "JavaScript" */
	skills?: (string | Array<string>) | null;
	/** Language name in English, or OR-matched names. These names also match their native spellings: Arabic, Bengali, Catalan, Chinese, Czech, Danish, Dutch, English, Finnish, French, German, Greek, Hebrew, Hindi, Hungarian, Indonesian, Italian, Japanese, Korean, Mandarin, Norwegian, Polish,… */
	languages?: (string | Array<string>) | null;
	/** Language name in English, or names, to exclude. Needs a positive filter next to it */
	excludeLanguages?: (string | Array<string>) | null;
	/** Words searched across the whole profile. Every word must appear, in any field; whole words only */
	keywords?: string | null;
	/** Current position started within the last N days */
	changedJobsWithinDays?: number | null;
	location?: {
		/** Country name (e.g. "France") */
		country?: (string | Array<string>) | null;
		/** ISO 3166 country code (e.g. "FR") */
		countryCode?:
			| (ReversecontactCountryCode | Array<ReversecontactCountryCode>)
			| null;
		/** Zone id, or a list (e.g. "MR:EMEA", ["MC:DACH", "MC:NORD"]): main regions, UN regions and subregions, market clusters, institutional groups. Each zone matches the person's country among its member countries; zones add up with each other and with countryCode, and combine with region and city. The… */
		area?: (ReversecontactArea | Array<ReversecontactArea>) | null;
		/** State or region */
		region?: (string | Array<string>) | null;
		/** City */
		city?: (string | Array<string>) | null;
	} | null;
	/** Only return profiles refreshed after this date */
	maxDataAgeDate?: string | null;
};

/** People Search page (results at data.data, pagination at data.metadata) plus the interpretation of the prompt at data.interpretation. */
export type ReversecontactSearchPeoplePromptData = {
	/** Full profiles returned for this page */
	data?: Array<ReversecontactPersonFull> | null;
	metadata?: {
		/** Profiles requested per page */
		perPage?: number | null;
		/** Profiles returned in this page */
		count?: number | null;
		nextCursor?: string | null;
	} | null;
	interpretation?: {
		/** People Search filters read from the prompt; the page was searched with exactly these. */
		filters?: ReversecontactSearchPeopleFilters | null;
		/** Parts of the prompt left out of the filters, and why. Empty when everything mapped. */
		warnings?: Array<string> | null;
	} | null;
};

/** Seniority of a position, from the position taxonomy */
export type ReversecontactSeniority = string;

/** Immediate acknowledgement for async live endpoints. */
export type ReversecontactTaskAckData = {
	/** Task acknowledgement status */
	status?: string | null;
	/** Unique task id (UUID). Poll GET /v2/webhooks/{webhookId} for the result. */
	webhookId?: string | null;
	/** Convenience path to the polling endpoint for this task */
	pollUrl?: string | null;
};

/** One line of GET /v2/tasks/{taskId}/results?format=ndjson and one item of GET /v2/tasks/{taskId}/rows. */
export type ReversecontactTaskResultLine = {
	/** Position of the item in the task, from 1 (the order sent) */
	row?: number | null;
	/** What was sent for this item, externalId included (empty fields left out) */
	input?: Record<string, string> | null;
	/** What happened, as the rc_status column: enriched, partial, not_found, invalid_input, duplicate, insufficient_credits, skipped, data_subject_blocked, rate_limited, error or unknown. A check task reads found (the profile is in the database) or not_found (it is not). running: an item a cancelled… */
	status?: string | null;
	/** The same text as the rc_message column, with the credits it cost */
	message?: string | null;
	/** Credits this item cost */
	creditsConsumed?: number | null;
	/** Present when the task was sent with liveIfOlderThanDays: cache when the profile was read from our database (recent enough), live when it was scraped, as the rc_source column. Null when no profile was delivered */
	source?: string | null;
	/** The person in the /v2/enrich/persons shape: the full profile (isFullProfile true) or the light shape. Null when none was found, or when the task did not ask for the profile. */
	person?:
		| (ReversecontactEnrichedPersonFull | ReversecontactEnrichedPersonLight)
		| null;
	/** True when person is the full profile */
	isFullProfile?: boolean | null;
	/** The matched profile URL, present when the task did not ask for the profile */
	linkedinUrl?: string | null;
	/** Present when the task asked for contact_email */
	contactEmail?: {
		status?: string | null;
		value?: string | null;
		personalValue?: string | null;
	} | null;
	/** Present when the task asked for contact_phone */
	contactPhone?: {
		status?: string | null;
		value?: string | null;
		type?: string | null;
	} | null;
	/** Present when the task asked for check: what /v2/fetch/persons/check answers for this item. The date and the counts are null unless the profile exists */
	check?: {
		exists?: boolean | null;
		lastUpdate?: string | null;
		experienceCount?: number | null;
		skillCount?: number | null;
		schoolCount?: number | null;
	} | null;
};

export type ReversecontactV2Credits = {
	/** Total credits in your plan */
	total?: number | null;
	/** Credits consumed so far */
	used?: number | null;
	/** Remaining credits */
	left?: number | null;
};

export type ReversecontactV2KeyCreditLimit = {
	/** Credits this key may spend in the period */
	limit?: number | null;
	/** Credits this key spent in the period, this request included */
	used?: number | null;
	/** Credits this key may still spend in the period */
	left?: number | null;
	nextReset?: string | null;
};

export type ReversecontactV2LimitInfo = {
	/** Maximum allowed in the window */
	limit?: number | null;
	/** Amount used in the window */
	used?: number | null;
	/** Remaining in the window */
	left?: number | null;
	/** When the window resets (ISO 8601) */
	nextReset?: string | null;
};

export type ReversecontactV2Metadata = {
	/** Unique identifier for this request */
	requestId?: string | null;
	/** Total execution time in milliseconds */
	executionTimeMs?: number | null;
	/** Last upstream update timestamp (ISO 8601). Present only when available. */
	updatedAt?: string | null;
};

export type ReversecontactV2Quotas = {
	/** Credits used for this request after pricing resolution */
	creditsConsumed?: number | null;
	workspace?: {
		/** Workspace identifier */
		id?: string | null;
		credits?: ReversecontactV2Credits | null;
		/** Whether workspace credits are unlimited */
		hasUnlimitedCredits?: boolean | null;
		/** Whether the workspace may exceed its daily cap (Enterprise only) */
		allowDailyOvercost?: boolean | null;
		dailyLimit?: ReversecontactV2LimitInfo | null;
		minuteRateLimit?: ReversecontactV2LimitInfo | null;
		bulkShare?: number | null;
	} | null;
	key?: {
		/** API key identifier */
		id?: string | null;
		dailyLimit?: ReversecontactV2LimitInfo | null;
		minuteRateLimit?: ReversecontactV2LimitInfo | null;
		/** Credit limits set on this API key. Each is null when the key has no such limit. */
		creditLimits?: {
			daily?: ReversecontactV2KeyCreditLimit | null;
			monthly?: ReversecontactV2KeyCreditLimit | null;
			total?: ReversecontactV2KeyCreditLimit | null;
		} | null;
	} | null;
};

export type ReversecontactV2SuccessEnvelope = {
	success?: true | null;
	data?: ReversecontactJsonValue | null;
	error?: null;
	quotas?: ReversecontactV2Quotas | null;
	metadata?: ReversecontactV2Metadata | null;
};

export type ReversecontactOperationInputs = {
	'companies.checkProfile': {
		/** Public Social company URL */
		url?: string;
		/** Reverse Contact company id */
		id?: string;
	};
	'companies.count': {
		/** Filter by organization name */
		companyName?: string;
		/** Filter by website domain (e.g. acme.com) */
		companyDomain?: string;
		/** Industry name or array of industries. Matched exactly against the published taxonomy (see docs.reversecontact.com/guides/industries); an unlisted value is rejected with 422 INVALID_FILTER_VALUE and suggestions. */
		industry?: ReversecontactIndustryInput | Array<ReversecontactIndustryInput>;
		/** Speciality listed on the organization profile, or an array of specialities (OR matching) */
		specialities?: string | Array<string>;
		employeeCountRange?: {
			/** Minimum employees, inclusive */
			min?: number;
			/** Maximum employees, inclusive */
			max?: number;
		};
		foundedYear?: {
			/** Earliest founding year, inclusive */
			min?: number;
			/** Latest founding year, inclusive */
			max?: number;
		};
		followersCount?: {
			/** Minimum followers, inclusive */
			min?: number;
			/** Maximum followers, inclusive */
			max?: number;
		};
		/** Headquarters location; each property accepts one value or an OR-matched list */
		location?: {
			country?: string | Array<string>;
			countryCode?:
				| ReversecontactCountryCodeInput
				| Array<ReversecontactCountryCodeInput>;
			/** Zone id, or a list (e.g. "MR:EMEA", ["MC:DACH", "MC:NORD"]): main regions, UN regions and subregions, market clusters, institutional groups. Each zone matches the headquarters' country among its member countries; zones add up with each other and with countryCode, and combine with region and… */
			area?: ReversecontactAreaInput | Array<ReversecontactAreaInput>;
			region?: string | Array<string>;
			city?: string | Array<string>;
		};
		/** ISO 8601 datetime. Only returns organizations refreshed after this date. Needs at least one other filter. */
		maxDataAgeDate?: string;
	};
	'companies.enrich': {
		/** Company domain to resolve (e.g. acme.com) */
		domain: string;
		/** Deprecated and ignored: enrich always returns the full profile. Still accepted so existing requests keep working. */
		fullProfile?: boolean;
	};
	'companies.getProfile': {
		/** Public Social company URL */
		url?: string;
		/** Reverse Contact company id */
		id?: string;
	};
	'companies.getSearchFields': Record<string, never>;
	'companies.search': {
		/** Filter by organization name */
		companyName?: string;
		/** Filter by website domain (e.g. acme.com) */
		companyDomain?: string;
		/** Industry name or array of industries. Matched exactly against the published taxonomy (see docs.reversecontact.com/guides/industries); an unlisted value is rejected with 422 INVALID_FILTER_VALUE and suggestions. */
		industry?: ReversecontactIndustryInput | Array<ReversecontactIndustryInput>;
		/** Speciality listed on the organization profile, or an array of specialities (OR matching) */
		specialities?: string | Array<string>;
		employeeCountRange?: {
			/** Minimum employees, inclusive */
			min?: number;
			/** Maximum employees, inclusive */
			max?: number;
		};
		foundedYear?: {
			/** Earliest founding year, inclusive */
			min?: number;
			/** Latest founding year, inclusive */
			max?: number;
		};
		followersCount?: {
			/** Minimum followers, inclusive */
			min?: number;
			/** Maximum followers, inclusive */
			max?: number;
		};
		/** Headquarters location; each property accepts one value or an OR-matched list */
		location?: {
			country?: string | Array<string>;
			countryCode?:
				| ReversecontactCountryCodeInput
				| Array<ReversecontactCountryCodeInput>;
			/** Zone id, or a list (e.g. "MR:EMEA", ["MC:DACH", "MC:NORD"]): main regions, UN regions and subregions, market clusters, institutional groups. Each zone matches the headquarters' country among its member countries; zones add up with each other and with countryCode, and combine with region and… */
			area?: ReversecontactAreaInput | Array<ReversecontactAreaInput>;
			region?: string | Array<string>;
			city?: string | Array<string>;
		};
		/** ISO 8601 datetime. Only returns organizations refreshed after this date. Needs at least one other filter. */
		maxDataAgeDate?: string;
		/** Opaque cursor returned in metadata.nextCursor */
		cursor?: string;
		/** Results per page (1-100, default 25) */
		perPage?: number;
	};
	'companies.searchByPrompt': {
		/** Plain-language description of the organizations to find, in any language: at least 3 characters and at most 1000 tokens (about 4000 characters of English text) */
		prompt: string;
		/** Opaque cursor returned in metadata.nextCursor. Send it with the same prompt: it only works with the filters that produced it. */
		cursor?: string;
		/** Results per page (1-100, default 25) */
		perPage?: number;
	};
	'companies.startLiveProfile': {
		/** Public Social company URL */
		url?: string;
		/** Reverse Contact company id */
		id?: string;
		/** Optional HTTPS push URL for webhook delivery */
		webhookUrl?: string;
	};
	'contacts.startEmailSearch': {
		/** Optional. A key you choose (1 to 255 printable ASCII characters, a UUID for example) that makes the request safe to retry. For 24 hours, a request with the same key and the same body returns the first response with Idempotent-Replayed: true, without starting another lookup or debiting credits. */
		idempotencyKey?: string;
		/** Public Social profile URL */
		url?: string;
		/** Reverse Contact person id (prs_...), as returned in the id field of any person response. Alternative to url. */
		id?: string;
		/** Person full name */
		fullName?: string;
		/** Person first name */
		firstName?: string;
		/** Person last name */
		lastName?: string;
		/** Company domain (e.g. acme.com) */
		companyDomain?: string;
		/** Kind of email to find: 'professional', 'personal', or 'any' to accept either. Omit it to find professional emails. */
		emailType?: ReversecontactEmailTypeInput;
		/** Optional HTTPS URL for the result callback */
		webhookUrl?: string;
	};
	'contacts.startEmailVerification': {
		/** Optional. A key you choose (1 to 255 printable ASCII characters, a UUID for example) that makes the request safe to retry. For 24 hours, a request with the same key and the same body returns the first response with Idempotent-Replayed: true, without starting another lookup or debiting credits. */
		idempotencyKey?: string;
		/** Email address to verify */
		email: string;
		/** Optional HTTPS URL for the result callback */
		webhookUrl?: string;
	};
	'contacts.startPhoneSearch': {
		/** Optional. A key you choose (1 to 255 printable ASCII characters, a UUID for example) that makes the request safe to retry. For 24 hours, a request with the same key and the same body returns the first response with Idempotent-Replayed: true, without starting another lookup or debiting credits. */
		idempotencyKey?: string;
		/** Public Social profile URL */
		url?: string;
		/** Reverse Contact person id (prs_...), as returned in the id field of any person response. Alternative to url. */
		id?: string;
		/** Person full name */
		fullName?: string;
		/** Person first name */
		firstName?: string;
		/** Person last name */
		lastName?: string;
		/** Company domain (e.g. acme.com) */
		companyDomain?: string;
		/** Optional HTTPS URL for the result callback */
		webhookUrl?: string;
	};
	'credits.getUsage': {
		/** Number of prior UTC days to include in allowance history, from 0 to 90. The API defaults to 30. */
		historyDays?: number;
	};
	'feedback.send': {
		subject: string;
		/** Plain text. Leave out personal data and credentials. */
		message: string;
		category?:
			| 'wrong_or_missing_data'
			| 'api_error'
			| 'credits_or_billing'
			| 'performance'
			| 'account_or_access'
			| 'feature_request'
			| 'other';
		requestId?: string;
	};
	'lists.addMembers': {
		/** List id */
		listId: string;
		signals: Array<{
			/** Person or company Social URL */
			linkedinUrl?: string;
			/** Alias of linkedinUrl */
			url?: string;
			/** Person email */
			email?: string;
			/** Person first name (with lastName and a company) */
			firstName?: string;
			/** Person last name (with firstName and a company) */
			lastName?: string;
			/** Company domain: a person hint, or a company */
			companyDomain?: string;
			/** Company name hint for a person */
			companyName?: string;
			/** Company domain */
			domain?: string;
			/** Company id (com_...), company Lists */
			companyId?: string;
			/** Your own identifier for this line (1 to 200 characters, no control characters). Echoed in the line result and kept on the member it names; the first one a member receives is kept. Never used to find the person. */
			externalId?: string;
		}>;
		source?: 'file' | 'paste';
		/** Accepted for compatibility and not used: this add reads saved data only (1 credit for a Social URL). To fetch a Social URL live, use the import (intake/signals) with live: true. */
		live?: boolean;
	};
	'lists.cancelImport': {
		/** List id */
		listId: string;
		/** Operation id (operationId of the acknowledgement) */
		operationId: string;
	};
	'lists.create': {
		/** Your key for this creation (1 to 200 printable ASCII characters, no spaces). Reused for the other entity: 409 IDEMPOTENCY_KEY_REUSED. */
		idempotencyKey?: string;
		/** List name */
		name: string;
		entity: 'persons' | 'companies';
	};
	'lists.exportFile': {
		/** List id */
		listId: string;
		/** csv (default) or ndjson (one JSON object per line, JSON Lines) */
		format?: 'csv' | 'ndjson';
		/** CSV only: the columns of the file, in order, comma-separated. Catalog fields (the default columns and the other fields of a List row), enrich.<field path> for a field the rows hold, user.<column id> for a custom column. Without it the file keeps the default columns, then every custom column. */
		fields?: string;
	};
	'lists.get': {
		/** List id */
		listId: string;
		/** Rows per page (1-1000, default 100) */
		perPage?: number;
		/** Opaque cursor: the nextCursor of the previous page, sent with the same filters. A malformed cursor, or one sent with other filters, is refused with 400. */
		cursor?: string;
		/** Row query. all mixes List Members and Pending Intake by added_at; members or pending restricts the server read. */
		kind?: 'all' | 'members' | 'pending';
	};
	'lists.getImport': {
		/** List id */
		listId: string;
		/** Operation id (operationId of the acknowledgement) */
		operationId: string;
		/** Hold the request up to this many seconds while it runs */
		wait?: number;
		/** Add per-line results */
		rows?: 'true' | 'false';
		/** With rows=true: rows.nextCursor of the previous page of lines */
		cursor?: string;
		/** With rows=true: lines per page */
		perPage?: number;
	};
	'lists.list': {
		/** Lists per page (1-200, default 200) */
		perPage?: number;
		/** Opaque cursor: the nextCursor of the previous page, sent with the same filters. A malformed cursor, or one sent with other filters, is refused with 400. */
		cursor?: string;
	};
	'lists.listMembers': {
		/** List id */
		listId: string;
		/** Rows per page (1-1000, default 100) */
		perPage?: number;
		/** Opaque cursor: the nextCursor of the previous page, sent with the same filters. A malformed cursor, or one sent with other filters, is refused with 400. */
		cursor?: string;
		/** Row query. all mixes List Members and Pending Intake by added_at; members or pending restricts the server read. */
		kind?: 'all' | 'members' | 'pending';
		/** Find the members carrying this identifier of yours */
		externalId?: string;
	};
	'lists.remove': {
		/** List id */
		listId: string;
	};
	'lists.removeMembers': {
		/** List id */
		listId: string;
		memberIds?: Array<string>;
		pendingIds?: Array<string>;
	};
	'lists.startImport': {
		/** List id */
		listId: string;
		signals?: Array<{
			/** Person or company Social URL */
			linkedinUrl?: string;
			/** Alias of linkedinUrl */
			url?: string;
			/** Person email */
			email?: string;
			/** Person first name (with lastName and a company) */
			firstName?: string;
			/** Person last name (with firstName and a company) */
			lastName?: string;
			/** Company domain: a person hint, or a company */
			companyDomain?: string;
			/** Company name hint for a person */
			companyName?: string;
			/** Company domain */
			domain?: string;
			/** Company id (com_...), company Lists */
			companyId?: string;
			/** Your own identifier for this line (1 to 200 characters, no control characters). Echoed in the line result and kept on the member it names; the first one a member receives is kept. Never used to find the person. */
			externalId?: string;
		}>;
		/** Public CSV or Google Sheet URL (instead of signals) */
		sourceUrl?: string;
		/** true fetches live a Social URL not in saved data (3 credits, only for a new member); omitted or false uses saved data */
		live?: boolean;
		families?: Array<'profile' | 'company' | 'contact_email' | 'contact_phone'>;
		/** The most this operation may spend */
		maxCredits?: number;
		/** Your operation id: replaying it returns the same operation */
		operationId?: string;
		/** Public HTTPS URL told when the operation stops moving */
		webhookUrl?: string;
	};
	'lookups.getResult': {
		/** Task identifier returned as webhookId */
		webhookId: string;
		/** Long-poll: seconds to hold the request while the task is still running (0 to 20). Absent or 0 answers immediately. Out of range or not an integer: 422 VALIDATION_ERROR. */
		wait?: number;
	};
	'people.autocomplete': {
		/** The filter to complete. Read from the profiles, most common first: skills, languages, positionTitle (and excludePositionTitle), currentPositionTitle (and excludeCurrentPositionTitle), companyName (and excludeCompanyName), currentCompanyName, schoolName, city (location.city) and region… */
		field:
			| 'skills'
			| 'languages'
			| 'positionTitle'
			| 'currentPositionTitle'
			| 'companyName'
			| 'currentCompanyName'
			| 'schoolName'
			| 'city'
			| 'region'
			| 'industry'
			| 'countryCode'
			| 'area';
		/** What has been typed so far. At least 3 characters for positionTitle, currentPositionTitle, companyName and currentCompanyName, 2 for skills, languages, schoolName, city and region, 1 for industry, countryCode and area: a shorter query returns 422 */
		query: string;
		/** Maximum values returned, 10 by default */
		limit?: number;
	};
	'people.checkProfile': {
		/** Public Social profile URL */
		url?: string;
		/** Reverse Contact person id */
		id?: string;
	};
	'people.count': {
		/** Filter by first name */
		firstName?: string;
		/** Filter by last name */
		lastName?: string;
		/** Match text in the profile headline */
		headline?: string;
		/** Restrict to profiles flagged open to work */
		isOpenToWork?: boolean;
		/** Filter by whether a profile has a current employer */
		isCurrentlyEmployed?: boolean;
		/** Restrict to Social Premium members */
		isPremium?: boolean;
		/** Restrict to profiles with a verification badge */
		isVerified?: boolean;
		followersCount?: {
			/** Minimum followers, inclusive */
			min?: number;
			/** Maximum followers, inclusive */
			max?: number;
		};
		/** Connection count range, bounds inclusive. One bound is enough: { "min": 501 } keeps profiles with more than 500 connections */
		connectionsCount?: {
			/** Minimum connections, inclusive */
			min?: number;
			/** Maximum connections, inclusive */
			max?: number;
		};
		/** Current or past position title */
		positionTitle?: string | Array<string>;
		/** Current or past position title to exclude */
		excludePositionTitle?: string | Array<string>;
		/** Current or past company name */
		companyName?: string | Array<string>;
		/** Current or past company name to exclude */
		excludeCompanyName?: string | Array<string>;
		/** Current or past company industry from the published taxonomy */
		companyIndustry?:
			| ReversecontactIndustryInput
			| Array<ReversecontactIndustryInput>;
		/** Current or past company industry to exclude */
		excludeCompanyIndustry?:
			| ReversecontactIndustryInput
			| Array<ReversecontactIndustryInput>;
		/** Current or past company com_ id */
		companyId?: string | Array<string>;
		/** Current or past company com_ id to exclude */
		excludeCompanyId?: string | Array<string>;
		/** Current or past company Social identifier */
		companyLinkedinId?: string | Array<string>;
		/** Current or past company Social identifier to exclude */
		excludeCompanyLinkedinId?: string | Array<string>;
		/** Current or past company public id or slug */
		companyPublicId?: string | Array<string>;
		/** Current or past company public id or slug to exclude */
		excludeCompanyPublicId?: string | Array<string>;
		/** Current position title only */
		currentPositionTitle?: string | Array<string>;
		/** Current position title to exclude */
		excludeCurrentPositionTitle?: string | Array<string>;
		/** Current employer name */
		currentCompanyName?: string;
		/** Current employer name to exclude */
		excludeCurrentCompanyName?: string;
		/** Current employer com_ id */
		currentCompanyId?: string | Array<string>;
		/** Current employer com_ id to exclude */
		excludeCurrentCompanyId?: string | Array<string>;
		/** Current employer Social identifier */
		currentCompanyLinkedinId?: string | Array<string>;
		/** Current employer Social identifier to exclude */
		excludeCurrentCompanyLinkedinId?: string | Array<string>;
		/** Current employer public id or slug */
		currentCompanyPublicId?: string | Array<string>;
		/** Current employer public id or slug to exclude */
		excludeCurrentCompanyPublicId?: string | Array<string>;
		/** Current employer industry from the published taxonomy */
		currentCompanyIndustry?:
			| ReversecontactIndustryInput
			| Array<ReversecontactIndustryInput>;
		currentCompanyEmployeeCountRange?: {
			/** Minimum current-employer size */
			min?: number;
			/** Maximum current-employer size */
			max?: number;
		};
		/** Current function taxonomy value */
		currentFunction?:
			| ReversecontactJobFunctionInput
			| Array<ReversecontactJobFunctionInput>;
		/** Current function taxonomy value to exclude */
		excludeCurrentFunction?:
			| ReversecontactJobFunctionInput
			| Array<ReversecontactJobFunctionInput>;
		/** Current sub-function taxonomy value */
		currentSubFunction?:
			| ReversecontactJobSubFunctionInput
			| Array<ReversecontactJobSubFunctionInput>;
		/** Current sub-function taxonomy value to exclude */
		excludeCurrentSubFunction?:
			| ReversecontactJobSubFunctionInput
			| Array<ReversecontactJobSubFunctionInput>;
		/** Current seniority taxonomy value */
		currentSeniority?:
			| ReversecontactSeniorityInput
			| Array<ReversecontactSeniorityInput>;
		/** Current seniority taxonomy value to exclude */
		excludeCurrentSeniority?:
			| ReversecontactSeniorityInput
			| Array<ReversecontactSeniorityInput>;
		/** Contract type of the current position, or OR-matched types. A position that declares no contract type never matches */
		currentContractType?:
			| ReversecontactContractTypeInput
			| Array<ReversecontactContractTypeInput>;
		/** Contract type of the current position to exclude. Needs a positive filter next to it */
		excludeCurrentContractType?:
			| ReversecontactContractTypeInput
			| Array<ReversecontactContractTypeInput>;
		/** Contract type of any position, current or past, or OR-matched types. A position that declares no contract type never matches */
		contractType?:
			| ReversecontactContractTypeInput
			| Array<ReversecontactContractTypeInput>;
		/** Contract type held in any position, current or past, to exclude. Needs a positive filter next to it */
		excludeContractType?:
			| ReversecontactContractTypeInput
			| Array<ReversecontactContractTypeInput>;
		/** School name, or OR-matched names, matched against every education entry. Whole words; every word must appear in the same school */
		schoolName?: string | Array<string>;
		/** Reverse Contact school id (sch_ followed by 26 characters), or OR-matched ids, matched against every education entry */
		schoolId?: string | Array<string>;
		/** School Social identifier, or OR-matched identifiers, matched against every education entry. Some education entries do not carry one */
		schoolLinkedinId?: string | Array<string>;
		totalExperienceMonths?: {
			/** Minimum total career length in months */
			min?: number;
			/** Maximum total career length in months */
			max?: number;
		};
		/** Past-experience requirements; all entries are AND-combined */
		experience?: Array<{
			/** Taxonomy dimension */
			dimension: 'function' | 'subFunction' | 'seniority';
			/** Value from the selected taxonomy */
			value: string;
			/** Minimum tenure in months */
			minMonths?: number;
		}>;
		/** Skill name or OR-matched skill names. Whole-value, case-insensitive match: "Java" does not match "JavaScript" */
		skills?: string | Array<string>;
		/** Language name in English, or OR-matched names. These names also match their native spellings: Arabic, Bengali, Catalan, Chinese, Czech, Danish, Dutch, English, Finnish, French, German, Greek, Hebrew, Hindi, Hungarian, Indonesian, Italian, Japanese, Korean, Mandarin, Norwegian, Polish,… */
		languages?: string | Array<string>;
		/** Language name in English, or names, to exclude. Needs a positive filter next to it */
		excludeLanguages?: string | Array<string>;
		/** Words searched across the whole profile. Every word must appear, in any field; whole words only */
		keywords?: string;
		/** Current position started within the last N days */
		changedJobsWithinDays?: 30 | 60 | 90 | 120 | 180 | 365 | 730;
		location?: {
			/** Country name (e.g. "France") */
			country?: string | Array<string>;
			/** ISO 3166 country code (e.g. "FR") */
			countryCode?:
				| ReversecontactCountryCodeInput
				| Array<ReversecontactCountryCodeInput>;
			/** Zone id, or a list (e.g. "MR:EMEA", ["MC:DACH", "MC:NORD"]): main regions, UN regions and subregions, market clusters, institutional groups. Each zone matches the person's country among its member countries; zones add up with each other and with countryCode, and combine with region and city. The… */
			area?: ReversecontactAreaInput | Array<ReversecontactAreaInput>;
			/** State or region */
			region?: string | Array<string>;
			/** City */
			city?: string | Array<string>;
		};
		/** Only return profiles refreshed after this date */
		maxDataAgeDate?: string;
	};
	'people.enrich': {
		/** Email address to enrich */
		email?: string;
		/** Person first name */
		firstName?: string;
		/** Person last name */
		lastName?: string;
		/** Company domain (e.g. acme.com) */
		companyDomain?: string;
		/** Company name (alternative to domain) */
		companyName?: string;
		/** Deprecated and ignored: enrich always returns the full profile. Still accepted so existing requests keep working. */
		fullProfile?: boolean;
	};
	'people.findSimilar': {
		/** Public Social profile URL of the seed. Required unless id is given. */
		url?: string;
		/** Reverse Contact person id of the seed (prs_...), as returned in the id field of any person response. Required unless url is given. */
		id?: string;
		/** Opaque cursor returned in metadata.nextCursor. Send it with the same seed. */
		cursor?: string;
		/** Results per page (1-100, default 25) */
		perPage?: number;
	};
	'people.getProfile': {
		/** Public Social profile URL */
		url?: string;
		/** Reverse Contact person id */
		id?: string;
	};
	'people.getSearchFields': Record<string, never>;
	'people.search': {
		/** Filter by first name */
		firstName?: string;
		/** Filter by last name */
		lastName?: string;
		/** Match text in the profile headline */
		headline?: string;
		/** Restrict to profiles flagged open to work */
		isOpenToWork?: boolean;
		/** Filter by whether a profile has a current employer */
		isCurrentlyEmployed?: boolean;
		/** Restrict to Social Premium members */
		isPremium?: boolean;
		/** Restrict to profiles with a verification badge */
		isVerified?: boolean;
		followersCount?: {
			/** Minimum followers, inclusive */
			min?: number;
			/** Maximum followers, inclusive */
			max?: number;
		};
		/** Connection count range, bounds inclusive. One bound is enough: { "min": 501 } keeps profiles with more than 500 connections */
		connectionsCount?: {
			/** Minimum connections, inclusive */
			min?: number;
			/** Maximum connections, inclusive */
			max?: number;
		};
		/** Current or past position title */
		positionTitle?: string | Array<string>;
		/** Current or past position title to exclude */
		excludePositionTitle?: string | Array<string>;
		/** Current or past company name */
		companyName?: string | Array<string>;
		/** Current or past company name to exclude */
		excludeCompanyName?: string | Array<string>;
		/** Current or past company industry from the published taxonomy */
		companyIndustry?:
			| ReversecontactIndustryInput
			| Array<ReversecontactIndustryInput>;
		/** Current or past company industry to exclude */
		excludeCompanyIndustry?:
			| ReversecontactIndustryInput
			| Array<ReversecontactIndustryInput>;
		/** Current or past company com_ id */
		companyId?: string | Array<string>;
		/** Current or past company com_ id to exclude */
		excludeCompanyId?: string | Array<string>;
		/** Current or past company Social identifier */
		companyLinkedinId?: string | Array<string>;
		/** Current or past company Social identifier to exclude */
		excludeCompanyLinkedinId?: string | Array<string>;
		/** Current or past company public id or slug */
		companyPublicId?: string | Array<string>;
		/** Current or past company public id or slug to exclude */
		excludeCompanyPublicId?: string | Array<string>;
		/** Current position title only */
		currentPositionTitle?: string | Array<string>;
		/** Current position title to exclude */
		excludeCurrentPositionTitle?: string | Array<string>;
		/** Current employer name */
		currentCompanyName?: string;
		/** Current employer name to exclude */
		excludeCurrentCompanyName?: string;
		/** Current employer com_ id */
		currentCompanyId?: string | Array<string>;
		/** Current employer com_ id to exclude */
		excludeCurrentCompanyId?: string | Array<string>;
		/** Current employer Social identifier */
		currentCompanyLinkedinId?: string | Array<string>;
		/** Current employer Social identifier to exclude */
		excludeCurrentCompanyLinkedinId?: string | Array<string>;
		/** Current employer public id or slug */
		currentCompanyPublicId?: string | Array<string>;
		/** Current employer public id or slug to exclude */
		excludeCurrentCompanyPublicId?: string | Array<string>;
		/** Current employer industry from the published taxonomy */
		currentCompanyIndustry?:
			| ReversecontactIndustryInput
			| Array<ReversecontactIndustryInput>;
		currentCompanyEmployeeCountRange?: {
			/** Minimum current-employer size */
			min?: number;
			/** Maximum current-employer size */
			max?: number;
		};
		/** Current function taxonomy value */
		currentFunction?:
			| ReversecontactJobFunctionInput
			| Array<ReversecontactJobFunctionInput>;
		/** Current function taxonomy value to exclude */
		excludeCurrentFunction?:
			| ReversecontactJobFunctionInput
			| Array<ReversecontactJobFunctionInput>;
		/** Current sub-function taxonomy value */
		currentSubFunction?:
			| ReversecontactJobSubFunctionInput
			| Array<ReversecontactJobSubFunctionInput>;
		/** Current sub-function taxonomy value to exclude */
		excludeCurrentSubFunction?:
			| ReversecontactJobSubFunctionInput
			| Array<ReversecontactJobSubFunctionInput>;
		/** Current seniority taxonomy value */
		currentSeniority?:
			| ReversecontactSeniorityInput
			| Array<ReversecontactSeniorityInput>;
		/** Current seniority taxonomy value to exclude */
		excludeCurrentSeniority?:
			| ReversecontactSeniorityInput
			| Array<ReversecontactSeniorityInput>;
		/** Contract type of the current position, or OR-matched types. A position that declares no contract type never matches */
		currentContractType?:
			| ReversecontactContractTypeInput
			| Array<ReversecontactContractTypeInput>;
		/** Contract type of the current position to exclude. Needs a positive filter next to it */
		excludeCurrentContractType?:
			| ReversecontactContractTypeInput
			| Array<ReversecontactContractTypeInput>;
		/** Contract type of any position, current or past, or OR-matched types. A position that declares no contract type never matches */
		contractType?:
			| ReversecontactContractTypeInput
			| Array<ReversecontactContractTypeInput>;
		/** Contract type held in any position, current or past, to exclude. Needs a positive filter next to it */
		excludeContractType?:
			| ReversecontactContractTypeInput
			| Array<ReversecontactContractTypeInput>;
		/** School name, or OR-matched names, matched against every education entry. Whole words; every word must appear in the same school */
		schoolName?: string | Array<string>;
		/** Reverse Contact school id (sch_ followed by 26 characters), or OR-matched ids, matched against every education entry */
		schoolId?: string | Array<string>;
		/** School Social identifier, or OR-matched identifiers, matched against every education entry. Some education entries do not carry one */
		schoolLinkedinId?: string | Array<string>;
		totalExperienceMonths?: {
			/** Minimum total career length in months */
			min?: number;
			/** Maximum total career length in months */
			max?: number;
		};
		/** Past-experience requirements; all entries are AND-combined */
		experience?: Array<{
			/** Taxonomy dimension */
			dimension: 'function' | 'subFunction' | 'seniority';
			/** Value from the selected taxonomy */
			value: string;
			/** Minimum tenure in months */
			minMonths?: number;
		}>;
		/** Skill name or OR-matched skill names. Whole-value, case-insensitive match: "Java" does not match "JavaScript" */
		skills?: string | Array<string>;
		/** Language name in English, or OR-matched names. These names also match their native spellings: Arabic, Bengali, Catalan, Chinese, Czech, Danish, Dutch, English, Finnish, French, German, Greek, Hebrew, Hindi, Hungarian, Indonesian, Italian, Japanese, Korean, Mandarin, Norwegian, Polish,… */
		languages?: string | Array<string>;
		/** Language name in English, or names, to exclude. Needs a positive filter next to it */
		excludeLanguages?: string | Array<string>;
		/** Words searched across the whole profile. Every word must appear, in any field; whole words only */
		keywords?: string;
		/** Current position started within the last N days */
		changedJobsWithinDays?: 30 | 60 | 90 | 120 | 180 | 365 | 730;
		location?: {
			/** Country name (e.g. "France") */
			country?: string | Array<string>;
			/** ISO 3166 country code (e.g. "FR") */
			countryCode?:
				| ReversecontactCountryCodeInput
				| Array<ReversecontactCountryCodeInput>;
			/** Zone id, or a list (e.g. "MR:EMEA", ["MC:DACH", "MC:NORD"]): main regions, UN regions and subregions, market clusters, institutional groups. Each zone matches the person's country among its member countries; zones add up with each other and with countryCode, and combine with region and city. The… */
			area?: ReversecontactAreaInput | Array<ReversecontactAreaInput>;
			/** State or region */
			region?: string | Array<string>;
			/** City */
			city?: string | Array<string>;
		};
		/** Only return profiles refreshed after this date */
		maxDataAgeDate?: string;
		/** Opaque cursor returned in metadata.nextCursor */
		cursor?: string;
		/** Results per page (1-100, default 25) */
		perPage?: number;
	};
	'people.searchByPrompt': {
		/** Plain-language description of the people to find, in any language: at least 3 characters and at most 1000 tokens (about 4000 characters of English text) */
		prompt: string;
		/** Opaque cursor returned in metadata.nextCursor. Send it with the same prompt: it only works with the filters that produced it. */
		cursor?: string;
		/** Results per page (1-100, default 25) */
		perPage?: number;
	};
	'people.startLiveProfile': {
		/** Public Social profile URL */
		url?: string;
		/** Reverse Contact person id */
		id?: string;
		/** Optional HTTPS push URL for webhook delivery */
		webhookUrl?: string;
	};
	'tasks.cancel': {
		/** Task id */
		taskId: string;
	};
	'tasks.downloadResults': {
		/** Task id */
		taskId: string;
		/** csv (default) or ndjson (one JSON object per line, JSON Lines) */
		format?: 'csv' | 'ndjson';
	};
	'tasks.get': {
		/** Task id */
		taskId: string;
		/** Long-poll: seconds to hold the request while the task still moves (0 to 20). Absent or 0 answers immediately. Out of range or not an integer: 422 VALIDATION_ERROR. */
		wait?: number;
	};
	'tasks.list': {
		/** Only these types, comma-separated (enrich_persons, list_import, list_enrich, list_search_import, search_export) */
		type?: string;
		/** Only these statuses, comma-separated (queued, running, paused, completed, cancelled, failed) */
		status?: string;
		/** Only the tasks of this List */
		listId?: string;
		/** Tasks per page (1-100, default 50) */
		perPage?: number;
		/** Opaque cursor: the nextCursor of the previous page, sent with the same filters. A malformed cursor, or one sent with other filters, is refused with 400. */
		cursor?: string;
	};
	'tasks.listRows': {
		/** Task id */
		taskId: string;
		/** nextCursor of the previous page. Absent: the first item. A cursor of another task: 400 TASK_INVALID_INPUT. */
		cursor?: string;
		/** Items per page, at most 100. */
		limit?: number;
	};
	'tasks.startEnrichment': {
		/** Optional. A key you choose (1 to 255 printable ASCII characters, a UUID for example) that makes the request safe to retry. For 24 hours, a request with the same key and the same body returns the first response with Idempotent-Replayed: true, without starting another lookup or debiting credits. */
		idempotencyKey?: string;
		items: Array<{
			/** Person LinkedIn URL (read from saved data unless live is true) */
			linkedinUrl?: string;
			/** Email address */
			email?: string;
			/** First name */
			firstName?: string;
			/** Last name */
			lastName?: string;
			/** Company domain (e.g. acme.com) */
			companyDomain?: string;
			/** Company name (alternative to domain) */
			companyName?: string;
			/** Your own identifier, given back in its row of the results CSV */
			externalId?: string;
		}>;
		/** What to look up for each item (default: profile). check runs alone: the free database check of each LinkedIn URL item */
		families?: Array<'profile' | 'contact_email' | 'contact_phone' | 'check'>;
		/** With contact_email: the kind of email to look for */
		emailType?: 'professional' | 'personal' | 'any';
		/** Scrape LinkedIn URL items live instead of reading saved data (default false) */
		live?: boolean;
		/** Scrape a LinkedIn URL item live only when our database holds no profile updated less than this many days ago, else return the stored profile at 1 credit. Implies live, so live: true is not needed (422 VALIDATION_ERROR with live: false or with families ["check"]) */
		liveIfOlderThanDays?: number;
		/** A name for the task history (default: Sent via API) */
		taskName?: string;
		/** Public HTTPS URL that receives one POST when the task settles: { event: task.updated, taskId, type, status, pollUrl, resultsUrl, occurredAt }. It carries no results. A failed POST (timeout, network error, 408, 429, 5xx) is retried for about 3 hours, so the same event can arrive twice: key it on… */
		webhookUrl?: string;
	};
};

export type ReversecontactOperationOutputs = {
	'companies.checkProfile': ReversecontactV2SuccessEnvelope & {
		data?: ReversecontactCheckCompanyData | null;
	};
	'companies.count': ReversecontactV2SuccessEnvelope & {
		data?: ReversecontactSearchOrganizationsCountData | null;
	};
	'companies.enrich': ReversecontactV2SuccessEnvelope & {
		data?: ReversecontactEnrichCompanyData | null;
	};
	'companies.getProfile': ReversecontactV2SuccessEnvelope & {
		data?: ReversecontactCompanyFull | null;
	};
	'companies.getSearchFields': ReversecontactV2SuccessEnvelope & {
		data?: ReversecontactSearchFieldsData | null;
	};
	'companies.search': ReversecontactV2SuccessEnvelope & {
		data?: ReversecontactSearchOrganizationsData | null;
	};
	'companies.searchByPrompt': ReversecontactV2SuccessEnvelope & {
		data?: ReversecontactSearchOrganizationsPromptData | null;
	};
	'companies.startLiveProfile': ReversecontactV2SuccessEnvelope & {
		data?: ReversecontactTaskAckData | null;
	};
	'contacts.startEmailSearch': ReversecontactV2SuccessEnvelope & {
		data?: ReversecontactContactEmailAckData | null;
	};
	'contacts.startEmailVerification': ReversecontactV2SuccessEnvelope & {
		data?: ReversecontactContactEmailVerifyAckData | null;
	};
	'contacts.startPhoneSearch': ReversecontactV2SuccessEnvelope & {
		data?: ReversecontactContactPhoneAckData | null;
	};
	'credits.getUsage': ReversecontactV2SuccessEnvelope & {
		/** The cached allowance, when available for the workspace plan. */
		data?: {
			cachedAllowance?: {
				day?: string | null;
				allowance?: number | null;
				used?: number | null;
				billedResults?: number | null;
				remaining?: number | null;
				resetsAt?: string | null;
				history?: Array<{
					day?: string | null;
					allowance?: number | null;
					used?: number | null;
					billedResults?: number | null;
				}> | null;
			} | null;
		} | null;
	};
	'feedback.send': ReversecontactV2SuccessEnvelope & {
		data?: {
			status?: string | null;
			ticketNumber?: string | null;
			followUpUrl?: string | null;
		} | null;
	};
	'lists.addMembers': ReversecontactV2SuccessEnvelope & {
		data?: {
			/** Members added */
			inserted?: number | null;
			/** Signals naming a member already on the List */
			skipped?: number | null;
			/** Signals refused (member limit, ambiguous identity) */
			refused?: number | null;
			/** Credits charged */
			creditsConsumed?: number | null;
			/** Signals kept as Pending Intake */
			unresolvedCount?: number | null;
			/** Set when a stop left later Signals unread: quota, member_cap, pending_cap */
			stoppedReason?: string | null;
			/** One entry per Signal, in request order */
			results?: Array<{
				/** Position of the Signal in the request (0-based) */
				index?: number | null;
				outcome?: string | null;
				/** Your identifier, as sent */
				externalId?: string | null;
				/** Member the line names */
				memberId?: string | null;
				/** Person or company id */
				entityId?: string | null;
				/** Pending Intake kept for a not_found line */
				pendingId?: string | null;
				/** Why a line was refused, failed or not reached. On a not_found line, not_in_database: our database does not hold this Social URL (an import with live: true reads it live). */
				reason?: string | null;
			}> | null;
		} | null;
	};
	'lists.cancelImport': ReversecontactV2SuccessEnvelope & {
		data?: {
			/** Operation id */
			operationId?: string | null;
			/** List id */
			listId?: string | null;
			/** Operation kind */
			kind?: string | null;
			status?: string | null;
			/** poll: read again after pollAfterSeconds. resume: read stopReason and nextStep, then resume. done: finished, the data can be read. reconcile: the outcome is ambiguous, never replay it. */
			clientAction?: string | null;
			progress?: {
				/** Lines processed */
				processed?: number | null;
				/** Lines in the operation */
				total?: number | null;
				/** Lines that resolved a member */
				succeeded?: number | null;
				/** Lines that failed or were not found */
				failed?: number | null;
				/** Lines skipped */
				skipped?: number | null;
				/** Lines left */
				remaining?: number | null;
				/** Lines with an ambiguous outcome */
				unknownCount?: number | null;
			} | null;
			/** Credits charged so far */
			creditsConsumed?: number | null;
			/** Credits reserved by steps in flight */
			creditsPending?: number | null;
			/** Credits reserved when the operation was created: an import reserves nothing (0) and spends up to maxCredits */
			creditsEstimated?: number | null;
			maxCredits?: number | null;
			estimatedSeconds?: number | null;
			estimateBlockedUntil?: string | null;
			/** Seconds to wait before reading again (0 once polling stops) */
			pollAfterSeconds?: number | null;
			pollUrl?: string | null;
			stopReason?: string | null;
			/** What to do after a stop */
			nextStep?: ReversecontactJsonValue | null;
			errorMessage?: string | null;
			startedAt?: string | null;
			completedAt?: string | null;
			rows?: {
				items?: Array<{
					index?: number | null;
					/** Line number in the operation (1-based) */
					rowNumber?: number | null;
					outcome?: string | null;
					externalId?: string | null;
					memberId?: string | null;
					errorCode?: string | null;
					reason?: string | null;
					/** The identifiers sent */
					signal?: Record<string, ReversecontactJsonValue> | null;
				}> | null;
				nextCursor?: string | null;
			} | null;
		} | null;
	};
	'lists.create': ReversecontactV2SuccessEnvelope & {
		data?: {
			/** List id */
			id?: string | null;
			/** List name */
			name?: string | null;
			entity?: string | null;
			/** List Members */
			memberCount?: number | null;
			/** Not found lines kept as Pending Intake */
			pendingIntakeCount?: number | null;
			/** Revision, raised by every member change */
			revision?: number | null;
			archivedAt?: string | null;
			/** Creation date */
			createdAt?: string | null;
			/** Last update date */
			updatedAt?: string | null;
			originQuery?: Record<string, ReversecontactJsonValue> | null;
			originLastFind?: Record<string, ReversecontactJsonValue> | null;
		} | null;
	};
	'lists.exportFile': FileOutput;
	'lists.get': ReversecontactV2SuccessEnvelope & {
		data?: {
			list?: {
				/** List id */
				id?: string | null;
				/** List name */
				name?: string | null;
				entity?: string | null;
				/** List Members */
				memberCount?: number | null;
				/** Not found lines kept as Pending Intake */
				pendingIntakeCount?: number | null;
				/** Revision, raised by every member change */
				revision?: number | null;
				archivedAt?: string | null;
				/** Creation date */
				createdAt?: string | null;
				/** Last update date */
				updatedAt?: string | null;
				originQuery?: Record<string, ReversecontactJsonValue> | null;
				originLastFind?: Record<string, ReversecontactJsonValue> | null;
			} | null;
			members?: Array<
				| {
						kind?: string | null;
						/** Member id */
						id?: string | null;
						/** Person or company id */
						entityId?: string | null;
						linkedinUrl?: string | null;
						/** identified, profiled or enriched */
						status?: string | null;
						/** Stored fields, as the List shows them: a value typed over a cell in the dashboard replaces the enriched one */
						fields?: Record<string, ReversecontactJsonValue> | null;
						/** Date the member was added */
						addedAt?: string | null;
						/** Per data family state: profile, company, contactEmail, contactPhone. A contact typed in the dashboard reads found with source manual */
						families?: Record<string, ReversecontactJsonValue> | null;
						externalId?: string | null;
				  }
				| {
						kind?: string | null;
						/** Pending Intake id */
						id?: string | null;
						/** The Signal as sent */
						signal?: Record<string, ReversecontactJsonValue> | null;
						source?: string | null;
						/** Date the line was kept */
						addedAt?: string | null;
						/** Values typed over the row in the dashboard, by column (name, headline, company, url, contactEmail...) */
						fields?: Record<string, string> | null;
				  }
			> | null;
			nextCursor?: string | null;
		} | null;
	};
	'lists.getImport': ReversecontactV2SuccessEnvelope & {
		data?: {
			/** Operation id */
			operationId?: string | null;
			/** List id */
			listId?: string | null;
			/** Operation kind */
			kind?: string | null;
			status?: string | null;
			/** poll: read again after pollAfterSeconds. resume: read stopReason and nextStep, then resume. done: finished, the data can be read. reconcile: the outcome is ambiguous, never replay it. */
			clientAction?: string | null;
			progress?: {
				/** Lines processed */
				processed?: number | null;
				/** Lines in the operation */
				total?: number | null;
				/** Lines that resolved a member */
				succeeded?: number | null;
				/** Lines that failed or were not found */
				failed?: number | null;
				/** Lines skipped */
				skipped?: number | null;
				/** Lines left */
				remaining?: number | null;
				/** Lines with an ambiguous outcome */
				unknownCount?: number | null;
			} | null;
			/** Credits charged so far */
			creditsConsumed?: number | null;
			/** Credits reserved by steps in flight */
			creditsPending?: number | null;
			/** Credits reserved when the operation was created: an import reserves nothing (0) and spends up to maxCredits */
			creditsEstimated?: number | null;
			maxCredits?: number | null;
			estimatedSeconds?: number | null;
			estimateBlockedUntil?: string | null;
			/** Seconds to wait before reading again (0 once polling stops) */
			pollAfterSeconds?: number | null;
			pollUrl?: string | null;
			stopReason?: string | null;
			/** What to do after a stop */
			nextStep?: ReversecontactJsonValue | null;
			errorMessage?: string | null;
			startedAt?: string | null;
			completedAt?: string | null;
			rows?: {
				items?: Array<{
					index?: number | null;
					/** Line number in the operation (1-based) */
					rowNumber?: number | null;
					outcome?: string | null;
					externalId?: string | null;
					memberId?: string | null;
					errorCode?: string | null;
					reason?: string | null;
					/** The identifiers sent */
					signal?: Record<string, ReversecontactJsonValue> | null;
				}> | null;
				nextCursor?: string | null;
			} | null;
		} | null;
	};
	'lists.list': ReversecontactV2SuccessEnvelope & {
		data?: {
			items?: Array<{
				/** List id */
				id?: string | null;
				/** List name */
				name?: string | null;
				entity?: string | null;
				/** List Members */
				memberCount?: number | null;
				/** Not found lines kept as Pending Intake */
				pendingIntakeCount?: number | null;
				/** Revision, raised by every member change */
				revision?: number | null;
				archivedAt?: string | null;
				/** Creation date */
				createdAt?: string | null;
				/** Last update date */
				updatedAt?: string | null;
				originQuery?: Record<string, ReversecontactJsonValue> | null;
				originLastFind?: Record<string, ReversecontactJsonValue> | null;
			}> | null;
			nextCursor?: string | null;
		} | null;
	};
	'lists.listMembers': ReversecontactV2SuccessEnvelope & {
		data?: {
			items?: Array<
				| {
						kind?: string | null;
						/** Member id */
						id?: string | null;
						/** Person or company id */
						entityId?: string | null;
						linkedinUrl?: string | null;
						/** identified, profiled or enriched */
						status?: string | null;
						/** Stored fields, as the List shows them: a value typed over a cell in the dashboard replaces the enriched one */
						fields?: Record<string, ReversecontactJsonValue> | null;
						/** Date the member was added */
						addedAt?: string | null;
						/** Per data family state: profile, company, contactEmail, contactPhone. A contact typed in the dashboard reads found with source manual */
						families?: Record<string, ReversecontactJsonValue> | null;
						externalId?: string | null;
				  }
				| {
						kind?: string | null;
						/** Pending Intake id */
						id?: string | null;
						/** The Signal as sent */
						signal?: Record<string, ReversecontactJsonValue> | null;
						source?: string | null;
						/** Date the line was kept */
						addedAt?: string | null;
						/** Values typed over the row in the dashboard, by column (name, headline, company, url, contactEmail...) */
						fields?: Record<string, string> | null;
				  }
			> | null;
			/** List Members */
			memberCount?: number | null;
			/** Pending Intake rows */
			pendingIntakeCount?: number | null;
			nextCursor?: string | null;
		} | null;
	};
	'lists.remove': ReversecontactV2SuccessEnvelope & {
		data?: {
			/** Always true */
			deleted?: boolean | null;
		} | null;
	};
	'lists.removeMembers': ReversecontactV2SuccessEnvelope & {
		data?: {
			/** Members removed */
			removed?: number | null;
			/** Pending Intake rows dismissed */
			dismissed?: number | null;
		} | null;
	};
	'lists.startImport': ReversecontactV2SuccessEnvelope & {
		data?: {
			/** Operation id: read it at pollUrl */
			operationId?: string | null;
			/** Path that reads the operation (GET, ?wait=N holds it) */
			pollUrl?: string | null;
			/** Lines queued after deduplication */
			totalRows?: number | null;
			/** Lines dropped as duplicates of an earlier line */
			duplicateCount?: number | null;
			/** The task record, as GET /v2/tasks/{taskId} reads it */
			task?: Record<string, ReversecontactJsonValue> | null;
		} | null;
	};
	'lookups.getResult': ReversecontactV2SuccessEnvelope & {
		data?: ReversecontactPollWebhookData | null;
	};
	'people.autocomplete': ReversecontactV2SuccessEnvelope & {
		data?: ReversecontactSearchPeopleAutoCompletionData | null;
	};
	'people.checkProfile': ReversecontactV2SuccessEnvelope & {
		data?: ReversecontactCheckPersonData | null;
	};
	'people.count': ReversecontactV2SuccessEnvelope & {
		data?: ReversecontactSearchPeopleCountData | null;
	};
	'people.enrich': ReversecontactV2SuccessEnvelope & {
		data?: ReversecontactEnrichPersonData | null;
	};
	'people.findSimilar': ReversecontactV2SuccessEnvelope & {
		data?: ReversecontactSearchPeopleData | null;
	};
	'people.getProfile': ReversecontactV2SuccessEnvelope & {
		data?: ReversecontactPersonFull | null;
	};
	'people.getSearchFields': ReversecontactV2SuccessEnvelope & {
		data?: ReversecontactSearchFieldsData | null;
	};
	'people.search': ReversecontactV2SuccessEnvelope & {
		data?: ReversecontactSearchPeopleData | null;
	};
	'people.searchByPrompt': ReversecontactV2SuccessEnvelope & {
		data?: ReversecontactSearchPeoplePromptData | null;
	};
	'people.startLiveProfile': ReversecontactV2SuccessEnvelope & {
		data?: ReversecontactTaskAckData | null;
	};
	'tasks.cancel': ReversecontactV2SuccessEnvelope & {
		data?: {
			/** Task id */
			id?: string | null;
			/** enrich_persons: a Bulk enrich task (POST /v2/bulk, or a file from the dashboard). list_import: Signals or a file imported into a List. list_enrich: data fetched for List members. list_search_import: a Search added to a List. search_export: a Search exported as a file. */
			type?: string | null;
			entity?: string | null;
			/** queued and running still move (read it again, or wait=N); paused waits for someone to resume it; completed, cancelled and failed are final. */
			status?: string | null;
			source?: string | null;
			/** The file name, or the taskName given at creation */
			taskName?: string | null;
			listId?: string | null;
			progress?: {
				/** Items in the task */
				total?: number | null;
				/** Items done */
				processed?: number | null;
				/** Items that delivered */
				succeeded?: number | null;
				/** Items that did not (not found, invalid, error) */
				failed?: number | null;
				/** Items not run (duplicates, no usable input, out of credits, cancelled) */
				skipped?: number | null;
				/** Items left */
				remaining?: number | null;
			} | null;
			credits?: {
				/** Credits reserved when the task was created (0 when nothing is reserved up front) */
				estimated?: number | null;
				used?: number | null;
			} | null;
			estimatedSecondsRemaining?: number | null;
			error?: {
				/** Why the task failed */
				code?: string | null;
			} | null;
			/** ISO 8601 */
			createdAt?: string | null;
			startedAt?: string | null;
			completedAt?: string | null;
			resultsExpiredAt?: string | null;
			links?: {
				/** Reads this task (wait=N holds the request until it settles) */
				self?: string | null;
				results?: string | null;
				operation?: string | null;
			} | null;
		} | null;
	};
	'tasks.downloadResults': FileOutput;
	'tasks.get': ReversecontactV2SuccessEnvelope & {
		data?: {
			/** Task id */
			id?: string | null;
			/** enrich_persons: a Bulk enrich task (POST /v2/bulk, or a file from the dashboard). list_import: Signals or a file imported into a List. list_enrich: data fetched for List members. list_search_import: a Search added to a List. search_export: a Search exported as a file. */
			type?: string | null;
			entity?: string | null;
			/** queued and running still move (read it again, or wait=N); paused waits for someone to resume it; completed, cancelled and failed are final. */
			status?: string | null;
			source?: string | null;
			/** The file name, or the taskName given at creation */
			taskName?: string | null;
			listId?: string | null;
			progress?: {
				/** Items in the task */
				total?: number | null;
				/** Items done */
				processed?: number | null;
				/** Items that delivered */
				succeeded?: number | null;
				/** Items that did not (not found, invalid, error) */
				failed?: number | null;
				/** Items not run (duplicates, no usable input, out of credits, cancelled) */
				skipped?: number | null;
				/** Items left */
				remaining?: number | null;
			} | null;
			credits?: {
				/** Credits reserved when the task was created (0 when nothing is reserved up front) */
				estimated?: number | null;
				used?: number | null;
			} | null;
			estimatedSecondsRemaining?: number | null;
			error?: {
				/** Why the task failed */
				code?: string | null;
			} | null;
			/** ISO 8601 */
			createdAt?: string | null;
			startedAt?: string | null;
			completedAt?: string | null;
			resultsExpiredAt?: string | null;
			links?: {
				/** Reads this task (wait=N holds the request until it settles) */
				self?: string | null;
				results?: string | null;
				operation?: string | null;
			} | null;
		} | null;
	};
	'tasks.list': ReversecontactV2SuccessEnvelope & {
		data?: {
			items?: Array<{
				/** Task id */
				id?: string | null;
				/** enrich_persons: a Bulk enrich task (POST /v2/bulk, or a file from the dashboard). list_import: Signals or a file imported into a List. list_enrich: data fetched for List members. list_search_import: a Search added to a List. search_export: a Search exported as a file. */
				type?: string | null;
				entity?: string | null;
				/** queued and running still move (read it again, or wait=N); paused waits for someone to resume it; completed, cancelled and failed are final. */
				status?: string | null;
				source?: string | null;
				/** The file name, or the taskName given at creation */
				taskName?: string | null;
				listId?: string | null;
				progress?: {
					/** Items in the task */
					total?: number | null;
					/** Items done */
					processed?: number | null;
					/** Items that delivered */
					succeeded?: number | null;
					/** Items that did not (not found, invalid, error) */
					failed?: number | null;
					/** Items not run (duplicates, no usable input, out of credits, cancelled) */
					skipped?: number | null;
					/** Items left */
					remaining?: number | null;
				} | null;
				credits?: {
					/** Credits reserved when the task was created (0 when nothing is reserved up front) */
					estimated?: number | null;
					used?: number | null;
				} | null;
				estimatedSecondsRemaining?: number | null;
				error?: {
					/** Why the task failed */
					code?: string | null;
				} | null;
				/** ISO 8601 */
				createdAt?: string | null;
				startedAt?: string | null;
				completedAt?: string | null;
				resultsExpiredAt?: string | null;
				links?: {
					/** Reads this task (wait=N holds the request until it settles) */
					self?: string | null;
					results?: string | null;
					operation?: string | null;
				} | null;
			}> | null;
			nextCursor?: string | null;
		} | null;
	};
	'tasks.listRows': ReversecontactV2SuccessEnvelope & {
		data?: {
			/** The items of this page, in the order sent */
			items?: Array<ReversecontactTaskResultLine> | null;
			nextCursor?: string | null;
			/** The task status when the page was read */
			status?: string | null;
		} | null;
	};
	'tasks.startEnrichment': ReversecontactV2SuccessEnvelope & {
		data?: {
			task?: {
				/** Task id */
				id?: string | null;
				/** enrich_persons: a Bulk enrich task (POST /v2/bulk, or a file from the dashboard). list_import: Signals or a file imported into a List. list_enrich: data fetched for List members. list_search_import: a Search added to a List. search_export: a Search exported as a file. */
				type?: string | null;
				entity?: string | null;
				/** queued and running still move (read it again, or wait=N); paused waits for someone to resume it; completed, cancelled and failed are final. */
				status?: string | null;
				source?: string | null;
				/** The file name, or the taskName given at creation */
				taskName?: string | null;
				listId?: string | null;
				progress?: {
					/** Items in the task */
					total?: number | null;
					/** Items done */
					processed?: number | null;
					/** Items that delivered */
					succeeded?: number | null;
					/** Items that did not (not found, invalid, error) */
					failed?: number | null;
					/** Items not run (duplicates, no usable input, out of credits, cancelled) */
					skipped?: number | null;
					/** Items left */
					remaining?: number | null;
				} | null;
				credits?: {
					/** Credits reserved when the task was created (0 when nothing is reserved up front) */
					estimated?: number | null;
					used?: number | null;
				} | null;
				estimatedSecondsRemaining?: number | null;
				error?: {
					/** Why the task failed */
					code?: string | null;
				} | null;
				/** ISO 8601 */
				createdAt?: string | null;
				startedAt?: string | null;
				completedAt?: string | null;
				resultsExpiredAt?: string | null;
				links?: {
					/** Reads this task (wait=N holds the request until it settles) */
					self?: string | null;
					results?: string | null;
					operation?: string | null;
				} | null;
			} | null;
			/** Items that repeat an earlier one */
			duplicateCount?: number | null;
			/** Credits reserved */
			creditsEstimated?: number | null;
			/** Items the balance could not cover */
			notRunForCredits?: number | null;
		} | null;
	};
};
