"use client";

import { useState } from "react";
export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <main className="min-h-screen bg-black text-white">

    {/* Navbar */}
<nav className="fixed top-0 left-0 w-full bg-black/90 backdrop-blur-md border-b border-yellow-500 z-50">
  <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-5">

    <h1 className="text-3xl font-bold text-yellow-500">
      SHAHNAAZ
    </h1>

    {/* Desktop Menu */}
    <ul className="hidden md:flex gap-8 text-white">
      <a href="#home"><li className="hover:text-yellow-500">Home</li></a>
      <a href="#services"><li className="hover:text-yellow-500">Services</li></a>
      <a href="#gallery"><li className="hover:text-yellow-500">Gallery</li></a>
      <a href="#about"><li className="hover:text-yellow-500">About</li></a>
      <a href="#contact"><li className="hover:text-yellow-500">Contact</li></a>
    </ul>

    {/* Book Button */}
    <button className="hidden md:block bg-yellow-500 text-black px-6 py-3 rounded-full font-semibold">
      Book Now
    </button>

    {/* Mobile Menu Button */}
    <button
      className="md:hidden text-yellow-500 text-3xl"
      onClick={() => setMenuOpen(!menuOpen)}
    >
      ☰
    </button>

  </div>

  {/* Mobile Menu */}
  {menuOpen && (
    <div className="md:hidden bg-black border-t border-yellow-500">
      <a href="#home" className="block px-6 py-4 text-white">Home</a>
      <a href="#services" className="block px-6 py-4 text-white">Services</a>
      <a href="#gallery" className="block px-6 py-4 text-white">Gallery</a>
      <a href="#about" className="block px-6 py-4 text-white">About</a>
      <a href="#contact" className="block px-6 py-4 text-white">Contact</a>

      <div className="p-6">
        <button className="w-full bg-yellow-500 text-black py-3 rounded-full font-bold">
          Book Now
        </button>
      </div>
    </div>
  )}
</nav>

      {/* Hero */}
      <section
  
  id="home"
  className="h-screen flex flex-col items-center justify-center text-center px-5"
>


        <h1 className="text-7xl md:text-9xl font-bold">
          SHAHNAAZ
        </h1>

        <p className="text-yellow-500 text-3xl mt-5">
          Premium Men's Salon
        </p>

        <p className="text-gray-400 mt-6 max-w-2xl">
          Premium Haircuts • Beard Grooming • Hair Spa • Hair Coloring • Facial
        </p>

        <div className="mt-10 flex gap-5">
          <a
  href="https://wa.me/919876543210"
  target="_blank"
  className="bg-yellow-500 text-black px-8 py-4 rounded-full font-bold"
>
  Book Appointment
</a>
<div className="mt-6 flex gap-4 justify-center">

<a
href="tel:+919876543210"
className="bg-white text-black px-8 py-3 rounded-full font-bold"
>
📞 Call Now
</a>

<a
href="https://wa.me/919876543210"
target="_blank"
className="bg-green-500 px-8 py-3 rounded-full font-bold"
>
WhatsApp
</a>

</div>
          <button className="border border-yellow-500 px-8 py-4 rounded-full">
            View Services
          </button>
        </div>

      </section>
{/* Services */}

<section id="services" className="bg-[#111] py-24">

  <div className="max-w-7xl mx-auto px-6">

    <h2 className="text-5xl font-bold text-center text-yellow-500 mb-16">
      Our Premium Services
    </h2>

    <div className="grid md:grid-cols-3 gap-8">

      {[
        {title:"Premium Hair Cut",price:"₹299"},
        {title:"Beard Styling",price:"₹199"},
        {title:"Hair Spa",price:"₹999"},
        {title:"Hair Coloring",price:"₹1499"},
        {title:"Facial",price:"₹799"},
        {title:"Head Massage",price:"₹499"},
      ].map((service,index)=>(

        <div
          key={index}
          className="bg-[#1b1b1b] border border-yellow-500 rounded-3xl p-8 hover:scale-105 duration-300"
        >

          <h3 className="text-2xl font-bold">
            {service.title}
          </h3>

          <p className="text-yellow-500 text-2xl mt-4">
            {service.price}
          </p>

          <button className="mt-8 bg-yellow-500 text-black px-6 py-3 rounded-full font-bold">
            Book Now
          </button>

        </div>

      ))}

    </div>

  </div>

</section>
{/* About Section */}

