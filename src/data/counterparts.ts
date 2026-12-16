/**
 * Claude版とFigma版で、同名または対応関係にあるスキル。
 * 違いの基本: Claude版は Figma URL を渡して Figma MCP 経由で動作、
 * Figma版はキャンバス上の選択ノードに対して Plugin API で動作する。
 */
export interface Counterpart {
  claude: string
  figma: string
  /** 補足（日本語 / 英語）。基本の違い以外にあるものだけ */
  ja?: string
  en?: string
}

export const counterparts: Counterpart[] = [
  { claude: 'brief-me', figma: 'brief-me' },
  {
    claude: 'doc-brief-me',
    figma: 'doc-brief-me',
    ja: 'Claude版は BRIEF.md をファイルとして保存し、Figma版はネイティブのFigma Specとして作成します（希望すればチャットにもMarkdownを出力）。',
    en: 'The Claude edition saves BRIEF.md as a file; the Figma edition creates a native Figma Spec (and can also print Markdown in the chat).',
  },
  { claude: 'code-rewrite-me', figma: 'rewrite-me' },
  {
    claude: 'figma-rewrite-me',
    figma: 'rewrite-me',
    ja: 'どちらもFigmaのテキストを書き直します。Claude版はフレームのURLを渡してFigma MCP経由で実行します。',
    en: 'Both rewrite copy in Figma. The Claude Code edition takes a frame URL and runs through the Figma MCP.',
  },
  {
    claude: 'create-jp-lp',
    figma: 'create-jp-lp',
    ja: 'Claude Code版は見出しを画像に焼き込めません（ライブテキスト＋スクリムで代替）。文字入り見出し画像が必要な場合はFigma版を使います。',
    en: 'The Claude Code edition cannot bake headings into images; it uses live text with a scrim instead. Use the Figma edition when you need headings baked into an image.',
  },
  { claude: 'japanese-lp-seasoning', figma: 'japanese-lp-seasoning' },
  {
    claude: 'japanese-web-guideline',
    figma: 'figma-japanese-web-guideline',
    ja: 'Claude版は実装コードの補正、Figma版はデザイン生成・レビュー時の判断基準です。',
    en: 'The Claude edition corrects the implementation; the Figma edition is the reference while generating and reviewing designs.',
  },
  {
    claude: 'mobile-polish',
    figma: 'figma-mobile-convert',
    ja: 'Claude版は実装済みコードにモバイル対応を追加、Figma版はデスクトップ幅のフレームからモバイル版（390px）を生成します。',
    en: 'The Claude edition adds mobile support to implemented code; the Figma edition generates a 390px mobile frame from a desktop frame.',
  },
  {
    claude: 'code-polish-me',
    figma: 'hey-polish-me',
    ja: 'どちらも原本を編集せずに改善案を出します。Claude版は稼働中のページを測定、Figma版はフレームを分析します。',
    en: 'Both propose improvements without editing the original. The Claude edition measures the running page; the Figma edition analyzes the frame.',
  },
  {
    claude: 'figma-polish-me',
    figma: 'hey-polish-me',
    ja: 'どちらも原本を残してFigma上に改善案を作ります。Claude版はフレームのURLを渡してFigma MCP経由で実行します。',
    en: 'Both build proposals in Figma while keeping the original. The Claude Code edition takes a frame URL and runs through the Figma MCP.',
  },
  { claude: 'create-multi-mockup', figma: 'create-multi-pattern' },
  {
    claude: 'cognitive-ui-design',
    figma: 'cognitive-ui-design',
    ja: '両版とも同じ内容です（SKILL.mdは英文のまま）。Figma版ではパターンログがファイルに残らないため、チャットに出力されます。',
    en: 'Both editions carry the same content (SKILL.md stays in English). On Figma the pattern log is printed in the chat, since no file can be kept.',
  },
  { claude: 'figma-audit', figma: 'figma-audit' },
  { claude: 'figma-component-audit', figma: 'figma-component-audit' },
  { claude: 'figma-contrast-check', figma: 'figma-contrast-check' },
  { claude: 'figma-layer-rename', figma: 'figma-layer-rename' },
  { claude: 'figma-tidy-up', figma: 'tidy-up' },
  { claude: 'figma-tokenize', figma: 'figma-tokenize' },
  { claude: 'figma-componentize', figma: 'figma-componentize' },
  { claude: 'figma-enhance', figma: 'figma-enhance' },
  {
    claude: 'figma-describe',
    figma: 'figma-describe',
    ja: 'Claude版はFigmaファイルのURLを渡して実行します。Figma版は開いているファイル全体が対象で、ページを指定することもできます。',
    en: 'The Claude edition takes a Figma file URL. The Figma edition works on the file you have open, and you can narrow it to a page.',
  },
  {
    claude: 'figma-checklist',
    figma: 'figma-checklist',
    ja: 'Claude版はフレームのURLを渡して実行します。Figma版は画面を指定するか、キャンバス上で選択して実行します。',
    en: 'The Claude edition takes a frame URL. The Figma edition takes a screen you name or one you select on the canvas.',
  },
  { claude: 'figma-optimize', figma: 'hey-optimize-me' },
  {
    claude: 'figma-prototype-composer',
    figma: 'prototype-composer',
    ja: 'Claude版はフレームやセクションのURLを渡して実行します。Figma版はキャンバス上で選択した画面が対象で、URLを指定することもできます。',
    en: 'The Claude edition takes frame or section URLs. The Figma edition works on the screens you select on the canvas, and also accepts URLs.',
  },
  {
    claude: 'figma-motion-composer',
    figma: 'motion-composer',
    ja: 'Claude版はフレームのURLを渡して実行し、希望すればコードにも実装します。Figma版は選択したフレームが対象で、注釈を書き込むところまでです。',
    en: 'The Claude edition takes a frame URL and can also implement the motion in code. The Figma edition works on the selected frame and stops at the annotations.',
  },
]
