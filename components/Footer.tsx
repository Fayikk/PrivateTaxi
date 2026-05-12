'use client';

import { Phone, Mail } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* Company Info */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-blue-800 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl">P</span>
              </div>
              <span className="text-xl font-bold text-white">
                Premium<span className="text-blue-500">Transfer</span>
              </span>
            </div>
            <p className="text-gray-400 leading-relaxed">
              Safe, comfortable and professional transfer services. Available 24/7.
            </p>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-white font-bold text-lg mb-4">Contact</h3>
            <ul className="space-y-3">
              <li>
                <a href="tel:+13072038692" className="flex items-center gap-3 hover:text-blue-500 transition-colors">
                  <Phone className="w-5 h-5" />
                  <span>+1 (307) 203-8692</span>
                </a>
              </li>
              <li>
                <a href="tel:+15057169599" className="flex items-center gap-3 hover:text-blue-500 transition-colors">
                  <Phone className="w-5 h-5" />
                  <span>+1 (505) 716-9599</span>
                </a>
              </li>
              <li>
                <a href="mailto:info@premiumtransfer.com" className="flex items-center gap-3 hover:text-blue-500 transition-colors">
                  <Mail className="w-5 h-5" />
                  <span>info@premiumtransfer.com</span>
                </a>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-white font-bold text-lg mb-4">Our Services</h3>
            <ul className="space-y-2 text-gray-400">
              <li>🚗 Airport Transfer</li>
              <li>🏢 Corporate Transportation</li>
              <li>🎉 Special Events</li>
              <li>🌃 City Transfer</li>
              <li>⏰ 24/7 Service</li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 pt-8 text-center">
          <p className="text-gray-500">
            &copy; {currentYear} Premium Transfer. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

