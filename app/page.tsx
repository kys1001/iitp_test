"use client";

import { useState } from "react";

const officialUrl = "https://www.iitp.kr/";

const roles = [
  {
    number: "01",
    title: "ICT 연구개발 기획·평가",
    text: "국가 ICT 핵심기술을 기획하고 연구개발 과제를 평가·관리합니다.",
  },
  {
    number: "02",
    title: "미래 인재 양성",
    text: "AI·디지털 핵심 기술을 이끌 인재를 발굴하고 성장의 전 과정을 지원합니다.",
  },
  {
    number: "03",
    title: "국내외 협력·사업화",
    text: "산학연과 국내외 파트너를 연결해 기술의 성과가 산업과 사회로 이어지도록 돕습니다.",
  },
];

const fields = ["인공지능", "디지털 핵심기술", "ICT 연구개발", "AI·디지털 인재양성"];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <main>
      <header className="site-header">
        <div className="container header-inner">
          <a className="brand" href="#top" onClick={closeMenu} aria-label="IITP 홈으로 이동">
            <span className="brand-mark" aria-hidden="true">I</span>
            <span><strong>IITP</strong><small>정보통신기획평가원</small></span>
          </a>
          <button className="menu-button" onClick={() => setMenuOpen(!menuOpen)} aria-expanded={menuOpen} aria-label="메뉴 열기">
            <span></span><span></span><span></span>
          </button>
          <nav className={menuOpen ? "main-nav is-open" : "main-nav"} aria-label="주요 메뉴">
            <a href="#about" onClick={closeMenu}>기관 소개</a>
            <a href="#roles" onClick={closeMenu}>주요 역할</a>
            <a href="#fields" onClick={closeMenu}>사업 분야</a>
            <a className="nav-cta" href={officialUrl} target="_blank" rel="noreferrer">공식 홈페이지 <span>↗</span></a>
          </nav>
        </div>
      </header>

      <section className="hero" id="top">
        <div className="hero-grid" aria-hidden="true"></div>
        <div className="container hero-content">
          <p className="eyebrow"><span></span> INSTITUTE OF INFORMATION &amp; COMMUNICATIONS TECHNOLOGY PLANNING &amp; EVALUATION</p>
          <h1>ICT의 내일을 설계하고<br /><em>대한민국의 미래를 엽니다.</em></h1>
          <p className="hero-copy">IITP는 국가 정보통신산업의 발전과 경제 성장을 함께해 온<br className="desktop-only" /> ICT R&amp;D·인재양성 전문기관입니다.</p>
          <a className="primary-button" href="#about">IITP 알아보기 <span>↓</span></a>
        </div>
        <div className="hero-stamp" aria-hidden="true"><span>ICT</span><small>FOR<br />TOMORROW</small></div>
      </section>

      <section className="intro-section" id="about">
        <div className="container intro-grid">
          <div>
            <p className="section-label">01 · ABOUT IITP</p>
            <h2>국가 ICT 혁신을<br /><span>실행하는 기관</span></h2>
          </div>
          <div className="intro-text">
            <p className="lead">정보통신기획평가원(IITP)은 지난 30여 년간 국가 정보통신산업 발전과 경제 성장의 길에 함께해 왔습니다.</p>
            <p>기술개발부터 인재양성, 국제공동연구와 사업화까지 ICT 연구개발의 전 과정을 지원하며 우리나라의 디지털 미래를 만들어갑니다.</p>
            <a className="text-link" href={officialUrl} target="_blank" rel="noreferrer">IITP 공식 홈페이지 방문 <span>↗</span></a>
          </div>
        </div>
      </section>

      <section className="roles-section" id="roles">
        <div className="container">
          <div className="section-heading">
            <div><p className="section-label light">02 · WHAT WE DO</p><h2>주요 역할</h2></div>
            <p>기획에서 성과 확산까지,<br />대한민국 ICT의 성장 기반을 만듭니다.</p>
          </div>
          <div className="role-grid">
            {roles.map((role) => <article className="role-card" key={role.number}>
              <span className="role-number">{role.number}</span><h3>{role.title}</h3><p>{role.text}</p><span className="card-arrow">↗</span>
            </article>)}
          </div>
        </div>
      </section>

      <section className="fields-section" id="fields">
        <div className="container fields-grid">
          <div><p className="section-label">03 · KEY FIELDS</p><h2>주요 사업 분야</h2><p className="fields-copy">대한민국의 기술 경쟁력을 높이는<br />핵심 분야에 집중합니다.</p></div>
          <div className="field-list">{fields.map((field, index) => <div className="field-item" key={field}><span>0{index + 1}</span><strong>{field}</strong><i>↗</i></div>)}</div>
        </div>
      </section>

      <section className="vision-section">
        <div className="container vision-inner">
          <p className="section-label light">04 · VISION</p>
          <h2>R&amp;D 프로세스를 혁신하고,<br /><span>대한민국의 AI 강국 도약을 선도합니다.</span></h2>
          <p>국내외 파트너들과 협력하여 기술과 사람이 함께 성장하는 미래를 만들어가겠습니다.</p>
        </div>
      </section>

      <footer className="site-footer">
        <div className="container footer-inner">
          <div className="footer-brand"><span className="brand-mark">I</span><strong>IITP</strong><p>정보통신기획평가원</p></div>
          <div className="footer-info"><p>대전광역시 유성구 유성대로 1548</p><p>대표전화 042-612-8001</p><small>본 페이지는 IITP 공식 홈페이지의 공개 자료를 바탕으로 제작한 소개 페이지입니다.</small></div>
          <a className="footer-link" href={officialUrl} target="_blank" rel="noreferrer">공식 홈페이지 <span>↗</span></a>
        </div>
      </footer>
    </main>
  );
}
