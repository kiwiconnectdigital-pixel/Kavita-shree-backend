import { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import { CheckCircle } from 'lucide-react';
import AnimatedSection from '../components/AnimatedSection';

const faculty = [
  { name: 'Dr. Kavita Sharma', role: 'Director & Math Expert', exp: '22 yrs', icon: '👩‍🏫', color: '#f59e0b' },
  { name: 'Prof. Rajesh Kumar', role: 'Physics HOD', exp: '18 yrs', icon: '⚛️', color: '#3b82f6' },
  { name: 'Dr. Sunita Patel', role: 'Biology Expert', exp: '15 yrs', icon: '🔬', color: '#10b981' },
  { name: 'Mr. Anil Verma', role: 'Chemistry HOD', exp: '20 yrs', icon: '🧪', color: '#8b5cf6' },
  { name: 'Ms. Prerna Singh', role: 'English & Aptitude', exp: '12 yrs', icon: '📝', color: '#f43f5e' },
  { name: 'Mr. Deepak Joshi', role: 'JEE Advanced Math', exp: '16 yrs', icon: '📐', color: '#06b6d4' },
];

const values = [
  { icon: '🎯', title: 'Academic Excellence', desc: 'We set high standards and provide the tools to achieve them consistently.' },
  { icon: '🤝', title: 'Student-First Culture', desc: 'Every decision we make prioritises the growth and wellbeing of our students.' },
  { icon: '💡', title: 'Innovative Teaching', desc: 'Blending traditional wisdom with modern pedagogy for lasting understanding.' },
  { icon: '🌱', title: 'Holistic Development', desc: 'Beyond marks — we build character, confidence, and critical thinking.' },
];

const milestones = [
  { year: '2008', event: 'Founded with 18 students', detail: 'A single room, a whiteboard, and an unwavering vision.', color: '#f59e0b' },
  { year: '2010', event: 'First Batch of 100 Students', detail: 'Word-of-mouth results brought the community to our doors.', color: '#10b981' },
  { year: '2013', event: 'State Topper Produced', detail: 'Ananya Rao scored 99.8% in CBSE — our first state-level star.', color: '#3b82f6' },
  { year: '2015', event: 'NEET Wing Launch', detail: 'Expanded to medical entrance with 6 specialist teachers.', color: '#8b5cf6' },
  { year: '2018', event: '1000+ Students Milestone', detail: 'Crossed a landmark of 1,000 active enrolled students.', color: '#f43f5e' },
  { year: '2021', event: 'Hybrid Learning Platform', detail: 'Full digital infrastructure launched serving remote learners.', color: '#06b6d4' },
  { year: '2023', event: '500th IIT Selection', detail: 'Celebrated 500 cumulative IIT/NIT selections — a historic moment.', color: '#f59e0b' },
  { year: '2024', event: 'National Award Winner', detail: 'Best Coaching Institute – North India, Education Excellence Awards.', color: '#10b981' },
];

function MilestoneTimeline() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 0.8', 'end 0.2'],
  });
  const lineH = useSpring(
    useTransform(scrollYProgress, [0, 1], ['0%', '100%']),
    { stiffness: 50, damping: 18 }
  );

  return (
    <div ref={containerRef} className="relative py-4">
      {/* track */}
      <div className="absolute left-6 md:left-1/2 md:-translate-x-1/2 top-0 bottom-0 w-0.5 bg-gray-200" />
      {/* fill */}
      <div className="absolute left-6 md:left-1/2 md:-translate-x-1/2 top-0 bottom-0 w-0.5 overflow-hidden">
        <motion.div style={{ height: lineH }} className="w-full bg-gradient-to-b from-amber-400 via-orange-400 to-rose-400" />
      </div>

      <div className="flex flex-col gap-10">
        {milestones.map((m, i) => (
          <MilestoneItem key={i} milestone={m} index={i} />
        ))}
      </div>
    </div>
  );
}

