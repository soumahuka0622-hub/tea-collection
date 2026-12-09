import type { TeaQualification } from "@/types/tea";

export const QUALIFICATION_INFO_CONFIRMED_DATE = "2026年11月25日確認";

export const TEA_QUALIFICATIONS: TeaQualification[] = [
  {
    id: "koucha-kentei",
    nameJa: "紅茶検定",
    nameEn: "KOUCHA KENTEI (TEA CERTIFICATION)",
    qualificationType: "民間検定試験（オンラインCBT形式）",
    overview:
      "日本紅茶協会の特別協力のもと実施されている、国内最大規模の紅茶知識検定です。基礎的な楽しみ方を問う「ベーシック」と、より専門的で産地・製法・歴史まで深く問う「アドバンス」の2区分が設けられており、自宅等からオンラインで受験できます。",
    certifyingBody: "紅茶検定実行委員会（特別協力：公益社団法人 日本紅茶協会／企画・運営：日販セグモ株式会社）",
    purpose:
      "紅茶に関する幅広い知識を体系的に学び、日々のティータイムをより豊かに楽しむことから、販売・飲食・ティーイベント等の実務における信頼性の高い知識証明までを目的としています。",
    eligibility: "制限なし（年齢・学歴・実務経験を問わず誰でも受験可能）",
    curriculum: [
      "紅茶の淹れ方（ゴールデンルール、バリエーションティー等）",
      "紅茶の歴史と世界のティー文化",
      "世界の主要紅茶産地と銘茶の特徴",
      "茶樹の栽培・製茶工程（オーソドックス・CTC）と等級",
      "紅茶製品・市場・流通に関する基礎知識",
      "紅茶の成分と健康・効能に関する知識",
    ],
    examFormat:
      "オンライン受験（PC・スマートフォン・タブレット対応）／4者択一・80問／試験時間 最大60分／合格基準：概ね正答率70％以上。",
    processSteps: [
      "公式テキスト等で対象範囲を独学する",
      "公式サイトより受験級（ベーシック／アドバンス／併願）を選んで申し込む",
      "実施期間内にオンライン試験を受験する",
      "合格後、合格認定証が発行される（希望者向け特典・合格者割引等の対象）",
    ],
    fee: "ベーシック：5,000円（税込）／ アドバンス：6,500円（税込）／ ベーシック・アドバンス併願：11,000円（税込）※団体割引制度あり",
    feeNote: "過去開催回における改定履歴があるため、最新回の公式募集要項を必ずご確認ください。",
    confirmedDate: QUALIFICATION_INFO_CONFIRMED_DATE,
    difficulty: "初級〜中上級（ベーシックは初学者でも取り組みやすく、アドバンスは体系的学習が必要）",
    difficultyLevel: 2,
    studyPeriod: "公式公表の標準期間は未設定（目安として1〜3ヶ月程度の独学で対策する受験者が多いが、個人差あり）",
    careerAndActivities: [
      "紅茶専門店・カフェ・食品小売での接客や商品提案の根拠づけ",
      "日本紅茶協会「ティーアドバイザー」養成研修の受講料割引（15%OFF等の特典実績あり）",
      "趣味としてのテイスティングや茶葉選びの精度向上",
    ],
    officialUrl: "https://www.kentei-uketsuke.com/tea/",
    officialSiteName: "紅茶検定 公式サイト（日販セグモ）",
    distinctionNote:
      "第8回まで実施されていた「初級・中級・上級」の区分は、現在「ベーシック（旧初級相当）」「アドバンス（旧中・上級相当）」の2区分へ再編されています。",
    comparison: {
      targetLevel: "初心者〜愛好家・実務基礎",
      examStyle: "オンライン4択（80問・60分）",
      costTier: "5,000円〜11,000円",
      authority: "紅茶検定実行委員会／日本紅茶協会 特別協力",
      homeStudyAvailable: "可（独学＋自宅オンライン受験）",
    },
  },
  {
    id: "tea-instructor",
    nameJa: "日本紅茶協会認定ティーインストラクター",
    nameEn: "JTA CERTIFIED TEA INSTRUCTOR",
    qualificationType: "業界団体認定資格（養成研修修了＋認定試験）",
    overview:
      "日本の紅茶業界を代表する公益社団法人日本紅茶協会が認定する、国内で最も歴史と権威のある紅茶専門資格の一つです。ジュニア・シニア・マスターの3段階があり、まずは「ジュニア」資格の養成研修を修了・合格することから始まります。",
    certifyingBody: "公益社団法人 日本紅茶協会",
    purpose:
      "紅茶に関する深い知識と確かな抽出・テイスティング技術、さらにそれを人に分かりやすく伝える指導力を備えた専門家を育成することを目的としています。",
    eligibility:
      "ジュニア資格：年齢・学歴・事前資格の制限なし（ただし協会主催の養成研修を受講し、規定単位をすべて修得した者に認定試験の受験資格が付与される。定員超過時は抽選の場合あり）。シニア・マスターはジュニア取得後の実務・活動実績等の規定あり。",
    curriculum: [
      "茶の歴史・世界と日本の紅茶文化",
      "茶葉の生産地特性・製茶理論・ブレンド技術",
      "専門的なティーテイスティング・官能評価実習",
      "多様な抽出技術・ティーバリエーション・ティーフード",
      "インストラクション（講師・教室運営・プレゼンテーション）実習",
      "製茶実習・宿泊研修を含む実践カリキュラム（実施年度により構成変更あり）",
    ],
    examFormat:
      "規定単位（年間33単位など、募集年度要項による）を修得した上で実施される「資格認定試験」（筆記・実技等）。詳細は募集年度ごとの要項に準拠。",
    processSteps: [
      "日本紅茶協会の募集要項を確認し、養成研修（水曜コース／土曜コース等）へ申し込む",
      "約半年〜1年間にわたり開講される講義・実習に出席し規定単位を修得する",
      "カリキュラム修了後に実施される資格認定試験に合格する",
      "資格認定登録手続きを行い、認定ティーインストラクター（ジュニア）として登録される",
    ],
    fee: "養成研修受講料：約330,000円（税込）前後（実施年度の改定や、試験料・登録料・実習費の別途要否は要項による）",
    feeNote:
      "過去には受講料約28.5〜29万円台＋試験料・登録料各10,000円等の設定年度と、消費税込み330,000円の募集年度が確認されています。年度により改定されるため最新募集要項の確認が必須です。",
    confirmedDate: QUALIFICATION_INFO_CONFIRMED_DATE,
    difficulty: "上級（長期間の通学・単位修得・実技・筆記を要する本格的専門資格）",
    difficultyLevel: 5,
    studyPeriod: "約半年〜1年間（協会指定の養成研修カリキュラムに準拠）",
    careerAndActivities: [
      "紅茶教室・ティーサロンの主宰およびカルチャースクール講師",
      "ホテル・レストラン・ティールームのメニュー開発・監修",
      "紅茶メーカー・輸入商社・百貨店での商品企画やセミナー登壇",
      "日本紅茶協会主催イベント等での普及活動",
    ],
    officialUrl: "https://www.tea-a.gr.jp/",
    officialSiteName: "公益社団法人 日本紅茶協会 公式サイト",
    distinctionNote:
      "通信教育や試験のみでは取得できず、日本紅茶協会の養成研修への通学・単位修得が必須となる点が他の民間資格と大きく異なります。",
    comparison: {
      targetLevel: "上級・指導者・プロ志向",
      examStyle: "養成研修（通学・単位）＋認定試験",
      costTier: "約30万〜33万円前後",
      authority: "公益社団法人 日本紅茶協会",
      homeStudyAvailable: "不可（通学研修・実習が必須）",
    },
  },
  {
    id: "tea-adviser",
    nameJa: "ティーアドバイザー",
    nameEn: "TEA ADVISER",
    qualificationType: "業界団体認定資格（短期養成研修＋試験）",
    overview:
      "公益社団法人日本紅茶協会が認定する、ティーインストラクターよりも短期間・低負担で実務的知識を修得できる認定資格です。飲食・販売・フードビジネスの現場で活かせる実用的な茶葉知識とテイスティング・販売技術を体系的に学びます。",
    certifyingBody: "公益社団法人 日本紅茶協会（認定）",
    purpose:
      "紅茶の正しい淹れ方と商品知識を身につけ、販売・接客の現場やカフェ・レストラン、また家庭での豊かなティーライフにおいて、自信を持って紅茶を提案・案内できる人材の育成を目的としています。",
    eligibility:
      "日本紅茶協会が実施する「ティーアドバイザー養成研修」の全課程を受講すること（特別な事前資格は不要）。",
    curriculum: [
      "紅茶の基礎知識・主要産地と特徴（オンデマンド配信座学等）",
      "基本的な抽出技術とバリエーションティーの実習",
      "主要銘柄のテイスティングと風味の言語化",
      "フードペアリングや接客・販売に活かす提案方法",
    ],
    examFormat:
      "オンデマンド配信による座学受講後、指定会場での実習および資格認定試験を受験（実施回によりハイブリッドまたは会場形式の案内あり）。",
    processSteps: [
      "日本紅茶協会公式サイトで養成研修の開催日程と募集要項を確認する",
      "申し込み・受講費用の納入（紅茶検定合格者は割引特典が適用される場合あり）",
      "オンデマンド配信講義を視聴して基礎理論を修得する",
      "会場での実習および資格認定試験を受験し、合格後に認定を受ける",
    ],
    fee: "88,000円（税込）※全科目受講料・テキスト代・実習資材費・資格認定料を含む。紅茶検定合格者は15%OFF（74,800円）等の割引特典あり。",
    feeNote: "開催年度や実施方式により変更される場合があるため、最新の募集ページをご確認ください。",
    confirmedDate: QUALIFICATION_INFO_CONFIRMED_DATE,
    difficulty: "中級（実務・基礎理論の両面を扱うが、短期集中で取得可能）",
    difficultyLevel: 3,
    studyPeriod: "オンデマンド学習期間＋会場実習・試験（数週間〜数ヶ月程度の短期集中カリキュラム／実施回により変動）",
    careerAndActivities: [
      "カフェ・ティールーム・ホテルの接客スタッフや飲料担当",
      "紅茶専門店・輸入食品店・百貨店での販売・アドバイザリー業務",
      "フードコーディネーター・製菓業界でのティーペアリング提案",
    ],
    officialUrl: "https://www.tea-a.gr.jp/",
    officialSiteName: "公益社団法人 日本紅茶協会 公式サイト",
    distinctionNote:
      "日本紅茶協会認定の「ティーアドバイザー」のほか、名称が類似した民間通信資格（日本安全食料料理協会 JSFA 認定「紅茶アドバイザー」等）も存在します。本ページでは業界団体である日本紅茶協会認定資格を中心に記載しています。",
    comparison: {
      targetLevel: "実務者・接客販売・中級者",
      examStyle: "オンデマンド座学＋会場実習・試験",
      costTier: "88,000円（割引時74,800円）",
      authority: "公益社団法人 日本紅茶協会",
      homeStudyAvailable: "一部可（座学オンデマンド＋会場実習）",
    },
  },
  {
    id: "tea-specialist",
    nameJa: "ティースペシャリスト",
    nameEn: "TEA SPECIALIST",
    qualificationType: "民間資格（認定講座修了＋在宅試験）",
    overview:
      "一般財団法人日本能力開発推進協会（JADP）が認定する民間資格（登録商標：ティースペシャリスト®）です。紅茶の産地・茶葉ごとの特性から、ストレート・ミルク・アイス・アレンジティーの抽出技術までを通信講座で学び、在宅試験によって認定されます。",
    certifyingBody: "一般財団法人 日本能力開発推進協会（JADP）",
    purpose:
      "紅茶に関する基礎〜専門知識と実践的な抽出スキルを身につけ、飲食・カフェ関連の業務や自宅でのティータイム・小規模なワークショップ等で活かすことを目的としています。",
    eligibility:
      "JADPが指定する認定教育機関（資格のキャリカレ等）が実施する対象カリキュラムの全課程を修了した者（独学のみでの直接受験は不可）。",
    curriculum: [
      "紅茶の基礎知識・世界の主要産地と茶葉の種類",
      "茶葉の等級・製茶法に関する基本理解",
      "ストレートティー、ミルクティー、アイスティー、アレンジティーの抽出技術",
      "紅茶の保存方法や楽しみ方の実践知識",
    ],
    examFormat:
      "カリキュラム修了後、自宅から随時受験可能な在宅試験（筆記／テキスト参照可の形式等、協会規定に準拠）／合格基準：得点率70％以上。",
    processSteps: [
      "JADP認定教育機関（通信講座）に申し込む",
      "教材・映像講義を用いて学習し、添削課題等を提出して全カリキュラムを修了する",
      "JADPへ受験申し込みを行い、受験料を納付する",
      "自宅にて検定試験を受験し、得点率70%以上で合格・資格取得",
    ],
    fee: "検定受験料：5,600円（税込）※別途、認定教育機関の講座受講料が必要（例：資格のキャリカレの対象W資格講座等で一括約69,800円税込前後、キャンペーン等により変動）",
    feeNote: "講座費用は認定教育機関・時期・割引キャンペーンによって異なるため、申込前に各スクール公式案内をご確認ください。",
    confirmedDate: QUALIFICATION_INFO_CONFIRMED_DATE,
    difficulty: "初級〜中級（自分のペースで自宅学習しながら取得可能）",
    difficultyLevel: 2,
    studyPeriod: "標準学習期間は講座により約2〜4ヶ月程度を目安とする案内が多い（在宅・自己ペース受講）",
    careerAndActivities: [
      "カフェ・ベーカリー・飲食店のメニュー提案や紅茶提供の質向上",
      "カルチャースクールや自宅での入門レッスン・ティーパーティー企画",
      "暮らしや趣味における紅茶知識の体系的整理",
    ],
    officialUrl: "https://www.jadp-society.or.jp/",
    officialSiteName: "一般財団法人 日本能力開発推進協会（JADP）公式サイト",
    distinctionNote:
      "受験資格を得るためにJADP指定認定教育機関での講座修了が必須です。受験料と講座受講料が別体系になっている点に留意してください。",
    comparison: {
      targetLevel: "初心者〜趣味・カフェ実務入門",
      examStyle: "通信講座修了＋在宅試験（得点率70%）",
      costTier: "受験料5,600円＋講座料（約7万円前後）",
      authority: "一般財団法人 日本能力開発推進協会（JADP）",
      homeStudyAvailable: "可（完全在宅で学習〜受験まで完結）",
    },
  },
  {
    id: "tea-analyst",
    nameJa: "ティーアナリスト（紅茶アナリスト）",
    nameEn: "TEA ANALYST",
    qualificationType: "民間資格（Web講座・在宅受験等）",
    overview:
      "美味しい紅茶の淹れ方だけでなく、産地や茶園・ブランドごとの特性、歴史・文化的背景、ティーフードやブレンド、ティーパーティー開催・カフェ運営の視点まで幅広く扱う民間資格です。Web学習プラットフォーム等で手軽に取得できる体系として知られています。",
    certifyingBody:
      "一般社団法人 日本能力教育促進協会（JAFA）認定「紅茶アナリスト」（指定受講機関：formie 等）※別団体「日本ティーアナリスト協会」認定資格も存在",
    purpose:
      "紅茶を文化的・分析的に捉え、茶葉の個性やペアリング、ブランド比較まで理解した上で、趣味の深化やカフェ・教室などの活動に活かすことを目的としています。",
    eligibility:
      "JAFA認定「紅茶アナリスト」の場合：指定認定機関（formie「紅茶アナリスト資格取得講座」等）のカリキュラムを受講すること。",
    curriculum: [
      "美味しい紅茶を淹れる基本技術と水質・温度管理",
      "主要産地の特性・茶園・世界のティーブランドの特徴",
      "紅茶の歴史的・文化的背景と世界のティー文化",
      "ティーフードのペアリング、テイスティング、ブレンドの基礎",
      "ティーパーティーの演出やカフェ開業に関する基礎知識",
    ],
    examFormat:
      "JAFA認定「紅茶アナリスト」は、Web教材の学習修了後にスマートフォンやPCから24時間いつでも受験できる在宅Web試験方式（合格基準・合格率は非公表）。",
    processSteps: [
      "formie等の指定プラットフォームで「紅茶アナリスト資格取得講座」に申し込む",
      "スマートフォンやPC上のWeb教材で各単元を学習する",
      "学習完了後、オンライン上の本試験を受験する",
      "合格後、資格認定証が発行される（一括プランまたはサブスクポイント利用）",
    ],
    fee: "通常一括払い：38,500円（税込・受講料・試験料・認定証込み）／ サブスクリプションプラン（学び放題）：月額3,980円（税込・初回割引等あり、ポイント消費制）",
    feeNote: "上記費用はformieにおけるJAFA認定「紅茶アナリスト」の案内に基づくものです。別団体の場合は体系が異なります。",
    confirmedDate: QUALIFICATION_INFO_CONFIRMED_DATE,
    difficulty: "初級〜中級（Web教材で隙間時間に学習でき、在宅受験が可能）",
    difficultyLevel: 2,
    studyPeriod: "公式上の標準目安は約1ヶ月〜数ヶ月程度（Web完結型のため個人の学習速度に依存）",
    careerAndActivities: [
      "カフェ・飲食店・雑貨店での紅茶セレクトやペアリング提案",
      "紅茶をテーマにしたブログ・SNS発信や小規模サロンの企画",
      "趣味としてのテイスティングノート作成・ブランド比較",
    ],
    officialUrl: "https://www.jafa.jp/",
    officialSiteName: "一般社団法人 日本能力教育促進協会（JAFA）公式サイト",
    distinctionNote:
      "「ティーアナリスト」という名称では、①JAFA認定「紅茶アナリスト」（formie提携・Web完結型）と、②「日本ティーアナリスト協会」が認定する日本茶・紅茶を総合的に学ぶ資格（ジュニア／プロフェッショナル等）の2系統が存在します。受講目的に応じて認定団体をご確認ください。",
    comparison: {
      targetLevel: "初心者〜趣味・ライフスタイル活用",
      examStyle: "Web教材学習＋在宅オンライン試験",
      costTier: "一括38,500円／月額3,980円〜",
      authority: "一般社団法人 日本能力教育促進協会（JAFA）等",
      homeStudyAvailable: "可（スマホ・PCで完全在宅完結）",
    },
  },
];

