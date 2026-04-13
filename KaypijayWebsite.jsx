import { motion } from "framer-motion";
import { useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export default function KaypijayWebsite() {
  const [activePage, setActivePage] = useState("home");

  const pages = useMemo(
    () => [
      { key: "home", label: "Home" },
      { key: "about", label: "About" },
      { key: "services", label: "Services" },
      { key: "academy", label: "Academy" },
      { key: "booking", label: "Exam Booking" },
      { key: "studyabroad", label: "Study Abroad" },
      { key: "contact", label: "Contact" },
    ],
    []
  );

  const primaryNav = ["Credentialing", "Training & Events", "Resources", "Partnerships"];

  const services = [
    {
      title: "International Certification Exams",
      description:
        "Secure computer-based testing for globally recognised certifications delivered in a compliance-focused environment.",
      points: ["Pearson VUE", "PSI Services", "Kryterion", "LanguageCert"],
    },
    {
      title: "Certification Training",
      description:
        "Preparation classes for in-demand certifications across cybersecurity, IT audit, cloud, networking, and project management.",
      points: ["Cybersecurity", "IT Audit", "Cloud", "Project Management"],
    },
    {
      title: "Data Analytics Academy",
      description:
        "Hands-on learning for career-ready digital skills and professional analytics certifications.",
      points: ["Excel", "SQL", "Power BI", "Python", "Tableau", "Git & GitHub"],
    },
    {
      title: "IELTS Training & Registration",
      description:
        "Preparation, mock exams, coaching, and registration support for academic and migration candidates.",
      points: ["Writing coaching", "Speaking prep", "Mock tests", "Registration support"],
    },
    {
      title: "Study Abroad Advisory",
      description:
        "Admissions, scholarship, document review, and visa guidance for students targeting international opportunities.",
      points: ["UK", "Canada", "USA", "Australia", "Ireland"],
    },
    {
      title: "Career & Placement Support",
      description:
        "Career counselling, CV support, internship guidance, and placement pathways for global career growth.",
      points: ["Career planning", "CV support", "Internships", "Work placement"],
    },
  ];

  const stats = [
    { value: "5,000+", label: "Projected annual client interactions" },
    { value: "20+", label: "Certification pathways supported" },
    { value: "12", label: "Initial operational team" },
    { value: "North Central", label: "Regional market focus" },
  ];

  const certifications = [
    "CISA",
    "CISSP",
    "Security+",
    "AWS Solutions Architect",
    "Azure Fundamentals",
    "CCNA",
    "PMP",
    "CISM",
    "Power BI Data Analyst",
    "Google Data Analytics",
    "Tableau Data Analyst",
    "IBM Data Analyst",
  ];

  const academyTracks = [
    "Excel for Data Analytics",
    "SQL for Data Analysis",
    "Power BI",
    "Python for Data Analytics",
    "Tableau",
    "Git & GitHub",
    "Machine Learning Fundamentals",
  ];

  const examPartners = ["Pearson VUE", "PSI Services", "Kryterion", "LanguageCert"];
  const countries = ["United Kingdom", "Canada", "United States", "Australia", "Ireland"];
  const trafficDrivers = [
    "Local exam registrations",
    "International certification exams",
    "IELTS training and registration",
    "Data analytics and digital skills training",
  ];

  const testimonials = [
    {
      name: "Prospective Candidate",
      role: "Certification Student",
      text: "Kaypijay feels like the kind of centre that does more than book exams. It guides candidates from preparation to real career direction.",
    },
    {
      name: "Corporate Learning Partner",
      role: "Training Sponsor",
      text: "The integrated model of exams, analytics training, and advisory services makes this platform attractive for institutional partnerships.",
    },
    {
      name: "Study Abroad Client",
      role: "Graduate Applicant",
      text: "It brings training, IELTS support, and admissions guidance together in one place, which makes the process easier to navigate.",
    },
  ];

  const partnerLogos = ["Pearson VUE", "PSI", "Kryterion", "LanguageCert", "Microsoft", "Google"];
  const socialLinks = ["LinkedIn", "Instagram", "Facebook", "WhatsApp"];
  const insights = [
    "Professional certification pathways",
    "Digital skills and analytics training",
    "IELTS and global mobility support",
    "Career guidance and placement services",
  ];

  const SectionHeader = ({ eyebrow, title, text }) => (
    <div className="max-w-3xl">
      <p className="text-xs font-bold uppercase tracking-[0.24em] text-sky-700">{eyebrow}</p>
      <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">{title}</h2>
      {text ? <p className="mt-4 text-slate-600">{text}</p> : null}
    </div>
  );

  const Shell = ({ children }) => (
    <div className="min-h-screen bg-white text-slate-900">
      <div className="border-b border-slate-200 bg-slate-50">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-6 py-2 text-xs text-slate-600 lg:px-8">
          <div className="flex flex-wrap items-center gap-4">
            {primaryNav.map((item) => (
              <span key={item} className="font-medium uppercase tracking-[0.18em]">{item}</span>
            ))}
          </div>
          <div className="flex items-center gap-4">
            <span>info@kaypijay.com</span>
            <span>+2347068109775</span>
          </div>
        </div>
      </div>

      <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-6 py-5 lg:px-8">
          <button onClick={() => setActivePage("home")} className="text-left">
            <div className="text-2xl font-bold tracking-tight text-[#1d2d5c]">KAYPIJAY</div>
            <div className="text-[11px] uppercase tracking-[0.28em] text-sky-700">Certification & Testing Centre</div>
          </button>

          <nav className="flex flex-wrap items-center gap-1 md:gap-2">
            {pages.map((page) => {
              const active = activePage === page.key;
              return (
                <button
                  key={page.key}
                  onClick={() => setActivePage(page.key)}
                  className={`rounded-md px-4 py-2 text-sm font-medium transition ${
                    active ? "bg-sky-50 text-sky-800" : "text-slate-700 hover:bg-slate-100"
                  }`}
                >
                  {page.label}
                </button>
              );
            })}
          </nav>

          <div className="flex items-center gap-3">
            <Button
              variant="outline"
              className="rounded-md border-slate-300 text-slate-800 hover:bg-slate-50"
              onClick={() => setActivePage("booking")}
            >
              Book Exam
            </Button>
            <Button className="rounded-md bg-[#0f69a0] text-white hover:bg-[#0c5a88]" onClick={() => setActivePage("contact")}>
              Contact Us
            </Button>
          </div>
        </div>
      </header>

      {children}

      <footer className="mt-16 border-t border-slate-200 bg-[#1d2d5c] text-white">
        <div className="mx-auto max-w-7xl px-6 py-12 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-[1.25fr_1fr_1fr_1fr]">
            <div>
              <div className="text-xl font-semibold">KAYPIJAY International Certification & Testing Centre</div>
              <p className="mt-4 max-w-md text-sm leading-7 text-slate-200">
                A professional hub for certification exams, digital skills training, IELTS support, study abroad advisory, and career development services.
              </p>
            </div>

            <div>
              <div className="text-sm font-semibold uppercase tracking-[0.18em] text-sky-200">Explore</div>
              <div className="mt-4 flex flex-col gap-3 text-sm text-slate-200">
                {pages.map((page) => (
                  <button key={page.key} onClick={() => setActivePage(page.key)} className="text-left hover:text-white">
                    {page.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <div className="text-sm font-semibold uppercase tracking-[0.18em] text-sky-200">Programs</div>
              <div className="mt-4 flex flex-col gap-3 text-sm text-slate-200">
                <span>Certification Exams</span>
                <span>Training Academy</span>
                <span>IELTS Support</span>
                <span>Study Abroad Advisory</span>
              </div>
            </div>

            <div>
              <div className="text-sm font-semibold uppercase tracking-[0.18em] text-sky-200">Contact</div>
              <div className="mt-4 space-y-3 text-sm text-slate-200">
                <div><span className="font-semibold text-white">Email:</span> info@kaypijay.com</div>
                <div><span className="font-semibold text-white">Phone:</span> +2347068109775, +2348064472746</div>
                <div><span className="font-semibold text-white">Location:</span> Ilorin, Kwara State, Nigeria</div>
              </div>
              <div className="mt-5 flex flex-wrap gap-2">
                {socialLinks.map((item) => (
                  <span key={item} className="rounded-full border border-white/15 px-3 py-1 text-xs text-slate-200">
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-10 border-t border-white/10 pt-6 text-sm text-slate-300 md:flex md:items-center md:justify-between">
            <p>© 2026 KAYPIJAY International Certification & Testing Centre. All rights reserved.</p>
            <p>Location: Ilorin, Kwara State, Nigeria</p>
          </div>
        </div>
      </footer>
    </div>
  );

  const HomePage = () => (
    <>
      <section className="border-b border-slate-200 bg-gradient-to-r from-[#1d2d5c] via-[#0f69a0] to-[#00a4e4] text-white">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 py-16 lg:grid-cols-[1.2fr_.8fr] lg:px-8 lg:py-20">
          <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-sky-100">Empowering careers. Expanding opportunity.</p>
            <h1 className="mt-4 max-w-4xl text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">
              One trusted platform for certification exams, skills development, and global career pathways.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-sky-50/95">
              KAYPIJAY supports students, graduates, professionals, and institutions through international exam delivery, digital skills training, IELTS support, study abroad advisory, and career development services.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Button className="rounded-md bg-white text-[#1d2d5c] hover:bg-slate-100" size="lg" onClick={() => setActivePage("services")}>
                Explore Services
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="rounded-md border-white bg-transparent text-white hover:bg-white/10"
                onClick={() => setActivePage("academy")}
              >
                View Programs
              </Button>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.65 }}>
            <div className="rounded-xl border border-white/15 bg-white/10 p-6 backdrop-blur-sm">
              <div className="text-sm font-semibold uppercase tracking-[0.18em] text-sky-100">Why KAYPIJAY</div>
              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                {stats.map((stat) => (
                  <div key={stat.label} className="rounded-lg bg-white/10 p-4">
                    <div className="text-2xl font-bold">{stat.value}</div>
                    <div className="mt-1 text-sm text-sky-100">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-6 py-14 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-[1fr_1.1fr]">
            <div>
              <SectionHeader
                eyebrow="Professional pathways"
                title="Built as a complete candidate ecosystem"
                text="The model attracts clients through exams and registrations, then grows value through training, advisory, migration, and career support."
              />
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {trafficDrivers.map((item) => (
                <div key={item} className="rounded-lg border border-slate-200 bg-slate-50 p-5 text-sm font-medium text-slate-700">
                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-slate-200 bg-slate-50">
        <div className="mx-auto max-w-7xl px-6 py-14 lg:px-8">
          <SectionHeader
            eyebrow="Trusted pathways"
            title="Aligned to recognised exam, training, and skills ecosystems"
            text="The platform is positioned to support both individual candidates and institutional partners across multiple development tracks."
          />
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
            {partnerLogos.map((item) => (
              <div key={item} className="rounded-lg border border-slate-200 bg-white p-5 text-center text-sm font-semibold text-slate-700 shadow-sm">
                {item}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-6 py-14 lg:px-8">
          <SectionHeader
            eyebrow="Insights and opportunity"
            title="What candidates can unlock through the platform"
            text="KAYPIJAY is designed to support learning, certification, international mobility, and long-term professional growth."
          />
          <div className="mt-10 grid gap-6 lg:grid-cols-[1fr_1fr]">
            <Card className="rounded-xl border-slate-200 shadow-sm">
              <CardContent className="p-8">
                <div className="text-sm font-semibold uppercase tracking-[0.18em] text-sky-700">Key focus areas</div>
                <div className="mt-6 space-y-4">
                  {insights.map((item) => (
                    <div key={item} className="border-b border-slate-200 pb-4 text-slate-700 last:border-b-0 last:pb-0">
                      {item}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
            <Card className="rounded-xl border-slate-200 shadow-sm">
              <CardContent className="p-8">
                <div className="text-sm font-semibold uppercase tracking-[0.18em] text-sky-700">Candidate perspective</div>
                <div className="mt-6 space-y-5">
                  {testimonials.slice(0, 2).map((item) => (
                    <div key={item.name + item.role}>
                      <p className="leading-7 text-slate-600">“{item.text}”</p>
                      <div className="mt-3 text-sm font-semibold text-slate-900">{item.name}</div>
                      <div className="text-sm text-slate-500">{item.role}</div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </>
  );

  const AboutPage = () => (
    <section className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
      <SectionHeader
        eyebrow="About KAYPIJAY"
        title="Built to expand access to professional growth in Ilorin and beyond"
        text="KAYPIJAY International Certification & Testing Centre is designed as a premium education and professional development hub serving North Central Nigeria."
      />
      <div className="mt-10 grid gap-8 lg:grid-cols-[1.1fr_.9fr]">
        <div className="space-y-5 text-slate-600">
          <p>
            The business combines international certification exams, certification training, data analytics education, IELTS support, study abroad advisory, local examination registration, and career support within one integrated model.
          </p>
          <p>
            This structure allows the centre to serve multiple customer segments while building long-term client value through connected services. A candidate can start with one need and progress into broader development and international opportunity.
          </p>
          <p>
            The Ilorin location supports access for candidates in Kwara and neighbouring states, particularly around major universities and regional talent pools.
          </p>
        </div>
        <div className="grid gap-4">
          {[
            "Vision: To become West Africa’s leading certification, data analytics training, and international career development centre.",
            "Mission: To provide world-class professional certification exams, training programs, and global education services in a secure, technology-enabled environment.",
            "Regional focus: Kwara, Kogi, Osun, Oyo, and Niger.",
            "Target market: Students, graduates, working professionals, institutions, and career switchers.",
          ].map((item) => (
            <div key={item} className="rounded-lg border border-slate-200 bg-slate-50 p-5 text-slate-700">
              {item}
            </div>
          ))}
        </div>
      </div>
    </section>
  );

  const ServicesPage = () => (
    <section className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
      <SectionHeader
        eyebrow="Services"
        title="Designed for registration, testing, training, and advancement"
        text="Each service works independently and also feeds into a larger client journey across skills, certification, education, and employment."
      />
      <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {services.map((service) => (
          <Card key={service.title} className="rounded-xl border-slate-200 shadow-sm">
            <CardContent className="p-6">
              <h3 className="text-xl font-semibold text-slate-900">{service.title}</h3>
              <p className="mt-3 text-sm leading-7 text-slate-600">{service.description}</p>
              <div className="mt-5 flex flex-wrap gap-2">
                {service.points.map((point) => (
                  <span key={point} className="rounded-full bg-sky-50 px-3 py-1 text-xs font-medium text-sky-800">
                    {point}
                  </span>
                ))}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );

  const AcademyPage = () => (
    <section className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
      <SectionHeader
        eyebrow="Academy"
        title="Practical training for analytics, certification readiness, and employability"
        text="The academy is positioned as a strong revenue driver and a core differentiator for the business."
      />
      <div className="mt-10 grid gap-8 lg:grid-cols-[1.05fr_.95fr]">
        <Card className="rounded-xl border-slate-200 shadow-sm">
          <CardContent className="p-8">
            <h3 className="text-2xl font-semibold text-slate-900">Training tracks</h3>
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {academyTracks.map((track) => (
                <div key={track} className="rounded-lg border border-slate-200 bg-slate-50 p-4 text-slate-700">
                  {track}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
        <Card className="rounded-xl border-slate-200 bg-[#f4f8fb] shadow-sm">
          <CardContent className="p-8">
            <h3 className="text-2xl font-semibold text-slate-900">Certification pathways</h3>
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {certifications.map((item) => (
                <div key={item} className="rounded-lg border border-slate-200 bg-white p-3 text-sm text-slate-700">
                  {item}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );

  const BookingPage = () => (
    <section className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
      <SectionHeader
        eyebrow="Exam booking"
        title="A professional front door for exam registration and candidate onboarding"
        text="This page is designed to help candidates understand the exam process and submit booking enquiries quickly."
      />
      <div className="mt-10 grid gap-8 lg:grid-cols-2">
        <Card className="rounded-xl border-slate-200 shadow-sm">
          <CardContent className="p-8">
            <h3 className="text-2xl font-semibold text-slate-900">Exam partners</h3>
            <div className="mt-6 flex flex-wrap gap-3">
              {examPartners.map((partner) => (
                <span key={partner} className="rounded-full bg-sky-50 px-4 py-2 text-sm font-medium text-sky-800">
                  {partner}
                </span>
              ))}
            </div>
            <div className="mt-8 space-y-4 text-slate-600">
              <p>1. Submit your certification interest or exam need.</p>
              <p>2. Receive guidance on scheduling, requirements, and preparation.</p>
              <p>3. Complete registration support and onboarding.</p>
              <p>4. Sit your exam in a secure, professionally managed environment.</p>
            </div>
          </CardContent>
        </Card>
        <Card className="rounded-xl border-slate-200 shadow-sm">
          <CardContent className="p-8">
            <h3 className="text-2xl font-semibold text-slate-900">Exam enquiry form</h3>
            <div className="mt-6 grid gap-4">
              <input className="w-full rounded-md border border-slate-300 bg-white px-4 py-3 text-slate-900 outline-none placeholder:text-slate-400" placeholder="Full name" />
              <input className="w-full rounded-md border border-slate-300 bg-white px-4 py-3 text-slate-900 outline-none placeholder:text-slate-400" placeholder="Email address" />
              <input className="w-full rounded-md border border-slate-300 bg-white px-4 py-3 text-slate-900 outline-none placeholder:text-slate-400" placeholder="Certification or exam of interest" />
              <select className="w-full rounded-md border border-slate-300 bg-white px-4 py-3 text-slate-900 outline-none">
                <option>Preferred provider</option>
                <option>Pearson VUE</option>
                <option>PSI Services</option>
                <option>Kryterion</option>
                <option>LanguageCert</option>
              </select>
              <textarea rows={4} className="w-full rounded-md border border-slate-300 bg-white px-4 py-3 text-slate-900 outline-none placeholder:text-slate-400" placeholder="Additional details" />
              <Button className="rounded-md bg-[#0f69a0] text-white hover:bg-[#0c5a88]">Submit Booking Enquiry</Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );

  const StudyAbroadPage = () => (
    <section className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
      <SectionHeader
        eyebrow="Study abroad"
        title="Admissions and visa support built around candidate readiness"
        text="This page positions the centre as a trusted guide for students and professionals pursuing international education opportunities."
      />
      <div className="mt-10 grid gap-8 lg:grid-cols-2">
        <Card className="rounded-xl border-slate-200 shadow-sm">
          <CardContent className="p-8">
            <h3 className="text-2xl font-semibold text-slate-900">What we support</h3>
            <div className="mt-6 grid gap-4 text-slate-600">
              {[
                "University admission processing",
                "Scholarship advisory",
                "Documentation review and support",
                "Visa application guidance",
                "IELTS readiness and registration assistance",
              ].map((item) => (
                <div key={item} className="rounded-lg border border-slate-200 bg-slate-50 p-4">{item}</div>
              ))}
            </div>
          </CardContent>
        </Card>
        <Card className="rounded-xl border-slate-200 bg-[#f4f8fb] shadow-sm">
          <CardContent className="p-8">
            <h3 className="text-2xl font-semibold text-slate-900">Popular destinations</h3>
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {countries.map((country) => (
                <div key={country} className="rounded-lg border border-slate-200 bg-white p-4 text-slate-700">
                  {country}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );

  const ContactPage = () => (
    <section className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
      <div className="grid gap-8 rounded-xl border border-slate-200 bg-white shadow-sm lg:grid-cols-2">
        <div className="bg-[#f4f8fb] p-8 lg:p-12">
          <p className="text-xs font-bold uppercase tracking-[0.24em] text-sky-700">Contact us</p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">Speak with the KAYPIJAY team</h2>
          <p className="mt-4 max-w-xl text-slate-600">
            Reach out for exam booking, training enrolment, IELTS support, study abroad guidance, or partnership opportunities.
          </p>
          <div className="mt-8 space-y-4 text-slate-700">
            <div><span className="font-semibold text-slate-900">Location:</span> Ilorin, Kwara State, Nigeria</div>
            <div><span className="font-semibold text-slate-900">Email:</span> info@kaypijay.com</div>
            <div><span className="font-semibold text-slate-900">Phone:</span> +2347068109775, +2348064472746</div>
          </div>
        </div>
        <div className="p-8 lg:p-12">
          <div className="grid gap-4">
            <input className="w-full rounded-md border border-slate-300 bg-white px-4 py-3 text-slate-900 outline-none placeholder:text-slate-400" placeholder="Full name" />
            <input className="w-full rounded-md border border-slate-300 bg-white px-4 py-3 text-slate-900 outline-none placeholder:text-slate-400" placeholder="Email address" />
            <select className="w-full rounded-md border border-slate-300 bg-white px-4 py-3 text-slate-900 outline-none">
              <option>Service of interest</option>
              <option>Certification Exams</option>
              <option>Training Academy</option>
              <option>IELTS Support</option>
              <option>Study Abroad Advisory</option>
              <option>Career Support</option>
            </select>
            <textarea rows={5} className="w-full rounded-md border border-slate-300 bg-white px-4 py-3 text-slate-900 outline-none placeholder:text-slate-400" placeholder="Tell us how we can help" />
            <Button className="rounded-md bg-[#0f69a0] text-white hover:bg-[#0c5a88]">Send Enquiry</Button>
          </div>
        </div>
      </div>
    </section>
  );

  const pageContent = {
    home: <HomePage />,
    about: <AboutPage />,
    services: <ServicesPage />,
    academy: <AcademyPage />,
    booking: <BookingPage />,
    studyabroad: <StudyAbroadPage />,
    contact: <ContactPage />,
  };

  return <Shell>{pageContent[activePage]}</Shell>;
}
