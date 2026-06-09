import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Link } from "wouter";
import { X, ArrowRight, Award, Users, Heart, Stethoscope } from "lucide-react";
// src/pages/Gallery.jsx

// Import local images from public/images folder
import image1 from "/images/hosi1.jpg";
import image2 from "/images/hosi2.jpg";
import image3 from "/images/hosi4.jpg";

import image4 from "/images/hosi5.jpg";
import image5 from "/images/hosi6.jpg";
import image6 from "/images/hosi7.jpg";
import image7 from "/images/hosi8.jpg";
import image8 from "/images/hosi9.jpg";
import image9 from "/images/hosi10.jpg";
import image10 from "/images/hosi11.jpg";
import image11 from "/images/hosi12.jpg";
import image12 from "/images/hosi13.jpg";
import image13 from "/images/hosi14.jpg";
import image14 from "/images/hosi15.jpg";
import image15 from "/images/hosi16.jpg";
import image16 from "/images/hosi17.jpg";
import image17 from "/images/hosi18.jpg";
import image18 from "/images/hosi19.jpg";
import image19 from "/images/hosi20.jpg";
import image20 from "/images/hosi21.jpg";
import image21 from "/images/hosi22.jpg";
import image22 from "/images/hosi23.jpg";
import image26 from "/images/hosi21.jpg";
import image24 from "/images/hosi23.jpg";
import image25 from "/images/hosi23.jpg";
import image27 from "/images/IMG-20250113-WA0005.jpg";
import image28 from "/images/IMG-20250113-WA0039.jpg";
import image29 from "/images/IMG-20250113-WA0057.jpg";
import image60 from "/images/IMG-20250113-WA0054.jpg";
import image80 from "/images/IMG-20250113-WA0057.jpg";
import image30 from "/images/IMG-20250113-WA0060.jpg";
import image31 from "/images/IMG-20250113-WA0061.jpg";
import image32 from "/images/IMG-20250113-WA0063.jpg";
import image33 from "/images/IMG-20250113-WA0064.jpg";
import image34 from "/images/IMG-20250113-WA0065.jpg";
import image35 from "/images/IMG-20250113-WA0068.jpg";
import image36 from "/images/IMG-20250113-WA0070.jpg";
import image37 from "/images/IMG-20250113-WA0072.jpg";
import image38 from "/images/IMG-20250113-WA0073.jpg";
import image39 from "/images/IMG-20250113-WA0075.jpg";
import image40 from "/images/IMG-20250113-WA0076.jpg";
import image41 from "/images/IMG-20250113-WA0081.jpg";
import image42 from "/images/IMG-20250113-WA0083.jpg";
import image43 from "/images/IMG-20250113-WA0085.jpg";
import image44 from "/images/IMG-20250113-WA0087.jpg";
import image45 from "/images/IMG-20250113-WA0091.jpg";
import image46 from "/images/IMG-20250113-WA0095.jpg";
import image47 from "/images/IMG-20250113-WA0097.jpg";
import image48 from "/images/IMG-20250113-WA0101.jpg";
import image49 from "/images/IMG-20250113-WA0103.jpg";
import image50 from "/images/IMG-20250113-WA0105.jpg";


// // WhatsApp images (if you want to use them)
import image23 from "/images/WhatsApp Image 2026-06-02 at 09.07.44.jpeg";
// import wa2 from "/images/WhatsApp Image 2026-05-02 at 22.03.42.jpeg";
// import wa3 from "/images/WhatsApp Image 2026-05-02 at 22.03.44.jpeg";
// import wa4 from "/images/WhatsApp Image 2026-05-02 at 22.03.46.jpeg";
// import wa5 from "/images/WhatsApp Image 2026-05-02 at 22.03.47 (1).jpeg";


const GALLERY_ITEMS = [
  { id: 1,  src: image1, span: "md:col-span-2 md:row-span-2" },
  { id: 2,   src: image2, span: "" },
  { id: 3,  src: image3, span: "" },
  { id: 4,   src: image4, span: "" },
  { id: 5,   src: image5, span: "" },
  { id: 6,   src: image6, span: "" },
  { id: 7,  src: image7, span: "" },
  { id: 8,   src: image8, span: "" },
  { id: 9,   src: image9, span: "" },
  { id: 10,  src: image10, span: "md:col-span-2" },
  { id: 11,  src: image11, span: "" },
  { id: 12,   src: image12, span: "" },
  { id: 13,   src: image13, span: "" },
  { id: 14,  src: image14, span: "" },
  { id: 15,   src: image15, span: "" },
  { id: 15,   src: image16, span: "" },
  { id: 15,   src: image17, span: "" },
  { id: 15,   src: image18, span: "" },
  { id: 15,   src: image19, span: "" },
  { id: 15,   src: image20, span: "" },
  { id: 15,   src: image26, span: "" },
  { id: 15,   src: image23, span: "" },
  { id: 16,   src: image24, span: "" },
  { id: 17,   src: image25, span: "" },
  { id: 18,   src: image27, span: "" },
  { id: 19,   src: image28, span: "" },
  { id: 20,   src: image29, span: "" },
  { id: 21,   src: image20, span: "" },
  { id: 22,   src: image21, span: "" },
  { id: 23,   src: image22, span: "" },
  { id: 24,   src: image30, span: "" },
  { id: 25,   src: image31, span: "" },
  { id: 26,   src: image32, span: "" },
  { id: 27,   src: image33, span: "" },
  { id: 28,   src: image34, span: "" },
  { id: 29,   src: image35, span: "" },
  { id: 30,   src: image36, span: "" },
  { id: 31,   src: image37, span: "" },
  { id: 32,   src: image38, span: "" },
  { id: 33,   src: image39, span: "" },
  { id: 34,   src: image40, span: "" },
  { id: 35,   src: image41, span: "" },
  { id: 36,   src: image42, span: "" },
  { id: 37,   src: image43, span: "" },
  { id: 38,   src: image44, span: "" },
  { id: 39,   src: image45, span: "" },
  { id: 40,   src: image46, span: "" },
  { id: 41,   src: image47, span: "" },
  { id: 42,   src: image48, span: "" },
  { id: 43,   src: image49, span: "" },
  { id: 44,   src: image50, span: "" },
  { id: 47,   src: image60, span: "" },
  { id: 48,   src: image80, span: "" },
  { id: 49,   src: image30, span: "" },
  { id: 50,   src: image31, span: "" },
  { id: 51,   src: image32, span: "" },
  { id: 52,   src: image33, span: "" },
  { id: 53,   src: image34, span: "" },
  { id: 54,   src: image35, span: "" },


  // { id: 16,   src: wa1, span: "" },
  // { id: 17,   src: wa2, span: "" },
];



