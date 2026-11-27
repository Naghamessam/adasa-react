import { Link } from 'react-router-dom'
import { posts } from '../Data/posts.json'
import '../About.css'

const teamMembers = Array.from(
  new Map(posts.map(({ author }) => [author.name, author])).values(),
)
const categories = new Set(posts.map((post) => post.category))

const values = [
  {
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <circle cx="12" cy="12" r="9" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="12" cy="12" r="1" />
      </svg>
    ),
    title: 'الجودة أولاً',
    description: 'محتوى موثوق وواضح يساعدك على تطوير مهاراتك.',
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="m13 2-3 8H5l6 12 3-8h5L13 2Z" />
      </svg>
    ),
    title: 'تركيز عملي',
    description: 'أفكار ونصائح يمكنك تطبيقها خلف الكاميرا مباشرة.',
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    ),
    title: 'المجتمع',
    description: 'نتعلم ونشارك الخبرات لننمو معاً كمصورين.',
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M20 7v5h-5M4 17v-5h5" />
        <path d="M5.6 9A7 7 0 0 1 18 6l2 2M4 16l2 2a7 7 0 0 0 12.4-3" />
      </svg>
    ),
    title: 'دائماً متجدد',
    description: 'نضيف باستمرار موضوعات وأفكاراً جديدة إلى مكتبتنا.',
  },
]

function AboutLabel({ children }) {
  return (
    <span className="about-label">
      <span />
      {children}
    </span>
  )
}

function TeamSocialIcons() {
  return (
    <div className="about-team-socials" aria-hidden="true">
      <span>in</span>
      <span>◎</span>
      <span>𝕏</span>
    </div>
  )
}

export default function About() {
  return (
    <div className="about-page" dir="rtl">
      <section className="about-hero">
        <div className="about-hero-content">
          <AboutLabel>من نحن</AboutLabel>
          <h1>
            مهمتنا هي <span>الإلهام والإعلام</span>
          </h1>
          <p>
            مدونة متخصصة في فن التصوير الفوتوغرافي، نشارك معكم أسرار
            المحترفين ونصائح عملية لتطوير مهاراتكم. نحن نؤمن بأن مشاركة المعرفة
            تساعد مجتمع المصورين على تنمية مهاراتهم من خلال محتوى عالي الجودة.
          </p>
          <div className="about-stats">
            <div className="about-stat">
              <span className="about-stat-icon">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M5 3h14v18l-7-4-7 4V3Z" />
                </svg>
              </span>
              <strong>{categories.size}+</strong>
              <small>تصنيفات</small>
            </div>
            <div className="about-stat">
              <span className="about-stat-icon">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="m14 6 4-4 4 4-4 4M2 22l4-1 12-12-3-3L3 18l-1 4Z" />
                </svg>
              </span>
              <strong>{teamMembers.length}+</strong>
              <small>مصور وكاتب</small>
            </div>
            <div className="about-stat">
              <span className="about-stat-icon">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <rect x="3" y="4" width="18" height="17" rx="2" />
                  <path d="M7 2v4m10-4v4M3 9h18M8 13h8m-8 4h5" />
                </svg>
              </span>
              <strong>{posts.length}+</strong>
              <small>مقال منشور</small>
            </div>
            <div className="about-stat">
              <span className="about-stat-icon">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                  <circle cx="9" cy="7" r="4" />
                  <path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
                </svg>
              </span>
              <strong>مجتمعنا</strong>
              <small>يجمعنا شغف التصوير</small>
            </div>
          </div>
        </div>
      </section>

      <section className="about-values">
        <div className="about-section-inner">
          <div className="about-centered-heading">
            <h2>
              <span />
              قيمنا
              <span />
            </h2>
            <p>المبادئ التي توجه كل ما نقوم بإنشائه</p>
          </div>
          <div className="about-values-grid">
            {values.map((value) => (
              <article className="about-value-card" key={value.title}>
                <span className="about-value-icon">{value.icon}</span>
                <h3>{value.title}</h3>
                <p>{value.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="about-team" id="about-team">
        <div className="about-section-inner">
          <div className="about-centered-heading">
            <AboutLabel>فريقنا</AboutLabel>
            <h2>تعرف على كتابنا</h2>
            <p>فريقنا من المصورين والكتاب الذين يشاركون خبراتهم مع المجتمع</p>
          </div>
          <div className="about-team-grid">
            {teamMembers.map((member) => (
              <article className="about-team-card" key={member.name}>
                <div className="about-member-avatar">
                  <img src={member.avatar} alt={member.name} loading="lazy" />
                  <span aria-label="عضو فريق">✓</span>
                </div>
                <h3>{member.name}</h3>
                <p>{member.role}</p>
                <TeamSocialIcons />
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="about-contact">
        <div className="about-contact-content">
          <h2>لديك أسئلة؟ دعنا نتحدث!</h2>
          <p>
            نحب أن نسمع منك. سواء كان لديك سؤال حول محتوياتنا أو ترغب في
            المساهمة، يمكنك البدء باستكشاف مقالاتنا.
          </p>
          <div>
            <Link to="/blog" className="about-contact-primary">
              تصفح المقالات
            </Link>
            <a href="#about-team" className="about-contact-secondary">
              تعرف على فريقنا
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}