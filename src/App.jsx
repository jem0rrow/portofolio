import { useEffect, useState } from "react";
import { AnimatePresence, motion, useScroll, useSpring } from "motion/react";

const navItems = [
  ["Beranda", "#home"],
  ["Tentang", "#about"],
  ["Keahlian", "#skills"],
  ["Proyek", "#projects"],
  ["Perjalanan", "#journey"],
  ["Kontak", "#contact"],
];

const skills = [
  { name: "HTML", detail: "Struktur halaman web", level: "01" },
  { name: "CSS", detail: "Tampilan dan responsivitas", level: "02" },
  { name: "JavaScript", detail: "Interaksi website", level: "03" },
  { name: "React", detail: "Pengembangan antarmuka", level: "04" },
  { name: "Tailwind CSS", detail: "Sistem styling modern", level: "05" },
  { name: "UI/UX Design", detail: "Pengalaman pengguna", level: "06" },
];

const projects = [
  {
    number: "01",
    category: "WEBSITE",
    title: "Finora",
    description:
      "Website Finora. untuk mencatat pemasukan dan pengeluaran serta memantau keuangan pribadi secara praktis.",
    image: "finora.png",
    tags: ["Website", "Web Development"],
    link: "https://finora-app-xi.vercel.app/",
  },
  {
    number: "02",
    category: "APLIKASI MOBILE",
    title: "Aplikasi Harian",
    description:
      "Aplikasi mobile untuk membantu aktivitas sehari-hari. Tambahkan detail fitur dan teknologi yang benar-benar digunakan.",
    image: "Aktivitas.png",
    tags: ["Mobile App", "UI/UX"],
    link: "belom commit",
  },
  {
    number: "03",
    category: "WEBSITE",
    title: "Schdule",
    description:
      "Website penjadwalan khusus mahasiswa untuk mengatur jadwal kuliah, tugas, dan aktivitas harian agar lebih terstruktur dan produktif.",
    image: "schdule.png",
    tags: ["Website",],
    link: "Fiktif",
  },
  {
    number: "04",
    category: "WEBSITE",
    title: "Senja Coffe",
    description:
      "Website coffee shop dengan desain modern dan elegan untuk memperkenalkan brand, menampilkan pilihan menu kopi, serta memberikan pengalaman menarik bagi pelanggan.",
    image: "kopi senja.png",
    tags: ["Website", "Web Development", "UI/UX"],
    link: "Fiktif",
  },
  {
    number: "05",
    category: "WEBSITE",
    title: "Roadmaps",
    description:
      "Website panduan belajar teknologi yang menyediakan roadmap terstruktur, materi, dan referensi untuk membantu pengguna mengembangkan keterampilan di bidang IT dan pemrograman.",
    image: "roadmaps.png",
    tags: ["Website", "Web Development","Education"],
    link: "Fiktif",
  },
];

const journey = [
  {
    number: "01",
    title: "Mulai mengenal teknologi",
    description:
      "Membangun rasa ingin tahu tentang teknologi dan cara sebuah produk digital dibuat.",
  },
  {
    number: "02",
    title: "Mempelajari pengembangan web",
    description:
      "Mengenal dasar HTML, CSS, JavaScript, serta teknologi untuk membangun antarmuka.",
  },
  {
    number: "03",
    title: "Mewujudkan ide menjadi proyek",
    description:
      "Menerapkan hal yang dipelajari melalui eksperimen dan pengembangan karya digital.",
  },
];

const reveal = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: "easeOut" },
  },
};

