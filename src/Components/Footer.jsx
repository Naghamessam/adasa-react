import { Link } from 'react-router-dom'

const socialLinks = [
  {
    label: 'يوتيوب',
    path: 'M23 7.2a3 3 0 0 0-2.1-2.1C19 4.6 12 4.6 12 4.6s-7 0-8.9.5A3 3 0 0 0 1 7.2 31 31 0 0 0 .6 12a31 31 0 0 0 .4 4.8 3 3 0 0 0 2.1 2.1c1.9.5 8.9.5 8.9.5s7 0 8.9-.5A3 3 0 0 0 23 16.8a31 31 0 0 0 .4-4.8A31 31 0 0 0 23 7.2ZM9.7 15.3V8.7l6 3.3-6 3.3Z',
  },
  {
    label: 'لينكدإن',
    path: 'M5.3 7.8H1.8V21h3.5V7.8ZM3.6 2A2 2 0 1 0 3.6 6a2 2 0 0 0 0-4ZM21.7 13.5c0-4-2.1-5.9-5-5.9a4.3 4.3 0 0 0-3.9 2.2V7.8H9.3V21h3.5v-6.5c0-1.7.3-3.4 2.5-3.4 2.1 0 2.1 2 2.1 3.5V21h3.5l.8-7.5Z',
  },
  {
    label: 'جيت هب',
    path: 'M12 1.8A10.2 10.2 0 0 0 8.8 21c.5.1.7-.2.7-.5v-2c-3 .7-3.6-1.3-3.6-1.3-.5-1.2-1.2-1.6-1.2-1.6-1-.7.1-.7.1-.7 1.1.1 1.7 1.2 1.7 1.2 1 1.7 2.6 1.2 3.2.9.1-.7.4-1.2.7-1.5-2.4-.3-4.9-1.2-4.9-5.4 0-1.2.4-2.2 1.1-3-.1-.3-.5-1.4.1-3 0 0 .9-.3 3 1.1a10.4 10.4 0 0 1 5.5 0c2.1-1.4 3-1.1 3-1.1.6 1.6.2 2.7.1 3 .7.8 1.1 1.8 1.1 3 0 4.2-2.5 5.1-4.9 5.4.4.3.8 1 .8 2V21c0 .3.2.6.7.5A10.2 10.2 0 0 0 12 1.8Z',
  },
  {
    label: 'إكس',
    path: 'M18.9 2H22l-6.8 7.8L23.2 22h-6.3l-4.9-6.4L6.4 22H3.2l7.5-8.6L2.8 2h6.5l4.5 5.9L18.9 2Zm-1.1 18h1.7L8.1 3.9H6.3L17.8 20Z',
  },
]

const footerLinks = [
  { label: 'الرئيسية', to: '/' },
  { label: 'المدونة', to: '/blog' },
  { label: 'من نحن', to: '/about' },
]

const categories = ['إضاءة', 'بورتريه', 'مناظر طبيعية', 'تقنيات']

function FooterHeading({ children }) {
  return (
    <div className="flex items-center gap-2">
      <h3 className="m-0 text-base font-bold text-white">{children}</h3>
      <span className="h-0.5 w-8 shrink-0 rounded-full bg-[#ff6200]" />
    </div>
  )
}

export default function Footer() {
  return (
    <footer
      className="border-t border-[#262626] bg-[#0b0b0b] text-[#777] [font-size:13px]"
      dir="rtl"
    >
      <div className="grid min-h-[342px] grid-cols-1 items-start gap-10 bg-[radial-gradient(ellipse_at_50%_48%,rgba(83,48,0,0.12),transparent_58%)] px-[42px] py-16 sm:grid-cols-2 lg:grid-cols-[1fr_0.8fr_0.8fr_1fr] lg:gap-8">
        <section className="min-w-0">
          <Link
            className="inline-flex items-center gap-3 text-white no-underline"
            to="/"
            aria-label="عدسة - الصفحة الرئيسية"
          >
            <span className="grid size-11 place-items-center rounded-[14px] bg-[#ff6200] text-[24px] font-bold text-white shadow-[0_0_22px_rgba(255,98,0,0.2)]">
              ع
            </span>
            <strong className="text-xl font-bold">عدسة</strong>
          </Link>

          <p className="mt-6 mb-0 text-[13px] leading-[1.8] text-[#737373]">
            مدونة متخصصة في فن التصوير الفوتوغرافي، نشارك معكم أسرار المحترفين
            ونصائح عملية لتطوير مهاراتكم.
          </p>

          <nav className="mt-6 flex gap-2" aria-label="روابط التواصل الاجتماعي">
            {socialLinks.map(({ label, path }) => (
              <a
                key={label}
                href="#"
                aria-label={label}
                className="grid size-10 place-items-center rounded-xl border border-[#242424] bg-[#171717] text-[#747474] transition-colors hover:border-[#ff6200] hover:text-white"
              >
                <svg className="size-[18px] fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path d={path} />
                </svg>
              </a>
            ))}
          </nav>
        </section>

        <section className="pt-1">
          <FooterHeading>استكشف</FooterHeading>
          <nav className="mt-6 flex flex-col gap-4" aria-label="روابط الاستكشاف">
            {footerLinks.map(({ label, to }) => (
              <Link
                key={to}
                className="text-[#777] no-underline transition-colors hover:text-[#ff6200]"
                to={to}
              >
                {label}
              </Link>
            ))}
          </nav>
        </section>

        <section className="pt-1">
          <FooterHeading>التصنيفات</FooterHeading>
          <nav className="mt-6 flex flex-col gap-4" aria-label="روابط التصنيفات">
            {categories.map((category) => (
              <a
                key={category}
                className="text-[#777] no-underline transition-colors hover:text-[#ff6200]"
                href="#"
              >
                {category}
              </a>
            ))}
          </nav>
        </section>

        <section className="pt-1">
          <FooterHeading>ابقى على اطلاع</FooterHeading>
          <p className="mt-6 mb-0 text-[13px] leading-[1.8] text-[#737373]">
            اشترك للحصول على أحدث المقالات والتحديثات.
          </p>
          <form
            className="mt-4 flex flex-col gap-3"
            onSubmit={(event) => event.preventDefault()}
          >
            <input
              className="h-12 w-full rounded-xl border border-[#242424] bg-[#171717] px-4 text-right text-[13px] text-white outline-none placeholder:text-[#686868] focus:border-[#ff6200]"
              type="email"
              placeholder="أدخل بريدك الإلكتروني"
              aria-label="البريد الإلكتروني"
            />
            <button
              className="h-[52px] w-full cursor-pointer rounded-full border-0 bg-[#ff6200] font-bold text-white transition-colors hover:bg-[#ff7518]"
              type="submit"
            >
              اشترك
            </button>
          </form>
        </section>
      </div>

      <div className="flex min-h-[68px] flex-col items-center justify-between gap-3 border-t border-[#262626] px-[42px] py-3 text-[12px] text-[#666] sm:flex-row">
        <p className="m-0">
          © 2026 عدسة. صنع بكل <span className="mx-1 text-[#ff6200]">♥</span> جميع الحقوق محفوظة.
        </p>
        <nav className="flex gap-6" aria-label="روابط سفلية">
          <a className="text-[#666] no-underline transition-colors hover:text-[#ff6200]" href="#">
            سياسة الخصوصية
          </a>
          <a className="text-[#666] no-underline transition-colors hover:text-[#ff6200]" href="#">
            شروط الخدمة
          </a>
        </nav>
      </div>
    </footer>
  )
}