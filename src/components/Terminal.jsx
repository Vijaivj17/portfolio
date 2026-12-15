import { useState, useRef, useEffect } from 'react';
import { PROFILE } from '../constants';
import './Terminal.css';

const Terminal = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [history, setHistory] = useState([
        "Welcome to Vijai's Shell (v1.0.4)",
        "Type 'help' to see available commands."
    ]);
    const [input, setInput] = useState('');
    const [pendingAction, setPendingAction] = useState(null);
    const [position, setPosition] = useState({ x: -1, y: -1 }); // Initial hidden position
    const terminalRef = useRef(null);
    const isDragging = useRef(false);
    const offset = useRef({ x: 0, y: 0 });

    const commands = {
        help: "Available: about, skills, projects, contact, resume, clear, cd [section], kill, whoami",
        about: "Vijai T: Full Stack Developer & Data Analytics Engineer (B.E. CSE, CGPA 7.5).",
        skills: "Java, Python, HTML5, CSS3, JavaScript (ES6), REST APIs, Chart.js, Flask, MySQL, Power BI, Excel, Git.",
        projects: "Featured: Client Management, Zudio Sales Analysis Dashboard, Sales Analytics Web App.",
        whoami: "Vijai T — Full Stack Developer | Data Analytics Engineer.",
        contact: `Email: ${PROFILE.email} | Phone: ${PROFILE.phone} | GitHub: ${PROFILE.githubUsername}`,
        resume: "Opening resume.pdf...",
        clear: "clear",
        kill: "kill",
        exit: "kill"
    };

    const scrollToSection = (sectionId) => {
        const element = document.getElementById(sectionId);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
            return true;
        }
        return false;
    };

    const handleCommand = (e) => {
        if (e.key === 'Enter') {
            const rawInput = input.toLowerCase().trim();

            // Handle Interactive flows (y/n)
            if (pendingAction && (rawInput === 'y' || rawInput === 'yes')) {
                scrollToSection(pendingAction);
                setHistory(prev => [...prev, `> ${input}`, `Navigating to ${pendingAction}...`]);
                setPendingAction(null);
                setInput('');
                return;
            } else if (pendingAction && (rawInput === 'n' || rawInput === 'no')) {
                setHistory(prev => [...prev, `> ${input}`, "Action cancelled."]);
                setPendingAction(null);
                setInput('');
                return;
            }

            const parts = rawInput.split(' ');
            const cmd = parts[0];
            const arg = parts[1];

            let response = commands[cmd] || `Command not found: ${cmd}. Type 'help' for assistance.`;

            if (cmd === 'clear') {
                setHistory([]);
            } else if (cmd === 'kill' || cmd === 'exit') {
                setIsOpen(false);
            } else if (cmd === 'ls') {
                if (arg === 'skills') {
                    response = "Skills: Java, Python, HTML5, CSS3, JavaScript, MySQL, Power BI, Excel. \nGo to skills section? (y/n)";
                    setPendingAction('skills');
                } else if (arg === 'projects') {
                    response = "Projects: Client Management, Zudio Sales Analysis Dashboard, Sales Analytics Web App. \nGo to projects section? (y/n)";
                    setPendingAction('projects');
                } else {
                    response = "Usage: ls [skills|projects]";
                }
                setHistory(prev => [...prev, `> ${input}`, response]);
            } else if (cmd === 'cd') {
                if (scrollToSection(arg)) {
                    response = `Navigating to ${arg}...`;
                } else {
                    response = `Section not found: ${arg}. Try: home, projects, skills, about, contact`;
                }
                setHistory(prev => [...prev, `> ${input}`, response]);
            } else {
                setHistory(prev => [...prev, `> ${input}`, response]);
            }

            if (cmd === 'resume') {
                window.open(PROFILE.resumeUrl, '_blank');
            }

            setInput('');
        }
    };

    // Initialize position after component mounts if hidden
    useEffect(() => {
        if (position.x === -1) {
            setPosition({ x: window.innerWidth - 350, y: window.innerHeight - 300 });
        }
    }, [position]);

    const handleMouseDown = (e) => {
        if (e.target.closest('.terminal-header')) {
            isDragging.current = true;
            offset.current = {
                x: e.clientX - position.x,
                y: e.clientY - position.y
            };
        }
    };

    useEffect(() => {
        const handleKeyDown = (e) => {
            if (e.ctrlKey && e.key === '`') {
                setIsOpen(prev => !prev);
            }
        };

        const handleMouseMove = (e) => {
            if (isDragging.current && terminalRef.current) {
                setPosition({
                    x: e.clientX - offset.current.x,
                    y: e.clientY - offset.current.y
                });
            }
        };

        const handleMouseUp = () => {
            isDragging.current = false;
        };

        window.addEventListener('keydown', handleKeyDown);
        window.addEventListener('mousemove', handleMouseMove);
        window.addEventListener('mouseup', handleMouseUp);
        return () => {
            window.removeEventListener('keydown', handleKeyDown);
            window.removeEventListener('mousemove', handleMouseMove);
            window.removeEventListener('mouseup', handleMouseUp);
        };
    }, []);

    if (!isOpen) {
        return (
            <div className="terminal-launcher" onClick={() => setIsOpen(true)}>
                <i className='bx bx-terminal'></i>
                <span>Shell</span>
            </div>
        );
    }

    return (
        <div
            ref={terminalRef}
            className="terminal-container fade-in"
            style={{ left: position.x, top: position.y }}
            onMouseDown={handleMouseDown}
        >
            <div className="terminal-header">
                <div className="terminal-dots">
                    <span className="dot red" onClick={() => setIsOpen(false)}></span>
                    <span className="dot yellow"></span>
                    <span className="dot green"></span>
                </div>
                <div className="terminal-title">vijai@portfolio:~$</div>
            </div>
            <div className="terminal-body" onClick={() => document.getElementById('term-input').focus()}>
                <div className="terminal-history">
                    {history.map((line, i) => (
                        <div key={i} className="terminal-line">{line}</div>
                    ))}
                </div>
                <div className="terminal-input-area">
                    <span className="prompt">&gt; </span>
                    <input
                        id="term-input"
                        type="text"
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        onKeyDown={handleCommand}
                        autoFocus
                        spellCheck="false"
                    />
                </div>
            </div>
        </div>
    );
};

export default Terminal;
