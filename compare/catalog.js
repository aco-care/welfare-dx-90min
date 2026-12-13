// 自動生成。追加手順は compare/README.md を参照。
const catalog={
  "makers": {
    "antigravity": {
      "company": "Google",
      "tool": "Antigravity",
      "name": "Antigravity"
    },
    "codex": {
      "company": "OpenAI",
      "tool": "Codex",
      "name": "Codex"
    },
    "firstmate": {
      "company": "Anthropic",
      "tool": "Claude Code",
      "name": "firstmate"
    }
  },
  "themes": {
    "lunch": {
      "title": "福祉・介護DX 見学会",
      "question": "午後がまるごと空いたら？",
      "intro": "昼食の準備や記録が自動化されたら、生まれた時間をどう使いますか？"
    },
    "pax": {
      "title": "Pax Atlas",
      "question": "違う立場から、何が見える？",
      "intro": "舞台や役割を変えて、平和について考える体験教材です。"
    },
    "dream-sort": {
      "title": "DREAM SORT",
      "question": "どのグラスに注ぐ？",
      "intro": "色をそろえてパールを集めたら、お部屋を飾ったり着せ替えを楽しんだり。"
    }
  },
  "works": [
    {
      "id": "clay",
      "updated": "2026-12-13",
      "theme": "lunch",
      "maker": "antigravity",
      "name": "クレイアニメ",
      "time": "1分17秒",
      "questions": 6,
      "character": "char-training.webp",
      "wordmark": "clay.svg",
      "skin": "clay",
      "still": "clay.jpg",
      "src": "../?mode=video",
      "result": "#screen-result.active",
      "adapter": "clay",
      "specs": "横型 16:9 ／ 1280 × 720 px",
      "notes": [
        [
          "映像と音声",
          "粘土人形のような登場人物が動く食堂を、ひと続きの日本語ナレーションと音楽で描きます。字幕だけでも追える構成です。"
        ],
        [
          "スマホでの再生",
          "JavaScriptとCSSで動画の向きと表示領域を調整します。スマホを縦に持ったままでも横長の映像を大きく映せます。"
        ],
        [
          "診断のしくみ",
          "1回答につき、中心となる視点に2点、関連する視点に1点を加算。結果は漫画のコマを追うように縦に読み進めます。"
        ]
      ],
      "tags": [
        "FFmpeg",
        "JavaScript",
        "HTML",
        "CSS"
      ]
    },
    {
      "id": "clock",
      "updated": "2026-12-13",
      "theme": "lunch",
      "maker": "firstmate",
      "name": "モノクロ漫画",
      "time": "1分10秒",
      "questions": 6,
      "character": "fm-run.webp",
      "wordmark": "comic.svg",
      "skin": "comic",
      "still": "clock.jpg",
      "src": "clock/",
      "result": ".res",
      "specs": "横型 3:2 ／ 720 × 480 px",
      "notes": [
        [
          "映像の演出",
          "モノクロの食堂に、赤いねじの時計が登場。食事の準備から空いた時間の使い方まで、表情の変わる案内役が場面をつなぎます。"
        ],
        [
          "診断のしくみ",
          "1つの選択肢が1枚のカードに対応します。視点のグループごとに票を集計し、上位3グループが同点なら、4つの見方を並べて紹介します。"
        ],
        [
          "画面のつくり",
          "HTMLとCSSで色の違う場面をつなぎ、JavaScriptでキャラクターの表情を切り替えます。結果の具体例はタップで拡大できます。"
        ]
      ],
      "tags": [
        "Python",
        "FFmpeg",
        "JavaScript",
        "HTML",
        "CSS"
      ]
    },
    {
      "id": "dream-sort",
      "updated": "2026-12-14",
      "theme": "dream-sort",
      "maker": "antigravity",
      "name": "DREAM SORT 〜ゆめいろクリスタル王国〜",
      "format": "色分けパズル",
      "src": "https://aco-care.github.io/welfare-dx-90min/dream-sort/?v=4edb4bc5",
      "external": true,
      "skin": "comic",
      "wordmark": "dream-sort.svg",
      "character": "dream-princess.webp",
      "tags": [
        "HTML",
        "CSS",
        "JavaScript",
        "Web Audio API",
        "Canvas",
        "SVG",
        "WebP",
        "localStorage"
      ],
      "notes": [
        [
          "遊び方",
          "注ぐグラスと受けるグラスを順にタップ。色をそろえながら、クラゲ宮殿から始まる6つの世界を旅します。"
        ],
        [
          "おみせ",
          "絵をタップすると、パールを使わずに試着できます。「かう」を押すと残りのパールが表示され、「かう！」で購入が決まります。"
        ],
        [
          "制作",
          "Antigravity制作のドールハウス版 v2。クリスタルのグラスをSVGで描き、効果音はブラウザで鳴らします。"
        ],
        [
          "保存",
          "ログイン不要。進み具合は遊んだブラウザに保存され、ほかの端末には引き継がれません。"
        ]
      ],
      "specs": "DREAM SORT｜ゆめいろクリスタル王国"
    },
    {
      "id": "ink",
      "updated": "2026-12-13",
      "theme": "lunch",
      "maker": "codex",
      "name": "レトロな版画",
      "time": "1分33秒",
      "questions": 6,
      "character": "char-engineering.webp",
      "wordmark": "ink.svg",
      "skin": "ink",
      "still": "ink.jpg",
      "src": "ink/#movie",
      "result": ".result",
      "adapter": "ink",
      "specs": "縦型 4:5 ／ 864 × 1080 px",
      "notes": [
        [
          "映像と音声",
          "版画風の黒い線と赤い差し色で、食堂の変化を14の場面に分けて描きます。縦画面の下部を字幕に使い、絵と文字の重なりを避けています。"
        ],
        [
          "診断のしくみ",
          "1回答から2つの視点に1票ずつ入ります。6問の合計12票をJavaScriptで集計し、結果に応じたイラストを拡大して読めます。"
        ],
        [
          "同点の扱い",
          "全4,096通りの回答を調べ、同順位のときだけ表示順を調整。全パターンを1回ずつ試すと、8枚が各512回ずつ主役になります。実際の選択の偏りは残ります。"
        ]
      ],
      "tags": [
        "Node.js",
        "FFmpeg",
        "JavaScript",
        "CSS",
        "HTML"
      ]
    },
    {
      "id": "pax-antigravity",
      "updated": "2026-12-13",
      "theme": "pax",
      "maker": "antigravity",
      "name": "モスタル編",
      "format": "体験教材",
      "src": "https://mostar-bridge-trial.web.app/",
      "external": true,
      "skin": "clay",
      "posterText": "PAX ATLAS",
      "character": "char-training.webp",
      "tags": [
        "Three.js",
        "WebGL",
        "Vite",
        "Web Speech API",
        "Firebase Hosting"
      ],
      "notes": [
        [
          "体験内容",
          "ボスニア・ヘルツェゴビナのモスタルをモデルにした3Dの町を歩きます。6人の動物ガイドの話を聞き、資料を読みながら、これからの暮らしを考えます。"
        ],
        [
          "制作",
          "Antigravityがモスタル編を担当。スマホでは指で移動したり、視点を変えたりできます。ガイドの話は字幕と音声読み上げで楽しめます。"
        ]
      ],
      "specs": "橋の向こうで、また話そう ― モスタル"
    },
    {
      "id": "pax-firstmate-korea",
      "updated": "2026-12-13",
      "theme": "pax",
      "maker": "firstmate",
      "name": "朝鮮半島編",
      "format": "試作版",
      "src": "https://pax-atlas-trial-202611.web.app/ja/case/korean-peninsula",
      "external": true,
      "skin": "comic",
      "posterText": "PAX ATLAS",
      "character": "fm-run.webp",
      "tags": [
        "Next.js",
        "Three.js",
        "React",
        "TypeScript",
        "React Three Fiber",
        "Tailwind CSS",
        "Zod",
        "Firebase Hosting"
      ],
      "specs": "Pax Atlas ― 朝鮮半島の川口の町",
      "notes": [
        [
          "体験内容",
          "川の渡し場にある架空の町で、南側で暮らす人、北側で暮らす人、家族と離れて暮らす人の話を聞きます。年表と出典も読めます。"
        ],
        [
          "試作版について",
          "町と住人は架空です。AIが下書きした教材で、専門家による確認と子どもの試遊はまだです。"
        ],
        [
          "制作",
          "firstmateが3Dの町並みや店先、住人との対話、日英の教材を制作しました。試作版の公開と動作確認はCodexが担当しました。"
        ]
      ]
    },
    {
      "id": "pax-firstmate",
      "updated": "2026-12-13",
      "theme": "pax",
      "maker": "firstmate",
      "name": "南シナ海編",
      "format": "体験教材",
      "src": "https://pax-atlas-trial-202611.web.app/ja/case/south-china-sea",
      "external": true,
      "tags": [
        "Next.js",
        "React",
        "TypeScript",
        "Three.js",
        "React Three Fiber",
        "MapLibre GL",
        "Tailwind CSS",
        "Zod",
        "Firebase Hosting"
      ],
      "notes": [
        [
          "体験内容",
          "港を歩いて住民の話を聞き、立場の違いを確かめます。話し合いでどんな提案をするかによって、結末が変わります。"
        ],
        [
          "制作",
          "firstmateが3Dの港、会話や話し合いの進行、日英の教材と出典を担当。公開版の調整と配信はCodexが担当しました。"
        ],
        [
          "教材について",
          "AIが下書きした教材です。専門家による監修は受けていません。"
        ]
      ],
      "skin": "ink",
      "posterText": "PAX ATLAS",
      "character": "fm-run.webp",
      "specs": "Pax Atlas ― 南シナ海"
    }
  ]
};
