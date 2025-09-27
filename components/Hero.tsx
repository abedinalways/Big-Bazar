'use client';

import Image from 'next/image';
import { Button } from '@/components/ui/button';

export default function Hero() {
  return (
    <section className="bg-gradient-to-r from-white to-green-50 px-14 mx-auto">
      <div className="container mx-auto flex flex-col-reverse md:flex-row items-center justify-between py-12 px-4">
        {/* Left side */}
        <div className="flex-1 space-y-6 text-center md:text-left">
          <p className="text-green-400 text-sm font-semibold bg-green-100 rounded-lg w-55 text-center">
            Welcome to Fresh Harvest
          </p>
          <h1 className="text-3xl md:text-5xl font-extrabold text-gray-900">
            Fresh Fruits and Vegetables
          </h1>
          <p className="text-gray-600 max-w-md mx-auto md:mx-0">
            At Fresh Harvests, we are passionate about providing you with the
            freshest and most flavorful fruits and vegetables.
          </p>

          <div className="flex justify-center md:justify-start">
            <Button className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-4">
              Shop Now
            </Button>
          </div>

          {/* Offer Card */}
          <div className="mt-6 bg-gray-100 rounded-xl p-4 flex items-center gap-4 max-w-sm mx-auto md:mx-0 w-60 md:ml-40">
            <Image
              src="/salad.jpeg"
              alt="Fresh Salad"
              width={60}
              height={60}
              className="rounded-lg"
            />
            <div className="text-left">
              <p className="font-bold text-gray-800">Fresh Salad</p>
              <p className="text-green-600 text-sm">Up to 70% off</p>
              <span className="text-xs bg-green-50 py-1 rounded text-yellow-400 font-bold">
                CODE : FRESH25
              </span>
            </div>
          </div>
        </div>

        {/* Right side image */}
        <div
          className="flex-1 flex justify-center items-centerbg-cover bg-right py-10 md:py-0 px-4"
        >
          <Image
            src="/fresh.png"
            alt="Girl with vegetables"
            width={500}
            height={500}
            className="rounded-xl max-w-full h-auto"
          />
        </div>
      </div>

    </section>
  );
}
