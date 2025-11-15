import React from "react";

const WhatYouWillGet: React.FC = () => {
  const services = [
    {
      icon: "🍽️",
      title: "Authentic Dishes",
      desc: "Each meal is prepared with traditional recipes and fresh, locally-sourced ingredients.",
    },
    {
      icon: "⚡",
      title: "Quick Service",
      desc: "All orders are served quickly without compromising on quality and taste.",
    },
    {
      icon: "🔍",
      title: "Easy Ordering",
      desc: "Browse our menu and place your order easily with our intuitive system.",
    },
    {
      icon: "🎉",
      title: "Special Offers",
      desc: "Enjoy amazing discounts and deals tailored just for you every week.",
    },
    {
      icon: "💬",
      title: "Customer Support",
      desc: "We’re always available to answer your questions and ensure you’re satisfied.",
    },
  ];

  return (
    <section className="py-16 bg-base-200">
      <div className="text-center mb-10">
        <h2 className="text-4xl font-bold text-primary mb-3">
          Services Offered
        </h2>
        <p className="text-gray-500">
          Explore our variety of top-notch services designed to delight you 🍽️
        </p>
      </div>

      <div className="relative overflow-x-auto px-8 scrollbar-hide">
        <div className="flex gap-8 w-max snap-x snap-mandatory scroll-smooth">
          {services.map((service, index) => (
            <div
              key={index}
              className="card snap-center bg-base-100 w-80 sm:w-96 shrink-0 shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-base-300 scale-95 hover:scale-100"
              style={{
                scrollSnapAlign: "center",
              }}
            >
              <div className="card-body text-center items-center">
                <div className="text-5xl mb-3">{service.icon}</div>
                <h3 className="card-title text-xl text-primary mb-2">
                  {service.title}
                </h3>
                <p className="text-gray-500">{service.desc}</p>
                <div className="card-actions mt-4">
                  <button className="btn btn-outline btn-primary">
                    Learn More
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Optional fade edges for elegance */}
        <div className="absolute top-0 left-0 w-16 h-full bg-gradient-to-r from-base-200 to-transparent pointer-events-none"></div>
        <div className="absolute top-0 right-0 w-16 h-full bg-gradient-to-l from-base-200 to-transparent pointer-events-none"></div>
      </div>
    </section>
  );
};

export default WhatYouWillGet;
