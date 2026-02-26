import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

function BusinessDemo() {
  const navigate = useNavigate();

  return (
    <div className="bg-black text-white min-h-screen">

      {/* NAVBAR */}
      <div className="fixed top-0 left-0 w-full z-50 bg-black/70 backdrop-blur-md border-b border-white/10">
        <div className="max-w-6xl mx-auto flex justify-between items-center px-6 py-4">
          <h1 className="font-bold text-xl">
            Nova <span className="text-amber-400">Solutions</span>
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
      <section className="h-screen flex flex-col justify-center items-center text-center px-6 bg-gradient-to-b from-black to-gray-900">
        <motion.h1
          initial={{ opacity: 0, y: -40 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-5xl md:text-7xl font-bold"
        >
          We Build
          <br />
          <span className="text-amber-400">Digital Growth</span>
        </motion.h1>

        <p className="mt-6 text-gray-300 max-w-xl mx-auto text-lg">
          Helping startups and businesses scale with modern web solutions.
        </p>

        <button className="mt-8 px-8 py-4 bg-amber-400 text-black rounded-xl font-semibold hover:bg-amber-500 transition">
          Get Started
        </button>
      </section>

      {/* SERVICES */}
      <section className="py-28 px-6 text-center bg-black">
        <h2 className="text-4xl md:text-5xl font-bold">
          Our <span className="text-amber-400">Expertise</span>
        </h2>

        <div className="grid md:grid-cols-3 gap-10 mt-20 max-w-6xl mx-auto">
          {["Web Development", "UI/UX Design", "Brand Strategy"].map(
            (service, index) => (
              <motion.div
                key={index}
                whileHover={{ y: -10 }}
                className="p-10 rounded-3xl bg-white/5 border border-white/10 hover:border-amber-400/60 transition"
              >
                <h3 className="text-2xl font-semibold">{service}</h3>
                <p className="mt-4 text-gray-400">
                  Professional solutions tailored for your business growth.
                </p>
              </motion.div>
            )
          )}
        </div>
      </section>

    </div>
  );
}

export default BusinessDemo;