// Generated from BlitzApi's OpenAPI spec (https://docs.blitz-api.ai/api-reference/v2.openapi.json,
// fetched 2026-12-10); blitzapi-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every declared field optional and nullable. Zod preserves additional
// response fields at runtime. Regenerate rather than edit.

export type BlitzApiJsonValue =
	| null
	| boolean
	| number
	| string
	| BlitzApiJsonValue[]
	| { [key: string]: BlitzApiJsonValue | undefined };

export const BLITZAPI_OPERATION_IDS = [
	'account.getKeyInfo',
	'account.listChangelog',
	'companies.enrich',
	'companies.getCountryDistribution',
	'companies.getDepartmentDistribution',
	'companies.match',
	'companies.resolveDomain',
	'companies.resolveLinkedIn',
	'companies.tamByJobs',
	'companies.tamByPeople',
	'feedback.send',
	'jobs.listCompanyJobs',
	'jobs.search',
	'people.enrich',
	'people.findPhone',
	'people.findWorkEmail',
	'people.match',
	'people.resolveEmail',
	'people.resolvePhone',
	'privacy.listOptOuts',
	'search.findCompanies',
	'search.findEmployees',
	'search.findPeople',
	'search.waterfall',
	'utils.getCurrentDate',
] as const;

export type BlitzApiOperationId = (typeof BLITZAPI_OPERATION_IDS)[number];

type CompanyMatchIdentifier =
	| { company_name: string }
	| { company_domain: string }
	| { company_linkedin_url: string };

