const { useState, useEffect, useRef } = React;

const CYAN = "#00f5ff";
const PURPLE = "#9b5de5";
const PINK = "#f72585";
const GREEN = "#06ffa5";

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Orbitron:wght@400;700;900&family=Rajdhani:wght@300;400;500;600;700&family=JetBrains+Mono:wght@300;400&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  body {
    background: #030308;
    color: #c8d6e5;
    font-family: 'Rajdhani', sans-serif;
    overflow-x: hidden;
    scroll-behavior: smooth;
  }

  ::-webkit-scrollbar { width: 4px; }
  ::-webkit-scrollbar-track { background: #0a0a15; }
  ::-webkit-scrollbar-thumb { background: #00f5ff44; border-radius: 2px; }

  .port-wrap {
    min-height: 100vh;
    background: #030308;
    position: relative;
  }

  .port-wrap::before {
    content: '';
    position: fixed;
    inset: 0;
    background-image:
      linear-gradient(rgba(0,245,255,0.03) 1px, transparent 1px),
      linear-gradient(90deg, rgba(0,245,255,0.03) 1px, transparent 1px);
    background-size: 60px 60px;
    pointer-events: none;
    z-index: 0;
  }

  .nav {
    position: fixed;
    top: 0; left: 0; right: 0;
    z-index: 100;
    padding: 1rem 2rem;
    display: flex;
    justify-content: space-between;
    align-items: center;
    background: rgba(3,3,8,0.85);
    backdrop-filter: blur(12px);
    border-bottom: 1px solid rgba(0,245,255,0.08);
    transition: all 0.3s;
  }
  .nav.scrolled {
    padding: 0.7rem 2rem;
    border-bottom-color: rgba(0,245,255,0.18);
  }
  .nav-logo {
    font-family: 'Orbitron', sans-serif;
    font-size: 1.1rem;
    font-weight: 700;
    color: #00f5ff;
    letter-spacing: 2px;
    text-shadow: 0 0 20px rgba(0,245,255,0.6);
    cursor: pointer;
  }
  .nav-links {
    display: flex;
    gap: 2rem;
    list-style: none;
  }
  .nav-links a {
    color: #8899aa;
    text-decoration: none;
    font-size: 0.85rem;
    font-family: 'Orbitron', sans-serif;
    letter-spacing: 1.5px;
    text-transform: uppercase;
    transition: color 0.3s;
    position: relative;
  }
  .nav-links a::after {
    content: '';
    position: absolute;
    bottom: -4px; left: 0; right: 0;
    height: 1px;
    background: #00f5ff;
    transform: scaleX(0);
    transition: transform 0.3s;
  }
  .nav-links a:hover { color: #00f5ff; }
  .nav-links a:hover::after { transform: scaleX(1); }

  .hero {
    min-height: 100vh;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 6rem 2rem 4rem;
    position: relative;
    z-index: 1;
  }
  .hero-content {
    text-align: center;
    max-width: 850px;
  }
  .hero-badge {
    display: inline-block;
    font-family: 'JetBrains Mono', monospace;
    font-size: 0.75rem;
    color: #00f5ff;
    border: 1px solid rgba(0,245,255,0.3);
    padding: 0.35rem 1rem;
    border-radius: 2px;
    letter-spacing: 3px;
    margin-bottom: 2rem;
    text-transform: uppercase;
    background: rgba(0,245,255,0.05);
  }
  .hero-name {
    font-family: 'Orbitron', sans-serif;
    font-size: clamp(2.6rem, 7vw, 5.5rem);
    font-weight: 900;
    line-height: 1;
    margin-bottom: 1rem;
    background: linear-gradient(135deg, #ffffff 0%, #00f5ff 50%, #9b5de5 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
    filter: drop-shadow(0 0 30px rgba(0,245,255,0.3));
  }
  .hero-title {
    font-size: clamp(1.1rem, 3vw, 1.6rem);
    font-weight: 400;
    color: #8899aa;
    margin-bottom: 2rem;
    letter-spacing: 2px;
    font-family: 'Rajdhani', sans-serif;
  }
  .hero-title span {
    color: #00f5ff;
    font-weight: 600;
  }
  .cursor-blink {
    display: inline-block;
    width: 2px;
    height: 1.1em;
    background: #00f5ff;
    margin-left: 2px;
    vertical-align: middle;
    animation: blink 1s step-end infinite;
    box-shadow: 0 0 8px #00f5ff;
  }
  @keyframes blink { 50% { opacity: 0; } }

  .hero-desc {
    font-size: 1.05rem;
    color: #6a7f94;
    line-height: 1.7;
    margin-bottom: 2.5rem;
    font-weight: 400;
    max-width: 650px;
    margin-left: auto;
    margin-right: auto;
  }
  .hero-btns {
    display: flex;
    gap: 1rem;
    justify-content: center;
    flex-wrap: wrap;
    margin-bottom: 3rem;
  }
  .btn-primary {
    padding: 0.75rem 2rem;
    background: transparent;
    border: 1px solid #00f5ff;
    color: #00f5ff;
    font-family: 'Orbitron', sans-serif;
    font-size: 0.75rem;
    letter-spacing: 2px;
    text-transform: uppercase;
    cursor: pointer;
    transition: all 0.3s;
    position: relative;
    overflow: hidden;
    text-decoration: none;
    display: inline-block;
  }
  .btn-primary::before {
    content: '';
    position: absolute;
    inset: 0;
    background: #00f5ff;
    transform: scaleX(0);
    transform-origin: left;
    transition: transform 0.3s;
    z-index: -1;
  }
  .btn-primary:hover { color: #030308; box-shadow: 0 0 30px rgba(0,245,255,0.4); }
  .btn-primary:hover::before { transform: scaleX(1); }
  .btn-secondary {
    padding: 0.75rem 2rem;
    background: transparent;
    border: 1px solid rgba(155,93,229,0.5);
    color: #9b5de5;
    font-family: 'Orbitron', sans-serif;
    font-size: 0.75rem;
    letter-spacing: 2px;
    text-transform: uppercase;
    cursor: pointer;
    transition: all 0.3s;
    text-decoration: none;
    display: inline-block;
  }
  .btn-secondary:hover {
    border-color: #9b5de5;
    box-shadow: 0 0 30px rgba(155,93,229,0.4);
    background: rgba(155,93,229,0.1);
  }
  .hero-stats {
    display: flex;
    gap: 3rem;
    justify-content: center;
    flex-wrap: wrap;
  }
  .stat-item { text-align: center; }
  .stat-num {
    font-family: 'Orbitron', sans-serif;
    font-size: 1.8rem;
    font-weight: 700;
    color: #00f5ff;
    text-shadow: 0 0 20px rgba(0,245,255,0.5);
  }
  .stat-label {
    font-size: 0.75rem;
    color: #4a5f73;
    letter-spacing: 2px;
    text-transform: uppercase;
    margin-top: 0.25rem;
  }

  #hero-canvas {
    position: fixed;
    inset: 0;
    z-index: 0;
    pointer-events: none;
    opacity: 0.6;
  }

  .section {
    padding: 6rem 2rem;
    max-width: 1100px;
    margin: 0 auto;
    position: relative;
    z-index: 1;
  }
  .section-label {
    font-family: 'JetBrains Mono', monospace;
    font-size: 0.7rem;
    color: #00f5ff;
    letter-spacing: 4px;
    text-transform: uppercase;
    margin-bottom: 0.5rem;
    opacity: 0.8;
  }
  .section-title {
    font-family: 'Orbitron', sans-serif;
    font-size: clamp(1.8rem, 4vw, 2.6rem);
    font-weight: 700;
    color: #e8f0f8;
    margin-bottom: 0.75rem;
    line-height: 1.1;
  }
  .section-line {
    width: 60px;
    height: 2px;
    background: linear-gradient(90deg, #00f5ff, transparent);
    margin-bottom: 3rem;
  }

  .about-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 3rem;
    align-items: center;
  }
  @media(max-width: 760px) {
    .about-grid { grid-template-columns: 1fr; }
    .nav { padding: 1rem; }
    .nav-links { gap: 0.75rem; }
    .nav-links a { font-size: 0.65rem; letter-spacing: 0.5px; }
    .hero-stats { gap: 1.5rem; }
  }
  .about-text p {
    color: #7a8f9e;
    line-height: 1.8;
    margin-bottom: 1rem;
    font-size: 1rem;
  }
  .about-text p strong { color: #00f5ff; font-weight: 600; }
  .about-card {
    background: rgba(0,245,255,0.03);
    border: 1px solid rgba(0,245,255,0.1);
    border-radius: 4px;
    padding: 1.5rem;
  }
  .about-card-item {
    display: flex;
    align-items: center;
    gap: 1rem;
    padding: 0.75rem 0;
    border-bottom: 1px solid rgba(0,245,255,0.06);
  }
  .about-card-item:last-child { border-bottom: none; }
  .about-icon {
    width: 36px; height: 36px;
    border-radius: 4px;
    display: flex; align-items: center; justify-content: center;
    font-size: 16px;
    flex-shrink: 0;
  }
  .about-card-label { font-size: 0.75rem; color: #4a5f73; letter-spacing: 1px; text-transform: uppercase; }
  .about-card-val { font-size: 0.95rem; color: #c8d6e5; font-weight: 600; }

  .skills-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
    gap: 1.5rem;
  }
  .skill-category {
    background: rgba(255,255,255,0.02);
    border: 1px solid rgba(255,255,255,0.07);
    border-radius: 4px;
    padding: 1.5rem;
    transition: border-color 0.3s, transform 0.3s;
  }
  .skill-category:hover {
    border-color: rgba(0,245,255,0.2);
    transform: translateY(-3px);
  }
  .skill-cat-title {
    font-family: 'Orbitron', sans-serif;
    font-size: 0.7rem;
    letter-spacing: 2px;
    text-transform: uppercase;
    margin-bottom: 1rem;
    padding-bottom: 0.75rem;
    border-bottom: 1px solid rgba(255,255,255,0.06);
  }
  .skill-tags { display: flex; flex-wrap: wrap; gap: 0.5rem; }
  .skill-tag {
    padding: 0.3rem 0.75rem;
    border-radius: 2px;
    font-size: 0.8rem;
    font-family: 'JetBrains Mono', monospace;
    letter-spacing: 0.5px;
    transition: all 0.2s;
    cursor: default;
  }
  .skill-tag:hover { transform: translateY(-2px); filter: brightness(1.3); }
  .tag-cyan { background: rgba(0,245,255,0.08); border: 1px solid rgba(0,245,255,0.2); color: #00f5ff; }
  .tag-purple { background: rgba(155,93,229,0.08); border: 1px solid rgba(155,93,229,0.2); color: #9b5de5; }
  .tag-green { background: rgba(6,255,165,0.08); border: 1px solid rgba(6,255,165,0.2); color: #06ffa5; }
  .tag-pink { background: rgba(247,37,133,0.08); border: 1px solid rgba(247,37,133,0.25); color: #f72585; }
  .tag-amber { background: rgba(255,171,0,0.08); border: 1px solid rgba(255,171,0,0.2); color: #ffab00; }

  .timeline { position: relative; padding-left: 2rem; }
  .timeline::before {
    content: '';
    position: absolute;
    left: 0; top: 0; bottom: 0;
    width: 1px;
    background: linear-gradient(180deg, #00f5ff, #9b5de5, transparent);
  }
  .timeline-item { position: relative; margin-bottom: 3rem; padding-left: 2rem; }
  .timeline-dot {
    position: absolute;
    left: -2.5rem;
    top: 0.4rem;
    width: 12px; height: 12px;
    border-radius: 50%;
    background: #00f5ff;
    box-shadow: 0 0 15px rgba(0,245,255,0.6);
    border: 2px solid #030308;
  }
  .timeline-card {
    background: rgba(255,255,255,0.02);
    border: 1px solid rgba(255,255,255,0.07);
    border-left: 2px solid #00f5ff;
    border-radius: 0 4px 4px 0;
    padding: 1.5rem;
    transition: all 0.3s;
  }
  .timeline-card:hover {
    background: rgba(0,245,255,0.04);
    border-left-color: #9b5de5;
    transform: translateX(4px);
  }
  .timeline-period {
    font-family: 'JetBrains Mono', monospace;
    font-size: 0.7rem;
    color: #00f5ff;
    letter-spacing: 2px;
    margin-bottom: 0.5rem;
  }
  .timeline-role {
    font-family: 'Orbitron', sans-serif;
    font-size: 1rem;
    font-weight: 700;
    color: #e8f0f8;
    margin-bottom: 0.25rem;
  }
  .timeline-org { font-size: 0.9rem; color: #9b5de5; margin-bottom: 0.75rem; font-weight: 500; }
  .timeline-desc { font-size: 0.9rem; color: #6a7f94; line-height: 1.7; }

  .projects-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
    gap: 1.5rem;
  }
  .project-card {
    background: rgba(255,255,255,0.02);
    border: 1px solid rgba(255,255,255,0.07);
    border-radius: 4px;
    padding: 1.75rem;
    position: relative;
    overflow: hidden;
    transition: all 0.4s;
  }
  .project-card::before {
    content: '';
    position: absolute;
    inset: 0;
    background: linear-gradient(135deg, transparent, rgba(0,245,255,0.04));
    opacity: 0;
    transition: opacity 0.4s;
  }
  .project-card:hover::before { opacity: 1; }
  .project-card:hover {
    border-color: rgba(0,245,255,0.25);
    transform: translateY(-5px);
    box-shadow: 0 20px 60px rgba(0,0,0,0.4), 0 0 30px rgba(0,245,255,0.06);
  }
  .project-num {
    font-family: 'Orbitron', sans-serif;
    font-size: 0.65rem;
    color: rgba(0,245,255,0.35);
    letter-spacing: 3px;
    margin-bottom: 0.75rem;
  }
  .project-title {
    font-family: 'Orbitron', sans-serif;
    font-size: 1rem;
    font-weight: 700;
    color: #e8f0f8;
    margin-bottom: 0.75rem;
    line-height: 1.3;
  }
  .project-desc {
    font-size: 0.88rem;
    color: #6a7f94;
    line-height: 1.7;
    margin-bottom: 1.25rem;
  }
  .project-tech { display: flex; flex-wrap: wrap; gap: 0.4rem; margin-bottom: 1.25rem; }
  .project-tech span {
    font-size: 0.7rem;
    font-family: 'JetBrains Mono', monospace;
    padding: 0.2rem 0.6rem;
    background: rgba(155,93,229,0.1);
    border: 1px solid rgba(155,93,229,0.15);
    color: #9b5de5;
    border-radius: 2px;
  }
  .project-footer {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding-top: 1rem;
    border-top: 1px solid rgba(255,255,255,0.05);
  }
  .project-link {
    font-size: 0.75rem;
    font-family: 'Orbitron', sans-serif;
    color: #00f5ff;
    letter-spacing: 2px;
    text-transform: uppercase;
    text-decoration: none;
    transition: text-shadow 0.3s;
  }
  .project-link:hover { text-shadow: 0 0 15px rgba(0,245,255,0.6); }
  .project-accent {
    width: 40px; height: 40px;
    border-radius: 50%;
    display: flex; align-items: center; justify-content: center;
    font-size: 1.1rem;
  }

  .certs-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 1rem; }
  .cert-card {
    background: rgba(255,255,255,0.02);
    border: 1px solid rgba(255,255,255,0.07);
    border-radius: 4px;
    padding: 1.25rem 1.5rem;
    display: flex;
    align-items: center;
    gap: 1rem;
    transition: all 0.3s;
  }
  .cert-card:hover { border-color: rgba(6,255,165,0.2); transform: translateX(4px); background: rgba(6,255,165,0.03); }
  .cert-icon {
    width: 42px; height: 42px;
    border-radius: 50%;
    display: flex; align-items: center; justify-content: center;
    font-size: 1.2rem;
    flex-shrink: 0;
  }
  .cert-name { font-size: 0.95rem; font-weight: 600; color: #c8d6e5; }
  .cert-issuer { font-size: 0.78rem; color: #4a5f73; margin-top: 0.2rem; letter-spacing: 1px; }

  .achieve-list { display: flex; flex-direction: column; gap: 1rem; }
  .achieve-item {
    display: flex;
    gap: 1.25rem;
    align-items: flex-start;
    background: rgba(255,255,255,0.02);
    border: 1px solid rgba(255,255,255,0.06);
    border-radius: 4px;
    padding: 1.25rem 1.5rem;
    transition: all 0.3s;
  }
  .achieve-item:hover { border-color: rgba(247,37,133,0.2); background: rgba(247,37,133,0.03); transform: translateX(4px); }
  .achieve-bullet {
    width: 8px; height: 8px;
    border-radius: 50%;
    background: #f72585;
    box-shadow: 0 0 10px rgba(247,37,133,0.6);
    flex-shrink: 0;
    margin-top: 0.45rem;
  }
  .achieve-text { font-size: 0.95rem; color: #7a8f9e; line-height: 1.6; }
  .achieve-text strong { color: #f72585; }

  .footer {
    padding: 4rem 2rem 3rem;
    text-align: center;
    border-top: 1px solid rgba(255,255,255,0.05);
    position: relative; z-index: 1;
  }
  .footer-name {
    font-family: 'Orbitron', sans-serif;
    font-size: 1.3rem;
    font-weight: 700;
    color: #00f5ff;
    letter-spacing: 3px;
    margin-bottom: 0.5rem;
    text-shadow: 0 0 20px rgba(0,245,255,0.5);
  }
  .footer-links {
    display: flex;
    gap: 2rem;
    justify-content: center;
    margin: 1.5rem 0;
    flex-wrap: wrap;
  }
  .footer-link {
    color: #4a5f73;
    text-decoration: none;
    font-size: 0.8rem;
    font-family: 'JetBrains Mono', monospace;
    letter-spacing: 1px;
    transition: color 0.3s;
  }
  .footer-link:hover { color: #00f5ff; }
  .footer-copy {
    font-size: 0.75rem;
    color: #2a3f52;
    letter-spacing: 2px;
    text-transform: uppercase;
    font-family: 'JetBrains Mono', monospace;
  }

  .reveal { opacity: 0; transform: translateY(30px); transition: opacity 0.7s ease, transform 0.7s ease; }
  .reveal.visible { opacity: 1; transform: translateY(0); }
  .reveal-delay-1 { transition-delay: 0.1s; }
  .reveal-delay-2 { transition-delay: 0.2s; }
  .reveal-delay-3 { transition-delay: 0.3s; }
`;

function ParticleCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    let W = window.innerWidth;
    let H = window.innerHeight;
    canvas.width = W;
    canvas.height = H;

    const resize = () => {
      W = window.innerWidth;
      H = window.innerHeight;
      canvas.width = W;
      canvas.height = H;
    };
    window.addEventListener("resize", resize);

    const particles = Array.from({ length: 60 }, () => ({
      x: Math.random() * W,
      y: Math.random() * H,
      vx: (Math.random() - 0.5) * 0.3,
      vy: (Math.random() - 0.5) * 0.3,
      r: Math.random() * 1.5 + 0.5,
      color: Math.random() > 0.5 ? "rgba(0,245,255," : "rgba(155,93,229,",
      alpha: Math.random() * 0.5 + 0.2,
    }));

    let raf;
    const draw = () => {
      ctx.clearRect(0, 0, W, H);

      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0) p.x = W;
        if (p.x > W) p.x = 0;
        if (p.y < 0) p.y = H;
        if (p.y > H) p.y = 0;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = p.color + p.alpha + ")";
        ctx.fill();
      }

      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const d = Math.sqrt(dx * dx + dy * dy);
          if (d < 120) {
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = `rgba(0,245,255,${0.07 * (1 - d / 120)})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        }
      }
      raf = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return <canvas id="hero-canvas" ref={canvasRef} />;
}

function useTypewriter(words, speed = 80, pause = 1800) {
  const [text, setText] = useState("");
  const [wi, setWi] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = words[wi];
    const timeout = setTimeout(() => {
      if (!deleting) {
        setText(current.slice(0, text.length + 1));
        if (text.length + 1 === current.length) setTimeout(() => setDeleting(true), pause);
      } else {
        setText(current.slice(0, text.length - 1));
        if (text.length === 0) {
          setDeleting(false);
          setWi((wi + 1) % words.length);
        }
      }
    }, deleting ? speed / 2 : speed);

    return () => clearTimeout(timeout);
  }, [text, deleting, wi, words, speed, pause]);

  return text;
}

function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll(".reveal");
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (e.isIntersecting) e.target.classList.add("visible");
      }),
      { threshold: 0.1 }
    );
    els.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);
}

function Portfolio() {
  const [scrolled, setScrolled] = useState(false);
  const roles = ["Frontend Developer", "Data Analyst", "MERN Learner", "ML Enthusiast"];
  const typedRole = useTypewriter(roles);
  useReveal();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scroll = (id) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  const skills = [
    {
      title: "Data Analytics",
      color: CYAN,
      tags: [
        { label: "Data Analysis", cls: "tag-cyan" },
        { label: "Excel", cls: "tag-cyan" },
        { label: "Pandas", cls: "tag-cyan" },
        { label: "Data Visualization", cls: "tag-cyan" },
      ],
    },
    {
      title: "Frontend",
      color: CYAN,
      tags: [
        { label: "HTML5", cls: "tag-cyan" },
        { label: "CSS3", cls: "tag-cyan" },
        { label: "JavaScript", cls: "tag-cyan" },
        { label: "React", cls: "tag-cyan" },
      ],
    },
    {
      title: "Backend & Database",
      color: PURPLE,
      tags: [
        { label: "Node.js", cls: "tag-purple" },
        { label: "Express.js", cls: "tag-purple" },
        { label: "MongoDB", cls: "tag-purple" },
        { label: "REST API", cls: "tag-purple" },
      ],
    },
    {
      title: "Programming Languages",
      color: GREEN,
      tags: [
        { label: "Java", cls: "tag-green" },
        { label: "Python", cls: "tag-green" },
        { label: "JavaScript", cls: "tag-green" },
      ],
    },
    {
      title: "Machine Learning",
      color: PINK,
      tags: [
        { label: "Pandas", cls: "tag-pink" },
        { label: "Scikit-learn", cls: "tag-pink" },
        { label: "Recommendation Systems", cls: "tag-pink" },
        { label: "Stock Prediction", cls: "tag-pink" },
      ],
    },
    {
      title: "Tools",
      color: "#ffab00",
      tags: [
        { label: "Git", cls: "tag-amber" },
        { label: "GitHub", cls: "tag-amber" },
        { label: "VS Code", cls: "tag-amber" },
        { label: "PowerShell", cls: "tag-amber" },
      ],
    },
  ];

  const projects = [
    {
      num: "01",
      title: "E-commerce Platform",
      desc: "A full-featured online store with product management, cart functionality, and secure checkout flow. Built to practice real-world web application structure and user-friendly design.",
      tech: ["React", "Node.js", "Express.js", "MongoDB"],
      accent: "rgba(0,245,255,0.12)",
      emoji: "🛒",
      link: "https://github.com/Ansh153/eCommerce",
    },
    {
      num: "02",
      title: "Movie Recommendation System",
      desc: "A machine learning based movie recommendation project that suggests movies according to user preferences, ratings, and similarity logic using Python ML libraries.",
      tech: ["Python", "Pandas", "Scikit-learn", "ML"],
      accent: "rgba(155,93,229,0.12)",
      emoji: "🎬",
      link: "https://github.com/Ansh153/Movie-Recommendation-System-Using-Machine-Learning",
    },
    {
      num: "03",
      title: "Stock Prediction Model",
      desc: "A machine learning model designed to predict stock price trends using historical data and market indicators, with focus on data preprocessing and model training.",
      tech: ["Python", "Pandas", "Scikit-learn", "Data Analysis"],
      accent: "rgba(6,255,165,0.12)",
      emoji: "📈",
      link: "https://github.com/Ansh153/Stock-Prediction-Model",
    },
  ];

  const certs = [
    { name: "MyAnatomy Integration Certification", issuer: "MyAnatomy", emoji: "🏅", color: "#00f5ff" },
    { name: "Web Development Practice", issuer: "Self Learning", emoji: "💻", color: "#9b5de5" },
    { name: "Machine Learning Project Work", issuer: "Academic / Project", emoji: "🧠", color: "#06ffa5" },
    { name: "Data Science & Analytics", issuer: "Coursera", emoji: "📊", color: "#0096D6" },
  ];

  const achievements = [
    { text: <>Built multiple projects in <strong>frontend development and machine learning</strong>, including e-commerce, movie recommendation, and stock prediction systems.</> },
    { text: <>Actively improving skills in <strong>HTML, CSS, JavaScript, Machine Learning, Java, Python, MongoDB</strong>, and full-stack & machine learning project development.</> },
    { text: <>Focused on creating <strong>responsive, functional, and user-friendly websites</strong> while preparing for internship and junior developer opportunities.</> },
  ];

  return (
    <>
      <style>{styles}</style>
      <div className="port-wrap">
        <ParticleCanvas />

        <nav className={`nav${scrolled ? " scrolled" : ""}`}>
          <div className="nav-logo" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>DM</div>
          <ul className="nav-links">
            {["about", "skills", "experience", "projects", "contact"].map((s) => (
              <li key={s}>
                <a href={`#${s}`} onClick={(e) => { e.preventDefault(); scroll(s); }}>{s}</a>
              </li>
            ))}
          </ul>
        </nav>

        <section className="hero">
          <div className="hero-content">
            <div className="hero-badge">Available for Opportunities · 2026</div>
            <h1 className="hero-name">DIVYANSH<br />MANI TRIPATHI</h1>
            <p className="hero-title">
              <span>{typedRole}</span>
              <span className="cursor-blink" />
            </p>
            <p className="hero-desc">
              B.Tech Data Science student at Noida Institute of Engineering and Technology building intelligent systems at the intersection of data science, data analysis, and full-stack development.
            </p>
            <div className="hero-btns">
              <a className="btn-primary" href="mailto:divyanshm996@gmail.com">Get In Touch</a>
              <a className="btn-secondary" href="https://github.com/Ansh153" target="_blank" rel="noreferrer">GitHub Profile</a>
            </div>
            <div className="hero-stats">
              <div className="stat-item">
                <div className="stat-num">3+</div>
                <div className="stat-label">Projects</div>
              </div>
              <div className="stat-item">
                <div className="stat-num">2+</div>
                <div className="stat-label">Months Exp.</div>
              </div>
              <div className="stat-item">
                <div className="stat-num">7+</div>
                <div className="stat-label">Technologies</div>
              </div>
              <div className="stat-item">
                <div className="stat-num">100%</div>
                <div className="stat-label">Learning Mindset</div>
              </div>
            </div>
          </div>
        </section>

        <section className="section" id="about">
          <div className="reveal">
            <p className="section-label">// about.me</p>
            <h2 className="section-title">Who I Am</h2>
            <div className="section-line" />
          </div>
          <div className="about-grid">
            <div className="about-text reveal reveal-delay-1">
              <p>
                I'm a final-year <strong>Computer Science specialization in Data Science</strong> student passionate about creating digital solutions that are visually appealing, responsive, and easy to use.
              </p>
              <p>
                My current focus is mastering <strong>HTML, CSS, JavaScript, and React</strong> — while also learning backend concepts with Node.js, Express.js, and MongoDB.
              </p>
              <p>
                I am actively looking for an <strong> opportunities available </strong> where I can contribute to real-world projects, improve my coding skills, and learn from experienced professionals.
              </p>
            </div>
            <div className="about-card reveal reveal-delay-2">
              {[
                { icon: "🎓", label: "Education", val: "B.Tech in Data Science · AKTU · 2026", bg: "rgba(0,245,255,0.1)" },
                { icon: "📍", label: "Location", val: "Noida, Uttar Pradesh", bg: "rgba(155,93,229,0.1)" },
                { icon: "📧", label: "Email", val: "divyanshm996@gmail.com", bg: "rgba(6,255,165,0.1)" },
                { icon: "🔗", label: "LinkedIn", val: "divyansh-mani-tripathi-28243b28b", bg: "rgba(247,37,133,0.1)" },
              ].map((item) => (
                <div key={item.label} className="about-card-item">
                  <div className="about-icon" style={{ background: item.bg }}>{item.icon}</div>
                  <div>
                    <div className="about-card-label">{item.label}</div>
                    <div className="about-card-val">{item.val}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="section" id="skills">
          <div className="reveal">
            <p className="section-label">// technical.stack</p>
            <h2 className="section-title">Skills & Tech</h2>
            <div className="section-line" />
          </div>
          <div className="skills-grid">
            {skills.map((cat, i) => (
              <div key={cat.title} className={`skill-category reveal reveal-delay-${(i % 3) + 1}`}>
                <div className="skill-cat-title" style={{ color: cat.color }}>{cat.title}</div>
                <div className="skill-tags">
                  {cat.tags.map((t) => <span key={t.label} className={`skill-tag ${t.cls}`}>{t.label}</span>)}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="section" id="experience">
          <div className="reveal">
            <p className="section-label">// journey</p>
            <h2 className="section-title">Experience & Learning</h2>
            <div className="section-line" />
          </div>
          <div className="timeline">
            <div className="timeline-item reveal reveal-delay-1">
              <div className="timeline-dot" />
              <div className="timeline-card">
                <div className="timeline-period">2024 · Remote</div>
                <div className="timeline-role">Data Analytics Intern </div>
                <div className="timeline-org">YBI Foundation</div>
                <div className="timeline-desc">
                    Analyzed datasets using Excel and Python to extract insights, create visualizations, and support data-driven decision-making for organizational projects.
                </div>
              </div>
            </div>
            <div className="timeline-item reveal reveal-delay-2">
              <div className="timeline-dot" style={{ background: PURPLE, boxShadow: `0 0 15px ${PURPLE}88` }} />
              <div className="timeline-card" style={{ borderLeftColor: PURPLE }}>
                <div className="timeline-period">2023 · Hybrid</div>
                <div className="timeline-role">Digital-Content Writing </div>
                <div className="timeline-org">Careers360</div> <span>· Gurugram</span>
                <div className="timeline-desc">
                    Created engaging and informative content on technology topics, including data science, machine learning, and programming languages, to educate and inspire readers.
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="section" id="projects">
          <div className="reveal">
            <p className="section-label">// selected.work</p>
            <h2 className="section-title">Projects</h2>
            <div className="section-line" />
          </div>
          <div className="projects-grid">
            {projects.map((p, i) => (
              <div key={p.num} className={`project-card reveal reveal-delay-${i + 1}`}>
                <div className="project-num">{p.num} / 03</div>
                <div className="project-title">{p.title}</div>
                <div className="project-desc">{p.desc}</div>
                <div className="project-tech">
                  {p.tech.map((t) => <span key={t}>{t}</span>)}
                </div>
                <div className="project-footer">
                  <a className="project-link">View Details →</a>
                  <div className="project-accent" style={{ background: p.accent, fontSize: "1.2rem" }}>{p.emoji}</div>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="section">
          <div className="reveal">
            <p className="section-label">// credentials</p>
            <h2 className="section-title">Certifications</h2>
            <div className="section-line" />
          </div>
          <div className="certs-grid">
            {certs.map((c, i) => (
              <div key={c.name} className={`cert-card reveal reveal-delay-${i + 1}`}>
                <div className="cert-icon" style={{ background: `${c.color}20`, border: `1px solid ${c.color}30` }}>{c.emoji}</div>
                <div>
                  <div className="cert-name">{c.name}</div>
                  <div className="cert-issuer">{c.issuer}</div>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="section">
          <div className="reveal">
            <p className="section-label">// highlights</p>
            <h2 className="section-title">Achievements</h2>
            <div className="section-line" />
          </div>
          <div className="achieve-list">
            {achievements.map((a, i) => (
              <div key={i} className={`achieve-item reveal reveal-delay-${i + 1}`}>
                <div className="achieve-bullet" />
                <div className="achieve-text">{a.text}</div>
              </div>
            ))}
          </div>
        </section>

        <footer className="footer" id="contact">
          <div className="footer-name">DIVYANSH MANI TRIPATHI</div>
          <p style={{ color: "#3a5060", fontSize: "0.8rem", fontFamily: "'JetBrains Mono', monospace", letterSpacing: "1px" }}>
            Open to full-time roles & internships in AI / Frontend / Data Engineering
          </p>
          <div className="footer-links">
            <a className="footer-link" href="mailto:divyanshm996@gmail.com">divyanshm996@gmail.com</a>
            <a className="footer-link" href="https://github.com/Ansh153" target="_blank" rel="noreferrer">github/Ansh153</a>
            <a className="footer-link" href="https://www.linkedin.com/in/divyansh-mani-tripathi-28243b28b/" target="_blank" rel="noreferrer">linkedin</a>
            <a className="footer-link" href="https://www.instagram.com/__anshtripathi/" target="_blank" rel="noreferrer">instagram</a>
            <a className="footer-link" href="tel:+919310082283">+91 9310082283</a>
          </div>
          <div className="footer-copy">© 2025 Divyansh Mani Tripathi · Built with React</div>
        </footer>
      </div>
    </>
  );
}
