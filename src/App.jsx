import React from "react";

import logo from "./assets/logo_gym.jpg";

import g1 from "./assets/g1.png";
import g2 from "./assets/g2.png";
import g3 from "./assets/g3.png";
import g4 from "./assets/g4.png";
import g5 from "./assets/g5.png";
import g6 from "./assets/g6.png";
import g7 from "./assets/g7.png";
import g8 from "./assets/g8.png";

import {
  Dumbbell,
  Phone,
  MapPin,
  Star,
  Trophy,
  Flame,
  HeartPulse,
} from "lucide-react";

export default function App() {
  return (
    <div className="bg-[#0a0a0a] text-white min-h-screen overflow-x-hidden font-sans">

      {/* NAVBAR */}
      <nav className="fixed top-0 left-0 w-full z-50 bg-black/50 backdrop-blur-xl border-b border-yellow-400/10">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">

          <div className="flex items-center gap-3">

            <img
              src={logo}
              alt="logo"
              className="w-14 h-14 rounded-full object-cover border border-yellow-400/30"
            />

            <div>
              <h1 className="text-xl md:text-2xl font-bold bg-gradient-to-r from-yellow-200 to-yellow-500 bg-clip-text text-transparent">
                SPORT LIFE
              </h1>

              <p className="text-[10px] md:text-xs text-gray-400 tracking-[3px] uppercase">
                Fitness Club
              </p>
            </div>
          </div>

          <div className="hidden md:flex gap-8 text-sm font-medium">
            <a href="#home" className="hover:text-yellow-400 transition">
              Home
            </a>

            <a href="#about" className="hover:text-yellow-400 transition">
              About
            </a>

            <a href="#plans" className="hover:text-yellow-400 transition">
              Plans
            </a>

            <a href="#gallery" className="hover:text-yellow-400 transition">
              Gallery
            </a>

            <a href="#contact" className="hover:text-yellow-400 transition">
              Contact
            </a>
          </div>
        </div>
      </nav>

      {/* HERO */}
<section
  id="home"
  className="relative min-h-screen bg-cover bg-top flex items-center justify-center pt-24"
  style={{
    backgroundImage: `url(${g1})`,
  }}
>
  <div className="absolute inset-0 bg-black/75"></div>

  <div className="absolute inset-0 bg-gradient-to-b from-yellow-500/10 via-black/20 to-black"></div>

  <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">

    <img
      src={logo}
      alt="logo"
      className="w-24 md:w-32 mx-auto mb-6 rounded-2xl shadow-[0_0_40px_rgba(255,215,0,0.25)]"
    />

    <div className="border border-yellow-400/30 bg-yellow-400/10 px-5 py-2 rounded-full inline-block mb-6">
      <p className="text-yellow-300 tracking-[4px] text-[10px] md:text-sm uppercase">
        Hyderabad Premium Fitness Club
      </p>
    </div>

    <h1 className="text-4xl md:text-6xl font-extrabold leading-tight">
      ELEVATE YOUR
      <br />

      <span className="bg-gradient-to-r from-yellow-200 to-yellow-500 bg-clip-text text-transparent">
        FITNESS JOURNEY
      </span>
    </h1>

    <p className="mt-6 text-gray-300 max-w-xl mx-auto text-base md:text-lg leading-8">
      Experience premium fitness training, world-class equipment,
      supportive trainers, and a motivating environment designed
      for transformation.
    </p>

    <div className="flex flex-wrap justify-center gap-3 mt-8">

      <a
        href="#plans"
        className="bg-gradient-to-r from-yellow-300 to-yellow-500 hover:scale-105 transition px-7 py-3 rounded-2xl text-black font-bold shadow-xl"
      >
        Explore Plans
      </a>

      <a
        href="#contact"
        className="border border-yellow-400 text-yellow-300 hover:bg-yellow-400 hover:text-black transition px-7 py-3 rounded-2xl font-bold"
      >
        Contact Us
      </a>

    </div>
  </div>
</section>

      {/* ABOUT */}
      <section
        id="about"
        className="py-16 px-6 bg-gradient-to-b from-[#111] to-[#0a0a0a]"
      >
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-14 items-center">

          <div>
            <img
              src={g2}
              alt="gym"
              className="rounded-3xl shadow-2xl border border-yellow-400/20 h-[520px] object-cover w-full"
            />
          </div>

          <div>

            <p className="text-yellow-400 tracking-[4px] uppercase text-sm">
              About Sport Life
            </p>

            <h2 className="text-4xl md:text-5xl font-bold mt-4 leading-tight">
              Premium Fitness Experience
              <span className="text-yellow-400"> in Hyderabad</span>
            </h2>

            <p className="text-gray-400 text-lg leading-8 mt-6">
              SPORT LIFE Fitness Club offers a premium training atmosphere with
              modern equipment, supportive trainers, and a clean hygienic
              environment trusted by thousands of fitness enthusiasts.
            </p>

            <div className="grid grid-cols-2 gap-4 mt-8">

              <div className="bg-[#151515] border border-yellow-400/10 p-4 rounded-2xl hover:border-yellow-400 transition">
                <Dumbbell className="text-yellow-400 mb-3" size={32} />
                <h3 className="font-bold text-lg">
                  Modern Equipment
                </h3>
              </div>

              <div className="bg-[#151515] border border-yellow-400/10 p-4 rounded-2xl hover:border-yellow-400 transition">
                <HeartPulse className="text-yellow-400 mb-3" size={32} />
                <h3 className="font-bold text-lg">
                  Cardio Zone
                </h3>
              </div>

              <div className="bg-[#151515] border border-yellow-400/10 p-4 rounded-2xl hover:border-yellow-400 transition">
                <Trophy className="text-yellow-400 mb-3" size={32} />
                <h3 className="font-bold text-lg">
                  Expert Trainers
                </h3>
              </div>

              <div className="bg-[#151515] border border-yellow-400/10 p-5 rounded-2xl hover:border-yellow-400 transition">
                <Flame className="text-yellow-400 mb-3" size={32} />
                <h3 className="font-bold text-lg">
                  Transformation Programs
                </h3>
              </div>

            </div>
          </div>
        </div>
      </section>

      {/* MEMBERSHIP */}
      <section id="plans" className="py-16 px-6 bg-[#0a0a0a]">

        <div className="text-center">

          <p className="text-yellow-400 tracking-[4px] uppercase text-sm">
            Membership Plans
          </p>

          <h2 className="text-5xl font-bold mt-4">
            Choose Your Plan
          </h2>
        </div>

        <div className="max-w-5xl mx-auto grid md:grid-cols-3 gap-6 mt-12">

          {/* PLAN 1 */}
          <div className="bg-[#151515] border border-yellow-400/10 rounded-3xl p-6 hover:border-yellow-400 transition">

            <h3 className="text-3xl font-bold mb-4">
              Starter
            </h3>

            <p className="text-yellow-400 text-xl font-semibold">
              Flexible Membership
            </p>

            <ul className="mt-8 space-y-4 text-gray-300">
              <li>✔ Full Gym Access</li>
              <li>✔ Cardio Training</li>
              <li>✔ Friendly Trainers</li>
            </ul>

            <button className="mt-10 w-full bg-gradient-to-r from-yellow-300 to-yellow-500 text-black py-4 rounded-xl font-bold hover:opacity-90">
              Enquire Now
            </button>
          </div>

          {/* PLAN 2 */}
          <div className="bg-gradient-to-b from-yellow-300 to-yellow-500 text-black rounded-3xl p-6 scale-105 shadow-2xl shadow-yellow-500/20">

            <div className="bg-black text-yellow-400 w-fit px-4 py-2 rounded-full text-sm font-bold">
              MOST POPULAR
            </div>

            <h3 className="text-3xl font-bold mt-6 mb-4">
              Premium
            </h3>

            <p className="text-xl font-semibold">
              Custom Fitness Programs
            </p>

            <ul className="mt-8 space-y-4">
              <li>✔ Strength Training</li>
              <li>✔ Personalized Guidance</li>
              <li>✔ Premium Environment</li>
              <li>✔ Full Equipment Access</li>
            </ul>

            <button className="mt-10 w-full bg-black text-yellow-400 py-4 rounded-xl font-bold hover:bg-[#111]">
              Enquire Now
            </button>
          </div>

          {/* PLAN 3 */}
          <div className="bg-[#151515] border border-yellow-400/10 rounded-3xl p-6 hover:border-yellow-400 transition">

            <h3 className="text-3xl font-bold mb-4">
              Elite
            </h3>

            <p className="text-yellow-400 text-xl font-semibold">
              Advanced Training
            </p>

            <ul className="mt-8 space-y-4 text-gray-300">
              <li>✔ Personal Training</li>
              <li>✔ Expert Support</li>
              <li>✔ Premium Facilities</li>
            </ul>

            <button className="mt-10 w-full bg-gradient-to-r from-yellow-300 to-yellow-500 text-black py-4 rounded-xl font-bold hover:opacity-90">
              Enquire Now
            </button>
          </div>

        </div>
      </section>

      {/* GALLERY */}
<section
  id="gallery"
  className="py-24 px-6 bg-gradient-to-b from-[#0a0a0a] to-[#111]"
>
  <div className="text-center">
    <p className="text-yellow-400 tracking-[4px] uppercase text-sm">
      Gym Gallery
    </p>

    <h2 className="text-4xl md:text-5xl font-bold mt-4">
      Inside SPORT LIFE
    </h2>
  </div>

  <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-16">

    {[g3, g4, g5, g6, g7, g8].map((img, index) => (
      <div
        key={index}
        className="overflow-hidden rounded-3xl border border-yellow-400/10 bg-[#151515]"
      >
        <img
          src={img}
          alt=""
          className="w-full h-[250px] md:h-[300px] object-cover hover:scale-110 transition duration-500"
        />
      </div>
    ))}

  </div>
</section>

      {/* CONTACT */}
      <section
        id="contact"
        className="py-16 px-6 bg-gradient-to-b from-[#111] to-black"
      >

        <div className="max-w-5xl mx-auto text-center">

          <p className="text-yellow-400 tracking-[4px] uppercase text-sm">
            Contact Us
          </p>

          <h2 className="text-5xl font-bold mt-4">
            Begin Your Transformation
          </h2>

          <div className="grid md:grid-cols-2 gap-6 mt-12">

            <div className="bg-[#151515] p-6 rounded-3xl border border-yellow-400/10 hover:border-yellow-400 transition">
              <Phone
                className="mx-auto text-yellow-400 mb-4"
                size={36}
              />

              <h3 className="text-2xl font-bold">
                Call Us
              </h3>

              <p className="text-gray-400 mt-3 text-lg">
                063038 89740
              </p>
            </div>

            <div className="bg-[#151515] p-6 rounded-3xl border border-yellow-400/10 hover:border-yellow-400 transition">
              <MapPin
                className="mx-auto text-yellow-400 mb-4"
                size={36}
              />

              <h3 className="text-2xl font-bold">
                Visit Us
              </h3>

              <p className="text-gray-400 mt-3 text-lg leading-8">
                Sophia Plaza, Hyderabad,
                <br />
                Telangana 500006
              </p>
            </div>
          </div>

          <a
            href="tel:06303889740"
            className="inline-block mt-12 bg-gradient-to-r from-yellow-300 to-yellow-500 text-black px-10 py-5 rounded-2xl text-lg font-bold hover:scale-105 transition"
          >
            Contact Now
          </a>
        </div>
      </section>

      {/* WHATSAPP */}
      <a
        href="https://wa.me/916303889740"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 bg-green-500 hover:bg-green-400 text-white px-5 py-4 rounded-full shadow-2xl z-50 font-bold"
      >
        WhatsApp
      </a>

      {/* FOOTER */}
      <footer className="border-t border-yellow-400/10 py-8 text-center text-gray-500">
        © 2026 SPORT LIFE FITNESS CLUB • Premium Fitness Experience
      </footer>
    </div>
  );
}