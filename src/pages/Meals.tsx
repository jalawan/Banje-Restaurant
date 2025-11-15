import React, { useState, useEffect, useRef } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

interface MenuItem {
  menu_item_id: number;
  name: string;
  description: string;
  category_name?: string;
  price: number;
  menuitemimage_url: string;
  is_available: boolean;
  quantity?: number;
  rating?: number;
  prep_time?: string;
}

const MealsData: MenuItem[] = [
  {
    menu_item_id: 1,
    name: 'Nyama Choma',
    description: 'Grilled goat or beef served with kachumbari and ugali — a true Kenyan favorite.',
    price: 13.99,
    category_name: 'Grilled',
    menuitemimage_url: 'https://lowcarbafrica.com/wp-content/uploads/2022/10/Nyama-Choma-Kenyan-Grilled-Goat-Meat-1.webp',
    is_available: true,
    quantity: 10,
    rating: 4.9,
    prep_time: '25 mins'
  },
  {
    menu_item_id: 2,
    name: 'Ugali & Sukuma Wiki',
    description: 'Classic Kenyan meal made with maize flour (ugali) served with sautéed collard greens.',
    price: 9.99,
    category_name: 'Traditional',
    menuitemimage_url: 'https://upload.wikimedia.org/wikipedia/commons/4/48/Ugali_%26_Sukuma_Wiki.jpg',
    is_available: true,
    quantity: 20,
    rating: 4.7,
    prep_time: '15 mins'
  },
  {
    menu_item_id: 3,
    name: 'Chapati & Beans',
    description: 'Soft layered chapatis paired with tasty bean stew cooked with onions, tomatoes, and spices.',
    price: 8.99,
    category_name: 'Vegetarian',
    menuitemimage_url: 'https://media.istockphoto.com/id/1488738157/photo/channa-masala-with-amritsari-kulcha.jpg?b=1&s=612x612&w=0&k=20&c=aFCeugdX1eDdGIqF_fh3pHvkeZVMGCpcJ6i98MtloR0=',
    is_available: true,
    quantity: 18,
    rating: 4.6,
    prep_time: '20 mins'
  },
  {
    menu_item_id: 4,
    name: 'Kenyan Pilau',
    description: 'Spiced rice cooked with tender beef chunks, garlic, and rich coastal flavors.',
    price: 12.49,
    category_name: 'Rice Dishes',
    menuitemimage_url: 'https://cheflolaskitchen.com/wp-content/uploads/2019/12/DSC0362-East-african-pilau-pelau.jpg',
    is_available: true,
    quantity: 8,
    rating: 4.8,
    prep_time: '25 mins'
  },
  {
    menu_item_id: 5,
    name: 'Tilapia Fry served with Ugali',
    description: 'Crispy fried tilapia fish served with ugali and sukuma — a coastal Kenyan delicacy.',
    price: 15.99,
    category_name: 'Seafood',
    menuitemimage_url: 'https://media.istockphoto.com/id/1464175219/photo/tilapia-stew-ugali-and-sukuma-wiki-kenyan-food.jpg?b=1&s=612x612&w=0&k=20&c=KxtXdO9SrwXXPpr3sEMjH-Fic5Il8J4kaw3126ihaUA=',
    is_available: true,
    quantity: 5,
    rating: 4.9,
    prep_time: '22 mins'
  },
  {
    menu_item_id: 6,
    name: 'Mandazi & Chai',
    description: 'Fluffy triangular doughnuts served with Kenyan spiced tea — perfect for breakfast or a snack.',
    price: 6.49,
    category_name: 'Breakfast',
    menuitemimage_url: 'https://media.istockphoto.com/id/827562204/photo/chinese-fried-dough-bun-with-cup-of-coffee-and-headphone.jpg?b=1&s=612x612&w=0&k=20&c=D3Nv5PFEjyEEaNKDqmOI2B7Uw2XUGvAW0DnGFFdrQ2Y=',
    is_available: true,
    quantity: 30,
    rating: 4.5,
    prep_time: '10 mins'
  },
  {
    menu_item_id: 7,
    name: 'Githeri (Beans & Maize)',
    description: 'Boiled maize and beans mixed with vegetables and spices — a nourishing Kenyan staple.',
    price: 10.99,
    category_name: 'Vegetarian',
    menuitemimage_url: 'https://media.istockphoto.com/id/1289169019/photo/stewed-cranberry-beans-or-borlotti-in-tomato-sauce-turkish-name-barbunya-plaki.jpg?b=1&s=612x612&w=0&k=20&c=yN1NooNsb4jbxSvCGEKmbbVlRevmY4RCjpDNoctUZcg=',
    is_available: true,
    quantity: 14,
    rating: 4.6,
    prep_time: '18 mins'
  },
  {
    menu_item_id: 8,
    name: 'Matoke & Beef Stew',
    description: 'Delicious banana stew simmered with beef, onions, and tomatoes — full of local flavor.',
    price: 13.49,
    category_name: 'Stew',
    menuitemimage_url: 'https://images.pexels.com/photos/17872670/pexels-photo-17872670.jpeg',
    is_available: true,
    quantity: 6,
    rating: 4.8,
    prep_time: '28 mins'
  },
  {
    menu_item_id: 9,
    name: 'Sukuma Wiki Stew',
    description: 'A rich stew of collard greens, onions, tomatoes, and a touch of spice.',
    price: 8.49,
    category_name: 'Vegetarian',
    menuitemimage_url: 'https://images.pexels.com/photos/2942331/pexels-photo-2942331.jpeg',
    is_available: true,
    quantity: 16,
    rating: 4.5,
    prep_time: '14 mins'
  },
  {
    menu_item_id: 10,
    name: 'Kenyan Coffee & Mandazi Breakfast',
    description: 'Enjoy premium Kenyan coffee paired with warm, freshly fried mandazi.',
    price: 7.99,
    category_name: 'Breakfast',
    menuitemimage_url: 'https://media.istockphoto.com/id/477749293/photo/my-breakfast.jpg?b=1&s=612x612&w=0&k=20&c=IsuuxkdsJj_7mzBSmoK3vbajUFkDfwGSif7XWG42tIE=',
    is_available: true,
    quantity: 25,
    rating: 4.9,
    prep_time: '12 mins'
  }
];



