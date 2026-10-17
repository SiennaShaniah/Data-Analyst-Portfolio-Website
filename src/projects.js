const cdn = 'https://cdn.prod.website-files.com/6837d43af8bc418e4ede15f0/'
const image = (name) => cdn + name
export const projects = [
  {
    slug: 'car-sales', number: '01', title: 'Car Sales Analytics Dashboard', category: 'SALES ANALYTICS', tools: ['Power BI', 'Power Query', 'DAX', 'Excel'],
    description: 'Exploring car sales, brand profitability, and dealer performance across countries with an interactive Power BI dashboard.',
    overview: 'I developed a dynamic sales analysis dashboard to help analysts assess revenue, profit, and quantity sold across countries and car brands. The report brings model performance, regional trends, and brand profitability together in one place.',
    objective: 'Analyze car sales to understand revenue, profit, quantity sold, and dealer performance across countries and brands.',
    source: 'An Excel workbook with three worksheets: DimDealers (dealer names and locations), FactSales (transactions), and DimModels (car models and brands).',
    image: image('6837d77df8bc418e4ee01bf4_Screenshot%202025-05-29%20114010.png'),
    gallery: [image('684a66215ef3b94c7c3cdfa0_Screenshot%202025-06-12%20132800.png'), image('684a661f82bae84c8dc28ea2_Screenshot%202025-06-12%20133002.png')],
    file: 'https://drive.google.com/file/d/1AHN1mNuKmyR80WGCm5zKl7H2qjGJP5c0/view?usp=sharing', demo: 'https://drive.google.com/file/d/1aQTNom57VCzCYCzw_zthMJj_YYz1_kuu/view?usp=sharing',
    process: [
      ['Explore', 'Reviewed the three worksheets in Excel, used PivotTables to explore sales by brand, model, and country, and checked dimension-to-fact relationships with lookups.'],
      ['Clean & transform', 'Imported the worksheets through Power Query, removed unnecessary columns, clarified field names, corrected data types, handled missing values, and aligned ModelID and DealerID keys.'],
      ['Model & measure', 'Related FactSales[ModelID] to DimModels[ModelID] and FactSales[DealerID] to DimDealers[DealerID]. Created DAX measures for total revenue, total profit, and quantity sold.'],
      ['Visualize', 'Created country revenue and top-three car charts, a quantity-versus-profit view by brand, dealer and city maps, KPI cards, and country and date slicers.'],
    ],
    findings: ['Highlighted high-performing brands and countries.', 'Compared quantity sold with profitability to explore their relationship.', 'Enabled stakeholders to explore dealer, model, and regional performance through interactive filters.'],
  },
  {
    slug: 'adventure-works', number: '02', title: 'Adventure Works Sales Analytics Dashboard', category: 'BUSINESS INTELLIGENCE', tools: ['Power BI', 'Power Query', 'DAX', 'Excel'],
    description: 'A global sales performance report covering revenue trends, product categories, business types, and geographic markets.',
    overview: 'I built an interactive Adventure Works dashboard to give business managers visibility into revenue, profit, and sales volume. The report supports monthly trend analysis, category comparisons, business-type analysis, and country-level performance reviews.',
    objective: 'Analyze global sales, profit margins, product categories, business types, and geographical market distribution.',
    source: 'The AdventureWorks.xlsx dataset provided by Microsoft, with transactional revenue, profit, product category, business type, and geographical details.',
    image: image('684a5ab230b9e5246aa622df_Screenshot%202025-05-29%20203829.png'),
    gallery: [image('684a7be4ca43c36070eab092_Screenshot%202025-06-12%20150257.png'), image('684a7be76fa681bca509f465_Screenshot%202025-06-12%20150324.png')],
    file: 'https://drive.google.com/file/d/1uGjtQ3kZxutPCqDQ6URoZQGd2pBdWLWy/view?usp=sharing', demo: 'https://drive.google.com/file/d/1Y_0gLycUeEMpbOms2U8cHDIU6eXSMhLS/view?usp=sharing',
    process: [
      ['Explore', 'Reviewed the Excel dataset and its sales transactions to understand the structure and relevant fields.'],
      ['Clean & transform', 'Imported the workbook into Power Query, removed unnecessary fields, renamed columns, converted data types, and handled missing values.'],
      ['Model & measure', 'Modeled country, product category, business type, and sales data. Developed measures for total revenue, total profit, profit margin percentage, and total units sold.'],
      ['Visualize', 'Designed KPI cards, a monthly revenue line chart, a country map, category and business-type bar charts, a country summary table, and fiscal-year slicers.'],
    ],
    findings: ['Bikes led the product categories by revenue.', 'Warehouses and Value Added Resellers were the highest-revenue business types.', 'The United States was the top-performing country by sales.'],
  },
  {
    slug: 'executive-financial', number: '03', title: 'Executive Financial Performance Report Dashboard', category: 'FINANCIAL REPORTING', tools: ['Power BI', 'Power Query', 'DAX', 'Excel'],
    description: 'An executive view of sales, profit, and units sold across products, customer segments, countries, and months.',
    overview: 'I created a financial reporting dashboard to monitor company-wide sales, profit, and unit performance. It gives executives a clear view of monthly sales patterns, product and segment performance, and the geographic distribution of sales.',
    objective: 'Uncover financial sales insights across countries, customer segments, and product categories to support business planning and performance evaluation.',
    source: 'An Excel spreadsheet containing sales transactions, product information, customer segments, geographic sales breakdowns, and monthly financial metrics.',
    image: image('6837e8a945b5d156a598aa9d_Screenshot%202025-05-29%20125303.png'),
    gallery: [image('684a8362d7813c801a813507_Screenshot%202025-06-12%20153534.png'), image('684a8369e8fe5388090f0c58_Screenshot%202025-06-12%20153544.png')],
    file: 'https://drive.google.com/file/d/1TBUBNpX9itUYzWCt-dr_E1IOhT0vfcQI/view?usp=sharing', demo: 'https://drive.google.com/file/d/171CrpMWiEyFrEgpUPuLiBFXjWhnEmn8a/view?usp=sharing',
    process: [
      ['Explore', 'Reviewed the Excel data for structure and completeness before preparing it for analysis.'],
      ['Clean & transform', 'Organized field names, converted date, currency, and quantity types, removed redundant or null entries, and standardized country and product names.'],
      ['Model & measure', 'Structured reporting tables and relationships for country, segment, and product. Built DAX measures for total sales, total profit, and units sold.'],
      ['Visualize', 'Built financial KPIs, a monthly sales line chart, product and segment bar charts, a global sales map, and year and country filters.'],
    ],
    findings: ['The United States and Canada recorded the highest total sales.', 'Paseo was the best-selling product.', 'Government and Small Business contributed the most revenue.', 'Sales peaks appeared mid-year and late in 2014.'],
  },
  {
    slug: 'logistics-orders', number: '04', title: 'Logistics Order Analytics Dashboard', category: 'OPERATIONS ANALYTICS', tools: ['Power BI', 'Power Query', 'DAX', 'Excel'],
    description: 'Tracking delivery status, client service levels, and the geographic origins of late orders for logistics operations.',
    overview: 'I developed a logistics dashboard to help process analysts monitor order delivery status, client performance, and trends across years. The report brings service quality, late-order origins, and operational trends into an interactive overview.',
    objective: 'Analyze delivery performance, client service levels, and delivery trends to support operational decisions.',
    source: 'Excel and PDF sources containing order statuses, volumes, dates, client details, and business documentation for service benchmarks.',
    image: image('6837da5296fc20c65e8e4f53_Screenshot%202025-05-29%20115021.png'),
    gallery: [image('684a6d3bb3b23b8706d8ca1f_Screenshot%202025-06-12%20140029.png'), image('684a6d538c3e258c08bf19f8_Screenshot%202025-06-12%20140053.png')],
    file: 'https://drive.google.com/file/d/1kvcus8MnTYOQWmkhzghCi2ohWos6deZh/view?usp=sharing', demo: 'https://drive.google.com/file/d/18liEhjnxWbMUURYBNS0Mwfg0J0OULPni/view?usp=sharing',
    process: [
      ['Explore', 'Reviewed the Excel sheets and source documentation to understand order records and service information.'],
      ['Clean & transform', 'Imported Excel and PDF data, standardized fields and types, handled missing values, and categorized deliveries as On Time, Late, or Not Delivered.'],
      ['Model & measure', 'Related Orders, Clients, and Carriers. Created measures for total orders, late orders, on-time percentage, and client-specific performance.'],
      ['Visualize', 'Created order-status, client, and yearly charts, a late-order origin map, KPI cards for orders, revenue, volume, and weight, and carrier and invoicing-date slicers.'],
    ],
    findings: ['Highlighted client-specific delivery performance patterns.', 'Tracked delivery status trends across years.', 'Identified geographic origins of late deliveries for operational review.'],
  },
  {
    slug: 'coffee-sales', number: '05', title: 'Coffee Sales Analytics Dashboard', category: 'EXCEL ANALYTICS', tools: ['Excel', 'PivotTables', 'Charts', 'Slicers'],
    description: 'An end-to-end Excel dashboard exploring coffee sales trends, leading markets, and top customers from 2019–2022.',
    overview: 'I built this coffee sales dashboard entirely in Microsoft Excel, from data cleaning and transformation to PivotTable analysis and interactive reporting. It helps business owners explore sales trends, products, customers, and country performance.',
    objective: 'Organize and visualize coffee sales to support sales, inventory, and customer-targeting decisions using an accessible Excel reporting tool.',
    source: 'An Excel workbook with coffee sales records, dates, coffee types, sizes, roast types, loyalty-card usage, sales amounts, customer details, and product specifications.',
    image: new URL('./assets/coffee-sales.png', import.meta.url).href, gallery: [],
    process: [
      ['Explore & clean', 'Reviewed records for completeness, handled missing or incorrect entries, and standardized date, currency, and category formats.'],
      ['Transform', 'Created helper columns for roast type and loyalty-card status, formatted ranges as Excel Tables, and applied validation and sorting for quality control.'],
      ['Analyze', 'Built PivotTables summarizing sales by country, coffee type, and customer. Calculated country totals, top-five customers, and monthly trends.'],
      ['Visualize', 'Designed coffee-type sales trend charts, country and top-five customer bars, and slicers for month, roast type, size, and loyalty card.'],
    ],
    findings: ['The United States was the leading market contributor.', 'Identified the top five customers by total purchases.', 'Visualized coffee-type sales patterns from 2019 through 2022.'],
  },
{
  "slug": "oral-fluency-thesis",
  "number": "06",
  "title": "Oral Fluency Classification System",
  "category": "UNDERGRADUATE THESIS · MACHINE LEARNING",
  "tools": [
    "SVM",
    "SMO",
    "RFF–Nyström",
    "MFCC"
  ],
  "description": "A team-developed speech assessment system comparing baseline and enhanced SVM models for oral fluency classification.",
  "thesisTitle": "An Enhanced SVM Using SMO and Hybrid RFF–Nyström Kernel Approximation in Oral Fluency Classification for Speech Assessment",
  "institution": "University of Mindanao",
  "date": "July 2026",
  "team": [
    "Angel Nicole Caballero",
    "Maria Teressa Conde",
    "Shienna Laredo"
  ],
  "overview": "Our undergraduate thesis explores an enhanced Support Vector Machine approach to oral fluency classification for speech assessment. The accompanying application presents audio upload, model selection, dataset summaries, class distributions, and model performance comparisons in a dashboard.",
  "objective": "Compare a baseline SVM with an enhanced SVM using SMO and hybrid RFF–Nyström kernel approximation for classifying oral fluency from speech features.",
  "source": "The application dashboard lists the AAD dataset (1,424 samples, three classes, spontaneous speech) and the S0762 dataset (5,000 samples, four classes, read speech). The feature representation is shown as 66-dimensional MFCC features.",
  "gallery": [],
  "process": [
    [
      "Represent speech",
      "The system uses a 66-dimensional MFCC feature representation for the oral fluency classification task."
    ],
    [
      "Compare approaches",
      "The baseline uses an exact RBF kernel with standard SVC/libsvm optimization. The enhanced approach uses hybrid RFF–Nyström kernel approximation with SMO optimization, as described in the dashboard."
    ],
    [
      "Review performance",
      "The dashboard compares accuracy, precision, recall, and F1-score for the baseline and enhanced models on the AAD dataset."
    ],
    [
      "Present the application",
      "An application dashboard brings together model summaries, dataset and class distributions, audio upload controls, and results navigation."
    ]
  ],
  "findings": [
    "The supplied dashboard reports AAD accuracy of 82.09% for the baseline SVM and 85.39% for the enhanced SVM, a gain of 3.30 percentage points.",
    "Reported AAD precision increases from 82.48% to 85.58%, while F1-score increases from 82.21% to 85.43%.",
    "The dashboard shows a relatively balanced three-class AAD distribution and an imbalanced four-class S0762 distribution.",
    "These figures are the thesis results displayed in the application screenshot; they describe the AAD comparison shown."
  ]
,
"image": new URL("./assets/oral-fluency-dashboard.png", import.meta.url).href
},
]

