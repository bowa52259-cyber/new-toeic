// ============================================
// 題庫資料格式設計
// ============================================

/**
 * 題庫資料結構說明：
 * 
 * 1. grammar（文法題）：
 *    - id: 唯一識別碼
 *    - type: 'grammar'
 *    - question: 題目文字（英文）
 *    - questionZh: 題目中文翻譯（詳解時顯示）
 *    - options: 選項陣列 ['選項A', '選項B', ...]
 *    - optionsZh: 選項中文翻譯陣列（詳解時顯示）
 *    - answerIndex: 正確答案索引（0-based）
 *    - explanation: 中文解析
 *    - grammarPoint: 關鍵文法說明
 * 
 * 2. cloze（段落填空）：
 *    - id: 唯一識別碼
 *    - type: 'cloze'
 *    - passage: 段落文字，用 {{0}}, {{1}} 標記空格位置
 *    - options: 選項陣列，每個元素對應一個空格 [['選項A1', '選項B1', ...], ['選項A2', '選項B2', ...]]
 *    - answers: 正確答案索引陣列 [0, 1, ...]
 *    - explanation: 中文解析
 * 
 * 3. reading（閱讀測驗）：
 *    - id: 唯一識別碼
 *    - type: 'reading'
 *    - passages: 文章陣列（支援單篇、雙篇、三篇）
 *      - 單篇：passages: [{ content: '文章內容', contentZh: '文章中文翻譯', type: 'email/announcement/etc', title: '標題' }]
 *      - 雙篇：passages: [{...}, {...}]
 *      - 三篇：passages: [{...}, {...}, {...}]
 *      - 每個 passage 物件可包含：
 *        - content: 英文文章內容
 *        - contentZh: 中文翻譯（詳解時顯示）
 *        - type: 文章類型
 *        - title: 標題
 *    - chart: 可選，圖表資料（HTML 表格字串或 null）
 *    - questions: 題目陣列，每題包含：
 *      - question: 題目文字（英文）
 *      - questionZh: 題目中文翻譯（可選，詳解時顯示）
 *      - options: 選項陣列（英文）
 *      - optionsZh: 選項中文翻譯陣列（可選，詳解時顯示）
 *      - answerIndex: 正確答案索引
 *      - explanation: 中文解析
 *    - category: 主題分類（通訊/公告/廣告/文件/行程/資訊/人資/說明）
 */

// ============================================
// 原創商業情境題庫
// ============================================

