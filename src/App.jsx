import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import { Routes, Route, useNavigate } from "react-router-dom";
import GymDemo from "./GymDemo";
import RestaurantDemo from "./RestaurantDemo";
import BusinessDemo from "./BusinessDemo";
import { IoLogoInstagram } from "react-icons/io";


const fadeUp = {
  hidden: { opacity: 0, y: 60 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: "easeOut" }
  }
};

function HomePage() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);
  const [scrolled, setScrolled] = useState(false);
  const navigate = useNavigate();

 useEffect(() => {
  const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: "easeOut" }
  }
};
}, []);



  return (
    <div className="relative text-white overflow-hidden bg-black">

      {/* Background Video */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover scale-105"
      >
        <source src="/bg.mp4" type="video/mp4" />
      </video>

      <div className="absolute inset-0 bg-black/60"></div>

      {/* ================= FLOATING NAVBAR ================= */}
     <motion.nav
  initial={{ y: -80, opacity: 0 }}
  animate={{ y: 0, opacity: 1 }}
  transition={{ duration: 0.6 }}
  className={`fixed top-6 left-1/2 -translate-x-1/2 z-50 
  w-[92%] md:w-auto
  px-6 md:px-8 py-4 rounded-2xl flex items-center justify-between md:gap-10
  transition-all duration-500
  ${
    scrolled
      ? "bg-black/70 backdrop-blur-xl border border-white/10 shadow-xl"
      : "bg-white/5 backdrop-blur-md border border-white/10"
  }`}
>
  {/* Logo */}
  <h1 className="font-bold text-lg tracking-wide">
    App<span className="text-amber-400">ForgeTech</span>
  </h1>

  {/* Desktop Menu */}
  <div className="hidden md:flex gap-8 text-sm text-gray-300">
    <button
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      className="hover:text-amber-400 transition"
    >
      Home
    </button>

    <button
      onClick={() =>
        document.getElementById("services")?.scrollIntoView({ behavior: "smooth" })
      }
      className="hover:text-amber-400 transition"
    >
      Services
    </button>

    <button
      onClick={() =>
        document.getElementById("portfolio")?.scrollIntoView({ behavior: "smooth" })
      }
      className="hover:text-amber-400 transition"
    >
      Portfolio
    </button>

    <button
      onClick={() =>
        document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })
      }
      className="hover:text-amber-400 transition"
    >
      Contact
    </button>
  </div>

  {/* Mobile Hamburger */}
  <button
    className="md:hidden text-white text-2xl"
    onClick={() => setMenuOpen(!menuOpen)}
  >
    ☰
  </button>
</motion.nav>

  <AnimatePresence>
  {menuOpen && (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.3 }}
      className="fixed top-24 left-1/2 -translate-x-1/2 w-[92%]
      bg-black/90 backdrop-blur-xl border border-white/10
      rounded-2xl p-6 flex flex-col gap-6 text-center z-40 md:hidden"
    >
      <button
        onClick={() => {
          window.scrollTo({ top: 0, behavior: "smooth" });
          setMenuOpen(false);
        }}
      >
        Home
      </button>

      <button
        onClick={() => {
          document.getElementById("services")?.scrollIntoView({ behavior: "smooth" });
          setMenuOpen(false);
        }}
      >
        Services
      </button>

      <button
        onClick={() => {
          document.getElementById("portfolio")?.scrollIntoView({ behavior: "smooth" });
          setMenuOpen(false);
        }}
      >
        Portfolio
      </button>

      <button
        onClick={() => {
          document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
          setMenuOpen(false);
        }}
      >
        Contact
      </button>
    </motion.div>
  )}
