import React from 'react';
import './App.css';
import { Github, Linkedin, Mail, ExternalLink, ChevronRight, Layers, Code2, MonitorSmartphone } from 'lucide-react';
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
    <nav className="glass fixed top-4 left-1/2 -translate-x-1/2 z-50 px-4 md:px-6 py-3 rounded-2xl flex items-center gap-2 md:gap-4">
      {items.map((i) => (
        <a key={i.href} href={i.href} className="text-sm md:text-base text-slate-700 hover:text-slate-900 transition">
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
            <div className="inline-flex items-center gap-2 glass rounded-full px-3 py-1 mb-4">
              <span className="w-2 h-2 rounded-full bg-teal-500" />
              <span className="text-xs md:text-sm text-slate-700">Open to opportunities</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-slate-900">
              Your Name
            </h1>
            <p className="mt-4 text-lg md:text-xl text-slate-600">
              Creative Developer crafting elegant, performant web experiences with a focus on modern aesthetics.
            </p>
            <div className="mt-6 flex items-center gap-3">
              <a href="#projects" className="btn-primary">View Work</a>
              <a href="#contact" className="btn-ghost">Contact</a>
            </div>
            <div className="mt-6 flex items-center gap-4 text-slate-500">
              <a href="#" aria-label="Github" className="hover:text-slate-700"><Github size={20} /></a>
              <a href="#" aria-label="LinkedIn" className="hover:text-slate-700"><Linkedin size={20} /></a>
              <a href="#contact" aria-label="Email" className="hover:text-slate-700"><Mail size={20} /></a>
            </div>
          </div>
          <div className="flex justify-center md:justify-end">
            <div className="relative">
              <div className="absolute inset-0 rounded-full bg-gradient-to-br from-teal-200/40 to-purple-200/50 blur-2xl" />
              <img src="/portrait.jpg" alt="Portrait" className="relative w-56 h-56 md:w-72 md:h-72 rounded-full object-cover portrait-shadow" />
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
          <Layers className="text-teal-600" />
          <h3 className="mt-3 font-semibold text-slate-900">About Me</h3>
          <p className="mt-2 text-slate-600">I build delightful digital products with a balance of design and engineering.</p>
        </div>
        <div className="card">
          <Code2 className="text-purple-600" />
          <h3 className="mt-3 font-semibold text-slate-900">What I Do</h3>
          <p className="mt-2 text-slate-600">Full‑stack development, design systems, and rapid prototyping.</p>
        </div>
        <div className="card">
          <MonitorSmartphone className="text-teal-600" />
          <h3 className="mt-3 font-semibold text-slate-900">Approach</h3>
          <p className="mt-2 text-slate-600">Minimal, elegant, and user‑centric with pastel accents and soft shadows.</p>
        </div>
      </div>
    </section>
  );
}

function Skills() {
  const skills = ['React', 'Tailwind', 'FastAPI', 'MongoDB', 'TypeScript', 'Next.js', 'Node', 'Design Systems'];
  return (
    <section id="skills" className="section">
      <h2 className="text-2xl md:text-3xl font-bold text-slate-900">Skills</h2>
      <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-4 mt-6">
        {skills.map(s => (
          <div key={s} className="card flex items-center justify-between">
            <span className="font-medium">{s}</span>
            <ChevronRight className="text-slate-400" size={18} />
          </div>
        ))}
      </div>
    </section>
  );
}

function Projects() {
  const projects = [
    { title: 'Project Alpha', desc: 'Elegant UI kit with glassmorphism and pastel gradients.', link: '#'},
    { title: 'Beta Studio', desc: 'Responsive landing pages with modern transitions.', link: '#'},
    { title: 'Gamma AI', desc: 'Full‑stack app with FastAPI and MongoDB.', link: '#'},
  ];
  return (
    <section id="projects" className="section">
      <h2 className="text-2xl md:text-3xl font-bold text-slate-900">Projects</h2>
      <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6 mt-6">
        {projects.map(p => (
          <a key={p.title} href={p.link} className="card group">
            <div className="h-36 rounded-xl bg-gradient-to-br from-teal-200 to-purple-200" />
            <h3 className="mt-4 font-semibold text-slate-900 group-hover:underline">{p.title}</h3>
            <p className="text-slate-600 text-sm mt-1">{p.desc}</p>
            <div className="mt-3 inline-flex items-center gap-1 text-teal-700">
              <span>View</span>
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
      <h2 className="text-2xl md:text-3xl font-bold text-slate-900">Contact</h2>
      <form onSubmit={submit} className="grid md:grid-cols-2 gap-4 mt-6">
        <input required name="name" value={form.name} onChange={handleChange} placeholder="Your name" className="card" />
        <input required type="email" name="email" value={form.email} onChange={handleChange} placeholder="Email address" className="card" />
        <input required name="subject" value={form.subject} onChange={handleChange} placeholder="Subject" className="md:col-span-2 card" />
        <textarea required rows={6} name="message" value={form.message} onChange={handleChange} placeholder="Message" className="md:col-span-2 card" />
        <div className="md:col-span-2 flex items-center gap-3">
          <button disabled={loading} className="btn-primary">{loading ? 'Sending...' : 'Send Message'}</button>
          {result && (
            <span className={result.ok ? 'text-teal-700' : 'text-red-600'}>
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
    <footer className="section pt-10 pb-14 text-center text-slate-500">
      <div className="flex items-center justify-center gap-5">
        <a href="#" aria-label="Github" className="hover:text-slate-700"><Github size={20} /></a>
        <a href="#" aria-label="LinkedIn" className="hover:text-slate-700"><Linkedin size={20} /></a>
        <a href="#contact" aria-label="Email" className="hover:text-slate-700"><Mail size={20} /></a>
      </div>
      <p className="mt-4 text-xs">© {new Date().getFullYear()} Your Name. All rights reserved.</p>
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