// 題庫資料（包含文法題、段落填空、閱讀測驗）
const questionBank = [
    // 文法題範例
    {
        id: 'g1',
        type: 'grammar',
        question: 'The manager asked all employees _____ the meeting room by 3 PM.',
        questionZh: '經理要求所有員工在下午 3 點前 _____ 會議室。',
        options: [
            'to leave',
            'leaving',
            'left',
            'leave'
        ],
        optionsZh: [
            '離開',
            '正在離開',
            '已離開',
            '離開（原形）'
        ],
        answerIndex: 0,
        explanation: '本題考驗動詞 ask 的用法。ask + 人 + to V 表示「要求某人做某事」，因此正確答案為 (A) to leave。',
        grammarPoint: 'ask + 人 + to V（要求某人做某事）'
    },
    {
        id: 'g2',
        type: 'grammar',
        question: 'Neither the manager nor the employees _____ satisfied with the new policy.',
        questionZh: '經理和員工都 _____ 對新政策感到滿意。',
        options: [
            'is',
            'are',
            'was',
            'were'
        ],
        optionsZh: [
            '是（單數現在式）',
            '是（複數現在式）',
            '是（單數過去式）',
            '是（複數過去式）'
        ],
        answerIndex: 1,
        explanation: 'Neither A nor B 的動詞要與靠近的主詞一致（就近原則）。本題靠近動詞的是 employees（複數），因此用 are。',
        grammarPoint: 'Neither A nor B 的動詞就近原則'
    },
    {
        id: 'g3',
        type: 'grammar',
        question: 'The report _____ by the marketing team last week is now available online.',
        questionZh: '上週由行銷團隊 _____ 的報告現在可以在線上下載。',
        options: [
            'prepared',
            'preparing',
            'was prepared',
            'to prepare'
        ],
        optionsZh: [
            '準備的（過去分詞）',
            '正在準備的（現在分詞）',
            '被準備的（被動語態）',
            '準備（不定詞）'
        ],
        answerIndex: 0,
        explanation: '本題為過去分詞當形容詞的用法。The report prepared by... 表示「由...準備的報告」，prepared 修飾 report。',
        grammarPoint: '過去分詞當形容詞（被動語態的形容詞用法）'
    },

    // 段落填空題範例
    {
        id: 'c1',
        type: 'cloze',
        passage: 'The company is planning to {{0}} its operations to Southeast Asia next year. This expansion {{1}} will create over 200 new jobs and {{2}} the local economy significantly.',
        options: [
            ['expand', 'expanding', 'expanded', 'expansion'],
            ['decision', 'decide', 'decisive', 'deciding'],
            ['benefit', 'beneficial', 'benefits', 'benefiting']
        ],
        answers: [0, 0, 2],
        explanation: '第一空：to 後面接原形動詞 expand。第二空：需要名詞 decision（決定）作為主詞。第三空：will 後面接原形動詞，但這裡需要及物動詞，benefit 當動詞時是「使受益」的意思，符合句意。'
    },
    {
        id: 'c2',
        type: 'cloze',
        passage: 'Many employees {{0}} working from home since the pandemic began. This {{1}} has proven to be {{2}} for both the company and its staff.',
        options: [
            ['prefer', 'preferred', 'preferring', 'preference'],
            ['arrangement', 'arrange', 'arranging', 'arranged'],
            ['beneficial', 'benefit', 'benefited', 'benefiting']
        ],
        answers: [0, 0, 0],
        explanation: '第一空：since 表示「自從」，通常與現在完成式連用，但這裡 prefer 是狀態動詞，可用現在式。第二空：需要名詞 arrangement（安排）。第三空：be 動詞後面接形容詞 beneficial（有益的）。'
    },

    // 閱讀測驗範例
    {
        id: 'r1',
        type: 'reading',
        passage: 'The annual company retreat will be held at the Grand Mountain Resort from March 15 to March 17. All employees are required to attend, as important announcements about the company\'s future direction will be made. The retreat includes team-building activities, strategy sessions, and networking opportunities. Transportation will be provided from the main office at 8 AM on March 15.',
        questions: [
            {
                question: 'When will the company retreat take place?',
                options: [
                    'March 13-15',
                    'March 15-17',
                    'March 17-19',
                    'March 20-22'
                ],
                answerIndex: 1,
                explanation: '文章第一句明確指出「from March 15 to March 17」，因此正確答案為 (B) March 15-17。'
            },
            {
                question: 'What is mentioned as a reason for mandatory attendance?',
                options: [
                    'Team-building activities',
                    'Important company announcements',
                    'Networking opportunities',
                    'Transportation arrangements'
                ],
                answerIndex: 1,
                explanation: '文章提到「important announcements about the company\'s future direction will be made」，這是要求全員參加的原因，因此答案為 (B)。'
            },
            {
                question: 'Where will employees depart from on March 15?',
                options: [
                    'Grand Mountain Resort',
                    'The main office',
                    'The airport',
                    'Not specified in the passage'
                ],
                answerIndex: 1,
                explanation: '文章最後一句提到「Transportation will be provided from the main office at 8 AM on March 15」，因此答案為 (B) The main office。'
            }
        ]
    },
    {
        id: 'r2',
        type: 'reading',
        passage: 'Effective communication in the workplace is essential for productivity and team cohesion. Research shows that teams with clear communication channels experience 25% higher productivity rates. However, many organizations struggle with communication barriers, including language differences, cultural misunderstandings, and technological challenges. To address these issues, companies are increasingly investing in communication training programs and collaborative tools.',
        questions: [
            {
                question: 'According to the passage, what is the productivity increase for teams with clear communication?',
                options: [
                    '15%',
                    '20%',
                    '25%',
                    '30%'
                ],
                answerIndex: 2,
                explanation: '文章明確指出「teams with clear communication channels experience 25% higher productivity rates」，因此答案為 (C) 25%。'
            },
            {
                question: 'What is NOT mentioned as a communication barrier?',
                options: [
                    'Language differences',
                    'Cultural misunderstandings',
                    'Technological challenges',
                    'Lack of training programs'
                ],
                answerIndex: 3,
                explanation: '文章提到語言差異、文化誤解和技術挑戰都是溝通障礙，但訓練計畫是解決方案而非障礙，因此答案為 (D)。'
            }
        ]
    },

    // ============================================
    // 原創商業情境閱讀測驗題目
    // ============================================

    // 📧 通訊類 - 單篇閱讀 (Email)
    {
        id: 'r_email_001',
        type: 'reading',
        category: '通訊類',
        passages: [{
            title: 'Email',
            type: 'email',
            content: `From: sarah.chen@techcorp.com
To: marketing.team@techcorp.com
Subject: Q4 Marketing Campaign Review Meeting
Date: November 15, 2024

Dear Marketing Team,

I would like to schedule a review meeting for our Q4 marketing campaign on November 22, 2024, at 2:00 PM in Conference Room B. Please prepare a brief presentation covering the following topics:

1. Campaign performance metrics
2. Budget utilization
3. Customer feedback analysis
4. Recommendations for Q1 2025

Please confirm your attendance by November 18. If you have any scheduling conflicts, please contact my assistant, Michael Lin, at extension 3421.

Best regards,
Sarah Chen
Marketing Director`,
            contentZh: `寄件人：sarah.chen@techcorp.com
收件人：marketing.team@techcorp.com
主旨：第四季行銷活動檢討會議
日期：2024 年 11 月 15 日

親愛的行銷團隊：

我想安排一場第四季行銷活動的檢討會議，時間為 2024 年 11 月 22 日下午 2:00，地點在 B 會議室。請準備一份簡報，涵蓋以下主題：

1. 活動表現指標
2. 預算使用情況
3. 客戶回饋分析
4. 2025 年第一季的建議

請於 11 月 18 日前確認您的出席。如果您有任何時間衝突，請聯繫我的助理 Michael Lin，分機 3421。

此致
Sarah Chen
行銷總監`
        }],
        questions: [
            {
                question: 'What is the main purpose of this email?',
                questionZh: '這封電子郵件的主要目的是什麼？',
                options: [
                    'To announce a new marketing campaign',
                    'To schedule a review meeting',
                    'To request budget approval',
                    'To introduce a new team member'
                ],
                optionsZh: [
                    '宣布新的行銷活動',
                    '安排檢討會議',
                    '請求預算批准',
                    '介紹新團隊成員'
                ],
                answerIndex: 1,
                explanation: '郵件開頭明確提到「I would like to schedule a review meeting」，因此主要目的是安排檢討會議，答案為 (B)。'
            },
            {
                question: 'When is the meeting scheduled?',
                options: [
                    'November 15, 2024',
                    'November 18, 2024',
                    'November 22, 2024',
                    'Not specified'
                ],
                answerIndex: 2,
                explanation: '郵件中明確指出會議時間為「November 22, 2024, at 2:00 PM」，因此答案為 (C)。'
            },
            {
                question: 'What should team members prepare for the meeting?',
                options: [
                    'A detailed budget proposal',
                    'A brief presentation on campaign performance',
                    'Customer contact information',
                    'Q1 marketing materials'
                ],
                answerIndex: 1,
                explanation: '郵件要求準備「a brief presentation covering」四個主題，包括活動表現指標、預算使用等，因此答案為 (B)。'
            }
        ]
    },

    // 📢 公告類 - 單篇閱讀 (Office Announcement)
    {
        id: 'r_announce_001',
        type: 'reading',
        category: '公告類',
        passages: [{
            title: 'Office Announcement',
            type: 'announcement',
            content: `OFFICE ANNOUNCEMENT

Effective January 1, 2025, TechCorp will implement a new flexible working hours policy. All employees will be required to be present in the office during core hours (10:00 AM - 3:00 PM), but may choose their start and end times outside this window.

Key points:
- Core hours: 10:00 AM - 3:00 PM (mandatory)
- Flexible hours: 7:00 AM - 10:00 AM and 3:00 PM - 7:00 PM
- Employees must work a minimum of 8 hours per day
- This policy applies to all departments except Customer Service

Employees are required to submit their preferred schedule to their department manager by December 15, 2024. For questions, please contact HR at hr@techcorp.com.

Human Resources Department
November 20, 2024`
        }],
        questions: [
            {
                question: 'When will the new policy take effect?',
                options: [
                    'November 20, 2024',
                    'December 15, 2024',
                    'January 1, 2025',
                    'Not specified'
                ],
                answerIndex: 2,
                explanation: '公告第一句明確指出「Effective January 1, 2025」，因此新政策將於 2025 年 1 月 1 日生效，答案為 (C)。'
            },
            {
                question: 'Which department is NOT included in this policy?',
                options: [
                    'Marketing',
                    'Customer Service',
                    'Human Resources',
                    'All departments are included'
                ],
                answerIndex: 1,
                explanation: '公告明確指出「This policy applies to all departments except Customer Service」，因此客服部門不適用此政策，答案為 (B)。'
            }
        ]
    },

    // 📰 廣告類 - 單篇閱讀 (Product Advertisement)
    {
        id: 'r_ad_001',
        type: 'reading',
        category: '廣告類',
        passages: [{
            title: 'Product Advertisement',
            type: 'advertisement',
            content: `INTRODUCING SMARTWATCH PRO X

The latest innovation in wearable technology is here! SmartWatch Pro X combines cutting-edge health monitoring with seamless connectivity.

Features:
• 7-day battery life
• Real-time heart rate monitoring
• GPS tracking for outdoor activities
• Water-resistant up to 50 meters
• Compatible with iOS and Android

Special Launch Offer:
Pre-order now and save $150! Regular price: $399. Pre-order price: $249. Offer valid until December 31, 2024.

Visit www.smartwatchpro.com or call 1-800-SMART-WATCH to order today.

Limited quantities available. Free shipping on all orders.`
        }],
        questions: [
            {
                question: 'What is the regular price of SmartWatch Pro X?',
                options: [
                    '$150',
                    '$249',
                    '$399',
                    'Not mentioned'
                ],
                answerIndex: 2,
                explanation: '廣告中明確指出「Regular price: $399」，因此原價為 399 美元，答案為 (C)。'
            },
            {
                question: 'How long does the special offer last?',
                options: [
                    'Until the product is sold out',
                    'Until December 31, 2024',
                    'For the first 100 orders',
                    'Indefinitely'
                ],
                answerIndex: 1,
                explanation: '廣告明確指出「Offer valid until December 31, 2024」，因此優惠期限至 2024 年 12 月 31 日，答案為 (B)。'
            }
        ]
    },

    // 📊 資訊類 - 含圖表 (Business Report with Chart)
    {
        id: 'r_report_001',
        type: 'reading',
        category: '資訊類',
        passages: [{
            title: 'Quarterly Sales Report',
            type: 'report',
            content: `Q3 2024 SALES PERFORMANCE REPORT

Executive Summary:
Our Q3 sales performance exceeded expectations, with total revenue reaching $2.8 million, representing a 15% increase compared to Q2. The growth was primarily driven by strong performance in the technology sector and successful expansion into new markets.

Key Highlights:
- Technology products: 45% of total sales
- Consumer goods: 30% of total sales
- Services: 25% of total sales

Regional Performance:
The Asia-Pacific region showed the strongest growth at 22%, followed by North America at 18% and Europe at 12%. Our new office in Singapore contributed significantly to the Asia-Pacific results.

Outlook:
We anticipate continued growth in Q4, with projected revenue of $3.1 million.`
        }],
        chart: `<table>
            <thead>
                <tr>
                    <th>Product Category</th>
                    <th>Q2 Sales ($)</th>
                    <th>Q3 Sales ($)</th>
                    <th>Growth (%)</th>
                </tr>
            </thead>
            <tbody>
                <tr>
                    <td>Technology</td>
                    <td>1,080,000</td>
                    <td>1,260,000</td>
                    <td>16.7</td>
                </tr>
                <tr>
                    <td>Consumer Goods</td>
                    <td>720,000</td>
                    <td>840,000</td>
                    <td>16.7</td>
                </tr>
                <tr>
                    <td>Services</td>
                    <td>600,000</td>
                    <td>700,000</td>
                    <td>16.7</td>
                </tr>
                <tr>
                    <td><strong>Total</strong></td>
                    <td><strong>2,400,000</strong></td>
                    <td><strong>2,800,000</strong></td>
                    <td><strong>16.7</strong></td>
                </tr>
            </tbody>
        </table>`,
        questions: [
            {
                question: 'What was the total Q3 sales revenue?',
                options: [
                    '$2.4 million',
                    '$2.8 million',
                    '$3.1 million',
                    'Not specified'
                ],
                answerIndex: 1,
                explanation: '報告明確指出「total revenue reaching $2.8 million」，圖表也顯示總計為 2,800,000 美元，因此答案為 (B)。'
            },
            {
                question: 'Which product category had the highest sales in Q3?',
                options: [
                    'Consumer Goods',
                    'Services',
                    'Technology',
                    'All categories were equal'
                ],
                answerIndex: 2,
                explanation: '報告指出「Technology products: 45% of total sales」，圖表也顯示 Technology 類別銷售額最高（1,260,000），因此答案為 (C)。'
            },
            {
                question: 'According to the chart, what was the Q2 sales for Consumer Goods?',
                options: [
                    '$600,000',
                    '$720,000',
                    '$840,000',
                    '$1,080,000'
                ],
                answerIndex: 1,
                explanation: '圖表中 Consumer Goods 的 Q2 Sales 欄位顯示為 720,000 美元，因此答案為 (B)。'
            }
        ]
    },

    // 📧 通訊類 - 雙篇閱讀 (Email Exchange)
    {
        id: 'r_email_dual_001',
        type: 'reading',
        category: '通訊類',
        passages: [
            {
                title: 'Email 1',
                type: 'email',
                content: `From: james.wilson@globaltrade.com
To: procurement@supplierco.com
Subject: Order Inquiry - Office Furniture
Date: October 10, 2024

Dear Procurement Team,

We are interested in purchasing 50 ergonomic office chairs and 30 standing desks for our new office space. Could you please provide:

1. Current pricing for bulk orders
2. Available delivery dates
3. Warranty information
4. Payment terms

We need the furniture delivered by November 30, 2024. Please send your quotation by October 20, 2024.

Thank you,
James Wilson
Facilities Manager
Global Trade Inc.`
            },
            {
                title: 'Email 2',
                type: 'email',
                content: `From: procurement@supplierco.com
To: james.wilson@globaltrade.com
Subject: Re: Order Inquiry - Office Furniture
Date: October 12, 2024

Dear Mr. Wilson,

Thank you for your inquiry. We are pleased to provide the following information:

Pricing:
- Ergonomic chairs: $180 each (bulk discount: 10% off for orders over 40 units)
- Standing desks: $450 each (bulk discount: 15% off for orders over 25 units)

Delivery: We can deliver by November 25, 2024, which meets your deadline.

Warranty: All products come with a 5-year warranty covering manufacturing defects.

Payment: We require 30% deposit upon order confirmation, with the balance due upon delivery.

Please let us know if you would like to proceed with this order.

Best regards,
Lisa Chen
Procurement Manager
Supplier Co.`
            }
        ],
        questions: [
            {
                question: 'What is the deadline for furniture delivery mentioned in the first email?',
                options: [
                    'October 20, 2024',
                    'October 30, 2024',
                    'November 25, 2024',
                    'November 30, 2024'
                ],
                answerIndex: 3,
                explanation: '第一封郵件明確指出「We need the furniture delivered by November 30, 2024」，因此交貨期限為 11 月 30 日，答案為 (D)。'
            },
            {
                question: 'What discount is available for the standing desks?',
                options: [
                    '10%',
                    '15%',
                    '20%',
                    'No discount'
                ],
                answerIndex: 1,
                explanation: '第二封郵件明確指出「Standing desks: $450 each (bulk discount: 15% off for orders over 25 units)」，因此站立桌的折扣為 15%，答案為 (B)。'
            },
            {
                question: 'What percentage of payment is required as a deposit?',
                options: [
                    '25%',
                    '30%',
                    '50%',
                    '100%'
                ],
                answerIndex: 1,
                explanation: '第二封郵件明確指出「We require 30% deposit upon order confirmation」，因此訂金為 30%，答案為 (B)。'
            }
        ]
    },

    // 📅 行程類 - 單篇閱讀 (Meeting Schedule)
    {
        id: 'r_schedule_001',
        type: 'reading',
        category: '行程類',
        passages: [{
            title: 'Conference Agenda',
            type: 'schedule',
            content: `ANNUAL BUSINESS CONFERENCE 2024
December 5-7, 2024
Grand Convention Center, San Francisco

DAY 1 - December 5
8:00 AM - 9:00 AM: Registration & Welcome Breakfast
9:00 AM - 10:30 AM: Opening Keynote: "Future of Digital Business"
10:30 AM - 11:00 AM: Coffee Break
11:00 AM - 12:30 PM: Workshop A: "Marketing Strategies"
11:00 AM - 12:30 PM: Workshop B: "Financial Planning"
12:30 PM - 2:00 PM: Lunch & Networking
2:00 PM - 3:30 PM: Panel Discussion: "Industry Trends"
3:30 PM - 4:00 PM: Afternoon Break
4:00 PM - 5:30 PM: Case Study Presentations

DAY 2 - December 6
9:00 AM - 10:30 AM: Keynote: "Leadership in Changing Times"
10:30 AM - 12:00 PM: Concurrent Sessions
12:00 PM - 1:30 PM: Awards Ceremony & Lunch
1:30 PM - 5:00 PM: Industry Exhibition

DAY 3 - December 7
9:00 AM - 11:00 AM: Closing Session & Q&A
11:00 AM - 12:00 PM: Conference Wrap-up`
        }],
        questions: [
            {
                question: 'How long does the conference last?',
                options: [
                    '1 day',
                    '2 days',
                    '3 days',
                    '4 days'
                ],
                answerIndex: 2,
                explanation: '議程顯示會議從 December 5 到 December 7，共 3 天，因此答案為 (C)。'
            },
            {
                question: 'What happens at 12:00 PM on Day 2?',
                options: [
                    'Keynote speech',
                    'Awards Ceremony & Lunch',
                    'Industry Exhibition',
                    'Conference Wrap-up'
                ],
                answerIndex: 1,
                explanation: 'Day 2 的議程明確顯示「12:00 PM - 1:30 PM: Awards Ceremony & Lunch」，因此答案為 (B)。'
            },
            {
                question: 'On Day 1, what sessions run simultaneously at 11:00 AM?',
                options: [
                    'Keynote and Workshop A',
                    'Workshop A and Workshop B',
                    'Panel Discussion and Case Studies',
                    'No simultaneous sessions'
                ],
                answerIndex: 1,
                explanation: 'Day 1 的議程顯示「11:00 AM - 12:30 PM: Workshop A」和「11:00 AM - 12:30 PM: Workshop B」同時進行，因此答案為 (B)。'
            }
        ]
    },

    // 🧾 文件類 - 單篇閱讀 (Invoice)
    {
        id: 'r_doc_001',
        type: 'reading',
        category: '文件類',
        passages: [{
            title: 'Invoice',
            type: 'invoice',
            content: `INVOICE #INV-2024-0847
Date: November 18, 2024

Bill To:
TechSolutions Inc.
123 Business Avenue
San Francisco, CA 94105

Description                    Quantity    Unit Price    Total
─────────────────────────────────────────────────────────────
Software License (Annual)           5        $2,500    $12,500
Technical Support Package           5        $1,200     $6,000
Installation Service                1        $3,500     $3,500
─────────────────────────────────────────────────────────────
Subtotal:                                          $22,000
Tax (8.5%):                                         $1,870
─────────────────────────────────────────────────────────────
TOTAL DUE:                                         $23,870

Payment Terms: Net 30
Due Date: December 18, 2024

Thank you for your business!
For payment inquiries, contact: billing@softwaresupplier.com`
        }],
        questions: [
            {
                question: 'What is the total amount due on this invoice?',
                options: [
                    '$22,000',
                    '$23,870',
                    '$24,500',
                    '$25,370'
                ],
                answerIndex: 1,
                explanation: '發票明確顯示「TOTAL DUE: $23,870」，因此應付總額為 23,870 美元，答案為 (B)。'
            },
            {
                question: 'When is the payment due?',
                options: [
                    'November 18, 2024',
                    'December 18, 2024',
                    '30 days from invoice date',
                    'Not specified'
                ],
                answerIndex: 1,
                explanation: '發票明確指出「Due Date: December 18, 2024」，因此付款期限為 12 月 18 日，答案為 (B)。'
            }
        ]
    },

    // 🏢 人資類 - 單篇閱讀 (Job Posting)
    {
        id: 'r_hr_001',
        type: 'reading',
        category: '人資類',
        passages: [{
            title: 'Job Posting',
            type: 'job_posting',
            content: `SENIOR MARKETING MANAGER

Company: GlobalTech Solutions
Location: New York, NY (Hybrid - 3 days in office)
Type: Full-time
Salary Range: $90,000 - $120,000

Job Description:
We are seeking an experienced Marketing Manager to lead our digital marketing initiatives. The ideal candidate will have at least 5 years of experience in B2B marketing, strong analytical skills, and proven success in managing multi-channel campaigns.

Responsibilities:
- Develop and execute comprehensive marketing strategies
- Manage a team of 4 marketing specialists
- Analyze market trends and competitor activities
- Oversee annual marketing budget of $2.5 million
- Collaborate with sales and product teams

Requirements:
- Bachelor's degree in Marketing or related field
- 5+ years of marketing experience
- Proficiency in marketing analytics tools
- Excellent communication and leadership skills

Benefits:
- Health, dental, and vision insurance
- 401(k) with company match
- 20 days paid vacation
- Professional development budget

To apply, please send your resume and cover letter to careers@globaltech.com by December 1, 2024.`
        }],
        questions: [
            {
                question: 'What is the minimum years of experience required for this position?',
                options: [
                    '3 years',
                    '4 years',
                    '5 years',
                    'Not specified'
                ],
                answerIndex: 2,
                explanation: '職位描述明確要求「at least 5 years of experience」和「5+ years of marketing experience」，因此最低要求為 5 年，答案為 (C)。'
            },
            {
                question: 'What is the application deadline?',
                options: [
                    'November 30, 2024',
                    'December 1, 2024',
                    'December 15, 2024',
                    'Not specified'
                ],
                answerIndex: 1,
                explanation: '職位公告明確指出「by December 1, 2024」，因此申請截止日期為 12 月 1 日，答案為 (B)。'
            },
            {
                question: 'How many team members would this position manage?',
                options: [
                    '2',
                    '3',
                    '4',
                    '5'
                ],
                answerIndex: 2,
                explanation: '職位描述明確指出「Manage a team of 4 marketing specialists」，因此需要管理 4 名團隊成員，答案為 (C)。'
            }
        ]
    },

    // 🛠 說明類 - 單篇閱讀 (User Manual)
    {
        id: 'r_guide_001',
        type: 'reading',
        category: '說明類',
        passages: [{
            title: 'User Manual',
            type: 'manual',
            content: `QUICK START GUIDE - PROJECT MANAGEMENT SOFTWARE

Getting Started:
1. Download the software from www.pmsoftware.com/download
2. Install the application (system requirements: Windows 10 or macOS 10.14+)
3. Launch the program and create your account
4. Complete the initial setup wizard

Creating Your First Project:
- Click "New Project" from the dashboard
- Enter project name and select a template
- Set project start and end dates
- Add team members by email invitation

Key Features:
- Task Management: Create, assign, and track tasks with due dates
- Team Collaboration: Real-time chat and file sharing
- Reporting: Generate progress reports and analytics
- Integration: Connect with popular tools like Slack and Google Drive

Troubleshooting:
If you experience login issues, please:
1. Verify your email and password
2. Check your internet connection
3. Clear browser cache (for web version)
4. Contact support at support@pmsoftware.com

For detailed documentation, visit: help.pmsoftware.com`
        }],
        questions: [
            {
                question: 'What is the first step to get started with the software?',
                options: [
                    'Create an account',
                    'Download the software',
                    'Complete the setup wizard',
                    'Launch the program'
                ],
                answerIndex: 1,
                explanation: '使用指南明確指出第一步為「Download the software from www.pmsoftware.com/download」，因此答案為 (B)。'
            },
            {
                question: 'What should users do if they experience login issues?',
                options: [
                    'Reinstall the software',
                    'Contact support immediately',
                    'Verify email and password first',
                    'Update the operating system'
                ],
                answerIndex: 2,
                explanation: '故障排除部分明確指出第一步為「Verify your email and password」，因此答案為 (C)。'
            }
        ]
    },

    // 📧 通訊類 - 三篇閱讀 (Email Chain)
    {
        id: 'r_email_triple_001',
        type: 'reading',
        category: '通訊類',
        passages: [
            {
                title: 'Email 1',
                type: 'email',
                content: `From: david.kim@innovatecorp.com
To: events@conferencecenter.com
Subject: Conference Room Booking Inquiry
Date: October 25, 2024

Dear Events Team,

We are planning a corporate training event for 120 participants on December 10, 2024. We require:
- A main conference hall with audio-visual equipment
- 3 breakout rooms for smaller group sessions
- Catering services for lunch and two coffee breaks
- High-speed Wi-Fi access

Could you please provide availability and pricing information? We need to confirm by November 5, 2024.

Thank you,
David Kim
Event Coordinator
InnovateCorp`
            },
            {
                title: 'Email 2',
                type: 'email',
                content: `From: events@conferencecenter.com
To: david.kim@innovatecorp.com
Subject: Re: Conference Room Booking Inquiry
Date: October 27, 2024

Dear Mr. Kim,

Thank you for your inquiry. We are pleased to confirm availability for your event on December 10, 2024.

Pricing:
- Main conference hall: $1,500 (includes A/V equipment)
- Breakout rooms (3): $300 each
- Catering (lunch + 2 breaks): $45 per person
- Wi-Fi: Complimentary

Total estimated cost: $12,900

We can hold this reservation until November 5, 2024. To confirm, please send a 50% deposit.

Best regards,
Maria Rodriguez
Events Manager
Grand Conference Center`
            },
            {
                title: 'Email 3',
                type: 'email',
                content: `From: david.kim@innovatecorp.com
To: events@conferencecenter.com
Subject: Re: Conference Room Booking Inquiry - Confirmation
Date: October 29, 2024

Dear Ms. Rodriguez,

Thank you for the detailed information. We would like to proceed with the booking. I have a few additional requests:

1. Could we have the breakout rooms available from 8:00 AM for setup?
2. We need vegetarian and gluten-free meal options for approximately 15 participants
3. Is it possible to extend the main hall rental until 6:00 PM? (originally until 5:00 PM)

Please confirm if these arrangements are possible and provide the updated total cost. I will send the deposit payment immediately upon confirmation.

Best regards,
David Kim
Event Coordinator
InnovateCorp`
            }
        ],
        questions: [
            {
                question: 'How many participants will attend the event?',
                options: [
                    '100',
                    '120',
                    '150',
                    'Not specified'
                ],
                answerIndex: 1,
                explanation: '第一封郵件明確指出「a corporate training event for 120 participants」，因此參與人數為 120 人，答案為 (B)。'
            },
            {
                question: 'What is the estimated total cost mentioned in the second email?',
                options: [
                    '$10,900',
                    '$12,900',
                    '$13,500',
                    'Not specified'
                ],
                answerIndex: 1,
                explanation: '第二封郵件明確指出「Total estimated cost: $12,900」，因此預估總成本為 12,900 美元，答案為 (B)。'
            },
            {
                question: 'What additional request does David make in the third email?',
                options: [
                    'Additional breakout rooms',
                    'Extended rental time for the main hall',
                    'Free Wi-Fi upgrade',
                    'Discount on catering'
                ],
                answerIndex: 1,
                explanation: '第三封郵件明確要求「Is it possible to extend the main hall rental until 6:00 PM?」，因此要求延長主會場租用時間，答案為 (B)。'
            }
        ]
    }
];