export type BlitzApiOperationInputs = {
	'account.getKeyInfo': Record<string, never>;
	'account.listChangelog': {
		/** Only return entries from the last N days. Omit for the full history. */
		days?: number;
		/** Maximum number of entries to return. Defaults to 50. */
		limit?: number;
	};
	'companies.enrich': {
		/** LinkedIn page URL of the company. Take it from the `linkedin_url` of a company search result or the `company_linkedin_url` of a person's experience, or copy it from the company's LinkedIn page. */
		company_linkedin_url: string;
	};
	'companies.getCountryDistribution': {
		/** LinkedIn page URL of the company whose employees to count. Take it from the `linkedin_url` of a company search result, or copy it from the company's LinkedIn page. */
		company_linkedin_url: string;
		/** Only count people whose current job at the company started in the last 90 days. A job with no start date is not counted. */
		is_recent_hire?: boolean;
	};
	'companies.getDepartmentDistribution': {
		/** LinkedIn page URL of the company whose employees to count. Take it from the `linkedin_url` of a company search result, or copy it from the company's LinkedIn page. */
		company_linkedin_url: string;
		/** Only count people whose current job at the company started in the last 90 days. A job with no start date is not counted. */
		is_recent_hire?: boolean;
	};
	'companies.match': {
		/** Name of the company. Legal suffixes (Inc, LLC, GmbH, S.L.), accents, punctuation and small typos are tolerated. A domain typed here is read as `company_domain`. */
		company_name?: string;
		/** Web domain of the company. A full URL is reduced to its domain. It is the most reliable field. Alone, the answer is `matched` when one page only is on this domain. With several pages on it, the answer is `ambiguous` and lists the pages of the domain, unless a `location` agrees with the first page. */
		company_domain?: string;
		/** LinkedIn page URL of the company. The match is exact. The `/company/`, `/school/` and `/showcase/` forms of a URL name the same page. */
		company_linkedin_url?: string;
		/** Words looked for in the about text, the industry and the specialties. They tell candidates apart; they never exclude one. */
		keywords?: Array<string>;
		/** City, region or country of the headquarters, such as `Lyon, France`. */
		location?: string;
	} & CompanyMatchIdentifier;
	'companies.resolveDomain': {
		/** Web domain of the company. A full URL is accepted and reduced to its main domain, so `https://www.blitz-api.ai/about` becomes `blitz-api.ai`. */
		domain: string;
	};
	'companies.resolveLinkedIn': {
		/** LinkedIn page URL of the company. Take it from the `linkedin_url` of a company search result or the `company_linkedin_url` of a person's experience, or copy it from the company's LinkedIn page. */
		company_linkedin_url: string;
	};
	'companies.tamByJobs': {
		/** Job-level search criteria */
		job?: {
			/** Keywords matched against the job title only (strict role search). Values match as a keyword search by default; wrap a value in square brackets (`"[Head of Sales]"`) to require an exact, case- and accent-insensitive match. See [Field… */
			title?: {
				/** Phrases to keep. A record matches when it matches at least one phrase. */
				include?: Array<string>;
				/** Phrases to drop. A record is removed when it matches any phrase. */
				exclude?: Array<string>;
			};
			/** Keywords matched against the job description content */
			description?: {
				/** Phrases to keep. A record matches when it matches at least one phrase. */
				include?: Array<string>;
				/** Phrases to drop. A record is removed when it matches any phrase. */
				exclude?: Array<string>;
			};
			/** Broad theme search across title, description, skills, responsibilities, requirements and taxonomies */
			ai_keywords?: {
				/** Phrases to keep. A record matches when it matches at least one phrase. */
				include?: Array<string>;
				/** Phrases to drop. A record is removed when it matches any phrase. */
				exclude?: Array<string>;
			};
			/** The job's professional field or discipline (e.g. Software Engineering, Sales, Finance). A job matches only when its whole field label is the value you send (case- and accent-insensitive). */
			field?: {
				/** Phrases to keep. A record matches when it matches at least one phrase. */
				include?: Array<string>;
				/** Phrases to drop. A record is removed when it matches any phrase. */
				exclude?: Array<string>;
			};
			/** The role's seniority, expressed as bands of required years of experience (0-2, 2-5, 5-10, 10+ years). */
			seniority?: {
				/** Values to keep. A job matches when it has any of the listed values. */
				include?: Array<'0-2' | '2-5' | '5-10' | '10+'>;
				/** Values to drop. A job is removed when it has any of the listed values. */
				exclude?: Array<'0-2' | '2-5' | '5-10' | '10+'>;
			};
			/** The type of employment the job offers (full-time, part-time, contractor, temporary, intern, etc.). */
			employment_type?: {
				/** Values to keep. A job matches when it has any of the listed values. */
				include?: Array<
					| 'FULL_TIME'
					| 'PART_TIME'
					| 'CONTRACTOR'
					| 'TEMPORARY'
					| 'INTERN'
					| 'VOLUNTEER'
					| 'PER_DIEM'
					| 'OTHER'
				>;
				/** Values to drop. A job is removed when it has any of the listed values. */
				exclude?: Array<
					| 'FULL_TIME'
					| 'PART_TIME'
					| 'CONTRACTOR'
					| 'TEMPORARY'
					| 'INTERN'
					| 'VOLUNTEER'
					| 'PER_DIEM'
					| 'OTHER'
				>;
			};
			/** Where the work is performed: on-site, hybrid, or remote. */
			work_arrangement?: {
				/** Values to keep. A job matches when it has any of the listed values. */
				include?: Array<'On-site' | 'Hybrid' | 'Remote OK' | 'Remote Solely'>;
				/** Values to drop. A job is removed when it has any of the listed values. */
				exclude?: Array<'On-site' | 'Hybrid' | 'Remote OK' | 'Remote Solely'>;
			};
			/** Job location (not company HQ). */
			location?: {
				/** Job location city (exact, case/accent-insensitive) */
				city?: {
					/** Phrases to keep. A record matches when it matches at least one phrase. */
					include?: Array<string>;
					/** Phrases to drop. A record is removed when it matches any phrase. */
					exclude?: Array<string>;
				};
				/** Countries of the job location, matched on the country code */
				country_code?: {
					/** Country codes of the job location to keep, such as `FR` or `GB`. Letter case does not matter, and `UK` is read as `GB`. */
					include?: Array<string>;
					/** Country codes of the job location to drop. Letter case does not matter, and `UK` is read as `GB`. */
					exclude?: Array<string>;
				};
			};
			/** Only jobs posted within the last N days */
			date_posted?: {
				/** How many days back to look. For example, 30 keeps the jobs posted in the last 30 days. */
				last_days: number;
			};
			/** Only return companies with at least this many matching jobs (max 25). 0 = unset. */
			min_per_company?: number;
		};
		/** Company search criteria. They apply to the company that posted the job. */
		company?: {
			/** true = only recruitment/staffing agencies, false = exclude confirmed agencies, null/omitted = both */
			is_agency?: boolean | null;
			/** Exact matches on the company's industry. `Unknown` matches a company with no industry on file, and a job with no company: in `include` it is added to the listed industries, in `exclude` it drops them. */
			industry?: {
				/** Industries to keep, as exact LinkedIn labels. `Unknown` also keeps a record with no industry on file. */
				include?: Array<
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
					| 'Airlines and Aviation'
					| 'Airlines/Aviation'
					| 'Air; Water; and Waste Program Management'
					| 'Alternative Dispute Resolution'
					| 'Alternative Fuel Vehicle Manufacturing'
					| 'Alternative Medicine'
					| 'Ambulance Services'
					| 'Amusement Parks and Arcades'
					| 'Animal Feed Manufacturing'
					| 'Animation'
					| 'Animation and Post-production'
					| 'Apparel and Fashion'
					| 'Apparel Manufacturing'
					| 'Appliances; Electrical; and Electronics Manufacturing'
					| 'Architectural and Structural Metal Manufacturing'
					| 'Architecture and Planning'
					| 'Armed Forces'
					| 'Artificial Intelligence'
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
					| 'Book and Periodical Publishing'
					| 'Book Publishing'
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
					| 'Computer Software'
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
					| 'Economic Programs'
					| 'Education'
					| 'Education Administration Programs'
					| 'Education Management'
					| 'E-learning'
					| 'E-Learning Providers'
					| 'Electrical and Electronic Manufacturing'
					| 'Electrical Equipment Manufacturing'
					| 'Electric Lighting Equipment Manufacturing'
					| 'Electric Power Generation'
					| 'Electric Power Transmission; Control; and Distribution'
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
					| 'Food and Beverage Manufacturing'
					| 'Food and Beverage Retail'
					| 'Food and Beverages'
					| 'Food and Beverage Services'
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
					| 'Gambling and Casinos'
					| 'Gambling Facilities and Casinos'
					| 'Geothermal Electric Power Generation'
					| 'Glass; Ceramics and Concrete'
					| 'Glass; Ceramics and Concrete Manufacturing'
					| 'Glass Product Manufacturing'
					| 'Golf Courses and Country Clubs'
					| 'Government Administration'
					| 'Government Relations'
					| 'Government Relations Services'
					| 'Graphic Design'
					| 'Ground Passenger Transportation'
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
					| 'Household and Institutional Furniture Manufacturing'
					| 'Household Appliance Manufacturing'
					| 'Household Services'
					| 'Housing and Community Development'
					| 'Housing Programs'
					| 'Human Resources'
					| 'Human Resources Services'
					| 'HVAC and Refrigeration Equipment Manufacturing'
					| 'Hydroelectric Power Generation'
					| 'Import and Export'
					| 'Individual and Family Services'
					| 'Industrial Automation'
					| 'Industrial Machinery Manufacturing'
					| 'Industry Associations'
					| 'Information Services'
					| 'Information Technology and Services'
					| 'Insurance'
					| 'Insurance Agencies and Brokerages'
					| 'Insurance and Employee Benefit Funds'
					| 'Insurance Carriers'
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
					| 'IT Services and IT Consulting'
					| 'IT System Custom Software Development'
					| 'IT System Data Services'
					| 'IT System Design Services'
					| 'IT System Installation and Disposal'
					| 'IT System Operations and Maintenance'
					| 'IT System Testing and Evaluation'
					| 'IT System Training and Support'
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
					| 'Marketing and Advertising'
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
					| 'Medical Practice'
					| 'Medical Practices'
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
					| 'Nonmetallic Mineral Mining'
					| 'Non-profit Organization Management'
					| 'Non-profit Organizations'
					| 'Nonresidential Building Construction'
					| 'Nuclear Electric Power Generation'
					| 'Nursing Homes and Residential Care Facilities'
					| 'Office Administration'
					| 'Office Furniture and Fixtures Manufacturing'
					| 'Oil and Coal Product Manufacturing'
					| 'Oil and Energy'
					| 'Oil and Gas'
					| 'Oil Extraction'
					| 'Oil; Gas; and Mining'
					| 'Online and Mail Order Retail'
					| 'Online Audio and Video Media'
					| 'Online Media'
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
					| 'Personal and Laundry Services'
					| 'Personal Care Product Manufacturing'
					| 'Personal Care Services'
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
					| 'Plastics and Rubber Product Manufacturing'
					| 'Plastics Manufacturing'
					| 'Political Organization'
					| 'Political Organizations'
					| 'Postal Services'
					| 'Primary and Secondary Education'
					| 'Primary Metal Manufacturing'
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
					| 'Railroad Equipment Manufacturing'
					| 'Railroad Manufacture'
					| 'Rail Transportation'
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
					| 'Sports'
					| 'Sports and Recreation Instruction'
					| 'Sports Teams and Clubs'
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
					| 'Transportation; Logistics; Supply Chain and Storage'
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
					| "Women\\\\'s Handbag Manufacturing"
					| 'Wood Product Manufacturing'
					| 'Writing and Editing'
					| 'Zoos and Botanical Gardens'
					| 'Unknown'
				>;
				/** Industries to drop, as exact LinkedIn labels. `Unknown` drops a record with no industry on file. */
				exclude?: Array<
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
					| 'Airlines and Aviation'
					| 'Airlines/Aviation'
					| 'Air; Water; and Waste Program Management'
					| 'Alternative Dispute Resolution'
					| 'Alternative Fuel Vehicle Manufacturing'
					| 'Alternative Medicine'
					| 'Ambulance Services'
					| 'Amusement Parks and Arcades'
					| 'Animal Feed Manufacturing'
					| 'Animation'
					| 'Animation and Post-production'
					| 'Apparel and Fashion'
					| 'Apparel Manufacturing'
					| 'Appliances; Electrical; and Electronics Manufacturing'
					| 'Architectural and Structural Metal Manufacturing'
					| 'Architecture and Planning'
					| 'Armed Forces'
					| 'Artificial Intelligence'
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
					| 'Book and Periodical Publishing'
					| 'Book Publishing'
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
					| 'Computer Software'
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
					| 'Economic Programs'
					| 'Education'
					| 'Education Administration Programs'
					| 'Education Management'
					| 'E-learning'
					| 'E-Learning Providers'
					| 'Electrical and Electronic Manufacturing'
					| 'Electrical Equipment Manufacturing'
					| 'Electric Lighting Equipment Manufacturing'
					| 'Electric Power Generation'
					| 'Electric Power Transmission; Control; and Distribution'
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
					| 'Food and Beverage Manufacturing'
					| 'Food and Beverage Retail'
					| 'Food and Beverages'
					| 'Food and Beverage Services'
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
					| 'Gambling and Casinos'
					| 'Gambling Facilities and Casinos'
					| 'Geothermal Electric Power Generation'
					| 'Glass; Ceramics and Concrete'
					| 'Glass; Ceramics and Concrete Manufacturing'
					| 'Glass Product Manufacturing'
					| 'Golf Courses and Country Clubs'
					| 'Government Administration'
					| 'Government Relations'
					| 'Government Relations Services'
					| 'Graphic Design'
					| 'Ground Passenger Transportation'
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
					| 'Household and Institutional Furniture Manufacturing'
					| 'Household Appliance Manufacturing'
					| 'Household Services'
					| 'Housing and Community Development'
					| 'Housing Programs'
					| 'Human Resources'
					| 'Human Resources Services'
					| 'HVAC and Refrigeration Equipment Manufacturing'
					| 'Hydroelectric Power Generation'
					| 'Import and Export'
					| 'Individual and Family Services'
					| 'Industrial Automation'
					| 'Industrial Machinery Manufacturing'
					| 'Industry Associations'
					| 'Information Services'
					| 'Information Technology and Services'
					| 'Insurance'
					| 'Insurance Agencies and Brokerages'
					| 'Insurance and Employee Benefit Funds'
					| 'Insurance Carriers'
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
					| 'IT Services and IT Consulting'
					| 'IT System Custom Software Development'
					| 'IT System Data Services'
					| 'IT System Design Services'
					| 'IT System Installation and Disposal'
					| 'IT System Operations and Maintenance'
					| 'IT System Testing and Evaluation'
					| 'IT System Training and Support'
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
					| 'Marketing and Advertising'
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
					| 'Medical Practice'
					| 'Medical Practices'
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
					| 'Nonmetallic Mineral Mining'
					| 'Non-profit Organization Management'
					| 'Non-profit Organizations'
					| 'Nonresidential Building Construction'
					| 'Nuclear Electric Power Generation'
					| 'Nursing Homes and Residential Care Facilities'
					| 'Office Administration'
					| 'Office Furniture and Fixtures Manufacturing'
					| 'Oil and Coal Product Manufacturing'
					| 'Oil and Energy'
					| 'Oil and Gas'
					| 'Oil Extraction'
					| 'Oil; Gas; and Mining'
					| 'Online and Mail Order Retail'
					| 'Online Audio and Video Media'
					| 'Online Media'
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
					| 'Personal and Laundry Services'
					| 'Personal Care Product Manufacturing'
					| 'Personal Care Services'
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
					| 'Plastics and Rubber Product Manufacturing'
					| 'Plastics Manufacturing'
					| 'Political Organization'
					| 'Political Organizations'
					| 'Postal Services'
					| 'Primary and Secondary Education'
					| 'Primary Metal Manufacturing'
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
					| 'Railroad Equipment Manufacturing'
					| 'Railroad Manufacture'
					| 'Rail Transportation'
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
					| 'Sports'
					| 'Sports and Recreation Instruction'
					| 'Sports Teams and Clubs'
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
					| 'Transportation; Logistics; Supply Chain and Storage'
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
					| "Women\\\\'s Handbag Manufacturing"
					| 'Wood Product Manufacturing'
					| 'Writing and Editing'
					| 'Zoos and Botanical Gardens'
					| 'Unknown'
				>;
			};
			/** Range search on the company's headcount. 0 = unset. */
			employee_count?: {
				/** Lowest value to match. 0 means no lower bound. */
				min?: number;
				/** Highest value to match. 0 means no upper bound. */
				max?: number;
			};
			/** Exact matches on the company's size bucket */
			size?: {
				/** Employee-count bands to keep. A company matches when its band is any of the listed ones. */
				include?: Array<
					| '1-10'
					| '11-50'
					| '51-200'
					| '201-500'
					| '501-1000'
					| '1001-5000'
					| '5001-10000'
					| '10001+'
				>;
			};
			/** Keywords matched against the company positioning / firmographic text */
			keywords?: {
				/** Phrases to keep. A record matches when it matches at least one phrase. */
				include?: Array<string>;
				/** Phrases to drop. A record is removed when it matches any phrase. */
				exclude?: Array<string>;
			};
			/** Company headquarters (not job location) */
			hq?: {
				/** Keywords matched against the company HQ city. Values match as a keyword search by default; wrap a value in square brackets (`"[Paris]"`) to require an exact, case- and accent-insensitive match. See [Field normalization](/guide/reference/normalization/filters#exact-match-syntax). */
				city?: {
					/** Phrases to keep. A record matches when it matches at least one phrase. */
					include?: Array<string>;
					/** Phrases to drop. A record is removed when it matches any phrase. */
					exclude?: Array<string>;
				};
				/** Keywords matched against the company HQ state/region. Values match as a keyword search by default; wrap a value in square brackets (`"[California]"`) to require an exact, case- and accent-insensitive match. See [Field normalization](/guide/reference/normalization/filters#exact-match-syntax). */
				state?: {
					/** Phrases to keep. A record matches when it matches at least one phrase. */
					include?: Array<string>;
					/** Phrases to drop. A record is removed when it matches any phrase. */
					exclude?: Array<string>;
				};
				/** Countries of the company headquarters, matched on the country code */
				country_code?: {
					/** Country codes of the company headquarters to keep, such as `FR` or `GB`. Letter case does not matter, and `UK` is read as `GB`. */
					include?: Array<string>;
					/** Country codes of the company headquarters to drop. Letter case does not matter, and `UK` is read as `GB`. */
					exclude?: Array<string>;
				};
			};
			/** Mail provider of the company, from the MX records of its domains. Companies with no MX data are never matched by `include` and `exclude` never drops them, unless you use `any`. */
			mx?: {
				/** Known mail providers, such as `google` or `microsoft`. A company matches when any of its domains uses the provider. `any` stands for every provider: in `include` it keeps companies with MX data, in `exclude` it keeps companies with no MX data. Use `include: ["any"], exclude: ["google"]` for… */
				provider?: {
					/** Mail providers to keep. Use `any` to keep every company that has MX data. */
					include?: Array<
						| 'any'
						| 'google'
						| 'microsoft'
						| 'zoho'
						| 'godaddy'
						| 'proofpoint'
						| 'mimecast'
						| 'barracuda'
						| 'cloudflare'
						| 'ionos'
						| 'hostinger'
						| 'namecheap'
						| 'fastmail'
						| 'proton'
						| 'strato'
						| 'ovh'
						| 'siteground'
						| 'opensrs'
						| 'one_com'
						| 'tencent'
						| 'titan'
						| '20i'
						| 'rackspace'
						| 'alibaba'
						| 'open_xchange'
						| 'infomaniak'
						| 'jimdo'
						| 'netease'
						| 'gandi'
						| 'register_it'
						| 'hetzner'
						| 'yahoo'
						| 'amazon'
						| 'yandex'
						| 'locaweb'
						| 'uol_host'
						| 'fasthosts'
						| 'kinghost'
						| 't_online'
						| 'hostopia'
						| 'united_domains'
						| 'hostpoint'
						| 'mijndomein'
						| 'icloud'
						| 'reg123'
						| 'mailhostbox'
						| 'transip'
						| 'natro'
						| 'names_co_uk'
						| 'intermedia'
						| 'hostnet'
						| 'aruba'
						| 'loopia'
						| 'netcup'
						| 'lolipop'
						| 'simply'
						| 'domeneshop'
						| 'hornetsecurity'
						| 'mailchannels'
						| 'appriver'
						| 'trendmicro'
						| 'spamexperts'
						| 'cisco'
						| 'sophos'
						| 'mesh'
						| 'mailinblack'
					>;
					/** Mail providers to drop. Use `any` to keep only companies that have no MX data. */
					exclude?: Array<
						| 'any'
						| 'google'
						| 'microsoft'
						| 'zoho'
						| 'godaddy'
						| 'proofpoint'
						| 'mimecast'
						| 'barracuda'
						| 'cloudflare'
						| 'ionos'
						| 'hostinger'
						| 'namecheap'
						| 'fastmail'
						| 'proton'
						| 'strato'
						| 'ovh'
						| 'siteground'
						| 'opensrs'
						| 'one_com'
						| 'tencent'
						| 'titan'
						| '20i'
						| 'rackspace'
						| 'alibaba'
						| 'open_xchange'
						| 'infomaniak'
						| 'jimdo'
						| 'netease'
						| 'gandi'
						| 'register_it'
						| 'hetzner'
						| 'yahoo'
						| 'amazon'
						| 'yandex'
						| 'locaweb'
						| 'uol_host'
						| 'fasthosts'
						| 'kinghost'
						| 't_online'
						| 'hostopia'
						| 'united_domains'
						| 'hostpoint'
						| 'mijndomein'
						| 'icloud'
						| 'reg123'
						| 'mailhostbox'
						| 'transip'
						| 'natro'
						| 'names_co_uk'
						| 'intermedia'
						| 'hostnet'
						| 'aruba'
						| 'loopia'
						| 'netcup'
						| 'lolipop'
						| 'simply'
						| 'domeneshop'
						| 'hornetsecurity'
						| 'mailchannels'
						| 'appriver'
						| 'trendmicro'
						| 'spamexperts'
						| 'cisco'
						| 'sophos'
						| 'mesh'
						| 'mailinblack'
					>;
				};
			};
		};
		/** How many results to return in this call: up to 50, or up to the `max_results_per_page` that Get API Key Details gives for this endpoint in `limits`. Each result returned uses one record. */
		max_results?: number;
		/** Paging token. Leave it out for the first page; for the next page, send back the `cursor` of the previous response. A null `cursor` in a response means no more results. */
		cursor?: string | null;
	};
	'companies.tamByPeople': {
		/** Company search criteria */
		company?: {
			/** Exact matches for the LinkedIn URL of the company, to look for people in the company */
			linkedin_url?: Array<string>;
			/** Keywords searched in the company name */
			name?: {
				/** Keywords to keep. A record matches when it has all the words of at least one keyword. */
				include?: Array<string>;
				/** Keywords to drop. A record is removed when it has all the words of any one keyword. */
				exclude?: Array<string>;
			};
			/** Exact matches for the industry search. `Unknown` matches a company with no industry on file, and a person with no company: in `include` it is added to the listed industries, in `exclude` it drops them. */
			industry?: {
				/** Industries to keep, as exact LinkedIn labels. `Unknown` also keeps a record with no industry on file. */
				include?: Array<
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
					| 'Airlines and Aviation'
					| 'Airlines/Aviation'
					| 'Air; Water; and Waste Program Management'
					| 'Alternative Dispute Resolution'
					| 'Alternative Fuel Vehicle Manufacturing'
					| 'Alternative Medicine'
					| 'Ambulance Services'
					| 'Amusement Parks and Arcades'
					| 'Animal Feed Manufacturing'
					| 'Animation'
					| 'Animation and Post-production'
					| 'Apparel and Fashion'
					| 'Apparel Manufacturing'
					| 'Appliances; Electrical; and Electronics Manufacturing'
					| 'Architectural and Structural Metal Manufacturing'
					| 'Architecture and Planning'
					| 'Armed Forces'
					| 'Artificial Intelligence'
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
					| 'Book and Periodical Publishing'
					| 'Book Publishing'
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
					| 'Computer Software'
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
					| 'Economic Programs'
					| 'Education'
					| 'Education Administration Programs'
					| 'Education Management'
					| 'E-learning'
					| 'E-Learning Providers'
					| 'Electrical and Electronic Manufacturing'
					| 'Electrical Equipment Manufacturing'
					| 'Electric Lighting Equipment Manufacturing'
					| 'Electric Power Generation'
					| 'Electric Power Transmission; Control; and Distribution'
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
					| 'Food and Beverage Manufacturing'
					| 'Food and Beverage Retail'
					| 'Food and Beverages'
					| 'Food and Beverage Services'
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
					| 'Gambling and Casinos'
					| 'Gambling Facilities and Casinos'
					| 'Geothermal Electric Power Generation'
					| 'Glass; Ceramics and Concrete'
					| 'Glass; Ceramics and Concrete Manufacturing'
					| 'Glass Product Manufacturing'
					| 'Golf Courses and Country Clubs'
					| 'Government Administration'
					| 'Government Relations'
					| 'Government Relations Services'
					| 'Graphic Design'
					| 'Ground Passenger Transportation'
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
					| 'Household and Institutional Furniture Manufacturing'
					| 'Household Appliance Manufacturing'
					| 'Household Services'
					| 'Housing and Community Development'
					| 'Housing Programs'
					| 'Human Resources'
					| 'Human Resources Services'
					| 'HVAC and Refrigeration Equipment Manufacturing'
					| 'Hydroelectric Power Generation'
					| 'Import and Export'
					| 'Individual and Family Services'
					| 'Industrial Automation'
					| 'Industrial Machinery Manufacturing'
					| 'Industry Associations'
					| 'Information Services'
					| 'Information Technology and Services'
					| 'Insurance'
					| 'Insurance Agencies and Brokerages'
					| 'Insurance and Employee Benefit Funds'
					| 'Insurance Carriers'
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
					| 'IT Services and IT Consulting'
					| 'IT System Custom Software Development'
					| 'IT System Data Services'
					| 'IT System Design Services'
					| 'IT System Installation and Disposal'
					| 'IT System Operations and Maintenance'
					| 'IT System Testing and Evaluation'
					| 'IT System Training and Support'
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
					| 'Marketing and Advertising'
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
					| 'Medical Practice'
					| 'Medical Practices'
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
					| 'Nonmetallic Mineral Mining'
					| 'Non-profit Organization Management'
					| 'Non-profit Organizations'
					| 'Nonresidential Building Construction'
					| 'Nuclear Electric Power Generation'
					| 'Nursing Homes and Residential Care Facilities'
					| 'Office Administration'
					| 'Office Furniture and Fixtures Manufacturing'
					| 'Oil and Coal Product Manufacturing'
					| 'Oil and Energy'
					| 'Oil and Gas'
					| 'Oil Extraction'
					| 'Oil; Gas; and Mining'
					| 'Online and Mail Order Retail'
					| 'Online Audio and Video Media'
					| 'Online Media'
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
					| 'Personal and Laundry Services'
					| 'Personal Care Product Manufacturing'
					| 'Personal Care Services'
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
					| 'Plastics and Rubber Product Manufacturing'
					| 'Plastics Manufacturing'
					| 'Political Organization'
					| 'Political Organizations'
					| 'Postal Services'
					| 'Primary and Secondary Education'
					| 'Primary Metal Manufacturing'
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
					| 'Railroad Equipment Manufacturing'
					| 'Railroad Manufacture'
					| 'Rail Transportation'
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
					| 'Sports'
					| 'Sports and Recreation Instruction'
					| 'Sports Teams and Clubs'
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
					| 'Transportation; Logistics; Supply Chain and Storage'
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
					| "Women\\\\'s Handbag Manufacturing"
					| 'Wood Product Manufacturing'
					| 'Writing and Editing'
					| 'Zoos and Botanical Gardens'
					| 'Unknown'
				>;
				/** Industries to drop, as exact LinkedIn labels. `Unknown` drops a record with no industry on file. */
				exclude?: Array<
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
					| 'Airlines and Aviation'
					| 'Airlines/Aviation'
					| 'Air; Water; and Waste Program Management'
					| 'Alternative Dispute Resolution'
					| 'Alternative Fuel Vehicle Manufacturing'
					| 'Alternative Medicine'
					| 'Ambulance Services'
					| 'Amusement Parks and Arcades'
					| 'Animal Feed Manufacturing'
					| 'Animation'
					| 'Animation and Post-production'
					| 'Apparel and Fashion'
					| 'Apparel Manufacturing'
					| 'Appliances; Electrical; and Electronics Manufacturing'
					| 'Architectural and Structural Metal Manufacturing'
					| 'Architecture and Planning'
					| 'Armed Forces'
					| 'Artificial Intelligence'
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
					| 'Book and Periodical Publishing'
					| 'Book Publishing'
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
					| 'Computer Software'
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
					| 'Economic Programs'
					| 'Education'
					| 'Education Administration Programs'
					| 'Education Management'
					| 'E-learning'
					| 'E-Learning Providers'
					| 'Electrical and Electronic Manufacturing'
					| 'Electrical Equipment Manufacturing'
					| 'Electric Lighting Equipment Manufacturing'
					| 'Electric Power Generation'
					| 'Electric Power Transmission; Control; and Distribution'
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
					| 'Food and Beverage Manufacturing'
					| 'Food and Beverage Retail'
					| 'Food and Beverages'
					| 'Food and Beverage Services'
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
					| 'Gambling and Casinos'
					| 'Gambling Facilities and Casinos'
					| 'Geothermal Electric Power Generation'
					| 'Glass; Ceramics and Concrete'
					| 'Glass; Ceramics and Concrete Manufacturing'
					| 'Glass Product Manufacturing'
					| 'Golf Courses and Country Clubs'
					| 'Government Administration'
					| 'Government Relations'
					| 'Government Relations Services'
					| 'Graphic Design'
					| 'Ground Passenger Transportation'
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
					| 'Household and Institutional Furniture Manufacturing'
					| 'Household Appliance Manufacturing'
					| 'Household Services'
					| 'Housing and Community Development'
					| 'Housing Programs'
					| 'Human Resources'
					| 'Human Resources Services'
					| 'HVAC and Refrigeration Equipment Manufacturing'
					| 'Hydroelectric Power Generation'
					| 'Import and Export'
					| 'Individual and Family Services'
					| 'Industrial Automation'
					| 'Industrial Machinery Manufacturing'
					| 'Industry Associations'
					| 'Information Services'
					| 'Information Technology and Services'
					| 'Insurance'
					| 'Insurance Agencies and Brokerages'
					| 'Insurance and Employee Benefit Funds'
					| 'Insurance Carriers'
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
					| 'IT Services and IT Consulting'
					| 'IT System Custom Software Development'
					| 'IT System Data Services'
					| 'IT System Design Services'
					| 'IT System Installation and Disposal'
					| 'IT System Operations and Maintenance'
					| 'IT System Testing and Evaluation'
					| 'IT System Training and Support'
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
					| 'Marketing and Advertising'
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
					| 'Medical Practice'
					| 'Medical Practices'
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
					| 'Nonmetallic Mineral Mining'
					| 'Non-profit Organization Management'
					| 'Non-profit Organizations'
					| 'Nonresidential Building Construction'
					| 'Nuclear Electric Power Generation'
					| 'Nursing Homes and Residential Care Facilities'
					| 'Office Administration'
					| 'Office Furniture and Fixtures Manufacturing'
					| 'Oil and Coal Product Manufacturing'
					| 'Oil and Energy'
					| 'Oil and Gas'
					| 'Oil Extraction'
					| 'Oil; Gas; and Mining'
					| 'Online and Mail Order Retail'
					| 'Online Audio and Video Media'
					| 'Online Media'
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
					| 'Personal and Laundry Services'
					| 'Personal Care Product Manufacturing'
					| 'Personal Care Services'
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
					| 'Plastics and Rubber Product Manufacturing'
					| 'Plastics Manufacturing'
					| 'Political Organization'
					| 'Political Organizations'
					| 'Postal Services'
					| 'Primary and Secondary Education'
					| 'Primary Metal Manufacturing'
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
					| 'Railroad Equipment Manufacturing'
					| 'Railroad Manufacture'
					| 'Rail Transportation'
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
					| 'Sports'
					| 'Sports and Recreation Instruction'
					| 'Sports Teams and Clubs'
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
					| 'Transportation; Logistics; Supply Chain and Storage'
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
					| "Women\\\\'s Handbag Manufacturing"
					| 'Wood Product Manufacturing'
					| 'Writing and Editing'
					| 'Zoos and Botanical Gardens'
					| 'Unknown'
				>;
			};
			/** Exact matches for the company type search */
			type?: {
				/** Company types to keep. A company matches when its type is any listed value. */
				include?: Array<
					| 'Educational'
					| 'Educational Institution'
					| 'Government Agency'
					| 'Nonprofit'
					| 'Partnership'
					| 'Privately Held'
					| 'Public Company'
					| 'Self-Employed'
					| 'Self-Owned'
					| 'Sole Proprietorship'
				>;
				/** Company types to drop. A company is removed when its type is any listed value. */
				exclude?: Array<
					| 'Educational'
					| 'Educational Institution'
					| 'Government Agency'
					| 'Nonprofit'
					| 'Partnership'
					| 'Privately Held'
					| 'Public Company'
					| 'Self-Employed'
					| 'Self-Owned'
					| 'Sole Proprietorship'
				>;
			};
			/** Exact matches for the employee range search */
			employee_range?: Array<
				| '1-10'
				| '11-50'
				| '51-200'
				| '201-500'
				| '501-1000'
				| '1001-5000'
				| '5001-10000'
				| '10001+'
			>;
			/** Range search on the company's employee count (the `employees_on_linkedin` value returned in results) */
			employee_count?: {
				/** Lowest value to match. 0 means no lower bound. */
				min?: number;
				/** Highest value to match. 0 means no upper bound. */
				max?: number;
			};
			/** Minimum number of LinkedIn followers */
			min_linkedin_followers?: number;
			/** Range search for company revenue (USD). Matches companies whose revenue band overlaps the requested range. 0 = unset. */
			revenue?: {
				/** Lowest value to match. 0 means no lower bound. */
				min?: number;
				/** Highest value to match. 0 means no upper bound. */
				max?: number;
			};
			/** Exact matches for NAICS codes */
			naics_code?: {
				/** NAICS codes to keep. A company matches when its code is any listed code. */
				include?: Array<string>;
				/** NAICS codes to drop. A company is removed when its code is any listed code. */
				exclude?: Array<string>;
			};
			/** Exact matches for SIC codes */
			sic_code?: {
				/** SIC codes to keep. A company matches when its code is any listed code. */
				include?: Array<string>;
				/** SIC codes to drop. A company is removed when its code is any listed code. */
				exclude?: Array<string>;
			};
			/** Mail provider of the company, from the MX records of its domains. Companies with no MX data are never matched by `include` and `exclude` never drops them, unless you use `any`. */
			mx?: {
				/** Known mail providers, such as `google` or `microsoft`. A company matches when any of its domains uses the provider. `any` stands for every provider: in `include` it keeps companies with MX data, in `exclude` it keeps companies with no MX data. Use `include: ["any"], exclude: ["google"]` for… */
				provider?: {
					/** Mail providers to keep. Use `any` to keep every company that has MX data. */
					include?: Array<
						| 'any'
						| 'google'
						| 'microsoft'
						| 'zoho'
						| 'godaddy'
						| 'proofpoint'
						| 'mimecast'
						| 'barracuda'
						| 'cloudflare'
						| 'ionos'
						| 'hostinger'
						| 'namecheap'
						| 'fastmail'
						| 'proton'
						| 'strato'
						| 'ovh'
						| 'siteground'
						| 'opensrs'
						| 'one_com'
						| 'tencent'
						| 'titan'
						| '20i'
						| 'rackspace'
						| 'alibaba'
						| 'open_xchange'
						| 'infomaniak'
						| 'jimdo'
						| 'netease'
						| 'gandi'
						| 'register_it'
						| 'hetzner'
						| 'yahoo'
						| 'amazon'
						| 'yandex'
						| 'locaweb'
						| 'uol_host'
						| 'fasthosts'
						| 'kinghost'
						| 't_online'
						| 'hostopia'
						| 'united_domains'
						| 'hostpoint'
						| 'mijndomein'
						| 'icloud'
						| 'reg123'
						| 'mailhostbox'
						| 'transip'
						| 'natro'
						| 'names_co_uk'
						| 'intermedia'
						| 'hostnet'
						| 'aruba'
						| 'loopia'
						| 'netcup'
						| 'lolipop'
						| 'simply'
						| 'domeneshop'
						| 'hornetsecurity'
						| 'mailchannels'
						| 'appriver'
						| 'trendmicro'
						| 'spamexperts'
						| 'cisco'
						| 'sophos'
						| 'mesh'
						| 'mailinblack'
					>;
					/** Mail providers to drop. Use `any` to keep only companies that have no MX data. */
					exclude?: Array<
						| 'any'
						| 'google'
						| 'microsoft'
						| 'zoho'
						| 'godaddy'
						| 'proofpoint'
						| 'mimecast'
						| 'barracuda'
						| 'cloudflare'
						| 'ionos'
						| 'hostinger'
						| 'namecheap'
						| 'fastmail'
						| 'proton'
						| 'strato'
						| 'ovh'
						| 'siteground'
						| 'opensrs'
						| 'one_com'
						| 'tencent'
						| 'titan'
						| '20i'
						| 'rackspace'
						| 'alibaba'
						| 'open_xchange'
						| 'infomaniak'
						| 'jimdo'
						| 'netease'
						| 'gandi'
						| 'register_it'
						| 'hetzner'
						| 'yahoo'
						| 'amazon'
						| 'yandex'
						| 'locaweb'
						| 'uol_host'
						| 'fasthosts'
						| 'kinghost'
						| 't_online'
						| 'hostopia'
						| 'united_domains'
						| 'hostpoint'
						| 'mijndomein'
						| 'icloud'
						| 'reg123'
						| 'mailhostbox'
						| 'transip'
						| 'natro'
						| 'names_co_uk'
						| 'intermedia'
						| 'hostnet'
						| 'aruba'
						| 'loopia'
						| 'netcup'
						| 'lolipop'
						| 'simply'
						| 'domeneshop'
						| 'hornetsecurity'
						| 'mailchannels'
						| 'appriver'
						| 'trendmicro'
						| 'spamexperts'
						| 'cisco'
						| 'sophos'
						| 'mesh'
						| 'mailinblack'
					>;
				};
			};
			/** Range search for total monthly web traffic (visits). 0 = unset. */
			web_traffic?: {
				/** Lowest value to match. 0 means no lower bound. */
				min?: number;
				/** Highest value to match. 0 means no upper bound. */
				max?: number;
			};
			/** Range search for monthly Google ad spend, as a whole amount per month. The data records no currency. */
			ad_spend?: {
				/** Lowest monthly Google ad spend to match, inclusive. 0 means no lower bound. */
				min?: number;
				/** Highest monthly Google ad spend to match, inclusive. 0 means no upper bound. */
				max?: number;
			};
			/** Range search for total funding amount (USD). 0 = unset. */
			total_funding?: {
				/** Lowest value to match. 0 means no lower bound. */
				min?: number;
				/** Highest value to match. 0 means no upper bound. */
				max?: number;
			};
			/** Range search for the last funding round amount (USD). 0 = unset. */
			last_funding_amount?: {
				/** Lowest value to match. 0 means no lower bound. */
				min?: number;
				/** Highest value to match. 0 means no upper bound. */
				max?: number;
			};
			/** Range search for the year of the last funding round. 0 = unset, otherwise 1800 to 2026. */
			last_funding_year?: {
				/** Lowest value to match. 0 means no lower bound. */
				min?: number;
				/** Highest value to match. 0 means no upper bound. */
				max?: number;
			};
			/** Exact matches for the last funding round type */
			last_funding_type?: {
				/** Funding round types to keep. A company matches when its last round is any listed type. */
				include?: Array<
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
					| 'Post IPO secondary'
				>;
				/** Funding round types to drop. A company is removed when its last round is any listed type. */
				exclude?: Array<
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
					| 'Post IPO secondary'
				>;
			};
			/** Keywords searched in lead investor names */
			lead_investors?: {
				/** Keywords to keep. A record matches when it has all the words of at least one keyword. */
				include?: Array<string>;
				/** Keywords to drop. A record is removed when it has all the words of any one keyword. */
				exclude?: Array<string>;
			};
			/** Keywords searched across the company description, specialties, NAICS/SIC descriptions, and Crunchbase/G2 categories. A phrase matches a company if all its tokens are found within any one of those fields. */
			keywords?: {
				/** Keywords to keep. A record matches when it has all the words of at least one keyword. */
				include?: Array<string>;
				/** Keywords to drop. A record is removed when it has all the words of any one keyword. */
				exclude?: Array<string>;
			};
			/** Range search for the year the company was founded */
			founded_year?: {
				/** Lowest value to match. 0 means no lower bound. */
				min?: number;
				/** Highest value to match. 0 means no upper bound. */
				max?: number;
			};
			/** Location of the headquarters of the company */
			hq?: {
				/** Keywords searched to find the headquarters city of the company */
				city?: {
					/** Keywords to keep. A record matches when it has all the words of at least one keyword. */
					include?: Array<string>;
					/** Keywords to drop. A record is removed when it has all the words of any one keyword. */
					exclude?: Array<string>;
				};
				/** Keywords searched to find the headquarters state/province of the company */
				state?: {
					/** Keywords to keep. A record matches when it has all the words of at least one keyword. */
					include?: Array<string>;
					/** Keywords to drop. A record is removed when it has all the words of any one keyword. */
					exclude?: Array<string>;
				};
				/** Countries of the headquarters of the company, matched on the country code. A plain list is still accepted and is read as `include`. */
				country_code?:
					| {
							/** Two-letter ISO 3166-1 country codes of the headquarters to keep, such as `FR` or `GB`. Letter case does not matter, and `UK` is read as `GB`. A company with no country on file never matches. `WORLD` means every country. */
							include?: Array<string>;
							/** Two-letter ISO 3166-1 country codes of the headquarters to drop. Letter case does not matter, and `UK` is read as `GB`. A company with no country on file is never dropped. */
							exclude?: Array<string>;
					  }
					| Array<string>;
				/** Continents of the headquarters of the company. A plain list is still accepted and is read as `include`. */
				continent?:
					| {
							/** Continents of the headquarters to keep. A company matches when its headquarters is on any of them. */
							include?: Array<
								| 'Africa'
								| 'Antarctica'
								| 'Asia'
								| 'Europe'
								| 'North America'
								| 'Oceania'
								| 'South America'
							>;
							/** Continents of the headquarters to drop. A company is removed when its headquarters is on any of them. A company with no continent on file is never dropped. */
							exclude?: Array<
								| 'Africa'
								| 'Antarctica'
								| 'Asia'
								| 'Europe'
								| 'North America'
								| 'Oceania'
								| 'South America'
							>;
					  }
					| Array<
							| 'Africa'
							| 'Antarctica'
							| 'Asia'
							| 'Europe'
							| 'North America'
							| 'Oceania'
							| 'South America'
					  >;
				/** Sales regions of the headquarters of the company. A plain list is still accepted and is read as `include`. */
				sales_region?:
					| {
							/** Sales regions of the headquarters to keep. A company matches when its headquarters is in any of them. `NORAM` is North America, `LATAM` Latin America, `EMEA` Europe, Middle East and Africa, `APAC` Asia-Pacific. */
							include?: Array<'NORAM' | 'LATAM' | 'EMEA' | 'APAC'>;
							/** Sales regions of the headquarters to drop. A company is removed when its headquarters is in any of them. A company with no sales region on file is never dropped. */
							exclude?: Array<'NORAM' | 'LATAM' | 'EMEA' | 'APAC'>;
					  }
					| Array<'NORAM' | 'LATAM' | 'EMEA' | 'APAC'>;
			};
		};
		/** People search criteria for company matching */
		people?: {
			/** Exact matches for the LinkedIn URL of the person, to find specific people */
			linkedin_url?: Array<string>;
			/** Find at least one person with the given job title in the company. Values match as a keyword search by default; wrap a value in square brackets (`"[CEO]"`) to require an exact, case- and accent-insensitive match. See [Field normalization](/guide/reference/normalization/filters#exact-match-syntax). */
			job_title?: {
				/** Whether to include the LinkedIn headline in the job_title search */
				include_linkedin_headline?: boolean;
				/** Job titles to look for. A person matches when a job title has all the words of at least one phrase. Put a phrase in square brackets, such as `[Head of Sales]`, to match the whole title exactly, ignoring case and accents. */
				include?: Array<string>;
				/** Job titles to drop. A person is removed when a job title matches any phrase. Square brackets work as in `include`. */
				exclude?: Array<string>;
			};
			/** Find at least one person whose job description matches. It applies to the same job as the job title and company filters. Only the first 10,000 characters of a description are searched. */
			job_description?: {
				/** Phrases to match against the job description. Every word of a phrase must appear in the description, in any order. Multiple phrases are OR-ed. Unlike job_title, [brackets] give no exact match: [Sales] is searched as Sales. */
				include?: Array<string>;
				/** Phrases to exclude from the job description. Every word of a phrase must appear for the job to be excluded. A job with no description is never excluded. */
				exclude?: Array<string>;
			};
			/** Exact matches for the job function search */
			job_function?: Array<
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
				| 'Writing/Editing'
			>;
			/** Exact matches for the job level search */
			job_level?: Array<
				'C-Team' | 'Director' | 'Manager' | 'Other' | 'Staff' | 'VP'
			>;
			/** Minimum number of LinkedIn connections to find */
			min_connections?: number;
			/** Only people with a job that started in the last 90 days. The job must also match the other job and company filters. A job with no start date never matches. */
			is_recent_hire?: boolean;
			/** Location of the people to find */
			location?: {
				/** Keywords searched to find the city where the person is based */
				city?: {
					/** Keywords to keep. A record matches when it has all the words of at least one keyword. */
					include?: Array<string>;
					/** Keywords to drop. A record is removed when it has all the words of any one keyword. */
					exclude?: Array<string>;
				};
				/** Countries where the people live, matched on the country code. A plain list is still accepted and is read as `include`. */
				country_code?:
					| {
							/** Two-letter ISO 3166-1 country codes of the people to keep, such as `FR` or `GB`. Letter case does not matter, and `UK` is read as `GB`. A person with no country on file never matches. `WORLD` means every country. */
							include?: Array<string>;
							/** Two-letter ISO 3166-1 country codes of the people to drop. Letter case does not matter, and `UK` is read as `GB`. A person with no country on file is never dropped. */
							exclude?: Array<string>;
					  }
					| Array<string>;
				/** Continents where the people live. A plain list is still accepted and is read as `include`. */
				continent?:
					| {
							/** Continents where the people live. A person matches when their location is on any of them. */
							include?: Array<
								| 'Africa'
								| 'Antarctica'
								| 'Asia'
								| 'Europe'
								| 'North America'
								| 'Oceania'
								| 'South America'
							>;
							/** Continents to drop. A person is removed when their location is on any of them. A person with no continent on file is never dropped. */
							exclude?: Array<
								| 'Africa'
								| 'Antarctica'
								| 'Asia'
								| 'Europe'
								| 'North America'
								| 'Oceania'
								| 'South America'
							>;
					  }
					| Array<
							| 'Africa'
							| 'Antarctica'
							| 'Asia'
							| 'Europe'
							| 'North America'
							| 'Oceania'
							| 'South America'
					  >;
				/** Sales regions where the people live. A plain list is still accepted and is read as `include`. */
				sales_region?:
					| {
							/** Sales regions where the people live. A person matches when their location is in any of them. `NORAM` is North America, `LATAM` Latin America, `EMEA` Europe, Middle East and Africa, `APAC` Asia-Pacific. */
							include?: Array<'NORAM' | 'LATAM' | 'EMEA' | 'APAC'>;
							/** Sales regions to drop. A person is removed when their location is in any of them. A person with no sales region on file is never dropped. */
							exclude?: Array<'NORAM' | 'LATAM' | 'EMEA' | 'APAC'>;
					  }
					| Array<'NORAM' | 'LATAM' | 'EMEA' | 'APAC'>;
			};
			/** Education filter for the person. Phrases are matched against each education entry independently: tokens within a phrase must co-occur inside a single entry (school, degree, dates), so a phrase like "Stanford 2025" matches a person who studied at Stanford ending in 2025, not someone with separate… */
			education?: {
				/** Phrases matched against education entries. Tokens must co-occur within a single entry, so wrap the year in the phrase (e.g. "Stanford 2025") to correlate school and year. Token order is not significant ("Stanford CS" matches "CS Stanford"). Multiple phrases are OR-ed. */
				include?: Array<string>;
				/** Phrases excluded from education entries: any person with an entry matching one of these phrases is filtered out. */
				exclude?: Array<string>;
				/** Range search for the year an education entry started. 0 = unset. Applies to the same entry as include; an entry with no start year never matches a bound. */
				start_year?: {
					/** Lowest value to match. 0 means no lower bound. */
					min?: number;
					/** Highest value to match. 0 means no upper bound. */
					max?: number;
				};
				/** Range search for the year an education entry ended (graduation year). 0 = unset. Applies to the same entry as include; an entry with no end year never matches a bound. */
				end_year?: {
					/** Lowest value to match. 0 means no lower bound. */
					min?: number;
					/** Highest value to match. 0 means no upper bound. */
					max?: number;
				};
			};
			/** Only return companies with at least this many matching employees (max 25). 0 = unset. */
			min_per_company?: number;
		};
		/** How many results to return in this call: up to 50, or up to the `max_results_per_page` that Get API Key Details gives for this endpoint in `limits`. Each result returned uses one record. */
		max_results?: number;
		/** Paging token. Leave it out for the first page; for the next page, send back the `cursor` of the previous response. A null `cursor` in a response means no more results. */
		cursor?: string | null;
	};
	'feedback.send': {
		/** One-line summary of the feedback. */
		subject: string;
		/** The feedback itself, as free text: what went wrong, what is missing, or what worked well. Write it so that someone who does not know your context can understand it. When it is about a request, include the endpoint, the request id from `fair_usage.request_id`, and what you expected. */
		message: string;
		/** Email address where the Blitz team can reach the person who gives the feedback. Ask that person for it; do not guess it. */
		contact: string;
	};
	'jobs.listCompanyJobs': {
		/** LinkedIn company URL. Results are scoped to this single company. */
		company_linkedin_url: string;
		/** Job-level search criteria */
		job?: {
			/** Keywords matched against the job title only (strict role search). Values match as a keyword search by default; wrap a value in square brackets (`"[Head of Sales]"`) to require an exact, case- and accent-insensitive match. See [Field… */
			title?: {
				/** Phrases to keep. A record matches when it matches at least one phrase. */
				include?: Array<string>;
				/** Phrases to drop. A record is removed when it matches any phrase. */
				exclude?: Array<string>;
			};
			/** Keywords matched against the job description content */
			description?: {
				/** Phrases to keep. A record matches when it matches at least one phrase. */
				include?: Array<string>;
				/** Phrases to drop. A record is removed when it matches any phrase. */
				exclude?: Array<string>;
			};
			/** Broad theme search across title, description, skills, responsibilities, requirements and taxonomies */
			ai_keywords?: {
				/** Phrases to keep. A record matches when it matches at least one phrase. */
				include?: Array<string>;
				/** Phrases to drop. A record is removed when it matches any phrase. */
				exclude?: Array<string>;
			};
			/** The job's professional field or discipline (e.g. Software Engineering, Sales, Finance). A job matches only when its whole field label is the value you send (case- and accent-insensitive). */
			field?: {
				/** Phrases to keep. A record matches when it matches at least one phrase. */
				include?: Array<string>;
				/** Phrases to drop. A record is removed when it matches any phrase. */
				exclude?: Array<string>;
			};
			/** The role's seniority, expressed as bands of required years of experience (0-2, 2-5, 5-10, 10+ years). */
			seniority?: {
				/** Values to keep. A job matches when it has any of the listed values. */
				include?: Array<'0-2' | '2-5' | '5-10' | '10+'>;
				/** Values to drop. A job is removed when it has any of the listed values. */
				exclude?: Array<'0-2' | '2-5' | '5-10' | '10+'>;
			};
			/** The type of employment the job offers (full-time, part-time, contractor, temporary, intern, etc.). */
			employment_type?: {
				/** Values to keep. A job matches when it has any of the listed values. */
				include?: Array<
					| 'FULL_TIME'
					| 'PART_TIME'
					| 'CONTRACTOR'
					| 'TEMPORARY'
					| 'INTERN'
					| 'VOLUNTEER'
					| 'PER_DIEM'
					| 'OTHER'
				>;
				/** Values to drop. A job is removed when it has any of the listed values. */
				exclude?: Array<
					| 'FULL_TIME'
					| 'PART_TIME'
					| 'CONTRACTOR'
					| 'TEMPORARY'
					| 'INTERN'
					| 'VOLUNTEER'
					| 'PER_DIEM'
					| 'OTHER'
				>;
			};
			/** Where the work is performed: on-site, hybrid, or remote. */
			work_arrangement?: {
				/** Values to keep. A job matches when it has any of the listed values. */
				include?: Array<'On-site' | 'Hybrid' | 'Remote OK' | 'Remote Solely'>;
				/** Values to drop. A job is removed when it has any of the listed values. */
				exclude?: Array<'On-site' | 'Hybrid' | 'Remote OK' | 'Remote Solely'>;
			};
			/** Job location (not company HQ). */
			location?: {
				/** Job location city (exact, case/accent-insensitive) */
				city?: {
					/** Phrases to keep. A record matches when it matches at least one phrase. */
					include?: Array<string>;
					/** Phrases to drop. A record is removed when it matches any phrase. */
					exclude?: Array<string>;
				};
				/** Countries of the job location, matched on the country code */
				country_code?: {
					/** Country codes of the job location to keep, such as `FR` or `GB`. Letter case does not matter, and `UK` is read as `GB`. */
					include?: Array<string>;
					/** Country codes of the job location to drop. Letter case does not matter, and `UK` is read as `GB`. */
					exclude?: Array<string>;
				};
			};
			/** Only jobs posted within the last N days */
			date_posted?: {
				/** How many days back to look. For example, 30 keeps the jobs posted in the last 30 days. */
				last_days: number;
			};
		};
		/** How many results to return in this call: up to 50, or up to the `max_results_per_page` that Get API Key Details gives for this endpoint in `limits`. Each result returned uses one record. */
		max_results?: number;
		/** Paging token. Leave it out for the first page; for the next page, send back the `cursor` of the previous response. A null `cursor` in a response means no more results. */
		cursor?: string | null;
	};
	'jobs.search': {
		/** Job-level search criteria */
		job?: {
			/** Keywords matched against the job title only (strict role search). Values match as a keyword search by default; wrap a value in square brackets (`"[Head of Sales]"`) to require an exact, case- and accent-insensitive match. See [Field… */
			title?: {
				/** Phrases to keep. A record matches when it matches at least one phrase. */
				include?: Array<string>;
				/** Phrases to drop. A record is removed when it matches any phrase. */
				exclude?: Array<string>;
			};
			/** Keywords matched against the job description content */
			description?: {
				/** Phrases to keep. A record matches when it matches at least one phrase. */
				include?: Array<string>;
				/** Phrases to drop. A record is removed when it matches any phrase. */
				exclude?: Array<string>;
			};
			/** Broad theme search across title, description, skills, responsibilities, requirements and taxonomies */
			ai_keywords?: {
				/** Phrases to keep. A record matches when it matches at least one phrase. */
				include?: Array<string>;
				/** Phrases to drop. A record is removed when it matches any phrase. */
				exclude?: Array<string>;
			};
			/** The job's professional field or discipline (e.g. Software Engineering, Sales, Finance). A job matches only when its whole field label is the value you send (case- and accent-insensitive). */
			field?: {
				/** Phrases to keep. A record matches when it matches at least one phrase. */
				include?: Array<string>;
				/** Phrases to drop. A record is removed when it matches any phrase. */
				exclude?: Array<string>;
			};
			/** The role's seniority, expressed as bands of required years of experience (0-2, 2-5, 5-10, 10+ years). */
			seniority?: {
				/** Values to keep. A job matches when it has any of the listed values. */
				include?: Array<'0-2' | '2-5' | '5-10' | '10+'>;
				/** Values to drop. A job is removed when it has any of the listed values. */
				exclude?: Array<'0-2' | '2-5' | '5-10' | '10+'>;
			};
			/** The type of employment the job offers (full-time, part-time, contractor, temporary, intern, etc.). */
			employment_type?: {
				/** Values to keep. A job matches when it has any of the listed values. */
				include?: Array<
					| 'FULL_TIME'
					| 'PART_TIME'
					| 'CONTRACTOR'
					| 'TEMPORARY'
					| 'INTERN'
					| 'VOLUNTEER'
					| 'PER_DIEM'
					| 'OTHER'
				>;
				/** Values to drop. A job is removed when it has any of the listed values. */
				exclude?: Array<
					| 'FULL_TIME'
					| 'PART_TIME'
					| 'CONTRACTOR'
					| 'TEMPORARY'
					| 'INTERN'
					| 'VOLUNTEER'
					| 'PER_DIEM'
					| 'OTHER'
				>;
			};
			/** Where the work is performed: on-site, hybrid, or remote. */
			work_arrangement?: {
				/** Values to keep. A job matches when it has any of the listed values. */
				include?: Array<'On-site' | 'Hybrid' | 'Remote OK' | 'Remote Solely'>;
				/** Values to drop. A job is removed when it has any of the listed values. */
				exclude?: Array<'On-site' | 'Hybrid' | 'Remote OK' | 'Remote Solely'>;
			};
			/** Job location (not company HQ). */
			location?: {
				/** Job location city (exact, case/accent-insensitive) */
				city?: {
					/** Phrases to keep. A record matches when it matches at least one phrase. */
					include?: Array<string>;
					/** Phrases to drop. A record is removed when it matches any phrase. */
					exclude?: Array<string>;
				};
				/** Countries of the job location, matched on the country code */
				country_code?: {
					/** Country codes of the job location to keep, such as `FR` or `GB`. Letter case does not matter, and `UK` is read as `GB`. */
					include?: Array<string>;
					/** Country codes of the job location to drop. Letter case does not matter, and `UK` is read as `GB`. */
					exclude?: Array<string>;
				};
			};
			/** Only jobs posted within the last N days */
			date_posted?: {
				/** How many days back to look. For example, 30 keeps the jobs posted in the last 30 days. */
				last_days: number;
			};
		};
		/** Company search criteria. They apply to the company that posted the job. */
		company?: {
			/** true = only recruitment/staffing agencies, false = exclude confirmed agencies, null/omitted = both */
			is_agency?: boolean | null;
			/** Exact matches on the company's industry. `Unknown` matches a company with no industry on file, and a job with no company: in `include` it is added to the listed industries, in `exclude` it drops them. */
			industry?: {
				/** Industries to keep, as exact LinkedIn labels. `Unknown` also keeps a record with no industry on file. */
				include?: Array<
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
					| 'Airlines and Aviation'
					| 'Airlines/Aviation'
					| 'Air; Water; and Waste Program Management'
					| 'Alternative Dispute Resolution'
					| 'Alternative Fuel Vehicle Manufacturing'
					| 'Alternative Medicine'
					| 'Ambulance Services'
					| 'Amusement Parks and Arcades'
					| 'Animal Feed Manufacturing'
					| 'Animation'
					| 'Animation and Post-production'
					| 'Apparel and Fashion'
					| 'Apparel Manufacturing'
					| 'Appliances; Electrical; and Electronics Manufacturing'
					| 'Architectural and Structural Metal Manufacturing'
					| 'Architecture and Planning'
					| 'Armed Forces'
					| 'Artificial Intelligence'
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
					| 'Book and Periodical Publishing'
					| 'Book Publishing'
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
					| 'Computer Software'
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
					| 'Economic Programs'
					| 'Education'
					| 'Education Administration Programs'
					| 'Education Management'
					| 'E-learning'
					| 'E-Learning Providers'
					| 'Electrical and Electronic Manufacturing'
					| 'Electrical Equipment Manufacturing'
					| 'Electric Lighting Equipment Manufacturing'
					| 'Electric Power Generation'
					| 'Electric Power Transmission; Control; and Distribution'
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
					| 'Food and Beverage Manufacturing'
					| 'Food and Beverage Retail'
					| 'Food and Beverages'
					| 'Food and Beverage Services'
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
					| 'Gambling and Casinos'
					| 'Gambling Facilities and Casinos'
					| 'Geothermal Electric Power Generation'
					| 'Glass; Ceramics and Concrete'
					| 'Glass; Ceramics and Concrete Manufacturing'
					| 'Glass Product Manufacturing'
					| 'Golf Courses and Country Clubs'
					| 'Government Administration'
					| 'Government Relations'
					| 'Government Relations Services'
					| 'Graphic Design'
					| 'Ground Passenger Transportation'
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
					| 'Household and Institutional Furniture Manufacturing'
					| 'Household Appliance Manufacturing'
					| 'Household Services'
					| 'Housing and Community Development'
					| 'Housing Programs'
					| 'Human Resources'
					| 'Human Resources Services'
					| 'HVAC and Refrigeration Equipment Manufacturing'
					| 'Hydroelectric Power Generation'
					| 'Import and Export'
					| 'Individual and Family Services'
					| 'Industrial Automation'
					| 'Industrial Machinery Manufacturing'
					| 'Industry Associations'
					| 'Information Services'
					| 'Information Technology and Services'
					| 'Insurance'
					| 'Insurance Agencies and Brokerages'
					| 'Insurance and Employee Benefit Funds'
					| 'Insurance Carriers'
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
					| 'IT Services and IT Consulting'
					| 'IT System Custom Software Development'
					| 'IT System Data Services'
					| 'IT System Design Services'
					| 'IT System Installation and Disposal'
					| 'IT System Operations and Maintenance'
					| 'IT System Testing and Evaluation'
					| 'IT System Training and Support'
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
					| 'Marketing and Advertising'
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
					| 'Medical Practice'
					| 'Medical Practices'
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
					| 'Nonmetallic Mineral Mining'
					| 'Non-profit Organization Management'
					| 'Non-profit Organizations'
					| 'Nonresidential Building Construction'
					| 'Nuclear Electric Power Generation'
					| 'Nursing Homes and Residential Care Facilities'
					| 'Office Administration'
					| 'Office Furniture and Fixtures Manufacturing'
					| 'Oil and Coal Product Manufacturing'
					| 'Oil and Energy'
					| 'Oil and Gas'
					| 'Oil Extraction'
					| 'Oil; Gas; and Mining'
					| 'Online and Mail Order Retail'
					| 'Online Audio and Video Media'
					| 'Online Media'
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
					| 'Personal and Laundry Services'
					| 'Personal Care Product Manufacturing'
					| 'Personal Care Services'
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
					| 'Plastics and Rubber Product Manufacturing'
					| 'Plastics Manufacturing'
					| 'Political Organization'
					| 'Political Organizations'
					| 'Postal Services'
					| 'Primary and Secondary Education'
					| 'Primary Metal Manufacturing'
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
					| 'Railroad Equipment Manufacturing'
					| 'Railroad Manufacture'
					| 'Rail Transportation'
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
					| 'Sports'
					| 'Sports and Recreation Instruction'
					| 'Sports Teams and Clubs'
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
					| 'Transportation; Logistics; Supply Chain and Storage'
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
					| "Women\\\\'s Handbag Manufacturing"
					| 'Wood Product Manufacturing'
					| 'Writing and Editing'
					| 'Zoos and Botanical Gardens'
					| 'Unknown'
				>;
				/** Industries to drop, as exact LinkedIn labels. `Unknown` drops a record with no industry on file. */
				exclude?: Array<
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
					| 'Airlines and Aviation'
					| 'Airlines/Aviation'
					| 'Air; Water; and Waste Program Management'
					| 'Alternative Dispute Resolution'
					| 'Alternative Fuel Vehicle Manufacturing'
					| 'Alternative Medicine'
					| 'Ambulance Services'
					| 'Amusement Parks and Arcades'
					| 'Animal Feed Manufacturing'
					| 'Animation'
					| 'Animation and Post-production'
					| 'Apparel and Fashion'
					| 'Apparel Manufacturing'
					| 'Appliances; Electrical; and Electronics Manufacturing'
					| 'Architectural and Structural Metal Manufacturing'
					| 'Architecture and Planning'
					| 'Armed Forces'
					| 'Artificial Intelligence'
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
					| 'Book and Periodical Publishing'
					| 'Book Publishing'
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
					| 'Computer Software'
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
					| 'Economic Programs'
					| 'Education'
					| 'Education Administration Programs'
					| 'Education Management'
					| 'E-learning'
					| 'E-Learning Providers'
					| 'Electrical and Electronic Manufacturing'
					| 'Electrical Equipment Manufacturing'
					| 'Electric Lighting Equipment Manufacturing'
					| 'Electric Power Generation'
					| 'Electric Power Transmission; Control; and Distribution'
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
					| 'Food and Beverage Manufacturing'
					| 'Food and Beverage Retail'
					| 'Food and Beverages'
					| 'Food and Beverage Services'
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
					| 'Gambling and Casinos'
					| 'Gambling Facilities and Casinos'
					| 'Geothermal Electric Power Generation'
					| 'Glass; Ceramics and Concrete'
					| 'Glass; Ceramics and Concrete Manufacturing'
					| 'Glass Product Manufacturing'
					| 'Golf Courses and Country Clubs'
					| 'Government Administration'
					| 'Government Relations'
					| 'Government Relations Services'
					| 'Graphic Design'
					| 'Ground Passenger Transportation'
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
					| 'Household and Institutional Furniture Manufacturing'
					| 'Household Appliance Manufacturing'
					| 'Household Services'
					| 'Housing and Community Development'
					| 'Housing Programs'
					| 'Human Resources'
					| 'Human Resources Services'
					| 'HVAC and Refrigeration Equipment Manufacturing'
					| 'Hydroelectric Power Generation'
					| 'Import and Export'
					| 'Individual and Family Services'
					| 'Industrial Automation'
					| 'Industrial Machinery Manufacturing'
					| 'Industry Associations'
					| 'Information Services'
					| 'Information Technology and Services'
					| 'Insurance'
					| 'Insurance Agencies and Brokerages'
					| 'Insurance and Employee Benefit Funds'
					| 'Insurance Carriers'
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
					| 'IT Services and IT Consulting'
					| 'IT System Custom Software Development'
					| 'IT System Data Services'
					| 'IT System Design Services'
					| 'IT System Installation and Disposal'
					| 'IT System Operations and Maintenance'
					| 'IT System Testing and Evaluation'
					| 'IT System Training and Support'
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
					| 'Marketing and Advertising'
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
					| 'Medical Practice'
					| 'Medical Practices'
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
					| 'Nonmetallic Mineral Mining'
					| 'Non-profit Organization Management'
					| 'Non-profit Organizations'
					| 'Nonresidential Building Construction'
					| 'Nuclear Electric Power Generation'
					| 'Nursing Homes and Residential Care Facilities'
					| 'Office Administration'
					| 'Office Furniture and Fixtures Manufacturing'
					| 'Oil and Coal Product Manufacturing'
					| 'Oil and Energy'
					| 'Oil and Gas'
					| 'Oil Extraction'
					| 'Oil; Gas; and Mining'
					| 'Online and Mail Order Retail'
					| 'Online Audio and Video Media'
					| 'Online Media'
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
					| 'Personal and Laundry Services'
					| 'Personal Care Product Manufacturing'
					| 'Personal Care Services'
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
					| 'Plastics and Rubber Product Manufacturing'
					| 'Plastics Manufacturing'
					| 'Political Organization'
					| 'Political Organizations'
					| 'Postal Services'
					| 'Primary and Secondary Education'
					| 'Primary Metal Manufacturing'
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
					| 'Railroad Equipment Manufacturing'
					| 'Railroad Manufacture'
					| 'Rail Transportation'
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
					| 'Sports'
					| 'Sports and Recreation Instruction'
					| 'Sports Teams and Clubs'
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
					| 'Transportation; Logistics; Supply Chain and Storage'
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
					| "Women\\\\'s Handbag Manufacturing"
					| 'Wood Product Manufacturing'
					| 'Writing and Editing'
					| 'Zoos and Botanical Gardens'
					| 'Unknown'
				>;
			};
			/** Range search on the company's headcount. 0 = unset. */
			employee_count?: {
				/** Lowest value to match. 0 means no lower bound. */
				min?: number;
				/** Highest value to match. 0 means no upper bound. */
				max?: number;
			};
			/** Exact matches on the company's size bucket */
			size?: {
				/** Employee-count bands to keep. A company matches when its band is any of the listed ones. */
				include?: Array<
					| '1-10'
					| '11-50'
					| '51-200'
					| '201-500'
					| '501-1000'
					| '1001-5000'
					| '5001-10000'
					| '10001+'
				>;
			};
			/** Keywords matched against the company positioning / firmographic text */
			keywords?: {
				/** Phrases to keep. A record matches when it matches at least one phrase. */
				include?: Array<string>;
				/** Phrases to drop. A record is removed when it matches any phrase. */
				exclude?: Array<string>;
			};
			/** Company headquarters (not job location) */
			hq?: {
				/** Keywords matched against the company HQ city. Values match as a keyword search by default; wrap a value in square brackets (`"[Paris]"`) to require an exact, case- and accent-insensitive match. See [Field normalization](/guide/reference/normalization/filters#exact-match-syntax). */
				city?: {
					/** Phrases to keep. A record matches when it matches at least one phrase. */
					include?: Array<string>;
					/** Phrases to drop. A record is removed when it matches any phrase. */
					exclude?: Array<string>;
				};
				/** Keywords matched against the company HQ state/region. Values match as a keyword search by default; wrap a value in square brackets (`"[California]"`) to require an exact, case- and accent-insensitive match. See [Field normalization](/guide/reference/normalization/filters#exact-match-syntax). */
				state?: {
					/** Phrases to keep. A record matches when it matches at least one phrase. */
					include?: Array<string>;
					/** Phrases to drop. A record is removed when it matches any phrase. */
					exclude?: Array<string>;
				};
				/** Countries of the company headquarters, matched on the country code */
				country_code?: {
					/** Country codes of the company headquarters to keep, such as `FR` or `GB`. Letter case does not matter, and `UK` is read as `GB`. */
					include?: Array<string>;
					/** Country codes of the company headquarters to drop. Letter case does not matter, and `UK` is read as `GB`. */
					exclude?: Array<string>;
				};
			};
			/** Mail provider of the company, from the MX records of its domains. Companies with no MX data are never matched by `include` and `exclude` never drops them, unless you use `any`. */
			mx?: {
				/** Known mail providers, such as `google` or `microsoft`. A company matches when any of its domains uses the provider. `any` stands for every provider: in `include` it keeps companies with MX data, in `exclude` it keeps companies with no MX data. Use `include: ["any"], exclude: ["google"]` for… */
				provider?: {
					/** Mail providers to keep. Use `any` to keep every company that has MX data. */
					include?: Array<
						| 'any'
						| 'google'
						| 'microsoft'
						| 'zoho'
						| 'godaddy'
						| 'proofpoint'
						| 'mimecast'
						| 'barracuda'
						| 'cloudflare'
						| 'ionos'
						| 'hostinger'
						| 'namecheap'
						| 'fastmail'
						| 'proton'
						| 'strato'
						| 'ovh'
						| 'siteground'
						| 'opensrs'
						| 'one_com'
						| 'tencent'
						| 'titan'
						| '20i'
						| 'rackspace'
						| 'alibaba'
						| 'open_xchange'
						| 'infomaniak'
						| 'jimdo'
						| 'netease'
						| 'gandi'
						| 'register_it'
						| 'hetzner'
						| 'yahoo'
						| 'amazon'
						| 'yandex'
						| 'locaweb'
						| 'uol_host'
						| 'fasthosts'
						| 'kinghost'
						| 't_online'
						| 'hostopia'
						| 'united_domains'
						| 'hostpoint'
						| 'mijndomein'
						| 'icloud'
						| 'reg123'
						| 'mailhostbox'
						| 'transip'
						| 'natro'
						| 'names_co_uk'
						| 'intermedia'
						| 'hostnet'
						| 'aruba'
						| 'loopia'
						| 'netcup'
						| 'lolipop'
						| 'simply'
						| 'domeneshop'
						| 'hornetsecurity'
						| 'mailchannels'
						| 'appriver'
						| 'trendmicro'
						| 'spamexperts'
						| 'cisco'
						| 'sophos'
						| 'mesh'
						| 'mailinblack'
					>;
					/** Mail providers to drop. Use `any` to keep only companies that have no MX data. */
					exclude?: Array<
						| 'any'
						| 'google'
						| 'microsoft'
						| 'zoho'
						| 'godaddy'
						| 'proofpoint'
						| 'mimecast'
						| 'barracuda'
						| 'cloudflare'
						| 'ionos'
						| 'hostinger'
						| 'namecheap'
						| 'fastmail'
						| 'proton'
						| 'strato'
						| 'ovh'
						| 'siteground'
						| 'opensrs'
						| 'one_com'
						| 'tencent'
						| 'titan'
						| '20i'
						| 'rackspace'
						| 'alibaba'
						| 'open_xchange'
						| 'infomaniak'
						| 'jimdo'
						| 'netease'
						| 'gandi'
						| 'register_it'
						| 'hetzner'
						| 'yahoo'
						| 'amazon'
						| 'yandex'
						| 'locaweb'
						| 'uol_host'
						| 'fasthosts'
						| 'kinghost'
						| 't_online'
						| 'hostopia'
						| 'united_domains'
						| 'hostpoint'
						| 'mijndomein'
						| 'icloud'
						| 'reg123'
						| 'mailhostbox'
						| 'transip'
						| 'natro'
						| 'names_co_uk'
						| 'intermedia'
						| 'hostnet'
						| 'aruba'
						| 'loopia'
						| 'netcup'
						| 'lolipop'
						| 'simply'
						| 'domeneshop'
						| 'hornetsecurity'
						| 'mailchannels'
						| 'appriver'
						| 'trendmicro'
						| 'spamexperts'
						| 'cisco'
						| 'sophos'
						| 'mesh'
						| 'mailinblack'
					>;
				};
			};
		};
		/** How many results to return in this call: up to 50, or up to the `max_results_per_page` that Get API Key Details gives for this endpoint in `limits`. Each result returned uses one record. */
		max_results?: number;
		/** Paging token. Leave it out for the first page; for the next page, send back the `cursor` of the previous response. A null `cursor` in a response means no more results. */
		cursor?: string | null;
	};
	'people.enrich': {
		/** LinkedIn profile URL of the person to enrich. */
		person_linkedin_url: string;
	};
	'people.findPhone': {
		/** LinkedIn profile URL of the person. Take it from the `linkedin_url` of a people search result, or copy it from the person's LinkedIn page. */
		person_linkedin_url: string;
	};
	'people.findWorkEmail': {
		/** LinkedIn profile URL of the person. Take it from the `linkedin_url` of a people search result, or copy it from the person's LinkedIn page. */
		person_linkedin_url: string;
	};
	'people.match': {
		/** Last name. An initial (`D.`) is accepted. Hyphens, apostrophes, particles (van der, de la), suffixes (Jr, PhD) and typos are tolerated. A profile that shows only the initial of the last name matches too. */
		last_name: string;
		/** First name. Accents, nicknames (Bob for Robert), typos and an initial (`M.`) are tolerated. */
		first_name?: string;
		/** Name of a company the person works or worked at. Compared with the current and the past companies of the profile. A domain typed here is read as `company_domain`. */
		company_name?: string;
		/** Web domain of that company. A full URL is reduced to its domain. A domain that does not match lowers the confidence; it does not exclude the person. */
		company_domain?: string;
		/** LinkedIn page URL of that company. The match is exact. The `/company/`, `/school/` and `/showcase/` forms of a URL name the same page. */
		company_linkedin_url?: string;
		/** One job title, or a list of them. Compared with the current and the past job titles of the profile; the best one counts. */
		job_title?: string | Array<string>;
		/** Words looked for in the headline, the about text, the job descriptions and the skills. They tell candidates apart; they never exclude one. */
		keywords?: Array<string>;
		/** City, region or country of the person, such as `Lyon, France`. */
		location?: string;
	};
	'people.resolveEmail': {
		/** Full email address, such as `jane.doe@example.com`. A partial address does not match. */
		email: string;
	};
	'people.resolvePhone': {
		/** Phone number of the person to find. Write it with the country code (`+14155550123`); a number with no country code is read as a US number. It is matched against the mobile and direct numbers Blitz has on file. */
		phone: string;
	};
	'privacy.listOptOuts': {
		/** The most opt-outs on one page. */
		max_results?: number;
		/** The cursor of the previous page. Leave it out for the first page. */
		cursor?: string;
	};
	'search.findCompanies': {
		/** Company search criteria */
		company?: {
			/** Keywords searched in the company name */
			name?: {
				/** Keywords to keep. A record matches when it has all the words of at least one keyword. */
				include?: Array<string>;
				/** Keywords to drop. A record is removed when it has all the words of any one keyword. */
				exclude?: Array<string>;
			};
			/** Exact matches for the industry search. `Unknown` matches companies with no industry on file: in `include` it is added to the listed industries, in `exclude` it drops them. */
			industry?: {
				/** Industries to keep, as exact LinkedIn labels. `Unknown` also keeps a record with no industry on file. */
				include?: Array<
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
					| 'Airlines and Aviation'
					| 'Airlines/Aviation'
					| 'Air; Water; and Waste Program Management'
					| 'Alternative Dispute Resolution'
					| 'Alternative Fuel Vehicle Manufacturing'
					| 'Alternative Medicine'
					| 'Ambulance Services'
					| 'Amusement Parks and Arcades'
					| 'Animal Feed Manufacturing'
					| 'Animation'
					| 'Animation and Post-production'
					| 'Apparel and Fashion'
					| 'Apparel Manufacturing'
					| 'Appliances; Electrical; and Electronics Manufacturing'
					| 'Architectural and Structural Metal Manufacturing'
					| 'Architecture and Planning'
					| 'Armed Forces'
					| 'Artificial Intelligence'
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
					| 'Book and Periodical Publishing'
					| 'Book Publishing'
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
					| 'Computer Software'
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
					| 'Economic Programs'
					| 'Education'
					| 'Education Administration Programs'
					| 'Education Management'
					| 'E-learning'
					| 'E-Learning Providers'
					| 'Electrical and Electronic Manufacturing'
					| 'Electrical Equipment Manufacturing'
					| 'Electric Lighting Equipment Manufacturing'
					| 'Electric Power Generation'
					| 'Electric Power Transmission; Control; and Distribution'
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
					| 'Food and Beverage Manufacturing'
					| 'Food and Beverage Retail'
					| 'Food and Beverages'
					| 'Food and Beverage Services'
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
					| 'Gambling and Casinos'
					| 'Gambling Facilities and Casinos'
					| 'Geothermal Electric Power Generation'
					| 'Glass; Ceramics and Concrete'
					| 'Glass; Ceramics and Concrete Manufacturing'
					| 'Glass Product Manufacturing'
					| 'Golf Courses and Country Clubs'
					| 'Government Administration'
					| 'Government Relations'
					| 'Government Relations Services'
					| 'Graphic Design'
					| 'Ground Passenger Transportation'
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
					| 'Household and Institutional Furniture Manufacturing'
					| 'Household Appliance Manufacturing'
					| 'Household Services'
					| 'Housing and Community Development'
					| 'Housing Programs'
					| 'Human Resources'
					| 'Human Resources Services'
					| 'HVAC and Refrigeration Equipment Manufacturing'
					| 'Hydroelectric Power Generation'
					| 'Import and Export'
					| 'Individual and Family Services'
					| 'Industrial Automation'
					| 'Industrial Machinery Manufacturing'
					| 'Industry Associations'
					| 'Information Services'
					| 'Information Technology and Services'
					| 'Insurance'
					| 'Insurance Agencies and Brokerages'
					| 'Insurance and Employee Benefit Funds'
					| 'Insurance Carriers'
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
					| 'IT Services and IT Consulting'
					| 'IT System Custom Software Development'
					| 'IT System Data Services'
					| 'IT System Design Services'
					| 'IT System Installation and Disposal'
					| 'IT System Operations and Maintenance'
					| 'IT System Testing and Evaluation'
					| 'IT System Training and Support'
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
					| 'Marketing and Advertising'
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
					| 'Medical Practice'
					| 'Medical Practices'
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
					| 'Nonmetallic Mineral Mining'
					| 'Non-profit Organization Management'
					| 'Non-profit Organizations'
					| 'Nonresidential Building Construction'
					| 'Nuclear Electric Power Generation'
					| 'Nursing Homes and Residential Care Facilities'
					| 'Office Administration'
					| 'Office Furniture and Fixtures Manufacturing'
					| 'Oil and Coal Product Manufacturing'
					| 'Oil and Energy'
					| 'Oil and Gas'
					| 'Oil Extraction'
					| 'Oil; Gas; and Mining'
					| 'Online and Mail Order Retail'
					| 'Online Audio and Video Media'
					| 'Online Media'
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
					| 'Personal and Laundry Services'
					| 'Personal Care Product Manufacturing'
					| 'Personal Care Services'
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
					| 'Plastics and Rubber Product Manufacturing'
					| 'Plastics Manufacturing'
					| 'Political Organization'
					| 'Political Organizations'
					| 'Postal Services'
					| 'Primary and Secondary Education'
					| 'Primary Metal Manufacturing'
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
					| 'Railroad Equipment Manufacturing'
					| 'Railroad Manufacture'
					| 'Rail Transportation'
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
					| 'Sports'
					| 'Sports and Recreation Instruction'
					| 'Sports Teams and Clubs'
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
					| 'Transportation; Logistics; Supply Chain and Storage'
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
					| "Women\\\\'s Handbag Manufacturing"
					| 'Wood Product Manufacturing'
					| 'Writing and Editing'
					| 'Zoos and Botanical Gardens'
					| 'Unknown'
				>;
				/** Industries to drop, as exact LinkedIn labels. `Unknown` drops a record with no industry on file. */
				exclude?: Array<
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
					| 'Airlines and Aviation'
					| 'Airlines/Aviation'
					| 'Air; Water; and Waste Program Management'
					| 'Alternative Dispute Resolution'
					| 'Alternative Fuel Vehicle Manufacturing'
					| 'Alternative Medicine'
					| 'Ambulance Services'
					| 'Amusement Parks and Arcades'
					| 'Animal Feed Manufacturing'
					| 'Animation'
					| 'Animation and Post-production'
					| 'Apparel and Fashion'
					| 'Apparel Manufacturing'
					| 'Appliances; Electrical; and Electronics Manufacturing'
					| 'Architectural and Structural Metal Manufacturing'
					| 'Architecture and Planning'
					| 'Armed Forces'
					| 'Artificial Intelligence'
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
					| 'Book and Periodical Publishing'
					| 'Book Publishing'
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
					| 'Computer Software'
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
					| 'Economic Programs'
					| 'Education'
					| 'Education Administration Programs'
					| 'Education Management'
					| 'E-learning'
					| 'E-Learning Providers'
					| 'Electrical and Electronic Manufacturing'
					| 'Electrical Equipment Manufacturing'
					| 'Electric Lighting Equipment Manufacturing'
					| 'Electric Power Generation'
					| 'Electric Power Transmission; Control; and Distribution'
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
					| 'Food and Beverage Manufacturing'
					| 'Food and Beverage Retail'
					| 'Food and Beverages'
					| 'Food and Beverage Services'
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
					| 'Gambling and Casinos'
					| 'Gambling Facilities and Casinos'
					| 'Geothermal Electric Power Generation'
					| 'Glass; Ceramics and Concrete'
					| 'Glass; Ceramics and Concrete Manufacturing'
					| 'Glass Product Manufacturing'
					| 'Golf Courses and Country Clubs'
					| 'Government Administration'
					| 'Government Relations'
					| 'Government Relations Services'
					| 'Graphic Design'
					| 'Ground Passenger Transportation'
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
					| 'Household and Institutional Furniture Manufacturing'
					| 'Household Appliance Manufacturing'
					| 'Household Services'
					| 'Housing and Community Development'
					| 'Housing Programs'
					| 'Human Resources'
					| 'Human Resources Services'
					| 'HVAC and Refrigeration Equipment Manufacturing'
					| 'Hydroelectric Power Generation'
					| 'Import and Export'
					| 'Individual and Family Services'
					| 'Industrial Automation'
					| 'Industrial Machinery Manufacturing'
					| 'Industry Associations'
					| 'Information Services'
					| 'Information Technology and Services'
					| 'Insurance'
					| 'Insurance Agencies and Brokerages'
					| 'Insurance and Employee Benefit Funds'
					| 'Insurance Carriers'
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
					| 'IT Services and IT Consulting'
					| 'IT System Custom Software Development'
					| 'IT System Data Services'
					| 'IT System Design Services'
					| 'IT System Installation and Disposal'
					| 'IT System Operations and Maintenance'
					| 'IT System Testing and Evaluation'
					| 'IT System Training and Support'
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
					| 'Marketing and Advertising'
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
					| 'Medical Practice'
					| 'Medical Practices'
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
					| 'Nonmetallic Mineral Mining'
					| 'Non-profit Organization Management'
					| 'Non-profit Organizations'
					| 'Nonresidential Building Construction'
					| 'Nuclear Electric Power Generation'
					| 'Nursing Homes and Residential Care Facilities'
					| 'Office Administration'
					| 'Office Furniture and Fixtures Manufacturing'
					| 'Oil and Coal Product Manufacturing'
					| 'Oil and Energy'
					| 'Oil and Gas'
					| 'Oil Extraction'
					| 'Oil; Gas; and Mining'
					| 'Online and Mail Order Retail'
					| 'Online Audio and Video Media'
					| 'Online Media'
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
					| 'Personal and Laundry Services'
					| 'Personal Care Product Manufacturing'
					| 'Personal Care Services'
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
					| 'Plastics and Rubber Product Manufacturing'
					| 'Plastics Manufacturing'
					| 'Political Organization'
					| 'Political Organizations'
					| 'Postal Services'
					| 'Primary and Secondary Education'
					| 'Primary Metal Manufacturing'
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
					| 'Railroad Equipment Manufacturing'
					| 'Railroad Manufacture'
					| 'Rail Transportation'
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
					| 'Sports'
					| 'Sports and Recreation Instruction'
					| 'Sports Teams and Clubs'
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
					| 'Transportation; Logistics; Supply Chain and Storage'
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
					| "Women\\\\'s Handbag Manufacturing"
					| 'Wood Product Manufacturing'
					| 'Writing and Editing'
					| 'Zoos and Botanical Gardens'
					| 'Unknown'
				>;
			};
			/** Exact matches for the company type search */
			type?: {
				/** Company types to keep. A company matches when its type is any listed value. */
				include?: Array<
					| 'Educational'
					| 'Educational Institution'
					| 'Government Agency'
					| 'Nonprofit'
					| 'Partnership'
					| 'Privately Held'
					| 'Public Company'
					| 'Self-Employed'
					| 'Self-Owned'
					| 'Sole Proprietorship'
				>;
				/** Company types to drop. A company is removed when its type is any listed value. */
				exclude?: Array<
					| 'Educational'
					| 'Educational Institution'
					| 'Government Agency'
					| 'Nonprofit'
					| 'Partnership'
					| 'Privately Held'
					| 'Public Company'
					| 'Self-Employed'
					| 'Self-Owned'
					| 'Sole Proprietorship'
				>;
			};
			/** Exact matches for the employee range search */
			employee_range?: Array<
				| '1-10'
				| '11-50'
				| '51-200'
				| '201-500'
				| '501-1000'
				| '1001-5000'
				| '5001-10000'
				| '10001+'
			>;
			/** Range search on the company's employee count (the `employees_on_linkedin` value returned in results) */
			employee_count?: {
				/** Lowest value to match. 0 means no lower bound. */
				min?: number;
				/** Highest value to match. 0 means no upper bound. */
				max?: number;
			};
			/** Minimum number of LinkedIn followers */
			min_linkedin_followers?: number;
			/** Range search for company revenue (USD). Matches companies whose revenue band overlaps the requested range. 0 = unset. */
			revenue?: {
				/** Lowest value to match. 0 means no lower bound. */
				min?: number;
				/** Highest value to match. 0 means no upper bound. */
				max?: number;
			};
			/** Exact matches for NAICS codes */
			naics_code?: {
				/** NAICS codes to keep. A company matches when its code is any listed code. */
				include?: Array<string>;
				/** NAICS codes to drop. A company is removed when its code is any listed code. */
				exclude?: Array<string>;
			};
			/** Exact matches for SIC codes */
			sic_code?: {
				/** SIC codes to keep. A company matches when its code is any listed code. */
				include?: Array<string>;
				/** SIC codes to drop. A company is removed when its code is any listed code. */
				exclude?: Array<string>;
			};
			/** Mail provider of the company, from the MX records of its domains. Companies with no MX data are never matched by `include` and `exclude` never drops them, unless you use `any`. */
			mx?: {
				/** Known mail providers, such as `google` or `microsoft`. A company matches when any of its domains uses the provider. `any` stands for every provider: in `include` it keeps companies with MX data, in `exclude` it keeps companies with no MX data. Use `include: ["any"], exclude: ["google"]` for… */
				provider?: {
					/** Mail providers to keep. Use `any` to keep every company that has MX data. */
					include?: Array<
						| 'any'
						| 'google'
						| 'microsoft'
						| 'zoho'
						| 'godaddy'
						| 'proofpoint'
						| 'mimecast'
						| 'barracuda'
						| 'cloudflare'
						| 'ionos'
						| 'hostinger'
						| 'namecheap'
						| 'fastmail'
						| 'proton'
						| 'strato'
						| 'ovh'
						| 'siteground'
						| 'opensrs'
						| 'one_com'
						| 'tencent'
						| 'titan'
						| '20i'
						| 'rackspace'
						| 'alibaba'
						| 'open_xchange'
						| 'infomaniak'
						| 'jimdo'
						| 'netease'
						| 'gandi'
						| 'register_it'
						| 'hetzner'
						| 'yahoo'
						| 'amazon'
						| 'yandex'
						| 'locaweb'
						| 'uol_host'
						| 'fasthosts'
						| 'kinghost'
						| 't_online'
						| 'hostopia'
						| 'united_domains'
						| 'hostpoint'
						| 'mijndomein'
						| 'icloud'
						| 'reg123'
						| 'mailhostbox'
						| 'transip'
						| 'natro'
						| 'names_co_uk'
						| 'intermedia'
						| 'hostnet'
						| 'aruba'
						| 'loopia'
						| 'netcup'
						| 'lolipop'
						| 'simply'
						| 'domeneshop'
						| 'hornetsecurity'
						| 'mailchannels'
						| 'appriver'
						| 'trendmicro'
						| 'spamexperts'
						| 'cisco'
						| 'sophos'
						| 'mesh'
						| 'mailinblack'
					>;
					/** Mail providers to drop. Use `any` to keep only companies that have no MX data. */
					exclude?: Array<
						| 'any'
						| 'google'
						| 'microsoft'
						| 'zoho'
						| 'godaddy'
						| 'proofpoint'
						| 'mimecast'
						| 'barracuda'
						| 'cloudflare'
						| 'ionos'
						| 'hostinger'
						| 'namecheap'
						| 'fastmail'
						| 'proton'
						| 'strato'
						| 'ovh'
						| 'siteground'
						| 'opensrs'
						| 'one_com'
						| 'tencent'
						| 'titan'
						| '20i'
						| 'rackspace'
						| 'alibaba'
						| 'open_xchange'
						| 'infomaniak'
						| 'jimdo'
						| 'netease'
						| 'gandi'
						| 'register_it'
						| 'hetzner'
						| 'yahoo'
						| 'amazon'
						| 'yandex'
						| 'locaweb'
						| 'uol_host'
						| 'fasthosts'
						| 'kinghost'
						| 't_online'
						| 'hostopia'
						| 'united_domains'
						| 'hostpoint'
						| 'mijndomein'
						| 'icloud'
						| 'reg123'
						| 'mailhostbox'
						| 'transip'
						| 'natro'
						| 'names_co_uk'
						| 'intermedia'
						| 'hostnet'
						| 'aruba'
						| 'loopia'
						| 'netcup'
						| 'lolipop'
						| 'simply'
						| 'domeneshop'
						| 'hornetsecurity'
						| 'mailchannels'
						| 'appriver'
						| 'trendmicro'
						| 'spamexperts'
						| 'cisco'
						| 'sophos'
						| 'mesh'
						| 'mailinblack'
					>;
				};
			};
			/** Range search for total monthly web traffic (visits). 0 = unset. */
			web_traffic?: {
				/** Lowest value to match. 0 means no lower bound. */
				min?: number;
				/** Highest value to match. 0 means no upper bound. */
				max?: number;
			};
			/** Range search for monthly Google ad spend, as a whole amount per month. The data records no currency. */
			ad_spend?: {
				/** Lowest monthly Google ad spend to match, inclusive. 0 means no lower bound. */
				min?: number;
				/** Highest monthly Google ad spend to match, inclusive. 0 means no upper bound. */
				max?: number;
			};
			/** Range search for total funding amount (USD). 0 = unset. */
			total_funding?: {
				/** Lowest value to match. 0 means no lower bound. */
				min?: number;
				/** Highest value to match. 0 means no upper bound. */
				max?: number;
			};
			/** Range search for the last funding round amount (USD). 0 = unset. */
			last_funding_amount?: {
				/** Lowest value to match. 0 means no lower bound. */
				min?: number;
				/** Highest value to match. 0 means no upper bound. */
				max?: number;
			};
			/** Range search for the year of the last funding round. 0 = unset, otherwise 1800 to 2026. */
			last_funding_year?: {
				/** Lowest value to match. 0 means no lower bound. */
				min?: number;
				/** Highest value to match. 0 means no upper bound. */
				max?: number;
			};
			/** Exact matches for the last funding round type */
			last_funding_type?: {
				/** Funding round types to keep. A company matches when its last round is any listed type. */
				include?: Array<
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
					| 'Post IPO secondary'
				>;
				/** Funding round types to drop. A company is removed when its last round is any listed type. */
				exclude?: Array<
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
					| 'Post IPO secondary'
				>;
			};
			/** Keywords searched in lead investor names */
			lead_investors?: {
				/** Keywords to keep. A record matches when it has all the words of at least one keyword. */
				include?: Array<string>;
				/** Keywords to drop. A record is removed when it has all the words of any one keyword. */
				exclude?: Array<string>;
			};
			/** Keywords searched across the company description, specialties, NAICS/SIC descriptions, and Crunchbase/G2 categories. A phrase matches a company if all its tokens are found within any one of those fields. */
			keywords?: {
				/** Keywords to keep. A record matches when it has all the words of at least one keyword. */
				include?: Array<string>;
				/** Keywords to drop. A record is removed when it has all the words of any one keyword. */
				exclude?: Array<string>;
			};
			/** Range search for the year the company was founded */
			founded_year?: {
				/** Lowest value to match. 0 means no lower bound. */
				min?: number;
				/** Highest value to match. 0 means no upper bound. */
				max?: number;
			};
			/** Location of the headquarters of the company */
			hq?: {
				/** Keywords searched to find the headquarters city of the company */
				city?: {
					/** Keywords to keep. A record matches when it has all the words of at least one keyword. */
					include?: Array<string>;
					/** Keywords to drop. A record is removed when it has all the words of any one keyword. */
					exclude?: Array<string>;
				};
				/** Keywords searched to find the headquarters state/province of the company */
				state?: {
					/** Keywords to keep. A record matches when it has all the words of at least one keyword. */
					include?: Array<string>;
					/** Keywords to drop. A record is removed when it has all the words of any one keyword. */
					exclude?: Array<string>;
				};
				/** Countries of the headquarters of the company, matched on the country code. A plain list is still accepted and is read as `include`. */
				country_code?:
					| {
							/** Two-letter ISO 3166-1 country codes of the headquarters to keep, such as `FR` or `GB`. Letter case does not matter, and `UK` is read as `GB`. A company with no country on file never matches. `WORLD` means every country. */
							include?: Array<string>;
							/** Two-letter ISO 3166-1 country codes of the headquarters to drop. Letter case does not matter, and `UK` is read as `GB`. A company with no country on file is never dropped. */
							exclude?: Array<string>;
					  }
					| Array<string>;
				/** Continents of the headquarters of the company. A plain list is still accepted and is read as `include`. */
				continent?:
					| {
							/** Continents of the headquarters to keep. A company matches when its headquarters is on any of them. */
							include?: Array<
								| 'Africa'
								| 'Antarctica'
								| 'Asia'
								| 'Europe'
								| 'North America'
								| 'Oceania'
								| 'South America'
							>;
							/** Continents of the headquarters to drop. A company is removed when its headquarters is on any of them. A company with no continent on file is never dropped. */
							exclude?: Array<
								| 'Africa'
								| 'Antarctica'
								| 'Asia'
								| 'Europe'
								| 'North America'
								| 'Oceania'
								| 'South America'
							>;
					  }
					| Array<
							| 'Africa'
							| 'Antarctica'
							| 'Asia'
							| 'Europe'
							| 'North America'
							| 'Oceania'
							| 'South America'
					  >;
				/** Sales regions of the headquarters of the company. A plain list is still accepted and is read as `include`. */
				sales_region?:
					| {
							/** Sales regions of the headquarters to keep. A company matches when its headquarters is in any of them. `NORAM` is North America, `LATAM` Latin America, `EMEA` Europe, Middle East and Africa, `APAC` Asia-Pacific. */
							include?: Array<'NORAM' | 'LATAM' | 'EMEA' | 'APAC'>;
							/** Sales regions of the headquarters to drop. A company is removed when its headquarters is in any of them. A company with no sales region on file is never dropped. */
							exclude?: Array<'NORAM' | 'LATAM' | 'EMEA' | 'APAC'>;
					  }
					| Array<'NORAM' | 'LATAM' | 'EMEA' | 'APAC'>;
			};
		};
		/** How many results to return in this call: up to 50, or up to the `max_results_per_page` that Get API Key Details gives for this endpoint in `limits`. Each result returned uses one record. */
		max_results?: number;
		/** Paging token. Leave it out for the first page; for the next page, send back the `cursor` of the previous response. A null `cursor` in a response means no more results. */
		cursor?: string | null;
	};
	'search.findEmployees': {
		/** LinkedIn page URL of the company whose employees to list. Take it from the `linkedin_url` of a company search result, or copy it from the company's LinkedIn page. */
		company_linkedin_url: string;
		/** Two-letter ISO 3166-1 country codes of where the employees live, such as `US` or `FR`. Letter case does not matter, and `UK` is read as `GB`. `WORLD` means no country filter. */
		country_code?: Array<string>;
		/** Continents where the employees live. An employee matches when their location is on any of them. */
		continent?: Array<
			| 'Africa'
			| 'Antarctica'
			| 'Asia'
			| 'Europe'
			| 'North America'
			| 'Oceania'
			| 'South America'
		>;
		/** Sales regions where the employees live. `NORAM` is North America, `LATAM` Latin America, `EMEA` Europe, Middle East and Africa, `APAC` Asia-Pacific. */
		sales_region?: Array<'NORAM' | 'LATAM' | 'EMEA' | 'APAC'>;
		/** Job levels to keep. An employee matches when their current job at the company has any of the listed levels. */
		job_level?: Array<
			'C-Team' | 'Director' | 'Manager' | 'Other' | 'Staff' | 'VP'
		>;
		/** Job functions to keep. An employee matches when their current job at the company has any of the listed functions. */
		job_function?: Array<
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
			| 'Writing/Editing'
		>;
		/** Job title filter. It applies to the current job at the company, the same job as job_level and job_function. See [Field normalization](/guide/reference/normalization/filters#exact-match-syntax). */
		job_title?: {
			/** Job titles to look for. A person matches when a job title has all the words of at least one phrase. Put a phrase in square brackets, such as `[Head of Sales]`, to match the whole title exactly, ignoring case and accents. */
			include?: Array<string>;
			/** Job titles to drop. A person is removed when a job title matches any phrase. Square brackets work as in `include`. */
			exclude?: Array<string>;
		};
		/** Job description filter. It applies to the current job at the company, the same job as job_title, job_level and job_function. Only the first 10,000 characters of a description are searched. */
		job_description?: {
			/** Phrases to match against the job description. Every word of a phrase must appear in the description, in any order. Multiple phrases are OR-ed. Unlike job_title, [brackets] give no exact match: [Sales] is searched as Sales. */
			include?: Array<string>;
			/** Phrases to exclude from the job description. Every word of a phrase must appear for the job to be excluded. A job with no description is never excluded. */
			exclude?: Array<string>;
		};
		/** Smallest number of LinkedIn connections an employee must have. 0 means no lower bound. */
		min_connections_count?: number;
		/** Only people whose current job at the company started in the last 90 days. The job must also match job_level, job_function, job_title and job_description. A job with no start date never matches. */
		is_recent_hire?: boolean;
		/** How many results to return per page: up to 50, or up to the `max_results_per_page` that Get API Key Details gives for this endpoint in `limits`. Each result returned uses one record. */
		max_results?: number;
		/** Page number to fetch. Start at 1 and add one for each next page. The response gives `total_pages`. Results past the 10,000th cannot be reached. */
		page?: number;
	};
	'search.findPeople': {
		/** Company search criteria */
		company?: {
			/** Exact matches for the LinkedIn URL of the company, to look for people in the company */
			linkedin_url?: Array<string>;
			/** Keywords searched in the company name */
			name?: {
				/** Keywords to keep. A record matches when it has all the words of at least one keyword. */
				include?: Array<string>;
				/** Keywords to drop. A record is removed when it has all the words of any one keyword. */
				exclude?: Array<string>;
			};
			/** Exact matches for the industry search. `Unknown` matches a company with no industry on file, and a person with no company: in `include` it is added to the listed industries, in `exclude` it drops them. */
			industry?: {
				/** Industries to keep, as exact LinkedIn labels. `Unknown` also keeps a record with no industry on file. */
				include?: Array<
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
					| 'Airlines and Aviation'
					| 'Airlines/Aviation'
					| 'Air; Water; and Waste Program Management'
					| 'Alternative Dispute Resolution'
					| 'Alternative Fuel Vehicle Manufacturing'
					| 'Alternative Medicine'
					| 'Ambulance Services'
					| 'Amusement Parks and Arcades'
					| 'Animal Feed Manufacturing'
					| 'Animation'
					| 'Animation and Post-production'
					| 'Apparel and Fashion'
					| 'Apparel Manufacturing'
					| 'Appliances; Electrical; and Electronics Manufacturing'
					| 'Architectural and Structural Metal Manufacturing'
					| 'Architecture and Planning'
					| 'Armed Forces'
					| 'Artificial Intelligence'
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
					| 'Book and Periodical Publishing'
					| 'Book Publishing'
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
					| 'Computer Software'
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
					| 'Economic Programs'
					| 'Education'
					| 'Education Administration Programs'
					| 'Education Management'
					| 'E-learning'
					| 'E-Learning Providers'
					| 'Electrical and Electronic Manufacturing'
					| 'Electrical Equipment Manufacturing'
					| 'Electric Lighting Equipment Manufacturing'
					| 'Electric Power Generation'
					| 'Electric Power Transmission; Control; and Distribution'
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
					| 'Food and Beverage Manufacturing'
					| 'Food and Beverage Retail'
					| 'Food and Beverages'
					| 'Food and Beverage Services'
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
					| 'Gambling and Casinos'
					| 'Gambling Facilities and Casinos'
					| 'Geothermal Electric Power Generation'
					| 'Glass; Ceramics and Concrete'
					| 'Glass; Ceramics and Concrete Manufacturing'
					| 'Glass Product Manufacturing'
					| 'Golf Courses and Country Clubs'
					| 'Government Administration'
					| 'Government Relations'
					| 'Government Relations Services'
					| 'Graphic Design'
					| 'Ground Passenger Transportation'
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
					| 'Household and Institutional Furniture Manufacturing'
					| 'Household Appliance Manufacturing'
					| 'Household Services'
					| 'Housing and Community Development'
					| 'Housing Programs'
					| 'Human Resources'
					| 'Human Resources Services'
					| 'HVAC and Refrigeration Equipment Manufacturing'
					| 'Hydroelectric Power Generation'
					| 'Import and Export'
					| 'Individual and Family Services'
					| 'Industrial Automation'
					| 'Industrial Machinery Manufacturing'
					| 'Industry Associations'
					| 'Information Services'
					| 'Information Technology and Services'
					| 'Insurance'
					| 'Insurance Agencies and Brokerages'
					| 'Insurance and Employee Benefit Funds'
					| 'Insurance Carriers'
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
					| 'IT Services and IT Consulting'
					| 'IT System Custom Software Development'
					| 'IT System Data Services'
					| 'IT System Design Services'
					| 'IT System Installation and Disposal'
					| 'IT System Operations and Maintenance'
					| 'IT System Testing and Evaluation'
					| 'IT System Training and Support'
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
					| 'Marketing and Advertising'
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
					| 'Medical Practice'
					| 'Medical Practices'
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
					| 'Nonmetallic Mineral Mining'
					| 'Non-profit Organization Management'
					| 'Non-profit Organizations'
					| 'Nonresidential Building Construction'
					| 'Nuclear Electric Power Generation'
					| 'Nursing Homes and Residential Care Facilities'
					| 'Office Administration'
					| 'Office Furniture and Fixtures Manufacturing'
					| 'Oil and Coal Product Manufacturing'
					| 'Oil and Energy'
					| 'Oil and Gas'
					| 'Oil Extraction'
					| 'Oil; Gas; and Mining'
					| 'Online and Mail Order Retail'
					| 'Online Audio and Video Media'
					| 'Online Media'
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
					| 'Personal and Laundry Services'
					| 'Personal Care Product Manufacturing'
					| 'Personal Care Services'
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
					| 'Plastics and Rubber Product Manufacturing'
					| 'Plastics Manufacturing'
					| 'Political Organization'
					| 'Political Organizations'
					| 'Postal Services'
					| 'Primary and Secondary Education'
					| 'Primary Metal Manufacturing'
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
					| 'Railroad Equipment Manufacturing'
					| 'Railroad Manufacture'
					| 'Rail Transportation'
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
					| 'Sports'
					| 'Sports and Recreation Instruction'
					| 'Sports Teams and Clubs'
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
					| 'Transportation; Logistics; Supply Chain and Storage'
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
					| "Women\\\\'s Handbag Manufacturing"
					| 'Wood Product Manufacturing'
					| 'Writing and Editing'
					| 'Zoos and Botanical Gardens'
					| 'Unknown'
				>;
				/** Industries to drop, as exact LinkedIn labels. `Unknown` drops a record with no industry on file. */
				exclude?: Array<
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
					| 'Airlines and Aviation'
					| 'Airlines/Aviation'
					| 'Air; Water; and Waste Program Management'
					| 'Alternative Dispute Resolution'
					| 'Alternative Fuel Vehicle Manufacturing'
					| 'Alternative Medicine'
					| 'Ambulance Services'
					| 'Amusement Parks and Arcades'
					| 'Animal Feed Manufacturing'
					| 'Animation'
					| 'Animation and Post-production'
					| 'Apparel and Fashion'
					| 'Apparel Manufacturing'
					| 'Appliances; Electrical; and Electronics Manufacturing'
					| 'Architectural and Structural Metal Manufacturing'
					| 'Architecture and Planning'
					| 'Armed Forces'
					| 'Artificial Intelligence'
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
					| 'Book and Periodical Publishing'
					| 'Book Publishing'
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
					| 'Computer Software'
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
					| 'Economic Programs'
					| 'Education'
					| 'Education Administration Programs'
					| 'Education Management'
					| 'E-learning'
					| 'E-Learning Providers'
					| 'Electrical and Electronic Manufacturing'
					| 'Electrical Equipment Manufacturing'
					| 'Electric Lighting Equipment Manufacturing'
					| 'Electric Power Generation'
					| 'Electric Power Transmission; Control; and Distribution'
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
					| 'Food and Beverage Manufacturing'
					| 'Food and Beverage Retail'
					| 'Food and Beverages'
					| 'Food and Beverage Services'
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
					| 'Gambling and Casinos'
					| 'Gambling Facilities and Casinos'
					| 'Geothermal Electric Power Generation'
					| 'Glass; Ceramics and Concrete'
					| 'Glass; Ceramics and Concrete Manufacturing'
					| 'Glass Product Manufacturing'
					| 'Golf Courses and Country Clubs'
					| 'Government Administration'
					| 'Government Relations'
					| 'Government Relations Services'
					| 'Graphic Design'
					| 'Ground Passenger Transportation'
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
					| 'Household and Institutional Furniture Manufacturing'
					| 'Household Appliance Manufacturing'
					| 'Household Services'
					| 'Housing and Community Development'
					| 'Housing Programs'
					| 'Human Resources'
					| 'Human Resources Services'
					| 'HVAC and Refrigeration Equipment Manufacturing'
					| 'Hydroelectric Power Generation'
					| 'Import and Export'
					| 'Individual and Family Services'
					| 'Industrial Automation'
					| 'Industrial Machinery Manufacturing'
					| 'Industry Associations'
					| 'Information Services'
					| 'Information Technology and Services'
					| 'Insurance'
					| 'Insurance Agencies and Brokerages'
					| 'Insurance and Employee Benefit Funds'
					| 'Insurance Carriers'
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
					| 'IT Services and IT Consulting'
					| 'IT System Custom Software Development'
					| 'IT System Data Services'
					| 'IT System Design Services'
					| 'IT System Installation and Disposal'
					| 'IT System Operations and Maintenance'
					| 'IT System Testing and Evaluation'
					| 'IT System Training and Support'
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
					| 'Marketing and Advertising'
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
					| 'Medical Practice'
					| 'Medical Practices'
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
					| 'Nonmetallic Mineral Mining'
					| 'Non-profit Organization Management'
					| 'Non-profit Organizations'
					| 'Nonresidential Building Construction'
					| 'Nuclear Electric Power Generation'
					| 'Nursing Homes and Residential Care Facilities'
					| 'Office Administration'
					| 'Office Furniture and Fixtures Manufacturing'
					| 'Oil and Coal Product Manufacturing'
					| 'Oil and Energy'
					| 'Oil and Gas'
					| 'Oil Extraction'
					| 'Oil; Gas; and Mining'
					| 'Online and Mail Order Retail'
					| 'Online Audio and Video Media'
					| 'Online Media'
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
					| 'Personal and Laundry Services'
					| 'Personal Care Product Manufacturing'
					| 'Personal Care Services'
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
					| 'Plastics and Rubber Product Manufacturing'
					| 'Plastics Manufacturing'
					| 'Political Organization'
					| 'Political Organizations'
					| 'Postal Services'
					| 'Primary and Secondary Education'
					| 'Primary Metal Manufacturing'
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
					| 'Railroad Equipment Manufacturing'
					| 'Railroad Manufacture'
					| 'Rail Transportation'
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
					| 'Sports'
					| 'Sports and Recreation Instruction'
					| 'Sports Teams and Clubs'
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
					| 'Transportation; Logistics; Supply Chain and Storage'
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
					| "Women\\\\'s Handbag Manufacturing"
					| 'Wood Product Manufacturing'
					| 'Writing and Editing'
					| 'Zoos and Botanical Gardens'
					| 'Unknown'
				>;
			};
			/** Exact matches for the company type search */
			type?: {
				/** Company types to keep. A company matches when its type is any listed value. */
				include?: Array<
					| 'Educational'
					| 'Educational Institution'
					| 'Government Agency'
					| 'Nonprofit'
					| 'Partnership'
					| 'Privately Held'
					| 'Public Company'
					| 'Self-Employed'
					| 'Self-Owned'
					| 'Sole Proprietorship'
				>;
				/** Company types to drop. A company is removed when its type is any listed value. */
				exclude?: Array<
					| 'Educational'
					| 'Educational Institution'
					| 'Government Agency'
					| 'Nonprofit'
					| 'Partnership'
					| 'Privately Held'
					| 'Public Company'
					| 'Self-Employed'
					| 'Self-Owned'
					| 'Sole Proprietorship'
				>;
			};
			/** Exact matches for the employee range search */
			employee_range?: Array<
				| '1-10'
				| '11-50'
				| '51-200'
				| '201-500'
				| '501-1000'
				| '1001-5000'
				| '5001-10000'
				| '10001+'
			>;
			/** Range search on the company's employee count (the `employees_on_linkedin` value that Company Search returns) */
			employee_count?: {
				/** Lowest value to match. 0 means no lower bound. */
				min?: number;
				/** Highest value to match. 0 means no upper bound. */
				max?: number;
			};
			/** Minimum number of LinkedIn followers */
			min_linkedin_followers?: number;
			/** Range search for company revenue (USD). Matches companies whose revenue band overlaps the requested range. 0 = unset. */
			revenue?: {
				/** Lowest value to match. 0 means no lower bound. */
				min?: number;
				/** Highest value to match. 0 means no upper bound. */
				max?: number;
			};
			/** Exact matches for NAICS codes */
			naics_code?: {
				/** NAICS codes to keep. A company matches when its code is any listed code. */
				include?: Array<string>;
				/** NAICS codes to drop. A company is removed when its code is any listed code. */
				exclude?: Array<string>;
			};
			/** Exact matches for SIC codes */
			sic_code?: {
				/** SIC codes to keep. A company matches when its code is any listed code. */
				include?: Array<string>;
				/** SIC codes to drop. A company is removed when its code is any listed code. */
				exclude?: Array<string>;
			};
			/** Mail provider of the company, from the MX records of its domains. Companies with no MX data are never matched by `include` and `exclude` never drops them, unless you use `any`. */
			mx?: {
				/** Known mail providers, such as `google` or `microsoft`. A company matches when any of its domains uses the provider. `any` stands for every provider: in `include` it keeps companies with MX data, in `exclude` it keeps companies with no MX data. Use `include: ["any"], exclude: ["google"]` for… */
				provider?: {
					/** Mail providers to keep. Use `any` to keep every company that has MX data. */
					include?: Array<
						| 'any'
						| 'google'
						| 'microsoft'
						| 'zoho'
						| 'godaddy'
						| 'proofpoint'
						| 'mimecast'
						| 'barracuda'
						| 'cloudflare'
						| 'ionos'
						| 'hostinger'
						| 'namecheap'
						| 'fastmail'
						| 'proton'
						| 'strato'
						| 'ovh'
						| 'siteground'
						| 'opensrs'
						| 'one_com'
						| 'tencent'
						| 'titan'
						| '20i'
						| 'rackspace'
						| 'alibaba'
						| 'open_xchange'
						| 'infomaniak'
						| 'jimdo'
						| 'netease'
						| 'gandi'
						| 'register_it'
						| 'hetzner'
						| 'yahoo'
						| 'amazon'
						| 'yandex'
						| 'locaweb'
						| 'uol_host'
						| 'fasthosts'
						| 'kinghost'
						| 't_online'
						| 'hostopia'
						| 'united_domains'
						| 'hostpoint'
						| 'mijndomein'
						| 'icloud'
						| 'reg123'
						| 'mailhostbox'
						| 'transip'
						| 'natro'
						| 'names_co_uk'
						| 'intermedia'
						| 'hostnet'
						| 'aruba'
						| 'loopia'
						| 'netcup'
						| 'lolipop'
						| 'simply'
						| 'domeneshop'
						| 'hornetsecurity'
						| 'mailchannels'
						| 'appriver'
						| 'trendmicro'
						| 'spamexperts'
						| 'cisco'
						| 'sophos'
						| 'mesh'
						| 'mailinblack'
					>;
					/** Mail providers to drop. Use `any` to keep only companies that have no MX data. */
					exclude?: Array<
						| 'any'
						| 'google'
						| 'microsoft'
						| 'zoho'
						| 'godaddy'
						| 'proofpoint'
						| 'mimecast'
						| 'barracuda'
						| 'cloudflare'
						| 'ionos'
						| 'hostinger'
						| 'namecheap'
						| 'fastmail'
						| 'proton'
						| 'strato'
						| 'ovh'
						| 'siteground'
						| 'opensrs'
						| 'one_com'
						| 'tencent'
						| 'titan'
						| '20i'
						| 'rackspace'
						| 'alibaba'
						| 'open_xchange'
						| 'infomaniak'
						| 'jimdo'
						| 'netease'
						| 'gandi'
						| 'register_it'
						| 'hetzner'
						| 'yahoo'
						| 'amazon'
						| 'yandex'
						| 'locaweb'
						| 'uol_host'
						| 'fasthosts'
						| 'kinghost'
						| 't_online'
						| 'hostopia'
						| 'united_domains'
						| 'hostpoint'
						| 'mijndomein'
						| 'icloud'
						| 'reg123'
						| 'mailhostbox'
						| 'transip'
						| 'natro'
						| 'names_co_uk'
						| 'intermedia'
						| 'hostnet'
						| 'aruba'
						| 'loopia'
						| 'netcup'
						| 'lolipop'
						| 'simply'
						| 'domeneshop'
						| 'hornetsecurity'
						| 'mailchannels'
						| 'appriver'
						| 'trendmicro'
						| 'spamexperts'
						| 'cisco'
						| 'sophos'
						| 'mesh'
						| 'mailinblack'
					>;
				};
			};
			/** Range search for total monthly web traffic (visits). 0 = unset. */
			web_traffic?: {
				/** Lowest value to match. 0 means no lower bound. */
				min?: number;
				/** Highest value to match. 0 means no upper bound. */
				max?: number;
			};
			/** Range search for monthly Google ad spend, as a whole amount per month. The data records no currency. */
			ad_spend?: {
				/** Lowest monthly Google ad spend to match, inclusive. 0 means no lower bound. */
				min?: number;
				/** Highest monthly Google ad spend to match, inclusive. 0 means no upper bound. */
				max?: number;
			};
			/** Range search for total funding amount (USD). 0 = unset. */
			total_funding?: {
				/** Lowest value to match. 0 means no lower bound. */
				min?: number;
				/** Highest value to match. 0 means no upper bound. */
				max?: number;
			};
			/** Range search for the last funding round amount (USD). 0 = unset. */
			last_funding_amount?: {
				/** Lowest value to match. 0 means no lower bound. */
				min?: number;
				/** Highest value to match. 0 means no upper bound. */
				max?: number;
			};
			/** Range search for the year of the last funding round. 0 = unset, otherwise 1800 to 2026. */
			last_funding_year?: {
				/** Lowest value to match. 0 means no lower bound. */
				min?: number;
				/** Highest value to match. 0 means no upper bound. */
				max?: number;
			};
			/** Exact matches for the last funding round type */
			last_funding_type?: {
				/** Funding round types to keep. A company matches when its last round is any listed type. */
				include?: Array<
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
					| 'Post IPO secondary'
				>;
				/** Funding round types to drop. A company is removed when its last round is any listed type. */
				exclude?: Array<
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
					| 'Post IPO secondary'
				>;
			};
			/** Keywords searched in lead investor names */
			lead_investors?: {
				/** Keywords to keep. A record matches when it has all the words of at least one keyword. */
				include?: Array<string>;
				/** Keywords to drop. A record is removed when it has all the words of any one keyword. */
				exclude?: Array<string>;
			};
			/** Keywords searched across the company description, specialties, NAICS/SIC descriptions, and Crunchbase/G2 categories. A phrase matches a company if all its tokens are found within any one of those fields. */
			keywords?: {
				/** Keywords to keep. A record matches when it has all the words of at least one keyword. */
				include?: Array<string>;
				/** Keywords to drop. A record is removed when it has all the words of any one keyword. */
				exclude?: Array<string>;
			};
			/** Range search for the year the company was founded */
			founded_year?: {
				/** Lowest value to match. 0 means no lower bound. */
				min?: number;
				/** Highest value to match. 0 means no upper bound. */
				max?: number;
			};
			/** Location of the headquarters of the company */
			hq?: {
				/** Keywords searched to find the headquarters city of the company */
				city?: {
					/** Keywords to keep. A record matches when it has all the words of at least one keyword. */
					include?: Array<string>;
					/** Keywords to drop. A record is removed when it has all the words of any one keyword. */
					exclude?: Array<string>;
				};
				/** Keywords searched to find the headquarters state/province of the company */
				state?: {
					/** Keywords to keep. A record matches when it has all the words of at least one keyword. */
					include?: Array<string>;
					/** Keywords to drop. A record is removed when it has all the words of any one keyword. */
					exclude?: Array<string>;
				};
				/** Countries of the headquarters of the company, matched on the country code. A plain list is still accepted and is read as `include`. */
				country_code?:
					| {
							/** Two-letter ISO 3166-1 country codes of the headquarters to keep, such as `FR` or `GB`. Letter case does not matter, and `UK` is read as `GB`. A company with no country on file never matches. `WORLD` means every country. */
							include?: Array<string>;
							/** Two-letter ISO 3166-1 country codes of the headquarters to drop. Letter case does not matter, and `UK` is read as `GB`. A company with no country on file is never dropped. */
							exclude?: Array<string>;
					  }
					| Array<string>;
				/** Continents of the headquarters of the company. A plain list is still accepted and is read as `include`. */
				continent?:
					| {
							/** Continents of the headquarters to keep. A company matches when its headquarters is on any of them. */
							include?: Array<
								| 'Africa'
								| 'Antarctica'
								| 'Asia'
								| 'Europe'
								| 'North America'
								| 'Oceania'
								| 'South America'
							>;
							/** Continents of the headquarters to drop. A company is removed when its headquarters is on any of them. A company with no continent on file is never dropped. */
							exclude?: Array<
								| 'Africa'
								| 'Antarctica'
								| 'Asia'
								| 'Europe'
								| 'North America'
								| 'Oceania'
								| 'South America'
							>;
					  }
					| Array<
							| 'Africa'
							| 'Antarctica'
							| 'Asia'
							| 'Europe'
							| 'North America'
							| 'Oceania'
							| 'South America'
					  >;
				/** Sales regions of the headquarters of the company. A plain list is still accepted and is read as `include`. */
				sales_region?:
					| {
							/** Sales regions of the headquarters to keep. A company matches when its headquarters is in any of them. `NORAM` is North America, `LATAM` Latin America, `EMEA` Europe, Middle East and Africa, `APAC` Asia-Pacific. */
							include?: Array<'NORAM' | 'LATAM' | 'EMEA' | 'APAC'>;
							/** Sales regions of the headquarters to drop. A company is removed when its headquarters is in any of them. A company with no sales region on file is never dropped. */
							exclude?: Array<'NORAM' | 'LATAM' | 'EMEA' | 'APAC'>;
					  }
					| Array<'NORAM' | 'LATAM' | 'EMEA' | 'APAC'>;
			};
		};
		/** People search criteria for company matching */
		people?: {
			/** Find at least one person with the given job title in the company. Values match as a keyword search by default; wrap a value in square brackets (`"[CEO]"`) to require an exact, case- and accent-insensitive match. See [Field normalization](/guide/reference/normalization/filters#exact-match-syntax). */
			job_title?: {
				/** Whether to include the LinkedIn headline in the job_title search */
				include_linkedin_headline?: boolean;
				/** Job titles to look for. A person matches when a job title has all the words of at least one phrase. Put a phrase in square brackets, such as `[Head of Sales]`, to match the whole title exactly, ignoring case and accents. */
				include?: Array<string>;
				/** Job titles to drop. A person is removed when a job title matches any phrase. Square brackets work as in `include`. */
				exclude?: Array<string>;
			};
			/** Find at least one person whose job description matches. It applies to the same job as the job title and company filters. Only the first 10,000 characters of a description are searched. */
			job_description?: {
				/** Phrases to match against the job description. Every word of a phrase must appear in the description, in any order. Multiple phrases are OR-ed. Unlike job_title, [brackets] give no exact match: [Sales] is searched as Sales. */
				include?: Array<string>;
				/** Phrases to exclude from the job description. Every word of a phrase must appear for the job to be excluded. A job with no description is never excluded. */
				exclude?: Array<string>;
			};
			/** Exact matches for the job function search */
			job_function?: Array<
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
				| 'Writing/Editing'
			>;
			/** Exact matches for the job level search */
			job_level?: Array<
				'C-Team' | 'Director' | 'Manager' | 'Other' | 'Staff' | 'VP'
			>;
			/** Minimum number of LinkedIn connections to find */
			min_connections?: number;
			/** Only people with a job that started in the last 90 days. The job must also match the other job and company filters. A job with no start date never matches. It covers the jobs that `include_active_jobs` and `include_past_jobs` select (current jobs by default). */
			is_recent_hire?: boolean;
			/** Location of the people to find */
			location?: {
				/** Keywords searched to find the city where the person is based */
				city?: {
					/** Keywords to keep. A record matches when it has all the words of at least one keyword. */
					include?: Array<string>;
					/** Keywords to drop. A record is removed when it has all the words of any one keyword. */
					exclude?: Array<string>;
				};
				/** Countries where the people live, matched on the country code. A plain list is still accepted and is read as `include`. */
				country_code?:
					| {
							/** Two-letter ISO 3166-1 country codes of the people to keep, such as `FR` or `GB`. Letter case does not matter, and `UK` is read as `GB`. A person with no country on file never matches. `WORLD` means every country. */
							include?: Array<string>;
							/** Two-letter ISO 3166-1 country codes of the people to drop. Letter case does not matter, and `UK` is read as `GB`. A person with no country on file is never dropped. */
							exclude?: Array<string>;
					  }
					| Array<string>;
				/** Continents where the people live. A plain list is still accepted and is read as `include`. */
				continent?:
					| {
							/** Continents where the people live. A person matches when their location is on any of them. */
							include?: Array<
								| 'Africa'
								| 'Antarctica'
								| 'Asia'
								| 'Europe'
								| 'North America'
								| 'Oceania'
								| 'South America'
							>;
							/** Continents to drop. A person is removed when their location is on any of them. A person with no continent on file is never dropped. */
							exclude?: Array<
								| 'Africa'
								| 'Antarctica'
								| 'Asia'
								| 'Europe'
								| 'North America'
								| 'Oceania'
								| 'South America'
							>;
					  }
					| Array<
							| 'Africa'
							| 'Antarctica'
							| 'Asia'
							| 'Europe'
							| 'North America'
							| 'Oceania'
							| 'South America'
					  >;
				/** Sales regions where the people live. A plain list is still accepted and is read as `include`. */
				sales_region?:
					| {
							/** Sales regions where the people live. A person matches when their location is in any of them. `NORAM` is North America, `LATAM` Latin America, `EMEA` Europe, Middle East and Africa, `APAC` Asia-Pacific. */
							include?: Array<'NORAM' | 'LATAM' | 'EMEA' | 'APAC'>;
							/** Sales regions to drop. A person is removed when their location is in any of them. A person with no sales region on file is never dropped. */
							exclude?: Array<'NORAM' | 'LATAM' | 'EMEA' | 'APAC'>;
					  }
					| Array<'NORAM' | 'LATAM' | 'EMEA' | 'APAC'>;
			};
			/** Education filter for the person. Phrases are matched against each education entry independently: tokens within a phrase must co-occur inside a single entry (school, degree, dates), so a phrase like "Stanford 2025" matches a person who studied at Stanford ending in 2025, not someone with separate… */
			education?: {
				/** Phrases matched against education entries. Tokens must co-occur within a single entry, so wrap the year in the phrase (e.g. "Stanford 2025") to correlate school and year. Token order is not significant ("Stanford CS" matches "CS Stanford"). Multiple phrases are OR-ed. */
				include?: Array<string>;
				/** Phrases excluded from education entries: any person with an entry matching one of these phrases is filtered out. */
				exclude?: Array<string>;
				/** Range search for the year an education entry started. 0 = unset. Applies to the same entry as include; an entry with no start year never matches a bound. */
				start_year?: {
					/** Lowest value to match. 0 means no lower bound. */
					min?: number;
					/** Highest value to match. 0 means no upper bound. */
					max?: number;
				};
				/** Range search for the year an education entry ended (graduation year). 0 = unset. Applies to the same entry as include; an entry with no end year never matches a bound. */
				end_year?: {
					/** Lowest value to match. 0 means no lower bound. */
					min?: number;
					/** Highest value to match. 0 means no upper bound. */
					max?: number;
				};
			};
			/** Search the current jobs of each person. The job, company and job title filters must hold in the same job. The matched job is returned in `experiences`, and `job_is_current` says whether it is current. */
			include_active_jobs?: boolean;
			/** Also search the past jobs of each person. A person is returned once, with the matched job; a current job is preferred to a past one. */
			include_past_jobs?: boolean;
		};
		/** How many results to return in this call: up to 50, or up to the `max_results_per_page` that Get API Key Details gives for this endpoint in `limits`. Each result returned uses one record. */
		max_results?: number;
		/** Paging token. Leave it out for the first page; for the next page, send back the `cursor` of the previous response. A null `cursor` in a response means no more results. */
		cursor?: string | null;
	};
	'search.waterfall': {
		/** LinkedIn page URL of the company to search in. Take it from the `linkedin_url` of a company search result, or copy it from the company's LinkedIn page. */
		company_linkedin_url: string;
		/** Ordered list of search tiers (1 to 10). Tier 1 fills `max_results` first. If it finds fewer people than `max_results`, the next tier fills the slots that are left, and so on, until `max_results` is reached or no tiers are left. People already found in an earlier tier are not returned twice. */
		cascade: Array<{
			/** Job title phrases to match, OR'd together (1 to 50). All words of a phrase must be in the title, in any order, as whole words, with no stemming or synonyms. Wrap a phrase in square brackets for an exact match. See [Keyword Filters](/guide/reference/normalization/filters). */
			include_title: Array<string>;
			/** Job title phrases that disqualify a person, with the same matching rules as `include_title` (up to 50). Also checked against the LinkedIn headline when `include_headline_search` is `true`. */
			exclude_title?: Array<string>;
			/** Where the people of this tier live (not the company headquarters), with the same fields as `people.location` on Find People. A person must match every field you set. Leave it out (or send `{}`) to search the whole world. Each list takes at most 10 values; a longer list returns 422. */
			location?: {
				/** Keywords searched to find the city where the person is based */
				city?: {
					/** Keywords to keep. A city matches when it has all the words of at least one keyword. */
					include?: Array<string>;
					/** Keywords to drop. A person is removed when the city has all the words of any one keyword. */
					exclude?: Array<string>;
				};
				/** Countries where the people live, matched on the country code. A plain list is still accepted and is read as `include`. */
				country_code?:
					| {
							/** Two-letter ISO 3166-1 country codes of the people to keep, such as `FR` or `GB`. Letter case does not matter, and `UK` is read as `GB`. A person with no country on file never matches. `WORLD` means every country. */
							include?: Array<string>;
							/** Two-letter ISO 3166-1 country codes of the people to drop. Letter case does not matter, and `UK` is read as `GB`. A person with no country on file is never dropped. */
							exclude?: Array<string>;
					  }
					| Array<string>;
				/** Continents where the people live. A plain list is still accepted and is read as `include`. */
				continent?:
					| {
							/** Continents where the people live. A person matches when their location is on any of them. */
							include?: Array<
								| 'Africa'
								| 'Antarctica'
								| 'Asia'
								| 'Europe'
								| 'North America'
								| 'Oceania'
								| 'South America'
							>;
							/** Continents to drop. A person is removed when their location is on any of them. A person with no continent on file is never dropped. */
							exclude?: Array<
								| 'Africa'
								| 'Antarctica'
								| 'Asia'
								| 'Europe'
								| 'North America'
								| 'Oceania'
								| 'South America'
							>;
					  }
					| Array<
							| 'Africa'
							| 'Antarctica'
							| 'Asia'
							| 'Europe'
							| 'North America'
							| 'Oceania'
							| 'South America'
					  >;
				/** Sales regions where the people live. A plain list is still accepted and is read as `include`. */
				sales_region?:
					| {
							/** Sales regions where the people live. A person matches when their location is in any of them. `NORAM` is North America, `LATAM` Latin America, `EMEA` Europe, Middle East and Africa, `APAC` Asia-Pacific. */
							include?: Array<'NORAM' | 'LATAM' | 'EMEA' | 'APAC'>;
							/** Sales regions to drop. A person is removed when their location is in any of them. A person with no sales region on file is never dropped. */
							exclude?: Array<'NORAM' | 'LATAM' | 'EMEA' | 'APAC'>;
					  }
					| Array<'NORAM' | 'LATAM' | 'EMEA' | 'APAC'>;
			};
			/** When true, also matches the title phrases of this tier against the LinkedIn headline (not the About section). A person then matches when the headline or the job title matches. A headline match still needs a job at the company among the jobs that `include_active_jobs` and `include_past_jobs`… */
			include_headline_search?: boolean;
			/** Search the current jobs of each person. The company and the title filters of this tier must hold in the same job. The matched job is returned in `experiences`, and `job_is_current` says whether it is current. */
			include_active_jobs?: boolean;
			/** Also search the past jobs of each person. A person is returned once, with the matched job; a current job is preferred to a past one. */
			include_past_jobs?: boolean;
			/** Only people whose job at the company started in the last 90 days, within this tier. It covers the jobs that include_active_jobs and include_past_jobs select (current jobs by default). The job must also match the title filters of this tier. A job with no start date never matches. */
			is_recent_hire?: boolean;
		}>;
		/** Maximum number of results to return. */
		max_results?: number;
		/** Minimum number of LinkedIn connections a profile must have to be returned. */
		profile_min_connections?: number;
	};
	'utils.getCurrentDate': {
		/** The timezone to get the date and time for. */
		region?: string;
	};
};

