import { desktopCategories } from './desktop'
import { type Category, opt, type SkillItem } from './skills'

/**
 * KMRVID ChatGPT Skills（ChatGPT Work 用・プラグイン形式）の収録スキル。
 * CDC版と同じ37スキルなので、CDC版から派生させ、動きが違うものだけ差し替える。
 * CDC版にあって ChatGPT版に無い（またはその逆の）スキルを足したときは、ここで調整する。
 * マスター: ~/Documents/projects/kmrvid/kmrvid-chatgpt-skills-en
 */

/** 同じ名前でも、ChatGPT版では動きが違うスキルの差し替え */
const GPT_OVERRIDES: Record<string, Partial<SkillItem>> = {
  'create-figma-page': {
    desc: 'ブリーフからページを新規作成する（Figma AIクレジット不使用）。単一ページにも、構造の異なる複数パターンにも対応。画像は、ChatGPTの画像生成・Unsplashの写真・支給画像・仮画像から選べる',
    en: 'Creates a new page from a brief, single or several structurally different patterns. No Figma AI credits used. Images can come from ChatGPT’s image generation, Unsplash photos, supplied images or placeholders.',
  },
  'figma-preview': {
    desc: 'プロジェクトがまだ無くても、Figmaのフレームを渡すだけで、環境作成・コード化・プレビュー用HTML（PC幅とスマホ幅の切り替えつき）の出力まで一括で実行する',
    en: 'The on-ramp when there is no project yet: hand it a Figma frame and it sets up a project, implements the frame and outputs a preview HTML with a full-width and phone-width toggle.',
  },
  'figma-motion-composer': {
    desc: 'フレームのモーションを1問ずつ設計して適用し、Web実装の仕様をDev Modeの注釈に記録する（FigmaアカウントでMotion APIが有効なことが必要）',
    en: 'Designs motion for a frame one question at a time, applies it and records web implementation specs as Dev Mode annotations (requires Motion APIs on your Figma account).',
  },
  'setup-project': {
    desc: 'Vanilla HTML・Astro・Reactのスターターからプロジェクトを作成し、本番ビルドが通ることを確認する',
    en: 'Sets up a Vanilla HTML, Astro or React starter project and verifies that the production build passes.',
  },
  'figma-workflow': {
    desc: '作成済みのプロジェクトに、Figmaのフレームを実装する（実装 → レビュー → 最適化 → Tailwindレビュー）。表示・コード・アクセシビリティを確認する',
    en: 'Implements a Figma frame in an existing project (implementation, review, optimization and Tailwind review) and checks layout, code and accessibility.',
    deps: [opt('setup-project')],
  },
  'figma-night-cruise': {
    desc: 'figma-optimize を一度だけ予約実行する。対象と処理方針は事前に一括で確認し、夜間などに自動実行して完了レポートを返す（ChatGPTのスケジュール機能が必要）',
    en: 'Schedules one figma-optimize run. Targets and decisions are confirmed up front; it runs overnight and returns a completion report (requires ChatGPT scheduling).',
  },
}

/** ChatGPT版だけに必要な注記（カテゴリの nameEn で指定） */
const GPT_NOTES: Record<string, Pick<Category, 'note' | 'noteEn'>> = {
  'Figma to code': {
    note: 'この3スキルには、書き込み可能な作業場所と、選んだスターターに対応するNode.jsとパッケージマネージャーが必要です。新規作成時は、GitHubまたはスターターZIPと、依存パッケージを取得できる環境を使います。',
    noteEn:
      'These three skills need a writable project, a compatible Node.js version and a package manager. For new projects, provide access to GitHub or a starter ZIP and a source for dependencies.',
  },
}

export const gptCategories: Category[] = desktopCategories.map((category) => ({
  ...category,
  ...GPT_NOTES[category.nameEn],
  product: 'gpt' as const,
  skills: category.skills.map((skill) => ({
    ...skill,
    ...GPT_OVERRIDES[skill.name],
  })),
}))

export const gptSkills = gptCategories.flatMap((category) => category.skills)

export const gptSkillsCount = gptSkills.length