// ============================================
// 應用程式狀態管理
// ============================================

class QuizApp {
    constructor() {
        // 將所有題目展開為單一題目陣列（閱讀測驗會展開為多題）
        this.allQuestions = this.flattenQuestions(questionBank);
        this.currentQuestionIndex = 0;
        this.userAnswers = {}; // { questionIndex: answer }
        this.isCompleted = false;
        
        this.init();
    }

    /**
     * 將題庫展開為單一題目陣列
     * 閱讀測驗的每個子題目都會成為獨立題目
     */
    flattenQuestions(bank) {
        const flattened = [];
        bank.forEach(item => {
            if (item.type === 'reading') {
                // 閱讀測驗：每個子題目成為獨立題目
                item.questions.forEach((q, qIndex) => {
                    flattened.push({
                        id: `${item.id}-q${qIndex + 1}`,
                        type: 'reading',
                        parentId: item.id,
                        passages: item.passages || (item.passage ? [{ content: item.passage, contentZh: item.passageZh || null, type: 'article', title: '' }] : []), // 支援新舊格式
                        chart: item.chart || null,
                        category: item.category || '',
                        question: q.question,
                        questionZh: q.questionZh || null,
                        options: q.options,
                        optionsZh: q.optionsZh || null,
                        answerIndex: q.answerIndex,
                        explanation: q.explanation,
                        questionIndex: qIndex
                    });
                });
            } else {
                // 文法題和段落填空題直接加入
                flattened.push(item);
            }
        });
        return flattened;
    }

