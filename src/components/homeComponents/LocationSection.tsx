import React from 'react';
import { GlareCardDemo } from '@/components/GlareCardDemo';

export default function LocationSection() {
  return (
    <div className="flex flex-wrap md:flex-nowrap p-1 sm:p-15 rounded-2xl gap-10">
      <div className="w-full md:w-1/2 rounded-2xl m-auto">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m13!1m8!1m3!1d11435.272382002744!2d31.744445!3d30.011779999999998!3m2!1i1024!2i768!4f13.1!3m2!1m1!2zMzDCsDAwJzQyLjQiTiAzMcKwNDQnNDAuMCJF!5e1!3m2!1sen!2sus!4v1761645712509!5m2!1sen!2sus"
          width="100%"
          height="92%"
          style={{ border: 0, minHeight: '600px' }}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className='rounded-2xl'
          ></iframe>
      </div>
      <div className="w-full md:w-1/2 ">
        <GlareCardDemo />
      </div>
    </div>
  );
}
