import { useState } from 'react'
import { Link } from 'react-router-dom'
import { posts } from '../Data/posts.json'

const categoryIcons = {
  إضاءة: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M9 18h6m-5 3h4m-2-19a7 7 0 0 0-4 12.75c.6.43 1 1.08 1 1.75h6c0-.67.4-1.32 1-1.75A7 7 0 0 0 12 2Z" />
    </svg>
  ),
  بورتريه: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="8" r="4" />
      <path d="M4 21a8 8 0 0 1 16 0" />
    </svg>
  ),
  'مناظر طبيعية': (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="17" cy="7" r="2" />
      <path d="m3 19 6-7 4 4 3-3 5 6H3Z" />
    </svg>
  ),
  تقنيات: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M4 5h16v14H4zM8 9h8M8 13h8M8 17h4" />
    </svg>
  ),
  معدات: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M4 7h3l2-3h6l2 3h3v13H4z" />
      <circle cx="12" cy="13" r="4" />
    </svg>
  ),
}

function SectionLabel({ children }) {
  return (
    <span className="home-section-label">
      <span />
      {children}
    </span>
  )
}

function Author({ author }) {
  return (
    <div className="home-author">
      <img src={author.avatar} alt="" />
      <span>
        <strong>{author.name}</strong>
        <small>{author.role}</small>
      </span>
    </div>
  )
}

function ArrowIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M19 12H5m7 7-7-7 7-7" />
    </svg>
  )
}

export default function Home() {
  const [newsletterMessage, setNewsletterMessage] = useState('')
  const featuredPosts = posts.filter((post) => post.featured).slice(0, 3)
  const categories = [...new Set(posts.map((post) => post.category))]
  const latestPosts = posts
    .filter((post) => !post.featured)
    .slice(0, 3)

  return (
    <div className="home-page" dir="rtl">
      <section className="home-hero">
        <div className="home-hero-content">
          <SectionLabel>مرحباً بك في عدسة</SectionLabel>
          <h1>
            اكتشف <span>فن</span>
            <br />
            التصوير الفوتوغرافي
          </h1>
          <p>
            انغمس في أسرار المحترفين ونصائح عملية لتطوير مهاراتك في التصوير
          </p>
          <div className="home-hero-actions">
            <Link className="home-button primary" to="/blog">
              استكشف المقالات <ArrowIcon />
            </Link>
            <Link className="home-button secondary" to="/about">
              اعرف المزيد <span aria-hidden="true">ⓘ</span>
            </Link>
          </div>
          <div className="home-stats">
            <div className="home-stat">
              <span className="home-stat-icon">✎</span>
              <strong>{posts.length}+</strong>
              <small>مقال مفيد</small>
            </div>
            <div className="home-stat">
              <span className="home-stat-icon">▰</span>
              <strong>{categories.length}</strong>
              <small>تصنيفات</small>
            </div>
            <div className="home-stat">
              <span className="home-stat-icon">◎</span>
              <strong>دروس</strong>
              <small>لكل المستويات</small>
            </div>
            <div className="home-stat">
              <span className="home-stat-icon">▤</span>
              <strong>متجددة</strong>
              <small>محتوياتنا</small>
            </div>
          </div>
        </div>
      </section>

      <section className="home-featured home-section">
        <div className="home-section-heading">
          <div>
            <SectionLabel>مختارة</SectionLabel>
            <h2>مقالات مختارة</h2>
            <p>محتوى منتقى لبدء رحلة تعلمك</p>
          </div>
          <Link className="home-text-link" to="/blog">
            عرض الكل <ArrowIcon />
          </Link>
        </div>

        <div className="featured-list">
          {featuredPosts.map((post) => (
            <article className="featured-card" key={post.id}>
              <Link className="featured-image" to="/blog" aria-label={post.title}>
                <img src={post.image} alt="" />
                <span>{post.category}</span>
              </Link>
              <div className="featured-copy">
                <div className="home-post-meta">
                  <span>{post.category}</span>
                  <small>{post.readTime}</small>
                </div>
                <h3>
                  <Link to="/blog">{post.title}</Link>
                </h3>
                <p>{post.excerpt}</p>
                <div className="featured-bottom">
                  <Author author={post.author} />
                  <Link className="home-text-link" to="/blog">
                    اقرأ المقال <ArrowIcon />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="home-categories">
        <div className="home-section home-categories-inner">
          <div className="home-centered-heading">
            <SectionLabel>التصنيفات</SectionLabel>
            <h2>استكشف حسب الموضوع</h2>
            <p>اعثر على محتوى مصمم حسب اهتماماتك</p>
          </div>
          <div className="home-category-grid">
            {categories.map((category) => {
              const count = posts.filter((post) => post.category === category).length
              return (
                <Link
                  className="home-category-card"
                  key={category}
                  to="/blog"
                >
                  <span className="home-category-icon">
                    {categoryIcons[category]}
                  </span>
                  <strong>{category}</strong>
                  <small>{count} مقالات</small>
                </Link>
              )
            })}
          </div>
        </div>
      </section>

      <section className="home-latest home-section">
        <div className="home-section-heading">
          <div>
            <SectionLabel>الأحدث</SectionLabel>
            <h2>أحدث المقالات</h2>
            <p>محتوى جديد طازج من المطبعة</p>
          </div>
          <Link className="home-text-link" to="/blog">
            عرض جميع المقالات <ArrowIcon />
          </Link>
        </div>
        <div className="latest-grid">
          {latestPosts.map((post) => (
            <article className="latest-card" key={post.id}>
              <Link className="latest-image" to="/blog" aria-label={post.title}>
                <img src={post.image} alt="" />
                <span>{post.category}</span>
              </Link>
              <div className="latest-copy">
                <div className="home-post-meta">
                  <small>{post.date}</small>
                  <small>{post.readTime}</small>
                </div>
                <h3>
                  <Link to="/blog">{post.title}</Link>
                </h3>
                <p>{post.excerpt}</p>
                <div className="latest-bottom">
                  <Author author={post.author} />
                  <Link to="/blog" aria-label={`اقرأ ${post.title}`}>
                    <ArrowIcon />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="home-newsletter-section">
        <div className="home-newsletter">
          <span className="newsletter-icon" aria-hidden="true">
            <svg viewBox="0 0 24 24">
              <rect x="3" y="5" width="18" height="14" rx="2" />
              <path d="m3 7 9 6 9-6" />
            </svg>
          </span>
          <h2>
            اشترك في <span>نشرتنا الإخبارية</span>
          </h2>
          <p>احصل على نصائح التصوير الحصرية ودروس جديدة مباشرة في بريدك الإلكتروني</p>
          <form
            className="newsletter-form"
            onSubmit={(event) => {
              event.preventDefault()
              setNewsletterMessage('نموذج الاشتراك غير مربوط بخدمة بريد إلكتروني بعد.')
            }}
          >
            <input
              type="email"
              placeholder="أدخل بريدك الإلكتروني"
              aria-label="البريد الإلكتروني"
              required
            />
            <button type="submit">اشترك الآن</button>
          </form>
          {newsletterMessage && (
            <p className="newsletter-message" role="status">
              {newsletterMessage}
            </p>
          )}
          <div className="newsletter-trust">
            <div className="newsletter-avatars" aria-hidden="true">
              {posts.slice(0, 3).map((post) => (
                <img key={post.id} src={post.author.avatar} alt="" />
              ))}
            </div>
            <span>انضم إلى <strong>10,000+</strong> مصور</span>
            <span>بدون إزعاج</span>
            <span>إلغاء الاشتراك في أي وقت</span>
          </div>
        </div>
      </section>
    </div>
  )
}