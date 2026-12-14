// Generated from Leadocean's OpenAPI spec (https://api.leadocean.io/openapi.json,
// fetched 2026-12-12); leadocean-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every declared field optional and nullable. Zod preserves additional
// response fields at runtime. Regenerate rather than edit.

import type { FileOutput } from 'corsair/http';

export type LeadoceanJsonValue =
	| null
	| boolean
	| number
	| string
	| LeadoceanJsonValue[]
	| { [key: string]: LeadoceanJsonValue | undefined };

export const LEADOCEAN_OPERATION_IDS = [
	'account.get',
	'account.getUsage',
	'companies.count',
	'companies.enrich',
	'companies.listPeople',
	'companies.search',
	'coverage.get',
	'emails.getWork',
	'emails.listPersonal',
	'enums.get',
	'enums.list',
	'exports.cancel',
	'exports.download',
	'exports.get',
	'exports.list',
	'exports.listColumns',
	'exports.start',
	'filters.list',
	'filters.listCompanies',
	'filters.listPeople',
	'filters.suggest',
	'people.count',
	'people.enrich',
	'people.reverseLookup',
	'people.search',
	'phones.findByIdentifier',
	'phones.list',
	'viewedPeople.add',
	'viewedPeople.getCount',
	'viewedPeople.remove',
] as const;

export type LeadoceanOperationId = (typeof LEADOCEAN_OPERATION_IDS)[number];

/** Legal/organisational type of the company. */
export type LeadoceanCompanyTypeInput =
	| 'Educational'
	| 'Educational Institution'
	| 'Government Agency'
	| 'Nonprofit'
	| 'Partnership'
	| 'Privately Held'
	| 'Public Company'
	| 'Self-Employed'
	| 'Self-Owned'
	| 'Sole Proprietorship';

/** Continent of the person or the company headquarters. */
export type LeadoceanContinentInput =
	| 'Africa'
	| 'Antarctica'
	| 'Asia'
	| 'Europe'
	| 'North America'
	| 'Oceania'
	| 'South America';

/** ISO 3166-1 alpha-2 country code, plus XK for Kosovo. Labels give the English country name. */
export type LeadoceanCountryInput =
	| 'AD'
	| 'AE'
	| 'AF'
	| 'AG'
	| 'AI'
	| 'AL'
	| 'AM'
	| 'AO'
	| 'AQ'
	| 'AR'
	| 'AS'
	| 'AT'
	| 'AU'
	| 'AW'
	| 'AX'
	| 'AZ'
	| 'BA'
	| 'BB'
	| 'BD'
	| 'BE'
	| 'BF'
	| 'BG'
	| 'BH'
	| 'BI'
	| 'BJ'
	| 'BL'
	| 'BM'
	| 'BN'
	| 'BO'
	| 'BQ'
	| 'BR'
	| 'BS'
	| 'BT'
	| 'BV'
	| 'BW'
	| 'BY'
	| 'BZ'
	| 'CA'
	| 'CC'
	| 'CD'
	| 'CF'
	| 'CG'
	| 'CH'
	| 'CI'
	| 'CK'
	| 'CL'
	| 'CM'
	| 'CN'
	| 'CO'
	| 'CR'
	| 'CU'
	| 'CV'
	| 'CW'
	| 'CX'
	| 'CY'
	| 'CZ'
	| 'DE'
	| 'DJ'
	| 'DK'
	| 'DM'
	| 'DO'
	| 'DY'
	| 'DZ'
	| 'EC'
	| 'EE'
	| 'EG'
	| 'EH'
	| 'ER'
	| 'ES'
	| 'ET'
	| 'FI'
	| 'FJ'
	| 'FK'
	| 'FM'
	| 'FO'
	| 'FR'
	| 'GA'
	| 'GB'
	| 'GD'
	| 'GE'
	| 'GF'
	| 'GG'
	| 'GH'
	| 'GI'
	| 'GL'
	| 'GM'
	| 'GN'
	| 'GP'
	| 'GQ'
	| 'GR'
	| 'GS'
	| 'GT'
	| 'GU'
	| 'GW'
	| 'GY'
	| 'HK'
	| 'HM'
	| 'HN'
	| 'HR'
	| 'HT'
	| 'HU'
	| 'HV'
	| 'ID'
	| 'IE'
	| 'IL'
	| 'IM'
	| 'IN'
	| 'IO'
	| 'IQ'
	| 'IR'
	| 'IS'
	| 'IT'
	| 'JE'
	| 'JM'
	| 'JO'
	| 'JP'
	| 'KE'
	| 'KG'
	| 'KH'
	| 'KI'
	| 'KM'
	| 'KN'
	| 'KP'
	| 'KR'
	| 'KW'
	| 'KY'
	| 'KZ'
	| 'LA'
	| 'LB'
	| 'LC'
	| 'LI'
	| 'LK'
	| 'LR'
	| 'LS'
	| 'LT'
	| 'LU'
	| 'LV'
	| 'LY'
	| 'MA'
	| 'MC'
	| 'MD'
	| 'ME'
	| 'MF'
	| 'MG'
	| 'MH'
	| 'MK'
	| 'ML'
	| 'MM'
	| 'MN'
	| 'MO'
	| 'MP'
	| 'MQ'
	| 'MR'
	| 'MS'
	| 'MT'
	| 'MU'
	| 'MV'
	| 'MW'
	| 'MX'
	| 'MY'
	| 'MZ'
	| 'NA'
	| 'NC'
	| 'NE'
	| 'NF'
	| 'NG'
	| 'NH'
	| 'NI'
	| 'NL'
	| 'NO'
	| 'NP'
	| 'NR'
	| 'NU'
	| 'NZ'
	| 'OM'
	| 'PA'
	| 'PE'
	| 'PF'
	| 'PG'
	| 'PH'
	| 'PK'
	| 'PL'
	| 'PM'
	| 'PN'
	| 'PR'
	| 'PS'
	| 'PT'
	| 'PW'
	| 'PY'
	| 'QA'
	| 'RE'
	| 'RH'
	| 'RO'
	| 'RS'
	| 'RU'
	| 'RW'
	| 'SA'
	| 'SB'
	| 'SC'
	| 'SD'
	| 'SE'
	| 'SG'
	| 'SH'
	| 'SI'
	| 'SJ'
	| 'SK'
	| 'SL'
	| 'SM'
	| 'SN'
	| 'SO'
	| 'SR'
	| 'SS'
	| 'ST'
	| 'SV'
	| 'SX'
	| 'SY'
	| 'SZ'
	| 'TC'
	| 'TD'
	| 'TF'
	| 'TG'
	| 'TH'
	| 'TJ'
	| 'TK'
	| 'TL'
	| 'TM'
	| 'TN'
	| 'TO'
	| 'TR'
	| 'TT'
	| 'TV'
	| 'TW'
	| 'TZ'
	| 'UA'
	| 'UG'
	| 'UM'
	| 'US'
	| 'UY'
	| 'UZ'
	| 'VA'
	| 'VC'
	| 'VE'
	| 'VG'
	| 'VI'
	| 'VN'
	| 'VU'
	| 'WF'
	| 'WS'
	| 'XK'
	| 'YE'
	| 'YT'
	| 'ZA'
	| 'ZM'
	| 'ZW';

/** The levels of the degrees a person lists (people search: degreeLevel). other = a degree we could not place on this scale, about a quarter of people with a degree. */
export type LeadoceanDegreeLevelInput =
	| 'high_school'
	| 'diploma_certificate'
	| 'associate'
	| 'bachelor'
	| 'master'
	| 'mba'
	| 'doctorate'
	| 'other';

/** Department a company’s people work in, for sizing a company by department headcount (department, minDepartmentHeadcount, maxDepartmentHeadcount). A headcount is the number of people we hold at the company in that department, not the company’s own figure. */
export type LeadoceanDepartmentInput =
	| 'admin'
	| 'construction'
	| 'customer-success'
	| 'data'
	| 'design'
	| 'education'
	| 'engineering'
	| 'executive'
	| 'finance'
	| 'gtm'
	| 'hospitality'
	| 'hr'
	| 'it'
	| 'legal'
	| 'logistics'
	| 'manufacturing'
	| 'marketing'
	| 'media'
	| 'medical'
	| 'nonprofit'
	| 'operations'
	| 'other'
	| 'product'
	| 'public-sector'
	| 'real-estate'
	| 'retail'
	| 'sales'
	| 'science'
	| 'trades';

/** Deliverability of the person's best email, from verification rather than a guess. On a BUSINESS address (`work`, `work_other`, `other`), `verified` means OUR OWN verifier sent to the address and it accepted — nothing else earns the word, and a data supplier asserting that an address is good is… */
export type LeadoceanEmailStatusInput =
	| 'verified'
	| 'catch_all_valid'
	| 'catch_all'
	| 'risky'
	| 'unknown'
	| 'untested'
	| 'invalid'
	| 'role'
	| 'disposable'
	| 'spam_trap'
	| 'abuse'
	| 'derived'
	| 'verified_previous_company'
	| 'shared'
	| 'none';

/** Kind of the person's best email address. work is at their CURRENT employer's domain. work_other is a business address at a different company — usually a former employer, so it is the one most likely to bounce or to reach whoever inherited the mailbox; ask for it deliberately, not by accident.… */
export type LeadoceanEmailTypeInput =
	| 'work'
	| 'work_other'
	| 'work_any'
	| 'personal'
	| 'other'
	| 'unknown'
	| 'none';

/** Company headcount bracket. */
export type LeadoceanEmployeeRangeInput =
	| '1-10'
	| '11-50'
	| '51-200'
	| '201-500'
	| '501-1000'
	| '1001-5000'
	| '5001-10000'
	| '10001+';

/** Type of the most recent funding round. */
export type LeadoceanFundingTypeInput =
	| 'Series unknown'
	| 'Pre seed'
	| 'Seed'
	| 'Series A'
	| 'Series B'
	| 'Series C'
	| 'Series D'
	| 'Series E-J'
	| 'Grant'
	| 'Angel'
	| 'Private equity'
	| 'Debt financing'
	| 'Non equity assistance'
	| 'Post IPO equity'
	| 'Undisclosed'
	| 'Post IPO debt'
	| 'Product crowdfunding'
	| 'Equity crowdfunding'
	| 'Corporate round'
	| 'Convertible note'
	| 'Secondary market'
	| 'Initial coin offering'
	| 'Post IPO secondary';

