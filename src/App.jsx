export default function App() {
  const year = new Date().getFullYear();
  const name = "Laimis Bikauskas";
  const phone = "+37067021400";
  const email = "Laimis.bikauskas@gmail.com";

  const listings = [
    {
      id: 1,
      title: "Modernus butas Senamiestyje",
      location: "Vilnius, Senamiestis",
      price: "€289 000",
      features: ["2 miegamieji", "65 m²", "Balkonas"],
      img: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?q=80&w=1600&auto=format&fit=crop"
    },
    {
      id: 2,
      title: "Jaukus kotedžas su terasa",
      location: "Kaunas, Romainiai",
      price: "€219 000",
      features: ["3 miegamieji", "110 m²", "Garažas"],
      img: "https://images.unsplash.com/photo-1494526585095-c41746248156?q=80&w=1600&auto=format&fit=crop"
    },
    {
      id: 3,
      title: "Panoraminis loftas Naujamiestyje",
      location: "Vilnius, Naujamiestis",
      price: "€199 000",
      features: ["Atvira erdvė", "56 m²", "Aukštos lubos"],
      img: "https://images.unsplash.com/photo-1502003148287-a82ef80a6abc?q=80&w=1600&auto=format&fit=crop"
    }
  ];

  // ⬇️ Pakeisk šį URL į tavo nuotraukos adresą (viešas URL)
  const profileImg = "https://placehold.co/800x1000/png?text=Laimis+Bikauskas";

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "RealEstateAgent",
    name,
    email,
    telephone: phone,
    areaServed: ["Vilnius", "Kaunas", "Klaipėda"],
    url: "https://example.com/laimis-bikauskas",
    sameAs: []
  };

  return (
    <div className="min-h-screen bg-neutral-50 text-neutral-900">
      {/* SEO / Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Header */}
      <header className="sticky top-0 z-40 backdrop-blur supports-[backdrop-filter]:bg-white/70 bg-white/60 border-b border-neutral-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <a href="#hero" className="flex items-center gap-2">
              <div className="h-8 w-8 rounded-xl bg-gradient-to-br from-blue-600 to-cyan-500 overflow-hidden" />
              <span className="font-semibold">{name}</span>
            </a>
            <nav className="hidden md:flex items-center gap-6 text-sm">
              <a href="#about" className="hover:text-blue-700 transition">Apie</a>
              <a href="#services" className="hover:text-blue-700 transition">Paslaugos</a>
              <a href="#listings" className="hover:text-blue-700 transition">Objektai</a>
              <a href="#contact" className="hover:text-blue-700 transition">Kontaktai</a>
            </nav>
            <div className="hidden md:flex items-center gap-3">
              <a href={`tel:${phone}`} className="px-3 py-2 rounded-xl border border-neutral-300 hover:border-blue-600 hover:text-blue-700 transition text-sm">{phone}</a>
              <a href={`mailto:${email}`} className="px-4 py-2 rounded-xl bg-gradient-to-br from-blue-600 to-cyan-500 text-white hover:opacity-90 transition text-sm">Rašyti</a>
            </div>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section id="hero" className="relative">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top_left,rgba(59,130,246,0.18),transparent_50%),radial-gradient(ellipse_at_bottom_right,rgba(14,165,233,0.18),transparent_50%)]" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28">
          <div className="grid md:grid-cols-2 gap-10 items-center">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-blue-200 text-blue-700 bg-blue-50 text-xs mb-4">Patikimas NT brokeris • Vilnius / Kaunas</div>
              <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight leading-tight">
                Padėsiu <span className="text-transparent bg-clip-text bg-gradient-to-br from-blue-600 to-cyan-500">parduoti</span> arba <span className="text-transparent bg-clip-text bg-gradient-to-br from-blue-600 to-cyan-500">įsigyti</span> Jūsų būstą
              </h1>
              <p className="mt-4 text-neutral-600 max-w-xl">
                Asmeninis dėmesys, tiksli rinkos analizė ir profesionali komunikacija. Mano tikslas – saugus ir sklandus sandoris geriausia kaina.
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <a href="#contact" className="px-5 py-3 rounded-2xl bg-gradient-to-br from-blue-600 to-cyan-500 text-white font-medium hover:opacity-90 transition">Nemokama konsultacija</a>
                <a href="#listings" className="px-5 py-3 rounded-2xl border border-neutral-300 hover:border-blue-600 hover:text-blue-700 transition font-medium">Peržiūrėti objektus</a>
              </div>
              <ul className="mt-6 flex flex-wrap gap-4 text-sm text-neutral-600">
                <li className="flex items-center gap-2"><span className="i">✅</span> 8+ metų patirtis</li>
                <li className="flex items-center gap-2"><span className="i">✅</span> 98% sėkmės rodiklis</li>
                <li className="flex items-center gap-2"><span className="i">✅</span> Profesionalios fotosesijos</li>
              </ul>
            </div>
            <div className="relative">
              <div className="aspect-[3/4] rounded-3xl overflow-hidden shadow-2xl ring-1 ring-black/5 bg-white flex items-stretch">
                <img
                  src={profileImg}
                  alt="Laimis Bikauskas portretas"
                  className="h-full w-full object-cover"
                  loading="eager"
                />
              </div>
              <div className="absolute -bottom-6 -left-6 bg-white shadow-xl rounded-2xl p-4 ring-1 ring-black/5">
                <p className="text-sm font-medium">Nemokamas objekto įvertinimas</p>
                <p className="text-xs text-neutral-600">Sužinokite realią rinkos kainą per 24 val.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-10 items-start">
            <div className="md:col-span-1">
              <h2 className="text-2xl font-bold">Apie mane</h2>
              <p className="mt-2 text-neutral-600">{name} — NT brokeris, kuris vertina aiškumą ir rezultatą.</p>
            </div>
            <div className="md:col-span-2 grid sm:grid-cols-2 gap-6">
              {[
                {t: "Strategija ir skaidrumas", d: "Kiekvienam objektui parenku individualią strategiją, pagrįstą duomenimis ir rinkos dinamika."},
                {t: "Marketingas", d: "Profesionalios nuotraukos, video, 3D turai, tikslinė reklama socialiniuose tinkluose."},
                {t: "Derybos", d: "Atstovauju jūsų interesus ir siekiu geriausios kainos bei sąlygų."},
                {t: "Teisinis užtikrintumas", d: "Dirbu su patikimais notarais ir teisininkais, todėl procesas — saugus ir aiškus."}
              ].map((b,i)=>(
                <div key={i} className="p-6 rounded-2xl bg-white shadow-sm ring-1 ring-black/5">
                  <h3 className="font-semibold">{b.t}</h3>
                  <p className="mt-2 text-sm text-neutral-600">{b.d}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="py-16 md:py-24 bg-gradient-to-b from-white to-neutral-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="text-2xl font-bold">Paslaugos</h2>
            <p className="mt-2 text-neutral-600">Pilnas tarpininkavimas nuo įvertinimo iki notaro.</p>
          </div>
          <div className="mt-10 grid md:grid-cols-3 gap-6">
            {[
              { t: "Pardavimas", d: "Strategija, marketingas, rodymas, derybos, dokumentai." },
              { t: "Nuoma", d: "Greitas nuomininkų atrinkimas, sutartys, perdavimas." },
              { t: "Pirkėjo atstovavimas", d: "Paieška, kainos derybos, patikra, sandorio administravimas." }
            ].map((s, i) => (
              <div key={i} className="p-6 rounded-2xl bg-white shadow-sm ring-1 ring-black/5">
                <h3 className="font-semibold">{s.t}</h3>
                <p className="mt-2 text-sm text-neutral-600">{s.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Listings */}
      <section id="listings" className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between gap-6 flex-wrap">
            <div>
              <h2 className="text-2xl font-bold">Paryškinti objektai</h2>
              <p className="mt-2 text-neutral-600">Keletas naujausių pasiūlymų (pavyzdžiai).</p>
            </div>
            <a href="#contact" className="px-4 py-2 rounded-xl border border-neutral-300 hover:border-blue-600 hover:text-blue-700 transition text-sm">Paprašyti įvertinimo</a>
          </div>
          <div className="mt-8 grid md:grid-cols-3 gap-6">
            {listings.map((item) => (
              <article key={item.id} className="group overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-black/5">
                <div className="aspect-[4/3] overflow-hidden">
                  <img src={item.img} alt={item.title} className="h-full w-full object-cover group-hover:scale-105 transition duration-500" loading="lazy" />
                </div>
                <div className="p-5">
                  <h3 className="font-semibold tracking-tight">{item.title}</h3>
                  <p className="text-sm text-neutral-600">{item.location}</p>
                  <div className="mt-3 flex flex-wrap gap-2 text-xs text-neutral-600">
                    {item.features.map((f, i) => (
                      <span key={i} className="px-2 py-1 rounded-lg bg-neutral-100 border border-neutral-200">{f}</span>
                    ))}
                  </div>
                  <div className="mt-4 flex items-center justify-between">
                    <span className="text-lg font-bold">{item.price}</span>
                    <a href="#contact" className="text-sm font-medium text-blue-700 hover:underline">Domina</a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 md:py-24 bg-gradient-to-b from-neutral-100 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-center">Klientų atsiliepimai</h2>
          <div className="mt-8 grid md:grid-cols-3 gap-6">
            {[
              { q: "Greitai rado pirkėją, viskas aiškiai paaiškinta.", a: "Monika, Vilnius" },
              { q: "Puikios derybos – gavome daugiau nei tikėjomės.", a: "Mantas, Kaunas" },
              { q: "Sklandus procesas nuo A iki Ž.", a: "Rasa, Vilnius" }
            ].map((t, i) => (
              <figure key={i} className="p-6 rounded-2xl bg-white shadow-sm ring-1 ring-black/5">
                <blockquote className="text-neutral-700">“{t.q}”</blockquote>
                <figcaption className="mt-3 text-sm text-neutral-500">— {t.a}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-10 items-start">
            <div>
              <h2 className="text-2xl font-bold">Susisiekime</h2>
              <p className="mt-2 text-neutral-600">Atsakysiu į klausimus ir pateiksiu aiškų veiksmų planą.</p>
              <div className="mt-6 grid sm:grid-cols-2 gap-4">
                <a href={`tel:${phone}`} className="p-4 rounded-2xl bg-white shadow-sm ring-1 ring-black/5 hover:ring-blue-600 transition">
                  <p className="text-sm text-neutral-500">Telefonas</p>
                  <p className="font-semibold">{phone}</p>
                </a>
                <a href={`mailto:${email}`} className="p-4 rounded-2xl bg-white shadow-sm ring-1 ring-black/5 hover:ring-blue-600 transition">
                  <p className="text-sm text-neutral-500">El. paštas</p>
                  <p className="font-semibold">{email}</p>
                </a>
              </div>
              <form className="mt-6 p-6 rounded-2xl bg-white shadow-sm ring-1 ring-black/5" onSubmit={(e) => e.preventDefault()}>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm text-neutral-600">Vardas</label>
                    <input className="mt-1 w-full rounded-xl border border-neutral-300 px-3 py-2 outline-none focus:ring-2 focus:ring-blue-600" placeholder="Jūsų vardas" />
                  </div>
                  <div>
                    <label className="text-sm text-neutral-600">El. paštas</label>
                    <input type="email" className="mt-1 w-full rounded-xl border border-neutral-300 px-3 py-2 outline-none focus:ring-2 focus:ring-blue-600" placeholder="vardas@pastas.lt" />
                  </div>
                </div>
                <div className="mt-4">
                  <label className="text-sm text-neutral-600">Žinutė</label>
                  <textarea className="mt-1 w-full rounded-xl border border-neutral-300 px-3 py-2 outline-none focus:ring-2 focus:ring-blue-600" rows={4} placeholder="Trumpai aprašykite poreikį" />
                </div>
                <div className="mt-4 flex items-center gap-3">
                  <button className="px-5 py-3 rounded-2xl bg-gradient-to-br from-blue-600 to-cyan-500 text-white font-medium hover:opacity-90 transition">Siųsti</button>
                  <a href={`mailto:${email}`} className="text-sm text-neutral-600 hover:text-blue-700">arba parašykite tiesiogiai</a>
                </div>
              </form>
            </div>
            <div className="rounded-2xl overflow-hidden shadow-sm ring-1 ring-black/5 min-h-[320px]">
              <iframe
                title="Žemėlapis"
                src="https://www.google.com/maps?q=Vilnius&output=embed"
                className="w-full h-[420px]"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-10 border-t border-neutral-200 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-neutral-600">© {year} {name}. Visos teisės saugomos.</p>
          <div className="flex items-center gap-4 text-sm">
            <a href="#about" className="hover:text-blue-700">Apie</a>
            <a href="#services" className="hover:text-blue-700">Paslaugos</a>
            <a href="#listings" className="hover:text-blue-700">Objektai</a>
            <a href="#contact" className="hover:text-blue-700">Kontaktai</a>
          </div>
        </div>
      </footer>

      {/* Global styles */}
      <style>{`
        .i { display:inline-block; width:1.1rem; }
      `}</style>
    </div>
  );
}
