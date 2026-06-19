import { Link, useNavigate, useSearchParams } from 'react-router-dom'

export default function EnquiryPage() {
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const selectedCountry = searchParams.get('country') || ''

  return (
    <div className="min-h-screen bg-[#0b1120] text-slate-100">
      <header className="border-b border-white/10 bg-[#0f172a]/80 backdrop-blur-2xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <Link to="/" className="text-lg font-bold text-white">
            AsiaVista
          </Link>
          <button
            onClick={() => navigate(-1)}
            className="rounded-full border border-white/10 px-4 py-2 text-sm font-semibold text-slate-200 hover:bg-white/5"
          >
            Back
          </button>
        </div>
      </header>

      <section className="mx-auto max-w-6xl px-6 py-16">
        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="rounded-3xl border border-white/10 bg-gradient-to-br from-cyan-500/10 to-sky-500/10 p-8">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-cyan-300">Enquiry</p>
            <h2 className="mt-3 text-4xl font-bold text-white">Plan your dream Asia trip</h2>
            <p className="mt-4 text-slate-300">
              Tell us your preferred destination, travel dates, and style so our experts can craft the perfect itinerary.
            </p>
            <div className="mt-8 rounded-2xl bg-black/20 p-5">
              <p className="text-sm text-slate-400">Selected destination</p>
              <p className="mt-1 text-xl font-semibold text-white">{selectedCountry || 'Any Asia destination'}</p>
            </div>
          </div>

          <form className="rounded-3xl border border-white/10 bg-white/5 p-6 shadow-2xl shadow-cyan-900/10">
            <div className="grid gap-4 md:grid-cols-2">
              <input className="rounded-2xl border border-white/10 bg-[#0f172a] px-4 py-3 text-sm text-white outline-none focus:border-cyan-400" placeholder="Your Name" />
              <input className="rounded-2xl border border-white/10 bg-[#0f172a] px-4 py-3 text-sm text-white outline-none focus:border-cyan-400" placeholder="Email Address" />
              <input className="rounded-2xl border border-white/10 bg-[#0f172a] px-4 py-3 text-sm text-white outline-none focus:border-cyan-400" placeholder="Phone Number" />
              <input className="rounded-2xl border border-white/10 bg-[#0f172a] px-4 py-3 text-sm text-white outline-none focus:border-cyan-400" placeholder="Destination" defaultValue={selectedCountry} />
              <input className="rounded-2xl border border-white/10 bg-[#0f172a] px-4 py-3 text-sm text-white outline-none focus:border-cyan-400" placeholder="Travel Date" />
              <input className="rounded-2xl border border-white/10 bg-[#0f172a] px-4 py-3 text-sm text-white outline-none focus:border-cyan-400" placeholder="Number of Travelers" />
            </div>
            <textarea rows={5} className="mt-4 w-full rounded-2xl border border-white/10 bg-[#0f172a] px-4 py-3 text-sm text-white outline-none focus:border-cyan-400" placeholder="Tell us about your travel preferences" />
            <button className="mt-5 w-full rounded-2xl bg-cyan-500 px-5 py-3.5 font-semibold text-slate-950 transition hover:bg-cyan-400">
              Submit Enquiry
            </button>
          </form>
        </div>
      </section>
    </div>
  )
}