const CATEGORIES = ["All"];



const QUICK_FACTS = [
  { icon: Award, value: "15+", label: "Years of Excellence", color: "text-yellow-500", bg: "bg-yellow-50" },
  { icon: Users, value: "50K+", label: "Patients Served", color: "text-blue-500", bg: "bg-blue-50" },
  { icon: Stethoscope, value: "50+", label: "Specialist Doctors", color: "text-green-600", bg: "bg-green-50" },
  { icon: Heart, value: "99%", label: "Patient Satisfaction", color: "text-red-500", bg: "bg-red-50" },
];

export default function Gallery() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [lightbox, setLightbox] = useState(null);

  const filtered = activeCategory === "All"
    ? GALLERY_ITEMS
    : GALLERY_ITEMS.filter((item) => item.category === activeCategory);

  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      {/* Header */}
      <section className="relative py-20 bg-hospital-blue-dark text-white overflow-hidden">
        <div className="container px-4 mx-auto relative z-10 text-center">
          <span className="inline-block py-1 px-3 mb-4 text-xs font-semibold tracking-widest text-hospital-amber uppercase bg-white/10 rounded-full">
            Our World
          </span>
          <h1 className="text-4xl md:text-5xl font-bold mb-6" style={{ fontFamily: "Merriweather, serif" }}>
            Gallery
          </h1>
          <p className="max-w-2xl mx-auto text-lg text-white/70">
            A glimpse into life at Akidiva-Mindira Hospital — our facilities, our team, and the community we serve.
          </p>
        </div>
      </section>

      {/* Quick Facts */}
      <section className="py-12 bg-white relative z-20 -mt-10">
        <div className="container px-4 mx-auto">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {QUICK_FACTS.map(({ icon: Icon, value, label, color, bg }, idx) => (
              <div key={idx} className="bg-white rounded-2xl p-6 shadow-md border border-gray-100 text-center">
                <div className={`w-12 h-12 ${bg} ${color} rounded-xl flex items-center justify-center mx-auto mb-4`}>
                  <Icon className="w-6 h-6" />
                </div>
                <div className="text-2xl font-bold text-gray-900">{value}</div>
                <div className="text-xs text-gray-500 uppercase tracking-wider font-semibold">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="py-20">
        <div className="container px-4 mx-auto">
          {/* Filter tabs */}
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-6 py-2 rounded-full text-sm font-bold transition-all duration-300 ${
                  activeCategory === cat
                    ? "bg-hospital-blue text-white shadow-lg scale-105"
                    : "bg-gray-100 text-gray-600 hover:bg-blue-50 hover:text-hospital-blue"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {filtered.map((item) => (
              <div
                key={item.id}
                className={`relative group cursor-pointer rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500 ${item.span}`}
                onClick={() => setLightbox(item)}
              >
                <img
                  src={item.src}
                  alt={item.title}
                  className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                  <span className="text-hospital-amber text-xs font-bold uppercase mb-1">{item.category}</span>
                  <h4 className="text-white font-bold">{item.title}</h4>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox */}
      {lightbox && (
        <div
          className="fixed inset-0 bg-black/95 z-50 flex items-center justify-center p-4 backdrop-blur-sm"
          onClick={() => setLightbox(null)}
        >
          <div className="relative max-w-5xl w-full" onClick={(e) => e.stopPropagation()}>
            <button
              onClick={() => setLightbox(null)}
              className="absolute -top-12 right-0 text-white hover:text-hospital-amber transition-colors p-2"
            >
              <X className="w-8 h-8" />
            </button>
            
            <img
              src={lightbox.src}
              alt={lightbox.title}
              className="w-full max-h-[80vh] object-contain rounded-xl shadow-2xl shadow-white/5"
            />
            
            <div className="mt-6 text-center">
              <span className="text-hospital-amber font-bold text-sm uppercase tracking-widest">{lightbox.category}</span>
              <h3 className="text-white text-2xl font-bold mt-1">{lightbox.title}</h3>
            </div>
          </div>
        </div>
      )}

      {/* CTA */}
      <section className="py-20 text-center bg-gray-50">
        <div className="container px-4 mx-auto">
          <h2 className="text-3xl font-bold mb-4">Come See Us in Person</h2>
          <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
            Experience the warmth and professionalism of Akidiva-Mindira Hospital firsthand. We are located in Migori Town, ready to serve you.
          </p>
          <Link href="/contact">
            <a className="inline-flex items-center gap-2 bg-hospital-amber text-white font-semibold px-10 py-4 rounded-xl hover:shadow-lg transition-all">
              Book a Visit <ArrowRight className="w-5 h-5" />
            </a>
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
}