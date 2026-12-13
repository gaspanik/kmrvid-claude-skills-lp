import { Code, Compass, Eye, FileText, Layers } from '@lucide/astro'
import { type Category, githubFree, opt, req, totalSkills } from './skills'

/** figma-tidy-up の無料版（機能制限なし）の公開先 */
export const MUSE_TIDY_UP_FREE_URL =
  'https://github.com/gaspanik/muse-tidy-up-skill'

/** space-guideline の無料ダウンロード先（muse.ai） */
export const MUSE_SPACE_GUIDELINE_FREE_URL =
  'https://muse.ai/s/space-guideline-oo6xtvxgxhxp9wxk/GR4Doufzt_DBNTD7mgIfTp7magj-XWLGIyx71VI-3N0'

/**
 * KMRVID Muse Skills（単体販売）の収録スキル。
 * Claude版・Figma版・Bundle には特典として同梱されているため、`skills.ts` の集計（全スキル数）には含めない。
 */
export const museCategories: Category[] = [
  {
    icon: Layers,
    product: 'muse',
    name: '最適化パイプライン',
    nameEn: 'Optimization pipeline',
    tagline: 'ファイルの構造を、依存順に整える',
    taglineEn: 'Structure a file, in dependency order',
    skills: [
      {
        name: 'figma-tidy-up',
        desc: 'フレームをオートレイアウト化し、構造を整える',
        en: 'Converts frames to auto layout and structures the tree.',
        deps: [opt('figma-tokenize')],
        lite: githubFree(MUSE_TIDY_UP_FREE_URL),
      },
      {
        name: 'figma-layer-rename',
        desc: '自動生成レイヤー名を、コード化しやすい命名（ケバブケース等）に書き換える',
        en: 'Rewrites auto-generated layer names into code-friendly conventions (kebab-case, etc.).',
      },
      {
        name: 'figma-tokenize',
        desc: '色・文字サイズ・余白を変数化し、テキストスタイルを生成する',
        en: 'Turns colors, font sizes and spacing into variables; generates text styles.',
        deps: [opt('figma-layer-rename')],
      },
      {
        name: 'figma-componentize',
        desc: '繰り返し要素をコンポーネント/バリアント化する',
        en: 'Converts repeated elements into components and variants.',
        deps: [opt('figma-tokenize')],
      },
      {
        name: 'figma-enhance',
        desc: '構造化済みファイルの追加改善（プロパティ追加、束縛漏れ等）を監査・実装する',
        en: 'Audits an already structured file for further improvements (missing properties, unbound values) and applies them.',
      },
      {
        name: 'figma-optimize',
        desc: '上記を依存順に実行する統合スキル（実行する工程は選択式）',
        en: 'Runs the pipeline above in dependency order; you choose which steps to run.',
        deps: [
          req(
            'figma-tidy-up',
            'figma-layer-rename',
            'figma-tokenize',
            'figma-componentize',
            'figma-enhance',
          ),
        ],
        depsNote: '選んだ工程に応じて呼び出されます',
        depsNoteEn: 'Calls only the steps you select.',
      },
      {
        name: 'figma-night-cruise',
        desc: 'figma-optimize を無人・予約実行する。質問は事前に一括で済ませ、夜間などに自動実行して完了レポートを返す（Muse版専用）',
        en: 'Runs figma-optimize unattended on a schedule. All questions are settled up front; it runs overnight and returns a completion report (Muse edition only).',
        deps: [req('figma-optimize')],
      },
      {
        name: 'figma-typescale',
        desc: 'DESIGN_BRIEF（基準サイズと比率）をもとに、タイプスケール（フォントサイズ変数）と余白スケールを生成する',
        en: 'Generates a type scale (font-size variables) and a spacing scale from a base size and ratio in a DESIGN_BRIEF.',
        deps: [opt('design-brief-me')],
      },
    ],
  },
  {
    icon: Eye,
    product: 'muse',
    name: '単独スキル',
    nameEn: 'Standalone skills',
    tagline: '監査・翻訳・ページ生成・コピーの書き直し',
    taglineEn: 'Audit, translate, generate pages and rewrite copy',
    skills: [
      {
        name: 'figma-audit',
        desc: 'デザインを4観点で採点する読み取り専用の監査',
        en: 'A read-only audit that scores a design across 4 dimensions.',
      },
      {
        name: 'figma-contrast-check',
        desc: 'WCAG基準のコントラストチェック',
        en: 'WCAG contrast checks.',
      },
      {
        name: 'figma-alt-suggest',
        desc: 'フレーム内の画像を実際に見て代替テキストの要否を判定し、提案をAccessibility注釈として書き込む',
        en: 'Looks at each image in a frame, judges whether it needs alt text, and writes proposals as Accessibility annotations.',
      },
      {
        name: 'figma-annotate',
        desc: 'フレーム内の構造を検出し、開発・アクセシビリティ・コンテンツの注釈をFigma注釈として書き込む',
        en: 'Walks a frame’s structure and writes development, accessibility and content notes as native Figma annotations.',
      },
      {
        name: 'figma-checklist',
        desc: 'フレーム1つから、そのプロジェクトで用意しておくと良い画面・コンポーネント状態のチェックリストを作る（読み取り専用。不足の断定はしない）',
        en: 'Builds a checklist of screens and component states worth preparing, inferred from a single frame (read-only; never declares anything missing).',
      },
      {
        name: 'figma-describe',
        desc: '説明文が空のコンポーネントに、利用者の言語で説明文を書き足す（既存の説明は上書きしない）',
        en: 'Fills in descriptions for components whose description is empty, in the user’s language (existing descriptions are never overwritten).',
      },
      {
        name: 'figma-spec-sync',
        desc: 'FigmaのSpec（キャンバス上のMarkdown書類）を新規追加する／手元の書類（BRIEF.mdなど）と同期させる',
        en: 'Adds a Figma Spec (a Markdown document on the canvas), or syncs an existing Spec with its document (a BRIEF.md and the like).',
      },
      {
        name: 'figma-export-assets',
        desc: 'フレーム内の画像を抽出し、形式（PNG/JPG/SVG/PDF）と倍率（または横幅）を選んで、書き出し設定を一括で付ける。書き込む前に対象の一覧を表示する',
        en: 'Finds the images in a frame and attaches export settings to them at once, with a format (PNG/JPG/SVG/PDF) and a scale or width of your choice. The list is shown before anything is written.',
      },
      {
        name: 'figma-dark-mode',
        desc: '色変数コレクションにDarkモードを追加する。問題になりそうな変数の事前チェックと結び直し、Dark値の仮置き、確認用の複製フレーム作成まで',
        en: 'Adds a Dark mode to a color variable collection: a problem-variable scan and re-binding first, rule-derived provisional Dark values, and a dark review duplicate.',
      },
      {
        name: 'figma-diff-report',
        desc: 'スキル実行や編集の前後でスクショと構造を比較し、変更点のレポート（.md）を作る（読み取り専用）',
        en: 'Compares screenshots and structure before and after a skill run or edit, and writes a Markdown report of what changed (read-only).',
      },
      {
        name: 'figma-motion-composer',
        desc: 'フレームのモーションを1問ずつ設計して適用し、Web実装の仕様をDev Modeの注釈に記録。希望があればコードに実装してSpaceプレビューで動きを確認する（FigmaアカウントでMotion APIが有効なことが必要）',
        en: 'Designs motion for a frame one question at a time, applies it and records web implementation specs as Dev Mode annotations; can implement it in code and check it in a Space preview (requires Motion APIs on your Figma account).',
        deps: [opt('figma-workflow', 'figma-preview')],
      },
      {
        name: 'figma-prototype-composer',
        desc: '既存の画面をつないでクリックできるプロトタイプにする。ボタンやリンクごとに遷移先とトランジションを提案し、承認した分だけを書き込む（画面は作らない）。アプリなら、ページの複製に固定ヘッダー・タブバー付きのプレビューも作れる',
        en: 'Wires existing screens into a clickable prototype: proposes a destination and transition for each button and link and writes only what you approve (it creates no screens). For apps, it can also build a preview copy of the page with a fixed header and tab bar.',
      },
      {
        name: 'figma-i18n-translator',
        desc: 'フレームを複製し、テキストを指定した言語に翻訳した多言語版を作る（原本は無変更）',
        en: 'Duplicates a frame and translates its texts into the language you specify (the original is left untouched).',
      },
      {
        name: 'create-figma-page',
        desc: 'ブリーフからページを新規作成する（Figma AIクレジット不使用）。単一ページにも、構造の異なる複数パターンにも対応',
        en: 'Creates a new page from a brief, single or several structurally different patterns. No Figma AI credits used.',
        deps: [
          opt(
            'brief-me',
            'cognitive-ui-design',
            'figma-japanese-web-guideline',
          ),
        ],
      },
      {
        name: 'create-figma-pages',
        desc: 'create-figma-page を束ね、1つのFigmaファイルに複数ページ（レイアウト違い／ページ種別違い）を並列で作成する。基盤と決定事項は共有',
        en: 'Orchestrates create-figma-page: builds several pages (layout patterns or different page types) in one Figma file in parallel on shared foundations.',
        deps: [req('create-figma-page')],
      },
      {
        name: 'create-jp-lp',
        desc: '日本の商業LPを、ジャンル判定（世界観訴求型／直販型）と業種別の配色設計から Figma に新規作成する',
        en: 'Builds a Japanese commercial landing page in Figma, from genre judgment (brand-world vs. direct-sales) and industry-specific palette design.',
        deps: [opt('cognitive-ui-design', 'figma-japanese-web-guideline')],
      },
      {
        name: 'japanese-lp-seasoning',
        desc: '日本語LPに演出（フルブリード、カルーセル、縦書きなど）を加える。既存フレームへの直接適用と、新規作成への引き継ぎの両対応',
        en: 'Adds flourishes (full-bleed sections, carousels, vertical text) to a Japanese LP, applied directly to an existing frame or handed off to page creation.',
        deps: [opt('cognitive-ui-design', 'figma-japanese-web-guideline')],
      },
      {
        name: 'figma-mobile-convert',
        desc: 'デスクトップ版フレームから 390px のモバイル版を生成する。ナビは種別と項目数から判定',
        en: 'Generates a 390px mobile version from a desktop frame; the nav pattern is chosen from site type and item count.',
        deps: [opt('figma-optimize')],
        depsNote:
          '整備状況が不十分な場合は、先に figma-optimize を勧められます',
        depsNoteEn:
          'If the frame is not yet organized, it recommends running figma-optimize first.',
      },
      {
        name: 'hey-polish-me',
        desc: 'フレームを複製し、コピーを磨いた提案版を、変更理由の注釈つきで横に並べる（原本は無変更）',
        en: 'Duplicates a frame and builds a polished-copy proposal beside it, each change annotated with its reason (the original is untouched).',
        deps: [
          opt(
            'cognitive-ui-design',
            'create-figma-page',
            'rewrite-me',
            'create-jp-lp',
          ),
        ],
      },
      {
        name: 'rewrite-me',
        desc: 'BRIEFに沿ってFigmaフレーム内のコピー（見出し・本文・CTA）を書き換える',
        en: 'Rewrites the copy (headings, body, CTAs) inside a Figma frame to match a BRIEF.',
        deps: [opt('brief-me', 'figma-layer-rename')],
      },
    ],
  },
  {
    icon: Code,
    product: 'muse',
    name: 'コード化',
    nameEn: 'Figma to code',
    tagline: 'Figmaのフレームをコードにして、プレビューする',
    taglineEn: 'Turn a Figma frame into code and preview it',
    skills: [
      {
        name: 'figma-preview',
        desc: 'プロジェクトがまだ無くても、Figmaのフレームを渡すだけで、環境作成・コード化・Spaceプレビュー（幅の切り替えつき）まで一括で実行する',
        en: 'The on-ramp when there is no project yet: hand it a Figma frame and it prepares a preview project, implements the frame and publishes a Space preview with a width toggle.',
        deps: [req('setup-project', 'figma-workflow')],
      },
      {
        name: 'setup-project',
        desc: '新しいWebプロジェクトの作業環境を用意する（Vanilla HTML / Astro / React、ビルド通過まで）',
        en: 'Sets up a new web project (Vanilla HTML / Astro / React) through to a passing production build.',
      },
      {
        name: 'figma-workflow',
        desc: '既存プロジェクトの作法（AGENTS.md など）に沿って、Figmaのフレームをコード化する（実装 → レビュー → 最適化 → Tailwindレビュー）',
        en: 'Implements a Figma frame as code inside an existing project, following its guidelines (AGENTS.md etc.): implementation, review, optimization and Tailwind review.',
      },
    ],
  },
  {
    icon: Compass,
    product: 'muse',
    name: '補助ガイドライン',
    nameEn: 'Guidelines',
    tagline: '設計・日本語組版・スペース制作の指針',
    taglineEn: 'Guidance for design, Japanese typography and building spaces',
    skills: [
      {
        name: 'cognitive-ui-design',
        desc: '視線誘導・認知バイアス対策などのUI/UX設計指針。複数パターンの生成では、各案の切り口を5点で宣言して作り分ける',
        en: 'UI/UX design guidance: reading patterns and cognitive-bias countermeasures. In multi-pattern runs each candidate is declared on five points so they do not converge.',
      },
      {
        name: 'figma-japanese-web-guideline',
        desc: '日本語Webのタイポグラフィ/レイアウト指針（Figma版）',
        en: 'Japanese web typography and layout guidance (Figma edition).',
      },
      {
        name: 'space-guideline',
        desc: 'Muse のスペース（Webアーティファクト）を作る・直すときの指針。技術スタック、タイプスケール、日本語組版、認知特性への配慮、生成後の検証作法をまとめた自己完結のスキル（Muse版専用）',
        en: 'Guidelines for building or revising Muse spaces (web artifacts): tech stack, type scale, Japanese typesetting, cognitive considerations and post-generation checks. Self-contained (Muse edition only).',
        lite: {
          url: MUSE_SPACE_GUIDELINE_FREE_URL,
          ja: '無料でダウンロード',
          en: 'Free download',
        },
      },
    ],
  },
  {
    icon: FileText,
    product: 'muse',
    name: 'テキスト系',
    nameEn: 'Text only',
    tagline: 'Figmaへの書き込みなし',
    taglineEn: 'No Figma writes',
    skills: [
      {
        name: 'brief-me',
        desc: '制作前の要件ヒアリングを行い、BRIEF.mdを作成する',
        en: 'A requirements interview that produces a BRIEF.md before production starts.',
      },
      {
        name: 'doc-brief-me',
        desc: '手元の資料（制作指示書・ワイヤー・原稿など）を読み、不足分だけ質問して BRIEF.md を作る。資料が指定した内容は、後工程のガイドライン判断より優先される',
        en: 'Reads documents you already have (instruction sheets, wireframes, drafts), asks only about the gaps, and writes BRIEF.md. What the documents specify outranks guideline judgment downstream.',
      },
      {
        name: 'design-brief-me',
        desc: '制作前にデザイン設定（タイポグラフィ等）のヒアリングを行い、DESIGN_BRIEF を作成する',
        en: 'A design-settings interview (typography and more) that produces a DESIGN_BRIEF before design work begins.',
      },
      {
        name: 'hey-brief-me',
        desc: 'brief-me と design-brief-me の入口。必要な方（両方も可）を選んで実行する',
        en: 'An entry point for brief-me and design-brief-me: pick one or both to run.',
        deps: [req('brief-me', 'design-brief-me')],
      },
    ],
  },
]