/** Company industry. One of 534 normalised values. */
export type LeadoceanIndustryInput =
	| 'Abrasives and Nonmetallic Minerals Manufacturing'
	| 'Accessible Architecture and Design'
	| 'Accessible Hardware Manufacturing'
	| 'Accommodation and Food Services'
	| 'Accounting'
	| 'Administration of Justice'
	| 'Administrative and Support Services'
	| 'Advertising Services'
	| 'Agricultural Chemical Manufacturing'
	| 'Agriculture; Construction; Mining Machinery Manufacturing'
	| 'Air; Water; and Waste Program Management'
	| 'Airlines and Aviation'
	| 'Airlines/Aviation'
	| 'Alternative Dispute Resolution'
	| 'Alternative Fuel Vehicle Manufacturing'
	| 'Alternative Medicine'
	| 'Ambulance Services'
	| 'Amusement Parks and Arcades'
	| 'Animal Feed Manufacturing'
	| 'Animation'
	| 'Animation and Post-production'
	| 'Apparel Manufacturing'
	| 'Apparel and Fashion'
	| 'Appliances; Electrical; and Electronics Manufacturing'
	| 'Architectural and Structural Metal Manufacturing'
	| 'Architecture and Planning'
	| 'Armed Forces'
	| 'Artificial Rubber and Synthetic Fiber Manufacturing'
	| 'Artists and Writers'
	| 'Arts and Crafts'
	| 'Audio and Video Equipment Manufacturing'
	| 'Automation Machinery Manufacturing'
	| 'Automotive'
	| 'Aviation and Aerospace'
	| 'Aviation and Aerospace Component Manufacturing'
	| 'Baked Goods Manufacturing'
	| 'Banking'
	| 'Bars; Taverns; and Nightclubs'
	| 'Bed-and-Breakfasts; Hostels; Homestays'
	| 'Beverage Manufacturing'
	| 'Biomass Electric Power Generation'
	| 'Biotechnology'
	| 'Biotechnology Research'
	| 'Blockchain Services'
	| 'Blogs'
	| 'Boilers; Tanks; and Shipping Container Manufacturing'
	| 'Book Publishing'
	| 'Book and Periodical Publishing'
	| 'Breweries'
	| 'Broadcast Media'
	| 'Broadcast Media Production and Distribution'
	| 'Building Construction'
	| 'Building Equipment Contractors'
	| 'Building Finishing Contractors'
	| 'Building Materials'
	| 'Building Structure and Exterior Contractors'
	| 'Business Consulting and Services'
	| 'Business Content'
	| 'Business Intelligence Platforms'
	| 'Business Supplies and Equipment'
	| 'Cable and Satellite Programming'
	| 'Capital Markets'
	| 'Caterers'
	| 'Chemical Manufacturing'
	| 'Chemical Raw Materials Manufacturing'
	| 'Chemicals'
	| 'Child Day Care Services'
	| 'Chiropractors'
	| 'Circuses and Magic Shows'
	| 'Civic and Social Organization'
	| 'Civic and Social Organizations'
	| 'Civil Engineering'
	| 'Claims Adjusting; Actuarial Services'
	| 'Clay and Refractory Products Manufacturing'
	| 'Climate Data and Analytics'
	| 'Climate Technology Product Manufacturing'
	| 'Coal Mining'
	| 'Collection Agencies'
	| 'Commercial Real Estate'
	| 'Commercial and Industrial Equipment Rental'
	| 'Commercial and Industrial Machinery Maintenance'
	| 'Commercial and Service Industry Machinery Manufacturing'
	| 'Communications Equipment Manufacturing'
	| 'Community Development and Urban Planning'
	| 'Community Services'
	| 'Computer Games'
	| 'Computer Hardware'
	| 'Computer Hardware Manufacturing'
	| 'Computer Networking'
	| 'Computer Networking Products'
	| 'Computer Software'
	| 'Computer and Network Security'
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
	| 'Defense and Space'
	| 'Defense and Space Manufacturing'
	| 'Dentists'
	| 'Design'
	| 'Design Services'
	| 'Desktop Computing Software Products'
	| 'Digital Accessibility Services'
	| 'Distilleries'
	| 'E-Learning Providers'
	| 'E-learning'
	| 'Economic Programs'
	| 'Education'
	| 'Education Administration Programs'
	| 'Education Management'
	| 'Electric Lighting Equipment Manufacturing'
	| 'Electric Power Generation'
	| 'Electric Power Transmission; Control; and Distribution'
	| 'Electrical Equipment Manufacturing'
	| 'Electrical and Electronic Manufacturing'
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
	| 'Executive Office'
	| 'Executive Offices'
	| 'Executive Search Services'
	| 'Fabricated Metal Products'
	| 'Facilities Services'
	| 'Family Planning Centers'
	| 'Farming'
	| 'Farming; Ranching; Forestry'
	| 'Fashion Accessories Manufacturing'
	| 'Financial Services'
	| 'Fine Art'
	| 'Fine Arts Schools'
	| 'Fire Protection'
	| 'Fisheries'
	| 'Fishery'
	| 'Flight Training'
	| 'Food Production'
	| 'Food and Beverage Manufacturing'
	| 'Food and Beverage Retail'
	| 'Food and Beverage Services'
	| 'Food and Beverages'
	| 'Footwear Manufacturing'
	| 'Footwear and Leather Goods Repair'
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
	| 'Gambling and Casinos'
	| 'Geothermal Electric Power Generation'
	| 'Glass Product Manufacturing'
	| 'Glass; Ceramics and Concrete'
	| 'Glass; Ceramics and Concrete Manufacturing'
	| 'Golf Courses and Country Clubs'
	| 'Government Administration'
	| 'Government Relations'
	| 'Government Relations Services'
	| 'Graphic Design'
	| 'Ground Passenger Transportation'
	| 'HVAC and Refrigeration Equipment Manufacturing'
	| 'Health and Human Services'
	| 'Health; Wellness and Fitness'
	| 'Higher Education'
	| 'Highway; Street; and Bridge Construction'
	| 'Historical Sites'
	| 'Holding Companies'
	| 'Home Health Care Services'
	| 'Horticulture'
	| 'Hospital and Health Care'
	| 'Hospitality'
	| 'Hospitals'
	| 'Hospitals and Health Care'
	| 'Hotels and Motels'
	| 'Household Appliance Manufacturing'
	| 'Household Services'
	| 'Household and Institutional Furniture Manufacturing'
	| 'Housing Programs'
	| 'Housing and Community Development'
	| 'Human Resources'
	| 'Human Resources Services'
	| 'Hydroelectric Power Generation'
	| 'IT Services and IT Consulting'
	| 'IT System Custom Software Development'
	| 'IT System Data Services'
	| 'IT System Design Services'
	| 'IT System Installation and Disposal'
	| 'IT System Operations and Maintenance'
	| 'IT System Testing and Evaluation'
	| 'IT System Training and Support'
	| 'Import and Export'
	| 'Individual and Family Services'
	| 'Industrial Automation'
	| 'Industrial Machinery Manufacturing'
	| 'Industry Associations'
	| 'Information Services'
	| 'Information Technology and Services'
	| 'Insurance'
	| 'Insurance Agencies and Brokerages'
	| 'Insurance Carriers'
	| 'Insurance and Employee Benefit Funds'
	| 'Interior Design'
	| 'International Affairs'
	| 'International Trade and Development'
	| 'Internet'
	| 'Internet Marketplace Platforms'
	| 'Internet News'
	| 'Internet Publishing'
	| 'Interurban and Rural Bus Services'
	| 'Investment Advice'
	| 'Investment Banking'
	| 'Investment Management'
	| 'Janitorial Services'
	| 'Judiciary'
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
	| 'Leisure; Travel and Tourism'
	| 'Libraries'
	| 'Lime and Gypsum Products Manufacturing'
	| 'Loan Brokers'
	| 'Logistics and Supply Chain'
	| 'Luxury Goods and Jewelry'
	| 'Machinery'
	| 'Machinery Manufacturing'
	| 'Magnetic and Optical Media Manufacturing'
	| 'Management Consulting'
	| 'Manufacturing'
	| 'Maritime'
	| 'Maritime Transportation'
	| 'Market Research'
	| 'Marketing Services'
	| 'Marketing and Advertising'
	| 'Mattress and Blinds Manufacturing'
	| 'Measuring and Control Instrument Manufacturing'
	| 'Meat Products Manufacturing'
	| 'Mechanical Or Industrial Engineering'
	| 'Media Production'
	| 'Media and Telecommunications'
	| 'Medical Device'
	| 'Medical Equipment Manufacturing'
	| 'Medical Practice'
	| 'Medical Practices'
	| 'Medical and Diagnostic Laboratories'
	| 'Mental Health Care'
	| 'Metal Ore Mining'
	| 'Metal Treatments'
	| 'Metal Valve; Ball; and Roller Manufacturing'
	| 'Metalworking Machinery Manufacturing'
	| 'Military'
	| 'Military and International Affairs'
	| 'Mining'
	| 'Mining and Metals'
	| 'Mobile Computing Software Products'
	| 'Mobile Food Services'
	| 'Mobile Games'
	| 'Mobile Gaming Apps'
	| 'Motion Pictures and Film'
	| 'Motor Vehicle Manufacturing'
	| 'Motor Vehicle Parts Manufacturing'
	| 'Movies and Sound Recording'
	| 'Movies; Videos; and Sound'
	| 'Museums'
	| 'Museums and Institutions'
	| 'Museums; Historical Sites; and Zoos'
	| 'Music'
	| 'Musicians'
	| 'Nanotechnology'
	| 'Nanotechnology Research'
	| 'Natural Gas Distribution'
	| 'Natural Gas Extraction'
	| 'Newspaper Publishing'
	| 'Newspapers'
	| 'Non-profit Organization Management'
	| 'Non-profit Organizations'
	| 'Nonmetallic Mineral Mining'
	| 'Nonresidential Building Construction'
	| 'Nuclear Electric Power Generation'
	| 'Nursing Homes and Residential Care Facilities'
	| 'Office Administration'
	| 'Office Furniture and Fixtures Manufacturing'
	| 'Oil Extraction'
	| 'Oil and Coal Product Manufacturing'
	| 'Oil and Energy'
	| 'Oil and Gas'
	| 'Oil; Gas; and Mining'
	| 'Online Audio and Video Media'
	| 'Online Media'
	| 'Online and Mail Order Retail'
	| 'Operations Consulting'
	| 'Optometrists'
	| 'Other'
	| 'Outpatient Care Centers'
	| 'Outsourcing and Offshoring Consulting'
	| 'Outsourcing/Offshoring'
	| 'Package/Freight Delivery'
	| 'Packaging and Containers'
	| 'Packaging and Containers Manufacturing'
	| 'Paint; Coating; and Adhesive Manufacturing'
	| 'Paper and Forest Product Manufacturing'
	| 'Paper and Forest Products'
	| 'Parts Distribution'
	| 'Pension Funds'
	| 'Performing Arts'
	| 'Performing Arts and Spectator Sports'
	| 'Periodical Publishing'
	| 'Personal Care Product Manufacturing'
	| 'Personal Care Services'
	| 'Personal and Laundry Services'
	| 'Pet Services'
	| 'Pharmaceutical Manufacturing'
	| 'Pharmaceuticals'
	| 'Philanthropic Fundraising Services'
	| 'Philanthropy'
	| 'Photography'
	| 'Physical; Occupational and Speech Therapists'
	| 'Physicians'
	| 'Pipeline Transportation'
	| 'Plastics'
	| 'Plastics Manufacturing'
	| 'Plastics and Rubber Product Manufacturing'
	| 'Political Organization'
	| 'Political Organizations'
	| 'Postal Services'
	| 'Primary Metal Manufacturing'
	| 'Primary and Secondary Education'
	| 'Primary/Secondary Education'
	| 'Printing'
	| 'Printing Services'
	| 'Professional Organizations'
	| 'Professional Services'
	| 'Professional Training and Coaching'
	| 'Program Development'
	| 'Public Assistance Programs'
	| 'Public Health'
	| 'Public Policy'
	| 'Public Policy Offices'
	| 'Public Relations and Communications'
	| 'Public Relations and Communications Services'
	| 'Public Safety'
	| 'Public Works'
	| 'Publishing'
	| 'Racetracks'
	| 'Radio and Television Broadcasting'
	| 'Rail Transportation'
	| 'Railroad Equipment Manufacturing'
	| 'Railroad Manufacture'
	| 'Ranching'
	| 'Ranching and Fisheries'
	| 'Real Estate'
	| 'Real Estate Agents and Brokers'
	| 'Real Estate and Equipment Rental Services'
	| 'Recreational Facilities'
	| 'Recreational Facilities and Services'
	| 'Regenerative Design'
	| 'Religious Institutions'
	| 'Renewable Energy Equipment Manufacturing'
	| 'Renewable Energy Power Generation'
	| 'Renewable Energy Semiconductor Manufacturing'
	| 'Renewables and Environment'
	| 'Repair and Maintenance'
	| 'Research'
	| 'Research Services'
	| 'Residential Building Construction'
	| 'Restaurants'
	| 'Retail'
	| 'Retail Apparel and Fashion'
	| 'Retail Appliances; Electrical; and Electronic Equipment'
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
	| 'Retail Recyclable Materials and Used Merchandise'
	| 'Reupholstery and Furniture Repair'
	| 'Robot Manufacturing'
	| 'Robotics Engineering'
	| 'Rubber Products Manufacturing'
	| 'Satellite Telecommunications'
	| 'Savings Institutions'
	| 'School and Employee Bus Services'
	| 'Seafood Product Manufacturing'
	| 'Secretarial Schools'
	| 'Securities and Commodity Exchanges'
	| 'Security Guards and Patrol Services'
	| 'Security Systems Services'
	| 'Security and Investigations'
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
	| 'Sports'
	| 'Sports Teams and Clubs'
	| 'Sports and Recreation Instruction'
	| 'Spring and Wire Product Manufacturing'
	| 'Staffing and Recruiting'
	| 'Steam and Air-Conditioning Supply'
	| 'Strategic Management Services'
	| 'Subdivision of Land'
	| 'Sugar and Confectionery Product Manufacturing'
	| 'Supermarkets'
	| 'Surveying and Mapping Services'
	| 'Taxi and Limousine Services'
	| 'Technical and Vocational Training'
	| 'Technology; Information and Internet'
	| 'Technology; Information and Media'
	| 'Telecommunications'
	| 'Telecommunications Carriers'
	| 'Telephone Call Centers'
	| 'Temporary Help Services'
	| 'Textile Manufacturing'
	| 'Textiles'
	| 'Theater Companies'
	| 'Think Tanks'
	| 'Tobacco'
	| 'Tobacco Manufacturing'
	| 'Translation and Localization'
	| 'Transportation Equipment Manufacturing'
	| 'Transportation Programs'
	| 'Transportation/Trucking/Railroad'
	| 'Transportation; Logistics; Supply Chain and Storage'
	| 'Travel Arrangements'
	| 'Truck Transportation'
	| 'Trusts and Estates'
	| 'Turned Products and Fastener Manufacturing'
	| 'Urban Transit Services'
	| 'Utilities'
	| 'Utilities Administration'
	| 'Utility System Construction'
	| 'Vehicle Repair and Maintenance'
	| 'Venture Capital and Private Equity'
	| 'Venture Capital and Private Equity Principals'
	| 'Veterinary'
	| 'Veterinary Services'
	| 'Vocational Rehabilitation Services'
	| 'Warehousing'
	| 'Warehousing and Storage'
	| 'Waste Collection'
	| 'Waste Treatment and Disposal'
	| 'Water Supply and Irrigation Systems'
	| 'Water; Waste; Steam; and Air Conditioning Services'
	| 'Wellness and Fitness Services'
	| 'Wholesale'
	| 'Wholesale Alcoholic Beverages'
	| 'Wholesale Apparel and Sewing Supplies'
	| 'Wholesale Appliances; Electrical; and Electronics'
	| 'Wholesale Building Materials'
	| 'Wholesale Chemical and Allied Products'
	| 'Wholesale Computer Equipment'
	| 'Wholesale Drugs and Sundries'
	| 'Wholesale Food and Beverage'
	| 'Wholesale Footwear'
	| 'Wholesale Furniture and Home Furnishings'
	| 'Wholesale Hardware; Plumbing; Heating Equipment'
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
	| 'Wine and Spirits'
	| 'Wineries'
	| 'Wireless'
	| 'Wireless Services'
	| "Women's Handbag Manufacturing"
	| 'Wood Product Manufacturing'
	| 'Writing and Editing'
	| 'Zoos and Botanical Gardens';

/** Department or function of the person's current role. */
export type LeadoceanJobFunctionInput =
	| 'Advertising & Marketing'
	| 'Art, Culture and Creative Professionals'
	| 'Construction'
	| 'Customer/Client Service'
	| 'Education'
	| 'Engineering'
	| 'Finance & Accounting'
	| 'General Business & Management'
	| 'Healthcare & Human Services'
	| 'Human Resources'
	| 'Information Technology'
	| 'Legal'
	| 'Manufacturing & Production'
	| 'Operations'
	| 'Other'
	| 'Public Administration & Safety'
	| 'Purchasing'
	| 'Research & Development'
	| 'Sales & Business Development'
	| 'Science'
	| 'Supply Chain & Logistics'
	| 'Writing/Editing';

/** Seniority band of the person's current role. */
export type LeadoceanJobLevelInput =
	| 'C-Team'
	| 'Director'
	| 'Manager'
	| 'Other'
	| 'Staff'
	| 'VP';

