'use client';

import Link from 'next/link';
import { Phone } from 'lucide-react';

export default function Header() {
  return (
    <header className="bg-white shadow-sm sticky top-0 z-40">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-blue-800 rounded-xl flex items-center justify-center">
              <span className="text-white font-bold text-2xl">P</span>
            </div>
            <span className="text-2xl font-bold text-gray-900">
              Premium<span className="text-blue-600">Transfer</span>
            </span>
          </Link>

          {/* Contact */}
          <div className="flex items-center gap-2 text-gray-700">
            <Phone className="w-5 h-5 text-blue-600" />
            <div className="hidden sm:block">
              <div className="text-xs text-gray-500">24/7 Service</div>
              <a 
                href="tel:+13072038692" 
                className="font-semibold hover:text-blue-600 transition-colors"
              >
                +1 (307) 203-8692
              </a>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}