    /**
     * 初始化應用程式
     */
    init() {
        this.loadProgress();
        this.setupEventListeners();
        this.checkResume();
    }

    /**
     * 設定事件監聽器
     */
    setupEventListeners() {
        // 開始按鈕
        document.getElementById('start-btn').addEventListener('click', () => {
            this.startQuiz();
        });

        // 繼續測驗按鈕
        document.getElementById('resume-btn').addEventListener('click', () => {
            this.resumeQuiz();
        });

        // 重新開始按鈕
        document.getElementById('restart-btn').addEventListener('click', () => {
            this.restartQuiz();
        });

        // 上一題按鈕
        document.getElementById('prev-btn').addEventListener('click', () => {
            this.prevQuestion();
        });

        // 下一題按鈕
        document.getElementById('next-btn').addEventListener('click', () => {
            this.nextQuestion();
        });

        // 交卷按鈕
        document.getElementById('submit-btn').addEventListener('click', () => {
            this.submitQuiz();
        });

        // 直接交卷按鈕
        document.getElementById('submit-early-btn').addEventListener('click', () => {
            this.submitQuizEarly();
        });

        // 重新測驗按鈕
        document.getElementById('restart-quiz-btn').addEventListener('click', () => {
            this.restartQuiz();
        });
    }

    /**
     * 檢查是否有未完成的測驗
     */
    checkResume() {
        const saved = localStorage.getItem('quizProgress');
        if (saved && !this.isCompleted) {
            const progress = JSON.parse(saved);
            if (progress.currentIndex < this.allQuestions.length) {
                document.getElementById('resume-info').style.display = 'block';
            }
        }
    }