export const museSkills = museCategories.flatMap((category) => category.skills)

export const museSkillsCount = museSkills.length

/** 実機（Muse + Figma コネクタ）での動作確認日 */
export const MUSE_VERIFIED_ON = {
  ja: '2026年12月14日',
  en: 'December 14, 2026',
}

/** 使い方の紹介動画（2026-10-28 公開）と、YouTube の解説プレイリスト（Figma Skills 用。実行内容は共通、呼び出し方だけ Muse と異なる） */
export const MUSE_DEMO_URL = 'https://youtu.be/JPPOy0U4qL4'
export const MUSE_PLAYLIST_URL =
  'https://www.youtube.com/playlist?list=PLJ_bPOBVpGbI'

/** 解説動画（講座内と YouTube で公開。動画は日本語、英語は字幕） */
export const MUSE_VIDEOS = [
  {
    url: 'https://youtu.be/kDwd1b0H5rw',
    ja: 'Museスキルの紹介とインストール',
    en: 'Introduction to the Muse skills and how to install them',
  },
  {
    url: 'https://youtu.be/fOyvw9n6Aws',
    ja: 'スキルの使い方。figma-tidy-up を実行してみよう',
    en: 'How to use a skill: running figma-tidy-up',
  },
  {
    url: 'https://youtu.be/cjVb3EDQW88',
    ja: '複数スキルの連続実行。5ページを並列で生成する',
    en: 'Running several skills in a row: generating 5 pages in parallel',
  },
]

/** All-in-One Bundle の収録数（Claude版 + Figma版 + 特典のMuse版） */
export const bundleSkillsCount = totalSkills + museSkillsCount
