import { useState, useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Phone, Mail, MapPin, Clock, Send, CheckCircle } from 'lucide-react';
import AnimatedSection from '../components/AnimatedSection';

const contactInfo = [
  {
    icon: <Phone className="w-5 h-5" />,
    label: 'Phone',
    value: '+91 98765 43210',
    sub: 'Mon–Sat, 8 AM – 8 PM',
    color: '#f59e0b',
  },
  {
    icon: <Mail className="w-5 h-5" />,
    label: 'Email',
    value: 'info@kavitashree.edu.in',
    sub: 'Response within 24 hours',
    color: '#3b82f6',
  },
  {
    icon: <MapPin className="w-5 h-5" />,
    label: 'Address',
    value: '42, Vidya Nagar, Sector 18',
    sub: 'Noida, UP – 201301',
    color: '#10b981',
  },
  {
    icon: <Clock className="w-5 h-5" />,
    label: 'Hours',
    value: 'Mon – Saturday',
    sub: '8:00 AM – 8:00 PM IST',
    color: '#8b5cf6',
  },
];

const faqs = [
  {
    q: 'When do the new batches start?',
    a: 'New batches for JEE and NEET start in April and October. Foundation and Board batches start in June. Contact us for exact dates.',
  },
  {
    q: 'Is there a scholarship program?',
    a: 'Yes! We offer merit-based scholarships of 25%, 50%, and 100% fee waivers based on our entrance test performance.',
  },
  {
    q: 'Do you offer online classes?',
    a: 'We offer a hybrid model — live online sessions are available for all programs with recorded access for missed classes.',
  },
  {
    q: 'What is the student-to-teacher ratio?',
    a: 'We maintain a maximum of 35 students per batch to ensure personalized attention and doubt resolution for every student.',
  },
  {
    q: 'Can I switch between programs?',
    a: 'Yes, students can switch programs within the first 30 days subject to seat availability and a counselling session.',
  },
];