/** Two-digit NAICS sector. Ranges collapsed onto their first value as the data spells them (31–33 → 31, 44–45 → 44, 48–49 → 48). On a PEOPLE search it is the employer's first-listed sector, held for about half of people as of the last people build; on companies it is derived from naics_primary.… */
export type LeadoceanNaicsSectorInput =
	| '11'
	| '21'
	| '22'
	| '23'
	| '31'
	| '42'
	| '44'
	| '48'
	| '51'
	| '52'
	| '53'
	| '54'
	| '55'
	| '56'
	| '61'
	| '62'
	| '71'
	| '72'
	| '81'
	| '92'
	| '99';

/** The department a person works in, as classified from their current role (people search: department). Not the same list as the company department headcounts (department on a company search). */
export type LeadoceanPersonDepartmentInput =
	| 'accounting'
	| 'administrative'
	| 'arts_and_design'
	| 'business_development'
	| 'consulting'
	| 'customer_service'
	| 'data_science'
	| 'design'
	| 'education'
	| 'engineering'
	| 'entrepreneurship'
	| 'finance'
	| 'health'
	| 'human_resources'
	| 'information_technology'
	| 'legal'
	| 'marketing'
	| 'media'
	| 'media_and_communication'
	| 'operations'
	| 'product_management'
	| 'public_relations'
	| 'real_estate'
	| 'sales'
	| 'support'
	| 'trades';

/** Commercial region of the person or the company headquarters. */
export type LeadoceanSalesRegionInput = 'NORAM' | 'LATAM' | 'EMEA' | 'APAC';

/** LeadOcean seniority band, normalised across sources. */
export type LeadoceanSeniorityInput =
	| 'owner'
	| 'founder'
	| 'c_suite'
	| 'partner'
	| 'vp'
	| 'head'
	| 'director'
	| 'manager'
	| 'senior'
	| 'entry'
	| 'intern'
	| 'unknown';

/** What a detected technology is FOR, rather than its name: ask for Analytics instead of naming Google Analytics, Matomo and Plausible one by one. Detected from the company's own website, so it covers the 7,843,598 companies we have crawled - about an eighth of the corpus - and a category filter… */
export type LeadoceanTechCategoryInput =
	| 'Web servers'
	| 'JavaScript libraries'
	| 'CMS'
	| 'Programming languages'
	| 'Security'
	| 'Miscellaneous'
	| 'Blogs'
	| 'CDN'
	| 'Databases'
	| 'WordPress plugins'
	| 'Tag managers'
	| 'Analytics'
	| 'Page builders'
	| 'Reverse proxies'
	| 'UI frameworks'
	| 'SEO'
	| 'JavaScript frameworks'
	| 'Caching'
	| 'Widgets'
	| 'Form builders'
	| 'Ecommerce'
	| 'PaaS'
	| 'Web frameworks'
	| 'Font scripts'
	| 'WordPress themes'
	| 'Hosting'
	| 'Video players'
	| 'Photo galleries'
	| 'Cookie compliance'
	| 'Operating systems'
	| 'JavaScript graphics'
	| 'Marketing automation'
	| 'Maps'
	| 'Performance'
	| 'Translation'
	| 'Static site generator'
	| 'IaaS'
	| 'Mobile frameworks'
	| 'Advertising'
	| 'RUM'
	| 'Hosting panels'
	| 'Issue trackers'
	| 'Email'
	| 'Live chat'
	| 'Editors'
	| 'A/B Testing'
	| 'Web server extensions'
	| 'Payment processors'
	| 'Reviews'
	| 'Load balancers'
	| 'Accessibility'
	| 'CRM'
	| 'Authentication'
	| 'Appointment scheduling'
	| 'Personalisation'
	| 'Development'
	| 'Search engines'
	| 'Rich text editors'
	| 'LMS'
	| 'Reservations & delivery'
	| 'Recruitment & staffing'
	| 'Fundraising & donations'
	| 'Documentation'
	| 'Buy now pay later'
	| 'Affiliate programs'
	| 'Shopify apps'
	| 'Content curation'
	| 'Artificial Intelligence'
	| 'Surveys'
	| 'Segmentation'
	| 'Customer data platform'
	| 'Retargeting'
	| 'Browser fingerprinting'
	| 'Digital asset management'
	| 'Cart abandonment'
	| 'Geolocation'
	| 'Ticket booking'
	| 'User onboarding'
	| 'Loyalty & rewards'
	| 'Ecommerce frontends'
	| 'Message boards'
	| 'Referral marketing'
	| 'Augmented reality'
	| 'Wikis'
	| 'DMS'
	| 'Webmail'
	| 'Cross border ecommerce'
	| 'Containers'
	| 'Fulfilment'
	| 'Accounting'
	| 'Returns'
	| 'Livestreaming'
	| 'Domain parking'
	| 'Feed readers'
	| 'Database managers'
	| 'Media servers'
	| 'Comment systems'
	| 'Network storage'
	| 'Control systems'
	| 'Shipping carriers'
	| 'Feature management'
	| 'Remote access'
	| 'Cryptominers'
	| 'SSL/TLS certificate authorities'
	| 'Network devices';

/** One document per account. `records.ceiling` is null on a fair-use plan (nothing to run out of); `records.whenOver` says what happens past it: throttled (paid, paced to 1 request a minute) or refused (free plan, 402). `pace` is the fair-use pace of the 2026-10 plans (Solo, Agency, Platform): the… */
export type LeadoceanAccount = {
	account?: {
		id?: string | null;
		email?: string | null;
		plan?: string | null;
		fairUse?: boolean | null;
		suspended?: boolean | null;
		emailVerified?: boolean | null;
		createdAt?: string | null;
	} | null;
	/** Present only when the account has team members enabled, or the caller is a team member: the caller’s team role and the account’s seats (the owner’s included). A team member acts on the owner’s account: one plan, one pool, one set of limits. Absent otherwise. */
	team?: {
		role?: string | null;
		/** For a member only: whether the owner lets members view the account’s shared API keys (off unless switched on; each member has a key of their own). When false, `keys` is empty for them. */
		viewKeys?: boolean | null;
		/** The account owner, for a team admin or member. */
		owner?: {
			email?: string | null;
			name?: string | null;
		} | null;
		seats?: {
			limit?: number | null;
			used?: number | null;
			/** Invites still waiting; shown to the owner and team admins. */
			pending?: number | null;
		} | null;
	} | null;
	/** The calling key; null for a signed-in session. A team member calling with their own key sees that key here; the account’s shared keys are in `keys`, which a team member reads only when the owner switched that on. */
	key?: {
		id?: string | null;
		prefix?: string | null;
		scopes?: Array<string> | null;
		maxDepth?: number | null;
	} | null;
	records?: {
		ceiling?: number | null;
		used?: number | null;
		remaining?: number | null;
		addOn?: number | null;
		period?: string | null;
		periodKey?: string | null;
		resetsAt?: string | null;
		overLimit?: boolean | null;
		whenOver?: string | null;
	} | null;
	/** null on a plan without a pace (Free, and the older paid plans with a monthly records figure). Reaching a window never refuses: calls of that kind are served at 1 request a minute until it resets, the other kind at full speed, and every answer carries X-Quota-State: paced, X-Quota-Reset and a… */
	pace?: {
		search?: Array<LeadoceanPaceWindow> | null;
		enrich?: Array<LeadoceanPaceWindow> | null;
		/** Present only on an account whose company-search records are paced apart (kind company: company5h, companyDay, companyWeek, companyMonth). Everywhere else company searches count as search. */
		company?: Array<LeadoceanPaceWindow> | null;
		/** Present only where the enrichment windows count LOOKUPS, found or not (Agency, Agency UGC, Pro, Pro UGC: 1,000,000 a day; Agency Plus: 50,000,000 a month): every enrichment request counts once, a miss included. Elsewhere they count records found. Billing is per record found either way. */
		enrichCounts?: string | null;
		enrichCountsNote?: string | null;
		/** The window pacing the account now, with its kind; null at full speed. */
		paced?: {
			kind?: string | null;
			window?: string | null;
			windowLabel?: string | null;
			limit?: number | null;
			used?: number | null;
			resetsAt?: string | null;
		} | null;
	} | null;
	/** A running test pack on a Free account: search records and enrichments of its own, spent before the Free allowance, until endsAt. null when there is none. */
	testPack?: {
		/** solo and agency (3 days) or custom; small, medium and large are packs given before 2026-11-30. */
		size?: string | null;
		search?: {
			used?: number | null;
			limit?: number | null;
		} | null;
		enrich?: {
			used?: number | null;
			limit?: number | null;
		} | null;
		/** Export rows over the whole pack. */
		exportRows?: number | null;
		/** Requests per second while the pack runs; null = the account rate. */
		rps?: number | null;
		days?: number | null;
		startedAt?: string | null;
		endsAt?: string | null;
	} | null;
	grant?: {
		planSlug?: string | null;
		endsAt?: string | null;
		daysLeft?: number | null;
		discountPercent?: number | null;
		discountMonths?: number | null;
		active?: boolean | null;
		awaitingVerification?: boolean | null;
		discountUntil?: string | null;
	} | null;
	subscription?: {
		status?: string | null;
		planSlug?: string | null;
		currentPeriodEnd?: string | null;
		cancelAtPeriodEnd?: boolean | null;
	} | null;
	exports?: {
		day?: {
			used?: number | null;
			limit?: number | null;
			resetsAt?: string | null;
		} | null;
		period?: {
			used?: number | null;
			limit?: number | null;
			resetsAt?: string | null;
		} | null;
		maxRows?: number | null;
		override?: Record<string, LeadoceanJsonValue> | null;
		/** Solo: the weekly enrichment allowance exports draw from — limit, used (API enrichments and export rows), reserved (rows queued exports still have to write), left, resetsAt. null on plans whose exports are separate. */
		week?: {
			sharedWith?: string | null;
			limit?: number | null;
			used?: number | null;
			reserved?: number | null;
			left?: number | null;
			resetsAt?: string | null;
		} | null;
	} | null;
	rate?: {
		rps?: number | null;
		rpm?: number | null;
		throttledRpm?: number | null;
	} | null;
	/** What a people search returns on this account and how deep searches page. view thin = role, function, seniority, location and person_id, plus the parts thinFields lists (first_name; company = the employer block) — null thinFields is the default thin row, which carries the employer.… */
	search?: {
		view?: string | null;
		maxDepth?: number | null;
		companyMaxDepth?: number | null;
		deepWalk?: {
			people?: boolean | null;
			companies?: boolean | null;
		} | null;
		thinFields?: Array<string> | null;
		companyPace?: boolean | null;
		paceNotice?: boolean | null;
	} | null;
};

/** leadocean.company.v1 */
export type LeadoceanCompany = {
	company_data?: {
		company_id?: string | null;
		company_name?: string | null;
		company_domain?: string | null;
		/** URL of the company’s logo image (WebP, up to 200×200), or null when we hold none. On people search rows, the company roster, enrichment and company records; slim (MCP) records keep it when it is set. */
		company_logo_url?: string | null;
	} | null;
	company_detected_technologies?: Record<string, LeadoceanJsonValue> | null;
	company_metrics?: Record<string, LeadoceanJsonValue> | null;
	meta?: Record<string, LeadoceanJsonValue> | null;
};

export type LeadoceanContactEmail = {
	email?: string | null;
	type?: string | null;
	status?: string | null;
	/** The verification RUN this verdict came from, YYYY-MM-DD — a whole batch shares one date, so it is not a timestamp for this address. null means we did not run the check ourselves; the status came from a source we hold to the same standard. COVERAGE, from a full scan of all 392,827,626 status rows… */
	verified_batch_date?: string | null;
	priority?: number | null;
	score?: number | null;
	/** Where this address’s mailbox is hosted, by its domain: google, microsoft or another named host (zoho, yahoo, proton and others), self_hosted (the mail server is under the company’s own domain), other_host (a mail host we do not name), none (the domain cannot receive mail) or unknown (not… */
	esp?: string | null;
	/** How sure the provider reading is. high: read from the domain’s own mail routing or sender record, or a direct Microsoft 365 or Google sign behind a gateway. medium: inferred from a weaker sign. low: not determined; unknown always carries low. */
	esp_confidence?: string | null;
	/** The filtering service in front of the mailbox, when there is one: mimecast, proofpoint or other_filter. null when there is none. It can be set while esp is unknown. */
	gateway?: string | null;
};

export type LeadoceanContactPhone = {
	phone?: string | null;
	/** mobile, direct, office… */
	type?: string | null;
	ddi?: boolean | null;
	/** Do-not-call. Published but NOT yet populated by the source: null means unknown, never "safe to call". */
	dnc?: boolean | null;
	carrier?: string | null;
	/** Best first. */
	priority?: number | null;
	score?: number | null;
};

export type LeadoceanContactPhones = LeadoceanV2PersonRef & {
	found?: boolean | null;
	phones?: Array<LeadoceanV2Phone> | null;
	best?: LeadoceanV2Phone | null;
};

export type LeadoceanCoverage = {
	/** When this was counted. Daily. */
	computedAt?: string | null;
	/** People in the index */
	total?: number | null;
	fill?: LeadoceanFill | null;
	/** NORAM, EMEA, APAC, LATAM, Other — in that order, always all five. Region people sum to total. */
	regions?: Array<{
		region?: string | null;
		people?: number | null;
		fill?: LeadoceanFill | null;
		/** Most people first */
		countries?: Array<{
			/** ISO 3166-1 alpha-2; null for people with no country, under Other */
			code?: string | null;
			people?: number | null;
			fill?: LeadoceanFill | null;
		}> | null;
	}> | null;
};

export type LeadoceanEnumIndex = {
	enums?: Array<{
		name?: string | null;
		description?: string | null;
		count?: number | null;
		appliesTo?: Array<string> | null;
		url?: string | null;
	}> | null;
};

export type LeadoceanEnumValues = {
	name?: string | null;
	description?: string | null;
	/** How many values the enum has. */
	total?: number | null;
	/** How many matched q — which can exceed the number returned, because values is capped by limit. */
	matched?: number | null;
	values?: Array<string> | null;
	/** Human labels, for the enums that have them. */
	labels?: Record<string, LeadoceanJsonValue> | null;
};

