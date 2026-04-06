import { NavLink, Route, Routes } from 'react-router-dom'

function PlaceholderPage({ title }) {
  return (
    <main className="min-h-screen bg-brand-cream pt-24">
      <div className="container-max section-pad">
        <div className="rounded-3xl bg-white p-10 shadow-lg">
          <h1 className="font-heading text-4xl text-brand-maroon">{title}</h1>
          <p className="mt-3 text-slate-700">
            This page is being built next. Use the navbar to navigate.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            {[
              ['Home', '/'],
              ['About', '/about'],
              ['Franchise', '/franchise'],
              ['Products', '/products'],
              ['Founders', '/founders'],
              ['Contact', '/contact'],
            ].map(([label, to]) => (
              <NavLink
                key={to}
                to={to}
                className="rounded-full border border-brand-maroon px-5 py-2 text-sm font-bold text-brand-maroon transition hover:bg-brand-maroon hover:text-white"
              >
                {label}
              </NavLink>
            ))}
          </div>
        </div>
      </div>
    </main>
  )
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<PlaceholderPage title="Home" />} />
      <Route path="/about" element={<PlaceholderPage title="About Us" />} />
      <Route path="/franchise" element={<PlaceholderPage title="Franchise" />} />
      <Route path="/products" element={<PlaceholderPage title="Products" />} />
      <Route path="/founders" element={<PlaceholderPage title="Founders" />} />
      <Route path="/contact" element={<PlaceholderPage title="Contact" />} />
    </Routes>
  )
}