</AnimatePresence>

      {/* ================= HERO ================= */}
      <motion.section
        initial="hidden"
        animate="show"
        variants={fadeUp}
        className="relative z-10 min-h-screen flex flex-col justify-center items-center text-center px-6 pt-32 md:pt-40"
      >
        <h1 className="text-4xl md:text-6xl font-bold leading-tight">
          We Build{" "}
          <span className="bg-gradient-to-r from-yellow-300 to-amber-500 bg-clip-text text-transparent">
            Websites & Mobile Apps
          </span>
          <br />
          That Grow Your Business
        </h1>

        <p className="mt-8 text-gray-300 max-w-2xl text-lg md:text-xl">
          <span className="text-white font-semibold">
            Professional Digital Solutions
          </span>{" "}
          for Shops, Gyms, Restaurants & College Projects —
          <span className="text-amber-400 font-semibold">
            {" "}Modern | Affordable | Powerful.
          </span>
        </p>

        <div className="mt-12 flex gap-6 flex-col md:flex-row">
          <motion.button
            whileHover={{ scale: 1.05, y: -3 }}
            whileTap={{ scale: 0.97 }}
            transition={{ type: "spring", stiffness: 300 }}
            onClick={() =>
              document.getElementById("portfolio")?.scrollIntoView({ behavior: "smooth" })
            }
            className="relative px-10 py-4 rounded-xl font-semibold overflow-hidden group"
          >
            <span className="absolute inset-0 bg-gradient-to-r from-yellow-400 via-amber-500 to-orange-500 transition duration-500 group-hover:scale-110"></span>
            <span className="relative z-10 text-black">
              Get Website Now
            </span>
          </motion.button>

        <motion.a
  whileHover={{ scale: 1.05, y: -3 }}
  whileTap={{ scale: 0.97 }}
  transition={{ type: "spring", stiffness: 300 }}
  href="https://www.instagram.com/appf.orgetech"
  target="_blank"
  rel="noopener noreferrer"
  className="px-10 py-4 rounded-xl font-medium border border-white/20 text-white"
  
>
  DM on Instagram 