export type LeadoceanExport = {
	id?: string | null;
	/** Only when a team member started it: that member’s id. `createdByEmail` rides along in lists. A team member sees and downloads their own exports; the owner and team admins the whole account’s. */
	createdBy?: string | null;
	createdByEmail?: string | null;
	/** The same in words, for a person or an agent to relay: how long the link works without a key, that reading the export again gives a new one free (nothing is rebuilt), and until when the file is kept. */
	downloadNote?: string | null;
	name?: string | null;
	status?: string | null;
	/** Rows asked for = records reserved */
	requested?: number | null;
	/** The free count at creation. null when the audience could not be counted in time (the 202 then carries `estimateNote`) or when a large viewed list is excluded; the export runs all the same. */
	estimatedTotal?: number | null;
	/** The filters as applied: what this export covers. */
	filters?: Record<string, LeadoceanJsonValue> | null;
	reveal?: string | null;
	columns?: Array<string> | null;
	/** Rows written so far, deduplicated by person_id */
	rows?: number | null;
	/** Records charged so far */
	billed?: number | null;
	/** Reserved records given back when the export ended */
	released?: number | null;
	/** Seconds to wait before polling again; null when finished */
	pollAfter?: number | null;
	file?: {
		bytes?: number | null;
		sha256?: string | null;
		expiresAt?: string | null;
		expired?: boolean | null;
		downloads?: number | null;
	} | null;
	error?: {
		code?: string | null;
		message?: string | null;
	} | null;
	createdAt?: string | null;
	startedAt?: string | null;
	finishedAt?: string | null;
	/** On creation only: records left after this reservation (null = unlimited plan) */
	remaining?: number | null;
	/** On creation only: records per row (1, or 2 with an enrichment) */
	perRow?: number | null;
};

/** How many of the people in this row carry each contact point. A person is counted once per column however many addresses they hold. */
export type LeadoceanFill = {
	/** Hold at least one email address of any kind */
	anyEmail?: number | null;
	/** Hold at least one business address — at the current employer (work) or a former one (work_other); the emailType=work_any filter */
	work?: number | null;
	/** Hold at least one personal address */
	personal?: number | null;
	/** Hold at least one phone number */
	phone?: number | null;
};

/** What GET /v1/filters and its two narrower forms answer with. The narrow forms carry `scope` and one filter set; GET /v1/filters carries both sets under `filters` and `companyFilters`, plus an inline enum index. */
export type LeadoceanFilterContract = {
	/** Present on /v1/filters/people and /v1/filters/companies only. */
	scope?: string | null;
	/** Filter name to { type, enum, desc, max, default }. On the scoped endpoints this is that scope’s set. */
	filters?: Record<string, LeadoceanJsonValue> | null;
	/** GET /v1/filters only. */
	companyFilters?: Record<string, LeadoceanJsonValue> | null;
	/** GET /v1/filters only — the enum index, values inlined for the small sets. */
	enums?: Record<string, LeadoceanJsonValue> | null;
	enums_url?: string | null;
	/** The record schema name this scope returns. */
	schema?: string | null;
	notes?: string | null;
};

export type LeadoceanMeta = {
	/** People search that is a count (count=true with limit 0 or 1) or asks for facets — never a counted search page (limit above 1): how many distinct employers the matched people span. Exact below 40,000 (distinctCompaniesIsExact true), a close estimate above. Withheld (null) with the total when a… */
	distinctCompanies?: number | null;
	distinctCompaniesIsExact?: boolean | null;
	/** Request option: with facets, also count distinct employers per bucket (estimate). Off by default; for narrow audiences. */
	facetCompanies?: boolean | null;
	/** Present when facetCompanies was asked and the per-bucket counts timed out on a broad audience: the facets come back without them and this says to narrow the filters. */
	facetCompaniesWithheld?: string | null;
	/** Present only while the account is past its monthly records: it is being served at a reduced rate until they reset */
	notice?: {
		code?: string | null;
		message?: string | null;
		throttledTo?: string | null;
		resetsAt?: string | null;
		contact?: string | null;
	} | null;
	/** Which dataset answered */
	source?: string | null;
	schema?: string | null;
	count?: number | null;
	/** Matches, counted only when count=true. Capped: see totalIsExact. NULL, with totalWithheld set, when a requested filter could not be applied — a count that would be wrong is not published as a number. */
	total?: number | null;
	/** false means total is a floor — there are at least that many; also false whenever total is withheld */
	totalIsExact?: boolean | null;
	/** true when the exact count could not finish in time: total is 10000 and means at least that many */
	totalCapped?: boolean | null;
	/** facets and the total came from the same search within the last 10 minutes, computed at this time */
	facetsCachedAt?: string | null;
	/** Present only when a requested filter landed in unsupportedFilters and the total was therefore withheld. The rows are unfiltered on that dimension and are still returned; only the count is not a number. Narrow the query (an `industry` enum or a country instead of a broad company-side filter such… */
	totalWithheld?: {
		reason?: string | null;
		filters?: Array<string> | null;
		/** Present when the filters were dropped because more companies match them than a people search can filter by (the number is that limit). The usual case. */
		employerLimit?: number | null;
		/** Present with employerLimit: which filters were dropped, why, and what narrows them, in words to show a person. */
		message?: string | null;
	} | null;
	/** Opaque page token: pass back exactly the string meta.nextCursor returned, unchanged. Cursors are signed — one that has been edited, truncated or hand-built is refused with 400 "Invalid cursor", as is one minted for a different search. A cursor is a position in one walk rather than a handle on a… */
	nextCursor?: string | null;
	/** Present and true only on the page where the search reached its depth cap; absent otherwise. nextCursor is null on that page and stays null: this walk is over. One search pages through at most 10,000 rows by default; past that no further cursor is issued and meta.depthCapped is true. The figure… */
	depthCapped?: boolean | null;
	/** Records counted for this call */
	credits?: number | null;
	unsupportedFilters?: Array<string> | null;
	/** The page size this call used. Search only. */
	limit?: number | null;
	/** Rows the engine returned for this page BEFORE suppression. It can exceed count when a suppressed person was dropped from the page; it is not what you were billed — that is credits. Search only. */
	records?: number | null;
	/** Counts by seniority, country, industry and company size. Present only when you sent facets=true. People search only. */
	facets?: Record<string, LeadoceanJsonValue> | null;
	/** The company ids actually represented in this page. GET /v1/companies/{domain}/people only. */
	companyIds?: Array<number> | null;
	/** The cache key the identifier resolved to. The same person reached through enrich, the phone door or any v2 door carries the same value, which is how you can tell two lookups landed on one record. Enrichment and /v2/people/reverse only. */
	key_hash?: string | null;
	/** On /v2/people/reverse only. The other three v2 doors send no meta at all. */
	stability?: string | null;
	/** Present and true when this was a free sizing call: count=true with limit=1. `data` is deliberately EMPTY — read `total`. An empty array here does not mean no matches, and credits is 0. */
	countOnly?: boolean | null;
};

/** One fair-use window: how many records of this kind the account may receive in it, how many it has, and when it resets. */
export type LeadoceanPaceWindow = {
	/** h5 = rolling 5-hour block, d = UTC day, w = week from Monday 00:00 UTC, p = the billing period */
	window?: string | null;
	windowLabel?: string | null;
	limit?: number | null;
	used?: number | null;
	resetsAt?: string | null;
};

/** leadocean.person.v1 */
export type LeadoceanPerson = {
	profile_data?: Record<string, LeadoceanJsonValue> | null;
	contact_data?: {
		/** Present only when reveal_email=true. */
		contact_emails?: Array<LeadoceanContactEmail> | null;
		/** Present only when reveal_email=true. For numbers alone, use /v1/people/phone. */
		contact_phones?: Array<LeadoceanContactPhone> | null;
		/** Whether we hold an address. Answered whether or not you revealed. */
		has_email?: boolean | null;
		/** Whether we hold a number. Answered whether or not you revealed, so you can see there is one to ask for. */
		has_phone?: boolean | null;
		/** Deliverability of the best address — see GET /v1/enums/email_status. */
		email_status?: string | null;
		/** work, work_other (a former employer), personal… — see GET /v1/enums/email_type. */
		email_type?: string | null;
		/** The current role first. Search rows and enriched records both carry the employer fields listed here. */
		contact_current_experiences?: Array<{
			company_id?: string | null;
			company_name?: string | null;
			company_domain?: string | null;
			/** URL of the company’s logo image (WebP, up to 200×200), or null when we hold none. On people search rows, the company roster, enrichment and company records; slim (MCP) records keep it when it is set. */
			company_logo_url?: string | null;
			job_title?: string | null;
		}> | null;
	} | null;
	resume_data?: Record<string, LeadoceanJsonValue> | null;
	meta?: Record<string, LeadoceanJsonValue> | null;
};

/** leadocean.phones.v1 */
export type LeadoceanPhones = {
	key?: string | null;
	/** false means we hold none — not that the lookup failed. */
	has_phone?: boolean | null;
	contact_phones?: Array<LeadoceanContactPhone> | null;
};

export type LeadoceanReverseMatch = LeadoceanV2Identity & {
	/** The point you asked about, normalised as we compared it. */
	query?: {
		email?: string | null;
		phone?: string | null;
	} | null;
	/** The point as the record holds it, with its own type, status and check date. null when the record does not echo it back — see matched_in_record. */
	matched?: Record<string, LeadoceanJsonValue> | null;
	/** true when the record lists the exact point you sent. false means we matched this person on it upstream but the record does not carry it in its list; it does NOT mean no person was found — if no person held it you would have had a 404. */
	matched_in_record?: boolean | null;
};

/** Your own account. Counted over the PLAN’s period, which is not always a calendar month — read `period` and `resetsAt` rather than assuming. */
export type LeadoceanUsage = {
	/** The counter bucket this period is keyed by. */
	month?: string | null;
	/** month, billing period, or lifetime for a one-off allowance. */
	period?: string | null;
	resetsAt?: string | null;
	/** Records spent this period. */
	used?: number | null;
	plan?: {
		slug?: string | null;
		rps?: number | null;
		rpm?: number | null;
		/** null on a fair-use plan — there is no number to run out of. */
		monthlyCredits?: number | null;
	} | null;
	/** The last 30 days, one row per day per key. */
	daily?: Array<{
		day?: string | null;
		keyId?: string | null;
		enrich?: number | null;
		search?: number | null;
		credits?: number | null;
		r429?: number | null;
		r402?: number | null;
		records?: number | null;
		recordsOwn?: number | null;
	}> | null;
	/** The same 30 days totalled per key. */
	perKey?: Array<{
		key?: Record<string, LeadoceanJsonValue> | null;
		enrich?: number | null;
		search?: number | null;
		credits?: number | null;
		r429?: number | null;
		r402?: number | null;
		records?: number | null;
		recordsOwn?: number | null;
	}> | null;
	/** Only on an account with team members: the same 30 days totalled per person. A team member is shown their own row only. */
	perMember?: Array<{
		id?: string | null;
		email?: string | null;
		enrich?: number | null;
		search?: number | null;
		records?: number | null;
	}> | null;
};

/** Best first — the position in the array IS the priority. */
export type LeadoceanV2Email = {
	email?: string | null;
	status?: LeadoceanEmailStatus | null;
	/** The verification run this address was checked in, YYYY-MM-DD. null means the check was not ours — NOT that the address is unverified. COVERAGE, from a full scan of all 392,827,626 status rows on 2026-09-21 — not a sample: 58.4% of `verified` addresses carry a date (24,727,038 of 42,343,306) and… */
	verified_batch_date?: string | null;
	/** Where this address’s mailbox is hosted, by its domain: google, microsoft or another named host (zoho, yahoo, proton and others), self_hosted (the mail server is under the company’s own domain), other_host (a mail host we do not name), none (the domain cannot receive mail) or unknown (not… */
	esp?: string | null;
	/** How sure the provider reading is. high: read from the domain’s own mail routing or sender record, or a direct Microsoft 365 or Google sign behind a gateway. medium: inferred from a weaker sign. low: not determined; unknown always carries low. */
	esp_confidence?: string | null;
	/** The filtering service in front of the mailbox, when there is one: mimecast, proofpoint or other_filter. null when there is none. It can be set while esp is unknown. */
	gateway?: string | null;
};

/** Who the answer is about. Returned by /v2/people/reverse, where naming the person is the point. For everything else we know about them, call /v1/people/enrich — same price, answered from the same cached record. */
export type LeadoceanV2Identity = {
	/** Also the value to send back as contact_id. It names a RECORD. */
	person_id?: string | null;
	/** Names the PERSON. We hold more than one record for some people and which one a lookup lands on depends on the key you used, so the same human can come back under different person_ids through different contact points. Two records sharing a person_group_id are the same person as far as our… */
	person_group_id?: string | null;
	linkedin_url?: string | null;
	full_name?: string | null;
	job_title?: string | null;
	company_name?: string | null;
	company_domain?: string | null;
};

export type LeadoceanV2PersonRef = {
	/** The value to send as contact_id next time. Present even when found is false. If you looked this person up BY an id, the same id is echoed back verbatim — enrichment resolves an id to a DUPLICATE GROUP and answers from one row of it, so for about 8% of people the record carries a different id… */
	person_id?: string | null;
};

/** No status field: measured over 154 personal addresses on 2026-09-21, 149 were untested — a field that reads the same 97% of the time is noise. Instead the status is APPLIED: anything we hold a negative verdict about (invalid, spam_trap, abuse, disposable, risky, role, shared) is withheld rather… */
export type LeadoceanV2PersonalEmail = {
	email?: string | null;
	verified_batch_date?: string | null;
	/** Where this address’s mailbox is hosted, by its domain: google, microsoft or another named host (zoho, yahoo, proton and others), self_hosted (the mail server is under the company’s own domain), other_host (a mail host we do not name), none (the domain cannot receive mail) or unknown (not… */
	esp?: string | null;
	/** How sure the provider reading is. high: read from the domain’s own mail routing or sender record, or a direct Microsoft 365 or Google sign behind a gateway. medium: inferred from a weaker sign. low: not determined; unknown always carries low. */
	esp_confidence?: string | null;
	/** The filtering service in front of the mailbox, when there is one: mimecast, proofpoint or other_filter. null when there is none. It can be set while esp is unknown. */
	gateway?: string | null;
};

