import { useEffect, useRef, useState } from 'react';
import emailjs from '@emailjs/browser';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  Mail,
  MapPin,
  Phone,
  Send,
  Github,
  Linkedin,
  Instagram,
  CheckCircle,
  Loader2,
  AlertCircle,
} from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const contactInfo = [
  {
    icon: Mail,
    label: 'Email',
    value: 'aymanebenkadir@gmail.com',
    href: 'mailto:aymanebenkadir@gmail.com',
  },
  {
    icon: Phone,
    label: 'Phone',
    value: '+212 647212568',
    href: 'tel:+212647212568',
  },
  {
    icon: MapPin,
    label: 'Location',
    value: 'Rabat, Morocco',
    href: '#',
  },
];

const socialLinks = [
  {
    icon: Github,
    label: 'GitHub',
    href: 'https://github.com/AymaneBenkadir3',
  },
  {
    icon: Linkedin,
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/aymane-benkadir-7a9567295/',
  },
  {
    icon: Instagram,
    label: 'Instagram',
    href: 'https://instagram.com',
  },
];

export function Contact() {
  const sectionRef = useRef<HTMLElement>(null);
  const triggersRef = useRef<ScrollTrigger[]>([]);

  const [formState, setFormState] = useState({
    name: '',
    email: '',
    message: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isError, setIsError] = useState(false);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const titleTrigger = ScrollTrigger.create({
        trigger: '.contact-title',
        start: 'top 80%',
        onEnter: () => {
          gsap.fromTo(
            '.contact-title',
            { opacity: 0, y: 30 },
            { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' }
          );
        },
        once: true,
      });
      triggersRef.current.push(titleTrigger);

      const contentTrigger = ScrollTrigger.create({
        trigger: '.contact-content',
        start: 'top 80%',
        onEnter: () => {
          gsap.fromTo(
            '.contact-info',
            { opacity: 0, x: -30 },
            { opacity: 1, x: 0, duration: 0.8, delay: 0.2, ease: 'power3.out' }
          );
          gsap.fromTo(
            '.contact-form',
            { opacity: 0, x: 30 },
            { opacity: 1, x: 0, duration: 0.8, delay: 0.3, ease: 'power3.out' }
          );
        },
        once: true,
      });
      triggersRef.current.push(contentTrigger);
    }, sectionRef);

    return () => {
      triggersRef.current.forEach((trigger) => trigger.kill());
      triggersRef.current = [];
      ctx.revert();
    };
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setIsSubmitted(false);
    setIsError(false);

    try {
      await emailjs.send(
        'service_6lqlozj',
        'template_iz6nyjt',
        {
          from_name: formState.name,
          from_email: formState.email,
          message: formState.message,
        },
        'jSsLEHRDFn11ccAqP'
      );

      setIsSubmitted(true);
      setFormState({
        name: '',
        email: '',
        message: '',
      });

      setTimeout(() => setIsSubmitted(false), 5000);
    } catch (error) {
      console.error('EmailJS error:', error);
      setIsError(true);
      setTimeout(() => setIsError(false), 5000);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormState((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="relative py-32 overflow-hidden"
    >
      <div className="absolute inset-0">
        <div className="absolute top-1/4 right-1/4 w-[600px] h-[600px] rounded-full bg-[var(--purple)] opacity-5 blur-[200px]" />
        <div className="absolute bottom-1/4 left-1/4 w-[500px] h-[500px] rounded-full bg-[var(--cyan)] opacity-5 blur-[150px]" />

        <div
          className="absolute bottom-0 left-0 right-0 h-1/2 opacity-10"
          style={{
            backgroundImage: `linear-gradient(rgba(0, 240, 255, 0.3) 1px, transparent 1px),
                             linear-gradient(90deg, rgba(0, 240, 255, 0.3) 1px, transparent 1px)`,
            backgroundSize: '50px 50px',
            transform: 'perspective(500px) rotateX(60deg)',
            transformOrigin: 'bottom',
          }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="contact-title text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-6">
            <Mail size={16} className="text-[var(--cyan)]" />
            <span className="text-sm text-white/80">Get In Touch</span>
          </div>

          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            <span className="text-white">Let's Work </span>
            <span className="gradient-text">Together</span>
          </h2>

          <p className="max-w-2xl mx-auto text-white/60 text-lg">
            Have a project in mind? I'd love to hear about it. Send me a message
            and let's create something amazing.
          </p>
        </div>

        <div className="contact-content grid lg:grid-cols-2 gap-12">
          <div className="contact-info space-y-8">
            <div className="space-y-4">
              {contactInfo.map((item, index) => (
                <a
                  key={index}
                  href={item.href}
                  className="flex items-center gap-4 p-4 rounded-xl glass hover:bg-white/10 transition-all duration-300 group"
                >
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[var(--cyan)]/20 to-[var(--purple)]/20 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <item.icon size={20} className="text-[var(--cyan)]" />
                  </div>
                  <div>
                    <div className="text-sm text-white/60">{item.label}</div>
                    <div className="text-white font-medium">{item.value}</div>
                  </div>
                </a>
              ))}
            </div>

            <div>
              <h3 className="text-white font-semibold mb-4">Follow Me</h3>
              <div className="flex gap-4">
                {socialLinks.map((social, index) => (
                  <a
                    key={index}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 rounded-xl glass flex items-center justify-center hover:bg-[var(--cyan)]/20 hover:scale-110 transition-all duration-300 group"
                    aria-label={social.label}
                  >
                    <social.icon
                      size={20}
                      className="text-white/70 group-hover:text-[var(--cyan)] transition-colors duration-300"
                    />
                  </a>
                ))}
              </div>
            </div>

            <div className="p-6 rounded-2xl glass border border-[var(--cyan)]/20">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-3 h-3 rounded-full bg-green-500 animate-pulse" />
                <span className="text-white font-medium">Available for work</span>
              </div>
              <p className="text-white/60 text-sm">
                I'm currently open to new opportunities and interesting projects.
                Let's discuss how I can help bring your ideas to life.
              </p>
            </div>
          </div>

          <div className="contact-form">
            <form
              onSubmit={handleSubmit}
              className="p-8 rounded-2xl glass space-y-6"
            >
              {isError && (
                <div className="flex items-start gap-3 rounded-xl border border-red-400/30 bg-red-500/10 p-4">
                  <AlertCircle size={18} className="mt-0.5 text-red-400" />
                  <p className="text-sm text-red-200">
                    Something went wrong while sending your message. Please try again.
                  </p>
                </div>
              )}

              <div className="grid sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-white/80 text-sm mb-2">
                    Your Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formState.name}
                    onChange={handleChange}
                    required
                    placeholder="Aymane"
                    className="input-field"
                  />
                </div>

                <div>
                  <label className="block text-white/80 text-sm mb-2">
                    Your Email
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formState.email}
                    onChange={handleChange}
                    required
                    placeholder="Aymaneben@gmail.com"
                    className="input-field"
                  />
                </div>
              </div>

              <div>
                <label className="block text-white/80 text-sm mb-2">
                  Your Message
                </label>
                <textarea
                  name="message"
                  value={formState.message}
                  onChange={handleChange}
                  required
                  rows={5}
                  placeholder="Tell me about your project..."
                  className="input-field resize-none"
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting || isSubmitted}
                className={`w-full btn-primary flex items-center justify-center gap-2 ${
                  isSubmitting || isSubmitted ? 'opacity-70 cursor-not-allowed' : ''
                }`}
              >
                {isSubmitting ? (
                  <>
                    <Loader2 size={18} className="animate-spin" />
                    Sending...
                  </>
                ) : isSubmitted ? (
                  <>
                    <CheckCircle size={18} />
                    Message Sent!
                  </>
                ) : (
                  <>
                    <Send size={18} />
                    Send Message
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}