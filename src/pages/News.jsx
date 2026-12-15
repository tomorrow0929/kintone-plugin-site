import { Link } from 'react-router-dom'
import { usePageMeta } from '../lib/meta.js'
import { NOTICES, NEWS_PATH, NEWS_TITLE, NEWS_DESCRIPTION } from '../lib/notices.js'
import '../components/UpdateNotice.css'

/**
 * お知らせ一覧（/news）。src/lib/notices.js のお知らせを新しい順にすべて並べます。
 * 静的HTML版は scripts/lib/render-page.mjs の buildNewsPage です。
 */
export default function News() {
  usePageMeta({ title: NEWS_TITLE, description: NEWS_DESCRIPTION, path: NEWS_PATH })

  return (
    <article className="news">
      <nav className="news__back" aria-label="パンくず">
        <Link to="/">← kintone 無料プラグイン一覧</Link>
      </nav>
      <header className="news__header">
        <h1>お知らせ一覧</h1>
        <p>プラグインの不具合の修正や、修正版の公開などをお知らせしています。</p>
      </header>

      {NOTICES.length === 0 && <p className="news__empty">現在、お知らせはありません。</p>}

      {NOTICES.map((notice, i) => (
        <section
          className={i === 0 ? 'update-notice' : 'update-notice update-notice--past'}
          id={notice.id}
          key={notice.id ?? notice.title}
        >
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
        </section>
      ))}
    </article>
  )
}
