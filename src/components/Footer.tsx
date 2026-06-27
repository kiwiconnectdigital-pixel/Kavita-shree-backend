import { Link } from 'react-router-dom';
import { GraduationCap, Phone, Mail, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-gray-950 text-gray-400">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 pt-16 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center">
                <GraduationCap className="w-5 h-5 text-white" />
              </div>
              <div className="leading-tight">
                <span className="block text-sm font-bold text-white">Kavita Shree</span>
                <span className="block text-xs text-amber-500 font-semibold tracking-widest uppercase">Institute</span>
              </div>
            </div>
            <p className="text-sm leading-relaxed mb-5">
              Empowering students since 2008 with quality education, expert guidance, and a proven track record of excellence.
            </p>
            <div className="flex gap-3">
              {['f', 'in', 'yt', 'tw'].map((label, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-9 h-9 rounded-lg bg-gray-800 hover:bg-amber-500 flex items-center justify-center transition-colors text-xs font-bold text-gray-300 hover:text-white uppercase"
                >
                  {label}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold mb-4 text-sm tracking-wide">Quick Links</h4>
            <ul className="space-y-2.5 text-sm">
              {['Home', 'About Us', 'Courses', 'Results', 'Contact'].map((item, i) => {
                const paths = ['/', '/about', '/courses', '/results', '/contact'];
                return (
                  <li key={item}>
                    <Link to={paths[i]} className="hover:text-amber-400 transition-colors flex items-center gap-1.5">
                      <span className="w-1 h-1 rounded-full bg-amber-500 inline-block" />
                      {item}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Courses */}
          <div>
            <h4 className="text-white font-semibold mb-4 text-sm tracking-wide">Our Courses</h4>
            <ul className="space-y-2.5 text-sm">
              {['JEE Main & Advanced', 'NEET Preparation', 'Board Excellence', 'Foundation (8-10)', 'Commerce & CA Foundation', 'Olympiad Training'].map((c) => (
                <li key={c} className="flex items-center gap-1.5">
                  <span className="w-1 h-1 rounded-full bg-amber-500 inline-block" />
                  {c}
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-semibold mb-4 text-sm tracking-wide">Contact Us</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-amber-400 mt-0.5 shrink-0" />
                <span>42, Vidya Nagar, Sector 18, Noida, Uttar Pradesh – 201301</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-amber-400 shrink-0" />
                <span>+91 98765 43210</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-amber-400 shrink-0" />
                <span>info@kavitashree.edu.in</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
          <p>© 2025 Kavita Shree Institute. All rights reserved.</p>
          <p className="text-gray-600">Designed with ❤️ for student success</p>
        </div>
      </div>
    </footer>
  );
}
