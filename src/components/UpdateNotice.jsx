import { Link } from 'react-router-dom'
import { NEWS_PATH, pastNoticeCount, topNotice } from '../lib/notices.js'
import './UpdateNotice.css'

/**
 * 一覧ページ上部のお知らせ。最新の1件だけを出し、
 * それより前のものは「お知らせ一覧」（/news）へのリンクにまとめます。
 * 文言は src/lib/notices.js にあります。
 */
export default function UpdateNotice() {
  const notice = topNotice()
  const pastCount = pastNoticeCount()
  if (!notice && pastCount === 0) return null

  return (
    <>
      {notice && (
        <aside className="update-notice">
          <p className="update-notice__date">{notice.date}</p>
          <h2 className="update-notice__title">{notice.title}</h2>
          {notice.body.map((text) => (
            <p key={text}>{text}</p>
          ))}
          {notice.link && (
            <Link className="update-notice__link" to={notice.link.href}>
              {notice.link.label} →
            </Link>
          )}
        </aside>
      )}
      {pastCount > 0 && (
        <p className="update-notice__more">
          <Link to={NEWS_PATH}>過去のお知らせ（{pastCount}件）を見る →</Link>
        </p>
      )}
    </>
  )
}
