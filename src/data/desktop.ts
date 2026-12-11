import { museCategories } from './muse'
import { type Category, opt, type SkillItem } from './skills'

/**
 * KMRVID CDC Skills（Claude Desktop チャット用・プラグイン形式）の収録スキル。
 * Muse版とほぼ同じ構成なので、Muse版から Muse 専用のものだけ除いて派生させる。
 * Muse版にあって CDC に無いスキルを足したときは、ここに追加する。
 * マスター: ~/Documents/projects/kmrvid/kmrvid-cdc-skills-en
 */
const MUSE_ONLY = new Set(['space-guideline'])

/** 同じ名前でも、CDC版では動きが違うスキルの差し替え */
const DESKTOP_OVERRIDES: Record<string, Partial<SkillItem>> = {
  'figma-preview': {
    desc: 'プロジェクトがまだ無くても、Figmaのフレームを渡すだけで、環境作成・コード化・チャット内プレビュー（幅の切り替えつき）まで一括で実行する',
    en: 'The on-ramp when there is no project yet: hand it a Figma frame and it sets up a project, implements the frame and shows a preview in the chat with a width toggle.',
  },
  'figma-motion-composer': {
    desc: 'フレームのモーションを1問ずつ設計して適用し、Web実装の仕様をDev Modeの注釈に記録。希望があればコードに実装してチャット内プレビューで動きを確認する（FigmaアカウントでMotion APIが有効なことが必要）',
    en: 'Designs motion for a frame one question at a time, applies it and records web implementation specs as Dev Mode annotations; can implement it in code and check it in a preview in the chat (requires Motion APIs on your Figma account).',
  },
  'setup-project': {
    desc: 'チャットの作業環境にWebプロジェクトを作成する（Vanilla HTML / Astro / React）。ビルド確認後、プレビュー表示かZIPダウンロードを選べる',
    en: 'Creates a web project in the chat’s sandbox (Vanilla HTML / Astro / React); after a passing build, offers a preview or a ZIP download.',
  },
  'figma-workflow': {
    desc: '作成済みのプロジェクトに、Figmaのフレームを実装する（実装 → レビュー → 最適化 → Tailwindレビュー）。最後にプレビューを表示できる',
    en: 'Implements a Figma frame in an existing project (implementation, review, optimization and Tailwind review), with an optional preview at the end.',
    deps: [opt('setup-project')],
  },
}

/** CDC版だけに必要な注記（カテゴリの nameEn で指定） */
const DESKTOP_NOTES: Record<string, Pick<Category, 'note' | 'noteEn'>> = {
  'Figma to code': {
    note: 'この3スキルを使う前に、Claudeの設定で「ファイルの作成と編集」と「ファイル作成時にインターネットを使用」をオンにし、許可ウェブサイトに *.figma.com と github.com を追加してください。チャットの作業環境は会話が終わると消えるため、コードを残す場合はZIPでダウンロードします。',
    noteEn:
      'Before using these three skills, turn on “Create and edit files” and “Use the internet when creating files” in Claude’s settings, and add *.figma.com and github.com to the allowed websites. The chat’s sandbox is cleared when the conversation ends, so download a ZIP to keep the code.',
  },
}

export const desktopCategories: Category[] = museCategories
  .map((category) => ({
    ...category,
    ...DESKTOP_NOTES[category.nameEn],
    product: 'desktop' as const,
    skills: category.skills
      .filter((skill) => !MUSE_ONLY.has(skill.name))
      .map((skill) => {
        // Muse 向けの注記と無料配布リンクは CDC には当てはまらない
        const { lite: _lite, ...rest } = skill
        return {
          ...rest,
          desc: rest.desc.replace('（Muse版専用）', ''),
          en: rest.en.replace(' (Muse edition only)', ''),
          ...DESKTOP_OVERRIDES[rest.name],
        }
      }),
  }))
  .filter((category) => category.skills.length > 0)

export const desktopSkills = desktopCategories.flatMap(
  (category) => category.skills,
)

export const desktopSkillsCount = desktopSkills.length

/** 実機（Claude Desktop チャット）での動作確認日 */
export const DESKTOP_VERIFIED_ON = {
  ja: '2026年12月11日',
  en: 'December 11, 2026',
}
