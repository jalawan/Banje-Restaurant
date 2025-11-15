import React, { useEffect, useRef } from "react";

interface OurTopChoiceMeal {
  menu_item_id: number;
  name: string;
  description: string;
  category_name?: string;
  price: number;
  menuitemimage_url: string;
  is_available: boolean;
}

const OurTopChoiceMeals: OurTopChoiceMeal[] = [
  {
    menu_item_id: 1,
    name: "Nyama Choma",
    description:
      "Juicy charcoal-grilled goat meat served with kachumbari and a side of ugali.",
    price: 850,
    category_name: "Grilled",
    menuitemimage_url:
      "https://lowcarbafrica.com/wp-content/uploads/2022/10/Nyama-Choma-Kenyan-Grilled-Goat-Meat-1.webp",
    is_available: true,
  },
  {
    menu_item_id: 2,
    name: "Kenyan Pilau",
    description:
      "Spiced basmati rice cooked with tender beef, caramelized onions, and local spices.",
    price: 650,
    category_name: "Rice Dish",
    menuitemimage_url:
      "https://cheflolaskitchen.com/wp-content/uploads/2019/12/DSC0362-East-african-pilau-pelau.jpg",
    is_available: true,
  },
  {
    menu_item_id: 3,
    name: "Ugali & Sukuma Wiki",
    description:
      "Traditional Kenyan meal of maize flour (ugali) served with sautéed collard greens.",
    price: 400,
    category_name: "Traditional",
    menuitemimage_url:
      "https://upload.wikimedia.org/wikipedia/commons/4/48/Ugali_%26_Sukuma_Wiki.jpg",
    is_available: true,
  },
  {
    menu_item_id: 4,
    name: "Chapati & Beef Stew",
    description:
      "Soft layered chapati paired with slow-cooked beef in rich tomato gravy.",
    price: 700,
    category_name: "Staple",
    menuitemimage_url:
      "https://images.pexels.com/photos/22735421/pexels-photo-22735421.jpeg",
    is_available: true,
  },
  {
    menu_item_id: 5,
    name: "Tilapia Fry",
    description:
      "Crispy fried whole tilapia served with kachumbari and ugali — lakeside style.",
    price: 900,
    category_name: "Seafood",
    menuitemimage_url:
      "https://t4.ftcdn.net/jpg/05/36/38/88/360_F_536388874_mZcHT7Y6FJbRLKXWgBFrbHtBBgBPLfnk.jpg",
    is_available: true,
  },
];

const OurTopChoiceMeal: React.FC = () => {
  const scrollRef = useRef<HTMLDivElement>(null);

  // Continuous slow auto-scroll
  useEffect(() => {
    const scrollContainer = scrollRef.current;
    if (!scrollContainer) return;

    let scrollAmount = 0;

    const smoothScroll = () => {
      if (!scrollContainer) return;
      scrollAmount += 0.3; // adjust speed — lower = slower
      if (scrollAmount >= scrollContainer.scrollWidth / 2) {
        scrollAmount = 0;
      }
      scrollContainer.scrollTo({
        left: scrollAmount,
        behavior: "smooth",
      });
      requestAnimationFrame(smoothScroll);
    };

    const animation = requestAnimationFrame(smoothScroll);
    return () => cancelAnimationFrame(animation);
  }, []);

  return (
    <section className="py-16 bg-gradient-to-b from-base-200 to-base-300 overflow-hidden">
      <div className="text-center mb-10">
        <h2 className="text-4xl font-bold text-primary mb-3">
          Our Top Choice Meals
        </h2>
        <p className="text-gray-500">
          Discover Kenya’s most beloved dishes — full of flavor, warmth, and
          tradition 🇰🇪
        </p>
      </div>

      {/* Horizontal Scroll Section */}
      <div
        ref={scrollRef}
        className="flex overflow-x-auto snap-x snap-mandatory scroll-smooth px-6 gap-6 scrollbar-hide"
      >
        {OurTopChoiceMeals.concat(OurTopChoiceMeals).map((meal, i) => (
          <div
            key={`${meal.menu_item_id}-${i}`}
            className="snap-center shrink-0 w-72 sm:w-80 md:w-96 card bg-base-100 shadow-xl hover:shadow-2xl transition-transform duration-500 transform hover:scale-105 border border-base-300 relative"
          >
            <figure className="relative">
              <img
                src={meal.menuitemimage_url}
                alt={meal.name}
                className="h-56 w-full object-cover rounded-t-xl"
              />
              <div className="absolute bottom-2 left-2 bg-primary text-white text-xs px-3 py-1 rounded-full">
                {meal.category_name}
              </div>
            </figure>

            <div className="card-body">
              <h3 className="card-title text-lg text-primary">{meal.name}</h3>
              <p className="text-gray-600 text-sm">{meal.description}</p>
              <div className="flex justify-between items-center mt-4">
                <div className="text-lg font-bold text-accent">
                  Ksh {meal.price}
                </div>
                <button className="btn btn-primary btn-sm">Order Now</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default OurTopChoiceMeal;
