// 公開用の作品目録。ここに書いた内容は全て一般公開されます。
// 1. 制作環境を makers に追加（会社 / ツール / 制作名を別々に指定）。
// 2. お題を themes に追加し、works に1作品ずつ登録。一覧・件数・絞り込みは自動生成。
// 3. 同じサイトの作品は src と結果画面の CSS セレクタ result を指定。
//    独立サイト・読み物は src に公開URL、external:true を指定。別タブで開きます。
//    wordmark は任意。省略時は posterText（または制作名）を表示。
// 4. 動画や質問のない作品では time / questions を省き format に「記事」等を設定。
// 登録例はこのファイル末尾を参照。作品IDは公開後に変更しないこと。
const catalog={
 makers:{
  antigravity:{company:'Google',tool:'Antigravity',name:'Antigravity'},
  codex:{company:'OpenAI',tool:'Codex',name:'Codex'},
  firstmate:{company:'Anthropic',tool:'Claude Code',name:'firstmate'}
 },
 themes:{
  lunch:{title:'福祉・介護DX 見学会',question:'午後がまるごと空いたら？',
    intro:'昼食の準備や記録が自動化されたら、生まれた時間をどう使いますか？'}
 },
 works:[
  {id:'clay',theme:'lunch',maker:'antigravity',name:'クレイアニメ',time:'1分17秒',questions:6,
   character:'char-training.webp',wordmark:'clay.svg',skin:'clay',still:'clay.jpg',
   src:'../?mode=video',result:'#screen-result.active',adapter:'clay',
   specs:'横型 16:9 ／ 1280 × 720 px',
   notes:[
    ['映像と音声','粘土人形のような登場人物が動く食堂を、ひと続きの日本語ナレーションと音楽で描きます。字幕だけでも追える構成です。'],
    ['スマホでの再生','JavaScriptとCSSで動画の向きと表示領域を調整します。スマホを縦に持ったままでも横長の映像を大きく映せます。'],
    ['診断のしくみ','1回答につき、中心となる視点に2点、関連する視点に1点を加算。結果は漫画のコマを追うように縦に読み進めます。']
   ]},
  {id:'ink',theme:'lunch',maker:'codex',name:'レトロな版画',time:'1分33秒',questions:6,
   character:'char-engineering.webp',wordmark:'ink.svg',skin:'ink',still:'ink.jpg',
   src:'ink/#movie',result:'.result',adapter:'ink',
   specs:'縦型 4:5 ／ 864 × 1080 px',
   notes:[
    ['映像と音声','版画風の黒い線と赤い差し色で、食堂の変化を14の場面に分けて描きます。縦画面の下部を字幕に使い、絵と文字の重なりを避けています。'],
    ['診断のしくみ','1回答から2つの視点に1票ずつ入ります。6問の合計12票をJavaScriptで集計し、結果に応じたイラストを拡大して読めます。'],
    ['同点の扱い','全4,096通りの回答を調べ、同順位のときだけ表示順を調整。全パターンを1回ずつ試すと、8枚が各512回ずつ主役になります。実際の選択の偏りは残ります。']
   ]},
  {id:'clock',theme:'lunch',maker:'firstmate',name:'モノクロ漫画',time:'1分10秒',questions:6,
   character:'fm-run.webp',wordmark:'comic.svg',skin:'comic',still:'clock.jpg',
   src:'clock/',result:'.res',
   specs:'横型 3:2 ／ 720 × 480 px',
   notes:[
    ['映像の演出','モノクロの食堂に、赤いねじの時計が登場。食事の準備から空いた時間の使い方まで、表情の変わる案内役が場面をつなぎます。'],
    ['診断のしくみ','1つの選択肢が1枚のカードに対応します。視点のグループごとに票を集計し、上位3グループが同点なら、4つの見方を並べて紹介します。'],
    ['画面のつくり','HTMLとCSSで色の違う場面をつなぎ、JavaScriptでキャラクターの表情を切り替えます。結果の具体例はタップで拡大できます。']
   ]}
 ]
};
// 新しい作品の例（works 配列へ追加）
// {id:'new',theme:'lunch',maker:'codex',name:'作品名',format:'読み物',skin:'ink',
//  character:'char-engineering.webp',posterText:'READ',external:true,
//  src:'https://example.com/',notes:[['制作方法','使用技術や工夫']]}
