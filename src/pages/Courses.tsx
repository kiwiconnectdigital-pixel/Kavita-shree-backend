import { useRef, useState } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Clock, Users, BarChart2, CheckCircle, ChevronDown, ChevronUp, ArrowRight } from 'lucide-react';
import AnimatedSection from '../components/AnimatedSection';

const courses = [
  {
    id: 'jee',
    title: 'JEE Main & Advanced',
    subtitle: 'Engineering Excellence Program',
    icon: '⚙️',
    duration: '2 Years',
    students: '2,400+',
    level: 'Class 11 & 12',
    color: '#f59e0b',
    bg: 'from-amber-50 to-orange-50',
    border: 'border-amber-200',
    badge: 'Most Popular',
    price: '₹1,20,000 / year',
    desc: 'A comprehensive 2-year program designed to take students from fundamentals to IIT-level mastery. Our structured curriculum covers all three subjects with 1,500+ practice problems and mock tests.',
    highlights: [
      'Full syllabus coverage: Physics, Chemistry, Math',
      '500+ hours of live instruction',
      'Weekly full-length mock tests',
      'PYQ analysis (2015–2024)',
      'Personalized weak-area coaching',
      'Digital notes + printed study packs',
    ],
    syllabus: ['Mechanics & Thermodynamics', 'Organic & Inorganic Chemistry', 'Calculus & Algebra', 'Waves & Optics', 'Electrochemistry', 'Coordinate Geometry & Vectors'],
  },
  {
    id: 'neet',
    title: 'NEET Preparation',
    subtitle: 'Medical Entrance Mastery',
    icon: '🔬',
    duration: '2 Years',
    students: '1,800+',
    level: 'Class 11 & 12',
    color: '#10b981',
    bg: 'from-emerald-50 to-teal-50',
    border: 'border-emerald-200',
    badge: 'High Demand',
    price: '₹1,10,000 / year',
    desc: 'Focused medical entrance coaching covering Biology, Physics, and Chemistry with special emphasis on NCERT mastery and high-yield topic analysis from past NEET papers.',
    highlights: [
      'NCERT-first approach with in-depth analysis',
      '400+ Biology diagrams and HD illustrations',
      'Chapter-wise MCQ banks (5000+ Qs)',
      'Monthly NEET pattern mock exams',
      'Botany & Zoology specialist sessions',
      'Crash course available in May',
    ],
    syllabus: ['Human Physiology & Anatomy', 'Plant Biology & Ecology', 'Organic Chemistry Mechanisms', 'Genetics & Evolution', 'Physics for NEET', 'Cell Biology & Biotechnology'],
  },
  {
    id: 'board',
    title: 'Board Excellence',
    subtitle: 'Class 11 & 12 Science',
    icon: '📚',
    duration: '1 Year',
    students: '3,200+',
    level: 'Class 11 or 12',
    color: '#3b82f6',
    bg: 'from-blue-50 to-indigo-50',
    border: 'border-blue-200',
    badge: 'Guaranteed 90%+',
    price: '₹75,000 / year',
    desc: 'Tailored for CBSE and state board students targeting 90%+ marks. Comprehensive chapter coverage, regular assessments, and exam strategy sessions ensure maximum performance.',
    highlights: [
      'Board-pattern question practice',
      'Chapter summaries & formula sheets',
      'Internal assessment preparation',
      '12 full-length practice papers',
      'Exam writing strategy sessions',
      'Parent progress reports monthly',
    ],
    syllabus: ['All CBSE Science Chapters', 'Math – Calculus, Statistics, Algebra', 'English Core & Elective', 'Physical Education basics', 'Project & Practical guidance', 'Revision modules per chapter'],
  },
  {
    id: 'foundation',
    title: 'Foundation Program',
    subtitle: 'Class 8 – 10 Base Building',
    icon: '🏗️',
    duration: '1-3 Years',
    students: '1,200+',
    level: 'Class 8, 9, 10',
    color: '#8b5cf6',
    bg: 'from-violet-50 to-purple-50',
    border: 'border-violet-200',
    badge: 'Early Advantage',
    price: '₹55,000 / year',
    desc: 'Build unshakeable fundamentals in Science and Mathematics from Class 8 onwards. Early start means more time, less stress, and stronger conceptual clarity for Class 11 & beyond.',
    highlights: [
      'Concept-first learning methodology',
      'Mental math & problem-solving skills',
      'Olympiad preparation (NSO, IMO)',
      'Board exam alignment (Classes 9 & 10)',
      'Inter-school competition coaching',
      'Science project & lab sessions',
    ],
    syllabus: ['Number Systems & Algebra', 'Geometry & Mensuration', 'Basic Physics Concepts', 'Chemistry Fundamentals', 'Biology & Life Sciences', 'Logical Reasoning & Aptitude'],
  },
  {
    id: 'commerce',
    title: 'Commerce & CA Foundation',
    subtitle: 'Accounts, Business & CA Prep',
    icon: '📊',
    duration: '1-2 Years',
    students: '800+',
    level: 'Class 11-12 & CA Aspirants',
    color: '#f43f5e',
    bg: 'from-rose-50 to-pink-50',
    border: 'border-rose-200',
    badge: 'New Batch',
    price: '₹80,000 / year',
    desc: 'Specialised program for commerce students covering Accountancy, Economics, Business Studies, and a dedicated CA Foundation track with ICAI-aligned syllabus.',
    highlights: [
      'ICAI CA Foundation full syllabus',
      'Tally & practical accounts sessions',
      'Case study based Economics lessons',
      'Business law & ethics coverage',
      'Mock exams in ICAI pattern',
      'Interview & presentation skills',
    ],
    syllabus: ['Financial Accounting', 'Business Economics', 'Business Law Essentials', 'Quantitative Aptitude', 'Business Studies CBSE', 'GST & Taxation Basics'],
  },
  {
    id: 'olympiad',
    title: 'Olympiad Training',
    subtitle: 'National & International Competitions',
    icon: '🌏',
    duration: '6 Months',
    students: '400+',
    level: 'Class 5 – 12',
    color: '#06b6d4',
    bg: 'from-cyan-50 to-sky-50',
    border: 'border-cyan-200',
    badge: 'Elite Program',
    price: '₹35,000 / 6 months',
    desc: 'Intensive training for NSO, IMO, NTSE, SOF, and international olympiads. Problem-solving workshops, past paper analysis, and national-level mock competitions included.',
    highlights: [
      'IMO, NSO, NTSE, SOF preparation',
      'Weekly problem-solving tournaments',
      'National mock olympiad exams',
      'Medal winners as mentors',
      'Brain training & speed math',
      'Certificate & award guidance',
    ],
    syllabus: ['Advanced Problem Solving', 'Olympiad Pattern Mathematics', 'Science Olympiad Topics', 'Logical & Verbal Reasoning', 'Data Interpretation', 'Mental Ability & IQ Training'],
  },
];