    /**
     * 開始測驗
     */
    startQuiz() {
        this.currentQuestionIndex = 0;
        this.userAnswers = {};
        this.isCompleted = false;
        this.saveProgress();
        this.showScreen('quiz-screen');
        this.displayQuestion();
    }

    /**
     * 繼續測驗
     */
    resumeQuiz() {
        const saved = localStorage.getItem('quizProgress');
        if (saved) {
            const progress = JSON.parse(saved);
            this.currentQuestionIndex = progress.currentIndex;
            this.userAnswers = progress.answers || {};
            this.isCompleted = false;
        }
        this.showScreen('quiz-screen');
        this.displayQuestion();
    }

    /**
     * 重新開始測驗
     */
    restartQuiz() {
        localStorage.removeItem('quizProgress');
        localStorage.removeItem('quizResults');
        this.startQuiz();
    }

    /**
     * 顯示指定畫面
     */
    showScreen(screenId) {
        document.querySelectorAll('.screen').forEach(screen => {
            screen.classList.remove('active');
        });
        document.getElementById(screenId).classList.add('active');
    }

    /**
     * 顯示目前題目
     */
    displayQuestion() {
        const question = this.allQuestions[this.currentQuestionIndex];
        if (!question) return;

        // 更新進度
        this.updateProgress();
        
        // 更新題號和題型
        document.getElementById('question-number').textContent = 
            `${this.currentQuestionIndex + 1} / ${this.allQuestions.length}`;
        
        const typeNames = {
            'grammar': '文法題',
            'cloze': '段落填空',
            'reading': '閱讀測驗'
        };
        document.getElementById('question-type').textContent = typeNames[question.type];

        // 隱藏所有題目容器
        document.getElementById('grammar-question').style.display = 'none';
        document.getElementById('cloze-question').style.display = 'none';
        document.getElementById('reading-question').style.display = 'none';

        // 根據題型顯示對應內容
        if (question.type === 'grammar') {
            this.displayGrammarQuestion(question);
        } else if (question.type === 'cloze') {
            this.displayClozeQuestion(question);
        } else if (question.type === 'reading') {
            this.displayReadingQuestion(question);
        }

        // 更新導航按鈕狀態
        this.updateNavigationButtons();
    }

