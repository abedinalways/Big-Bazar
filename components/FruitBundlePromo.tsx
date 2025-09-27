'use client';
import Image from 'next/image';
import React, { useState, useEffect } from 'react';

const FruitBundlePromo= () => {
  const calculateTimeLeft = () => {
    // Set the target date for the countdown (e.g., 3 days from now)
    const targetDate = new Date();
    targetDate.setDate(targetDate.getDate() + 3); // 3 days from now
    targetDate.setHours(targetDate.getHours() + 18); // 18 hours from now
    targetDate.setMinutes(targetDate.getMinutes() + 54); // 54 minutes from now
    targetDate.setSeconds(targetDate.getSeconds() + 21); // 21 seconds from now

    const difference = +targetDate - +new Date();
    let timeLeft = {};

    if (difference > 0) {
      timeLeft = {
        days: Math.floor(difference / (1000 * 60 * 60 * 24)),
        hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((difference / 1000 / 60) % 60),
        seconds: Math.floor((difference / 1000) % 60),
      };
    }
    return timeLeft;
  };

  const [timeLeft, setTimeLeft] = useState(calculateTimeLeft());

  useEffect(() => {
    const timer = setTimeout(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    return () => clearTimeout(timer);
  });

  const timerComponents = [];

  Object.keys(timeLeft).forEach(interval => {
    timerComponents.push(
      <div
        key={interval}
        className="flex flex-col items-center justify-center p-3 w-20 h-20 bg-white rounded-lg shadow-md"
      >
        <span className="font-bold text-2xl text-gray-800">
          {timeLeft[interval] < 10
            ? `0${timeLeft[interval]}`
            : timeLeft[interval]}
        </span>
        <span className="text-xs text-gray-500 mt-1">
          {interval.charAt(0).toUpperCase() + interval.slice(1)}
        </span>
      </div>
    );
  });

  return (
    <section
      className="relative w-full overflow-hidden bg-gray-50 py-16 px-4 sm:px-6 lg:px-8"
      style={{
        backgroundImage: `url('/path/to/your/pattern-background.png')`, // Replace with your subtle pattern background
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      {/* Green Leaves - Top Right */}
      <Image
        src="/tree.png"
        alt="Leaf"
        width={100}
        height={100}
        className="absolute top-0 right-0 w-24 h-24 transform translate-x-1/2 -translate-y-1/2 rotate-12 z-0"
      />
      {/* Green Leaves - Bottom Left */}
      <Image
        src="/tree.png"
        width={100}
        height={100}
        alt="Leaf"
        className="absolute bottom-0 left-0 w-24 h-24 transform -translate-x-1/2 translate-y-1/2 -rotate-12 z-0"
      />

      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center justify-between relative z-10">
        {/* Left Content Area */}
        <div className="flex-1 text-center lg:text-left mb-10 lg:mb-0 pr-0 lg:pr-12">
          {/* Special Offer Badge */}
          <span className="inline-block bg-green-500 text-white text-xs font-semibold px-3 py-1 rounded-full mb-4">
            Special Offer
          </span>

          {/* Title */}
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-gray-900 leading-tight mb-4">
            Seasonal Fruit Bundle
          </h2>

          {/* Subtitle */}
          <p className="text-xl sm:text-2xl text-gray-700 mb-8">
            Discount up to{' '}
            <span className="text-red-600 font-bold">80% OFF</span>
          </p>

          {/* Countdown Timer */}
          <div className="flex justify-center lg:justify-start space-x-4 mb-8">
            {timerComponents.length ? (
              timerComponents
            ) : (
              <span className="text-xl font-semibold">Offer Expired!</span>
            )}
          </div>

          {/* Promo Code */}
          <div className="inline-block bg-green-700 text-white font-bold py-3 px-6 rounded-lg text-lg tracking-wide">
            CODE: FRESH28
          </div>
        </div>

        
      </div>
    </section>
  );
};

export default FruitBundlePromo;
