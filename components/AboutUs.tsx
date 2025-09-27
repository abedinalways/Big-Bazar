import { Leaf } from 'lucide-react';
import Image from 'next/image';
import React from 'react';

const AboutUs = () => {
  return (
    <div className="md:flex md:items-center md:gap-10 container mx-auto px-14 py-20 gap-8">
      <Image
        src="/man.png"
        alt="About Us"
        width={500}
        height={300}
        className="object-cover"
      />
      <div>
        <small className="text-green-500 bg-gray-200 rounded-md w-50 px-4">
          About Us
        </small>
        <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 leading-tight">
          About Fresh Harvest
        </h1>
        <p className='mt-5 mb-4 w-120'>
          Welcome to Fresh Harvest, your premier destination for high-quality
          and fresh produce. We are passionate about providing you with the
          finest fruits, vegetables, and select ingredients to nourish your body
          and delight your taste buds. With a commitment to excellence,
          sustainability, and customer satisfaction, Fresh Harvest is here to
          revolutionize your grocery shopping experience.
        </p>
        <button className="mt-5 mb-5 bg-orange-500 hover:bg-orange-600 text-white font-semibold px-8 py-3 rounded-lg transition-colors duration-200 shadow-md hover:shadow-lg">
          Read More
        </button>
      </div>
    </div>
  );
};

export default AboutUs;