    /**
     * 顯示文法題
     */
    displayGrammarQuestion(question) {
        const container = document.getElementById('grammar-question');
        container.style.display = 'block';

        document.getElementById('grammar-question-text').textContent = question.question;

        const optionsContainer = document.getElementById('grammar-options');
        optionsContainer.innerHTML = '';

        question.options.forEach((option, index) => {
            const optionItem = document.createElement('div');
            optionItem.className = 'option-item';
            if (this.userAnswers[this.currentQuestionIndex] === index) {
                optionItem.classList.add('selected');
            }

            const radio = document.createElement('input');
            radio.type = 'radio';
            radio.name = 'grammar-option';
            radio.value = index;
            radio.id = `grammar-opt-${index}`;
            radio.checked = this.userAnswers[this.currentQuestionIndex] === index;
            radio.addEventListener('change', () => {
                this.userAnswers[this.currentQuestionIndex] = index;
                this.saveProgress();
                // 更新選中狀態
                document.querySelectorAll('#grammar-options .option-item').forEach(item => {
                    item.classList.remove('selected');
                });
                optionItem.classList.add('selected');
            });

            const label = document.createElement('label');
            label.htmlFor = `grammar-opt-${index}`;
            label.textContent = option;

            optionItem.appendChild(radio);
            optionItem.appendChild(label);
            optionsContainer.appendChild(optionItem);
        });
    }

    /**
     * 顯示段落填空題
     */
    displayClozeQuestion(question) {
        const container = document.getElementById('cloze-question');
        container.style.display = 'block';

        // 解析段落，找出所有空格位置
        const blanks = question.passage.match(/\{\{(\d+)\}\}/g) || [];
        let passageHTML = question.passage;

        // 替換空格標記為實際的選單
        blanks.forEach((blank, index) => {
            const blankNum = parseInt(blank.match(/\d+/)[0]);
            const selectId = `cloze-select-${blankNum}`;
            const select = document.createElement('select');
            select.id = selectId;
            select.className = 'cloze-select';
            
            // 加入空白選項
            const emptyOption = document.createElement('option');
            emptyOption.value = '';
            emptyOption.textContent = '請選擇';
            select.appendChild(emptyOption);

            // 加入選項
            question.options[blankNum].forEach((opt, optIndex) => {
                const option = document.createElement('option');
                option.value = optIndex;
                option.textContent = opt;
                if (this.userAnswers[this.currentQuestionIndex] && 
                    this.userAnswers[this.currentQuestionIndex][blankNum] === optIndex) {
                    option.selected = true;
                }
                select.appendChild(option);
            });

            select.addEventListener('change', () => {
                if (!this.userAnswers[this.currentQuestionIndex]) {
                    this.userAnswers[this.currentQuestionIndex] = {};
                }
                this.userAnswers[this.currentQuestionIndex][blankNum] = parseInt(select.value);
                this.saveProgress();
            });

            // 將 {{0}} 替換為選單的 HTML（稍後會插入）
            passageHTML = passageHTML.replace(blank, `<span class="cloze-blank" data-blank="${blankNum}"></span>`);
        });

        document.getElementById('cloze-passage').innerHTML = passageHTML;

        // 將選單插入到對應位置
        blanks.forEach((blank, index) => {
            const blankNum = parseInt(blank.match(/\d+/)[0]);
            const blankSpan = document.querySelector(`.cloze-blank[data-blank="${blankNum}"]`);
            if (blankSpan) {
                const select = document.createElement('select');
                select.className = 'cloze-select';
                
                const emptyOption = document.createElement('option');
                emptyOption.value = '';
                emptyOption.textContent = '請選擇';
                select.appendChild(emptyOption);

                question.options[blankNum].forEach((opt, optIndex) => {
                    const option = document.createElement('option');
                    option.value = optIndex;
                    option.textContent = opt;
                    if (this.userAnswers[this.currentQuestionIndex] && 
                        this.userAnswers[this.currentQuestionIndex][blankNum] === optIndex) {
                        option.selected = true;
                    }
                    select.appendChild(option);
                });

                select.addEventListener('change', () => {
                    if (!this.userAnswers[this.currentQuestionIndex]) {
                        this.userAnswers[this.currentQuestionIndex] = {};
                    }
                    this.userAnswers[this.currentQuestionIndex][blankNum] = parseInt(select.value);
                    this.saveProgress();
                });

                blankSpan.innerHTML = '';
                blankSpan.appendChild(select);
            }
        });
    }

