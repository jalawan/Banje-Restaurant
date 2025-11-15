import React from "react";
import { Link } from "react-router";

const Footer: React.FC = () => {
  return (
    <footer className="bg-gradient-to-b from-gray-900 to-black text-gray-300 py-10">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-10">
        {/* Brand Section */}
        <div>
          <div className="flex items-center gap-3 mb-4">
            <div className="text-4xl">🥗</div>
            <span className="text-2xl font-bold text-white">Banje Dishes</span>
          </div>
          <p className="text-sm text-gray-400 leading-relaxed">
            Experience authentic Kenyan flavors made with locally sourced
            ingredients. Every dish tells a story of tradition and quality.
          </p>
        </div>

        {/* Navigation */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-3">Navigation</h3>
          <ul className="space-y-2">
            <li>
              <Link to="/" className="hover:text-secondary transition-colors">
                Home
              </Link>
            </li>
            <li>
              <Link
                to="/meals"
                className="hover:text-secondary transition-colors"
              >
                Meals
              </Link>
            </li>
            <li>
              <Link
                to="/about"
                className="hover:text-secondary transition-colors"
              >
                About
              </Link>
            </li>
            <li>
              <Link
                to="/contact"
                className="hover:text-secondary transition-colors"
              >
                Contact Us
              </Link>
            </li>
          </ul>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-3">Quick Links</h3>
          <ul className="space-y-2">
            <li>
              <Link
                to="/menu"
                className="hover:text-secondary transition-colors"
              >
                Our Menu
              </Link>
            </li>
            <li>
              <Link
                to="/specialties"
                className="hover:text-secondary transition-colors"
              >
                Daily Specials
              </Link>
            </li>
            <li>
              <Link
                to="/catering"
                className="hover:text-secondary transition-colors"
              >
                Catering
              </Link>
            </li>
            <li>
              <Link
                to="/reservations"
                className="hover:text-secondary transition-colors"
              >
                Reservations
              </Link>
            </li>
          </ul>
        </div>

        {/* Connect Section */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-3">Connect</h3>
          <ul className="space-y-2">
            <li>
              <a href="#" className="hover:text-secondary transition-colors">
                Newsletter
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-secondary transition-colors">
                Contact Us
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-secondary transition-colors">
                Support
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-secondary transition-colors">
                FAQ
              </a>
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom Section */}
      <div className="border-t border-gray-700 mt-10 pt-6">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center text-sm">
          <p className="text-gray-400">
            © 2025 <span className="text-secondary font-semibold">Banje Dishes</span>. All rights reserved.
          </p>
          <div className="flex gap-4 mt-4 md:mt-0">
            <a href="#" className="hover:text-secondary transition-colors">
              Privacy
            </a>
            <a href="#" className="hover:text-secondary transition-colors">
              Terms
            </a>
            <a href="#" className="hover:text-secondary transition-colors">
              Cookies
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