export interface QualificationPurposeRecommendation {
  id: string;
  goalTitle: string;
  goalDescription: string;
  primaryQualificationId: string;
  secondaryQualificationId?: string;
  reason: string;
}

export const QUALIFICATION_RECOMMENDATIONS: QualificationPurposeRecommendation[] = [
  {
    id: "hobby",
    goalTitle: "趣味として紅茶を深く学びたい",
    goalDescription: "毎日のティータイムを豊かにし、茶葉選びや淹れ方の理論を楽しく身につけたい。",
    primaryQualificationId: "koucha-kentei",
    secondaryQualificationId: "tea-analyst",
    reason:
      "紅茶検定（ベーシック）は受験料も抑えられ、歴史・産地・淹れ方を過不足なく体系的に学べます。ペアリングやブランド理解までWebで気軽に学びたい場合は紅茶アナリストも相性が良好です。",
  },
  {
    id: "prove-knowledge",
    goalTitle: "紅茶の知識を証明したい",
    goalDescription: "履歴書やプロフィール、接客の場面で客観的に分かりやすい知識の証を持ちたい。",
    primaryQualificationId: "koucha-kentei",
    secondaryQualificationId: "tea-adviser",
    reason:
      "国内の紅茶知識検定として認知度が高い「紅茶検定（アドバンス）」は客観的な知識証明に適しています。より専門的・実務的な業界団体の認定証を求める場合は「ティーアドバイザー」が有力です。",
  },
  {
    id: "open-school",
    goalTitle: "紅茶教室を開きたい",
    goalDescription: "生徒に正確な知識と実技を教え、サロンやカルチャー教室を本格的に主宰したい。",
    primaryQualificationId: "tea-instructor",
    secondaryQualificationId: "tea-specialist",
    reason:
      "指導者育成を主目的とし、テイスティング・製茶実習・インストラクションまで学ぶ「日本紅茶協会認定ティーインストラクター」が最も信頼性の高い王道資格です。まず入門として小規模な会から始めたい場合は他の民間資格で土台を固める選択肢もあります。",
  },
  {
    id: "retail-sales",
    goalTitle: "紅茶の販売に携わりたい",
    goalDescription: "茶葉の専門店・百貨店・輸入食品店などで、顧客の好みに合う茶葉を的確に提案したい。",
    primaryQualificationId: "tea-adviser",
    secondaryQualificationId: "koucha-kentei",
    reason:
      "日本紅茶協会「ティーアドバイザー」は販売・接客・フードビジネス向けに設計された養成研修であり、テイスティングを含む実践力が身につきます。まず紅茶検定に合格すると受講料割引特典を活用できるルートも合理的です。",
  },
  {
    id: "career",
    goalTitle: "紅茶を仕事にしたい",
    goalDescription: "カフェ開業、メニュー監修、商品開発、講師業などプロフェッショナルとして活動したい。",
    primaryQualificationId: "tea-instructor",
    secondaryQualificationId: "tea-adviser",
    reason:
      "飲食や商品企画・講師業など幅広いプロフェッショナル領域を目指すなら「ティーインストラクター」が最高峰の基盤となります。時間・費用とのバランスを取りつつ飲食実務へ早期に活かすなら「ティーアドバイザー」からのステップアップも現実的です。",
  },
];

