import React from 'react';
import cookiesImg from '../assets/promo-cookies.webp';
import pastryImg from '../assets/promo-pastry.webp';

const promoCards = [
  {
    id: 1,
    title: "Sweet Delights",
    subtitle: "FOR EVERY MOMENT",
    description: "From classic cookies to decadent cakes, we have treats for every craving.",
    buttonText: "Explore Menu",
    img: cookiesImg,
    cardClass: "bg-[#6549B8] text-white",
    buttonClass: "bg-white text-[#1E1B2E]",
  },
  {
    id: 2,
    title: "Deal of the Day",
    highlight: "20%OFF",
    description: "On All Pastries",
    buttonText: "Grab the Deal",
    img: pastryImg,
    cardClass: "bg-[#FBE7EE] text-[#1E1B2E]",
    buttonClass: "bg-[#F25C7A] text-white",
  },
];

const Promo = () => {
  return (
    <section className="px-6 py-10 max-w-6xl mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {promoCards.map((item) => (
          <div
            key={item.id}
            className={`rounded-3xl p-8 flex items-center justify-between overflow-hidden ${item.cardClass}`}
          >
            <div className="space-y-3 max-w-xs z-10">
              <h2 className="text-3xl font-serif leading-tight">{item.title}</h2>

              {item.subtitle && (
                <p className="text-xs font-semibold tracking-wider uppercase opacity-90">
                  {item.subtitle}
                </p>
              )}

              {item.highlight && (
                <p className="text-3xl font-extrabold text-[#F25C7A]">
                  {item.highlight}
                </p>
              )}

              <p className="text-sm opacity-90">{item.description}</p>

              <button
                type="button"
                className={`mt-2 px-5 py-2.5 rounded-full text-sm font-medium ${item.buttonClass}`}
              >
                {item.buttonText}
              </button>
            </div>

            <img
              src={item.img}
              alt={item.title}
              className="w-40 sm:w-48 h-48 object-cover rounded-2xl shrink-0"
            />
          </div>
        ))}
      </div>
    </section>
  );
};

export default Promo;