function MilestoneItem({ milestone, index }: { milestone: (typeof milestones)[0]; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.9', 'center 0.6'] });
  const opacity = useTransform(scrollYProgress, [0, 1], [0, 1]);
  const x = useTransform(scrollYProgress, [0, 1], [index % 2 === 0 ? -40 : 40, 0]);
  const dotScale = useTransform(scrollYProgress, [0, 0.4, 1], [0, 1.4, 1]);

  const isLeft = index % 2 === 0;

  return (
    <div ref={ref} className="relative flex items-center md:grid md:grid-cols-2 gap-6 pl-14 md:pl-0">
      {/* dot */}
      <motion.div
        style={{ scale: dotScale, opacity, backgroundColor: milestone.color }}
        className="absolute left-6 md:left-1/2 -translate-x-1/2 z-10 w-4 h-4 rounded-full border-4 border-white shadow-md"
      />

      {/* Card */}
      <div className={`${isLeft ? 'md:flex md:justify-end' : 'md:col-start-2'}`}>
        <motion.div
          style={{ opacity, x }}
          className={`${isLeft ? 'md:mr-8' : 'md:ml-8'} max-w-sm`}
        >
          <div className="bg-white rounded-xl p-5 shadow-md border border-gray-100 hover:shadow-lg hover:border-amber-100 transition-all duration-300">
            <span
              className="text-xs font-black tracking-widest uppercase px-2.5 py-1 rounded-full mb-2 inline-block"
              style={{ color: milestone.color, backgroundColor: milestone.color + '15' }}
            >
              {milestone.year}
            </span>
            <h4 className="font-bold text-gray-900 text-sm mb-1">{milestone.event}</h4>
            <p className="text-xs text-gray-500 leading-relaxed">{milestone.detail}</p>
          </div>
        </motion.div>
      </div>

      {/* Year label opposite side */}
      {isLeft ? (
        <motion.div style={{ opacity }} className="hidden md:flex items-center pl-8">
          <span className="text-3xl font-black" style={{ color: milestone.color }}>{milestone.year}</span>
        </motion.div>
      ) : (
        <motion.div style={{ opacity }} className="hidden md:flex justify-end items-center pr-8 col-start-1 row-start-1">
          <span className="text-3xl font-black" style={{ color: milestone.color }}>{milestone.year}</span>
        </motion.div>
      )}
    </div>
  );
}

function FacultyCard({ f }: { f: (typeof faculty)[0]; index?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.9', 'center 0.65'] });
  const opacity = useTransform(scrollYProgress, [0, 1], [0, 1]);
  const y = useTransform(scrollYProgress, [0, 1], [40, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [0.92, 1]);

  return (
    <motion.div ref={ref} style={{ opacity, y, scale }}>
      <div className="bg-white rounded-2xl p-6 text-center shadow-md border border-gray-100 hover:shadow-xl hover:border-amber-200 transition-all duration-300 group hover:-translate-y-1">
        <div
          className="w-16 h-16 rounded-2xl flex items-center justify-center text-3xl mx-auto mb-4 group-hover:scale-110 transition-transform"
          style={{ backgroundColor: f.color + '15' }}
        >
          {f.icon}
        </div>
        <h3 className="font-bold text-gray-900 mb-1">{f.name}</h3>
        <p className="text-xs font-semibold mb-1" style={{ color: f.color }}>{f.role}</p>
        <p className="text-xs text-gray-400">{f.exp} experience</p>
      </div>
    </motion.div>
  );
}

export default function About() {
  return (
    <div className="pt-16">
      {/* Hero */}
      <section className="relative py-24 bg-gradient-to-br from-amber-50 via-white to-orange-50 overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-amber-200/20 rounded-full blur-3xl" />
        <div className="max-w-6xl mx-auto px-6 relative">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <motion.span
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="inline-block bg-amber-100 text-amber-700 text-xs font-bold tracking-widest uppercase px-4 py-2 rounded-full mb-6 border border-amber-200"
              >
                About Us
              </motion.span>
              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.15, duration: 0.6 }}
                className="text-4xl lg:text-5xl font-black text-gray-900 mb-6 leading-tight"
                style={{ fontFamily: 'Playfair Display, serif' }}
              >
                More Than Coaching —<br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-500 to-orange-600">
                  A Legacy of Excellence
                </span>
              </motion.h1>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.6 }}
                className="text-gray-600 leading-relaxed mb-6"
              >
                Founded in 2008 by Dr. Kavita Sharma — a gold medallist from IIT Delhi — Kavita Shree Institute 
                began with a singular mission: to make world-class education accessible to every aspiring student.
              </motion.p>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 0.6 }}
                className="text-gray-600 leading-relaxed mb-8"
              >
                Today, 15 years and 12,000+ success stories later, KSI stands as one of North India's most 
                trusted names in competitive exam coaching, with a faculty of 30+ IIT/NIT alumni and a 
                selection rate that speaks for itself.
              </motion.p>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5, duration: 0.6 }}
                className="flex flex-wrap gap-3"
              >
                {['ISO 9001:2015 Certified', 'CBSE Affiliated', 'Govt. Recognised'].map((b) => (
                  <span key={b} className="flex items-center gap-1.5 text-sm text-gray-700 bg-white px-3 py-1.5 rounded-lg border border-gray-200 shadow-sm">
                    <CheckCircle className="w-4 h-4 text-green-500" /> {b}
                  </span>
                ))}
              </motion.div>
            </div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3, duration: 0.7 }}
              className="relative"
            >
              <div className="relative rounded-3xl overflow-hidden shadow-2xl shadow-amber-100">
                <img src="/images/director.jpg" alt="Director" className="w-full h-80 lg:h-96 object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-amber-900/40 to-transparent" />
                <div className="absolute bottom-6 left-6 right-6">
                  <div className="bg-white/90 backdrop-blur rounded-xl p-4">
                    <p className="font-bold text-gray-900 text-sm">Dr. Kavita Sharma</p>
                    <p className="text-xs text-amber-600 font-semibold">Founder & Director, Gold Medallist – IIT Delhi</p>
                  </div>
                </div>
              </div>

              {/* Floating badges */}
              <div className="absolute -top-4 -right-4 bg-white rounded-2xl p-3 shadow-xl border border-amber-100">
                <div className="text-2xl font-black text-amber-600">15+</div>
                <div className="text-xs text-gray-500">Years</div>
              </div>
              <div className="absolute -bottom-4 -left-4 bg-white rounded-2xl p-3 shadow-xl border border-green-100">
                <div className="text-2xl font-black text-green-600">98%</div>
                <div className="text-xs text-gray-500">Selection</div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <AnimatedSection className="text-center mb-14">
            <p className="text-xs font-bold tracking-widest uppercase text-amber-600 mb-2">What Drives Us</p>
            <h2 className="text-3xl lg:text-4xl font-black text-gray-900">Our Core Values</h2>
          </AnimatedSection>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((v, i) => {
              const ref = useRef<HTMLDivElement>(null);
              const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.9', 'center 0.65'] });
              const opacity = useTransform(scrollYProgress, [0, 1], [0, 1]);
              const y = useTransform(scrollYProgress, [0, 1], [30, 0]);
              return (
                <motion.div key={i} ref={ref} style={{ opacity, y }}>
                  <div className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-2xl p-6 border border-amber-100 hover:shadow-lg hover:border-amber-200 transition-all duration-300 h-full text-center group hover:-translate-y-1">
                    <div className="text-4xl mb-4 group-hover:scale-110 transition-transform inline-block">{v.icon}</div>
                    <h3 className="font-bold text-gray-900 mb-2 text-sm">{v.title}</h3>
                    <p className="text-xs text-gray-500 leading-relaxed">{v.desc}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Faculty */}
      <section className="py-20 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-6xl mx-auto px-6">
          <AnimatedSection className="text-center mb-14">
            <p className="text-xs font-bold tracking-widest uppercase text-amber-600 mb-2">Meet the Experts</p>
            <h2 className="text-3xl lg:text-4xl font-black text-gray-900 mb-4">Our Faculty</h2>
            <p className="text-gray-500 text-sm max-w-lg mx-auto">
              30+ IIT/NIT alumni and subject experts with a combined experience of 300+ years.
            </p>
          </AnimatedSection>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-5">
            {faculty.map((f, i) => (
              <FacultyCard key={i} f={f} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* Milestones Timeline */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-6">
          <AnimatedSection className="text-center mb-16">
            <p className="text-xs font-bold tracking-widest uppercase text-amber-600 mb-2">Our Story</p>
            <h2 className="text-3xl lg:text-4xl font-black text-gray-900 mb-4">Milestones That Define Us</h2>
            <p className="text-gray-500 text-sm max-w-lg mx-auto">
              From a humble beginning to a nationally recognized institution — every year tells a story.
            </p>
          </AnimatedSection>
          <MilestoneTimeline />
        </div>
      </section>

      {/* Awards */}
      <section className="py-20 bg-gradient-to-b from-amber-50 to-white">
        <div className="max-w-6xl mx-auto px-6">
          <AnimatedSection className="text-center mb-14">
            <p className="text-xs font-bold tracking-widest uppercase text-amber-600 mb-2">Recognition</p>
            <h2 className="text-3xl lg:text-4xl font-black text-gray-900">Awards & Accreditations</h2>
          </AnimatedSection>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { icon: '🏆', title: 'Best Coaching – North India', year: '2024', body: 'Education Excellence Awards' },
              { icon: '🎖️', title: 'Top NEET Institute', year: '2023', body: 'Medical Education Council' },
              { icon: '⭐', title: 'ISO 9001:2015 Certified', year: '2022', body: 'Bureau Veritas' },
              { icon: '🥇', title: 'Most Trusted Brand', year: '2022', body: 'TrustBrand India Survey' },
              { icon: '📜', title: 'CBSE Excellence Partner', year: '2021', body: 'Central Board of Secondary Education' },
              { icon: '🌟', title: 'Digital Innovation Award', year: '2020', body: 'EdTech India Summit' },
            ].map((a, i) => {
              const ref = useRef<HTMLDivElement>(null);
              const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.9', 'center 0.65'] });
              const opacity = useTransform(scrollYProgress, [0, 1], [0, 1]);
              const y = useTransform(scrollYProgress, [0, 1], [30, 0]);
              return (
                <motion.div key={i} ref={ref} style={{ opacity, y }}>
                  <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-md hover:shadow-lg hover:border-amber-200 transition-all duration-300 flex items-start gap-4 group">
                    <div className="text-3xl">{a.icon}</div>
                    <div>
                      <h4 className="font-bold text-gray-900 text-sm group-hover:text-amber-600 transition-colors">{a.title}</h4>
                      <p className="text-xs text-amber-600 font-semibold mb-0.5">{a.year}</p>
                      <p className="text-xs text-gray-400">{a.body}</p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
