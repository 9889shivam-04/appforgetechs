import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

function GymDemo() {
  const navigate = useNavigate();

  return (
    <div className="bg-black text-white min-h-screen">

      {/* ================= NAVBAR ================= */}
      <div className="fixed top-0 left-0 w-full z-50 bg-black/70 backdrop-blur-md border-b border-white/10">
        <div className="max-w-6xl mx-auto flex justify-between items-center px-6 py-4">
          <h1 className="font-bold text-xl">
            Elite <span className="text-amber-400">Fitness</span>
          </h1>

          <button
            onClick={() => navigate("/")}
            className="px-4 py-2 border border-amber-400 text-amber-400 rounded-lg hover:bg-amber-400 hover:text-black transition"
          >
            Back to Home
          </button>
        </div>
      </div>

      {/* ================= HERO ================= */}
      <section
        className="h-screen flex flex-col justify-center items-center text-center px-6 relative"
        style={{
          backgroundImage:
            "url(https://images.unsplash.com/photo-1571019613914-85f342c1d4b1?auto=format&fit=crop&w=1600&q=80)",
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
            Train Hard.
            <br />
            <span className="text-amber-400">Stay Strong.</span>
          </motion.h1>

          <p className="mt-6 text-gray-300 max-w-xl mx-auto text-lg">
            Join the most advanced fitness club with expert trainers and
            world-class equipment.
          </p>

          <button className="mt-8 px-8 py-4 bg-amber-400 text-black rounded-xl font-semibold hover:bg-amber-500 transition">
            Join Now
          </button>
        </div>
      </section>

      {/* ================= STATS ================= */}
      <section className="py-24 text-center px-6 bg-black">
        <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-12">

          {[
            { number: "500+", label: "Active Members" },
            { number: "20+", label: "Professional Trainers" },
            { number: "5 Years", label: "Experience" },
          ].map((stat, index) => (
            <motion.div
              key={index}
              whileHover={{ y: -10 }}
              className="p-10 rounded-3xl bg-white/5 border border-white/10 hover:border-amber-400/60 transition"
            >
              <h3 className="text-4xl font-bold text-amber-400">
                {stat.number}
              </h3>
              <p className="mt-4 text-gray-400">{stat.label}</p>
            </motion.div>
          ))}

        </div>
      </section>

      {/* ================= MEMBERSHIP ================= */}
      <section className="py-28 px-6 text-center bg-black">
        <h2 className="text-4xl md:text-5xl font-bold">
          Membership <span className="text-amber-400">Plans</span>
        </h2>

        <div className="grid md:grid-cols-3 gap-10 mt-20 max-w-6xl mx-auto">

          {[
            { name: "Basic", price: "₹999 / month" },
            { name: "Standard", price: "₹1999 / month" },
            { name: "Premium", price: "₹2999 / month" },
          ].map((plan, index) => (
            <motion.div
              key={index}
              whileHover={{ y: -12 }}
              className="p-10 rounded-3xl bg-white/5 border border-white/10 hover:border-amber-400/60 transition"
            >
              <h3 className="text-2xl font-semibold">{plan.name}</h3>
              <p className="mt-6 text-3xl font-bold text-amber-400">
                {plan.price}
              </p>
              <button className="mt-8 px-6 py-3 border border-amber-400 text-amber-400 rounded-lg hover:bg-amber-400 hover:text-black transition">
                Select Plan
              </button>
            </motion.div>
          ))}

        </div>
      </section>

    </div>
  );
}

export default GymDemo;