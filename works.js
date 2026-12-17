/*
  ─── 実績・開催予定のデータ ───
  案件を追加するときは、下の { ... }, を1つコピーして書き換えるだけです。
  並び順は自動（新しい順）。開催日が今日以降のものは「開催予定」に表示されます。

  type   : '主催' または '制作'（'制作' のときだけ、日付の横に「制作案件」と表示されます）
  host   : 主催者名（制作案件のとき。詳細画面に「主催」として表示。任意）
  date   : 'YYYY-MM-DD'
  flyer  : 'flyers/ファイル名.webp'（jpg・pngも可。まだ無いときは '' のまま → 「フライヤー準備中」と表示）
           2枚以上あるときは ['flyers/1枚目.webp', 'flyers/2枚目.webp']（一覧には1枚目が出ます）
  role   : 担当範囲（任意）
  cast   : 出演者（任意）
  note   : 説明文（任意）
  link   : チケット・詳細ページのURL（任意）
  sample : true のものは手元の確認用。公開サイトには表示されません
*/
window.ORION_WORKS = [
  {
    type: '制作',
    title: 'ビビスタ ベースボールトーク&ゲーム in東京',
    host: '株式会社Colors',
    date: '2027-01-13',
    venue: ['北沢タウンホール'],
    flyer: 'flyers/2027-01-13.webp',
    role: '',
    cast: '',
    note: '開場 19:10 / 開演 19:30',
    link: ''
  },
  {
    type: '制作',
    title: 'ビビスタ ベースボールトーク&ゲーム inみなとみらい 第1部',
    host: '株式会社Colors',
    date: '2027-01-09',
    venue: ['県民共済みらいホール'],
    flyer: 'flyers/2027-01-09_1.webp',
    role: '',
    cast: '',
    note: '開場 14:00 / 開演 14:30',
    link: ''
  },
  {
    type: '制作',
    title: 'ビビスタ ベースボールトーク&ゲーム inみなとみらい 第2部',
    host: '株式会社Colors',
    date: '2027-01-09',
    venue: ['県民共済みらいホール'],
    flyer: 'flyers/2027-01-09_2.webp',
    role: '',
    cast: '',
    note: '開場 17:40 / 開演 18:00',
    link: ''
  },
  {
    type: '制作',
    title: 'ビビスタ ベースボールトーク&ゲーム in千葉',
    host: '株式会社Colors',
    date: '2027-01-08',
    venue: ['千葉市民会館 小ホール'],
    flyer: 'flyers/2027-01-08.webp',
    role: '',
    cast: '',
    note: '開場 19:10 / 開演 19:30',
    link: ''
  },
  {
    type: '制作',
    title: 'ビビスタ ベースボールトーク&ゲーム in関内',
    host: '株式会社Colors',
    date: '2026-12-12',
    venue: ['関内ホール 小ホール'],
    flyer: 'flyers/2026-12-12.webp',
    role: '',
    cast: '',
    note: '',
    link: ''
  },
  {
    type: '制作',
    title: 'ビビスタ ベースボールトーク&ゲーム in横浜',
    host: '株式会社Colors',
    date: '2026-12-04',
    venue: ['横浜ランドマークホール'],
    flyer: 'flyers/2026-12-04.webp',
    role: '',
    cast: '',
    note: '',
    link: ''
  },
  {
    type: '主催',
    title: 'Etoile NEW YEAR 2027 DAY2',
    date: '2027-01-06',
    venue: ['上野恩賜公園 野外ステージ', '上野AL-TEMA'],
    flyer: 'flyers/2027-01-06.jpg',
    role: '',
    cast: '',
    note: '野外ステージ OPEN 10:30 / START 10:50\nAL-TEMA OPEN 12:40 / START 13:00',
    link: 'https://t-dv.com/EtoileNEWYEAR2027'
  },
  {
    type: '主催',
    title: 'Etoile NEW YEAR 2027 DAY1',
    date: '2027-01-05',
    venue: ['上野恩賜公園 野外ステージ', '上野AL-TEMA'],
    flyer: 'flyers/2027-01-05.jpg',
    role: '',
    cast: '',
    note: '野外ステージ OPEN 13:20 / START 13:40\nAL-TEMA OPEN 15:10 / START 15:30',
    link: 'https://t-dv.com/EtoileNEWYEAR2027'
  },
  {
    type: '主催',
    title: '週末のlegame vol.2 クリスマス直前SP',
    date: '2026-12-18',
    venue: ['池袋SOUNDPEACE'],
    flyer: 'flyers/2026-12-18.webp',
    role: '',
    cast: '',
    note: 'OPEN 16:00 / START 16:20\n一般 ¥2,500＋1D（当日＋¥500）',
    link: 'https://t-dv.com/legamevol2'
  },
  {
    type: '主催',
    title: 'Etoile Starlight 2026',
    date: '2026-12-06',
    venue: ['大井競馬場'],
    flyer: 'flyers/2026-12-06.webp',
    role: '',
    cast: '',
    note: '',
    link: ''
  },
  {
    type: '主催',
    title: 'Etoile Autumn',
    date: '2026-11-18',
    venue: ['上野恩賜公園 野外ステージ'],
    flyer: 'flyers/2026-11-18.webp',
    role: '',
    cast: '',
    note: '',
    link: ''
  },
  {
    type: '制作',
    title: 'まっちゃフェス -秋の野外ビール祭り-',
    host: 'I-RiBBON',
    date: '2026-11-17',
    venue: ['上野恩賜公園 野外ステージ', '上野AL-TEMA'],
    flyer: 'flyers/2026-11-17.webp',
    role: '',
    cast: '',
    note: '',
    link: ''
  },
  {
    type: '主催',
    title: 'Etoile Free!',
    date: '2026-11-05',
    venue: ['上野恩賜公園 野外ステージ'],
    flyer: 'flyers/2026-11-05.webp',
    role: '',
    cast: '',
    note: '',
    link: ''
  },
  {
    type: '主催',
    title: 'Etoile Halloween 2026',
    date: '2026-10-28',
    venue: ['上野恩賜公園 野外ステージ'],
    flyer: 'flyers/2026-10-28.webp',
    role: '',
    cast: '',
    note: '',
    link: ''
  },
  {
    type: '主催',
    title: '週末のlegame',
    date: '2026-10-16',
    venue: ['池袋SOUNDPEACE'],
    flyer: 'flyers/2026-10-16.webp',
    role: '',
    cast: '',
    note: '',
    link: ''
  },
  {
    type: '主催',
    title: 'Etoile FESTIVAL -After Summer-',
    date: '2026-09-09',
    venue: ['上野恩賜公園 野外ステージ', '上野AL-TEMA'],
    flyer: ['flyers/2026-09-09_yagai.webp', 'flyers/2026-09-09_al-tema.webp'],
    role: '',
    cast: '',
    note: '',
    link: ''
  },
  {
    type: '主催',
    title: 'Etoile WEST -at 大阪ROCKTOWN-',
    date: '2026-08-23',
    venue: ['大阪ROCKTOWN'],
    flyer: 'flyers/2026-08-23.jpg',
    role: '',
    cast: '',
    note: '',
    link: ''
  },
  {
    type: '主催',
    title: 'Etoile TANABATA FESTIVAL 2026',
    date: '2026-07-07',
    venue: ['上野恩賜公園 野外ステージ', '上野AL-TEMA'],
    flyer: ['flyers/2026-07-07_yagai.webp', 'flyers/2026-07-07_al-tema.webp'],
    role: '',
    cast: '',
    note: '上野の2会場をめぐるサーキットフェスティバル。',
    link: ''
  },
  {
    type: '主催',
    title: 'Etoile June bride FESTIVAL 2026',
    date: '2026-06-12',
    venue: ['上野恩賜公園 野外ステージ'],
    flyer: 'flyers/2026-06-12.jpg',
    role: '',
    cast: '',
    note: '',
    link: ''
  }
];
