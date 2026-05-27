import React from "react";
import g1 from "./assets/g1.jpeg";
import g2 from "./assets/g2.jpeg";
import g3 from "./assets/g3.jpeg";
import g4 from "./assets/g4.jpeg";
import g5 from "./assets/g5.jpeg"; 
import g6 from "./assets/g6.jpeg";
import g7 from "./assets/g7.jpeg";
import logo from "./assets/logo_gym.jpg";
import {
  Dumbbell,
  Phone,
  MapPin,
  Star,
  Flame,
  HeartPulse,
  Trophy,
} from "lucide-react";

export default function App() {
  return (
    <div className="bg-black text-white min-h-screen overflow-x-hidden font-sans">
      
      {/* NAVBAR */}
<nav className="fixed top-0 left-0 w-full z-50 bg-black/60 backdrop-blur-lg border-b border-yellow-500/10">
  <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">

    {/* LOGO + TITLE */}
    <div className="flex items-center gap-3">

      <img
        src={logo}
        alt="SATYA GYM Logo"
        className="w-14 h-14 object-contain drop-shadow-[0_0_15px_rgba(255,165,0,0.4)]"
      />

      <div>
        <h1 className="text-xl md:text-2xl font-extrabold bg-gradient-to-r from-yellow-400 to-orange-500 bg-clip-text text-transparent tracking-wide">
          SATYA GYM
        </h1>

        <p className="text-[10px] md:text-xs text-gray-400 tracking-[3px] uppercase">
          Transform Yourself
        </p>
      </div>
    </div>

    {/* NAV LINKS */}
    <div className="hidden md:flex gap-8 text-sm tracking-wide font-medium">

      <a
        href="#home"
        className="hover:text-yellow-400 transition duration-300"
      >
        Home
      </a>

      <a
        href="#about"
        className="hover:text-yellow-400 transition duration-300"
      >
        About
      </a>

      <a
        href="#plans"
        className="hover:text-yellow-400 transition duration-300"
      >
        Plans
      </a>

      <a
        href="#contact"
        className="hover:text-yellow-400 transition duration-300"
      >
        Contact
      </a>
    </div>
  </div>
</nav>

      {/* HERO */}
      <section
        id="home"
        className="relative h-screen bg-cover bg-center flex items-center justify-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=1600&auto=format&fit=crop')",
        }}
      >
        <div className="absolute inset-0 bg-black/75"></div>

        {/* ORANGE GLOW */}
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-orange-500/10 to-transparent"></div>

        <div className="relative z-10 text-center px-6">
          <div className="border border-yellow-500 px-5 py-2 rounded-full inline-block mb-6 bg-yellow-500/10">
            <p className="text-yellow-400 tracking-widest text-sm">
              SATYA ALMIGHTY GYM
            </p>
          </div>

          <h1 className="text-4xl md:text-7xl font-extrabold leading-tight max-w-5xl mx-auto">
            BUILD YOUR{" "}
            <span className="bg-gradient-to-r from-yellow-400 to-orange-500 bg-clip-text text-transparent">
              STRONGEST
            </span>{" "}
            SELF
          </h1>

          <p className="mt-6 text-gray-300 max-w-2xl mx-auto text-lg leading-8">
            Premium fitness center in Tuni with world-class equipment,
            motivating atmosphere, cardio training, and expert trainers.
          </p>

          <div className="flex gap-4 mt-10 flex-wrap justify-center">
            <a
              href="tel:09666732194"
              className="bg-gradient-to-r from-yellow-400 to-orange-500 hover:scale-105 transition px-8 py-4 rounded-2xl text-black font-bold shadow-xl"
            >
              Join Now
            </a>

            <a
              href="#plans"
              className="border border-yellow-500 hover:bg-yellow-500 hover:text-black transition px-8 py-4 rounded-2xl text-yellow-400 font-bold"
            >
              View Plans
            </a>
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="py-24 px-6 bg-[#0a0a0a]">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-14 items-center">
          
          {/* Replace this image with actual gym image later */}
          <div>
            <img
              src="https://images.unsplash.com/photo-1571902943202-507ec2618e8f?q=80&w=1200&auto=format&fit=crop"
              alt="gym"
              className="rounded-3xl shadow-2xl border border-yellow-500/20"
            />
          </div>

          <div>
            <h2 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
              Why Choose{" "}
              <span className="text-yellow-400">
                SATYA Almighty GYM?
              </span>
            </h2>

            <p className="text-gray-400 text-lg leading-8">
              SATYA Almighty GYM is one of the most trusted fitness centers in
              Tuni, known for premium equipment, supportive trainers, and a
              motivating atmosphere that helps members transform themselves.
            </p>

            <div className="grid grid-cols-2 gap-5 mt-10">
              <div className="bg-[#111] border border-yellow-500/10 p-5 rounded-2xl hover:border-yellow-400 transition">
                <Dumbbell className="text-yellow-400 mb-3" size={32} />
                <h3 className="font-bold text-lg">Modern Equipment</h3>
              </div>

              <div className="bg-[#111] border border-yellow-500/10 p-5 rounded-2xl hover:border-yellow-400 transition">
                <HeartPulse className="text-yellow-400 mb-3" size={32} />
                <h3 className="font-bold text-lg">Cardio Training</h3>
              </div>

              <div className="bg-[#111] border border-yellow-500/10 p-5 rounded-2xl hover:border-yellow-400 transition">
                <Trophy className="text-yellow-400 mb-3" size={32} />
                <h3 className="font-bold text-lg">Expert Trainers</h3>
              </div>

              <div className="bg-[#111] border border-yellow-500/10 p-5 rounded-2xl hover:border-yellow-400 transition">
                <Flame className="text-yellow-400 mb-3" size={32} />
                <h3 className="font-bold text-lg">Fat Loss Programs</h3>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-8 mt-16">

  {/* REGULAR MEMBERSHIP */}
  <div className="bg-[#111] border border-yellow-500/20 rounded-3xl p-8 hover:border-yellow-400 transition">

    <h3 className="text-3xl font-bold text-yellow-400 mb-6">
      Regular Membership
    </h3>

    <div className="space-y-5 text-lg">

      <div className="flex justify-between border-b border-yellow-500/10 pb-3">
        <span>1 Month</span>
        <span className="font-bold text-yellow-400">₹1,499</span>
      </div>

      <div className="flex justify-between border-b border-yellow-500/10 pb-3">
        <span>3 Months</span>
        <span className="font-bold text-yellow-400">
          ₹3,999
        </span>
      </div>

      <div className="flex justify-between border-b border-yellow-500/10 pb-3">
        <span>6 Months</span>
        <span className="font-bold text-yellow-400">
          ₹5,999
        </span>
      </div>

      <div className="flex justify-between border-b border-yellow-500/10 pb-3">
        <span>12 Months</span>
        <span className="font-bold text-yellow-400">
          ₹8,999
        </span>
      </div>

    </div>

    <button className="mt-10 w-full bg-gradient-to-r from-yellow-400 to-orange-500 text-black py-4 rounded-xl font-bold hover:opacity-90">
      Join Now
    </button>
  </div>

  {/* PREMIUM MEMBERSHIP */}
  <div className="bg-gradient-to-b from-yellow-400 to-orange-500 text-black rounded-3xl p-8 shadow-2xl shadow-orange-500/20">

    <div className="bg-black text-yellow-400 w-fit px-4 py-2 rounded-full text-sm font-bold">
      PREMIUM / PERSONAL TRAINING
    </div>

    <h3 className="text-3xl font-bold mt-6 mb-6">
      Personal Training Plans
    </h3>

    <div className="space-y-5 text-lg">

      <div className="flex justify-between border-b border-black/20 pb-3">
        <span>1 Month</span>
        <span className="font-bold">₹3,999</span>
      </div>

      <div className="flex justify-between border-b border-black/20 pb-3">
        <span>3 Months</span>
        <span className="font-bold">₹9,999</span>
      </div>

      <div className="flex justify-between border-b border-black/20 pb-3">
        <span>6 Months</span>
        <span className="font-bold">₹14,999</span>
      </div>

      <div className="flex justify-between border-b border-black/20 pb-3">
        <span>12 Months</span>
        <span className="font-bold">₹24,999</span>
      </div>

    </div>

    <button className="mt-10 w-full bg-black text-yellow-400 py-4 rounded-xl font-bold hover:bg-[#111]">
      Join Now
    </button>
  </div>