<section className="bg-black py-24">
  <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">

    <div>
      <img
        src="https://images.unsplash.com/photo-1622286342621-4bd786c2447c?q=80&w=1200"
        alt="Salon"
        className="rounded-3xl shadow-2xl border border-yellow-500"
      />
    </div>

    <div>
      <h2 className="text-5xl font-bold text-yellow-500 mb-6">
        About Shahnaaz Men Salon
      </h2>

      <p className="text-gray-300 leading-8 text-lg">
        Shahnaaz Men Salon is a premium destination for modern men's grooming.
        We specialize in luxury haircuts, beard styling, hair spa, facial,
        premium grooming packages and personalized styling experiences.
      </p>

      <div className="grid grid-cols-2 gap-6 mt-10">

        <div className="bg-[#1b1b1b] p-6 rounded-2xl border border-yellow-500">
          <h3 className="text-yellow-500 text-3xl font-bold">10+</h3>
          <p className="mt-2 text-gray-300">Years Experience</p>
        </div>

        <div className="bg-[#1b1b1b] p-6 rounded-2xl border border-yellow-500">
          <h3 className="text-yellow-500 text-3xl font-bold">5000+</h3>
          <p className="mt-2 text-gray-300">Happy Clients</p>
        </div>

        <div className="bg-[#1b1b1b] p-6 rounded-2xl border border-yellow-500">
          <h3 className="text-yellow-500 text-3xl font-bold">15+</h3>
          <p className="mt-2 text-gray-300">Luxury Services</p>
        </div>

        <div className="bg-[#1b1b1b] p-6 rounded-2xl border border-yellow-500">
          <h3 className="text-yellow-500 text-3xl font-bold">4.9★</h3>
          <p className="mt-2 text-gray-300">Customer Rating</p>
        </div>

      </div>
    </div>

  </div>
</section>
{/* Luxury Gallery */}

<section id="gallery" className="bg-[#111] py-24">

  <div className="max-w-7xl mx-auto px-6">

    <h2 className="text-5xl font-bold text-center text-yellow-500 mb-5">
      Our Luxury Gallery
    </h2>

    <p className="text-center text-gray-400 mb-16">
      Premium Grooming Experience
    </p>

    <div className="grid md:grid-cols-3 gap-8">

      <img
        src="https://images.unsplash.com/photo-1517832606299-7ae9b720a186?q=80&w=900"
        className="rounded-3xl h-80 w-full object-cover hover:scale-105 duration-300"
      />

      <img
        src="https://images.unsplash.com/photo-1503951914875-452162b0f3f1?q=80&w=900"
        className="rounded-3xl h-80 w-full object-cover hover:scale-105 duration-300"
      />

      <img
        src="https://images.unsplash.com/photo-1622286342621-4bd786c2447c?q=80&w=900"
        className="rounded-3xl h-80 w-full object-cover hover:scale-105 duration-300"
      />

      <img
        src="https://images.unsplash.com/photo-1512690459411-b0fd1c86b8a8?q=80&w=900"
        className="rounded-3xl h-80 w-full object-cover hover:scale-105 duration-300"
      />

      <img
        src="https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?q=80&w=900"
        className="rounded-3xl h-80 w-full object-cover hover:scale-105 duration-300"
      />

      <img
        src="https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?q=80&w=900"
        className="rounded-3xl h-80 w-full object-cover hover:scale-105 duration-300"
      />

    </div>

  </div>

</section>
{/* Expert Barbers */}

<section className="bg-black py-24">

  <div className="max-w-7xl mx-auto px-6">

    <h2 className="text-5xl font-bold text-center text-yellow-500 mb-5">
      Meet Our Expert Barbers
    </h2>

    <p className="text-center text-gray-400 mb-16">
      Professional Stylists With Years of Experience
    </p>

    <div className="grid md:grid-cols-3 gap-8">

      {[
        {
          name: "Umar faruqui",
          role: "Hair Stylist",
          image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=900",
        },
        {
          name: "Rahul Sharma",
          role: "Beard Expert",
          image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=900",
        },
        {
          name: "Arjun Verma",
          role: "Senior Barber",
          image: "https://images.unsplash.com/photo-1504257432389-52343af06ae3?q=80&w=900",
        },
      ].map((barber, index) => (
        <div
          key={index}
          className="bg-[#1b1b1b] rounded-3xl overflow-hidden border border-yellow-500 hover:scale-105 transition duration-300"
        >
          <img
            src={barber.image}
            alt={barber.name}
            className="w-full h-80 object-cover"
          />

          <div className="p-6 text-center">
            <h3 className="text-2xl font-bold text-white">
              {barber.name}
            </h3>

            <p className="text-yellow-500 mt-2">
              {barber.role}
            </p>
          </div>
        </div>
      ))}

    </div>

  </div>

</section>
{/* Testimonials */}