/** Best first — the position in the array IS the priority. v2 does NOT publish `dnc`: it is unpopulated at source, and a field that looks like a compliance answer but carries none is a trap. Its ABSENCE here is not clearance either. v1 still publishes it as null. */
export type LeadoceanV2Phone = {
	phone?: string | null;
	/** The source’s own label, passed through unmapped — it is NOT a closed enum. Sampled across 54 live numbers on 2026-09-21: mobile 41, unknown 10, office 2, switchboard 1. Treat an unrecognised value as “unknown” rather than as an error, and note that “unknown” means we were not told the kind, not… */
	type?: string | null;
};

/** Deliverability of the person's best email, from verification rather than a guess. On a BUSINESS address (`work`, `work_other`, `other`), `verified` means OUR OWN verifier sent to the address and it accepted — nothing else earns the word, and a data supplier asserting that an address is good is… */
export type LeadoceanEmailStatus = string;

export type LeadoceanOperationInputs = {
	'account.get': Record<string, never>;
	'account.getUsage': Record<string, never>;
	'companies.count': {
		/** free text over company name and description */
		q?: string;
		/** company name phrase (all words, adjacent); wrap a value in [brackets] for an exact name match */
		name?: Array<string>;
		/** company name phrases to exclude; [brackets] for exact */
		excludeName?: Array<string>;
		/** company website domains */
		domain?: Array<string>;
		/** company LinkedIn URLs — resolved through the people we hold at the company (most real companies); a URL nobody works at is a 404 pointing at GET /v1/companies/enrich?linkedin_url=…, which always works */
		linkedin?: Array<string>;
		/** company industry */
		industry?: Array<LeadoceanIndustryInput>;
		/** industries to exclude */
		excludeIndustry?: Array<LeadoceanIndustryInput>;
		/** legal type of the company */
		companyType?: Array<LeadoceanCompanyTypeInput>;
		/** headcount bracket — broader and cheaper than min/maxEmployees */
		employeeRange?: Array<LeadoceanEmployeeRangeInput>;
		/** company headcount, lower bound — only records whose value we hold; one with no figure on file is never returned */
		minEmployees?: number;
		/** company headcount, upper bound — only records whose value we hold; one with no figure on file is never returned */
		maxEmployees?: number;
		/** annual revenue floor in USD; about 5% of companies have a revenue figure — only records whose value we hold; one with no figure on file is never returned */
		minRevenue?: number;
		/** annual revenue ceiling in USD; about 5% of companies have a revenue figure — only records whose value we hold; one with no figure on file is never returned */
		maxRevenue?: number;
		/** minimum company LinkedIn followers — 0 means no minimum; any value of 1 or more matches only records whose figure we hold */
		minFollowers?: number;
		/** earliest year the company was founded — only records whose value we hold; one with no figure on file is never returned */
		minFounded?: number;
		/** latest year the company was founded — only records whose value we hold; one with no figure on file is never returned */
		maxFounded?: number;
		/** type of the most recent funding round */
		fundingType?: Array<LeadoceanFundingTypeInput>;
		/** total funding raised, USD floor — only records whose value we hold; one with no figure on file is never returned */
		minFunding?: number;
		/** total funding raised, USD ceiling — only records whose value we hold; one with no figure on file is never returned */
		maxFunding?: number;
		/** funded no earlier than this year — only records whose value we hold; one with no figure on file is never returned */
		minLastFundingYear?: number;
		/** funded no later than this year — only records whose value we hold; one with no figure on file is never returned */
		maxLastFundingYear?: number;
		/** lead investor name keywords */
		investors?: Array<string>;
		/** NAICS industry codes — any code the company carries */
		naics?: Array<string>;
		/** the ONE NAICS code a company is filed under (company_data.naics_primary); narrower than naics, which matches any listed code */
		naicsPrimary?: Array<string>;
		/** two-digit NAICS sector, DERIVED from the industry label and the codes — the same value the record shows as company_data.naics_sector, so a filtered company always displays the sector it was filtered by. 18 values held; the coarse grouping for sizing. Sector as classified; may not match the NAICS… */
		naicsSector?: Array<LeadoceanNaicsSectorInput>;
		/** SIC industry codes */
		sic?: Array<string>;
		/** keywords across company description, specialties, tags and name: each value is a phrase whose words must all appear — or an exact industry label, which then matches every company filed under it; several values OR together */
		keywords?: Array<string>;
		/** company keywords (or exact industry labels) to exclude */
		excludeKeywords?: Array<string>;
		/** company headquarters country */
		hqCountry?: Array<LeadoceanCountryInput>;
		/** company headquarters city keywords */
		hqCity?: Array<string>;
		/** company headquarters state or region — a US state, Canadian province, Australian state or German Land also matches its other spellings ("TX" finds "Texas", "Bayern" finds "Bavaria"), at companies in that country only; add hqCountry to pin an ambiguous code such as WA */
		hqState?: Array<string>;
		/** continent of the company headquarters */
		hqContinent?: Array<LeadoceanContinentInput>;
		/** commercial region of the company headquarters */
		hqSalesRegion?: Array<LeadoceanSalesRegionInput>;
		/** detected technologies (own data only) */
		technologies?: Array<string>;
		/** what the detected technology is for, e.g. Analytics or CDN, rather than its name (own data only; covers the ~7.8M crawled companies) */
		technologyCategories?: Array<LeadoceanTechCategoryInput>;
		/** true = companies with at least one person whose best email is verified, catch_all_valid or catch_all; false = companies with none (LeadOcean data only) */
		hasMailableContacts?: boolean;
		/** departments to size by: a company matches when ANY picked department’s headcount lies within minDepartmentHeadcount–maxDepartmentHeadcount (the minimum defaults to 1, so a department alone means "has people in it"). A headcount is the people we hold at the company in that department, not the… */
		department?: Array<LeadoceanDepartmentInput>;
		/** lowest headcount in a picked department (default 1); without department, ANY department counts. Department headcounts are held for about 5% of companies (engineering: 3.45M); the rest never match. */
		minDepartmentHeadcount?: number;
		/** highest headcount in a picked department; without department, ANY department counts. Department headcounts are held for about 5% of companies (engineering: 3.45M); the rest never match. */
		maxDepartmentHeadcount?: number;
		/** at least this many people we hold at the company (not its headcount). About 53% of companies have at least one person in our data. */
		minPeople?: number;
		/** at most this many people we hold at the company (not its headcount); 0 is a real value, a company we hold nobody at. About 53% of companies have at least one person in our data. */
		maxPeople?: number;
		/** at least this many people at the company whose best email is verified, catch_all_valid or catch_all. About 12% of companies have at least one such person. */
		minMailableContacts?: number;
		/** at least this many people at the company with any email we hold, whatever its status */
		minContactsWithEmail?: number;
		/** at least this many people at the company we classify as decision makers */
		minDecisionMakers?: number;
		/** maximum company LinkedIn followers — only records whose value we hold; one with no figure on file is never returned */
		maxFollowers?: number;
		/** company website domains to exclude */
		excludeDomain?: Array<string>;
		/** headquarters countries to exclude */
		excludeHqCountry?: Array<LeadoceanCountryInput>;
		/** headquarters states or regions to exclude — a US state, Canadian province, Australian state or German Land also matches its other spellings ("TX" finds "Texas", "Bayern" finds "Bavaria"), at companies in that country only; add hqCountry to pin an ambiguous code such as WA */
		excludeHqState?: Array<string>;
		/** company legal types to exclude */
		excludeCompanyType?: Array<LeadoceanCompanyTypeInput>;
		/** detected technologies to exclude (own data only) */
		excludeTechnologies?: Array<string>;
		/** two-digit NAICS sectors to exclude (the derived sector, as naicsSector) */
		excludeNaicsSector?: Array<LeadoceanNaicsSectorInput>;
		/** drop the technology list (the count stays), tags, specialties, financials and every empty field; default false over REST, true over MCP */
		slim?: boolean;
		/** dotted paths to keep, e.g. company_data.company_name,company_data.company_domain; everything else is omitted */
		fields?: Array<string>;
	};
	'companies.enrich': {
		domain?: string;
		linkedin_url?: string;
	};
	'companies.listPeople': {
		domain: string;
		/** Opaque page token: pass back exactly the string meta.nextCursor returned, unchanged. Cursors are signed — one that has been edited, truncated or hand-built is refused with 400 "Invalid cursor", as is one minted for a different search. A cursor is a position in one walk rather than a handle on a… */
		cursor?: string;
		limit?: number;
	};
	'companies.search': {
		/** free text over company name and description */
		q?: string;
		/** company name phrase (all words, adjacent); wrap a value in [brackets] for an exact name match */
		name?: Array<string>;
		/** company name phrases to exclude; [brackets] for exact */
		excludeName?: Array<string>;
		/** company website domains */
		domain?: Array<string>;
		/** company LinkedIn URLs — resolved through the people we hold at the company (most real companies); a URL nobody works at is a 404 pointing at GET /v1/companies/enrich?linkedin_url=…, which always works */
		linkedin?: Array<string>;
		/** company industry */
		industry?: Array<LeadoceanIndustryInput>;
		/** industries to exclude */
		excludeIndustry?: Array<LeadoceanIndustryInput>;
		/** legal type of the company */
		companyType?: Array<LeadoceanCompanyTypeInput>;
		/** headcount bracket — broader and cheaper than min/maxEmployees */
		employeeRange?: Array<LeadoceanEmployeeRangeInput>;
		/** company headcount, lower bound — only records whose value we hold; one with no figure on file is never returned */
		minEmployees?: number;
		/** company headcount, upper bound — only records whose value we hold; one with no figure on file is never returned */
		maxEmployees?: number;
		/** annual revenue floor in USD; about 5% of companies have a revenue figure — only records whose value we hold; one with no figure on file is never returned */
		minRevenue?: number;
		/** annual revenue ceiling in USD; about 5% of companies have a revenue figure — only records whose value we hold; one with no figure on file is never returned */
		maxRevenue?: number;
		/** minimum company LinkedIn followers — 0 means no minimum; any value of 1 or more matches only records whose figure we hold */
		minFollowers?: number;
		/** earliest year the company was founded — only records whose value we hold; one with no figure on file is never returned */
		minFounded?: number;
		/** latest year the company was founded — only records whose value we hold; one with no figure on file is never returned */
		maxFounded?: number;
		/** type of the most recent funding round */
		fundingType?: Array<LeadoceanFundingTypeInput>;
		/** total funding raised, USD floor — only records whose value we hold; one with no figure on file is never returned */
		minFunding?: number;
		/** total funding raised, USD ceiling — only records whose value we hold; one with no figure on file is never returned */
		maxFunding?: number;
		/** funded no earlier than this year — only records whose value we hold; one with no figure on file is never returned */
		minLastFundingYear?: number;
		/** funded no later than this year — only records whose value we hold; one with no figure on file is never returned */
		maxLastFundingYear?: number;
		/** lead investor name keywords */
		investors?: Array<string>;
		/** NAICS industry codes — any code the company carries */
		naics?: Array<string>;
		/** the ONE NAICS code a company is filed under (company_data.naics_primary); narrower than naics, which matches any listed code */
		naicsPrimary?: Array<string>;
		/** two-digit NAICS sector, DERIVED from the industry label and the codes — the same value the record shows as company_data.naics_sector, so a filtered company always displays the sector it was filtered by. 18 values held; the coarse grouping for sizing. Sector as classified; may not match the NAICS… */
		naicsSector?: Array<LeadoceanNaicsSectorInput>;
		/** SIC industry codes */
		sic?: Array<string>;
		/** keywords across company description, specialties, tags and name: each value is a phrase whose words must all appear — or an exact industry label, which then matches every company filed under it; several values OR together */
		keywords?: Array<string>;
		/** company keywords (or exact industry labels) to exclude */
		excludeKeywords?: Array<string>;
		/** company headquarters country */
		hqCountry?: Array<LeadoceanCountryInput>;
		/** company headquarters city keywords */
		hqCity?: Array<string>;
		/** company headquarters state or region — a US state, Canadian province, Australian state or German Land also matches its other spellings ("TX" finds "Texas", "Bayern" finds "Bavaria"), at companies in that country only; add hqCountry to pin an ambiguous code such as WA */
		hqState?: Array<string>;
		/** continent of the company headquarters */
		hqContinent?: Array<LeadoceanContinentInput>;
		/** commercial region of the company headquarters */
		hqSalesRegion?: Array<LeadoceanSalesRegionInput>;
		/** detected technologies (own data only) */
		technologies?: Array<string>;
		/** what the detected technology is for, e.g. Analytics or CDN, rather than its name (own data only; covers the ~7.8M crawled companies) */
		technologyCategories?: Array<LeadoceanTechCategoryInput>;
		/** true = companies with at least one person whose best email is verified, catch_all_valid or catch_all; false = companies with none (LeadOcean data only) */
		hasMailableContacts?: boolean;
		/** departments to size by: a company matches when ANY picked department’s headcount lies within minDepartmentHeadcount–maxDepartmentHeadcount (the minimum defaults to 1, so a department alone means "has people in it"). A headcount is the people we hold at the company in that department, not the… */
		department?: Array<LeadoceanDepartmentInput>;
		/** lowest headcount in a picked department (default 1); without department, ANY department counts. Department headcounts are held for about 5% of companies (engineering: 3.45M); the rest never match. */
		minDepartmentHeadcount?: number;
		/** highest headcount in a picked department; without department, ANY department counts. Department headcounts are held for about 5% of companies (engineering: 3.45M); the rest never match. */
		maxDepartmentHeadcount?: number;
		/** at least this many people we hold at the company (not its headcount). About 53% of companies have at least one person in our data. */
		minPeople?: number;
		/** at most this many people we hold at the company (not its headcount); 0 is a real value, a company we hold nobody at. About 53% of companies have at least one person in our data. */
		maxPeople?: number;
		/** at least this many people at the company whose best email is verified, catch_all_valid or catch_all. About 12% of companies have at least one such person. */
		minMailableContacts?: number;
		/** at least this many people at the company with any email we hold, whatever its status */
		minContactsWithEmail?: number;
		/** at least this many people at the company we classify as decision makers */
		minDecisionMakers?: number;
		/** maximum company LinkedIn followers — only records whose value we hold; one with no figure on file is never returned */
		maxFollowers?: number;
		/** company website domains to exclude */
		excludeDomain?: Array<string>;
		/** headquarters countries to exclude */
		excludeHqCountry?: Array<LeadoceanCountryInput>;
		/** headquarters states or regions to exclude — a US state, Canadian province, Australian state or German Land also matches its other spellings ("TX" finds "Texas", "Bayern" finds "Bavaria"), at companies in that country only; add hqCountry to pin an ambiguous code such as WA */
		excludeHqState?: Array<string>;
		/** company legal types to exclude */
		excludeCompanyType?: Array<LeadoceanCompanyTypeInput>;
		/** detected technologies to exclude (own data only) */
		excludeTechnologies?: Array<string>;
		/** two-digit NAICS sectors to exclude (the derived sector, as naicsSector) */
		excludeNaicsSector?: Array<LeadoceanNaicsSectorInput>;
		/** opaque, from meta.nextCursor */
		cursor?: string;
		/** records per page, 1–100 (an account enabled for unlimited walks may ask up to 200 on order=stable) */
		limit?: number;
		/** drop the technology list (the count stays), tags, specialties, financials and every empty field; default false over REST, true over MCP */
		slim?: boolean;
		/** dotted paths to keep, e.g. company_data.company_name,company_data.company_domain; everything else is omitted */
		fields?: Array<string>;
		/** ranked (default): best matches first. stable: every match in id order (person_id / company_id), unscored, on the index snapshot the first page read — for walking a whole result set. Pass order=stable with every page: a stable cursor only continues a stable walk, and a ranked cursor only a ranked… */
		order?: 'ranked' | 'stable';
	};
	'coverage.get': Record<string, never>;
	'emails.getWork': {
		linkedin_url?: string;
		contact_id?: string;
		person_id?: string;
	};
	'emails.listPersonal': {
		linkedin_url?: string;
		contact_id?: string;
		person_id?: string;
	};
	'enums.get': {
		name:
			| 'industry'
			| 'company_type'
			| 'employee_range'
			| 'funding_type'
			| 'job_function'
			| 'job_level'
			| 'continent'
			| 'sales_region'
			| 'country'
			| 'seniority'
			| 'email_type'
			| 'reachable'
			| 'email_status'
			| 'tech_category'
			| 'naics_sector'
			| 'department'
			| 'person_department'
			| 'degree_level';
		/** Filter values by substring — how you find the exact string for a concept */
		q?: string;
		limit?: number;
	};
	'enums.list': Record<string, never>;
	'exports.cancel': {
		id: string;
	};
	'exports.download': {
		id: string;
	};
	'exports.get': {
		id: string;
	};
	'exports.list': {
		status?: 'queued' | 'running' | 'done' | 'failed' | 'cancelled';
		limit?: number;
		cursor?: string;
	};
	'exports.listColumns': Record<string, never>;
	'exports.start': {
		name?: string;
		/** A people search filter set — every /v1/people/search filter except cursor, limit, count and facets. At least one filter that narrows who is exported; excludeViewed, viewedSet, excludeIds and maxPerCompany alone do not. */
		filters: Record<string, LeadoceanJsonValue>;
		/** Rows to export; at most the per-export ceiling (50,000) */
		limit: number;
		/** Column ids from /v1/exports/columns, in order. Omit to use a preset; the default preset is `full`. */
		columns?: Array<string>;
		/** A named column set. `full` (default, 45 columns): identity, profile, address, contact flags, emails 1–3, phones 1–2, current role, education, skills — needs the enrich scope. `search` (27 columns): only what the search row carries, no contact points. Every row costs one record whatever the columns. */
		preset?: 'search' | 'full';
		/** Numbered-block sizes 1–10: emails (3), phones (2), past (3), educations (2), certifications (2), awards (1) */
		caps?: Record<string, LeadoceanJsonValue>;
		/** Derived from the columns when omitted */
		reveal?: 'none' | 'email' | 'email_phone';
	};
	'filters.list': Record<string, never>;
	'filters.listCompanies': Record<string, never>;
	'filters.listPeople': Record<string, never>;
	'filters.suggest': {
		name: 'technology' | 'naics' | 'sic' | 'state' | 'hq_city' | 'company';
		/** What the person has typed. hq_city and company need 2 characters or more. */
		q?: string;
		/** ISO country codes (comma-separated) scoping state and hq_city; the person side of state is read only when one is given. */
		country?: Array<string>;
		limit?: number;
	};
	'people.count': {
		/** free text over the person: name, title, headline, profile summary, skills, job descriptions, and their company name */
		q?: string;
		/** the same as keywords — the person’s own profile text; kept under this name for clients that adopted it */
		profileKeywords?: Array<string>;
		/** profile keywords to exclude */
		excludeProfileKeywords?: Array<string>;
		/** job title keywords; wrap a value in [brackets] for an exact match */
		title?: Array<string>;
		/** job titles to exclude */
		excludeTitle?: Array<string>;
		/** leave out the people this account marked viewed (POST /v1/people/viewed) in viewedSet; exact for a list up to 20,000, a skip-ahead walk beyond (see meta.excludedViewed, meta.walkCapped) */
		excludeViewed?: boolean;
		/** which viewed list excludeViewed reads, e.g. one per end-client workspace; default "default" */
		viewedSet?: string;
		/** person_ids to leave out of the results, e.g. ones you already showed; max 1,000 */
		excludeIds?: Array<string>;
		/** LeadOcean seniority band (mapped onto job_level upstream) */
		seniority?: Array<LeadoceanSeniorityInput>;
		/** seniority band as the data source defines it */
		jobLevel?: Array<LeadoceanJobLevelInput>;
		/** department or function of the current role */
		jobFunction?: Array<LeadoceanJobFunctionInput>;
		/** where the person is located */
		country?: Array<LeadoceanCountryInput>;
		/** continent the person is in */
		continent?: Array<LeadoceanContinentInput>;
		/** commercial region the person is in */
		salesRegion?: Array<LeadoceanSalesRegionInput>;
		/** city keywords for the person */
		city?: Array<string>;
		/** cities to exclude */
		excludeCity?: Array<string>;
		/** school, degree or year phrases */
		education?: Array<string>;
		/** minimum LinkedIn connections, 0–500 — 0 means no minimum; any value of 1 or more matches only records whose figure we hold */
		minConnections?: number;
		/** company domain the person works at */
		domain?: Array<string>;
		/** company name phrase (all words, adjacent); wrap a value in [brackets] for an exact name match */
		companyName?: Array<string>;
		/** company name phrases to exclude; [brackets] for exact */
		excludeCompanyName?: Array<string>;
		/** company LinkedIn URLs */
		companyLinkedin?: Array<string>;
		/** company industry */
		industry?: Array<LeadoceanIndustryInput>;
		/** industries to exclude */
		excludeIndustry?: Array<LeadoceanIndustryInput>;
		/** legal type of the company */
		companyType?: Array<LeadoceanCompanyTypeInput>;
		/** headcount bracket; coarser and faster than minEmployees/maxEmployees */
		employeeRange?: Array<LeadoceanEmployeeRangeInput>;
		/** company headcount, lower bound — only records whose value we hold; one with no figure on file is never returned */
		minEmployees?: number;
		/** company headcount, upper bound — only records whose value we hold; one with no figure on file is never returned */
		maxEmployees?: number;
		/** year the company was founded — only records whose value we hold; one with no figure on file is never returned */
		minFounded?: number;
		/** latest year the company was founded — only records whose value we hold; one with no figure on file is never returned */
		maxFounded?: number;
		/** minimum company LinkedIn followers — 0 means no minimum; any value of 1 or more matches only records whose figure we hold — applied directly on the person record, which carries this fact about the employer, with no limit on the number of employers; on a search index that does not carry it yet,… */
		minFollowers?: number;
		/** type of the last funding round — applied directly on the person record, which carries this fact about the employer, with no limit on the number of employers; on a search index that does not carry it yet, matched through the employer: applies when the matching companies (after the HQ, size,… */
		fundingType?: Array<LeadoceanFundingTypeInput>;
		/** total funding raised, USD — only records whose value we hold; one with no figure on file is never returned — applied directly on the person record, which carries this fact about the employer, with no limit on the number of employers; on a search index that does not carry it yet, matched through… */
		minFunding?: number;
		/** total funding raised, USD ceiling — only records whose value we hold; one with no figure on file is never returned — applied directly on the person record, which carries this fact about the employer, with no limit on the number of employers; on a search index that does not carry it yet, matched… */
		maxFunding?: number;
		/** funded no earlier than this year — only records whose value we hold; one with no figure on file is never returned — applied directly on the person record, which carries this fact about the employer, with no limit on the number of employers; on a search index that does not carry it yet, matched… */
		minLastFundingYear?: number;
		/** funded no later than this year — only records whose value we hold; one with no figure on file is never returned — applied directly on the person record, which carries this fact about the employer, with no limit on the number of employers; on a search index that does not carry it yet, matched… */
		maxLastFundingYear?: number;
		/** lead investor keywords — applied directly on the person record, which carries this fact about the employer, with no limit on the number of employers; on a search index that does not carry it yet, matched through the employer: applies when the matching companies (after the HQ, size, industry and… */
		investors?: Array<string>;
		/** SIC codes of the employer — applied directly on the person record, which carries this fact about the employer, with no limit on the number of employers; on a search index that does not carry it yet, matched through the employer: applies when the matching companies (after the HQ, size, industry… */
		sic?: Array<string>;
		/** two-digit NAICS sector of the employer as STORED on the person record (a SIC crosswalk from the source): the first-listed sector, held for about half of people, as of the last people build — applies directly, never dropped. It can differ from the company record’s derived… */
		naicsSector?: Array<LeadoceanNaicsSectorInput>;
		/** keywords in the person’s own profile: headline, summary, skills and job descriptions — the PERSON’s text, not the employer’s (for the company’s text search companies, or filter people by industry / companyName). Each value is a phrase whose words must all appear; several values OR together */
		keywords?: Array<string>;
		/** profile keywords to exclude */
		excludeKeywords?: Array<string>;
		/** what the EMPLOYER does, in its own words: each value is a phrase whose words must all appear in the company’s description, specialties, tags or name — or an exact industry label, which then matches every company filed under it; several values OR together. The broad way to ask for "people at… */
		companyKeywords?: Array<string>;
		/** company headquarters country */
		hqCountry?: Array<LeadoceanCountryInput>;
		/** company headquarters city keywords — applied directly on the person record, which carries this fact about the employer, with no limit on the number of employers; on a search index that does not carry it yet, matched through the employer: applies when the matching companies (after the HQ, size,… */
		hqCity?: Array<string>;
		/** company headquarters state or region — a US state, Canadian province, Australian state or German Land also matches its other spellings ("TX" finds "Texas", "Bayern" finds "Bavaria"), at companies in that country only; add hqCountry to pin an ambiguous code such as WA — applied directly on the… */
		hqState?: Array<string>;
		/** continent of the company headquarters */
		hqContinent?: Array<LeadoceanContinentInput>;
		/** commercial region of the company headquarters */
		hqSalesRegion?: Array<LeadoceanSalesRegionInput>;
		/** technologies detected on the company website (own data only) */
		technologies?: Array<string>;
		/** what the detected technology is for, e.g. Analytics or CDN, rather than its name (own data only; covers the ~7.8M crawled companies) */
		technologyCategories?: Array<LeadoceanTechCategoryInput>;
		/** email deliverability (own data only) */
		emailStatus?: Array<LeadoceanEmailStatusInput>;
		/** work or personal email (own data only) */
		emailType?: Array<LeadoceanEmailTypeInput>;
		/** only people with, or without, a known email (own data only) */
		hasEmail?: boolean;
		/** only people with, or without, a known phone number (own data only) */
		hasPhone?: boolean;
		/** at least this many months in the current role, counted from the current role’s start date to today (computed when the request runs); 12 = started a year ago or earlier. About 29% of people have a role start date; the rest never match, whatever the value. */
		minMonthsInRole?: number;
		/** at most this many months in the current role, counted from the current role’s start date to today (computed when the request runs); 6 = started in the last six months ("new in role"). About 29% of people have a role start date; the rest never match, whatever the value. */
		maxMonthsInRole?: number;
		/** skills on the person’s profile, case-insensitive: a skill name as listed, or with a qualifier in brackets after it ("python" finds "Python" and "Python (Programming Language)", not "python scripting"; "java" never finds "javascript"); several values OR together. About 38% of people list skills;… */
		skills?: Array<string>;
		/** skills to exclude, matched as skills is; people with no skills listed are kept */
		excludeSkills?: Array<string>;
		/** certification phrases: a PHRASE match, not an exact certificate name — each value matches when its words appear together and in order in the person’s certifications ("aws certified" also finds "AWS Certified Solutions Architect"); several values OR together. About 7% of people list… */
		certifications?: Array<string>;
		/** the person’s state or region — by name or code: "California" and "CA" both work. A US state, Canadian province, Australian state or German Land also matches its other spellings, for people in that country only; add country to pin an ambiguous code such as WA. About 27% of people have a state;… */
		state?: Array<string>;
		/** person states or regions to exclude, same spellings as state; people with no state are kept */
		excludeState?: Array<string>;
		/** maximum LinkedIn connections, 1–500 (500 means 500 or more); pairs with minConnections — only records whose value we hold; one with no figure on file is never returned */
		maxConnections?: number;
		/** true = only people we classify as decision makers at their company; false = only people we do not */
		decisionMaker?: boolean;
		/** maximum employer LinkedIn followers — only records whose value we hold; one with no figure on file is never returned — applied directly on the person record, which carries this fact about the employer, with no limit on the number of employers; on a search index that does not carry it yet,… */
		maxFollowers?: number;
		/** at most this many people per company, 1–10: the best-ranked matches at each employer. People with no known company are LEFT OUT whenever it is set. A page holds up to `limit` people from limit ÷ maxPerCompany companies (at least one company; a value above limit is cut to limit). meta.total still… */
		maxPerCompany?: number;
		/** person countries to exclude; people with no country are kept */
		excludeCountry?: Array<LeadoceanCountryInput>;
		/** seniority bands to exclude */
		excludeSeniority?: Array<LeadoceanSeniorityInput>;
		/** job levels to exclude */
		excludeJobLevel?: Array<LeadoceanJobLevelInput>;
		/** job functions to exclude */
		excludeJobFunction?: Array<LeadoceanJobFunctionInput>;
		/** company domains to exclude: nobody who works there is returned */
		excludeDomain?: Array<string>;
		/** company legal types to exclude */
		excludeCompanyType?: Array<LeadoceanCompanyTypeInput>;
		/** technologies to exclude: nobody at a company where one was detected is returned (own data only) */
		excludeTechnologies?: Array<string>;
		/** company headquarters countries to exclude */
		excludeHqCountry?: Array<LeadoceanCountryInput>;
		/** company headquarters states or regions to exclude — a US state, Canadian province, Australian state or German Land also matches its other spellings ("TX" finds "Texas", "Bayern" finds "Bavaria"), at companies in that country only; add hqCountry to pin an ambiguous code such as WA — applied… */
		excludeHqState?: Array<string>;
		/** two-digit NAICS sectors of the employer to exclude, as stored on the person record (see naicsSector); people with no sector are kept */
		excludeNaicsSector?: Array<LeadoceanNaicsSectorInput>;
		/** employers from the person’s ENDED jobs, not the current one: the whole company name as listed, case and accents ignored ("acme corp" finds "Acme Corp", not "Acme Corporation"); several values OR together. On a search index that does not carry this field yet, the filter is named in… */
		pastCompany?: Array<string>;
		/** job titles from the person’s ENDED jobs: the whole title as listed, case and accents ignored ("head of sales" does not find "Head of Sales EMEA"); several values OR together. For the current title use title. On a search index that does not carry this field yet, the filter is named in… */
		pastTitle?: Array<string>;
		/** the department of the person’s current role, as we classify it from the role (not the company department headcounts of a company search). On a search index that does not carry this field yet, the filter is named in unsupportedFilters and not applied. */
		department?: Array<LeadoceanPersonDepartmentInput>;
		/** employer revenue band, USD, lower bound: the figure we hold is the midpoint of the band the company is placed in, not its exact revenue, so set bounds between bands rather than on exact amounts — only records whose value we hold; one with no figure on file is never returned. On a search index… */
		minRevenue?: number;
		/** employer revenue band, USD, upper bound: the figure we hold is the midpoint of the band the company is placed in, not its exact revenue — only records whose value we hold; one with no figure on file is never returned. On a search index that does not carry this field yet, the filter is named in… */
		maxRevenue?: number;
		/** NAICS codes of the employer — any code the company carries, as six-digit codes. On a search index that does not carry this field yet, the filter is named in unsupportedFilters and not applied. */
		naics?: Array<string>;
		/** the ONE NAICS code the employer is filed under; narrower than naics, which matches any listed code. On a search index that does not carry this field yet, the filter is named in unsupportedFilters and not applied. */
		naicsPrimary?: Array<string>;
		/** true = the data source labels one of this person’s numbers as mobile — a label from the source, not verified by us; false = no number labelled mobile. On a search index that does not carry this field yet, the filter is named in unsupportedFilters and not applied. */
		hasMobile?: boolean;
		/** a day, YYYY-MM-DD: only people whose email our verifier confirmed on or after it (the day the verified result was loaded). People without a verified email never match. On a search index that does not carry this field yet, the filter is named in unsupportedFilters and not applied. */
		emailVerifiedSince?: string;
		/** languages the person lists, by English name ("english", "German"), case ignored; any listed language matches. On a search index that does not carry this field yet, the filter is named in unsupportedFilters and not applied. */
		languages?: Array<string>;
		/** a certification by its whole name as listed, case and accents ignored; for words anywhere in a certification use certifications. On a search index that does not carry this field yet, the filter is named in unsupportedFilters and not applied. */
		certificationName?: Array<string>;
		/** the level of any degree the person lists; other = a degree we could not place on this scale (about a quarter of people with a degree). On a search index that does not carry this field yet, the filter is named in unsupportedFilters and not applied. */
		degreeLevel?: Array<LeadoceanDegreeLevelInput>;
		/** number of technologies we detect at the employer, lower bound — only records whose value we hold; one with no figure on file is never returned. On a search index that does not carry this field yet, the filter is named in unsupportedFilters and not applied. */
		minTechCount?: number;
		/** number of technologies we detect at the employer, upper bound — only records whose value we hold; one with no figure on file is never returned. On a search index that does not carry this field yet, the filter is named in unsupportedFilters and not applied. */
		maxTechCount?: number;
		/** holding an email OR a phone — `strict` additionally requires the email to be verified, catch_all_valid or catch_all */
		reachable?: string;
		/** also return counts by seniority, country, industry and company size */
		facets?: boolean;
		/** also count distinct employers inside each facet bucket (an estimate within ~1%); slower on a wide filter, so off by default — meta.distinctCompanies at the top level comes with every filtered count (null with no filter at all) */
		facetCompanies?: boolean;
	};
	'people.enrich': {
		linkedin_url?: string;
		email?: string;
		phone?: string;
		/** The id a people-search row carries at meta.source_ids.person_id — send it back to enrich that exact person without having carried an identifier between the two calls. It is a translation rather than a fourth key: we look the person up by id and then enrich the identifier their own record holds… */
		person_id?: string;
		/** Left out: true when you look the person up by email, false otherwise. No extra record either way. */
		reveal_email?: boolean;
	};
	'people.reverseLookup': {
		email?: string;
		phone?: string;
	};
	'people.search': {
		/** free text over the person: name, title, headline, profile summary, skills, job descriptions, and their company name */
		q?: string;
		/** the same as keywords — the person’s own profile text; kept under this name for clients that adopted it */
		profileKeywords?: Array<string>;
		/** profile keywords to exclude */
		excludeProfileKeywords?: Array<string>;
		/** job title keywords; wrap a value in [brackets] for an exact match */
		title?: Array<string>;
		/** job titles to exclude */
		excludeTitle?: Array<string>;
		/** leave out the people this account marked viewed (POST /v1/people/viewed) in viewedSet; exact for a list up to 20,000, a skip-ahead walk beyond (see meta.excludedViewed, meta.walkCapped) */
		excludeViewed?: boolean;
		/** which viewed list excludeViewed reads, e.g. one per end-client workspace; default "default" */
		viewedSet?: string;
		/** person_ids to leave out of the results, e.g. ones you already showed; max 1,000 */
		excludeIds?: Array<string>;
		/** LeadOcean seniority band (mapped onto job_level upstream) */
		seniority?: Array<LeadoceanSeniorityInput>;
		/** seniority band as the data source defines it */
		jobLevel?: Array<LeadoceanJobLevelInput>;
		/** department or function of the current role */
		jobFunction?: Array<LeadoceanJobFunctionInput>;
		/** where the person is located */
		country?: Array<LeadoceanCountryInput>;
		/** continent the person is in */
		continent?: Array<LeadoceanContinentInput>;
		/** commercial region the person is in */
		salesRegion?: Array<LeadoceanSalesRegionInput>;
		/** city keywords for the person */
		city?: Array<string>;
		/** cities to exclude */
		excludeCity?: Array<string>;
		/** school, degree or year phrases */
		education?: Array<string>;
		/** minimum LinkedIn connections, 0–500 — 0 means no minimum; any value of 1 or more matches only records whose figure we hold */
		minConnections?: number;
		/** company domain the person works at */
		domain?: Array<string>;
		/** company name phrase (all words, adjacent); wrap a value in [brackets] for an exact name match */
		companyName?: Array<string>;
		/** company name phrases to exclude; [brackets] for exact */
		excludeCompanyName?: Array<string>;
		/** company LinkedIn URLs */
		companyLinkedin?: Array<string>;
		/** company industry */
		industry?: Array<LeadoceanIndustryInput>;
		/** industries to exclude */
		excludeIndustry?: Array<LeadoceanIndustryInput>;
		/** legal type of the company */
		companyType?: Array<LeadoceanCompanyTypeInput>;
		/** headcount bracket; coarser and faster than minEmployees/maxEmployees */
		employeeRange?: Array<LeadoceanEmployeeRangeInput>;
		/** company headcount, lower bound — only records whose value we hold; one with no figure on file is never returned */
		minEmployees?: number;
		/** company headcount, upper bound — only records whose value we hold; one with no figure on file is never returned */
		maxEmployees?: number;
		/** year the company was founded — only records whose value we hold; one with no figure on file is never returned */
		minFounded?: number;
		/** latest year the company was founded — only records whose value we hold; one with no figure on file is never returned */
		maxFounded?: number;
		/** minimum company LinkedIn followers — 0 means no minimum; any value of 1 or more matches only records whose figure we hold — applied directly on the person record, which carries this fact about the employer, with no limit on the number of employers; on a search index that does not carry it yet,… */
		minFollowers?: number;
		/** type of the last funding round — applied directly on the person record, which carries this fact about the employer, with no limit on the number of employers; on a search index that does not carry it yet, matched through the employer: applies when the matching companies (after the HQ, size,… */
		fundingType?: Array<LeadoceanFundingTypeInput>;
		/** total funding raised, USD — only records whose value we hold; one with no figure on file is never returned — applied directly on the person record, which carries this fact about the employer, with no limit on the number of employers; on a search index that does not carry it yet, matched through… */
		minFunding?: number;
		/** total funding raised, USD ceiling — only records whose value we hold; one with no figure on file is never returned — applied directly on the person record, which carries this fact about the employer, with no limit on the number of employers; on a search index that does not carry it yet, matched… */
		maxFunding?: number;
		/** funded no earlier than this year — only records whose value we hold; one with no figure on file is never returned — applied directly on the person record, which carries this fact about the employer, with no limit on the number of employers; on a search index that does not carry it yet, matched… */
		minLastFundingYear?: number;
		/** funded no later than this year — only records whose value we hold; one with no figure on file is never returned — applied directly on the person record, which carries this fact about the employer, with no limit on the number of employers; on a search index that does not carry it yet, matched… */
		maxLastFundingYear?: number;
		/** lead investor keywords — applied directly on the person record, which carries this fact about the employer, with no limit on the number of employers; on a search index that does not carry it yet, matched through the employer: applies when the matching companies (after the HQ, size, industry and… */
		investors?: Array<string>;
		/** SIC codes of the employer — applied directly on the person record, which carries this fact about the employer, with no limit on the number of employers; on a search index that does not carry it yet, matched through the employer: applies when the matching companies (after the HQ, size, industry… */
		sic?: Array<string>;
		/** two-digit NAICS sector of the employer as STORED on the person record (a SIC crosswalk from the source): the first-listed sector, held for about half of people, as of the last people build — applies directly, never dropped. It can differ from the company record’s derived… */
		naicsSector?: Array<LeadoceanNaicsSectorInput>;
		/** keywords in the person’s own profile: headline, summary, skills and job descriptions — the PERSON’s text, not the employer’s (for the company’s text search companies, or filter people by industry / companyName). Each value is a phrase whose words must all appear; several values OR together */
		keywords?: Array<string>;
		/** profile keywords to exclude */
		excludeKeywords?: Array<string>;
		/** what the EMPLOYER does, in its own words: each value is a phrase whose words must all appear in the company’s description, specialties, tags or name — or an exact industry label, which then matches every company filed under it; several values OR together. The broad way to ask for "people at… */
		companyKeywords?: Array<string>;
		/** company headquarters country */
		hqCountry?: Array<LeadoceanCountryInput>;
		/** company headquarters city keywords — applied directly on the person record, which carries this fact about the employer, with no limit on the number of employers; on a search index that does not carry it yet, matched through the employer: applies when the matching companies (after the HQ, size,… */
		hqCity?: Array<string>;
		/** company headquarters state or region — a US state, Canadian province, Australian state or German Land also matches its other spellings ("TX" finds "Texas", "Bayern" finds "Bavaria"), at companies in that country only; add hqCountry to pin an ambiguous code such as WA — applied directly on the… */
		hqState?: Array<string>;
		/** continent of the company headquarters */
		hqContinent?: Array<LeadoceanContinentInput>;
		/** commercial region of the company headquarters */
		hqSalesRegion?: Array<LeadoceanSalesRegionInput>;
		/** technologies detected on the company website (own data only) */
		technologies?: Array<string>;
		/** what the detected technology is for, e.g. Analytics or CDN, rather than its name (own data only; covers the ~7.8M crawled companies) */
		technologyCategories?: Array<LeadoceanTechCategoryInput>;
		/** email deliverability (own data only) */
		emailStatus?: Array<LeadoceanEmailStatusInput>;
		/** work or personal email (own data only) */
		emailType?: Array<LeadoceanEmailTypeInput>;
		/** only people with, or without, a known email (own data only) */
		hasEmail?: boolean;
		/** only people with, or without, a known phone number (own data only) */
		hasPhone?: boolean;
		/** at least this many months in the current role, counted from the current role’s start date to today (computed when the request runs); 12 = started a year ago or earlier. About 29% of people have a role start date; the rest never match, whatever the value. */
		minMonthsInRole?: number;
		/** at most this many months in the current role, counted from the current role’s start date to today (computed when the request runs); 6 = started in the last six months ("new in role"). About 29% of people have a role start date; the rest never match, whatever the value. */
		maxMonthsInRole?: number;
		/** skills on the person’s profile, case-insensitive: a skill name as listed, or with a qualifier in brackets after it ("python" finds "Python" and "Python (Programming Language)", not "python scripting"; "java" never finds "javascript"); several values OR together. About 38% of people list skills;… */
		skills?: Array<string>;
		/** skills to exclude, matched as skills is; people with no skills listed are kept */
		excludeSkills?: Array<string>;
		/** certification phrases: a PHRASE match, not an exact certificate name — each value matches when its words appear together and in order in the person’s certifications ("aws certified" also finds "AWS Certified Solutions Architect"); several values OR together. About 7% of people list… */
		certifications?: Array<string>;
		/** the person’s state or region — by name or code: "California" and "CA" both work. A US state, Canadian province, Australian state or German Land also matches its other spellings, for people in that country only; add country to pin an ambiguous code such as WA. About 27% of people have a state;… */
		state?: Array<string>;
		/** person states or regions to exclude, same spellings as state; people with no state are kept */
		excludeState?: Array<string>;
		/** maximum LinkedIn connections, 1–500 (500 means 500 or more); pairs with minConnections — only records whose value we hold; one with no figure on file is never returned */
		maxConnections?: number;
		/** true = only people we classify as decision makers at their company; false = only people we do not */
		decisionMaker?: boolean;
		/** maximum employer LinkedIn followers — only records whose value we hold; one with no figure on file is never returned — applied directly on the person record, which carries this fact about the employer, with no limit on the number of employers; on a search index that does not carry it yet,… */
		maxFollowers?: number;
		/** at most this many people per company, 1–10: the best-ranked matches at each employer. People with no known company are LEFT OUT whenever it is set. A page holds up to `limit` people from limit ÷ maxPerCompany companies (at least one company; a value above limit is cut to limit). meta.total still… */
		maxPerCompany?: number;
		/** person countries to exclude; people with no country are kept */
		excludeCountry?: Array<LeadoceanCountryInput>;
		/** seniority bands to exclude */
		excludeSeniority?: Array<LeadoceanSeniorityInput>;
		/** job levels to exclude */
		excludeJobLevel?: Array<LeadoceanJobLevelInput>;
		/** job functions to exclude */
		excludeJobFunction?: Array<LeadoceanJobFunctionInput>;
		/** company domains to exclude: nobody who works there is returned */
		excludeDomain?: Array<string>;
		/** company legal types to exclude */
		excludeCompanyType?: Array<LeadoceanCompanyTypeInput>;
		/** technologies to exclude: nobody at a company where one was detected is returned (own data only) */
		excludeTechnologies?: Array<string>;
		/** company headquarters countries to exclude */
		excludeHqCountry?: Array<LeadoceanCountryInput>;
		/** company headquarters states or regions to exclude — a US state, Canadian province, Australian state or German Land also matches its other spellings ("TX" finds "Texas", "Bayern" finds "Bavaria"), at companies in that country only; add hqCountry to pin an ambiguous code such as WA — applied… */
		excludeHqState?: Array<string>;
		/** two-digit NAICS sectors of the employer to exclude, as stored on the person record (see naicsSector); people with no sector are kept */
		excludeNaicsSector?: Array<LeadoceanNaicsSectorInput>;
		/** employers from the person’s ENDED jobs, not the current one: the whole company name as listed, case and accents ignored ("acme corp" finds "Acme Corp", not "Acme Corporation"); several values OR together. On a search index that does not carry this field yet, the filter is named in… */
		pastCompany?: Array<string>;
		/** job titles from the person’s ENDED jobs: the whole title as listed, case and accents ignored ("head of sales" does not find "Head of Sales EMEA"); several values OR together. For the current title use title. On a search index that does not carry this field yet, the filter is named in… */
		pastTitle?: Array<string>;
		/** the department of the person’s current role, as we classify it from the role (not the company department headcounts of a company search). On a search index that does not carry this field yet, the filter is named in unsupportedFilters and not applied. */
		department?: Array<LeadoceanPersonDepartmentInput>;
		/** employer revenue band, USD, lower bound: the figure we hold is the midpoint of the band the company is placed in, not its exact revenue, so set bounds between bands rather than on exact amounts — only records whose value we hold; one with no figure on file is never returned. On a search index… */
		minRevenue?: number;
		/** employer revenue band, USD, upper bound: the figure we hold is the midpoint of the band the company is placed in, not its exact revenue — only records whose value we hold; one with no figure on file is never returned. On a search index that does not carry this field yet, the filter is named in… */
		maxRevenue?: number;
		/** NAICS codes of the employer — any code the company carries, as six-digit codes. On a search index that does not carry this field yet, the filter is named in unsupportedFilters and not applied. */
		naics?: Array<string>;
		/** the ONE NAICS code the employer is filed under; narrower than naics, which matches any listed code. On a search index that does not carry this field yet, the filter is named in unsupportedFilters and not applied. */
		naicsPrimary?: Array<string>;
		/** true = the data source labels one of this person’s numbers as mobile — a label from the source, not verified by us; false = no number labelled mobile. On a search index that does not carry this field yet, the filter is named in unsupportedFilters and not applied. */
		hasMobile?: boolean;
		/** a day, YYYY-MM-DD: only people whose email our verifier confirmed on or after it (the day the verified result was loaded). People without a verified email never match. On a search index that does not carry this field yet, the filter is named in unsupportedFilters and not applied. */
		emailVerifiedSince?: string;
		/** languages the person lists, by English name ("english", "German"), case ignored; any listed language matches. On a search index that does not carry this field yet, the filter is named in unsupportedFilters and not applied. */
		languages?: Array<string>;
		/** a certification by its whole name as listed, case and accents ignored; for words anywhere in a certification use certifications. On a search index that does not carry this field yet, the filter is named in unsupportedFilters and not applied. */
		certificationName?: Array<string>;
		/** the level of any degree the person lists; other = a degree we could not place on this scale (about a quarter of people with a degree). On a search index that does not carry this field yet, the filter is named in unsupportedFilters and not applied. */
		degreeLevel?: Array<LeadoceanDegreeLevelInput>;
		/** number of technologies we detect at the employer, lower bound — only records whose value we hold; one with no figure on file is never returned. On a search index that does not carry this field yet, the filter is named in unsupportedFilters and not applied. */
		minTechCount?: number;
		/** number of technologies we detect at the employer, upper bound — only records whose value we hold; one with no figure on file is never returned. On a search index that does not carry this field yet, the filter is named in unsupportedFilters and not applied. */
		maxTechCount?: number;
		/** holding an email OR a phone — `strict` additionally requires the email to be verified, catch_all_valid or catch_all */
		reachable?: string;
		/** opaque, from meta.nextCursor */
		cursor?: string;
		/** records per page, 1–100 (an account enabled for unlimited walks may ask up to 200 on order=stable) */
		limit?: number;
		/** also return counts by seniority, country, industry and company size */
		facets?: boolean;
		/** also count distinct employers inside each facet bucket (an estimate within ~1%); slower on a wide filter, so off by default — meta.distinctCompanies at the top level comes with every filtered count (null with no filter at all) */
		facetCompanies?: boolean;
		/** drop empty and heavy parts of each record (picture block, duplicate lists); default false over REST, true over MCP */
		slim?: boolean;
		/** dotted paths to keep, e.g. profile_data.profile_full_name,meta.source_ids; everything else is omitted */
		fields?: Array<string>;
		/** ranked (default): best matches first. stable: every match in id order (person_id / company_id), unscored, on the index snapshot the first page read — for walking a whole result set. Pass order=stable with every page: a stable cursor only continues a stable walk, and a ranked cursor only a ranked… */
		order?: 'ranked' | 'stable';
	};
	'phones.findByIdentifier': {
		linkedin_url?: string;
		email?: string;
		phone?: string;
		/** The id a people-search row carries at meta.source_ids.person_id — send it back to enrich that exact person without having carried an identifier between the two calls. It is a translation rather than a fourth key: we look the person up by id and then enrich the identifier their own record holds… */
		person_id?: string;
	};
	'phones.list': {
		linkedin_url?: string;
		contact_id?: string;
		person_id?: string;
	};
	'viewedPeople.add': {
		/** person_ids (each row’s person_id) */
		ids: Array<string>;
		set?: string;
	};
	'viewedPeople.getCount': {
		set?: string;
	};
	'viewedPeople.remove': {
		ids?: Array<string>;
		set?: string;
	};
};

