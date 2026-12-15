import { useState } from 'react';
import { PROFILE } from '../constants';
import './Contact.css';

const Contact = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        message: ''
    });
    const [status, setStatus] = useState({ loading: false, message: '' });
    const isSuccess = status.message.includes('successfully') || status.message.includes('Opening');
    const isError = status.message.includes('Oops!');

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setStatus({ loading: true, message: '' });

        const scriptURL = import.meta.env.VITE_GOOGLE_SCRIPT_URL;
        const hasConfiguredScript =
            scriptURL && !scriptURL.includes('YOUR_GOOGLE_SCRIPT_ID');

        if (!hasConfiguredScript) {
            const subject = encodeURIComponent(`Portfolio Inquiry from ${formData.name}`);
            const body = encodeURIComponent(
                `Name: ${formData.name}\nEmail: ${formData.email}\n\n${formData.message}`
            );
            window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
            setStatus({
                loading: false,
                message: `Opening your email client to send directly to ${PROFILE.email}.`
            });
            setFormData({ name: '', email: '', message: '' });
            setTimeout(() => {
                setStatus({ loading: false, message: '' });
            }, 5000);
            return;
        }

        try {
            await fetch(scriptURL, {
                method: 'POST',
                mode: 'no-cors',
                body: new FormData(e.target)
            });

            setStatus({
                loading: false,
                message: 'Thank you! Your message has been sent successfully.'
            });
            setFormData({ name: '', email: '', message: '' });

            setTimeout(() => {
                setStatus({ loading: false, message: '' });
            }, 5000);
        } catch (error) {
            console.error('Error!', error.message);
            setStatus({
                loading: false,
                message: 'Oops! Something went wrong. Please email directly.'
            });
        }
    };

    return (
        <section id="contact" className="section contact-section">
            <div className="container">
                <h2 className="section-title">Get In Touch</h2>
                <p className="contact-subtitle">
                    Seeking an entry-level Software Engineer or Data Analytics role. Let's connect!
                </p>

                <div className="contact-direct-links">
                    <a href={`mailto:${PROFILE.email}`} className="contact-chip">
                        <i className='bx bx-envelope'></i>
                        <span>{PROFILE.email}</span>
                    </a>
                    <a href={`tel:${PROFILE.phone.replace(/\s+/g, '')}`} className="contact-chip">
                        <i className='bx bx-phone'></i>
                        <span>{PROFILE.phone}</span>
                    </a>
                    <span className="contact-chip">
                        <i className='bx bx-map-pin'></i>
                        <span>{PROFILE.location}</span>
                    </span>
                </div>

                <form className="contact-form glass-card" onSubmit={handleSubmit}>
                    <div className="form-group">
                        <input
                            type="text"
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            placeholder="Your Name"
                            required
                            className="form-input"
                        />
                    </div>

                    <div className="form-group">
                        <input
                            type="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            placeholder="Your Email"
                            required
                            className="form-input"
                        />
                    </div>

                    <div className="form-group">
                        <textarea
                            name="message"
                            value={formData.message}
                            onChange={handleChange}
                            placeholder="Your Message"
                            rows="6"
                            required
                            className="form-input"
                        ></textarea>
                    </div>

                    <div className="submit-btn-wrapper">
                        <button
                            type="submit"
                            className={`contact-submit-btn ${status.loading ? 'is-sending' : ''} ${isSuccess ? 'is-sent' : ''}`}
                            disabled={status.loading}
                        >
                            <span className="contact-submit-label">
                                {status.loading ? 'Sending...' : isSuccess ? 'Sent' : isError ? 'Try Again' : 'Send Message'}
                            </span>
                            <span className="contact-submit-icon" aria-hidden="true">
                                {status.loading ? <span className="spinner" /> : isSuccess ? <span className="checkmark">✓</span> : isError ? <span className="retry-icon">↺</span> : <span className="arrow-icon">→</span>}
                            </span>
                        </button>
                    </div>

                    {status.message && (
                        <div className="form-message success">
                            {status.message}
                        </div>
                    )}
                </form>
            </div>
        </section>
    );
};

export default Contact;
