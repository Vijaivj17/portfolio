import { useEffect, useRef } from 'react';
import profileImg from '../assets/img.jpg';
import { PROFILE } from '../constants';
import './AboutMe.css';

const highlights = [
    {
        icon: 'bx bx-briefcase-alt',
        title: 'Data Analytics Intern — Retech Solution (2024)',
        detail: 'Cleaned and preprocessed datasets with Python and Excel, built Power BI & Tableau dashboards, and uncovered actionable trends.',
        color: '#6366f1',
    },
    {
        icon: 'bx bxs-graduation',
        title: 'B.E. Computer Science & Engineering (2023 – 2027)',
        detail: 'Dhanalakshmi Srinivasan Engineering College (Autonomous) — maintaining a 7.5 CGPA.',
        color: '#10b981',
    },
    {
        icon: 'bx bx-certification',
        title: 'NPTEL — Python for Data Science',
        detail: 'Certified by IIT Madras with a score of 65%.',
        color: '#f59e0b',
    },
    {
        icon: 'bx bx-shield-quarter',
        title: 'NPTEL — Cyber Security and Privacy',
        detail: 'Certified by IIT Madras with a score of 63%.',
        color: '#ec4899',
    },
    {
        icon: 'bx bx-award',
        title: 'Data Analytics Internship Certificate',
        detail: 'Internship Completion Certificate awarded by Retech Solution.',
        color: '#0ea5e9',
    },
    {
        icon: 'bx bx-cloud',
        title: 'AWS — Solutions Architecture Job Simulation',
        detail: 'Forage Certificate of Completion (Dec 2024) — Practical tasks in designing a simple, scalable hosting architecture.',
        color: '#f97316',
    },
    {
        icon: 'bx bx-bar-chart-alt-2',
        title: 'Deloitte — Data Analytics Job Simulation',
        detail: 'Forage Certificate of Completion (Oct 2026) — Practical tasks in data analysis and forensic technology.',
        color: '#14b8a6',
    },
    {
        icon: 'bx bx-code-block',
        title: 'Udemy — Full-Stack Web Development Bootcamp',
        detail: 'Certificate of Completion in Full-Stack Web Development.',
        color: '#8b5cf6',
    },
];

const AboutMe = () => {
    const sectionRef = useRef(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) entry.target.classList.add('am-visible');
                });
            },
            { threshold: 0.06, rootMargin: '0px 0px -40px 0px' }
        );
        const els = sectionRef.current?.querySelectorAll('.am-reveal');
        els?.forEach((el) => observer.observe(el));
        return () => observer.disconnect();
    }, []);

    return (
        <section className="about-me-section" ref={sectionRef} aria-label="About Vijai T">
            {/* Subtle background accents */}
            <div className="am-bg-blob am-blob-1" />
            <div className="am-bg-blob am-blob-2" />

            <div className="container am-outer">

                {/* ── TOP: two-column intro + photo ── */}
                <div className="am-top-row am-reveal">
                    {/* Left — text */}
                    <div className="am-left">
                        <span className="am-eyebrow">
                            <i className="bx bx-user-circle" /> Who am I
                        </span>
                        <div className="am-heading-wrapper">
                            <h2 className="am-heading">
                                I'm <span className="am-name-highlight">{PROFILE.name}</span>
                            </h2>
                        </div>
                        <p className="am-bio">
                            A <strong>Full Stack Developer</strong> and <strong>Data Analytics Engineer</strong> pursuing
                            a B.E. in Computer Science &amp; Engineering (CGPA: 7.5). Skilled in{' '}
                            <strong>Java, Python, OOP, and DBMS</strong>, I build responsive Flask &amp; MySQL web
                            applications alongside interactive Power BI dashboards.
                        </p>
                        <p className="am-bio">
                            Previously a <strong>Data Analytics Intern at Retech Solution (2024)</strong>, turning raw
                            datasets into clear visual insights with Python, Excel, Power BI, and Tableau. Based in{' '}
                            <strong>{PROFILE.location}</strong>, seeking an entry-level Software Engineer role.
                        </p>
                        <div className="am-quick-tags">
                            <span className="am-tag"><i className="bx bx-map-pin" /> {PROFILE.location}</span>
                            <span className="am-tag"><i className="bx bxs-graduation" /> B.E. CSE (2023 – 2027)</span>
                            <span className="am-tag"><i className="bx bx-award" /> CGPA: 7.5</span>
                            <span className="am-tag am-tag-available">
                                <i className="bx bx-circle" /> Seeking Software Engineer Role
                            </span>
                        </div>
                    </div>

                    {/* Right — photo */}
                    <div className="am-right">
                        <div className="am-photo-frame">
                            <img src={profileImg} alt={PROFILE.name} className="am-photo" />
                            <div className="am-photo-badge">
                                <i className="bx bx-code-alt" />
                                <span>Full Stack &amp; Data Analytics</span>
                            </div>
                            <div className="am-photo-deco am-deco-1" />
                            <div className="am-photo-deco am-deco-2" />
                        </div>
                    </div>
                </div>

                {/* ── Experience, Education & Certifications Grid ── */}
                <div className="am-achievements-block am-reveal" style={{ '--am-delay': '0.1s' }}>
                    <h3 className="am-sub-heading">
                        <i className="bx bx-medal" /> Experience, Education &amp; Certifications
                    </h3>
                    <div className="am-achievements-grid">
                        {highlights.map((a, i) => (
                            <div
                                key={a.title}
                                className="am-ach-card"
                                style={{ '--ach-color': a.color, '--ach-delay': `${i * 0.07}s` }}
                            >
                                <div className="am-ach-icon">
                                    <i className={a.icon} />
                                </div>
                                <div className="am-ach-text">
                                    <h4>{a.title}</h4>
                                    <p>{a.detail}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

            </div>
        </section>
    );
};

export default AboutMe;
