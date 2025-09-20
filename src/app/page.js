"use client";
import Image from "next/image";
import { FaUtensils, FaMapMarkerAlt, FaPhone } from "react-icons/fa";

export default function Home() {
  return (
    <main className="bg-amber-50 text-stone-800 font-sans">
      {/* HEADER */}
      <header className="sticky top-0 bg-white/90 backdrop-blur-md shadow-sm z-50">
        <div className="max-w-6xl mx-auto flex justify-between items-center py-4 px-6">
          <div className="flex items-center gap-2">
            <FaUtensils className="text-amber-600 text-2xl" />
            <span className="font-bold text-xl">TastyCulinary</span>
          </div>
          <nav className="hidden md:flex gap-6 font-medium">
            <a href="#menu" className="hover:text-amber-600 transition">
              Menu
            </a>
            <a href="#contact" className="hover:text-amber-600 transition">
              Contact
            </a>
          </nav>
        </div>
      </header>

      {/* HERO */}
      <section className="relative h-[32rem]">
        <Image
          src="/restaurant.jpeg"
          alt="Restaurant"
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-black/40 flex flex-col md:flex-row items-center justify-center gap-8 px-6">
          <div className="text-center md:text-left">
            <h1 className="text-5xl font-bold text-white">Tasty Culinary</h1>
            <p className="text-xl text-white mt-2">
              Flavors that you&apos;re going to <u>love</u>
            </p>
          </div>
          {/* Fake Google Maps Embed */}
          <div className="w-80 h-60 rounded-lg overflow-hidden shadow-lg border-4 border-white">
            <iframe
              title="Restaurant Location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d31107.329284359364!2d-83.0235!3d39.9612!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x88388f3aa2d0a0d5%3A0x2f0dbb6b5e2b67c!2sColumbus%2C%20Ohio!5e0!3m2!1sen!2sus!4v1695222000000!5m2!1sen!2sus"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
        </div>
      </section>

      {/* MENU */}
      <section id="menu" className="max-w-6xl mx-auto py-16 px-6">
        <h2 className="text-4xl font-bold mb-8 text-center">Menu</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {["Pizza", "Burger", "Salad"].map((item) => (
            <div
              key={item}
              className="bg-white rounded-xl shadow-lg p-6 hover:scale-105 transition"
            >
              <Image
                src={`/${item.toLowerCase()}.jpg`}
                alt={item}
                width={300}
                height={200}
                className="rounded"
              />
              <h3 className="text-2xl mt-4">{item}</h3>
              <p className="text-stone-600 mt-2">Starting from $6</p>
            </div>
          ))}
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="bg-amber-100 py-12">
        <div className="max-w-4xl mx-auto px-6 flex flex-col md:flex-row justify-around text-center">
          <div className="flex items-center justify-center gap-2 mb-4 md:mb-0">
            <FaMapMarkerAlt className="text-amber-600 text-xl" />
            <span>Ohio</span>
          </div>
          <div className="flex items-center justify-center gap-2">
            <FaPhone className="text-amber-600 text-xl" />
            <span>(1234) 456 789</span>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-stone-900 text-white text-center py-6">
        <p className="text-sm">
          © {new Date().getFullYear()} m1nem. All rights reserved.
        </p>
      </footer>
    </main>
  );
}

