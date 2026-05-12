'use client';

import { useState } from 'react';
import { Phone, Users, Award, Clock } from 'lucide-react';
import PhoneModal from './PhoneModal';

export default function Hero() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedDriver, setSelectedDriver] = useState<{
    name: string;
    phone: string;
  } | null>(null);

  const drivers = [
    { name: '1. Number', phone: '+1 (307) 203-8692' },
    { name: '2. Number', phone: '+1 (505) 716-9599' },
  ];

  const handleDriverClick = (driver: { name: string; phone: string }) => {
    setSelectedDriver(driver);
    setIsModalOpen(true);
  };

  return (
    <>
      <section className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 via-white to-blue-50 px-4 py-20">
        <div className="max-w-4xl w-full text-center">
          {/* Trust Indicators */}
          <div className="flex flex-wrap justify-center gap-6 mb-12">
            <div className="flex items-center gap-3 bg-white rounded-2xl px-6 py-4 shadow-lg">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                <Award className="w-6 h-6 text-blue-600" />
              </div>
              <div className="text-left">
                <div className="text-2xl font-bold text-gray-900">5 Years</div>
                <div className="text-sm text-gray-600">Experience</div>
              </div>
            </div>

            <div className="flex items-center gap-3 bg-white rounded-2xl px-6 py-4 shadow-lg">
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                <Users className="w-6 h-6 text-green-600" />
              </div>
              <div className="text-left">
                <div className="text-2xl font-bold text-gray-900">2000+</div>
                <div className="text-sm text-gray-600">Happy Passengers</div>
              </div>
            </div>

            <div className="flex items-center gap-3 bg-white rounded-2xl px-6 py-4 shadow-lg">
              <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center">
                <Clock className="w-6 h-6 text-purple-600" />
              </div>
              <div className="text-left">
                <div className="text-2xl font-bold text-gray-900">24/7</div>
                <div className="text-sm text-gray-600">Service</div>
              </div>
            </div>
          </div>

          {/* Main Title */}
          <h1 className="text-5xl md:text-7xl font-bold text-gray-900 mb-6 leading-tight">
            Safe and Comfortable
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-blue-800">
              Transfer Service
            </span>
          </h1>

          {/* Subtitle */}
          <p className="text-xl md:text-2xl text-gray-600 mb-12 max-w-2xl mx-auto">
            Professional drivers ready to serve all your transportation needs
          </p>

          {/* Reservation Section */}
          <div className="bg-white rounded-3xl shadow-2xl p-8 md:p-12 mb-8">
            <div className="flex items-center justify-center gap-3 mb-8">
              <Phone className="w-8 h-8 text-blue-600" />
              <h2 className="text-3xl font-bold text-gray-900">Make a Reservation Now</h2>
            </div>
            
            <p className="text-lg text-gray-600 mb-8">
              Select a number and get in touch immediately
            </p>

            {/* Driver Buttons */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-2xl mx-auto">
              {drivers.map((driver, idx) => (
                <button
                  key={idx}
                  onClick={() => handleDriverClick(driver)}
                  className="group bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white rounded-2xl py-6 px-8 font-bold text-xl transition-all transform hover:scale-105 shadow-lg hover:shadow-2xl flex flex-col items-center gap-3"
                >
                  <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center group-hover:bg-white/30 transition-colors">
                    <Phone className="w-8 h-8" />
                  </div>
                  <span>{driver.name}</span>
                  <span className="text-sm font-normal opacity-90">{driver.phone}</span>
                </button>
              ))}
            </div>

            <div className="mt-8 text-sm text-gray-500">
              We will call you to get your reservation details
            </div>
          </div>

          {/* Additional Info */}
          <div className="text-gray-600">
            <p className="text-lg">
              🚗 Airport transfer • City transportation • Special events
            </p>
          </div>
        </div>
      </section>

      {/* Phone Modal */}
      {selectedDriver && (
        <PhoneModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          phoneNumber={selectedDriver.phone}
          driverName={selectedDriver.name}
        />
      )}
    </>
  );
}