function SectionHeading({ eyebrow, title, description }) {
  return (
    <motion.div
      variants={reveal}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      className="section-heading"
    >
      <span className="eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      <p>{description}</p>
    </motion.div>
  );
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [introVisible, setIntroVisible] = useState(true);
  const [progress, setProgress] = useState(0);
  const { scrollYProgress } = useScroll();
  const smoothScrollProgress = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 24,
    restDelta: 0.001,
  });

  useEffect(() => {
    const duration = 1800;
    const interval = 18;
    const steps = duration / interval;
    let current = 0;

    const timer = window.setInterval(() => {
      current += 1;
      setProgress(Math.min(100, Math.round((current / steps) * 100)));
      if (current >= steps) {
        window.clearInterval(timer);
        window.setTimeout(() => setIntroVisible(false), 300);
      }
    }, interval);

    return () => window.clearInterval(timer);
  }, []);

  return (
    <>
      <AnimatePresence>
        {introVisible && (
          <motion.div
            className="intro-screen"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 1.025 }}
            transition={{ duration: 0.65 }}
          >
            <div className="intro-grid" />
            <motion.div
              className="intro-content"
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
            >
              <span className="intro-kicker">JILDA ZAHRIA AL MUMTAZ</span>
              <h1>
                WELCOME TO
                <span>MY PORTFOLIO</span>
              </h1>
              <p>Ruang untuk ide, proses, dan karya digital.</p>
              <div className="intro-progress">
                <motion.div animate={{ width: `${progress}%` }} />
              </div>
              <div className="intro-meta">
                <span>MENYIAPKAN PORTOFOLIO</span>
                <span>{progress}%</span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <main>
        <motion.div
          className="scroll-progress"
          style={{ scaleX: smoothScrollProgress }}
        />
        <div className="ambient ambient-one" />
        <div className="ambient ambient-two" />
        <div className="grid-background" />

        <header className="site-header">
          <nav className="nav-shell">
            <a className="brand" href="#home" aria-label="Jilda, beranda">
              JILDA<span>.</span>
            </a>

            <div className="desktop-nav">
              {navItems.map(([label, href]) => (
                <a key={label} href={href}>{label}</a>
              ))}
            </div>

            <a className="nav-cta" href="#contact">
              Hubungi Saya <span></span>
            </a>

            <button
              className="menu-toggle"
              onClick={() => setMenuOpen((open) => !open)}
              aria-label={menuOpen ? "Tutup menu" : "Buka menu"}
              aria-expanded={menuOpen}
            >
              {menuOpen ? "✕" : "☰"}
            </button>
          </nav>

          <AnimatePresence>
            {menuOpen && (
              <motion.div
                className="mobile-nav"
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
              >
                {navItems.map(([label, href]) => (
                  <a key={label} href={href} onClick={() => setMenuOpen(false)}>
                    {label}<span>↗</span>
                  </a>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </header>

        <section id="home" className="hero section-wrap">
          <motion.div
            className="hero-copy"
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.15 }}
          >
            <div className="availability">
              <span className="availability-dot" />
              Ready to Innovate <span/> 
            </div>
            <p className="hero-greeting">Halo, saya</p>
            <h1>JILDA ZAHRIA<br /><span>AL MUMTAZ.</span></h1>
            <h2>Membangun ide menjadi pengalaman digital.</h2>
            <p className="hero-description">
              Saya tertarik pada dunia teknologi, desain, dan pengembangan produk digital.
              Di sini saya membagikan perjalanan belajar, kemampuan, serta karya yang saya bangun.
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href="#projects">Jelajahi Karya <span></span></a>
              <a className="button button-quiet" href="#about">Tentang Saya</a>
            </div>
            <div className="hero-footnote">
              <span>BERPIKIR</span><i /> <span>MERANCANG</span><i /> <span>MEMBANGUN</span>
            </div>
          </motion.div>

          <motion.div
            className="hero-art"
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.25 }}
          >
            <div className="hero-orbit orbit-one" />
            <div className="hero-orbit orbit-two" />
            <motion.div
              className="code-window"
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            >
              <div className="window-top">
                <div className="window-dots"><i /><i /><i /></div>
                <span>jilda.profile</span>
                <span className="window-status">● ONLINE</span>
              </div>
              <div className="code-content">
                <span className="code-muted">01</span><p><b>const</b> profile = {"{"}</p>
                <span className="code-muted">02</span><p className="indent">name: <em>"Jilda Zahria Al Mumtaz"</em>,</p>
                <span className="code-muted">03</span><p className="indent">focus: <em>"Digital Experience"</em>,</p>
                <span className="code-muted">04</span><p className="indent">mindset: <em>"Keep Growing"</em></p>
                <span className="code-muted">05</span><p>{"}"}</p>
                <span className="code-muted">06</span><p className="code-call">createSomethingMeaningful();</p>
              </div>
              <div className="window-bottom"><span>CREATIVE PROCESS</span><span>100%</span></div>
            </motion.div>
            <motion.div className="floating-note note-top" animate={{ y: [0, 8, 0] }} transition={{ duration: 4, repeat: Infinity }}>
              <span>✳</span> Curious mind
            </motion.div>
            <motion.div className="floating-note note-bottom" animate={{ y: [0, -8, 0] }} transition={{ duration: 5, repeat: Infinity }}>
              <span>⌘</span> Digital creator
            </motion.div>
            <div className="hero-index">01 / 06</div>
          </motion.div>
        </section>

        <section id="about" className="section-wrap section-block">
          <SectionHeading
            eyebrow="01 — TENTANG SAYA"
            title={<>Mengenal pribadi di balik <span>karya.</span></>}
            description="Sedikit cerita tentang ketertarikan, cara berpikir, dan hal yang mendorong saya untuk terus berkembang."
          />
          <div className="about-layout">
            <motion.div className="profile-frame" variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true }}>
              <img src="profile.jpeg" alt="Foto Jilda Zahria Al Mumtaz" />
              <div className="profile-caption"><span>JILDA ZAHRIA AL MUMTAZ</span><span>PERSONAL PROFILE </span></div>
            </motion.div>
            <motion.div className="about-copy" variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true }}>
              <span className="eyebrow">HELLO, NICE TO MEET YOU</span>
              <h3>Saya percaya setiap ide punya peluang untuk diwujudkan.</h3>
              <p>
                Saya adalah pribadi yang senang belajar, mengeksplorasi hal baru,
                dan mengembangkan kreativitas melalui teknologi. Ketertarikan saya
                berada pada proses menciptakan pengalaman digital yang menarik
                sekaligus mudah digunakan.
              </p>
              <p>
                Portofolio ini menjadi ruang untuk mendokumentasikan proses,
                menampilkan proyek, dan terus bertumbuh melalui pengalaman.
              </p>
              <a className="text-link" href="#contact">Mari berkenalan <span></span></a>
            </motion.div>
          </div>
        </section>

        <section id="skills" className="section-wrap section-block">
          <SectionHeading
            eyebrow="02 — KEAHLIAN"
            title={<>Hal yang sedang saya <span>kembangkan.</span></>}
            description="Bidang dan teknologi yang saya pelajari. Daftar ini dapat diperbarui seiring bertambahnya pengalaman."
          />
          <motion.div
            className="skills-grid"
            variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.09 } } }}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.12 }}
          >
            {skills.map((skill, index) => (
              <motion.article
                className="skill-item"
                key={skill.name}
                variants={reveal}
                whileHover={{ y: -7, scale: 1.015 }}
                transition={{ type: "spring", stiffness: 260, damping: 20 }}
              >
                <span className="skill-number">{skill.level}</span>
                <div><h3>{skill.name}</h3><p>{skill.detail}</p></div>
                <span className="skill-arrow"></span>
              </motion.article>
            ))}
          </motion.div>
        </section>

        <section id="projects" className="section-wrap section-block">
          <SectionHeading
            eyebrow="03 — KARYA TERPILIH"
            title={<>Proyek yang menjadi <span>cerita.</span></>}
            description="Beberapa karya yang saya tampilkan. Pilih tombol pada setiap kartu untuk melihat proyek secara langsung."
          />
          <motion.div
            className="projects-grid"
            variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.16 } } }}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
          >
            {projects.map((project) => (
              <motion.article
                className="project-card"
                key={project.number}
                variants={reveal}
                whileHover={{ y: -8, scale: 1.01 }}
                transition={{ type: "spring", stiffness: 240, damping: 22 }}
              >
                <div className="project-image-wrap">
                  <img src={project.image} alt={`Tampilan proyek ${project.title}`} />
                  <span className="project-number">PROJECT / {project.number}</span>
                  <span className="project-image-hint">PREVIEW</span>
                </div>
                <div className="project-info">
                  <span className="eyebrow">{project.category}</span>
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                  <div className="project-tags">
                    {project.tags.map((tag) => <span key={tag}>{tag}</span>)}
                  </div>
                  <a className="project-link" href={project.link} target="_blank" rel="noreferrer">
                    Lihat Proyek <span></span>
                  </a>
                </div>
              </motion.article>
            ))}
          </motion.div>
        </section>

        <section id="journey" className="section-wrap section-block">
          <SectionHeading
            eyebrow="04 — PERJALANAN"
            title={<>Bertumbuh melalui <span>proses.</span></>}
            description="Setiap tahap adalah kesempatan untuk belajar, mencoba, dan menjadi lebih baik."
          />
          <motion.div
            className="journey-list"
            variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.14 } } }}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
          >
            {journey.map((item) => (
              <motion.article
                className="journey-item"
                key={item.number}
                variants={reveal}
              >
                <span className="journey-number">{item.number}</span>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
                <span className="journey-mark">↗</span>
              </motion.article>
            ))}
          </motion.div>
        </section>

        <section id="contact" className="section-wrap section-block contact-section">
          <SectionHeading
            eyebrow="05 — KONTAK & MEDIA SOSIAL"
            title={<>Mari terhubung dan <span>berkolaborasi.</span></>}
            description="Punya pertanyaan, ide, atau ingin melihat aktivitas saya di platform lain? Temukan saya melalui kanal berikut."
          />

          <motion.div
            className="social-panel"
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.65 }}
          >
            <div className="social-panel-heading">
              <span className="social-heading-mark" />
              <h3>Connect With Me</h3>
            </div>

            <div className="social-grid">
              <a className="social-card social-card-featured" href="mailto:jildazahriaalmumtaz@gmail.com">
                <span className="social-icon social-email">✉</span>
                <span className="social-copy"><strong>Let's Connect</strong><small>jildazahriaalmumtaz@gmail.com</small></span>
                <span className="social-arrow"></span>
              </a>

              <a className="social-card" href="https://www.linkedin.com/in/jilda-zahria-al-mumtaz/?trk=public-profile-join-page" target="_blank" rel="noreferrer">
                <span className="social-icon linkedin">in</span>
                <span className="social-copy"><strong>LinkedIn</strong><small>Jilda Zahria Al Mumtaz</small></span>
                <span className="social-arrow">↗</span>
              </a>
              <a className="social-card" href="https://www.instagram.com/jldrmdhn?hvrq=endwenF1cmhrbmR6" target="_blank" rel="noreferrer">
                <span className="social-icon instagram">◎</span>
                <span className="social-copy"><strong>Instagram</strong><small>@jldrmdhn</small></span>
                <span className="social-arrow">↗</span>
              </a>
              <a className="social-card" href="https://github.com/jem0rrow" target="_blank" rel="noreferrer">
                <span className="social-icon github">⌘</span>
                <span className="social-copy"><strong>GitHub</strong><small>@jem0rrow</small></span>
                <span className="social-arrow">↗</span>
              </a>

            </div>
            <p className="social-footnote">Ganti username dan alamat email dengan akun aktif milikmu.</p>
          </motion.div>
        </section>

        <footer className="site-footer">
          <a className="brand" href="#home">JILDA<span>.</span></a>
          <p>© 2026 Jilda Zahria Al Mumtaz Personal Portofolio.</p>
          <a href="#home">Kembali ke atas </a>
        </footer>
      </main>
    </>
  );
}

export default App;