</div>
      {/* GALLERY */}
<section className="py-24 px-6 bg-black">
  <div className="text-center">
    <p className="text-yellow-400 tracking-widest">
      GYM GALLERY
    </p>

    <h2 className="text-5xl font-bold mt-4">
      Inside SATYA Almighty GYM
    </h2>
  </div>

  <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-6 mt-16">

    <img
      src={g3}
      alt=""
      className="rounded-3xl h-[400px] w-full object-cover hover:scale-105 transition duration-500"
    />

    <img
      src={g4}
      alt=""
      className="rounded-3xl h-[400px] w-full object-cover hover:scale-105 transition duration-500"
    />

    <img
      src={g5}
      alt=""
      className="rounded-3xl h-[400px] w-full object-cover hover:scale-105 transition duration-500"
    />

    <img
      src={g6}
      alt=""
      className="rounded-3xl h-[400px] w-full object-cover hover:scale-105 transition duration-500"
    />

    <img
      src={g7}
      alt=""
      className="rounded-3xl h-[400px] w-full object-cover hover:scale-105 transition duration-500"
    />

  </div>
</section>
      {/* TESTIMONIALS */}
      <section className="py-24 px-6 bg-[#0a0a0a]">
        <div className="text-center">
          <p className="text-yellow-400 tracking-widest">
            TESTIMONIALS
          </p>

          <h2 className="text-5xl font-bold mt-4">
            What Members Say
          </h2>
        </div>

        <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-8 mt-16">
          
          {[
            "The gym has excellent equipment and a clean, motivating environment.",
            "Fantastic gym with a positive atmosphere and amazing trainers!",
            "Very supportive staff and premium fitness atmosphere.",
          ].map((review, index) => (
            <div
              key={index}
              className="bg-[#111] p-8 rounded-3xl border border-yellow-500/10 hover:border-yellow-400 transition"
            >
              <Star className="text-yellow-400 mb-4" />

              <p className="text-gray-300 leading-8">
                “{review}”
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="py-24 px-6 bg-black">
        <div className="max-w-5xl mx-auto text-center">
          <p className="text-yellow-400 tracking-widest">
            CONTACT US
          </p>

          <h2 className="text-5xl font-bold mt-4">
            Start Your Fitness Journey Today
          </h2>

          <div className="grid md:grid-cols-2 gap-8 mt-16">
            
            <div className="bg-[#111] p-8 rounded-3xl border border-yellow-500/10 hover:border-yellow-400 transition">
              <Phone className="mx-auto text-yellow-400 mb-4" size={36} />

              <h3 className="text-2xl font-bold">
                Call Us
              </h3>

              <p className="text-gray-400 mt-3 text-lg">
                096667 32194
              </p>
            </div>

            <div className="bg-[#111] p-8 rounded-3xl border border-yellow-500/10 hover:border-yellow-400 transition">
              <MapPin className="mx-auto text-yellow-400 mb-4" size={36} />

              <h3 className="text-2xl font-bold">
                Visit Us
              </h3>

              <p className="text-gray-400 mt-3 text-lg leading-8">
                Balaji Rd, opp. Bank of Baroda,
                <br />
                Tuni, Andhra Pradesh 533401
              </p>
            </div>
          </div>

          <a
            href="tel:09666732194"
            className="inline-block mt-12 bg-gradient-to-r from-yellow-400 to-orange-500 text-black px-10 py-5 rounded-2xl text-lg font-bold hover:scale-105 transition"
          >
            Contact Now
          </a>
        </div>
      </section>

      {/* FLOATING WHATSAPP */}
      <a
        href="https://wa.me/919666732194"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 bg-green-500 hover:bg-green-400 text-white px-5 py-4 rounded-full shadow-2xl z-50 font-bold"
      >
        WhatsApp
      </a>

      {/* FOOTER */}
      <footer className="border-t border-yellow-500/10 py-8 text-center text-gray-500">
        © 2026 SATYA Almighty GYM • Designed with passion
      </footer>
    </div>
  );
}