export type LeadoceanOperationOutputs = {
	'account.get': {
		success?: boolean | null;
		data?: LeadoceanAccount | null;
	};
	'account.getUsage': {
		success?: boolean | null;
		data?: LeadoceanUsage | null;
	};
	'companies.count': {
		success?: boolean | null;
		data?: {
			total?: number | null;
			totalIsExact?: boolean | null;
			totalWithheld?: Record<string, LeadoceanJsonValue> | null;
			facets?: {
				industry?: Array<{
					value?: string | null;
					count?: number | null;
				}> | null;
				employee_range?: Array<{
					value?: string | null;
					count?: number | null;
				}> | null;
				hq_country?: Array<{
					value?: string | null;
					count?: number | null;
				}> | null;
				hq_state?: Array<{
					value?: string | null;
					count?: number | null;
				}> | null;
				naics_primary?: Array<{
					value?: string | null;
					count?: number | null;
				}> | null;
			} | null;
			facetsNote?: string | null;
		} | null;
		meta?: LeadoceanMeta | null;
	};
	'companies.enrich': {
		success?: boolean | null;
		data?: LeadoceanCompany | null;
		meta?: LeadoceanMeta | null;
	};
	'companies.listPeople': {
		success?: boolean | null;
		data?: Array<LeadoceanPerson> | null;
		meta?: LeadoceanMeta | null;
	};
	'companies.search': {
		success?: boolean | null;
		data?: Array<LeadoceanCompany> | null;
		meta?: LeadoceanMeta | null;
	};
	'coverage.get':
		| {
				success?: boolean | null;
				data?: LeadoceanCoverage | null;
		  }
		| {
				success?: boolean | null;
				data?: null;
				meta?: {
					ready?: boolean | null;
				} | null;
		  };
	'emails.getWork': {
		success?: boolean | null;
		data?: LeadoceanV2Email | null;
	};
	'emails.listPersonal': {
		success?: boolean | null;
		data?: Array<LeadoceanV2PersonalEmail> | null;
	};
	'enums.get': {
		success?: boolean | null;
		data?: LeadoceanEnumValues | null;
	};
	'enums.list': {
		success?: boolean | null;
		data?: LeadoceanEnumIndex | null;
	};
	'exports.cancel': {
		success?: boolean | null;
		data?: LeadoceanExport | null;
	};
	'exports.download': FileOutput;
	'exports.get': {
		success?: boolean | null;
		data?: LeadoceanExport | null;
	};
	'exports.list': {
		success?: boolean | null;
		data?: Array<LeadoceanExport> | null;
		meta?: LeadoceanMeta | null;
	};
	'exports.listColumns': {
		success?: boolean | null;
		data?: {
			columns?: Array<Record<string, LeadoceanJsonValue>> | null;
			defaults?: Record<string, LeadoceanJsonValue> | null;
			ceilings?: Record<string, LeadoceanJsonValue> | null;
		} | null;
	};
	'exports.start': {
		success?: boolean | null;
		data?: LeadoceanExport | null;
	};
	'filters.list': {
		success?: boolean | null;
		data?: LeadoceanFilterContract | null;
	};
	'filters.listCompanies': {
		success?: boolean | null;
		data?: LeadoceanFilterContract | null;
	};
	'filters.listPeople': {
		success?: boolean | null;
		data?: LeadoceanFilterContract | null;
	};
	'filters.suggest': {
		success?: boolean | null;
		data?: {
			name?: string | null;
			q?: string | null;
			country?: Array<string> | null;
			cached?: boolean | null;
			values?: Array<{
				/** What to put in the filter */
				value?: string | null;
				/** A hint to show beside it: the NAICS title, or the company domain */
				label?: string | null;
				/** Records holding the value, where counted */
				count?: number | null;
				/** company_id (company list) */
				id?: string | null;
				country?: string | null;
			}> | null;
		} | null;
	};
	'people.count': {
		success?: boolean | null;
		data?: Array<LeadoceanPerson> | null;
		meta?: LeadoceanMeta | null;
	};
	'people.enrich': {
		success?: boolean | null;
		data?: LeadoceanPerson | null;
		meta?: LeadoceanMeta | null;
	};
	'people.reverseLookup': {
		success?: boolean | null;
		data?: LeadoceanReverseMatch | null;
		meta?: LeadoceanMeta | null;
	};
	'people.search': {
		success?: boolean | null;
		data?: Array<LeadoceanPerson> | null;
		meta?: LeadoceanMeta | null;
	};
	'phones.findByIdentifier': {
		success?: boolean | null;
		data?: LeadoceanPhones | null;
		meta?: LeadoceanMeta | null;
	};
	'phones.list': {
		success?: boolean | null;
		data?: LeadoceanContactPhones | null;
	};
	'viewedPeople.add': {
		success?: boolean | null;
		data?: {
			set?: string | null;
			total?: number | null;
			added?: number | null;
			removed?: number | null;
			sets?: number | null;
			limit?: number | null;
			top?: Array<{
				name?: string | null;
				total?: number | null;
			}> | null;
		} | null;
		meta?: LeadoceanMeta | null;
	};
	'viewedPeople.getCount': {
		success?: boolean | null;
		data?: {
			set?: string | null;
			total?: number | null;
			added?: number | null;
			removed?: number | null;
			sets?: number | null;
			limit?: number | null;
			top?: Array<{
				name?: string | null;
				total?: number | null;
			}> | null;
		} | null;
		meta?: LeadoceanMeta | null;
	};
	'viewedPeople.remove': {
		success?: boolean | null;
		data?: {
			set?: string | null;
			total?: number | null;
			added?: number | null;
			removed?: number | null;
			sets?: number | null;
			limit?: number | null;
			top?: Array<{
				name?: string | null;
				total?: number | null;
			}> | null;
		} | null;
		meta?: LeadoceanMeta | null;
	};
};
