import { useState } from "react";
import { ArrowRight, ArrowUpRight, BookOpen, Brain, MessageSquare, Menu, X, Feather, AudioLines } from "lucide-react";
import { Brand } from "../components/common/Brand";
import { Button } from "../components/ui/button";

const features = [
  { icon: MessageSquare, title: "Let your thoughts unfold.", text: "A space to ask questions, work through ideas, and pick up a conversation right where you left it." },
  { icon: Brain, title: "Keep the context that matters.", text: "Memora extracts useful details from your conversations, bringing relevant memories into future responses." },
  { icon: BookOpen, title: "Make your memory your own.", text: "Revisit your conversations and review saved memories. Remove a detail whenever it no longer belongs." },
];

export function Landing({ user, setView }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const enter = () => setView(user ? "dashboard" : "auth");
  return (
    <div className="notebook-landing">
      <a href="#main-content" className="skip-link">Skip to content</a>
      <nav className="notebook-nav" aria-label="Main navigation">
        <Brand onClick={() => setView("landing")} />
        <div className="desktop-links"><a href="#features">Why Memora</a><a href="https://github.com/Debajyoti-3/memora-ai#readme" target="_blank" rel="noreferrer">Resources <ArrowUpRight size={13} /></a><a href="https://github.com/Debajyoti-3/memora-ai" target="_blank" rel="noreferrer">GitHub</a></div>
        <div className="flex items-center gap-2"><Button variant="ghost" className="nav-signin" onClick={enter}>{user ? "Your notebook" : "Sign in"}</Button><Button onClick={enter}>{user ? "Open Memora" : "Get started"}<ArrowUpRight /></Button><Button variant="ghost" size="icon" className="mobile-menu-toggle" aria-label={menuOpen ? "Close navigation" : "Open navigation"} aria-expanded={menuOpen} aria-controls="mobile-navigation" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</Button></div>
        {menuOpen && <div id="mobile-navigation" className="mobile-navigation"><a href="#features" onClick={() => setMenuOpen(false)}>Why Memora</a><a href="https://github.com/Debajyoti-3/memora-ai#readme">Resources</a><a href="https://github.com/Debajyoti-3/memora-ai">GitHub</a><button onClick={enter}>{user ? "Your notebook" : "Sign in"}</button></div>}
      </nav>
      <main id="main-content">
        <section className="notebook-hero">
          <p className="eyebrow"><span /> A SPACE FOR YOUR THOUGHTS</p>
          <h1>A little more room for<br />everything you <span className="hand-underlined">remember.<svg viewBox="0 0 420 24" preserveAspectRatio="none" aria-hidden="true"><path d="M5 16 Q180 1 411 11 M22 22 Q220 9 393 17" /></svg></span></h1>
          <p className="hero-description">Your ideas, your context, your train of thought.<br className="desktop-break" /> A thoughtful AI companion that carries the conversation forward.</p>
          <Button size="lg" onClick={enter}>{user ? "Return to your notebook" : "Start a conversation"}<ArrowRight /></Button>
          <p className="hero-footnote">A fresh page. A little possibility.</p>
        </section>
        <section className="notebook-preview-section" aria-label="How Memora works">
          <div className="margin-note">Good thoughts deserve<br />a place to stay.<svg width="65" height="45" viewBox="0 0 65 45" fill="none" aria-hidden="true"><path d="M4 4C9 28 35 34 58 30m-11-9 12 9-12 10" stroke="currentColor" strokeWidth="1.5" /></svg></div>
          <div className="paper-preview">
            <div className="preview-spine"><Feather size={22} /><span>THE MEMORA NOTEBOOK</span><span className="preview-edition">A little look inside</span></div>
            <div className="preview-body">
              <div className="preview-intro"><p className="eyebrow">THINK IT THROUGH</p><h2>Every conversation.<br />A little more context.</h2><p>Start with what’s on your mind.<br />Let the connections follow.</p><div className="preview-capabilities"><span><MessageSquare size={15} /> Conversations</span><span><AudioLines size={15} /> Voice input</span><span><BookOpen size={15} /> Saved memories</span></div></div>
              <div className="notebook-pages" aria-label="Illustration of the memory process"><div className="paper-sheet sheet-back" aria-hidden="true" /><div className="paper-sheet sheet-front"><span className="paper-number">01 / A THOUGHT WORTH KEEPING</span><Feather className="sheet-feather" size={29} /><h3>It starts with<br />a conversation.</h3><div className="ruled-lines" aria-hidden="true"><i /><i /><i /></div><div className="memory-slip"><Brain size={19} /><div><strong>Context, carried forward.</strong><span>Remembered when it’s relevant.</span></div></div></div></div>
            </div>
          </div>
          <p className="preview-caption">Less starting over. More picking up where you left off.</p>
        </section>
        <section id="features" className="notebook-features">
          <div className="features-heading"><p className="eyebrow">A LITTLE MORE CONTINUITY</p><h2>For the way your mind works.</h2><p>From a passing thought to an ongoing project.<br />Keep the conversation connected.</p></div>
          <div className="notebook-feature-grid">{features.map(({ icon: Icon, title, text }, index) => <article key={title}><div className="feature-index"><Icon size={24} strokeWidth={1.5} /><span>0{index + 1}</span></div><h3>{title}</h3><p>{text}</p></article>)}</div>
        </section>
        <section className="notebook-closing"><Feather size={32} strokeWidth={1.3} /><h2>What’s on your mind?</h2><p>There’s room for it here.</p><Button size="lg" onClick={enter}>Open your next chapter<ArrowRight /></Button></section>
      </main>
      <footer className="notebook-footer"><div><Brand onClick={() => setView("landing")} /><p>A place for thoughts to become something.</p></div><div className="footer-navigation"><a href="#features">Features</a><a href="https://github.com/Debajyoti-3/memora-ai">Developers</a><button onClick={() => setView("privacy")}>Privacy policy</button></div><span>© {new Date().getFullYear()} Memora AI</span></footer>
    </div>
  );
}
