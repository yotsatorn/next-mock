export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-zinc-50 via-white to-zinc-50 text-zinc-900">
      {/* Decorative background */}
      <div className="pointer-events-none fixed inset-0 -z-10">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(59,130,246,0.12),transparent_60%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,rgba(236,72,153,0.12),transparent_60%)]" />
        <div
          className="absolute inset-0 opacity-[0.08]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(0,0,0,.05) 1px, transparent 1px), linear-gradient(90deg, rgba(0,0,0,.05) 1px, transparent 1px)",
            backgroundSize: "32px 32px",
          }}
        />
      </div>

      {/* Top navigation */}
      <header className="container mx-auto px-6 py-6">
        <nav className="flex items-center justify-between">
          <div className="flex items-center gap-2 font-semibold tracking-tight">
            <div className="h-7 w-7 rounded-xl bg-gradient-to-br from-blue-500 to-fuchsia-500" />
            <span>MyBrand</span>
          </div>
          <div className="hidden md:flex items-center gap-6 text-sm text-zinc-600">
            <a className="hover:text-zinc-900 transition" href="#features">Features</a>
            <a className="hover:text-zinc-900 transition" href="#showcase">Showcase</a>
            <a className="hover:text-zinc-900 transition" href="#pricing">Pricing</a>
          </div>
          <div className="flex items-center gap-2">
            <a
              href="#get-started"
              className="rounded-xl border border-zinc-200 px-4 py-2 text-sm hover:bg-zinc-50"
            >
              Log in
            </a>
            <a
              href="#get-started"
              className="rounded-xl bg-zinc-900 px-4 py-2 text-sm text-white hover:bg-zinc-800"
            >
              Get started
            </a>
          </div>
        </nav>
      </header>

      {/* Hero */}
      <section className="container mx-auto px-6 pt-6 pb-16 md:pt-12 md:pb-24">
        <div className="grid items-center gap-10 md:grid-cols-2">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-white px-3 py-1 text-xs text-zinc-600">
              <span className="inline-block h-2 w-2 animate-pulse rounded-full bg-emerald-500" />
              New: cleaner UI & faster loading
            </div>
            <h1 className="mt-4 text-4xl font-bold leading-tight tracking-tight md:text-6xl">
              สวย • สะอาด • ใช้ง่าย
            </h1>
            <p className="mt-4 max-w-xl text-zinc-600">
              โครงหน้าเพจแบบมินิมอล ใช้แค่ <span className="font-medium text-zinc-900">Tailwind CSS</span>
              — พร้อมการ์ด ฟีเจอร์ และปุ่ม CTA ที่ดูดีบนทุกอุปกรณ์
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href="#get-started"
                className="group inline-flex items-center gap-2 rounded-xl bg-zinc-900 px-5 py-3 text-sm font-medium text-white transition hover:bg-zinc-800"
              >
                เริ่มต้นเลย
                <svg
                  className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M5 12h14" />
                  <path d="m12 5 7 7-7 7" />
                </svg>
              </a>
              <a
                href="#showcase"
                className="inline-flex items-center gap-2 rounded-xl border border-zinc-200 bg-white px-5 py-3 text-sm font-medium hover:bg-zinc-50"
              >
                ดูตัวอย่าง
              </a>
            </div>
            <div className="mt-8 flex items-center gap-6 text-xs text-zinc-500">
              <div className="flex items-center gap-2">
                <span className="inline-block h-2 w-2 rounded-full bg-blue-500" /> Performance
              </div>
              <div className="flex items-center gap-2">
                <span className="inline-block h-2 w-2 rounded-full bg-fuchsia-500" /> Accessibility
              </div>
              <div className="flex items-center gap-2">
                <span className="inline-block h-2 w-2 rounded-full bg-emerald-500" /> Responsive
              </div>
            </div>
          </div>

          {/* Showcase card */}
          <div id="showcase" className="relative">
            <div className="absolute -inset-4 -z-10 rounded-3xl bg-gradient-to-br from-blue-500/20 via-fuchsia-500/20 to-emerald-500/20 blur-2xl" />
            <div className="rounded-3xl border border-zinc-200 bg-white p-4 shadow-lg">
              <div className="rounded-2xl border border-zinc-100 bg-zinc-50 p-4">
                <div className="flex items-center gap-2 rounded-xl bg-white p-3 shadow-sm">
                  <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-blue-500 to-fuchsia-500" />
                  <div className="flex-1">
                    <p className="text-sm font-medium">Beautiful Card</p>
                    <p className="text-xs text-zinc-500">Minimal component preview</p>
                  </div>
                  <button className="rounded-lg border border-zinc-200 px-3 py-1.5 text-xs hover:bg-zinc-50">Action</button>
                </div>

                <div className="mt-4 grid grid-cols-3 gap-3">
                  {[...Array(6)].map((_, i) => (
                    <div
                      key={i}
                      className="aspect-video rounded-xl border border-zinc-200 bg-white p-3 transition hover:-translate-y-0.5 hover:shadow-md"
                    >
                      <div className="h-full w-full rounded-lg bg-gradient-to-br from-zinc-100 to-zinc-50" />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="container mx-auto px-6 pb-16 md:pb-24">
        <div className="mb-8 flex items-end justify-between">
          <div>
            <h2 className="text-2xl font-semibold tracking-tight md:text-3xl">ครบเครื่องในไฟล์เดียว</h2>
            <p className="mt-2 text-zinc-600">ไม่พึ่งไลบรารีเสริม — ใช้เพียง Tailwind และ JSX</p>
          </div>
          <a href="#pricing" className="text-sm text-zinc-600 hover:text-zinc-900">
            ดูแพ็กเกจ
          </a>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              title: "ดีไซน์มินิมอล",
              desc: "เว้นที่หายใจเยอะ อ่านง่าย ใช้งานสบายตา",
              icon: (
                <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M3 6h18M3 12h18M3 18h18" strokeLinecap="round" />
                </svg>
              ),
            },
            {
              title: "Responsive",
              desc: "สวยเป๊ะทั้งมือถือ แท็บเล็ต และเดสก์ท็อป",
              icon: (
                <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="3" y="4" width="7" height="14" rx="2" />
                  <rect x="14" y="8" width="7" height="10" rx="2" />
                </svg>
              ),
            },
            {
              title: "ปรับแต่งง่าย",
              desc: "แก้คลาสนิดเดียว ได้หน้าตาใหม่ทันที",
              icon: (
                <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M12 3v18M3 12h18" strokeLinecap="round" />
                </svg>
              ),
            },
            {
              title: "เบาและเร็ว",
              desc: "ไม่มี dependency เพิ่ม โหลดไวสุดๆ",
              icon: (
                <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M3 12h7l2-2 2 2h7" strokeLinecap="round" />
                </svg>
              ),
            },
          ].map((f, i) => (
            <div
              key={i}
              className="group rounded-2xl border border-zinc-200 bg-white p-5 transition hover:-translate-y-0.5 hover:shadow-md"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-zinc-900 text-white">
                {f.icon}
              </div>
              <h3 className="mt-3 font-medium">{f.title}</h3>
              <p className="mt-1 text-sm text-zinc-600">{f.desc}</p>
              <div className="mt-3 inline-flex items-center gap-2 text-xs text-zinc-600 group-hover:text-zinc-900">
                Learn more
                <svg className="h-4 w-4 transition-transform group-hover:translate-x-0.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M5 12h14" />
                  <path d="m12 5 7 7-7 7" />
                </svg>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Stats */}
      <section className="container mx-auto px-6 pb-16 md:pb-24">
        <div className="grid gap-4 rounded-2xl border border-zinc-200 bg-white p-6 sm:grid-cols-3">
          {[
            { k: "+98%", v: "ความพึงพอใจ" },
            { k: "~300ms", v: "First Interaction" },
            { k: "2 deps", v: "นอกเหนือจาก Tailwind" },
          ].map((s) => (
            <div key={s.v} className="text-center sm:text-left">
              <div className="text-3xl font-semibold tracking-tight">{s.k}</div>
              <div className="text-sm text-zinc-600">{s.v}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Testimonial */}
      <section className="container mx-auto px-6 pb-20">
        <div className="rounded-2xl border border-zinc-200 bg-white p-6 md:p-10">
          <div className="flex items-start gap-4">
            <div className="h-10 w-10 shrink-0 rounded-full bg-gradient-to-br from-blue-500 to-fuchsia-500" />
            <div>
              <p className="text-lg leading-relaxed">
                “โค้ดไฟล์เดียว แต่ได้เลย์เอาต์ที่สะอาด ใช้งานง่าย และพร้อมต่อยอดทันที”
              </p>
              <p className="mt-2 text-sm text-zinc-600">— ทีมดีไซน์</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-zinc-200 bg-white/60 backdrop-blur">
        <div className="container mx-auto flex flex-col items-center justify-between gap-4 px-6 py-6 md:flex-row">
          <p className="text-xs text-zinc-500">© {new Date().getFullYear()} MyBrand. All rights reserved.</p>
          <div className="flex items-center gap-4 text-xs text-zinc-600">
            <a href="#" className="hover:text-zinc-900">Privacy</a>
            <a href="#" className="hover:text-zinc-900">Terms</a>
            <a href="#" className="hover:text-zinc-900">Contact</a>
          </div>
        </div>
      </footer>
    </main>
  );
}
