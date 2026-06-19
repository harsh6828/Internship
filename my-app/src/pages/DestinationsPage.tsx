import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import { asiaCountries, navItems } from '../data/travelData'

export default function DestinationsPage() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [selectedRegion, setSelectedRegion] = useState('All')
  const [query, setQuery] = useState('')

  const regions = ['All', 'East Asia', 'Southeast Asia', 'South Asia']

  const filteredCountries = useMemo(() => {
    const searchTerm = query.trim().toLowerCase()
    return asiaCountries.filter((country) => {
      const matchesRegion = selectedRegion === 'All' || country.region === selectedRegion
      const matchesQuery =
        country.name.toLowerCase().includes(searchTerm) ||
        country.description.toLowerCase().includes(searchTerm)
      return matchesRegion && matchesQuery
    })
  }, [query, selectedRegion])

  return (
    <div className="min-h-screen bg-[#0b1120] text-slate-100">
      <Navbar menuOpen={menuOpen} setMenuOpen={setMenuOpen} links={navItems} />

      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(34,211,238,0.1),transparent_18%)]" />
        <div className="mx-auto max-w-7xl px-6 pb-10 pt-14 lg:px-10">
          <div className="rounded-[2rem] border border-white/10 bg-gradient-to-r from-[#102242] to-[#0e1a34] p-8 shadow-2xl shadow-cyan-900/20">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-cyan-300">Destination hub</p>
            <h1 className="mt-2 text-4xl font-black text-white">Find your next Asia adventure</h1>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 pb-14 lg:px-10">
        <div className="flex flex-col gap-4 rounded-3xl border border-white/10 bg-white/5 p-4 md:flex-row md:items-center md:justify-between">
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search destination or vibe"
            className="w-full rounded-2xl border border-white/10 bg-[#0f172a] px-4 py-3 text-sm text-white outline-none focus:border-cyan-400 md:max-w-md"
          />
          <div className="flex flex-wrap gap-2">
            {regions.map((region) => (
              <button
                key={region}
                onClick={() => setSelectedRegion(region)}
                className={`rounded-full px-4 py-2 text-sm font-semibold transition ${selectedRegion === region ? 'bg-cyan-500 text-slate-950' : 'bg-white/5 text-slate-300 hover:bg-white/10'}`}
              >
                {region}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 pb-20 lg:px-10">
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {filteredCountries.map((country, index) => (
            <article key={index} className="group overflow-hidden rounded-3xl border border-white/10 bg-white/5 transition duration-300 hover:-translate-y-1 hover:bg-white/10">
              <div className="relative h-72 overflow-hidden">
                <img src={country.image} alt={country.name} className="h-full w-full object-cover transition duration-500 group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-900/10 to-transparent" />
                <span className="absolute left-4 top-4 rounded-full bg-slate-950/60 px-3 py-1 text-xs font-semibold text-cyan-300 backdrop-blur">{country.region}</span>
              </div>
              <div className="p-6">
                <div className="flex items-center justify-between">
                  <h3 className="text-2xl font-semibold text-white">{country.name}</h3>
                  <span className="text-sm font-semibold text-cyan-300">{country.price}</span>
                </div>
                <p className="mt-3 text-sm text-slate-300">{country.description}</p>
                <div className="mt-5 flex items-center justify-between">
                  <span className="text-xs text-slate-400">Best time: {country.bestTime}</span>
                  <Link to={`/enquiry?country=${encodeURIComponent(country.name)}`} className="rounded-full bg-cyan-500 px-4 py-2 text-sm font-semibold text-slate-950 transition hover:bg-cyan-400">Explore</Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <Footer />
    </div>
  )
}
