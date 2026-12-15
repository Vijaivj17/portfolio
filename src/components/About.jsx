import { useEffect, useState, useRef } from 'react';
import './About.css';
import main from '../assets/main.webp';
import { PROFILE } from '../constants';

// --- Animated Counter Hook/Component ---
const AnimatedNumber = ({ value, duration = 1200, suffix = "" }) => {
    const [displayValue, setDisplayValue] = useState(0);
    const elementRef = useRef(null);
    const [hasAnimated, setHasAnimated] = useState(false);

    // Extract numerical part from string value if necessary (e.g., "50+" -> 50)
    const target = typeof value === 'string' ? parseInt(value.replace(/\D/g, '')) || 0 : (typeof value === 'number' ? value : 0);

    useEffect(() => {
        if (hasAnimated) {
            setDisplayValue(target);
        }
    }, [target, hasAnimated]);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting && !hasAnimated) {
                    setHasAnimated(true);
                    let start = 0;
                    const startTime = performance.now();

                    const animate = (currentTime) => {
                        const elapsed = currentTime - startTime;
                        const progress = Math.min(elapsed / duration, 1);

                        // Ease out quad function
                        const easeProgress = progress * (2 - progress);
                        const currentCount = Math.floor(easeProgress * target);

                        setDisplayValue(currentCount);

                        if (progress < 1) {
                            requestAnimationFrame(animate);
                        } else {
                            setDisplayValue(target);
                        }
                    };

                    requestAnimationFrame(animate);
                }
            },
            { threshold: 0.1 }
        );

        if (elementRef.current) {
            observer.observe(elementRef.current);
        }

        return () => observer.disconnect();
    }, [target, duration, hasAnimated]);

    return (
        <span ref={elementRef} className="animated-num">
            {displayValue}{suffix}
        </span>
    );
};

const About = () => {
    useEffect(() => {
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('reveal-active');
                }
            });
        }, observerOptions);

        const revealElements = document.querySelectorAll('.reveal');
        revealElements.forEach(el => observer.observe(el));

        return () => revealElements.forEach(el => observer.unobserve(el));
    }, []);

    return (
        <section id="about" className="section about-section">
            <div className="container">
                <div className="about-divider reveal">
                    <span className="divider-line"></span>
                    <h3 className="about-me-title">The Blueprint</h3>
                    <span className="divider-line"></span>
                </div>

                {/* Balanced 3-Column Bento Grid */}
                <div className="bento-grid-v2">
                    {/* Bio Card - Wide & Impactful */}
                    <div className="bento-card-v2 bio-card-v2 reveal">
                        <div className="card-header">
                            <i className='bx bx-terminal'></i>
                            <span>Developer Profile</span>
                        </div>
                        <div className="card-content">
                            <h3>Engineering Web &amp; Data Solutions</h3>
                            <p>
                                I'm {PROFILE.name}, a Computer Science undergraduate (CGPA: 7.5) focused on <strong>Full Stack Development</strong> and <strong>Data Analytics</strong> — building practical software with Java, Python, Flask, MySQL, and Power BI.
                            </p>
                        </div>
                    </div>

                    {/* Profile Card - Tall & Visual */}
                    <div className="bento-card-v2 profile-card-v2 reveal">
                        <div className="image-wrapper">
                            <img src={main} alt={PROFILE.name} />
                            <div className="profile-overlay">
                                <h4>{PROFILE.name}</h4>
                                <span className="status-badge">B.E. CSE • 2023 – 2027</span>
                            </div>
                        </div>
                    </div>

                    {/* Tech Stacks Card - Square */}
                    <div className="bento-card-v2 tech-card-v2 reveal">
                        <div className="card-header">
                            <i className='bx bx-code-alt'></i>
                            <span>Core Stack</span>
                        </div>
                        <div className="tech-mini-grid">
                            <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg" alt="Java" />
                            <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg" alt="Python" />
                            <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg" alt="MySQL" />
                            <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg" alt="JavaScript" />
                        </div>
                    </div>

                    {/* Impact Card - Square */}
                    <div className="bento-card-v2 impact-card-v2 reveal">
                        <div className="card-header">
                            <i className='bx bx-trending-up'></i>
                            <span>Highlights</span>
                        </div>
                        <div className="impact-stats-v2">
                            <div className="stat-group">
                                <span className="stat-val">
                                    <AnimatedNumber value={3} />
                                </span>
                                <span className="stat-lab">Featured Projects</span>
                            </div>
                            <div className="stat-group">
                                <span className="stat-val">
                                    <AnimatedNumber value={5} />
                                </span>
                                <span className="stat-lab">Certifications</span>
                            </div>
                        </div>
                    </div>

                    {/* Visual Inspiration Card - Filled space */}
                    <div className="bento-card-v2 visual-card-v2 reveal">
                        <div className="visual-bg" style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=800")' }}></div>
                        <div className="visual-overlay">
                            <i className='bx bx-landscape'></i>
                        </div>
                    </div>

                    {/* Philosophy Card - Wide & Centered */}
                    <div className="bento-card-v2 philosophy-card-v2 reveal">
                        <div className="philosophy-v2">
                            <i className='bx bxs-quote-alt-left quote-icon'></i>
                            <blockquote className="philosophy-quote">"Architecture is the art of organizing complexity to reveal simplicity."</blockquote>
                            <p className="philosophy-footer">The Core Principle</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;
