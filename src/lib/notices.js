/**
 * お知らせ（不具合のお詫び・修正版の公開など）。
 *
 * - 一覧ページの上部（代行サービスの帯の上）には、**先頭の1件だけ**を出します。
 * - すべてのお知らせは「お知らせ一覧」ページ（/news）に新しい順で並びます。
 *
 * 新しいお知らせは**配列の先頭**に足してください。足すだけで、
 * それまでのものは自動的に「お知らせ一覧」だけに表示されるようになります。
 * 一覧ページの上部に何も出したくないときは、先頭のお知らせに showOnTop: false を付けます。
 *
 * React（src/components/UpdateNotice.jsx・src/pages/News.jsx）と
 * 静的HTML（scripts/lib/render-page.mjs）の両方がここを読むので、文言はここだけ直せば済みます。
 *
 * id は /news#<id> のリンク先になります。一度公開したら変えないでください。
 */
export const NOTICES = [
  {
    id: '2026-12-14-record-tab-plugin',
    date: '2026年12月14日',
    title: '入力画面タブプラグインの不具合を修正しました',
    body: [
      '「タブメニューの配置スペース」にスペースを指定すると、タブのメニューが表示されなかったり、タブを切り替えたときに消えたりする不具合がありました。「未割り当てフィールドの扱い」を「非表示にする」「最初のタブに含める」にしている場合や、スペースをほかのフィールドと同じ行、またはグループの中に置いている場合に起きていました。',
      'ご利用の皆さまにご迷惑をおかけしましたことを、お詫び申し上げます。',
      '修正版（バージョン 3）を公開しました。配置スペースは、フォームに置いたスペースの一覧から選べるようになりました。詳細ページからダウンロードし、kintone の「プラグイン」画面で読み込み直してください。プラグインの設定はそのまま引き継がれます。',
    ],
    link: {
      label: '入力画面タブプラグインのページへ',
      href: '/plugins/record-tab-plugin',
    },
  },
  {
    id: '2026-10-27-auto-sequential-numbering-plugin',
    date: '2026年10月27日',
    title: '【お詫び】連番自動採番プラグインの不具合を修正しました',
    body: [
      '「{YEAR}{MONTH}{SEQ:4}」のように区切り文字のない採番フォーマットをお使いの場合、同じ年月の番号が5件以上あると「採番の重複チェックが 5 回を超えました。」と表示され、レコードを保存できない不具合がありました。連番が桁数を超えたとき（999 から 1000 など）にも、同じ表示が出ることがありました。',
      'ご利用の皆さまにご迷惑をおかけしましたことを、深くお詫び申し上げます。',
      '修正版（バージョン 4）を公開しました。詳細ページからダウンロードし、kintone の「プラグイン」画面で読み込み直してください。プラグインの設定はそのまま引き継がれます。保存できなかったレコードは、更新後にもう一度保存してください。',
    ],
    link: {
      label: '連番自動採番プラグインのページへ',
      href: '/plugins/auto-sequential-numbering-plugin',
    },
  },
]

/** お知らせ一覧ページ */
export const NEWS_PATH = '/news'
export const NEWS_TITLE = 'お知らせ一覧 | kintone 無料プラグイン | to.Morrow'
export const NEWS_DESCRIPTION =
  'to.Morrow の kintone 無料プラグインに関するお知らせ（不具合の修正・修正版の公開など）の一覧です。'

/** 一覧ページの上部に出すお知らせ（無ければ null） */
export function topNotice() {
  const latest = NOTICES[0]
  if (!latest || latest.showOnTop === false) return null
  return latest
}

/** 上部に出したもの以外の件数（「過去のお知らせ（N件）」の表示用） */
export function pastNoticeCount() {
  return topNotice() ? NOTICES.length - 1 : NOTICES.length
}
