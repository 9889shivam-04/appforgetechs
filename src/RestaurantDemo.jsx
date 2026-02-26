import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

function RestaurantDemo() {
  const navigate = useNavigate();

  return (
    <div className="bg-black text-white min-h-screen">

      {/* NAVBAR */}
      <div className="fixed top-0 left-0 w-full z-50 bg-black/70 backdrop-blur-md border-b border-white/10">
        <div className="max-w-6xl mx-auto flex justify-between items-center px-6 py-4">
          <h1 className="font-bold text-xl">
            Royal <span className="text-amber-400">Bistro</span>
          </h1>

          <button
            onClick={() => navigate("/")}
            className="px-4 py-2 border border-amber-400 text-amber-400 rounded-lg hover:bg-amber-400 hover:text-black transition"
          >
            Back to Home
          </button>
        </div>
      </div>

      {/* HERO */}
      <section
        className="h-screen flex flex-col justify-center items-center text-center px-6 relative"
        style={{
          backgroundImage:
            "url(https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1600&q=80)",
          backgroundSize: "cover",
          backgroundPosition: "center"
        }}
      >
        <div className="absolute inset-0 bg-black/70"></div>

        <div className="relative z-10">
          <motion.h1
            initial={{ opacity: 0, y: -40 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-7xl font-bold"
          >
            Fine Dining
            <br />
            <span className="text-amber-400">Experience</span>
          </motion.h1>

          <p className="mt-6 text-gray-300 max-w-xl mx-auto text-lg">
            Delicious cuisine crafted with passion and served with elegance.
          </p>

          <button className="mt-8 px-8 py-4 bg-amber-400 text-black rounded-xl font-semibold hover:bg-amber-500 transition">
            Book Table
          </button>
        </div>
      </section>

      {/* MENU SECTION */}
      <section className="py-28 px-6 text-center bg-black">
        <h2 className="text-4xl md:text-5xl font-bold">
          Our <span className="text-amber-400">Special Menu</span>
        </h2>

        <div className="grid md:grid-cols-3 gap-10 mt-20 max-w-6xl mx-auto">
          {["Pasta Delight", "Grilled Steak", "Chocolate Dessert"].map(
            (item, index) => (
              <motion.div
                key={index}
                whileHover={{ y: -10 }}
                className="p-10 rounded-3xl bg-white/5 border border-white/10 hover:border-amber-400/60 transition"
              >
                <h3 className="text-2xl font-semibold">{item}</h3>
                <p className="mt-4 text-gray-400">
                  Premium quality ingredients and authentic taste.
                </p>
              </motion.div>
            )
          )}
        </div>
      </section>

    </div>
  );
}

export default RestaurantDemo;