<section className="bg-[#111] py-24">
  <div className="max-w-7xl mx-auto px-6">

    <h2 className="text-5xl font-bold text-center text-yellow-500 mb-5">
      What Our Clients Say
    </h2>

    <p className="text-center text-gray-400 mb-16">
      Trusted by Thousands of Happy Customers
    </p>

    <div className="grid md:grid-cols-3 gap-8">

      {[
        {
          name: "Rahul Singh",
          review:
            "Best salon experience ever. Staff is professional and the haircut quality is outstanding.",
        },
        {
          name: "Amit Verma",
          review:
            "Luxury interior, premium service and very friendly barbers. Highly recommended.",
        },
        {
          name: "Mohit Sharma",
          review:
            "Hair Spa and Beard Styling were amazing. Worth every rupee.",
        },
      ].map((item, index) => (
        <div
          key={index}
          className="bg-[#1b1b1b] border border-yellow-500 rounded-3xl p-8 hover:scale-105 transition"
        >
          <div className="text-yellow-500 text-2xl mb-4">
            ⭐⭐⭐⭐⭐
          </div>

          <p className="text-gray-300 leading-7">
            "{item.review}"
          </p>

          <h3 className="text-xl font-bold text-white mt-6">
            {item.name}
          </h3>
        </div>
      ))}

    </div>
  </div>
</section>
{/* Membership */}

<section className="bg-black py-24">
  <div className="max-w-7xl mx-auto px-6">

    <h2 className="text-5xl font-bold text-center text-yellow-500 mb-16">
      Membership Plans
    </h2>

    <div className="grid md:grid-cols-3 gap-8">

      {[
        {
          name: "Silver",
          price: "₹999",
          benefits: ["2 Haircuts", "10% Discount", "Priority Booking"],
        },
        {
          name: "Gold",
          price: "₹1999",
          benefits: ["5 Haircuts", "Hair Spa", "15% Discount"],
        },
        {
          name: "Platinum",
          price: "₹3999",
          benefits: ["Unlimited Haircuts", "Hair Spa", "VIP Lounge"],
        },
      ].map((plan, index) => (
        <div
          key={index}
          className="bg-[#1b1b1b] border border-yellow-500 rounded-3xl p-8 text-center hover:scale-105 transition"
        >
          <h3 className="text-3xl font-bold text-yellow-500">
            {plan.name}
          </h3>

          <p className="text-5xl font-bold my-6">
            {plan.price}
          </p>

          {plan.benefits.map((item, i) => (
            <p key={i} className="text-gray-300 py-2">
              ✔ {item}
            </p>
          ))}

          <button className="mt-8 bg-yellow-500 text-black px-8 py-3 rounded-full font-bold">
            Join Now
          </button>
        </div>
      ))}

    </div>
  </div>
</section>
{/* Appointment Booking */}

<section className="bg-[#111] py-24">

  <div className="max-w-5xl mx-auto px-6">

    <h2 className="text-5xl font-bold text-center text-yellow-500 mb-5">
      Book Your Appointment
    </h2>

    <p className="text-center text-gray-400 mb-12">
      Book your premium grooming session in just a few clicks.
    </p>

    <form className="grid md:grid-cols-2 gap-6">

      <input
        type="text"
        placeholder="Your Name"
        className="bg-black border border-yellow-500 rounded-xl p-4 outline-none"
      />

      <input
        type="tel"
        placeholder="Phone Number"
        className="bg-black border border-yellow-500 rounded-xl p-4 outline-none"
      />

      <select className="bg-black border border-yellow-500 rounded-xl p-4">
        <option>Hair Cut</option>
        <option>Beard Styling</option>
        <option>Hair Spa</option>
        <option>Hair Coloring</option>
        <option>Facial</option>
      </select>

      <input
        type="date"
        className="bg-black border border-yellow-500 rounded-xl p-4"
      />

      <input
        type="time"
        className="bg-black border border-yellow-500 rounded-xl p-4"
      />

      <button
        className="bg-yellow-500 text-black font-bold rounded-xl p-4 hover:bg-yellow-400 transition"
      >
        Book Appointment
      </button>

    </form>

  </div>

</section>
{/* Contact */}

<section id="contact" className="bg-black py-24">

  <div className="max-w-7xl mx-auto px-6">

    <h2 className="text-5xl font-bold text-center text-yellow-500 mb-16">
      Contact Us
    </h2>

    <div className="grid md:grid-cols-3 gap-8">

      <div className="bg-[#1b1b1b] p-8 rounded-3xl border border-yellow-500">
        <h3 className="text-2xl font-bold text-yellow-500">📍 Address</h3>
        <p className="mt-4 text-gray-300">
          Shahnaaz Men Salon<br />
           Near pani tanki chauraha Bahraich, India
        </p>
      </div>

      <div className="bg-[#1b1b1b] p-8 rounded-3xl border border-yellow-500">
        <h3 className="text-2xl font-bold text-yellow-500">📞 Phone</h3>
        <p className="mt-4 text-gray-300">
          +91 9876543210
        </p>
      </div>

      <div className="bg-[#1b1b1b] p-8 rounded-3xl border border-yellow-500">
        <h3 className="text-2xl font-bold text-yellow-500">✉ Email</h3>
        <p className="mt-4 text-gray-300">
          info@shahnaazmensalon.com
        </p>
      </div>

    </div>

  </div>