const Meals: React.FC = () => {
  const [current, setCurrent] = useState(0);
  const sliderRef = useRef<HTMLDivElement>(null);

  // Auto-scroll every 4 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % MealsData.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  // Smooth scroll
  useEffect(() => {
    sliderRef.current?.scrollTo({
      left: current * (sliderRef.current.clientWidth * 0.8),
      behavior: "smooth",
    });
  }, [current]);

  const handleCreateOrder = (id: number) => {
    alert("Please sign in to order this meal 🍴");
  };

  return (
    <div className="min-h-screen bg-base-100">
      <Navbar />

      <section className="text-center py-16 bg-gradient-to-r from-emerald-800 to-green-700 text-white">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">🍛 Taste of Kenya</h1>
        <p className="max-w-2xl mx-auto text-base md:text-lg opacity-90">
          Discover Kenya’s rich flavors — from coastal Pilau to highland Nyama Choma.
        </p>
      </section>

      <div
        ref={sliderRef}
        className="relative flex overflow-x-auto snap-x snap-mandatory scrollbar-hide space-x-8 px-10 py-16"
      >
        {MealsData.map((meal, i) => (
          <div
            key={meal.menu_item_id}
            className={`snap-center flex-shrink-0 w-4/5 md:w-2/3 lg:w-1/2 transition-transform duration-1000 ease-in-out ${
              i === current ? "scale-100" : "scale-90 opacity-70"
            }`}
          >
            <div className="card bg-base-100 shadow-xl hover:shadow-2xl border border-base-300 transition-all duration-700">
              <figure className="relative">
                <img
                  src={meal.menuitemimage_url}
                  alt={meal.name}
                  className="w-full h-64 object-cover rounded-t-xl"
                />
                <div
                  className={`absolute top-4 right-4 badge ${
                    meal.is_available ? "badge-success" : "badge-error"
                  } text-white px-4 py-2 text-sm`}
                >
                  {meal.is_available ? "Available" : "Sold Out"}
                </div>
              </figure>

              <div className="card-body">
                <h2 className="card-title text-lg text-emerald-800">
                  {meal.name}
                  <div className="badge badge-outline text-sm">
                    {meal.category_name}
                  </div>
                </h2>
                <p className="text-sm text-gray-600 leading-relaxed">
                  {meal.description}
                </p>

                <div className="flex justify-between items-center mt-4 text-sm text-gray-600">
                  <span>⭐ {meal.rating}</span>
                  <span>⏱ {meal.prep_time}</span>
                </div>

                <div className="flex justify-between items-center mt-6">
                  <span className="text-xl font-bold text-emerald-700">
                    Ksh {meal.price.toFixed(2)}
                  </span>
                  <button
                    onClick={() => handleCreateOrder(meal.menu_item_id)}
                    className={`btn rounded-full ${
                      meal.is_available
                        ? "btn-success text-white"
                        : "btn-disabled"
                    }`}
                  >
                    🛒 Order
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <Footer />
    </div>
  );
};

export default Meals;
