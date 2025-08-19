import React from 'react';
import './App.css';
import { Github, Linkedin, Mail, ExternalLink, ChevronRight, Layers, Code2, MonitorSmartphone, Globe, MapPin, Phone } from 'lucide-react';
import axios from 'axios';

const BACKEND = process.env.REACT_APP_BACKEND_URL || '';

function Nav() {
  const items = [
    { href: '#about', label: 'About' },
    { href: '#skills', label: 'Skills' },
    { href: '#projects', label: 'Projects' },
    { href: '#contact', label: 'Contact' },
  ];
  return (
    <nav className="glass fixed top-4 left-1/2 -translate-x-1/2 z-50 px-4 md:px-6 py-3 rounded-2xl flex items-center gap-3 md:gap-5">
      {items.map((i) => (
        <a key={i.href} href={i.href} className="text-sm md:text-base text-slate-300 hover:text-white transition">
          {i.label}
        </a>
      ))}
    </nav>
  );
}

function Hero() {
  return (
    <header className="relative hero-gradient overflow-hidden">
      <div className="section pt-28 md:pt-36">
        <div className="grid md:grid-cols-2 gap-10 items-center">
          <div>
            <div className="badge mb-4">
              <span className="w-2 h-2 rounded-full bg-teal-400 shadow-[0_0_0_4px_rgba(45,212,191,0.25)]" />
              <span className="text-xs md:text-sm text-slate-300">Open to opportunities</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-white">
              DHRUV GORAI
            </h1>
            <p className="mt-2 text-lg md:text-xl text-slate-300">B.Tech 4th year | Developer | Student</p>
            <p className="mt-4 text-slate-300/90 max-w-xl">
              Results-oriented Computer Science and Engineering student with self-developed Frontend expertise and a commitment to building innovative, user-centric digital solutions.
            </p>
            <div className="mt-6 flex items-center gap-3">
              <a href="#projects" className="btn-primary">View Work</a>
              <a href="#contact" className="btn-ghost">Contact</a>
            </div>
            <div className="mt-6 flex items-center gap-4 text-slate-400">
              <a href="https://github.com/" target="_blank" rel="noreferrer" aria-label="Github" className="hover:text-white"><Github size={20} /></a>
              <a href="https://linkedin.com/" target="_blank" rel="noreferrer" aria-label="LinkedIn" className="hover:text-white"><Linkedin size={20} /></a>
              <a href="https://Dhruvgorai.dev" target="_blank" rel="noreferrer" aria-label="Website" className="hover:text-white"><Globe size={20} /></a>
            </div>
            <div className="mt-6 flex flex-wrap items-center gap-4 text-slate-300/90">
              <span className="inline-flex items-center gap-2"><Mail size={16} /> Dhruvgorai2004@gmail.com</span>
              <span className="inline-flex items-center gap-2"><Mail size={16} /> 22052551@kiit.ac.in</span>
              <span className="inline-flex items-center gap-2"><Phone size={16} /> +91 7904836593</span>
              <span className="inline-flex items-center gap-2"><MapPin size={16} /> Bhubaneswar, Odisha - 751024, India</span>
            </div>
          </div>
          <div className="flex justify-center md:justify-end">
            <div className="relative">
              <div className="absolute inset-0 rounded-full bg-teal-400/20 blur-2xl" />
              {/* Placeholder avatar (user will upload their own later) */}
              <div className="relative w-56 h-56 md:w-72 md:h-72 rounded-full portrait-shadow avatar-circle grid place-items-center select-none">
                <span className="text-5xl md:text-6xl font-bold text-white/90">DG</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}

function About() {
  return (
    <section id="about" className="section">
      <div className="grid md:grid-cols-3 gap-6">
        <div className="card">
          <Layers className="text-teal-400" />
          <h3 className="mt-3 font-semibold text-white">About Me</h3>
          <p className="mt-2 text-slate-300">I build delightful digital products with a balance of design and engineering.</p>
        </div>
        <div className="card">
          <Code2 className="text-purple-400" />
          <h3 className="mt-3 font-semibold text-white">What I Do</h3>
          <p className="mt-2 text-slate-300">Full‑stack development, design systems, and rapid prototyping.</p>
        </div>
        <div className="card">
          <MonitorSmartphone className="text-teal-400" />
          <h3 className="mt-3 font-semibold text-white">Approach</h3>
          <p className="mt-2 text-slate-300">Minimal, elegant, and user‑centric with pastel accents and soft shadows.</p>
        </div>
      </div>
    </section>
  );
}

function Skills() {
  const skills = [
    'C', 'C++', 'Java', 'Python', 'HTML/CSS', 'JavaScript',
    'Next.js (React.js)', 'MongoDB', 'MySQL',
    'Git', 'GitHub', 'VSCode', 'Netlify', 'DigitalOcean', 'Vercel',
    'Linux', 'SAP', 'English', 'Hindi', 'Bengali'
  ];
  return (
    <section id="skills" className="section">
      <h2 className="text-2xl md:text-3xl font-bold text-white">Skills</h2>
      <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-4 mt-6">
        {skills.map(s => (
          <div key={s} className="card flex items-center justify-between">
            <span className="font-medium text-slate-100">{s}</span>
            <ChevronRight className="text-slate-400" size={18} />
          </div>
        ))}
      </div>
    </section>
  );
}

function Projects() {
  const projects = [
    {
      title: 'Dishrated – Food Truck & Local Vendor Tracker',
      desc: 'Full-stack app (React, Node, MongoDB) connecting local food vendors with customers; reviews, JWT auth, OpenStreetMap integration.',
      bullets: [
        'Increased vendor-customer interactions by 40% with real-time reviews',
        'Improved search efficiency by 50% using dynamic map & optimized APIs',
      ],
      link: '#'
    },
    {
      title: 'AI‑Image Generator',
      desc: 'Responsive front-end using HTML/CSS/JS integrating an AI API to generate images from prompts.',
      bullets: [
        'Managed async API calls and dynamic DOM rendering for smooth UX',
        'Modern, cross‑browser compatible UI',
      ],
      link: '#'
    },
    {
      title: 'Surface Garbage Collector – Remote‑Controlled',
      desc: 'ESP32-based surface waste collector with web dashboard for control & telemetry; future ML-based autonomy.',
      bullets: [
        'Stable remote navigation and 20% energy efficiency gain',
        'Scalable components with CAD prototyping and documentation',
      ],
      link: '#'
    },
  ];
  return (
    <section id="projects" className="section">
      <h2 className="text-2xl md:text-3xl font-bold text-white">Projects</h2>
      <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6 mt-6">
        {projects.map(p => (
          <a key={p.title} href={p.link} className="card group">
            <div className="h-36 rounded-xl bg-gradient-to-br from-teal-500/30 to-purple-500/30" />
            <h3 className="mt-4 font-semibold text-white group-hover:underline">{p.title}</h3>
            <p className="text-slate-300 text-sm mt-1">{p.desc}</p>
            <ul className="mt-3 list-disc list-inside text-slate-400 text-sm space-y-1">
              {p.bullets.map((b, idx) => <li key={idx}>{b}</li>)}
            </ul>
            <div className="mt-3 inline-flex items-center gap-1 text-teal-300">
              <span>Details</span>
              <ExternalLink size={16} />
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}

function Contact() {
  const [form, setForm] = React.useState({ name: '', email: '', subject: '', message: '' });
  const [loading, setLoading] = React.useState(false);
  const [result, setResult] = React.useState(null);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setResult(null);
    try {
      const url = `${BACKEND}/contact`.replace('//contact','/contact');
      const { data } = await axios.post(url, form);
      setResult({ ok: true, data });
      setForm({ name: '', email: '', subject: '', message: '' });
    } catch (err) {
      setResult({ ok: false, error: err.response?.data?.detail || 'Failed to send message' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="section">
      <h2 className="text-2xl md:text-3xl font-bold text-white">Contact</h2>
      <form onSubmit={submit} className="grid md:grid-cols-2 gap-4 mt-6">
        <input required name="name" value={form.name} onChange={handleChange} placeholder="Your name" className="input-dark" />
        <input required type="email" name="email" value={form.email} onChange={handleChange} placeholder="Email address" className="input-dark" />
        <input required name="subject" value={form.subject} onChange={handleChange} placeholder="Subject" className="md:col-span-2 input-dark" />
        <textarea required rows={6} name="message" value={form.message} onChange={handleChange} placeholder="Message" className="md:col-span-2 input-dark" />
        <div className="md:col-span-2 flex items-center gap-3">
          <button disabled={loading} className="btn-primary">{loading ? 'Sending...' : 'Send Message'}</button>
          {result && (
            <span className={result.ok ? 'text-teal-300' : 'text-red-400'}>
              {result.ok ? 'Sent! I will get back to you soon.' : result.error}
            </span>
          )}
        </div>
      </form>
    </section>
  );
}

function Footer() {
  return (
    <footer className="section pt-10 pb-14 text-center text-slate-400">
      <div className="flex items-center justify-center gap-5">
        <a href="https://github.com/" target="_blank" rel="noreferrer" aria-label="Github" className="hover:text-white"><Github size={20} /></a>
        <a href="https://linkedin.com/" target="_blank" rel="noreferrer" aria-label="LinkedIn" className="hover:text-white"><Linkedin size={20} /></a>
        <a href="https://Dhruvgorai.dev" target="_blank" rel="noreferrer" aria-label="Website" className="hover:text-white"><Globe size={20} /></a>
      </div>
      <p className="mt-4 text-xs">© {new Date().getFullYear()} Dhruv Gorai. All rights reserved.</p>
    </footer>
  );
}

export default function App() {
  return (
    <div>
      <Nav />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Contact />
      <Footer />
    </div>
  );
}