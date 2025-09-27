'use client';
import React, { useState, useEffect } from 'react';

const testimonials = [
  {
    id: 1,
    name: 'Jane Doe',
    title: 'Professional chef',
    image: '/1.png', 
    quote:
      "I absolutely love Fresh Harvest! The quality of their produce is outstanding. It's always fresh, flavorful, and delicious. The convenience of ordering online and having it delivered to my doorstep saves me so much time. Fresh Harvest has become my go-to for all my fruit and vegetable needs.",
  },
  {
    id: 2,
    name: 'John Smith',
    title: 'Busy Parent',
    image: '/2.png',
    quote:
      'As a busy parent, Fresh Harvest has been a lifesaver. Fresh, organic produce delivered right to my door means less grocery store trips and more time with my family. The variety is excellent, and everything always arrives in perfect condition. Highly recommend!',
  },
  {
    id: 3,
    name: 'Emily White',
    title: 'Fitness Enthusiast',
    image: '/3.png',
    quote:
      "Eating healthy is crucial for my fitness goals, and Fresh Harvest makes it incredibly easy. Their selection of fresh fruits and vegetables is top-notch, and I love knowing exactly where my food comes from. It's a game-changer for my diet and meal prep.",
  },
];

const Customers = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex(prevIndex => (prevIndex + 1) % testimonials.length);
    }, 5000); // Change testimonial every 5 seconds

    return () => clearInterval(interval); // Clean up the interval on component unmount
  }, []);

  const currentTestimonial = testimonials[currentIndex];

  const goToTestimonial = index => {
    setCurrentIndex(index);
  };

  return (
    <section className="relative w-full overflow-hidden py-16 px-4 sm:px-6 lg:px-8 bg-gray-50">
      {/* Decorative Leaves and Orange Element */}
      <img
        src="/leaves.png"
        alt="Leaf"
        className="absolute top-1/2 left-4 w-16 h-16 opacity-75 transform -translate-y-1/2 rotate-12 hidden md:block"
      />
      <img
        src="/leaves.png"
        alt="Leaf"
        className="absolute top-1/2 right-4 w-16 h-16 opacity-75 transform -translate-y-1/2 -rotate-12 hidden md:block"
      />
      <div className="absolute top-[45%] left-[30%] w-8 h-8 md:w-10 md:h-10 bg-orange-400 rounded-full animate-pulse opacity-50 z-0"></div>{' '}
      {/* Adjust position as needed */}
      <div className="max-w-4xl mx-auto text-center relative z-10">
        {/* Testimonial Badge */}
        <span className="inline-block bg-green-200 text-green-700 text-sm font-semibold px-4 py-2 rounded-full mb-4">
          Testimonial
        </span>

        {/* Section Title */}
        <h2 className="text-4xl sm:text-5xl font-extrabold text-gray-900 leading-tight mb-6">
          What Our Customers Say
        </h2>

        {/* Section Description */}
        <p className="text-lg text-gray-600 mb-12 max-w-2xl mx-auto">
          Don't just take our word for it — here's what some of our customers
          have to say about their experience with Fresh Harvest:
        </p>

        {/* Testimonial Content */}
        <div className="flex flex-col md:flex-row items-center md:items-start gap-8 mt-12">
          {/* Customer Image */}
          <div className="flex-shrink-0 w-48 h-48 rounded-full overflow-hidden shadow-lg border-4 border-green-400 relative z-20">
            <img
              src={currentTestimonial.image}
              alt={currentTestimonial.name}
              className="w-full h-full object-cover"
            />
          </div>

          {/* Testimonial Quote */}
          <div className="flex-1 text-left bg-white p-8 rounded-lg shadow-xl relative mt-8 md:mt-0">
            <p className="text-xl italic text-gray-800 mb-6 leading-relaxed">
              &ldquo;{currentTestimonial.quote}&rdquo;
            </p>
            <p className="font-semibold text-gray-900 text-lg">
              {currentTestimonial.name}
            </p>
            <p className="text-gray-500 text-sm">{currentTestimonial.title}</p>
          </div>
        </div>

        {/* Navigation Dots */}
        <div className="flex justify-center mt-12 space-x-3">
          {testimonials.map((_, index) => (
            <button
              key={index}
              onClick={() => goToTestimonial(index)}
              className={`w-3 h-3 rounded-full ${
                index === currentIndex ? 'bg-green-500' : 'bg-gray-300'
              } transition-colors duration-300`}
              aria-label={`Go to testimonial ${index + 1}`}
            ></button>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Customers;
