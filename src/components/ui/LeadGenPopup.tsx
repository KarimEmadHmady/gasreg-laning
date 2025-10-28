'use client';

import React, { useState } from 'react';
import { User, Phone, Mail, Briefcase, MessageSquare } from 'lucide-react';

export default function LeadGenPopup({ trigger }: { trigger: React.ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);

  const openPopup = () => setIsOpen(true);
  const closePopup = () => setIsOpen(false);

  return (
    <>
      <div onClick={openPopup} >
        {trigger}
      </div>

      {isOpen && (
        <div className="fixed inset-0 z-[9999999] flex items-center justify-center bg-black/70 bg-opacity-50 ">
          <div className="bg-white p-8 rounded-lg shadow-lg w-full max-w-md">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-2xl font-bold text-black">Contact Us</h2>
              <button onClick={closePopup} className="text-gray-500 hover:text-gray-700">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            <form>
              <div className="mb-4 flex items-center">
                <label htmlFor="name" className="w-1/4 text-gray-700 font-bold text-left">Name</label>
                <div className="w-3/4 flex items-center border rounded-lg">
                  <User className="w-5 h-5 text-gray-400 mx-2" />
                  <input type="text" id="name" className="w-full px-3 py-2 rounded-lg" />
                </div>
              </div>
              <div className="mb-4 flex items-center">
                <label htmlFor="phone" className="w-1/4 text-gray-700 font-bold text-left">Phone</label>
                <div className="w-3/4 flex items-center border rounded-lg">
                  <Phone className="w-5 h-5 text-gray-400 mx-2" />
                  <input type="tel" id="phone" className="w-full px-3 py-2 rounded-lg" />
                </div>
              </div>
              <div className="mb-4 flex items-center">
                <label htmlFor="email" className="w-1/4 text-gray-700 font-bold text-left">Email</label>
                <div className="w-3/4 flex items-center border rounded-lg">
                  <Mail className="w-5 h-5 text-gray-400 mx-2" />
                  <input type="email" id="email" className="w-full px-3 py-2 rounded-lg" />
                </div>
              </div>
              <div className="mb-4 flex items-center">
                <label htmlFor="interests" className="w-1/4 text-gray-700 font-bold text-left">Interests</label>
                <div className="w-3/4 flex items-center border rounded-lg">
                  <Briefcase className="w-5 h-5 text-gray-400 mx-2" />
                  <select id="interests" className="w-full px-3 py-2 rounded-lg">
                    <option>Upstream</option>
                    <option>Midstream</option>
                    <option>Downstream</option>
                    <option>Services</option>
                    <option>Other</option>
                  </select>
                </div>
              </div>
              <div className="mb-4 flex items-center">
                <label htmlFor="message" className="w-1/4 text-gray-700 font-bold text-left">Message</label>
                <div className="w-3/4 flex items-center border rounded-lg">
                  <MessageSquare className="w-5 h-5 text-gray-400 mx-2" />
                  <textarea id="message" className="w-full px-3 py-2 rounded-lg" rows={4}></textarea>
                </div>
              </div>
              <div className="text-right">
                <button type="submit" className="bg-[#00a997] hover:bg-gray-500 text-white px-6 py-3 rounded-md">Submit</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}