    /**
     * 顯示閱讀測驗題
     */
    displayReadingQuestion(question) {
        const container = document.getElementById('reading-question');
        container.style.display = 'block';

        const passagesContainer = document.getElementById('reading-passages-container');
        passagesContainer.innerHTML = '';

        // 顯示多篇文章
        if (question.passages && question.passages.length > 0) {
            question.passages.forEach((passage, pIndex) => {
                const passageDiv = document.createElement('div');
                passageDiv.className = 'passage-item';
                
                if (question.passages.length > 1) {
                    const passageTitle = document.createElement('div');
                    passageTitle.className = 'passage-title';
                    passageTitle.textContent = passage.title || `Passage ${pIndex + 1}`;
                    passageDiv.appendChild(passageTitle);
                }
                
                const passageContent = document.createElement('div');
                passageContent.className = 'passage-text';
                passageContent.innerHTML = passage.content;
                passageDiv.appendChild(passageContent);
                
                passagesContainer.appendChild(passageDiv);
            });
        }

        // 顯示圖表（如果有）
        if (question.chart) {
            const chartDiv = document.createElement('div');
            chartDiv.className = 'chart-container';
            chartDiv.innerHTML = question.chart;
            passagesContainer.appendChild(chartDiv);
        }

        document.getElementById('reading-question-text').textContent = question.question;

        const optionsContainer = document.getElementById('reading-options');
        optionsContainer.innerHTML = '';

        question.options.forEach((option, index) => {
            const optionItem = document.createElement('div');
            optionItem.className = 'option-item';
            if (this.userAnswers[this.currentQuestionIndex] === index) {
                optionItem.classList.add('selected');
            }

            const radio = document.createElement('input');
            radio.type = 'radio';
            radio.name = 'reading-option';
            radio.value = index;
            radio.id = `reading-opt-${index}`;
            radio.checked = this.userAnswers[this.currentQuestionIndex] === index;
            radio.addEventListener('change', () => {
                this.userAnswers[this.currentQuestionIndex] = index;
                this.saveProgress();
                document.querySelectorAll('#reading-options .option-item').forEach(item => {
                    item.classList.remove('selected');
                });
                optionItem.classList.add('selected');
            });

            const label = document.createElement('label');
            label.htmlFor = `reading-opt-${index}`;
            label.textContent = option;

            optionItem.appendChild(radio);
            optionItem.appendChild(label);
            optionsContainer.appendChild(optionItem);
        });
    }

    /**
     * 更新進度條
     */
    updateProgress() {
        const progress = ((this.currentQuestionIndex + 1) / this.allQuestions.length) * 100;
        document.getElementById('progress-fill').style.width = `${progress}%`;
    }

    /**
     * 更新導航按鈕狀態
     */
    updateNavigationButtons() {
        const prevBtn = document.getElementById('prev-btn');
        const nextBtn = document.getElementById('next-btn');
        const submitBtn = document.getElementById('submit-btn');

        prevBtn.disabled = this.currentQuestionIndex === 0;

        if (this.currentQuestionIndex === this.allQuestions.length - 1) {
            nextBtn.style.display = 'none';
            submitBtn.style.display = 'inline-block';
        } else {
            nextBtn.style.display = 'inline-block';
            submitBtn.style.display = 'none';
        }
    }

    /**
     * 上一題
     */
    prevQuestion() {
        if (this.currentQuestionIndex > 0) {
            this.currentQuestionIndex--;
            this.displayQuestion();
        }
    }

    /**
     * 下一題
     */
    nextQuestion() {
        if (this.currentQuestionIndex < this.allQuestions.length - 1) {
            this.currentQuestionIndex++;
            this.displayQuestion();
        }
    }

    /**
     * 直接交卷（提前交卷）
     */
    submitQuizEarly() {
        // 計算已作答題數
        const answeredCount = Object.keys(this.userAnswers).length;
        const totalCount = this.allQuestions.length;
        const unansweredCount = totalCount - answeredCount;

        // 確認對話框
        let confirmMessage = `確定要現在交卷嗎？\n\n`;
        confirmMessage += `總題數：${totalCount} 題\n`;
        confirmMessage += `已作答：${answeredCount} 題\n`;
        if (unansweredCount > 0) {
            confirmMessage += `未作答：${unansweredCount} 題\n\n`;
            confirmMessage += `未作答的題目將視為錯誤。`;
        }

        if (confirm(confirmMessage)) {
            this.submitQuiz();
        }
    }

    /**
     * 交卷
     */
    submitQuiz() {
        this.isCompleted = true;
        this.calculateResults();
        this.showResults();
        this.saveResults();
        localStorage.removeItem('quizProgress'); // 清除進度
    }

    /**
     * 計算成績
     */
    calculateResults() {
        let correctCount = 0;
        const results = [];

        this.allQuestions.forEach((question, index) => {
            const userAnswer = this.userAnswers[index];
            let isCorrect = false;

            if (question.type === 'cloze') {
                // 段落填空：檢查所有空格是否都正確
                if (userAnswer && typeof userAnswer === 'object') {
                    isCorrect = question.answers.every((ans, i) => userAnswer[i] === ans);
                }
            } else {
                // 文法題和閱讀測驗：直接比較答案索引
                isCorrect = userAnswer === question.answerIndex;
            }

            if (isCorrect) correctCount++;

            results.push({
                question: question,
                userAnswer: userAnswer,
                isCorrect: isCorrect
            });
        });

        this.results = {
            total: this.allQuestions.length,
            correct: correctCount,
            incorrect: this.allQuestions.length - correctCount,
            details: results
        };
    }