</section>
{/* Pricing */}

<section className="bg-[#111] py-24">
  <div className="max-w-7xl mx-auto px-6">

    <h2 className="text-5xl font-bold text-center text-yellow-500 mb-16">
      Our Pricing
    </h2>

    <div className="grid md:grid-cols-3 gap-8">

      {[
        { title: "Basic", price: "₹299", services: "Hair Cut" },
        { title: "Premium", price: "₹999", services: "Hair Cut + Beard + Wash" },
        { title: "Luxury", price: "₹1999", services: "Full Grooming Package" },
      ].map((plan, index) => (
        <div
          key={index}
          className="bg-black border border-yellow-500 rounded-3xl p-8 text-center"
        >
          <h3 className="text-3xl font-bold text-yellow-500">
            {plan.title}
          </h3>

          <p className="text-5xl font-bold text-white my-6">
            {plan.price}
          </p>

          <p className="text-gray-400">
            {plan.services}
          </p>

          <button className="mt-8 bg-yellow-500 text-black px-8 py-3 rounded-full font-bold">
            Choose Plan
          </button>
        </div>
      ))}

    </div>

  </div>
</section>
{/* FAQ */}

<section className="bg-black py-24">
  <div className="max-w-5xl mx-auto px-6">

    <h2 className="text-5xl font-bold text-center text-yellow-500 mb-16">
      Frequently Asked Questions
    </h2>

    <div className="space-y-6">

      <div className="bg-[#1b1b1b] p-6 rounded-2xl border border-yellow-500">
        <h3 className="text-xl font-bold text-white">
          Do I need an appointment?
        </h3>
        <p className="text-gray-400 mt-3">
          Walk-ins are welcome, but appointments are recommended.
        </p>
      </div>

      <div className="bg-[#1b1b1b] p-6 rounded-2xl border border-yellow-500">
        <h3 className="text-xl font-bold text-white">
          Which payment methods do you accept?
        </h3>
        <p className="text-gray-400 mt-3">
          Cash, UPI, Cards and Online Payments.
        </p>
      </div>

      <div className="bg-[#1b1b1b] p-6 rounded-2xl border border-yellow-500">
        <h3 className="text-xl font-bold text-white">
          Are membership plans available?
        </h3>
        <p className="text-gray-400 mt-3">
          Yes, Silver, Gold and Platinum memberships are available.
        </p>
      </div>

    </div>

  </div>
</section>
{/* Newsletter */}

<section className="bg-[#111] py-20">

<div className="max-w-3xl mx-auto text-center">

<h2 className="text-5xl font-bold text-yellow-500">
Join Our Newsletter
</h2>

<p className="text-gray-400 mt-6">
Get exclusive offers and grooming tips.
</p>

<div className="flex flex-col md:flex-row gap-4 mt-10">

<input
type="email"
placeholder="Enter your email"
className="flex-1 bg-black border border-yellow-500 rounded-xl p-4"
/>

<button className="bg-yellow-500 text-black px-8 rounded-xl font-bold">
Subscribe
</button>

</div>

</div>

</section>
{/* Google Map */}

<section className="bg-black py-24">
  <div className="max-w-7xl mx-auto px-6">

    <h2 className="text-5xl text-center text-yellow-500 font-bold mb-10">
      Find Us
    </h2>

    <div className="rounded-3xl overflow-hidden border border-yellow-500">

      <iframe
        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1487.0880631885423!2d81.59596218843862!3d27.565259732147428!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3999a9f63a26b10f%3A0x6a440fa1572b18ee!2sShahnaz%20mens%20hair%20cut%20and%20spa%20and%20hair%20patch%20services!5e0!3m2!1sen!2sin!4v1783136625452!5m2!1sen!2sin"
        width="100%"
        height="450"
        style={{ border: 0 }}
        allowFullScreen
        loading="lazy"
        referrerPolicy="strict-origin-when-cross-origin"
      ></iframe>

    </div>

  </div>
</section>
<footer className="bg-[#0a0a0a] border-t border-yellow-500 py-8">

  <div className="text-center">

    <h2 className="text-3xl font-bold text-yellow-500">
      SHAHNAAZ MEN SALON
    </h2>

    <p className="text-gray-400 mt-4">
      Premium Grooming Experience
    </p>

    <p className="text-gray-500 mt-6">
      © 2025 Shahnaaz Men Salon. All Rights Reserved.
    </p>

  </div>

</footer>
    </main>
  );
}