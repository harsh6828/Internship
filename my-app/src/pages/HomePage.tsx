import { useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Hero from "../components/Hero";
import { navItems } from "../data/travelData";

export default function HomePage() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#0b1120] text-white">
      <Navbar
        menuOpen={menuOpen}
        setMenuOpen={setMenuOpen}
        links={navItems}
      />

      <main>
        <Hero />

        {/* Additional Sections */}

        <section className="py-24 px-6">
          <div className="max-w-7xl mx-auto">

            <h2 className="text-5xl font-bold text-center mb-12">
              Why Choose Us
            </h2>

            <div className="grid md:grid-cols-3 gap-8">

              <div className="bg-white/5 backdrop-blur-lg rounded-3xl p-8">
                <h3 className="text-2xl font-bold mb-4">
                  Luxury Hotels
                </h3>

                <p className="text-slate-300">
                  Experience world-class luxury accommodations
                  in the most breathtaking destinations.
                </p>
              </div>

              <div className="bg-white/5 backdrop-blur-lg rounded-3xl p-8">
                <h3 className="text-2xl font-bold mb-4">
                  Expert Guides
                </h3>

                <p className="text-slate-300">
                  Professional travel experts help create
                  unforgettable experiences.
                </p>
              </div>

              <div className="bg-white/5 backdrop-blur-lg rounded-3xl p-8">
                <h3 className="text-2xl font-bold mb-4">
                  Best Destinations
                </h3>

                <p className="text-slate-300">
                  Explore hidden gems and iconic locations
                  around the world.
                </p>
              </div>

            </div>

          </div>
        </section>

      </main>

      <Footer />
    </div>
  );
}