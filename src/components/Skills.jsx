import { useState } from 'react';
import { useScrollReveal } from '../hooks/useScrollReveal';
import './Skills.css';

const Skills = () => {
    const [sectionRef, isSectionVisible] = useScrollReveal({ threshold: 0.1 });
    const [selectedSkill, setSelectedSkill] = useState(null);

    const marqueeRows = [
        {
            direction: 'forward',
            skills: [
                {
                    name: 'Java',
                    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg',
                    category: 'Languages',
                    level: 'Core Skill',
                    context: 'OOP & Problem Solving',
                    description: 'Object-oriented programming, clean data structures, and foundational backend logic.'
                },
                {
                    name: 'Python',
                    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg',
                    category: 'Languages',
                    level: 'Core Skill',
                    context: 'Flask & Data Analytics',
                    description: 'Built full-stack RESTful backends with Flask and performed data cleaning & EDA during internship.'
                },
                {
                    name: 'OOP',
                    icon: 'https://img.icons8.com/color/48/code.png',
                    category: 'Core CS',
                    level: 'Core Skill',
                    context: 'Java & Python',
                    description: 'Applying encapsulation, inheritance, polymorphism, and modular design in software projects.'
                },
                {
                    name: 'DBMS',
                    icon: 'https://img.icons8.com/color/48/database.png',
                    category: 'Database',
                    level: 'Core Skill',
                    context: 'MySQL & Schema Design',
                    description: 'Relational database modeling, parameterized queries, and SQL GROUP BY aggregations.'
                },
                {
                    name: 'SQL',
                    icon: 'https://img.icons8.com/color/48/sql.png',
                    category: 'Database',
                    level: 'Core Skill',
                    context: 'Analytics & Backend APIs',
                    description: 'Writing GROUP BY queries to compute revenue, profit, and category metrics.'
                },
            ]
        },
        {
            direction: 'reverse',
            skills: [
                {
                    name: 'HTML5',
                    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg',
                    category: 'Web',
                    level: 'Proficient',
                    context: 'Frontend Development',
                    description: 'Semantic markup and structured layouts for responsive web applications.'
                },
                {
                    name: 'CSS3',
                    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg',
                    category: 'Web',
                    level: 'Proficient',
                    context: 'Responsive UI',
                    description: 'Crafting clean, responsive interfaces across desktop and mobile viewports.'
                },
                {
                    name: 'JavaScript (ES6)',
                    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg',
                    category: 'Web',
                    level: 'Proficient',
                    context: 'Fetch API & Interactivity',
                    description: 'Dynamic client-side CRUD workflows and asynchronous Fetch API dashboard updates.'
                },
                {
                    name: 'REST APIs',
                    icon: 'https://img.icons8.com/color/48/api-settings.png',
                    category: 'Web',
                    level: 'Proficient',
                    context: 'Flask Backend',
                    description: 'Designing POST, GET, PUT, and DELETE endpoints with input validation and error handling.'
                },
                {
                    name: 'Flask',
                    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/flask/flask-original.svg',
                    category: 'Web',
                    level: 'Proficient',
                    context: 'Sales Analytics Web App',
                    description: 'Building lightweight Python web servers integrated with MySQL and RESTful JSON APIs.'
                },
                {
                    name: 'Chart.js',
                    icon: 'https://img.icons8.com/color/48/combo-chart--v1.png',
                    category: 'Web',
                    level: 'Proficient',
                    context: 'Interactive Dashboards',
                    description: 'Line, bar, and doughnut charts with live KPI cards updating without page reloads.'
                },
            ]
        },
        {
            direction: 'forward',
            skills: [
                {
                    name: 'Power BI',
                    icon: 'https://img.icons8.com/color/48/power-bi.png',
                    category: 'Data Analytics',
                    level: 'Proficient',
                    context: 'Internship & Zudio Dashboard',
                    description: 'Interactive BI dashboards with slicers, drill-through filters, heat maps, and DAX measures.'
                },
                {
                    name: 'Excel',
                    icon: 'https://img.icons8.com/color/48/microsoft-excel-2019--v1.png',
                    category: 'Data Analytics',
                    level: 'Proficient',
                    context: 'Cleaning & Power Query',
                    description: 'Data cleaning, preprocessing, and Power Query workflows reducing raw inconsistencies by 35%.'
                },
                {
                    name: 'Tableau',
                    icon: 'https://img.icons8.com/color/48/tableau-software.png',
                    category: 'Data Analytics',
                    level: 'Applied',
                    context: 'Retech Solution Internship',
                    description: 'Building interactive visual stories and trend analyses for data-driven decisions.'
                },
                {
                    name: 'DAX',
                    icon: 'https://img.icons8.com/color/48/analytics.png',
                    category: 'Data Analytics',
                    level: 'Applied',
                    context: 'Zudio Sales Dashboard',
                    description: 'Creating dynamic calculations for daily, weekly, monthly, and yearly profit and revenue tracking.'
                },
            ]
        },
        {
            direction: 'reverse',
            skills: [
                {
                    name: 'MySQL',
                    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg',
                    category: 'DB & Tools',
                    level: 'Proficient',
                    context: 'Full Stack Web Apps',
                    description: 'Relational data storage with parameterized SQL queries to prevent SQL injection.'
                },
                {
                    name: 'Git',
                    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg',
                    category: 'DB & Tools',
                    level: 'Proficient',
                    context: 'Version Control',
                    description: 'Tracking code changes, branching, and maintaining clean project history.'
                },
                {
                    name: 'GitHub',
                    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg',
                    category: 'DB & Tools',
                    level: 'Proficient',
                    context: 'Code Hosting',
                    description: 'Collaborating and publishing source code and analytical projects.'
                },
                {
                    name: 'VS Code',
                    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vscode/vscode-original.svg',
                    category: 'DB & Tools',
                    level: 'Proficient',
                    context: 'Primary IDE',
                    description: 'Daily development environment for Python, Java, web apps, and SQL debugging.'
                },
            ]
        }
    ];

    const MarqueeRow = ({ skills, direction }) => {
        const doubledSkills = [...skills, ...skills];

        return (
            <div className={`marquee-row ${direction === 'reverse' ? 'reverse' : ''}`}>
                <div className="marquee-track">
                    {doubledSkills.map((skill, index) => (
                        <div
                            key={index}
                            className="skill-bubble"
                            onClick={() => setSelectedSkill(skill)}
                        >
                            <img src={skill.icon} alt={skill.name} />
                            <span className="skill-name">{skill.name}</span>
                        </div>
                    ))}
                </div>
            </div>
        );
    };

    return (
        <section
            id="skills"
            className={`section skills-section reveal ${isSectionVisible ? 'active' : ''}`}
            ref={sectionRef}
        >
            <div className="container">
                <h2 className="section-title">Skills &amp; Expertise</h2>

                <div className="skills-layout-wrapper">
                    <div className="skills-visual">
                        <div className="visual-card glass-card">
                            <img
                                src="https://i.pinimg.com/originals/54/1f/1c/541f1c2e739aac67a89026fe0def22eb.gif"
                                alt="Developer workspace visual"
                                className="pinterest-gif"
                            />
                            <div className="visual-overlay"></div>
                        </div>
                    </div>

                    <div className="skills-marquee-container">
                        {marqueeRows.map((row, index) => (
                            <MarqueeRow
                                key={index}
                                skills={row.skills}
                                direction={row.direction}
                            />
                        ))}
                    </div>
                </div>
            </div>

            {/* Reactive Detail Overlay */}
            <div
                className={`reactive-detail-overlay ${selectedSkill ? 'active' : ''}`}
                onClick={() => setSelectedSkill(null)}
            >
                {selectedSkill && (
                    <div className="detail-content" onClick={(e) => e.stopPropagation()}>
                        <i
                            className="bx bx-x close-detail"
                            onClick={() => setSelectedSkill(null)}
                        ></i>

                        <div className="detail-header">
                            <img src={selectedSkill.icon} alt={selectedSkill.name} className="detail-icon" />
                            <div className="detail-info">
                                <span className="detail-category">{selectedSkill.category}</span>
                                <h2>{selectedSkill.name}</h2>
                            </div>
                        </div>

                        <div className="detail-body">
                            <p>{selectedSkill.description}</p>

                            <div className="skill-stats">
                                <div className="stat-item">
                                    <span className="stat-label">Focus</span>
                                    <span className="stat-value">{selectedSkill.level}</span>
                                </div>
                                <div className="stat-item">
                                    <span className="stat-label">Applied In</span>
                                    <span className="stat-value">{selectedSkill.context}</span>
                                </div>
                            </div>

                            <div className="detail-actions">
                                <a
                                    href="#projects"
                                    className="see-projects-btn"
                                    onClick={() => setSelectedSkill(null)}
                                >
                                    <span>Explore Projects</span>
                                    <i className='bx bx-right-arrow-alt'></i>
                                </a>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </section>
    );
};

export default Skills;
