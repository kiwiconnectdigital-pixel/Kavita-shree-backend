// components/ResultBanner.tsx

import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

const API_URL = "http://localhost:5000/api/results";

export default function ResultBanner() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    checkNotice();
  }, []);

  const checkNotice = async () => {
    try {
      const res = await axios.get(`${API_URL}/latest-notice`);
      setShow(res.data.showBanner);
    } catch (err) {
      console.error(err);
    }
  };

  if (!show) return null;

  return (
    <div className="border-b border-red-200 bg-red-50">
      <div className="max-w-7xl mx-auto px-4 py-3">

        <div className="flex flex-col md:flex-row items-center justify-between gap-4">

          {/* Left Section */}
          <div className="flex items-center gap-4">

            <div className="relative flex-shrink-0">
              <span className="absolute h-3 w-3 rounded-full bg-red-500 animate-ping"></span>
              <span className="relative block h-3 w-3 rounded-full bg-red-600"></span>
            </div>

            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-red-700">
                Important Announcement
              </p>

              <h2 className="text-sm md:text-base font-semibold text-gray-900">
                New Examination Results Have Been Published
              </h2>

              <p className="text-sm text-gray-600 mt-1">
                Students can now view and download their latest results.
              </p>
            </div>

          </div>

          {/* CTA */}
          <Link
            to="/results"
            className="
              inline-flex
              items-center
              gap-2
              whitespace-nowrap
              rounded-lg
              bg-red-600
              px-5
              py-2.5
              text-sm
              font-semibold
              text-white
              transition-all
              duration-200
              hover:bg-red-700
              hover:shadow-lg
            "
          >
            View Results
            <span>→</span>
          </Link>

        </div>

      </div>
    </div>
  );
}