function FAQItem({ faq }: { faq: (typeof faqs)[0]; index?: number }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.9', 'center 0.7'] });
  const opacity = useTransform(scrollYProgress, [0, 1], [0, 1]);
  const y = useTransform(scrollYProgress, [0, 1], [20, 0]);

  return (
    <motion.div ref={ref} style={{ opacity, y }}>
      <div className="border border-gray-100 rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow">
        <button
          onClick={() => setOpen(!open)}
          className="w-full flex items-center justify-between gap-4 p-5 text-left bg-white hover:bg-amber-50/30 transition-colors"
        >
          <span className="font-semibold text-gray-900 text-sm">{faq.q}</span>
          <span
            className={`shrink-0 w-6 h-6 rounded-full flex items-center justify-center text-sm font-bold transition-all duration-300 ${
              open ? 'bg-amber-500 text-white rotate-45' : 'bg-gray-100 text-gray-600'
            }`}
          >
            +
          </span>
        </button>
        <motion.div
          initial={false}
          animate={{ height: open ? 'auto' : 0, opacity: open ? 1 : 0 }}
          transition={{ duration: 0.3 }}
          className="overflow-hidden"
        >
          <p className="px-5 pb-5 text-sm text-gray-600 leading-relaxed border-t border-gray-50 pt-3">
            {faq.a}
          </p>
        </motion.div>
      </div>
    </motion.div>
  );
}

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    course: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="pt-16">
      {/* Hero */}
      <section className="py-20 bg-gradient-to-br from-amber-50 via-white to-orange-50 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-80 h-80 bg-amber-200/20 rounded-full blur-3xl" />
        <div className="max-w-4xl mx-auto px-6 text-center relative">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-block bg-amber-100 text-amber-700 text-xs font-bold tracking-widest uppercase px-4 py-2 rounded-full mb-6 border border-amber-200"
          >
            Get In Touch
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
            className="text-4xl lg:text-5xl font-black text-gray-900 mb-5"
            style={{ fontFamily: 'Playfair Display, serif' }}
          >
            Let's Begin Your{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-500 to-orange-600">
              Success Story
            </span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="text-gray-600 max-w-xl mx-auto"
          >
            Have questions or ready to enroll? Reach out and our academic counselors will guide you every step of the way.
          </motion.p>
        </div>
      </section>

      {/* Contact Cards */}
      <section className="py-12 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {contactInfo.map((c, i) => {
              const ref = useRef<HTMLDivElement>(null);
              const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.9', 'center 0.65'] });
              const opacity = useTransform(scrollYProgress, [0, 1], [0, 1]);
              const y = useTransform(scrollYProgress, [0, 1], [30, 0]);
              return (
                <motion.div key={i} ref={ref} style={{ opacity, y }}>
                  <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-md hover:shadow-xl hover:border-amber-200 transition-all duration-300 group text-center hover:-translate-y-1">
                    <div
                      className="w-12 h-12 rounded-xl flex items-center justify-center mx-auto mb-3 group-hover:scale-110 transition-transform"
                      style={{ backgroundColor: c.color + '15', color: c.color }}
                    >
                      {c.icon}
                    </div>
                    <p className="text-xs text-gray-400 font-semibold uppercase tracking-wide mb-1">{c.label}</p>
                    <p className="font-bold text-gray-900 text-sm">{c.value}</p>
                    <p className="text-xs text-gray-400 mt-1">{c.sub}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Form + Map */}
      <section className="py-20 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-10">
            {/* Form */}
            <AnimatedSection direction="left">
              <div className="bg-white rounded-2xl p-8 shadow-xl border border-gray-100">
                <h2 className="text-2xl font-black text-gray-900 mb-2">Book Free Counselling</h2>
                <p className="text-sm text-gray-500 mb-6">Fill in your details and we'll call you back within 2 hours.</p>

                {submitted ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center py-10"
                  >
                    <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-4">
                      <CheckCircle className="w-8 h-8 text-green-500" />
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">Thank You!</h3>
                    <p className="text-gray-500 text-sm">
                      We've received your enquiry. Our counsellor will call you within 2 hours.
                    </p>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold text-gray-700 mb-1.5">Full Name *</label>
                        <input
                          type="text"
                          name="name"
                          required
                          value={formData.name}
                          onChange={handleChange}
                          placeholder="Arjun Sharma"
                          className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-amber-400 focus:ring-2 focus:ring-amber-100 transition-all"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-gray-700 mb-1.5">Phone *</label>
                        <input
                          type="tel"
                          name="phone"
                          required
                          value={formData.phone}
                          onChange={handleChange}
                          placeholder="+91 98765 43210"
                          className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-amber-400 focus:ring-2 focus:ring-amber-100 transition-all"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-gray-700 mb-1.5">Email Address</label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="student@email.com"
                        className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-amber-400 focus:ring-2 focus:ring-amber-100 transition-all"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-gray-700 mb-1.5">Interested Course *</label>
                      <select
                        name="course"
                        required
                        value={formData.course}
                        onChange={handleChange}
                        className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-amber-400 focus:ring-2 focus:ring-amber-100 transition-all bg-white"
                      >
                        <option value="">Select a program</option>
                        <option>JEE Main & Advanced</option>
                        <option>NEET Preparation</option>
                        <option>Board Excellence (11-12)</option>
                        <option>Foundation Program (8-10)</option>
                        <option>Commerce & CA Foundation</option>
                        <option>Olympiad Training</option>
                        <option>Free Counselling Only</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-gray-700 mb-1.5">Your Message</label>
                      <textarea
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        rows={3}
                        placeholder="Any specific doubts, requirements, or questions..."
                        className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-amber-400 focus:ring-2 focus:ring-amber-100 transition-all resize-none"
                      />
                    </div>
                    <button
                      type="submit"
                      className="w-full py-3.5 bg-gradient-to-r from-amber-400 to-orange-500 text-white font-bold rounded-xl flex items-center justify-center gap-2 hover:shadow-lg hover:shadow-amber-200 hover:scale-[1.02] transition-all duration-300 text-sm"
                    >
                      <Send className="w-4 h-4" />
                      Submit Enquiry
                    </button>
                    <p className="text-xs text-gray-400 text-center">
                      By submitting, you agree to our privacy policy. We never spam.
                    </p>
                  </form>
                )}
              </div>
            </AnimatedSection>

            {/* Map + Info */}
            <AnimatedSection direction="right">
              <div className="flex flex-col gap-6 h-full">
                {/* Map Placeholder */}
                <div className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-2xl overflow-hidden border border-amber-100 h-64 relative flex items-center justify-center shadow-md">
                  <div className="absolute inset-0 bg-gradient-to-br from-amber-100/60 to-orange-100/60" />
                  <div className="relative text-center">
                    <div className="text-5xl mb-3">📍</div>
                    <p className="font-bold text-gray-800">42, Vidya Nagar, Sector 18</p>
                    <p className="text-sm text-gray-600">Noida, UP – 201301</p>
                    <a
                      href="https://maps.google.com"
                      target="_blank"
                      rel="noreferrer"
                      className="mt-3 inline-block text-xs font-semibold text-amber-600 bg-white px-4 py-2 rounded-lg shadow-sm border border-amber-200 hover:bg-amber-50 transition-colors"
                    >
                      Open in Google Maps →
                    </a>
                  </div>
                </div>

                {/* Campus info cards */}
                <div className="grid grid-cols-2 gap-4">
                  {[
                    { icon: '🏫', label: 'Main Campus', value: 'Sector 18, Noida', color: '#f59e0b' },
                    { icon: '📡', label: 'Online Hub', value: 'kavitashree.edu.in', color: '#3b82f6' },
                    { icon: '🌐', label: 'Study Centres', value: '3 Locations', color: '#10b981' },
                    { icon: '🎓', label: 'Batch Size', value: 'Max 35 Students', color: '#8b5cf6' },
                  ].map((item, i) => (
                    <div key={i} className="bg-white rounded-xl p-4 border border-gray-100 shadow-sm flex items-center gap-3 hover:border-amber-200 transition-colors">
                      <div
                        className="w-9 h-9 rounded-lg flex items-center justify-center text-lg shrink-0"
                        style={{ backgroundColor: item.color + '15' }}
                      >
                        {item.icon}
                      </div>
                      <div>
                        <p className="text-xs text-gray-400">{item.label}</p>
                        <p className="text-xs font-semibold text-gray-900">{item.value}</p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Quick enquiry */}
                <div className="bg-gradient-to-br from-amber-400 to-orange-500 rounded-2xl p-5 text-white">
                  <h4 className="font-bold mb-1 text-sm">Prefer to call directly?</h4>
                  <p className="text-white/80 text-xs mb-3">Our team is available Mon–Sat, 8 AM to 8 PM.</p>
                  <div className="flex items-center gap-2 text-lg font-black">
                    <Phone className="w-5 h-5" />
                    +91 98765 43210
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 bg-white">
        <div className="max-w-3xl mx-auto px-6">
          <AnimatedSection className="text-center mb-12">
            <p className="text-xs font-bold tracking-widest uppercase text-amber-600 mb-2">Common Questions</p>
            <h2 className="text-3xl font-black text-gray-900">Frequently Asked Questions</h2>
          </AnimatedSection>
          <div className="flex flex-col gap-3">
            {faqs.map((faq, i) => (
              <FAQItem key={i} faq={faq} index={i} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
