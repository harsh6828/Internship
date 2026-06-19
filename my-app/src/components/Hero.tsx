import { Link } from "react-router-dom";

function Hero() {
  return (
    <section className="relative h-screen w-full overflow-hidden">

      {/* Background Video */}
      <video
        autoPlay
        muted
        loop
        playsInline
        className="absolute inset-0 h-full w-full object-cover"
      >
        <source src="/travel1.mp4" type="video/mp4" />
      </video>

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/50"></div>

      {/* Glow Effects */}
      <div className="absolute top-20 left-20 h-72 w-72 rounded-full bg-cyan-500/20 blur-[120px]"></div>
      <div className="absolute bottom-20 right-20 h-72 w-72 rounded-full bg-blue-500/20 blur-[120px]"></div>

      {/* Content */}
      <div className="relative z-10 flex h-full items-center">
        <div className="mx-auto max-w-7xl px-8">

          <span className="rounded-full border border-cyan-400/30 bg-cyan-400/10 px-4 py-2 text-cyan-300">
            Luxury Travel Experiences
          </span>

          <h1 className="mt-6 text-6xl md:text-8xl font-black text-white leading-tight">
            Discover The
            <span className="block text-cyan-400">
              World's Hidden Wonders
            </span>
          </h1>

          <p className="mt-6 max-w-2xl text-xl text-gray-200">
            Explore breathtaking destinations, luxury escapes,
            and unforgettable adventures crafted for travelers
            seeking something extraordinary.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">

            <Link
              to="/destinations"
              className="rounded-full bg-cyan-400 px-8 py-4 font-bold text-black transition hover:scale-105"
            >
              Explore Tours
            </Link>

            <Link
              to="/enquiry"
              className="rounded-full border border-white px-8 py-4 text-white backdrop-blur-md transition hover:bg-white/10"
            >
              Plan Journey
            </Link>

          </div>

          {/* Stats */}

          <div className="mt-16 flex flex-wrap gap-10">

            <div>
              <h2 className="text-4xl font-bold text-white">
                50+
              </h2>
              <p className="text-slate-300">
                Destinations
              </p>
            </div>

            <div>
              <h2 className="text-4xl font-bold text-white">
                10K+
              </h2>
              <p className="text-slate-300">
                Travelers
              </p>
            </div>

            <div>
              <h2 className="text-4xl font-bold text-white">
                4.9★
              </h2>
              <p className="text-slate-300">
                Rating
              </p>
            </div>

          </div>

        </div>
      </div>

    </section>
  );
}

export default Hero;