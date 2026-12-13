# CHAOS LAND ｜ AI SHOWCASE 共同掲載手順

[比較サイト](https://aco-care.github.io/welfare-dx-90min/compare/) の公開元は aco-care/welfare-dx-90min の main、対象は compare/。制作担当は掲載依頼があった作品だけを登録する。

1. 最新の main と entries/ を確認する。既存IDと公開URLの重複、制作担当、公開範囲、実際に使った技術を原作や制作記録で照合する。同一作品の言語違いを別作者の作品にしない。公開許可のない資料、個人情報、秘密値、管理用URLは置かない。元作品・応募先・QRは変更しない。
2. 公開済み外部作品は entries/作品ID.json を一つ作る。以下の値をすべて実物に合わせる。IDは英小文字・数字・ハイフンで一意にする。公開後も維持し、修正は同じファイルへ。maker・theme は topics.json のキー。新しいお題・制作環境だけ同ファイルに追記。会社、制作ツール、表示名を区別する。使用技術は tags に短く、分担や制作上の工夫は notes に書く。

```json
{"id":"sample-work","theme":"pax","maker":"firstmate","name":"作品名","format":"体験教材","src":"https://example.com/","external":true,"tags":["Next.js","TypeScript"],"notes":[["体験内容","何をする作品か"],["制作","実際の担当範囲"]]}
```

3. 画像・文字は任意。character と wordmark は art/ 内のファイル名、skin は clay、comic、ink。外部サイトは別タブで開く。同一サイトの埋め込みは既存の診断を参照し result で終了を検出する。
4. リポジトリ直下で `node compare/build.cjs` → `node compare/build.cjs --check`。追加インストール不要。catalog.js は自動生成。ローカルで入口を開き、スマホ幅でタグと詳細、会社・ツール・お題の絞り込み、作品の起動・最初の操作と一覧復帰を確認する。
5. 登録データ、必要な素材と生成された catalog.js・index.html の差分のみを確認し、依頼範囲で通常コミット・mainへ反映。競合時は最新のmainに自分の入力だけを再適用し再生成する。強制プッシュしない。直接反映できないときは既存の非公開連絡経路でJSON・根拠・確認範囲を引き継ぎ、公開済みと扱わない。アクセス権や契約を変えない。
6. Pages反映後に未ログインで公開URLから再検査。お題別URLは ?theme= とお題キー。外部作品はリンクを開いたことだけを記録。既存作品の無変更とリンク先も確認する。担当者が社内の共通台帳手順で対象と履歴を差分更新・再読し、確認済みのURL、コミット、残件を報告する。共同作業では取りまとめ担当が一度だけ記録する。