</motion.a>
        </div>
      </motion.section>

      {/* ================= SERVICES ================= */}
      <motion.section
        id="services"
        variants={fadeUp}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        className="relative z-10 py-28 px-6 bg-black"
      >
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-3xl md:text-5xl font-bold">
            Our <span className="text-amber-400">Services</span>
          </h2>

          <div className="grid md:grid-cols-2 gap-10 mt-20">
            {[
              "Business Websites",
              "Mobile App Development",
              "Gym & Restaurant Websites",
              "College Projects"
            ].map((title, index) => (
              <motion.div
                key={index}
                whileHover={{ y: -12 }}
                transition={{ type: "spring", stiffness: 200 }}
                className="p-10 rounded-3xl bg-white/5 border border-white/10 hover:border-amber-400/60 transition duration-300"
              >
                <h3 className="text-2xl font-semibold">{title}</h3>
                <p className="mt-4 text-gray-400">
                  Modern, responsive and performance-focused digital solutions.
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* ================= PORTFOLIO ================= */}
      <motion.section
        id="portfolio"
        variants={fadeUp}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        className="relative z-10 py-28 px-6 bg-black"
      >
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-3xl md:text-5xl font-bold">
            Our <span className="text-amber-400">Portfolio</span>
          </h2>

          <div className="grid md:grid-cols-3 gap-10 mt-20">
            {[
              {
                title: "Gym Website",
                img: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=800&q=80",
                desc: "Modern fitness website with membership plans."
              },
              {
                title: "Restaurant Website",
                img: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=800&q=80",
                desc: "Elegant restaurant website with booking system."
              },
              {
                title: "Business Website",
                img: "https://images.unsplash.com/photo-1492724441997-5dc865305da7?auto=format&fit=crop&w=800&q=80",
                desc: "Clean corporate website for startups."
              }
            ].map((project, index) => (
              <motion.div
                key={index}
                whileHover={{ y: -12 }}
                transition={{ type: "spring", stiffness: 200 }}
                className="group rounded-3xl overflow-hidden bg-white/5 border border-white/10 hover:border-amber-400/60 transition duration-300"
              >
                <div className="relative h-56 overflow-hidden">
                  <img
                    src={project.img}
                    alt={project.title}
                    className="w-full h-full object-cover transition duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
                </div>

                <div className="p-6 text-left">
                  <h3 className="text-xl font-semibold">{project.title}</h3>
                  <p className="mt-3 text-gray-400 text-sm">{project.desc}</p>

                  <button
                    onClick={() =>
                      project.title === "Gym Website"
                        ? navigate("/gym-demo")
                        : project.title === "Restaurant Website"
                        ? navigate("/restaurant-demo")
                        : navigate("/business-demo")
                    }
                    className="mt-5 text-amber-400 font-medium"
                  >
                    View Demo →
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>
      <motion.section
  id="contact"
  variants={fadeUp}
  initial="hidden"
  whileInView="show"
  viewport={{ once: true }}
  className="relative z-10 py-28 px-6 bg-black"
>
{/* ================= PRICING ================= */}
<motion.section
  id="pricing"
  variants={fadeUp}
  initial="hidden"
  whileInView="show"
  viewport={{ once: true }}
  className="relative z-10 py-32 px-6 bg-black"
>
  <div className="max-w-6xl mx-auto text-center">

    <h2 className="text-3xl md:text-5xl font-bold">
      Simple <span className="text-amber-400">Pricing</span>
    </h2>

    <p className="mt-6 text-gray-400 max-w-2xl mx-auto">
      Transparent pricing designed for startups, local shops and growing businesses.
    </p>

    <div className="grid md:grid-cols-3 gap-10 mt-20">

      {/* STARTER */}
      <motion.div
        whileHover={{ y: -12 }}
        transition={{ type: "spring", stiffness: 200 }}
        className="p-10 rounded-3xl bg-white/5 border border-white/10 hover:border-amber-400/60 transition"
      >
        <h3 className="text-2xl font-semibold">Starter</h3>
        <p className="mt-6 text-4xl font-bold text-amber-400">₹2999</p>

        <ul className="mt-8 text-gray-400 space-y-3 text-sm">
          <li>✔ 3 Page Website</li>
          <li>✔ Mobile Responsive</li>
          <li>✔ Basic SEO</li>
          <li>✔ 7 Days Support</li>
        </ul>

        <a
          href="https://www.instagram.com/appf.orgetech"
          target="_blank"
          rel="noopener noreferrer"
          className="mt-10 inline-block px-6 py-3 border border-amber-400 text-amber-400 rounded-lg hover:bg-amber-400 hover:text-black transition"
        >
          Get Started
        </a>
      </motion.div>

      {/* PRO (Highlighted) */}
      <motion.div
        whileHover={{ y: -15 }}
        transition={{ type: "spring", stiffness: 200 }}
        className="p-10 rounded-3xl bg-gradient-to-b from-yellow-400/10 via-amber-500/10 to-orange-500/10 border border-amber-400 shadow-2xl"
      >
        <div className="mb-4 text-xs uppercase tracking-wider text-amber-400">
          Most Popular
        </div>

        <h3 className="text-2xl font-semibold">Pro</h3>
        <p className="mt-6 text-4xl font-bold text-amber-400">₹6999</p>

        <ul className="mt-8 text-gray-300 space-y-3 text-sm">
          <li>✔ 5 Page Website</li>
          <li>✔ Premium UI Design</li>
          <li>✔ Speed Optimized</li>
          <li>✔ 1 Month Support</li>
        </ul>

        <a
          href="https://www.instagram.com/appf.orgetech"
          target="_blank"
          rel="noopener noreferrer"
          className="mt-10 inline-block px-6 py-3 bg-gradient-to-r from-yellow-400 via-amber-500 to-orange-500 text-black rounded-lg font-semibold hover:scale-105 transition"
        >
          Get Started
        </a>
      </motion.div>

      {/* PREMIUM */}
      <motion.div
        whileHover={{ y: -12 }}
        transition={{ type: "spring", stiffness: 200 }}
        className="p-10 rounded-3xl bg-white/5 border border-white/10 hover:border-amber-400/60 transition"
      >
        <h3 className="text-2xl font-semibold">Premium</h3>
        <p className="mt-6 text-4xl font-bold text-amber-400">₹14999</p>

        <ul className="mt-8 text-gray-400 space-y-3 text-sm">
          <li>✔ Custom Design</li>
          <li>✔ Advanced Animations</li>
          <li>✔ SEO Optimized</li>
          <li>✔ 3 Months Support</li>
        </ul>

        <a
          href="https://www.instagram.com/appf.orgetech"
          target="_blank"
          rel="noopener noreferrer"
          className="mt-10 inline-block px-6 py-3 border border-amber-400 text-amber-400 rounded-lg hover:bg-amber-400 hover:text-black transition"
        >
          Get Started
        </a>
      </motion.div>

    </div>
  </div>
</motion.section>


  <div className="max-w-4xl mx-auto text-center">

    <h2 className="text-3xl md:text-5xl font-bold">
      Let's Work <span className="text-amber-400">Together</span>
    </h2>

    <p className="mt-6 text-gray-400">
      Ready to build your website or mobile app?  
      Contact us directly and let’s start your project.
    </p>

    <div className="mt-12 flex flex-col md:flex-row gap-6 justify-center">

      {/* Instagram Button */}
      <motion.a
        whileHover={{ scale: 1.05, y: -3 }}
        whileTap={{ scale: 0.97 }}
        transition={{ type: "spring", stiffness: 300 }}
        href="https://www.instagram.com/appf.orgetech?igsh=ZzB6dWl0Y3Vka211"
        target="_blank"
        rel="noopener noreferrer"
        className="px-10 py-4 rounded-xl font-semibold 
        border border-white/20 
        hover:border-amber-400 
        hover:text-amber-400 
        transition duration-300"
      >
        DM on Instagram
      </motion.a>

      {/* Gmail Button */}
     <motion.a
  whileHover={{ scale: 1.05, y: -3 }}
  whileTap={{ scale: 0.97 }}
  transition={{ type: "spring", stiffness: 300 }}
  href="https://mail.google.com/mail/?view=cm&fs=1&to=appforgetechs@gmail.com&su=Website%20Inquiry"
  target="_blank"
  rel="noopener noreferrer"
  className="relative px-10 py-4 rounded-xl font-semibold overflow-hidden group"
>
  <span className="absolute inset-0 bg-gradient-to-r from-yellow-400 via-amber-500 to-orange-500 transition duration-500 group-hover:scale-110"></span>
  <span className="relative z-10 text-black">
    Email Us
  </span>
</motion.a>
 

    </div>
  </div>
</motion.section>

{/* ================= FOOTER ================= */}
<footer className="relative z-10 bg-black border-t border-white/10 py-12 px-6">
  <div className="max-w-6xl mx-auto text-center">

    {/* Logo */}
    <h2 className="text-2xl font-bold">
      App<span className="text-amber-400">ForgeTech</span>
    </h2>

    {/* Tagline */}
    <p className="mt-4 text-gray-400 max-w-xl mx-auto">
      Building premium websites & mobile apps for businesses, gyms,
      restaurants and startups.
    </p>

    {/* Links */}
    <div className="mt-8 flex justify-center gap-8 text-sm text-gray-400">

      <a
        href="https://www.instagram.com/appf.orgetech"
        target="_blank"
        rel="noopener noreferrer"
        className="hover:text-amber-400 transition"
      >
       Instagram
        
      </a>
    

      <a
        href="https://mail.google.com/mail/?view=cm&fs=1&to=appforgetechs@gmail.com"
        target="_blank"
        rel="noopener noreferrer"
        className="hover:text-amber-400 transition"
      >
        Gmail
      </a>

    </div>

    {/* Divider */}
    <div className="mt-10 border-t border-white/10 pt-6 text-gray-500 text-sm">
      © {new Date().getFullYear()} AppForgeTech. All rights reserved.
    </div>

  </div>
</footer>
    </div>
  );
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/gym-demo" element={<GymDemo />} />
      <Route path="/restaurant-demo" element={<RestaurantDemo />} />
      <Route path="/business-demo" element={<BusinessDemo />} />
    </Routes>
  );
}

export default App;