export interface QualificationRoadmapStep {
  step: string;
  phaseEn: string;
  title: string;
  description: string;
  suggestedAction: string;
  targetQualifications: string[];
}

export const QUALIFICATION_ROADMAP: QualificationRoadmapStep[] = [
  {
    step: "STEP 01",
    phaseEn: "DISCOVERY",
    title: "基礎に触れ、好きな産地を見つける",
    description:
      "まずは主要な産地（ダージリン、アッサム、セイロン、キームン、和紅茶など）を実際に飲み比べ、ゴールデンルールに沿った抽出を日々の習慣にします。",
    suggestedAction: "TEA GUIDEで基礎を学び、数種類の茶葉をテイスティングする",
    targetQualifications: ["入門段階"],
  },
  {
    step: "STEP 02",
    phaseEn: "FOUNDATION",
    title: "基礎知識を体系化し、検定に挑む",
    description:
      "独学または在宅講座で「歴史・産地・製法・淹れ方・成分」を網羅的に整理します。紅茶検定ベーシックや在宅型の民間資格は最初の一歩として最適です。",
    suggestedAction: "紅茶検定（ベーシック／アドバンス）や在宅資格の取得を目指す",
    targetQualifications: ["紅茶検定", "ティースペシャリスト", "ティーアナリスト"],
  },
  {
    step: "STEP 03",
    phaseEn: "PRACTICE",
    title: "実務的テイスティングと提案力を磨く",
    description:
      "座学だけでなく実際の茶葉の官能評価や実習を通じて、香味の違いを言葉で説明し、相手や料理に合わせて提案する力を培います。",
    suggestedAction: "日本紅茶協会認定ティーアドバイザー養成研修を受講（検定合格割引の活用も可）",
    targetQualifications: ["ティーアドバイザー"],
  },
  {
    step: "STEP 04",
    phaseEn: "MASTERY",
    title: "指導者・プロフェッショナルとして独立する",
    description:
      "半年〜1年間の養成研修で専門理論と指導法を徹底的に修め、紅茶教室の主宰、ホテル・飲食監修、商品開発などの専門職へと進みます。",
    suggestedAction: "日本紅茶協会認定ティーインストラクター（ジュニア→シニア→マスター）へ進む",
    targetQualifications: ["日本紅茶協会認定ティーインストラクター"],
  },
];