function CourseCard({ course }: { course: (typeof courses)[0]; index?: number }) {
  const [expanded, setExpanded] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.9', 'center 0.65'] });
  const opacity = useTransform(scrollYProgress, [0, 1], [0, 1]);
  const y = useTransform(scrollYProgress, [0, 1], [40, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [0.95, 1]);

  return (
    <motion.div ref={ref} style={{ opacity, y, scale }}>
      <div className={`bg-gradient-to-br ${course.bg} border ${course.border} rounded-2xl overflow-hidden hover:shadow-xl transition-all duration-300 group`}>
        <div className="p-6">
          <div className="flex items-start justify-between gap-4 mb-4">
            <div className="flex items-start gap-3">
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl shrink-0"
                style={{ backgroundColor: course.color + '20' }}
              >
                {course.icon}
              </div>
              <div>
                <span
                  className="text-xs font-bold px-2.5 py-1 rounded-full mb-1 inline-block"
                  style={{ color: course.color, backgroundColor: course.color + '18' }}
                >
                  {course.badge}
                </span>
                <h3 className="font-black text-gray-900 text-lg leading-tight">{course.title}</h3>
                <p className="text-xs text-gray-500">{course.subtitle}</p>
              </div>
            </div>
            <div className="text-right shrink-0">
              <p className="text-sm font-black text-gray-900">{course.price}</p>
              <p className="text-xs text-gray-400">per annum</p>
            </div>
          </div>

          <p className="text-sm text-gray-600 mb-4 leading-relaxed">{course.desc}</p>

          <div className="flex flex-wrap gap-4 text-xs text-gray-500 mb-4">
            <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> {course.duration}</span>
            <span className="flex items-center gap-1"><Users className="w-3.5 h-3.5" /> {course.students} students</span>
            <span className="flex items-center gap-1"><BarChart2 className="w-3.5 h-3.5" /> {course.level}</span>
          </div>

          <button
            onClick={() => setExpanded(!expanded)}
            className="flex items-center gap-1.5 text-sm font-semibold transition-colors"
            style={{ color: course.color }}
          >
            {expanded ? 'Show Less' : 'View Details'}
            {expanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
          </button>
        </div>

        {/* Expandable Details */}
        <motion.div
          initial={false}
          animate={{ height: expanded ? 'auto' : 0, opacity: expanded ? 1 : 0 }}
          transition={{ duration: 0.3 }}
          className="overflow-hidden"
        >
          <div className="px-6 pb-6 border-t border-white/60 pt-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-bold text-gray-900 text-sm mb-3">✅ Key Highlights</h4>
                <ul className="space-y-2">
                  {course.highlights.map((h, i) => (
                    <li key={i} className="flex items-start gap-2 text-xs text-gray-600">
                      <CheckCircle className="w-3.5 h-3.5 shrink-0 mt-0.5" style={{ color: course.color }} />
                      {h}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h4 className="font-bold text-gray-900 text-sm mb-3">📖 Topics Covered</h4>
                <ul className="space-y-2">
                  {course.syllabus.map((s, i) => (
                    <li key={i} className="flex items-center gap-2 text-xs text-gray-600">
                      <span className="w-1.5 h-1.5 rounded-full shrink-0" style={{ backgroundColor: course.color }} />
                      {s}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="mt-5">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-5 py-2.5 text-white text-sm font-semibold rounded-xl shadow-md hover:scale-105 transition-all duration-200"
                style={{ backgroundColor: course.color }}
              >
                Enroll Now <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}

function CoursesSpine() {
  const spineRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: spineRef, offset: ['start 0.5', 'end 0.5'] });
  const lineH = useSpring(useTransform(scrollYProgress, [0, 1], ['0%', '100%']), { stiffness: 50, damping: 18 });
  return (
    <div ref={spineRef} className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-px pointer-events-none hidden lg:block">
      <div className="w-full h-full bg-amber-100" />
      <div className="absolute top-0 left-0 w-full overflow-hidden h-full">
        <motion.div style={{ height: lineH }} className="w-full bg-gradient-to-b from-amber-400 via-orange-400 to-rose-400" />
      </div>
    </div>
  );
}

export default function Courses() {
  return (
    <div className="pt-16">
      {/* Hero */}
      <section className="py-20 bg-gradient-to-br from-amber-50 via-white to-orange-50 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-80 h-80 bg-amber-200/20 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
        <div className="max-w-4xl mx-auto px-6 text-center relative">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-block bg-amber-100 text-amber-700 text-xs font-bold tracking-widest uppercase px-4 py-2 rounded-full mb-6 border border-amber-200"
          >
            Our Programs
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
            className="text-4xl lg:text-5xl font-black text-gray-900 mb-5"
            style={{ fontFamily: 'Playfair Display, serif' }}
          >
            Courses Built for{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-500 to-orange-600">
              Champions
            </span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="text-gray-600 max-w-2xl mx-auto leading-relaxed"
          >
            Every program is designed with updated syllabi, expert faculty, and real-time performance tracking.
            Choose the path that leads to your dream.
          </motion.p>
        </div>
      </section>

      {/* Courses Grid */}
      <section className="py-20 bg-white relative">
        <div className="max-w-6xl mx-auto px-6 relative">
          <CoursesSpine />
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {courses.map((c, i) => (
              <CourseCard key={c.id} course={c} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* Comparison Table */}
      <section className="py-20 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-5xl mx-auto px-6">
          <AnimatedSection className="text-center mb-12">
            <p className="text-xs font-bold tracking-widest uppercase text-amber-600 mb-2">At a Glance</p>
            <h2 className="text-3xl font-black text-gray-900">Compare Programs</h2>
          </AnimatedSection>
          <AnimatedSection>
            <div className="overflow-x-auto rounded-2xl shadow-md border border-gray-100">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-gradient-to-r from-amber-50 to-orange-50 border-b border-amber-100">
                    <th className="text-left p-4 font-bold text-gray-900">Program</th>
                    <th className="p-4 font-bold text-gray-900">Duration</th>
                    <th className="p-4 font-bold text-gray-900">Level</th>
                    <th className="p-4 font-bold text-gray-900">Fees / Year</th>
                    <th className="p-4 font-bold text-gray-900">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {courses.map((c, i) => (
                    <tr key={c.id} className={`border-b border-gray-100 hover:bg-amber-50/30 transition-colors ${i % 2 === 0 ? 'bg-white' : 'bg-gray-50/30'}`}>
                      <td className="p-4">
                        <div className="flex items-center gap-2">
                          <span className="text-lg">{c.icon}</span>
                          <span className="font-semibold text-gray-900">{c.title}</span>
                        </div>
                      </td>
                      <td className="p-4 text-center text-gray-600">{c.duration}</td>
                      <td className="p-4 text-center text-gray-600">{c.level}</td>
                      <td className="p-4 text-center font-semibold text-gray-900">{c.price}</td>
                      <td className="p-4 text-center">
                        <Link
                          to="/contact"
                          className="px-4 py-1.5 text-xs font-semibold rounded-lg text-white inline-block"
                          style={{ backgroundColor: c.color }}
                        >
                          Enroll
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 px-6">
        <div className="max-w-3xl mx-auto">
          <AnimatedSection>
            <div className="bg-gradient-to-br from-amber-400 to-orange-500 rounded-3xl p-10 text-center text-white shadow-2xl shadow-amber-200">
              <span className="text-4xl">🎓</span>
              <h2 className="text-2xl font-black mt-4 mb-3">Not Sure Which Course to Pick?</h2>
              <p className="text-white/80 mb-6 text-sm max-w-md mx-auto">
                Book a free 30-minute counselling session with our academic advisors. We'll help you find the perfect path.
              </p>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-7 py-3 bg-white text-orange-600 font-bold rounded-xl hover:bg-gray-50 transition-all duration-300 hover:scale-105 shadow-lg text-sm"
              >
                Book Free Counselling <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </div>
  );
}