export type BlitzApiOperationOutputs = {
	'account.getKeyInfo': {
		valid?: boolean | null;
		id?: string | null;
		/** Records left on your plan. A number, or the string `unlimited` when your plan has no record limit. */
		records_remaining?: (number | string) | null;
		/** When the record balance resets. Null when the plan has no reset date. */
		next_reset_at?: string | null;
		/** Requests per second your plan allows on each endpoint. All the API keys of your account share this limit. A number, or the string `unlimited` when your plan has no rate limit. */
		max_requests_per_seconds?: (number | string) | null;
		/** The result limits of the search endpoints, one entry for each endpoint. */
		limits?: Array<{
			/** The endpoint that this limit applies to, in the format of `allowed_apis`. */
			path?: string | null;
			/** The largest `max_results` that one call to this endpoint accepts. A larger value returns `422`. */
			max_results_per_page?: number | null;
			/** The most results that one search returns across all its pages. A search that gets to this number ends with a null `cursor`, or with its last `page`. */
			max_results_total?: (number | string) | null;
		}> | null;
		/** Endpoints you can call. */
		allowed_apis?: Array<string> | null;
		active_plans?: Array<{
			name?: string | null;
			status?: string | null;
			started_at?: string | null;
		}> | null;
		/** Record usage and tracing data for this request. This endpoint uses no records and is not rate limited, so `records_used` is 0 and there is no `rate_limit`. */
		fair_usage?: {
			records_used?: number | null;
			records_remaining?: (number | string) | null;
			next_reset_at?: string | null;
			/** Quote this id when you contact support. */
			request_id?: string | null;
		} | null;
	};
	'account.listChangelog': Array<{
		/** Publish date in UTC (YYYY-MM-DD). */
		date?: string | null;
		/** Impact category of the change. */
		type?: string | null;
		/** Short headline for the change. */
		title?: string | null;
		/** Optional Markdown detail. */
		body?: string | null;
		/** API routes affected by this change. Omitted or empty for product announcements. */
		affected_endpoints?: Array<string> | null;
		/** External links related to the entry (docs, migration guide, blog post). */
		links?: Array<{
			label?: string | null;
			url?: string | null;
		}> | null;
	}>;
	'companies.enrich': Record<string, BlitzApiJsonValue>;
	'companies.getCountryDistribution': Record<string, BlitzApiJsonValue>;
	'companies.getDepartmentDistribution': Record<string, BlitzApiJsonValue>;
	'companies.match': {
		/** `matched`: one company is retained, use `match` as it is. `ambiguous`: at least one company is plausible and none is sure, choose among `candidates`. `not_found`: no company is plausible, or the name is a fake one (Test, Unknown, N/A). Not charged. */
		status?: string | null;
		/** The company retained. Null unless `status` is `matched`. */
		match?: {
			linkedin_url?: string | null;
			name?: string | null;
			domain?: string | null;
			industry?: string | null;
			/** Employee range. */
			size?: string | null;
			location?: {
				city?: string | null;
				state?: string | null;
				country_code?: string | null;
				country_name?: string | null;
				region?: string | null;
				continent?: string | null;
			} | null;
			/** Probability that this is the right company, from 0 to 1. */
			confidence?: number | null;
		} | null;
		/** Up to 10 other plausible company profiles (confidence of 0.3 or more), most probable first. With a `company_domain` alone that several pages share, the pages of the domain are listed, also under 0.3, with a confidence of 0.8 at most. */
		candidates?: Array<{
			linkedin_url?: string | null;
			name?: string | null;
			domain?: string | null;
			industry?: string | null;
			/** Employee range. */
			size?: string | null;
			location?: {
				city?: string | null;
				state?: string | null;
				country_code?: string | null;
				country_name?: string | null;
				region?: string | null;
				continent?: string | null;
			} | null;
			/** Probability that this is the right company, from 0 to 1. */
			confidence?: number | null;
		}> | null;
		/** Record usage, rate limit, and tracing data for this request. */
		fair_usage?: {
			/** Records this request consumed, after reconciliation against the results actually returned. */
			records_used?: number | null;
			/** Records left on the plan after this request. */
			records_remaining?: (number | string) | null;
			/** When the record balance resets. Null on an unlimited plan. */
			next_reset_at?: string | null;
			/** Absent on endpoints that are not rate limited. */
			rate_limit?: {
				/** Requests this API key may send per second. */
				requests_per_second?: number | null;
				/** Requests left in the current one-second window. */
				remaining_this_second?: number | null;
			} | null;
			/** Quote this id when you contact support. */
			request_id?: string | null;
		} | null;
	};
	'companies.resolveDomain': Record<string, BlitzApiJsonValue>;
	'companies.resolveLinkedIn': Record<string, BlitzApiJsonValue>;
	'companies.tamByJobs': {
		results?: Array<{
			company?: {
				linkedin_url?: string | null;
				linkedin_id?: number | null;
				name?: string | null;
				about?: string | null;
				specialties?: Array<string> | null | null;
				industry?: string | null;
				type?: string | null;
				size?: string | null;
				/** Label of the company's yearly revenue band, such as `$10M-$50M`. `null` when the band is unknown. */
				revenue_range?: string | null;
				employees_on_linkedin?: number | null;
				followers?: number | null;
				founded_year?: number | null;
				hq?: {
					city?: string | null;
					state?: string | null;
					country_code?: string | null;
					country_name?: string | null;
					region?: string | null;
					continent?: string | null;
				} | null;
				domain?: string | null;
				website?: string | null;
			} | null;
			/** Number of jobs matching the filter posted by this company */
			matched_jobs?: number | null;
		}> | null;
		results_length?: number | null;
		max_results?: number | null;
		cursor?: string | null;
		/** Record usage, rate limit, and tracing data for this request. */
		fair_usage?: {
			/** Records this request consumed, after reconciliation against the results actually returned. */
			records_used?: number | null;
			/** Records left on the plan after this request. */
			records_remaining?: (number | string) | null;
			/** When the record balance resets. Null when the plan has no reset date. */
			next_reset_at?: string | null;
			/** Absent on endpoints that are not rate limited. */
			rate_limit?: {
				/** Requests your account may send per second on this endpoint, shared by all its API keys. Set by your plan. */
				requests_per_second?: number | null;
				/** Requests left in the current one-second window. */
				remaining_this_second?: number | null;
			} | null;
			/** Quote this id when you contact support. */
			request_id?: string | null;
		} | null;
	};
	'companies.tamByPeople': {
		results?: Array<{
			company?: {
				linkedin_url?: string | null;
				linkedin_id?: number | null;
				name?: string | null;
				about?: string | null;
				specialties?: Array<string> | null | null;
				industry?: string | null;
				type?: string | null;
				size?: string | null;
				/** Label of the company's yearly revenue band, such as `$10M-$50M`. `null` when the band is unknown. */
				revenue_range?: string | null;
				employees_on_linkedin?: number | null;
				followers?: number | null;
				founded_year?: number | null;
				hq?: {
					city?: string | null;
					state?: string | null;
					country_code?: string | null;
					country_name?: string | null;
					region?: string | null;
					continent?: string | null;
				} | null;
				domain?: string | null;
				website?: string | null;
			} | null;
			/** Number of current employees matching the filter at this company */
			matched_people?: number | null;
		}> | null;
		results_length?: number | null;
		max_results?: number | null;
		cursor?: string | null;
		/** Record usage, rate limit, and tracing data for this request. */
		fair_usage?: {
			/** Records this request consumed, after reconciliation against the results actually returned. */
			records_used?: number | null;
			/** Records left on the plan after this request. */
			records_remaining?: (number | string) | null;
			/** When the record balance resets. Null when the plan has no reset date. */
			next_reset_at?: string | null;
			/** Absent on endpoints that are not rate limited. */
			rate_limit?: {
				/** Requests your account may send per second on this endpoint, shared by all its API keys. Set by your plan. */
				requests_per_second?: number | null;
				/** Requests left in the current one-second window. */
				remaining_this_second?: number | null;
			} | null;
			/** Quote this id when you contact support. */
			request_id?: string | null;
		} | null;
	};
	'feedback.send': {
		success: true;
		message?: string | null;
	};
	'jobs.listCompanyJobs': {
		total_results?: number | null;
		results?: Array<{
			date_posted?: string | null;
			title?: string | null;
			url?: string | null;
			company_name?: string | null;
			company_linkedin_url?: string | null;
			ai_summary?: string | null;
			location?: {
				city?: string | null;
				country_code?: string | null;
			} | null;
		}> | null;
		results_length?: number | null;
		max_results?: number | null;
		cursor?: string | null;
		/** Record usage, rate limit, and tracing data for this request. */
		fair_usage?: {
			/** Records this request consumed, after reconciliation against the results actually returned. */
			records_used?: number | null;
			/** Records left on the plan after this request. */
			records_remaining?: (number | string) | null;
			/** When the record balance resets. Null when the plan has no reset date. */
			next_reset_at?: string | null;
			/** Absent on endpoints that are not rate limited. */
			rate_limit?: {
				/** Requests your account may send per second on this endpoint, shared by all its API keys. Set by your plan. */
				requests_per_second?: number | null;
				/** Requests left in the current one-second window. */
				remaining_this_second?: number | null;
			} | null;
			/** Quote this id when you contact support. */
			request_id?: string | null;
		} | null;
	};
	'jobs.search': {
		total_results?: number | null;
		results?: Array<{
			date_posted?: string | null;
			title?: string | null;
			url?: string | null;
			company_name?: string | null;
			company_linkedin_url?: string | null;
			ai_summary?: string | null;
			location?: {
				city?: string | null;
				country_code?: string | null;
			} | null;
		}> | null;
		results_length?: number | null;
		max_results?: number | null;
		cursor?: string | null;
		/** Record usage, rate limit, and tracing data for this request. */
		fair_usage?: {
			/** Records this request consumed, after reconciliation against the results actually returned. */
			records_used?: number | null;
			/** Records left on the plan after this request. */
			records_remaining?: (number | string) | null;
			/** When the record balance resets. Null when the plan has no reset date. */
			next_reset_at?: string | null;
			/** Absent on endpoints that are not rate limited. */
			rate_limit?: {
				/** Requests your account may send per second on this endpoint, shared by all its API keys. Set by your plan. */
				requests_per_second?: number | null;
				/** Requests left in the current one-second window. */
				remaining_this_second?: number | null;
			} | null;
			/** Quote this id when you contact support. */
			request_id?: string | null;
		} | null;
	};
	'people.enrich': Record<string, BlitzApiJsonValue>;
	'people.findPhone': Record<string, BlitzApiJsonValue>;
	'people.findWorkEmail': Record<string, BlitzApiJsonValue>;
	'people.match': {
		/** `matched`: one person is retained, use `match` as it is. `ambiguous`: at least one person is plausible and none is sure, choose among `candidates`. `not_found`: no person is plausible, or the name is a fake one (Test, Unknown, N/A). Not charged. */
		status?: string | null;
		/** The person retained. Null unless `status` is `matched`. */
		match?: {
			linkedin_url?: string | null;
			full_name?: string | null;
			/** Title of the current job. With several current jobs, the one at the company of the input. */
			job_title?: string | null;
			/** Company of that job. */
			company_name?: string | null;
			location?: {
				city?: string | null;
				state_code?: string | null;
				country_code?: string | null;
				continent?: string | null;
				postal_code?: string | null;
				street_address?: string | null;
			} | null;
			/** Probability that this is the right person, from 0 to 1. */
			confidence?: number | null;
			/** The 3 latest past jobs, and the job at the company of the input when it is an older one. */
			past_experiences?: Array<{
				company_name?: string | null;
				job_title?: string | null;
			}> | null;
		} | null;
		/** Up to 10 other plausible person profiles (confidence of 0.3 or more), most probable first. */
		candidates?: Array<{
			linkedin_url?: string | null;
			full_name?: string | null;
			/** Title of the current job. With several current jobs, the one at the company of the input. */
			job_title?: string | null;
			/** Company of that job. */
			company_name?: string | null;
			location?: {
				city?: string | null;
				state_code?: string | null;
				country_code?: string | null;
				continent?: string | null;
				postal_code?: string | null;
				street_address?: string | null;
			} | null;
			/** Probability that this is the right person, from 0 to 1. */
			confidence?: number | null;
			/** The 3 latest past jobs, and the job at the company of the input when it is an older one. */
			past_experiences?: Array<{
				company_name?: string | null;
				job_title?: string | null;
			}> | null;
		}> | null;
		/** Record usage, rate limit, and tracing data for this request. */
		fair_usage?: {
			/** Records this request consumed, after reconciliation against the results actually returned. */
			records_used?: number | null;
			/** Records left on the plan after this request. */
			records_remaining?: (number | string) | null;
			/** When the record balance resets. Null on an unlimited plan. */
			next_reset_at?: string | null;
			/** Absent on endpoints that are not rate limited. */
			rate_limit?: {
				/** Requests this API key may send per second. */
				requests_per_second?: number | null;
				/** Requests left in the current one-second window. */
				remaining_this_second?: number | null;
			} | null;
			/** Quote this id when you contact support. */
			request_id?: string | null;
		} | null;
	};
	'people.resolveEmail': Record<string, BlitzApiJsonValue>;
	'people.resolvePhone': Record<string, BlitzApiJsonValue>;
	'privacy.listOptOuts': {
		results?: Array<{
			/** The id of this opt-out, the same on every call. Store it to know which opt-outs you already applied. */
			id?: string | null;
			/** The UTC day the person made the request, YYYY-MM-DD. */
			requested_at?: string | null;
			/** The action you must take: delete the person's data that you received, and add these identifiers to your suppression list so that they do not come back. */
			action?: string | null;
			/** The person's LinkedIn profile URLs that your account received. */
			linkedin_urls?: Array<string> | null;
			/** SHA-256 (lower-case hex) of each email of the person that your account received, trimmed and in lower case before hashing. */
			email_hashes?: Array<string> | null;
			/** SHA-256 (lower-case hex) of each phone of the person that your account received, in E.164 (+ and digits only) before hashing. A number that was sent without a country code is hashed as its digits only. */
			phone_hashes?: Array<string> | null;
		}> | null;
		results_length?: number | null;
		max_results?: number | null;
		/** Send it as `cursor` to read the next page. null on the last page. */
		cursor?: string | null;
	};
	'search.findCompanies': Record<string, BlitzApiJsonValue>;
	'search.findEmployees': Record<string, BlitzApiJsonValue>;
	'search.findPeople': Record<string, BlitzApiJsonValue>;
	'search.waterfall': {
		company_linkedin_url?: string | null;
		max_results?: number | null;
		results_length?: number | null;
		results?: Array<{
			/** Index (1-based) of the cascade tier that matched this result. */
			icp?: number | null;
			/** Overall rank of this result across all tiers. */
			ranking?: number | null;
			person?: {
				first_name?: string | null;
				last_name?: string | null;
				full_name?: string | null;
				nickname?: string | null;
				civility_title?: string | null;
				/** Built from the person's first position as "<job title> | @<employer>", not the free-text headline on the LinkedIn profile. */
				headline?: string | null;
				about_me?: string | null;
				location?: {
					city?: string | null;
					state_code?: string | null;
					country_code?: string | null;
					continent?: string | null;
					postal_code?: string | null;
					street_address?: string | null;
				} | null;
				linkedin_url?: string | null;
				connections_count?: number | null;
				/** Always null. The field is kept in the response so existing clients do not break. */
				profile_picture_url?: string | null;
				experiences?: Array<{
					company_name?: string | null;
					job_title?: string | null;
					company_linkedin_url?: string | null;
					company_linkedin_id?: string | null;
					company_domain?: string | null;
					job_description?: string | null;
					job_start_date?: string | null;
					job_end_date?: string | null;
					job_is_current?: boolean | null;
					/** Number of months the person has held the position, up to the current month for a current position and up to `job_end_date` for a past one. The start and end months both count. `null` when `job_start_date` is missing, or when a past position has no `job_end_date`. */
					job_duration_months?: number | null;
					job_contract_type?: string | null;
					job_work_arrangement?: string | null;
					job_location?: {
						city?: string | null;
						state_code?: string | null;
						country_code?: string | null;
					} | null;
				}> | null;
				education?: Array<{
					school_name?: string | null;
					degree?: string | null;
					start_date?: string | null;
					end_date?: string | null;
				}> | null;
				skills?: Array<string> | null;
				certifications?: Array<{
					authority?: string | null;
					name?: string | null;
					url?: string | null;
				}> | null;
			} | null;
		}> | null;
		/** Record usage, rate limit, and tracing data for this request. */
		fair_usage?: {
			/** Records this request consumed, after reconciliation against the results actually returned. */
			records_used?: number | null;
			/** Records left on the plan after this request. */
			records_remaining?: (number | string) | null;
			/** When the record balance resets. */
			next_reset_at?: string | null;
			/** Absent on endpoints that are not rate limited. */
			rate_limit?: {
				/** Requests your account may send per second on this endpoint, shared by all its API keys. Set by your plan. */
				requests_per_second?: number | null;
				/** Requests left in the current one-second window. */
				remaining_this_second?: number | null;
			} | null;
			/** Quote this id when you contact support. */
			request_id?: string | null;
		} | null;
	};
	'utils.getCurrentDate': Record<string, BlitzApiJsonValue>;
};
