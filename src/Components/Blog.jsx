import { useMemo, useState } from 'react'
import postsData from '../Data/posts.json'

export default function Blog() {
  const { posts } = postsData
  const [activeCategory, setActiveCategory] = useState('الكل')
  const [searchTerm, setSearchTerm] = useState('')
  const [viewMode, setViewMode] = useState('grid')
  const [currentPage, setCurrentPage] = useState(1)
  const postsPerPage = 6

  const categories = ['الكل', 'بورتريه', 'مناظر طبيعية', 'تقنيات', 'إضاءة', 'معدات']

  const filteredPosts = useMemo(() => {
    const normalizedSearch = searchTerm.trim().toLowerCase()

    return posts.filter((post) => {
      const matchesCategory =
        activeCategory === 'الكل' || post.category === activeCategory
      const matchesSearch =
        !normalizedSearch ||
        post.title.toLowerCase().includes(normalizedSearch) ||
        post.excerpt.toLowerCase().includes(normalizedSearch) ||
        post.tags.some((tag) => tag.toLowerCase().includes(normalizedSearch))

      return matchesCategory && matchesSearch
    })
  }, [activeCategory, posts, searchTerm])

  const pageCount = Math.ceil(filteredPosts.length / postsPerPage)
  const visiblePosts = filteredPosts.slice(
    (currentPage - 1) * postsPerPage,
    currentPage * postsPerPage,
  )
  const pageNumbers = Array.from({ length: pageCount }, (_, index) => index + 1)

  return (
    <main className="blog-page" dir="rtl">
      <section className="blog-hero">
        <div className="blog-hero-content">
          <div className="blog-eyebrow">
            <span className="eyebrow-dot"></span>
            مدونتنا
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M3 5.5A2.5 2.5 0 0 1 5.5 3H20v15H5.5A2.5 2.5 0 0 0 3 20.5v-15Z" />
              <path d="M3 20.5A2.5 2.5 0 0 1 5.5 18H20" />
            </svg>
          </div>
          <h1>
            استكشف <span>مقالاتنا</span>
          </h1>
          <p>اكتشف الدروس والرؤى وأفضل الممارسات لتطوير مهاراتك في التصوير</p>
        </div>
      </section>

      <section className="blog-controls" aria-label="تصفية المقالات">
        <div className="category-filters">
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              className={activeCategory === category ? 'active' : ''}
              onClick={() => {
                setActiveCategory(category)
                setCurrentPage(1)
              }}
            >
              {category}
            </button>
          ))}
        </div>

        <label className="blog-search">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <circle cx="11" cy="11" r="7" />
            <path d="m20 20-4-4" />
          </svg>
          <input
            type="search"
            value={searchTerm}
            onChange={(event) => {
              setSearchTerm(event.target.value)
              setCurrentPage(1)
            }}
            placeholder="ابحث في المقالات..."
            aria-label="ابحث في المقالات"
          />
        </label>
      </section>

      <section className="blog-results">
        <div className="blog-results-bar">
          <p>
            عرض <strong>{filteredPosts.length}</strong>{' '}
            {filteredPosts.length === 1 ? 'مقال' : 'مقالات'}
          </p>

          <div className="view-toggle" aria-label="طريقة عرض المقالات">
            <button
              type="button"
              className={viewMode === 'list' ? 'active' : ''}
              onClick={() => setViewMode('list')}
              aria-label="عرض القائمة"
              aria-pressed={viewMode === 'list'}
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01" />
              </svg>
            </button>
            <button
              type="button"
              className={viewMode === 'grid' ? 'active' : ''}
              onClick={() => setViewMode('grid')}
              aria-label="عرض الشبكة"
              aria-pressed={viewMode === 'grid'}
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <rect x="3" y="3" width="7" height="7" rx="1" />
                <rect x="14" y="3" width="7" height="7" rx="1" />
                <rect x="3" y="14" width="7" height="7" rx="1" />
                <rect x="14" y="14" width="7" height="7" rx="1" />
              </svg>
            </button>
          </div>
        </div>

        {filteredPosts.length > 0 ? (
          <div className={`blog-posts ${viewMode === 'list' ? 'list-view' : ''}`}>
            {visiblePosts.map((post) => (
              <article key={post.id} className="blog-card">
                <div className="blog-card-image">
                  <img src={post.image} alt={post.title} />
                  <span className="blog-card-category">{post.category}</span>
                </div>

                <div className="blog-card-body">
                  <div className="blog-card-meta">
                    <span>
                      <svg viewBox="0 0 24 24" aria-hidden="true">
                        <rect x="3" y="5" width="18" height="16" rx="2" />
                        <path d="M16 3v4M8 3v4M3 10h18" />
                      </svg>
                      {post.date}
                    </span>
                    <span>{post.readTime}</span>
                  </div>

                  <h2>{post.title}</h2>
                  <p className="blog-card-excerpt">{post.excerpt}</p>

                  <div className="blog-card-footer">
                    <div className="blog-author">
                      <img src={post.author.avatar} alt={post.author.name} />
                      <div>
                        <strong>{post.author.name}</strong>
                        <span>{post.author.role}</span>
                      </div>
                    </div>
                    <button type="button" aria-label={`اقرأ ${post.title}`}>
                      <svg viewBox="0 0 24 24" aria-hidden="true">
                        <path d="m15 18-6-6 6-6" />
                      </svg>
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="no-results">
            <h2>لا توجد مقالات مطابقة</h2>
            <p>جرّب تصنيفًا آخر أو كلمات بحث مختلفة.</p>
          </div>
        )}

        {pageCount > 1 && (
          <nav className="blog-pagination" aria-label="صفحات المقالات">
            <button
              type="button"
              className="pagination-arrow"
              onClick={() => setCurrentPage((page) => Math.min(page + 1, pageCount))}
              disabled={currentPage === pageCount}
              aria-label="الصفحة التالية"
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="m15 18-6-6 6-6" />
              </svg>
            </button>
            {pageNumbers.reverse().map((page) => (
              <button
                type="button"
                key={page}
                className={`pagination-page ${currentPage === page ? 'active' : ''}`}
                onClick={() => setCurrentPage(page)}
                aria-current={currentPage === page ? 'page' : undefined}
              >
                {page}
              </button>
            ))}
            <button
              type="button"
              className="pagination-arrow"
              onClick={() => setCurrentPage((page) => Math.max(page - 1, 1))}
              disabled={currentPage === 1}
              aria-label="الصفحة السابقة"
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="m15 18-6-6 6-6" />
              </svg>
            </button>
            <p>
              صفحة {currentPage} من {pageCount}
            </p>
          </nav>
        )}
      </section>
    </main>
  )
}