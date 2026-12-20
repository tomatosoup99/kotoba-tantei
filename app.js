/* =========================================================
   ことばたんてい ロジック・ラボ - Application Engine
   ========================================================= */

(function () {
  "use strict";

  const STORAGE_KEY = "kotoba_tantei_save_v1";

  /* ---------- 低学年サポート用 自動ふりがな辞書 ----------
     quests.js 内の明示指定 {漢字|よみ} を優先し、
     残った漢字語句にも自動でルビを振ることで小1でも100%読めるようにする */
  const AUTO_RUBY_DICT = [
    ["東京学芸大学附属世田谷中", "とうきょうがくげいだいがくふぞくせたがやちゅう"],
    ["都立中高一貫校適性検査", "とりつちゅうこういっかんこうてきせいけんさ"],
    ["小学校三年生", "しょうがっこうさんねんせい"],
    ["小学校低学年", "しょうがっこうていがくねん"],
    ["人間観察日記", "にんげんかんさつにっき"],
    ["大学入学共通", "だいがくにゅうがくきょうつう"],
    ["都立共同作成", "とりつきょうどうさくせい"],
    ["都立高校入試", "とりつこうこうにゅうし"],
    ["理論物理学者", "りろんぶつりがくしゃ"],
    ["理論物理学", "りろんぶつりがく"],
    ["都立小石川", "とりつこいしかわ"],
    ["大せいかい", "だいせいかい"],
    ["照らし合わ", "てらしあわ"],
    ["一度見直", "いちどみなお"],
    ["演奏時間", "えんそうじかん"],
    ["王道作品", "おうどうさくひん"],
    ["宮沢賢治", "みやざわけんじ"],
    ["橋本幸士", "はしもとこうじ"],
    ["古典融合", "こてんゆうごう"],
    ["作品全体", "さくひんぜんたい"],
    ["試験問題", "しけんもんだい"],
    ["自然観察", "しぜんかんさつ"],
    ["実験結果", "じっけんけっか"],
    ["対照実験", "たいしょうじっけん"],
    ["書きもの", "かきもの"],
    ["小金井中", "こがねいちゅう"],
    ["小説問題", "しょうせつもんだい"],
    ["新美南吉", "にいみなんきち"],
    ["生きもの", "いきもの"],
    ["赤木明登", "あかぎあきと"],
    ["大じまん", "だいじまん"],
    ["大ピンチ", "だいピンチ"],
    ["大ヒント", "だいヒント"],
    ["大ルール", "だいルール"],
    ["大学入試", "だいがくにゅうし"],
    ["大阪大学", "おおさかだいがく"],
    ["大人っぽ", "おとなっぽ"],
    ["長編小説", "ちょうへんしょうせつ"],
    ["低学年向", "ていがくねんむ"],
    ["適性検査", "てきせいけんさ"],
    ["哲学論評", "てつがくろんぴょう"],
    ["伝統音楽", "でんとうおんがく"],
    ["伝統芸能", "でんとうげいのう"],
    ["登場人物", "とうじょうじんぶつ"],
    ["都立入試", "とりつにゅうし"],
    ["湯川先生", "ゆかわせんせい"],
    ["二人以上", "ふたりいじょう"],
    ["入試小問", "にゅうししょうもん"],
    ["入試問題", "にゅうしもんだい"],
    ["比較思考", "ひかくしこう"],
    ["物理学者", "ぶつりがくしゃ"],
    ["名作小説", "めいさくしょうせつ"],
    ["名作短編", "めいさくたんぺん"],
    ["名作童話", "めいさくどうわ"],
    ["論理構造", "ろんりこうぞう"],
    ["論理推論", "ろんりすいろん"],
    ["論理探偵", "ろんりたんてい"],
    ["何センチ", "なんセンチ"],
    ["十分の一", "じゅうぶんのいち"],
    ["一ミリ", "いちみり"],
    ["10分間", "10ぷんかん"],
    ["25分間", "25ふんかん"],
    ["35分", "35ふん"],
    ["45分", "45ふん"],
    ["10時", "10じ"],
    ["3段階", "3だんかい"],
    ["令和8年度", "れいわ8ねんど"],
    ["令和8", "れいわ8"],
    ["2026年", "2026ねん"],
    ["小学校", "しょうがっこう"],
    ["三年生", "さんねんせい"],
    ["1年生", "1ねんせい"],
    ["低学年", "ていがくねん"],
    ["高校生", "こうこうせい"],
    ["小石川", "こいしかわ"],
    ["世田谷", "せたがや"],
    ["一瞬思", "いっしゅんおも"],
    ["一生役", "いっしょうやく"],
    ["一生けんめい", "いっしょうけんめい"],
    ["運動会", "うんどうかい"],
    ["音楽会", "おんがくかい"],
    ["何十年", "なんじゅうねん"],
    ["何びき", "なんびき"],
    ["科学者", "かがくしゃ"],
    ["画用紙", "がようし"],
    ["絵の具", "えのぐ"],
    ["絵ふで", "えふで"],
    ["お絵かき", "おえかき"],
    ["おえかき", "おえかき"],
    ["会話文", "かいわぶん"],
    ["観察力", "かんさつりょく"],
    ["共通点", "きょうつうてん"],
    ["具体例", "ぐたいれい"],
    ["研究者", "けんきゅうしゃ"],
    ["工藝家", "こうげいか"],
    ["思考法", "しこうほう"],
    ["実験室", "じっけんしつ"],
    ["主人公", "しゅじんこう"],
    ["十二月", "じゅうにがつ"],
    ["出来事", "できごと"],
    ["小太鼓", "こだいこ"],
    ["大太鼓", "おおだいこ"],
    ["和太鼓", "わだいこ"],
    ["審査員", "しんさいん"],
    ["水蒸気", "すいじょうき"],
    ["随筆家", "ずいひつか"],
    ["説明文", "せつめいぶん"],
    ["問題文", "もんだいぶん"],
    ["論説文", "ろんせつぶん"],
    ["総仕上", "そうしあ"],
    ["代表作", "だいひょうさく"],
    ["大成功", "だいせいこう"],
    ["第一歩", "だいいっぽ"],
    ["鉄砲玉", "てっぽうだま"],
    ["白銅貨", "はくどうか"],
    ["物理学", "ぶつりがく"],
    ["勉強家", "べんきょうか"],
    ["名探偵", "めいたんてい"],
    ["六角形", "ろっかくけい"],
    ["六百年", "ろっぴゃくねん"],
    ["大問3", "だいもん3"],
    ["大問4", "だいもん4"],
    ["大問5", "だいもん5"],
    ["大問", "だいもん"],
    ["第3問", "だい3もん"],
    ["問1", "とい1"],
    ["問2", "とい2"],
    ["問3", "とい3"],
    ["問4", "とい4"],
    ["問5", "とい5"],
    ["小1", "しょう1"],
    ["小2", "しょう2"],
    ["小3", "しょう3"],
    ["1部", "1ぶ"],
    ["2部", "2ぶ"],
    ["3部", "3ぶ"],
    ["2回", "2かい"],
    ["2人", "ふたり"],
    ["6校", "6こう"],
    ["一ぴき", "いっぴき"],
    ["二まい", "にまい"],
    ["二日", "ふつか"],
    ["一人", "ひとり"],
    ["二人", "ふたり"],
    ["三人", "さんにん"],
    ["五つ", "いつつ"],
    ["六つ", "むっつ"],
    ["五月", "ごがつ"],
    ["一日", "いちにち"],
    ["一度", "いちど"],
    ["一番", "いちばん"],
    ["一瞬", "いっしゅん"],
    ["一生", "いっしょう"],
    ["一致", "いっち"],
    ["一見", "いっけん"],
    ["一貫", "いっかん"],
    ["一歩", "いっぽ"],
    ["真ん中", "まんなか"],
    ["表向き", "おもてむき"],
    ["道ばた", "みちばた"],
    ["引っ越", "ひっこ"],
    ["買いもの", "かいもの"],
    ["帰り道", "かえりみち"],
    ["言い負", "いいま"],
    ["切り分", "きりわ"],
    ["仕分け", "しわけ"],
    ["取り出", "とりだ"],
    ["取りか", "とりか"],
    ["受けと", "うけと"],
    ["見くら", "みくら"],
    ["見直", "みなお"],
    ["見上", "みあ"],
    ["見送", "みおく"],
    ["見当", "けんとう"],
    ["見方", "みかた"],
    ["入れか", "いれか"],
    ["置きか", "おきか"],
    ["ぬり直", "ぬりなお"],
    ["やり直", "やりなお"],
    ["えらび直", "えらびなお"],
    ["かき足", "かきた"],
    ["突きや", "つきや"],
    ["ぬけ出", "ぬけだ"],
    ["のり出", "のりだ"],
    ["落ちこ", "おちこ"],
    ["押しつ", "おしつ"],
    ["打ち鳴", "うちな"],
    ["締めく", "しめく"],
    ["盛りあ", "もりあ"],
    ["出し合", "だしあ"],
    ["話し合", "はなしあ"],
    ["分かり合", "わかりあ"],
    ["組み合", "くみあ"],
    ["組み立", "くみた"],
    ["くり返", "くりかえ"],
    ["はね返", "はねかえ"],
    ["飛びつ", "とびつ"],
    ["乗りも", "のりも"],
    ["乗せて", "のせて"],
    ["木の葉", "このは"],
    ["お姉ちゃん", "おねえちゃん"],
    ["お父さん", "おとうさん"],
    ["お母さん", "おかあさん"],
    ["母さん", "かあさん"],
    ["兄さん", "にいさん"],
    ["弟たち", "おとうとたち"],
    ["男の子", "おとこのこ"],
    ["女の子", "おんなのこ"],
    ["子ども用", "こどもよう"],
    ["当てはめ", "あてはめ"],
    ["指さし", "ゆびさし"],
    ["会える", "あえる"],
    ["に対して", "にたいして"],
    ["感じ", "かんじ"],
    ["伝え", "つたえ"],
    ["誤り", "あやまり"],
    ["子ども", "こども"],
    ["友だち", "ともだち"],
    ["私たち", "わたしたち"],
    ["思いつ", "おもいつ"],
    ["思いこ", "おもいこ"],
    ["思いき", "おもいき"],
    ["思い出", "おもいで"],
    ["面白", "おもしろ"],
    ["黒っぽ", "くろっぽ"],
    ["重た", "おもた"],
    ["重すぎ", "おもすぎ"],
    ["優しさ", "やさしさ"],
    ["暗号", "あんごう"],
    ["意見", "いけん"],
    ["意味", "いみ"],
    ["宇宙", "うちゅう"],
    ["演奏", "えんそう"],
    ["奥行", "おくゆ"],
    ["奥深", "おくぶか"],
    ["温度", "おんど"],
    ["音楽", "おんがく"],
    ["価値", "かち"],
    ["家族", "かぞく"],
    ["科学", "かがく"],
    ["荷物", "にもつ"],
    ["過去", "かこ"],
    ["雅楽", "ががく"],
    ["会話", "かいわ"],
    ["開始", "かいし"],
    ["絵本", "えほん"],
    ["核心", "かくしん"],
    ["確認", "かくにん"],
    ["学校", "がっこう"],
    ["楽器", "がっき"],
    ["完成", "かんせい"],
    ["感心", "かんしん"],
    ["感想", "かんそう"],
    ["感動", "かんどう"],
    ["観察", "かんさつ"],
    ["気持", "きも"],
    ["気体", "きたい"],
    ["汽車", "きしゃ"],
    ["規則", "きそく"],
    ["記録", "きろく"],
    ["逆算", "ぎゃくさん"],
    ["逆接", "ぎゃくせつ"],
    ["巨大", "きょだい"],
    ["共通", "きょうつう"],
    ["金属", "きんぞく"],
    ["空気", "くうき"],
    ["兄弟", "きょうだい"],
    ["景色", "けしき"],
    ["結果", "けっか"],
    ["結晶", "けっしょう"],
    ["結末", "けつまつ"],
    ["結論", "けつろん"],
    ["研究", "けんきゅう"],
    ["元気", "げんき"],
    ["原因", "げんいん"],
    ["幻灯", "げんとう"],
    ["言葉", "ことば"],
    ["吾輩", "わがはい"],
    ["後半", "こうはん"],
    ["前半", "ぜんはん"],
    ["公園", "こうえん"],
    ["口数", "くちかず"],
    ["工芸", "こうげい"],
    ["工藝", "こうげい"],
    ["工作", "こうさく"],
    ["工夫", "くふう"],
    ["構図", "こうず"],
    ["構成", "こうせい"],
    ["硬貨", "こうか"],
    ["行動", "こうどう"],
    ["高校", "こうこう"],
    ["合意", "ごうい"],
    ["国語", "こくご"],
    ["理科", "りか"],
    ["黒板", "こくばん"],
    ["骨組", "ほねぐ"],
    ["砂糖", "さとう"],
    ["最後", "さいご"],
    ["最初", "さいしょ"],
    ["作品", "さくひん"],
    ["作成", "さくせい"],
    ["山場", "やまば"],
    ["仕事", "しごと"],
    ["姿勢", "しせい"],
    ["資料", "しりょう"],
    ["事実", "じじつ"],
    ["時間", "じかん"],
    ["時計", "とけい"],
    ["時刻", "じこく"],
    ["分間", "ふんかん"],
    ["自身", "じしん"],
    ["自然", "しぜん"],
    ["自分", "じぶん"],
    ["自由", "じゆう"],
    ["失敗", "しっぱい"],
    ["実験", "じっけん"],
    ["実際", "じっさい"],
    ["実は", "じつは"],
    ["写真", "しゃしん"],
    ["主人", "しゅじん"],
    ["主張", "しゅちょう"],
    ["手紙", "てがみ"],
    ["樹液", "じゅえき"],
    ["収録", "しゅうろく"],
    ["終了", "しゅうりょう"],
    ["十分", "じゅうぶん"],
    ["出会", "であ"],
    ["瞬間", "しゅんかん"],
    ["順番", "じゅんばん"],
    ["書斎", "しょさい"],
    ["勝手", "かって"],
    ["小鳥", "ことり"],
    ["小説", "しょうせつ"],
    ["短編", "たんぺん"],
    ["照合", "しょうごう"],
    ["証拠", "しょうこ"],
    ["証明", "しょうめい"],
    ["賞品", "しょうひん"],
    ["場面", "ばめん"],
    ["条件", "じょうけん"],
    ["職業", "しょくぎょう"],
    ["職人", "しょくにん"],
    ["心配", "しんぱい"],
    ["親子", "おやこ"],
    ["身近", "みぢか"],
    ["針型", "はりがた"],
    ["人間", "にんげん"],
    ["人工", "じんこう"],
    ["人類", "じんるい"],
    ["推理", "すいり"],
    ["推論", "すいろん"],
    ["水面", "すいめん"],
    ["数字", "すうじ"],
    ["数式", "すうしき"],
    ["世界", "せかい"],
    ["性質", "せいしつ"],
    ["整理", "せいり"],
    ["正解", "せいかい"],
    ["正確", "せいかく"],
    ["正体", "しょうたい"],
    ["生徒", "せいと"],
    ["青色", "あおいろ"],
    ["説明", "せつめい"],
    ["絶対", "ぜったい"],
    ["先生", "せんせい"],
    ["川原", "かわら"],
    ["川底", "かわぞこ"],
    ["全員", "ぜんいん"],
    ["全体", "ぜんたい"],
    ["素材", "そざい"],
    ["想像", "そうぞう"],
    ["相手", "あいて"],
    ["体験", "たいけん"],
    ["対比", "たいひ"],
    ["比較", "ひかく"],
    ["対話", "たいわ"],
    ["台所", "だいどころ"],
    ["大会", "たいかい"],
    ["大切", "たいせつ"],
    ["大学", "だいがく"],
    ["入学", "にゅうがく"],
    ["中学", "ちゅうがく"],
    ["都立", "とりつ"],
    ["谷川", "たにがわ"],
    ["探究", "たんきゅう"],
    ["探偵", "たんてい"],
    ["知恵", "ちえ"],
    ["地上", "ちじょう"],
    ["中心", "ちゅうしん"],
    ["仲間", "なかま"],
    ["仲直", "なかなお"],
    ["抽象", "ちゅうしょう"],
    ["昼寝", "ひるね"],
    ["注目", "ちゅうもく"],
    ["挑戦", "ちょうせん"],
    ["直後", "ちょくご"],
    ["直前", "ちょくぜん"],
    ["鉄則", "てっそく"],
    ["天井", "てんじょう"],
    ["電車", "でんしゃ"],
    ["列車", "れっしゃ"],
    ["線路", "せんろ"],
    ["登場", "とうじょう"],
    ["都会", "とかい"],
    ["童話", "どうわ"],
    ["道具", "どうぐ"],
    ["特徴", "とくちょう"],
    ["特別", "とくべつ"],
    ["内容", "ないよう"],
    ["日記", "にっき"],
    ["日本", "にほん"],
    ["年度", "ねんど"],
    ["年輪", "ねんりん"],
    ["納得", "なっとく"],
    ["配置", "はいち"],
    ["発見", "はっけん"],
    ["発表", "はっぴょう"],
    ["反対", "はんたい"],
    ["比喩", "ひゆ"],
    ["筆者", "ひっしゃ"],
    ["表面", "ひょうめん"],
    ["評価", "ひょうか"],
    ["部屋", "へや"],
    ["部分", "ぶぶん"],
    ["物語", "ものがたり"],
    ["文豪", "ぶんごう"],
    ["文字", "もじ"],
    ["文章", "ぶんしょう"],
    ["変化", "へんか"],
    ["片方", "かたほう"],
    ["両方", "りょうほう"],
    ["宝物", "たからもの"],
    ["方向", "ほうこう"],
    ["冒頭", "ぼうとう"],
    ["本物", "ほんもの"],
    ["本文", "ほんぶん"],
    ["翻案", "ほんあん"],
    ["毎日", "まいにち"],
    ["満足", "まんぞく"],
    ["未来", "みらい"],
    ["夢中", "むちゅう"],
    ["矛盾", "むじゅん"],
    ["名作", "めいさく"],
    ["名人", "めいじん"],
    ["名前", "なまえ"],
    ["毛糸", "けいと"],
    ["目指", "めざ"],
    ["目線", "めせん"],
    ["問題", "もんだい"],
    ["野生", "やせい"],
    ["有名", "ゆうめい"],
    ["用意", "ようい"],
    ["理由", "りゆう"],
    ["裏側", "うらがわ"],
    ["論評", "ろんぴょう"],
    ["論理", "ろんり"],
    ["段階", "だんかい"],
    ["試験", "しけん"],
    ["随筆", "ずいひつ"],
    ["生ま", "うま"],
    ["生き", "いき"],
    ["急ぎ", "いそぎ"],
    ["急に", "きゅうに"],
    ["急", "きゅう"],
    ["序", "じょ"],
    ["破", "は"],
    ["暗", "くら"],
    ["育", "そだ"],
    ["一", "いち"],
    ["二", "に"],
    ["五", "ご"],
    ["六", "ろく"],
    ["羽", "はね"],
    ["雲", "くも"],
    ["液", "えき"],
    ["遠", "とお"],
    ["近", "ちか"],
    ["塩", "しお"],
    ["奥", "おく"],
    ["屋", "や"],
    ["音", "おと"],
    ["下", "した"],
    ["上", "うえ"],
    ["中", "なか"],
    ["外", "そと"],
    ["前", "まえ"],
    ["後", "あと"],
    ["右", "みぎ"],
    ["左", "ひだり"],
    ["横", "よこ"],
    ["間", "あいだ"],
    ["底", "そこ"],
    ["先", "さき"],
    ["何", "なに"],
    ["家", "いえ"],
    ["芽", "め"],
    ["花", "はな"],
    ["葉", "は"],
    ["木", "き"],
    ["森", "もり"],
    ["山", "やま"],
    ["川", "かわ"],
    ["池", "いけ"],
    ["湖", "みずうみ"],
    ["海", "うみ"],
    ["空", "そら"],
    ["風", "かぜ"],
    ["雪", "ゆき"],
    ["氷", "こおり"],
    ["水", "みず"],
    ["湯", "ゆ"],
    ["石", "いし"],
    ["布", "ぬの"],
    ["皮", "かわ"],
    ["膜", "まく"],
    ["実", "み"],
    ["竹", "たけ"],
    ["紙", "かみ"],
    ["糸", "いと"],
    ["金", "かね"],
    ["酒", "さけ"],
    ["器", "うつわ"],
    ["戸", "と"],
    ["窓", "まど"],
    ["壁", "かべ"],
    ["床", "ゆか"],
    ["町", "まち"],
    ["道", "みち"],
    ["天", "てん"],
    ["星", "ほし"],
    ["月", "つき"],
    ["日", "ひ"],
    ["朝", "あさ"],
    ["昼", "ひる"],
    ["夜", "よる"],
    ["春", "はる"],
    ["夏", "なつ"],
    ["秋", "あき"],
    ["冬", "ふゆ"],
    ["今", "いま"],
    ["昔", "むかし"],
    ["年", "とし"],
    ["時", "とき"],
    ["人", "ひと"],
    ["私", "わたし"],
    ["僕", "ぼく"],
    ["父", "ちち"],
    ["母", "はは"],
    ["兄", "あに"],
    ["姉", "あね"],
    ["弟", "おとうと"],
    ["子", "こ"],
    ["女", "おんな"],
    ["男", "おとこ"],
    ["友", "とも"],
    ["皆", "みな"],
    ["誰", "だれ"],
    ["係", "かかり"],
    ["猫", "ねこ"],
    ["鳥", "とり"],
    ["魚", "さかな"],
    ["虫", "むし"],
    ["手", "て"],
    ["目", "め"],
    ["耳", "みみ"],
    ["口", "くち"],
    ["首", "くび"],
    ["頭", "あたま"],
    ["顔", "かお"],
    ["毛", "け"],
    ["腹", "はら"],
    ["身", "み"],
    ["息", "いき"],
    ["心", "こころ"],
    ["命", "いのち"],
    ["夢", "ゆめ"],
    ["力", "ちから"],
    ["声", "こえ"],
    ["光", "ひかり"],
    ["色", "いろ"],
    ["青", "あお"],
    ["赤", "あか"],
    ["黒", "くろ"],
    ["白", "しろ"],
    ["絵", "え"],
    ["筆", "ふで"],
    ["笛", "ふえ"],
    ["曲", "きょく"],
    ["能", "のう"],
    ["歌", "うた"],
    ["本", "ほん"],
    ["文", "ぶん"],
    ["字", "じ"],
    ["名", "な"],
    ["題", "だい"],
    ["問", "とい"],
    ["答", "こた"],
    ["例", "れい"],
    ["表", "ひょう"],
    ["図", "ず"],
    ["線", "せん"],
    ["点", "てん"],
    ["形", "かたち"],
    ["型", "がた"],
    ["丸", "まる"],
    ["玉", "たま"],
    ["針", "はり"],
    ["輪", "わ"],
    ["包", "つつ"],
    ["味", "あじ"],
    ["賞", "しょう"],
    ["部", "ぶ"],
    ["番", "ばん"],
    ["回", "かい"],
    ["度", "ど"],
    ["数", "かず"],
    ["量", "りょう"],
    ["方", "ほう"],
    ["所", "ところ"],
    ["面", "めん"],
    ["根", "ね"],
    ["大", "おお"],
    ["小", "ちい"],
    ["多", "おお"],
    ["少", "すく"],
    ["長", "なが"],
    ["短", "みじか"],
    ["高", "たか"],
    ["広", "ひろ"],
    ["深", "ふか"],
    ["重", "おも"],
    ["強", "つよ"],
    ["速", "はや"],
    ["早", "はや"],
    ["静", "しず"],
    ["明", "あか"],
    ["美", "うつく"],
    ["新", "あたら"],
    ["良", "よ"],
    ["正", "ただ"],
    ["同", "おな"],
    ["別", "べつ"],
    ["他", "ほか"],
    ["次", "つぎ"],
    ["初", "はじ"],
    ["真", "ま"],
    ["無", "な"],
    ["好", "す"],
    ["楽", "たの"],
    ["喜", "よろこ"],
    ["嬉", "うれ"],
    ["怒", "おこ"],
    ["泣", "な"],
    ["笑", "わら"],
    ["驚", "おどろ"],
    ["願", "ねが"],
    ["信", "しん"],
    ["思", "おも"],
    ["考", "かんが"],
    ["知", "し"],
    ["分", "わ"],
    ["覚", "おぼ"],
    ["忘", "わす"],
    ["見", "み"],
    ["聞", "き"],
    ["読", "よ"],
    ["書", "か"],
    ["話", "はな"],
    ["言", "い"],
    ["語", "かた"],
    ["呼", "よ"],
    ["教", "おし"],
    ["学", "まな"],
    ["調", "しら"],
    ["試", "ため"],
    ["探", "さが"],
    ["解", "と"],
    ["描", "えが"],
    ["使", "つか"],
    ["作", "つく"],
    ["持", "も"],
    ["取", "と"],
    ["捨", "す"],
    ["投", "な"],
    ["落", "お"],
    ["拾", "ひろ"],
    ["置", "お"],
    ["並", "なら"],
    ["集", "あつ"],
    ["選", "えら"],
    ["比", "くら"],
    ["合", "あ"],
    ["切", "き"],
    ["変", "か"],
    ["消", "き"],
    ["残", "のこ"],
    ["増", "ふ"],
    ["開", "あ"],
    ["閉", "し"],
    ["入", "はい"],
    ["出", "だ"],
    ["行", "い"],
    ["来", "く"],
    ["帰", "かえ"],
    ["走", "はし"],
    ["歩", "ある"],
    ["飛", "と"],
    ["動", "うご"],
    ["止", "と"],
    ["立", "た"],
    ["座", "すわ"],
    ["寝", "ね"],
    ["起", "お"],
    ["住", "す"],
    ["生", "い"],
    ["買", "か"],
    ["売", "う"],
    ["送", "おく"],
    ["届", "とど"],
    ["受", "う"],
    ["待", "ま"],
    ["追", "お"],
    ["進", "すす"],
    ["続", "つづ"],
    ["始", "はじ"],
    ["終", "お"],
    ["事務所", "じむしょ"],
    ["冒険", "ぼうけん"],
    ["花丸", "はなまる"],
    ["外遊", "そとあそ"],
    ["最高", "さいこう"],
    ["位置", "いち"],
    ["一発", "いっぱつ"],
    ["解き明", "ときあ"],
    ["見返", "みかえ"],
    ["決", "き"],
    ["打", "う"],
    ["鳴", "な"],
    ["押", "お"],
    ["引", "ひ"],
    ["突", "つ"],
    ["向", "む"],
    ["直", "なお"],
    ["返", "かえ"],
    ["似", "に"],
    ["熟", "じゅく"],
    ["気", "き"]
  ].sort(function (a, b) {
    return b[0].length - a[0].length;
  });

  /* ---------- HTML安全変換＋ルビ・強調レンダラ ---------- */
  function escapeHtml(raw) {
    return String(raw)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function renderRichText(raw) {
    if (!raw) return "";
    let text = escapeHtml(raw);

    // 1. 明示ルビ {漢字|よみ} をプレースホルダに退避
    const rubyTokens = [];
    text = text.replace(/\{([^{}|]+)\|([^{}|]+)\}/g, function (_, base, rt) {
      const idx = rubyTokens.length;
      rubyTokens.push("<ruby>" + base + "<rt>" + rt + "</rt></ruby>");
      return "\u0000RUBY" + idx + "\u0000";
    });

    // 2. 残っている漢字に自動ルビ辞書を適用（長い熟語順）
    for (let i = 0; i < AUTO_RUBY_DICT.length; i++) {
      const word = AUTO_RUBY_DICT[i][0];
      const reading = AUTO_RUBY_DICT[i][1];
      if (text.indexOf(word) !== -1) {
        text = text.split(word).join(
          "\u0000RUBY" + rubyTokens.length + "\u0000"
        );
        rubyTokens.push("<ruby>" + word + "<rt>" + reading + "</rt></ruby>");
      }
    }

    // 3. プレースホルダを戻す
    text = text.replace(/\u0000RUBY(\d+)\u0000/g, function (_, idx) {
      return rubyTokens[Number(idx)];
    });

    // 4. 強調タグ <strong>...</strong>・下線 [[...]]・改行
    text = text.replace(/&lt;strong&gt;([\s\S]*?)&lt;\/strong&gt;/g, "<strong>$1</strong>");
    text = text.replace(/\[\[([\s\S]*?)\]\]/g, '<span class="target-underline">$1</span>');
    text = text.replace(/\n/g, "<br />");
    return text;
  }

  /* 音声読み上げ用プレーンテキスト（ふりがな二重読み防止） */
  function toPlainSpeechText(raw) {
    if (!raw) return "";
    return String(raw)
      .replace(/\{([^{}|]+)\|([^{}|]+)\}/g, "$1")
      .replace(/\[\[([\s\S]*?)\]\]/g, "$1")
      .replace(/\s+/g, " ")
      .trim();
  }

  /* ---------- Web Audio 効果音シンセサイザー ---------- */
  const SoundFX = {
    ctx: null,
    enabled: true,
    ensureCtx: function () {
      if (!this.ctx && (window.AudioContext || window.webkitAudioContext)) {
        const Ctx = window.AudioContext || window.webkitAudioContext;
        this.ctx = new Ctx();
      }
      if (this.ctx && this.ctx.state === "suspended") {
        this.ctx.resume();
      }
    },
    tone: function (freq, startOffset, duration, type, gainVal) {
      if (!this.enabled) return;
      try {
        this.ensureCtx();
        if (!this.ctx) return;
        const now = this.ctx.currentTime + startOffset;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = type || "sine";
        osc.frequency.setValueAtTime(freq, now);
        gain.gain.setValueAtTime(gainVal || 0.12, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(now);
        osc.stop(now + duration);
      } catch (_) {
        // ignore audio restriction errors
      }
    },
    tap: function () {
      this.tone(520, 0, 0.07, "triangle", 0.08);
    },
    correct: function () {
      this.tone(523.25, 0, 0.12, "triangle", 0.13);
      this.tone(659.25, 0.1, 0.14, "triangle", 0.13);
      this.tone(783.99, 0.2, 0.24, "triangle", 0.15);
    },
    retry: function () {
      this.tone(360, 0, 0.14, "sine", 0.1);
      this.tone(320, 0.15, 0.18, "sine", 0.1);
    },
    fanfare: function () {
      const notes = [523.25, 659.25, 783.99, 1046.5];
      for (let i = 0; i < notes.length; i++) {
        this.tone(notes[i], i * 0.11, 0.28, "triangle", 0.15);
      }
    }
  };

  /* ---------- Web Speech API よみあげ ---------- */
  const TTS = {
    speaking: false,
    slow: true,
    stop: function () {
      if ("speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }
      this.speaking = false;
      updateTtsButton();
    },
    speakQuest: function (quest) {
      if (!("speechSynthesis" in window)) {
        alert("お使いのブラウザは音声よみあげに対応していません。");
        return;
      }
      if (this.speaking) {
        this.stop();
        return;
      }
      window.speechSynthesis.cancel();

      const parts = [toPlainSpeechText(quest.title)];
      if (quest.subdocs) {
        quest.subdocs.forEach(function (doc) {
          parts.push(toPlainSpeechText(doc.label));
          doc.paragraphs.forEach(function (p) {
            parts.push(toPlainSpeechText(p));
          });
        });
      } else if (quest.paragraphs) {
        quest.paragraphs.forEach(function (p) {
          parts.push(toPlainSpeechText(p));
        });
      }

      const utter = new SpeechSynthesisUtterance(parts.join("。 "));
      utter.lang = "ja-JP";
      utter.rate = this.slow ? 0.85 : 1.0;
      utter.pitch = 1.04;

      const voices = window.speechSynthesis.getVoices();
      const jaVoice =
        voices.find(function (v) {
          return v.lang && v.lang.indexOf("ja") === 0 && /Nanami|Haruka|Kyoko|Google/i.test(v.name);
        }) ||
        voices.find(function (v) {
          return v.lang && v.lang.indexOf("ja") === 0;
        });
      if (jaVoice) {
        utter.voice = jaVoice;
      }

      utter.onend = function () {
        TTS.speaking = false;
        updateTtsButton();
      };
      utter.onerror = function () {
        TTS.speaking = false;
        updateTtsButton();
      };

      this.speaking = true;
      updateTtsButton();
      window.speechSynthesis.speak(utter);
    }
  };


  function updateTtsButton() {
    const btn = document.getElementById("btnSpeakToggle");
    if (!btn) return;
    if (TTS.speaking) {
      btn.textContent = "⏹ とめる";
      btn.classList.add("speaking");
    } else {
      btn.textContent = "🔊 よんで！";
      btn.classList.remove("speaking");
    }
  }

  /* ---------- セーブデータ＆アプリ状態 ---------- */
  function getTodayKey() {
    const d = new Date();
    return (
      d.getFullYear() +
      "-" +
      String(d.getMonth() + 1).padStart(2, "0") +
      "-" +
      String(d.getDate()).padStart(2, "0")
    );
  }

  function loadSave() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        return {
          settings: Object.assign({ ruby: true, largeFont: false, sound: true, slowTts: true }, parsed.settings || {}),
          quests: parsed.quests || {},
          daily: parsed.daily || {}
        };
      }
    } catch (_) {
      // ignore storage errors
    }
    return {
      settings: { ruby: true, largeFont: false, sound: true, slowTts: true },
      quests: {},
      daily: {}
    };
  }

  function persistSave() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state.save));
    } catch (_) {
      // ignore storage errors
    }
  }

  function findNextRecommendedQuest() {
    const quests = window.QUEST_DATA;
    for (let i = 0; i < quests.length; i++) {
      const rec = state.save.quests[quests[i].id];
      if (!rec || !rec.cleared) {
        return quests[i];
      }
    }
    return quests[0];
  }

  const state = {
    save: loadSave(),
    filterLevel: "1",
    currentQuest: null,
    currentMissionIdx: 0,
    retriesInQuest: 0,
    missionSolved: false,
    puzzleInput: null
  };

  /* ---------- 設定反映 ---------- */
  function applySettings() {
    const s = state.save.settings;
    document.body.classList.toggle("ruby-on", !!s.ruby);
    document.body.classList.toggle("ruby-off", !s.ruby);
    document.body.classList.toggle("font-large", !!s.largeFont);
    document.body.classList.toggle("font-normal", !s.largeFont);

    SoundFX.enabled = !!s.sound;
    TTS.slow = !!s.slowTts;

    const btnRuby = document.getElementById("btnToggleRuby");
    btnRuby.classList.toggle("active", !!s.ruby);
    btnRuby.setAttribute("aria-pressed", String(!!s.ruby));
    btnRuby.textContent = "あ ふりがな " + (s.ruby ? "ON" : "OFF");

    const btnFont = document.getElementById("btnToggleFont");
    btnFont.classList.toggle("active", !!s.largeFont);
    btnFont.setAttribute("aria-pressed", String(!!s.largeFont));
    btnFont.textContent = "もじ：" + (s.largeFont ? "おおきめ" : "ふつう");

    const btnSound = document.getElementById("btnToggleSound");
    btnSound.classList.toggle("active", !!s.sound);
    btnSound.setAttribute("aria-pressed", String(!!s.sound));
    btnSound.textContent = s.sound ? "🔔" : "🔕";

    const btnSpeed = document.getElementById("btnSpeakSpeed");
    if (btnSpeed) {
      btnSpeed.textContent = s.slowTts ? "🐢 ゆっくり" : "🐇 ふつう";
    }
  }

  /* ---------- 画面切り替え（ヘッダーも自動切替） ---------- */
  function showScreen(screenId) {
    TTS.stop();
    document.querySelectorAll(".screen").forEach(function (el) {
      el.classList.toggle("active", el.id === screenId);
    });
    const isHome = screenId === "screenHome";
    document.getElementById("headerHomeBrand").classList.toggle("hidden", !isHome);
    document.getElementById("headerQuestNav").classList.toggle("hidden", isHome);
    window.scrollTo(0, 0);
  }

  function syncLevelTabUI() {
    document.querySelectorAll(".level-tab").forEach(function (tab) {
      tab.classList.toggle("active", tab.getAttribute("data-level") === String(state.filterLevel));
    });
  }

  /* ---------- ホーム画面＆きろくモーダルの描画 ---------- */
  function renderHome() {
    const quests = window.QUEST_DATA;
    const savedQuests = state.save.quests;

    let totalStars = 0;
    let clearedCount = 0;
    let talkCount = 0;
    const skillCounts = {};
    const skillTotals = {};

    window.LOGIC_SKILLS.forEach(function (sk) {
      skillCounts[sk.id] = 0;
      skillTotals[sk.id] = 0;
    });

    quests.forEach(function (q) {
      q.skills.forEach(function (skId) {
        if (skillTotals[skId] !== undefined) skillTotals[skId] += 1;
      });
      const rec = savedQuests[q.id];
      if (rec && rec.cleared) {
        clearedCount += 1;
        totalStars += rec.stars || 0;
        q.skills.forEach(function (skId) {
          if (skillCounts[skId] !== undefined) skillCounts[skId] += 1;
        });
      }
      if (rec && rec.talkStamped) {
        talkCount += 1;
      }
    });

    const todayCount = state.save.daily[getTodayKey()] || 0;

    // ヘッダースコア＆きろくモーダルの数値更新
    document.getElementById("statStars").textContent = String(totalStars);
    document.getElementById("statMaxStars").textContent = String(quests.length * 3);
    document.getElementById("statTalks").textContent = String(talkCount);

    document.getElementById("recStars").textContent = String(totalStars);
    document.getElementById("recMaxStars").textContent = String(quests.length * 3);
    document.getElementById("recCleared").textContent = String(clearedCount);
    document.getElementById("recTotalQuests").textContent = String(quests.length);
    document.getElementById("statToday").textContent = String(todayCount);
    document.getElementById("recTalks").textContent = String(talkCount);

    // 「すぐあそぶ！」ボタンの更新
    const nextQ = findNextRecommendedQuest();
    const quickSub = document.getElementById("quickPlaySub");
    const quickTitle = document.getElementById("quickPlayTitle");
    const quickEmoji = document.getElementById("quickPlayEmoji");

    if (clearedCount === 0) {
      quickSub.textContent = "さいしょは ここをタップ！";
    } else if (clearedCount === quests.length) {
      quickSub.textContent = "ぜんぶクリア！もういちどあそぶ";
    } else {
      quickSub.textContent = "つぎのぼうけんへ すすむ！";
    }
    quickTitle.innerHTML = renderRichText(nextQ.num + ". " + nextQ.title + " であそぶ！");
    quickEmoji.textContent = nextQ.icon || "🦉";

    // ロジまるの応援メッセージ（きろくモーダル内）
    const speechEl = document.getElementById("heroSpeech");
    if (clearedCount === quests.length) {
      speechEl.innerHTML = renderRichText(
        "🎉 すごい！全12ステージをすべてクリアした<strong>マスターことばたんてい</strong>だね！"
      );
    } else if (todayCount >= 2) {
      speechEl.innerHTML = renderRichText(
        "🌸 きょうは <strong>" + todayCount + "ステージ</strong> クリアして花丸いっぱい！外遊びやおしゃべりタイムにするのも最高だよ！"
      );
    } else {
      speechEl.innerHTML = renderRichText(
        "🦉 お話をじっくり読んで、「<strong>なぜ？</strong>」「<strong>なにが同じ？</strong>」「<strong>どこがしょうこ？</strong>」を見つける冒険を楽しもう！"
      );
    }

    // 5つのスキル図鑑（きろくモーダル内）
    const skillsGrid = document.getElementById("skillsGrid");
    skillsGrid.innerHTML = window.LOGIC_SKILLS.map(function (sk) {
      const done = skillCounts[sk.id] || 0;
      const max = skillTotals[sk.id] || 1;
      const pct = Math.min(100, Math.round((done / max) * 100));
      return (
        '<div class="skill-card">' +
        '<div class="skill-top">' +
        "<span>" + sk.icon + " " + renderRichText(sk.name) + "</span>" +
        '<span class="skill-count">' + done + " / " + max + "</span>" +
        "</div>" +
        '<div class="skill-desc">' + renderRichText(sk.desc) + "</div>" +
        '<div class="skill-bar"><div class="skill-bar-fill" style="width:' + pct + '%"></div></div>' +
        "</div>"
      );
    }).join("");

    syncLevelTabUI();

    // 選択中レベルの4ステージを2×2で描画（スクロール不要！）
    const filtered = quests.filter(function (q) {
      return String(q.level) === String(state.filterLevel);
    });

    const questGrid = document.getElementById("questGrid");
    questGrid.innerHTML = filtered
      .map(function (q) {
        const rec = savedQuests[q.id] || {};
        const stars = rec.stars || 0;
        const starStr =
          (stars >= 1 ? "⭐" : "☆") +
          (stars >= 2 ? "⭐" : "☆") +
          (stars >= 3 ? "⭐" : "☆");
        const talkIcon = rec.talkStamped ? " 💬" : "";
        const isNext = !rec.cleared && q.id === nextQ.id;

        return (
          '<article class="quest-card ' +
          (rec.cleared ? "cleared" : isNext ? "next-up" : "") +
          '" data-quest-id="' +
          q.id +
          '" role="button" tabindex="0">' +
          '<div class="qcard-main-row">' +
          '<div class="qcard-avatar">' +
          '<span class="qcard-num">' + q.num + "</span>" +
          "<span>" + (q.icon || "📖") + "</span>" +
          "</div>" +
          '<div class="qcard-info">' +
          '<h3 class="qcard-title">' + renderRichText(q.title) + "</h3>" +
          '<p class="qcard-summary">' + renderRichText(q.summary) + "</p>" +
          "</div>" +
          "</div>" +
          '<div class="qcard-bottom-row">' +
          '<div class="qcard-meta-left">' +
          '<span class="qcard-stars">' + starStr + talkIcon + "</span>" +
          '<span class="badge-genre genre-' + q.genre + '">' + q.genreLabel + "</span>" +
          "</div>" +
          '<span class="qcard-play-btn">' + (rec.cleared ? "もういちど ▶" : "あそぶ ▶") + "</span>" +
          "</div>" +
          "</article>"
        );
      })
      .join("");

    questGrid.querySelectorAll(".quest-card").forEach(function (card) {
      card.addEventListener("click", function () {
        SoundFX.tap();
        startQuest(card.getAttribute("data-quest-id"));
      });
      card.addEventListener("keydown", function (e) {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          SoundFX.tap();
          startQuest(card.getAttribute("data-quest-id"));
        }
      });
    });
  }

  /* ---------- クエスト開始＆見開き左ページ描画 ---------- */
  function startQuest(questId) {
    const quest = window.QUEST_DATA.find(function (q) {
      return q.id === questId;
    });
    if (!quest) return;

    state.currentQuest = quest;
    state.currentMissionIdx = 0;
    state.retriesInQuest = 0;
    state.missionSolved = false;
    state.filterLevel = String(quest.level);

    document.getElementById("questHeaderIcon").textContent = quest.icon || "📖";
    document.getElementById("questTitle").innerHTML = renderRichText(quest.num + ". " + quest.title);
    document.getElementById("passageSourceBadge").textContent = quest.genreLabel;
    document.getElementById("passageSourceDetail").innerHTML = renderRichText(quest.sourceTitle);

    const contentEl = document.getElementById("passageContent");
    const circleNums = ["①", "②", "③", "④", "⑤", "⑥", "⑦", "⑧"];
    let globalParaIdx = 0;

    if (quest.subdocs) {
      contentEl.innerHTML = quest.subdocs
        .map(function (doc) {
          const parasHtml = doc.paragraphs
            .map(function (p) {
              const numLabel = circleNums[globalParaIdx] || String(globalParaIdx + 1);
              globalParaIdx += 1;
              return (
                '<div class="para-block" tabindex="0">' +
                '<span class="para-num">' + numLabel + "</span>" +
                '<div class="para-text">' + renderRichText(p) + "</div>" +
                "</div>"
              );
            })
            .join("");
          return (
            '<div class="subdoc-box ' + doc.type + '">' +
            '<div class="subdoc-label">' + renderRichText(doc.label) + "</div>" +
            parasHtml +
            "</div>"
          );
        })
        .join("");
    } else {
      contentEl.innerHTML = quest.paragraphs
        .map(function (p) {
          const numLabel = circleNums[globalParaIdx] || String(globalParaIdx + 1);
          globalParaIdx += 1;
          return (
            '<div class="para-block" tabindex="0">' +
            '<span class="para-num">' + numLabel + "</span>" +
            '<div class="para-text">' + renderRichText(p) + "</div>" +
            "</div>"
          );
        })
        .join("");
    }

    contentEl.querySelectorAll(".para-block").forEach(function (blk) {
      blk.addEventListener("click", function () {
        SoundFX.tap();
        blk.classList.toggle("highlighted");
      });
    });

    // ことばメモ引き出しは初期状態で閉じて画面を広く使う
    const vocabEl = document.getElementById("vocabBox");
    const btnVocab = document.getElementById("btnToggleVocab");
    vocabEl.classList.add("hidden");
    btnVocab.classList.remove("open");

    if (quest.vocab && quest.vocab.length > 0) {
      btnVocab.classList.remove("hidden");
      vocabEl.innerHTML =
        '<ul class="vocab-list">' +
        quest.vocab
          .map(function (v) {
            return "<li><strong>" + renderRichText(v.word) + "</strong>：" + renderRichText(v.meaning) + "</li>";
          })
          .join("") +
        "</ul>";
    } else {
      btnVocab.classList.add("hidden");
    }

    showScreen("screenQuest");
    document.getElementById("passageScroll").scrollTop = 0;
    renderCurrentMission();
  }

  /* ---------- ミッション（右ページ）描画 ---------- */
  function renderStepDots() {
    const quest = state.currentQuest;
    const dotsEl = document.getElementById("questStepDots");
    dotsEl.innerHTML = quest.missions
      .map(function (_, idx) {
        let cls = "step-dot";
        if (idx < state.currentMissionIdx) cls += " done";
        else if (idx === state.currentMissionIdx) cls += " current";
        return '<div class="' + cls + '">' + (idx < state.currentMissionIdx ? "✓" : idx + 1) + "</div>";
      })
      .join("");
  }

  function initPuzzleInput(mission) {
    if (mission.type === "pointer") {
      state.puzzleInput = { selected: null };
    } else if (mission.type === "order") {
      const order = mission.initialOrder
        ? mission.initialOrder.slice()
        : mission.items.map(function (_, i) { return i; }).reverse();
      state.puzzleInput = { order: order };
    } else if (mission.type === "sort") {
      state.puzzleInput = { bins: mission.items.map(function () { return null; }) };
    } else if (mission.type === "compare") {
      const placements = {};
      mission.slots.forEach(function (sl) {
        placements[sl.id] = null;
      });
      state.puzzleInput = {
        placements: placements,
        activeSlotId: mission.slots[0].id
      };
    } else if (mission.type === "evidence") {
      state.puzzleInput = { step1: null, step2: null };
    }
  }

  function renderCurrentMission() {
    const quest = state.currentQuest;
    const mission = quest.missions[state.currentMissionIdx];
    state.missionSolved = false;

    renderStepDots();
    initPuzzleInput(mission);

    document.getElementById("missionTypeBadge").textContent = mission.badge;
    document.getElementById("missionStepLabel").textContent =
      "もんだい " + (state.currentMissionIdx + 1) + " / " + quest.missions.length;
    document.getElementById("missionQuestion").innerHTML = renderRichText(mission.question);

    const hintBubble = document.getElementById("hintBubble");
    hintBubble.classList.add("hidden");
    hintBubble.innerHTML = "🦉 <strong>ヒント：</strong> " + renderRichText(mission.hint);

    document.getElementById("retryBanner").classList.add("hidden");
    document.getElementById("correctOverlay").classList.add("hidden");

    const btnNext = document.getElementById("btnNextStep");
    btnNext.textContent =
      state.currentMissionIdx + 1 < quest.missions.length
        ? "つぎのもんだいへ ▶"
        : "🎉 クリア画面へ！";

    renderPuzzleStage();
    document.getElementById("missionScroll").scrollTop = 0;
  }

  function renderPuzzleStage() {
    const mission = state.currentQuest.missions[state.currentMissionIdx];
    const stageEl = document.getElementById("puzzleStage");
    const markers = ["ア", "イ", "ウ", "エ"];

    if (mission.type === "pointer") {
      stageEl.innerHTML =
        '<div class="choice-list">' +
        mission.choices
          .map(function (c, idx) {
            const sel = state.puzzleInput.selected === idx ? " selected" : "";
            return (
              '<button type="button" class="choice-btn' + sel + '" data-idx="' + idx + '">' +
              '<span class="choice-marker">' + markers[idx] + "</span>" +
              "<span>" + renderRichText(c) + "</span>" +
              "</button>"
            );
          })
          .join("") +
        "</div>";

      stageEl.querySelectorAll(".choice-btn").forEach(function (btn) {
        btn.addEventListener("click", function () {
          if (state.missionSolved) return;
          SoundFX.tap();
          state.puzzleInput.selected = Number(btn.getAttribute("data-idx"));
          renderPuzzleStage();
        });
      });
    } else if (mission.type === "order") {
      const order = state.puzzleInput.order;
      stageEl.innerHTML =
        '<div class="train-guide">🚂 右の <strong>▲ ▼</strong> ボタンでじゅんばんを入れかえよう！</div>' +
        '<div class="train-track">' +
        order
          .map(function (itemIdx, pos) {
            return (
              '<div class="train-car">' +
              '<div class="car-number">' + (pos + 1) + "ばん</div>" +
              '<div class="car-text">' + renderRichText(mission.items[itemIdx]) + "</div>" +
              '<div class="car-controls">' +
              '<button type="button" class="btn-move" data-dir="-1" data-pos="' +
              pos +
              '" ' +
              (pos === 0 ? "disabled" : "") +
              ' aria-label="上へ">▲</button>' +
              '<button type="button" class="btn-move" data-dir="1" data-pos="' +
              pos +
              '" ' +
              (pos === order.length - 1 ? "disabled" : "") +
              ' aria-label="下へ">▼</button>' +
              "</div>" +
              "</div>"
            );
          })
          .join("") +
        "</div>";

      stageEl.querySelectorAll(".btn-move").forEach(function (btn) {
        btn.addEventListener("click", function () {
          if (state.missionSolved) return;
          SoundFX.tap();
          const pos = Number(btn.getAttribute("data-pos"));
          const dir = Number(btn.getAttribute("data-dir"));
          const target = pos + dir;
          if (target >= 0 && target < order.length) {
            const tmp = order[pos];
            order[pos] = order[target];
            order[target] = tmp;
            renderPuzzleStage();
          }
        });
      });
    } else if (mission.type === "sort") {
      stageEl.innerHTML =
        '<div class="sort-cards">' +
        mission.items
          .map(function (item, idx) {
            const chosen = state.puzzleInput.bins[idx];
            return (
              '<div class="sort-item">' +
              '<div class="sort-statement">' + (idx + 1) + ". " + renderRichText(item.text) + "</div>" +
              '<div class="sort-bins">' +
              '<button type="button" class="bin-btn bin-a ' +
              (chosen === 0 ? "selected" : "") +
              '" data-item="' +
              idx +
              '" data-bin="0">' +
              renderRichText(mission.binLabels[0]) +
              "</button>" +
              '<button type="button" class="bin-btn bin-b ' +
              (chosen === 1 ? "selected" : "") +
              '" data-item="' +
              idx +
              '" data-bin="1">' +
              renderRichText(mission.binLabels[1]) +
              "</button>" +
              "</div>" +
              "</div>"
            );
          })
          .join("") +
        "</div>";

      stageEl.querySelectorAll(".bin-btn").forEach(function (btn) {
        btn.addEventListener("click", function () {
          if (state.missionSolved) return;
          SoundFX.tap();
          const itemIdx = Number(btn.getAttribute("data-item"));
          const binIdx = Number(btn.getAttribute("data-bin"));
          state.puzzleInput.bins[itemIdx] = binIdx;
          renderPuzzleStage();
        });
      });
    } else if (mission.type === "compare") {
      const placements = state.puzzleInput.placements;
      const activeSlotId = state.puzzleInput.activeSlotId;

      const slotsHtml = mission.slots
        .map(function (slot) {
          const chipId = placements[slot.id];
          const chipObj = mission.chips.find(function (c) {
            return c.id === chipId;
          });
          const isActive = activeSlotId === slot.id;
          return (
            '<div class="compare-slot-card ' +
            (isActive ? "active-slot" : "") +
            '" data-slot-id="' +
            slot.id +
            '">' +
            '<div class="slot-label ' +
            (slot.isBoth ? "both" : "") +
            '">' +
            renderRichText(slot.label) +
            "</div>" +
            '<button type="button" class="slot-value-btn ' +
            (chipObj ? "" : "empty") +
            '" data-slot-id="' +
            slot.id +
            '">' +
            (chipObj
              ? "✅ " + renderRichText(chipObj.text)
              : isActive
              ? "👇 下の青いカードからえらんでね！"
              : "（ここをタップしてカードを入れる）") +
            "</button>" +
            "</div>"
          );
        })
        .join("");

      const usedChipIds = Object.values(placements).filter(Boolean);
      const chipsHtml = mission.chips
        .map(function (chip) {
          const used = usedChipIds.indexOf(chip.id) !== -1;
          return (
            '<button type="button" class="compare-chip ' +
            (used ? "used" : "") +
            '" data-chip-id="' +
            chip.id +
            '">' +
            renderRichText(chip.text) +
            "</button>"
          );
        })
        .join("");

      stageEl.innerHTML =
        '<div class="compare-board">' +
        slotsHtml +
        "</div>" +
        '<div class="chip-bank-title">🃏 えらぶカード（タップすると上の光っているわくに入るよ）</div>' +
        '<div class="chip-bank">' +
        chipsHtml +
        "</div>";

      stageEl.querySelectorAll(".slot-value-btn").forEach(function (btn) {
        btn.addEventListener("click", function () {
          if (state.missionSolved) return;
          SoundFX.tap();
          state.puzzleInput.activeSlotId = btn.getAttribute("data-slot-id");
          renderPuzzleStage();
        });
      });

      stageEl.querySelectorAll(".compare-chip").forEach(function (btn) {
        btn.addEventListener("click", function () {
          if (state.missionSolved) return;
          SoundFX.tap();
          const chipId = btn.getAttribute("data-chip-id");
          const targetSlot = state.puzzleInput.activeSlotId || mission.slots[0].id;

          mission.slots.forEach(function (sl) {
            if (placements[sl.id] === chipId) {
              placements[sl.id] = null;
            }
          });
          placements[targetSlot] = chipId;

          const nextEmpty = mission.slots.find(function (sl) {
            return !placements[sl.id];
          });
          if (nextEmpty) {
            state.puzzleInput.activeSlotId = nextEmpty.id;
          }
          renderPuzzleStage();
        });
      });
    } else if (mission.type === "evidence") {
      const s1 = state.puzzleInput.step1;
      const s2 = state.puzzleInput.step2;

      const step1Html = mission.step1Choices
        .map(function (c, idx) {
          return (
            '<button type="button" class="choice-btn ' +
            (s1 === idx ? "selected" : "") +
            '" data-step="1" data-idx="' +
            idx +
            '">' +
            '<span class="choice-marker">' + markers[idx] + "</span>" +
            "<span>" + renderRichText(c) + "</span>" +
            "</button>"
          );
        })
        .join("");

      const step2Html = mission.step2Choices
        .map(function (c, idx) {
          return (
            '<button type="button" class="choice-btn ' +
            (s2 === idx ? "selected" : "") +
            '" data-step="2" data-idx="' +
            idx +
            '">' +
            '<span class="choice-marker">' + (idx + 1) + "</span>" +
            "<span>" + renderRichText(c) + "</span>" +
            "</button>"
          );
        })
        .join("");

      stageEl.innerHTML =
        '<div class="evidence-step-block step-1">' +
        '<div class="evidence-step-head">💡 ' + renderRichText(mission.step1Label) + "</div>" +
        '<div class="choice-list">' + step1Html + "</div>" +
        "</div>" +
        '<div class="evidence-step-block step-2">' +
        '<div class="evidence-step-head">📖 ' + renderRichText(mission.step2Label) + "</div>" +
        '<div class="choice-list">' + step2Html + "</div>" +
        "</div>";

      stageEl.querySelectorAll(".choice-btn").forEach(function (btn) {
        btn.addEventListener("click", function () {
          if (state.missionSolved) return;
          SoundFX.tap();
          const st = btn.getAttribute("data-step");
          const idx = Number(btn.getAttribute("data-idx"));
          if (st === "1") state.puzzleInput.step1 = idx;
          else state.puzzleInput.step2 = idx;
          renderPuzzleStage();
        });
      });
    }
  }

  /* ---------- 答え合わせ＆オーバーレイ演出 ---------- */
  function showRetryMessage(title, bodyHtml) {
    const banner = document.getElementById("retryBanner");
    banner.classList.remove("hidden");
    document.getElementById("retryTitle").textContent = title;
    document.getElementById("retryBody").innerHTML = bodyHtml;
    document.getElementById("missionScroll").scrollTo({ top: 0, behavior: "smooth" });
  }

  function checkCurrentAnswer() {
    if (state.missionSolved) return;
    const mission = state.currentQuest.missions[state.currentMissionIdx];
    const inp = state.puzzleInput;

    if (mission.type === "pointer" && inp.selected === null) {
      SoundFX.retry();
      showRetryMessage("👆 まだえらばれていないよ！", renderRichText("ア・イ・ウのなかから1つタップしてね。"));
      return;
    }
    if (mission.type === "sort" && inp.bins.some(function (b) { return b === null; })) {
      SoundFX.retry();
      showRetryMessage("👆 まだえらんでいない文があるよ！", renderRichText("すべての文でボタンをえらんでから押してね。"));
      return;
    }
    if (mission.type === "compare" && mission.slots.some(function (sl) { return !inp.placements[sl.id]; })) {
      SoundFX.retry();
      showRetryMessage("👆 あいているわくがあるよ！", renderRichText("3つのわくぜんぶに青いカードを入れてみよう。"));
      return;
    }
    if (mission.type === "evidence" && (inp.step1 === null || inp.step2 === null)) {
      SoundFX.retry();
      showRetryMessage("👆 ステップ1とステップ2の両方をえらぼう！", renderRichText("上から1つ、下から1つえらんでセットにしてね。"));
      return;
    }

    let isCorrect = false;
    let partialHint = "";

    if (mission.type === "pointer") {
      isCorrect = inp.selected === mission.answerIndex;
      if (!isCorrect) {
        partialHint = "おしい！左のおはなしにもどって、もういちど前後の文をたしかめてみよう🔍";
      }
    } else if (mission.type === "order") {
      let matchCount = 0;
      for (let i = 0; i < inp.order.length; i++) {
        if (inp.order[i] === i) matchCount += 1;
      }
      isCorrect = matchCount === inp.order.length;
      if (!isCorrect) {
        partialHint =
          inp.order.length +
          "ばんのうち <strong>" +
          matchCount +
          "つ</strong> の位置が合っているよ！▲▼で入れかえてみよう🚂";
      }
    } else if (mission.type === "sort") {
      let matchCount = 0;
      mission.items.forEach(function (it, idx) {
        if (inp.bins[idx] === it.bin) matchCount += 1;
      });
      isCorrect = matchCount === mission.items.length;
      if (!isCorrect) {
        partialHint =
          mission.items.length +
          "つのうち <strong>" +
          matchCount +
          "つ大せいかい！</strong> あとすこし！左のおはなしとくらべてみよう⚖️";
      }
    } else if (mission.type === "compare") {
      let matchCount = 0;
      mission.slots.forEach(function (sl) {
        if (inp.placements[sl.id] === sl.answerChipId) matchCount += 1;
      });
      isCorrect = matchCount === mission.slots.length;
      if (!isCorrect) {
        partialHint =
          mission.slots.length +
          "つのうち <strong>" +
          matchCount +
          "つ</strong> 合っているよ！わくをタップしてカードを入れかえよう🧩";
      }
    } else if (mission.type === "evidence") {
      const ok1 = inp.step1 === mission.step1Answer;
      const ok2 = inp.step2 === mission.step2Answer;
      isCorrect = ok1 && ok2;
      if (!isCorrect) {
        if (ok1 && !ok2) {
          partialHint = "👏 <strong>ステップ1は大せいかい！</strong> あとはステップ2の「しょうこの文」だけえらび直してみよう！";
        } else if (!ok1 && ok2) {
          partialHint = "👏 <strong>ステップ2の「しょうこ」は大せいかい！</strong> ステップ1をもういちど考えてみよう！";
        } else {
          partialHint = "いいチャレンジ！下の「🦉 ヒント」を見て、左のおはなしから探してみよう🔍";
        }
      }
    }

    if (isCorrect) {
      state.missionSolved = true;
      SoundFX.correct();
      document.getElementById("retryBanner").classList.add("hidden");
      document.getElementById("correctExplanation").innerHTML = renderRichText(mission.explanation);
      document.getElementById("correctOverlay").classList.remove("hidden");
    } else {
      state.retriesInQuest += 1;
      SoundFX.retry();
      document.getElementById("hintBubble").classList.remove("hidden");
      showRetryMessage("🔍 おっ、いい線いってるよ！", renderRichText(partialHint));
    }
  }

  function advanceNextStep() {
    SoundFX.tap();
    const quest = state.currentQuest;
    if (state.currentMissionIdx + 1 < quest.missions.length) {
      state.currentMissionIdx += 1;
      renderCurrentMission();
    } else {
      completeQuest();
    }
  }

  /* ---------- クエストクリア＆親子対話画面 ---------- */
  function completeQuest() {
    SoundFX.fanfare();
    const quest = state.currentQuest;
    const earnedStars = state.retriesInQuest <= 2 ? 3 : 2;

    const prev = state.save.quests[quest.id] || {};
    state.save.quests[quest.id] = {
      cleared: true,
      stars: Math.max(prev.stars || 0, earnedStars),
      talkStamped: !!prev.talkStamped,
      talkMemo: prev.talkMemo || ""
    };

    const todayKey = getTodayKey();
    state.save.daily[todayKey] = (state.save.daily[todayKey] || 0) + 1;
    persistSave();

    document.getElementById("resultStars").textContent = earnedStars === 3 ? "⭐⭐⭐" : "⭐⭐☆";
    document.getElementById("resultHeading").innerHTML = renderRichText(
      (quest.icon || "🎉") + " 『" + quest.title + "』クリア！"
    );
    document.getElementById("resultSub").innerHTML = renderRichText(
      state.retriesInQuest === 0
        ? "一発でおはなしのしょうこを見ぬいたね！"
        : "あきらめずにおはなしを見返して解き明かしたね！"
    );

    document.getElementById("resultLogicSummary").innerHTML = renderRichText(quest.logicTakeaway);

    document.getElementById("resultEarnedSkills").innerHTML = quest.skills
      .map(function (skId) {
        const sk = window.LOGIC_SKILLS.find(function (s) {
          return s.id === skId;
        });
        return sk
          ? '<span class="mini-skill-tag">' + sk.icon + " " + renderRichText(sk.name) + " アップ！</span>"
          : "";
      })
      .join("");

    document.getElementById("resultTalkPrompt").innerHTML = renderRichText(quest.talkPrompt);

    const savedRec = state.save.quests[quest.id];
    document.getElementById("talkMemoInput").value = savedRec.talkMemo || "";
    document.getElementById("talkSavedMsg").classList.toggle("hidden", !savedRec.talkStamped);

    document.getElementById("resultSourceNote").innerHTML =
      "📚 <strong>" + renderRichText(quest.sourceTitle) + "</strong>：" + renderRichText(quest.sourceNote);

    // 次のステージボタンのラベル更新
    const allQuests = window.QUEST_DATA;
    const curIdx = allQuests.findIndex(function (q) { return q.id === quest.id; });
    const nextBtn = document.getElementById("btnNextQuest");
    if (curIdx >= 0 && curIdx + 1 < allQuests.length) {
      const nq = allQuests[curIdx + 1];
      nextBtn.innerHTML = renderRichText("▶ つぎへ（" + nq.num + ". " + nq.icon + "）");
      nextBtn.setAttribute("data-next-id", nq.id);
    } else {
      nextBtn.textContent = "🏠 ホームにもどる";
      nextBtn.setAttribute("data-next-id", "");
    }

    renderStepDots();
    showScreen("screenResult");
  }

  /* ---------- イベントリスナー登録 ---------- */
  function bindEvents() {
    // 特大「すぐあそぶ！」ボタン
    document.getElementById("btnQuickPlay").addEventListener("click", function () {
      SoundFX.tap();
      const target = findNextRecommendedQuest();
      startQuest(target.id);
    });

    // レベルタブ切替
    document.querySelectorAll(".level-tab").forEach(function (tab) {
      tab.addEventListener("click", function () {
        SoundFX.tap();
        state.filterLevel = tab.getAttribute("data-level");
        renderHome();
      });
    });

    // ヘッダー設定トグル
    document.getElementById("btnToggleRuby").addEventListener("click", function () {
      state.save.settings.ruby = !state.save.settings.ruby;
      SoundFX.tap();
      applySettings();
      persistSave();
    });

    document.getElementById("btnToggleFont").addEventListener("click", function () {
      state.save.settings.largeFont = !state.save.settings.largeFont;
      SoundFX.tap();
      applySettings();
      persistSave();
    });

    document.getElementById("btnToggleSound").addEventListener("click", function () {
      state.save.settings.sound = !state.save.settings.sound;
      applySettings();
      if (state.save.settings.sound) SoundFX.tap();
      persistSave();
    });

    // クエスト中の戻る・音声・ことばメモ・ページ送りボタン
    document.getElementById("btnBackToHome").addEventListener("click", function () {
      SoundFX.tap();
      renderHome();
      showScreen("screenHome");
    });

    document.getElementById("btnSpeakToggle").addEventListener("click", function () {
      if (state.currentQuest) {
        TTS.speakQuest(state.currentQuest);
      }
    });

    document.getElementById("btnSpeakSpeed").addEventListener("click", function () {
      state.save.settings.slowTts = !state.save.settings.slowTts;
      applySettings();
      persistSave();
      if (TTS.speaking && state.currentQuest) {
        TTS.stop();
        TTS.speakQuest(state.currentQuest);
      }
    });

    document.getElementById("btnToggleVocab").addEventListener("click", function () {
      SoundFX.tap();
      const box = document.getElementById("vocabBox");
      const btn = document.getElementById("btnToggleVocab");
      box.classList.toggle("hidden");
      btn.classList.toggle("open", !box.classList.contains("hidden"));
    });

    document.getElementById("btnScrollDown").addEventListener("click", function () {
      SoundFX.tap();
      document.getElementById("passageScroll").scrollBy({ top: 190, behavior: "smooth" });
    });

    document.getElementById("btnScrollUp").addEventListener("click", function () {
      SoundFX.tap();
      document.getElementById("passageScroll").scrollBy({ top: -190, behavior: "smooth" });
    });

    document.getElementById("btnShowHint").addEventListener("click", function () {
      SoundFX.tap();
      const hb = document.getElementById("hintBubble");
      hb.classList.toggle("hidden");
      if (!hb.classList.contains("hidden")) {
        document.getElementById("missionScroll").scrollTo({ top: 0, behavior: "smooth" });
      }
    });

    document.getElementById("btnCheckAnswer").addEventListener("click", checkCurrentAnswer);
    document.getElementById("btnNextStep").addEventListener("click", advanceNextStep);

    // クリア画面のボタン
    document.getElementById("btnSaveTalkStamp").addEventListener("click", function () {
      if (!state.currentQuest) return;
      SoundFX.correct();
      const qId = state.currentQuest.id;
      if (!state.save.quests[qId]) {
        state.save.quests[qId] = { cleared: true, stars: 3 };
      }
      state.save.quests[qId].talkStamped = true;
      state.save.quests[qId].talkMemo = document.getElementById("talkMemoInput").value.trim();
      persistSave();
      document.getElementById("talkSavedMsg").classList.remove("hidden");
      renderHome();
    });

    document.getElementById("btnReturnHome").addEventListener("click", function () {
      SoundFX.tap();
      renderHome();
      showScreen("screenHome");
    });

    document.getElementById("btnNextQuest").addEventListener("click", function () {
      SoundFX.tap();
      const nextId = document.getElementById("btnNextQuest").getAttribute("data-next-id");
      if (nextId) {
        startQuest(nextId);
      } else {
        renderHome();
        showScreen("screenHome");
      }
    });

    // 🏆 きろくモーダル
    const recModal = document.getElementById("recordsModal");
    function openRecords() {
      SoundFX.tap();
      renderHome();
      recModal.classList.remove("hidden");
    }
    document.getElementById("btnOpenRecords").addEventListener("click", openRecords);
    document.getElementById("btnOpenRecordFromPill").addEventListener("click", openRecords);
    document.getElementById("btnCloseRecordsModal").addEventListener("click", function () {
      SoundFX.tap();
      recModal.classList.add("hidden");
    });
    recModal.addEventListener("click", function (e) {
      if (e.target === recModal) recModal.classList.add("hidden");
    });

    // 👪 おうちの方へモーダル
    const parentModal = document.getElementById("parentModal");
    document.getElementById("btnOpenParentGuide").addEventListener("click", function () {
      SoundFX.tap();
      parentModal.classList.remove("hidden");
    });
    document.getElementById("btnCloseParentModal").addEventListener("click", function () {
      SoundFX.tap();
      parentModal.classList.add("hidden");
    });
    parentModal.addEventListener("click", function (e) {
      if (e.target === parentModal) parentModal.classList.add("hidden");
    });

    document.getElementById("btnResetProgress").addEventListener("click", function () {
      if (window.confirm("あつめた星やおやこ対話スタンプのきろくをリセットしますか？")) {
        state.save.quests = {};
        state.save.daily = {};
        state.filterLevel = "1";
        persistSave();
        renderHome();
        parentModal.classList.add("hidden");
      }
    });
  }

  /* ---------- PWA（オフライン対応＆タブレットホーム画面追加） ---------- */
  let deferredInstallPrompt = null;

  function setupPwa() {
    if ("serviceWorker" in navigator && /^https?:$/i.test(window.location.protocol)) {
      navigator.serviceWorker.register("./sw.js").catch(function () {
        // ignore SW registration failure in restricted environments
      });
    }

    const installBtn = document.getElementById("btnInstallPwa");
    if (!installBtn) return;

    window.addEventListener("beforeinstallprompt", function (e) {
      e.preventDefault();
      deferredInstallPrompt = e;
      installBtn.classList.remove("hidden");
    });

    installBtn.addEventListener("click", function () {
      if (!deferredInstallPrompt) return;
      SoundFX.tap();
      deferredInstallPrompt.prompt();
      deferredInstallPrompt.userChoice.then(function () {
        deferredInstallPrompt = null;
        installBtn.classList.add("hidden");
      });
    });

    window.addEventListener("appinstalled", function () {
      deferredInstallPrompt = null;
      installBtn.classList.add("hidden");
    });
  }

  /* ---------- 初期化 ---------- */
  document.addEventListener("DOMContentLoaded", function () {
    const nextQ = findNextRecommendedQuest();
    state.filterLevel = String(nextQ.level);
    applySettings();
    bindEvents();
    renderHome();
    setupPwa();
  });
})();