    /**
     * 顯示成績結果
     */
    showResults() {
        this.showScreen('result-screen');

        document.getElementById('total-score').textContent = this.results.correct;
        document.getElementById('total-questions').textContent = this.results.total;
        document.getElementById('correct-count').textContent = this.results.correct;
        document.getElementById('incorrect-count').textContent = this.results.incorrect;

        // 顯示詳解
        const explanationsList = document.getElementById('explanations-list');
        explanationsList.innerHTML = '';

        this.results.details.forEach((result, index) => {
            const explanationItem = document.createElement('div');
            explanationItem.className = `explanation-item ${result.isCorrect ? 'correct' : 'incorrect'}`;

            const question = result.question;
            let explanationHTML = `
                <div class="explanation-header">
                    <span class="explanation-question-number">第 ${index + 1} 題</span>
                    <span class="explanation-status ${result.isCorrect ? 'correct' : 'incorrect'}">
                        ${result.isCorrect ? '✓ 正確' : '✗ 錯誤'}
                    </span>
                </div>
            `;

            // 顯示題目內容
            if (question.type === 'grammar') {
                explanationHTML += `<div class="explanation-question"><strong>題目：</strong>${question.question}</div>`;
                // 文法題必須顯示中文翻譯
                if (question.questionZh) {
                    explanationHTML += `<div class="explanation-question translation"><strong>中文翻譯：</strong>${question.questionZh}</div>`;
                } else {
                    explanationHTML += `<div class="explanation-question translation"><strong>中文翻譯：</strong><span style="color: #999;">（尚未提供翻譯）</span></div>`;
                }
            } else if (question.type === 'cloze') {
                // 顯示段落，並標示正確答案
                let passageDisplay = question.passage;
                const blanks = question.passage.match(/\{\{(\d+)\}\}/g) || [];
                blanks.forEach(blank => {
                    const blankNum = parseInt(blank.match(/\d+/)[0]);
                    const correctAnswer = question.options[blankNum][question.answers[blankNum]];
                    const userAnswer = result.userAnswer && result.userAnswer[blankNum] !== undefined 
                        ? question.options[blankNum][result.userAnswer[blankNum]] 
                        : '未作答';
                    passageDisplay = passageDisplay.replace(blank, 
                        `<strong>[${correctAnswer}]</strong> <span class="${result.isCorrect ? 'correct' : 'wrong'}">(您的答案: ${userAnswer})</span>`
                    );
                });
                explanationHTML += `<div class="explanation-question">${passageDisplay}</div>`;
            } else if (question.type === 'reading') {
                // 顯示多篇文章（英文 + 中文翻譯）
                if (question.passages && question.passages.length > 0) {
                    question.passages.forEach((passage, pIndex) => {
                        if (question.passages.length > 1) {
                            explanationHTML += `<div class="explanation-question"><strong>${passage.title || `Passage ${pIndex + 1}`}：</strong></div>`;
                        }
                        // 顯示英文原文
                        explanationHTML += `<div class="explanation-question"><strong>英文原文：</strong><br>${passage.content}</div>`;
                        // 顯示中文翻譯
                        if (passage.contentZh) {
                            explanationHTML += `<div class="explanation-question translation"><strong>中文翻譯：</strong><br>${passage.contentZh}</div>`;
                        } else {
                            explanationHTML += `<div class="explanation-question translation"><strong>中文翻譯：</strong><span style="color: #999;">（尚未提供翻譯）</span></div>`;
                        }
                    });
                } else if (question.passage) {
                    // 相容舊格式
                    explanationHTML += `<div class="explanation-question"><strong>英文原文：</strong><br>${question.passage}</div>`;
                    if (question.passageZh) {
                        explanationHTML += `<div class="explanation-question translation"><strong>中文翻譯：</strong><br>${question.passageZh}</div>`;
                    } else {
                        explanationHTML += `<div class="explanation-question translation"><strong>中文翻譯：</strong><span style="color: #999;">（尚未提供翻譯）</span></div>`;
                    }
                }
                
                // 顯示圖表（如果有）
                if (question.chart) {
                    explanationHTML += `<div class="explanation-question">${question.chart}</div>`;
                }
                
                explanationHTML += `<div class="explanation-question"><strong>題目：</strong>${question.question}</div>`;
                if (question.questionZh) {
                    explanationHTML += `<div class="explanation-question translation"><strong>題目中文翻譯：</strong>${question.questionZh}</div>`;
                }
            }

            // 顯示答案比較
            explanationHTML += '<div class="explanation-answers">';
            
            if (question.type === 'cloze') {
                // 段落填空顯示每個空格的答案
                question.answers.forEach((ans, blankIndex) => {
                    const correctAnswer = question.options[blankIndex][ans];
                    const userAnswer = result.userAnswer && result.userAnswer[blankIndex] !== undefined
                        ? question.options[blankIndex][result.userAnswer[blankIndex]]
                        : '未作答';
                    const isBlankCorrect = result.userAnswer && result.userAnswer[blankIndex] === ans;
                    
                    explanationHTML += `
                        <div class="answer-item">
                            <div class="answer-label">空格 ${blankIndex + 1}</div>
                            <div class="answer-value ${isBlankCorrect ? 'correct' : 'wrong'}">
                                正確答案: ${correctAnswer}<br>
                                您的答案: ${userAnswer}
                            </div>
                        </div>
                    `;
                });
            } else {
                // 文法題和閱讀測驗
                const correctAnswer = question.options[question.answerIndex];
                const correctAnswerZh = question.optionsZh && question.optionsZh[question.answerIndex] 
                    ? question.optionsZh[question.answerIndex] 
                    : '';
                const userAnswer = result.userAnswer !== undefined && result.userAnswer !== null
                    ? question.options[result.userAnswer]
                    : '未作答';
                const userAnswerZh = result.userAnswer !== undefined && result.userAnswer !== null && question.optionsZh
                    ? question.optionsZh[result.userAnswer]
                    : '';
                
                explanationHTML += `
                    <div class="answer-item">
                        <div class="answer-label">正確答案</div>
                        <div class="answer-value correct">
                            ${correctAnswer}${correctAnswerZh ? `<br><span class="translation-text">${correctAnswerZh}</span>` : ''}
                        </div>
                    </div>
                    <div class="answer-item">
                        <div class="answer-label">您的答案</div>
                        <div class="answer-value ${result.isCorrect ? 'correct' : 'wrong'}">
                            ${userAnswer}${userAnswerZh ? `<br><span class="translation-text">${userAnswerZh}</span>` : ''}
                        </div>
                    </div>
                `;
                
                // 顯示所有選項的中文翻譯
                if (question.optionsZh && question.optionsZh.length > 0) {
                    explanationHTML += '<div class="all-options-translation">';
                    explanationHTML += '<div class="answer-label">所有選項翻譯：</div>';
                    question.options.forEach((opt, optIndex) => {
                        const optZh = question.optionsZh[optIndex] || '';
                        explanationHTML += `<div class="option-translation-item">
                            <strong>(${String.fromCharCode(65 + optIndex)})</strong> ${opt}
                            ${optZh ? `<span class="translation-text"> → ${optZh}</span>` : ''}
                        </div>`;
                    });
                    explanationHTML += '</div>';
                }
            }
            
            explanationHTML += '</div>';

            // 顯示解析
            explanationHTML += `
                <div class="explanation-text">
                    <strong>解析：</strong>${question.explanation}
                </div>
            `;

            // 顯示文法重點（僅文法題）
            if (question.type === 'grammar' && question.grammarPoint) {
                explanationHTML += `
                    <div class="grammar-point">
                        <strong>關鍵文法：</strong>${question.grammarPoint}
                    </div>
                `;
            }

            explanationItem.innerHTML = explanationHTML;
            explanationsList.appendChild(explanationItem);
        });
    }

    /**
     * 儲存進度到 localStorage
     */
    saveProgress() {
        const progress = {
            currentIndex: this.currentQuestionIndex,
            answers: this.userAnswers,
            timestamp: new Date().toISOString()
        };
        localStorage.setItem('quizProgress', JSON.stringify(progress));
    }

    /**
     * 從 localStorage 載入進度
     */
    loadProgress() {
        const saved = localStorage.getItem('quizProgress');
        if (saved) {
            const progress = JSON.parse(saved);
            this.currentQuestionIndex = progress.currentIndex || 0;
            this.userAnswers = progress.answers || {};
        }
    }

    /**
     * 儲存結果到 localStorage
     */
    saveResults() {
        localStorage.setItem('quizResults', JSON.stringify({
            results: this.results,
            timestamp: new Date().toISOString()
        }));
    }
}

// ============================================
// 初始化應用程式
// ============================================

// 當頁面載入完成後初始化
document.addEventListener('DOMContentLoaded', () => {
    window.quizApp = new QuizApp();
});

