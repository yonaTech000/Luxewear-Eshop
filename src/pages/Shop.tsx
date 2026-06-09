import { ChangeEvent, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { ProductCard } from '../components/ProductCard';
import { products } from '../data/products';
import { SEO } from '../components/SEO';
import { Search, Filter, ArrowDownUp } from 'lucide-react';

const categories = ['All', 'Men', 'Women', 'Kids', 'Shoes', 'Accessories'];
const sortOptions = [
  { value: 'featured', label: 'Featured' },
  { value: 'priceAsc', label: 'Price: Low to High' },
  { value: 'priceDesc', label: 'Price: High to Low' },
];

export default function Shop() {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [sort, setSort] = useState('featured');

  const filtered = useMemo(() => {
    const matched = products.filter((product) => {
      const query = search.toLowerCase();
      const matchesSearch = product.name.toLowerCase().includes(query) || product.description.toLowerCase().includes(query);
      const matchesCategory = category === 'All' || product.category === category;
      return matchesSearch && matchesCategory;
    });

    if (sort === 'priceAsc') {
      return matched.slice().sort((a, b) => a.price - b.price);
    }
    if (sort === 'priceDesc') {
      return matched.slice().sort((a, b) => b.price - a.price);
    }
    return matched;
  }, [search, category, sort]);

  const handleSearch = (event: ChangeEvent<HTMLInputElement>) => setSearch(event.target.value);

  return (
    <>
      <SEO
        title="Shop | LuxeWear Kenya"
        description="Explore premium imported clothing, shoes and accessories with fast WhatsApp ordering across Kenya."
      />
      <section className="px-6 py-16 lg:px-10">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl">
              <p className="text-sm uppercase tracking-[0.32em] text-brand-accent">Shop</p>
              <h1 className="mt-3 text-4xl font-semibold text-white">Explore our full collection</h1>
              <p className="mt-4 text-slate-300">
                Filter products by category, sort by price, and inquire instantly via WhatsApp for each item.
              </p>
            </div>
            <div className="flex flex-wrap items-center justify-start gap-3 lg:justify-end">
              <button className="inline-flex min-w-[140px] items-center justify-center gap-2 rounded-full border border-white/10 bg-white/5 px-5 py-3 text-sm font-semibold text-white transition hover:bg-brand-accent/10">
                <Filter className="h-4 w-4" />
                Popular
              </button>
              <button className="inline-flex min-w-[140px] items-center justify-center gap-2 rounded-full border border-white/10 bg-white/5 px-5 py-3 text-sm font-semibold text-white transition hover:bg-brand-accent/10">
                <ArrowDownUp className="h-4 w-4" />
                Trendy
              </button>
            </div>
          </div>

          <div className="grid gap-6 rounded-[2.5rem] border border-white/10 bg-black/60 p-6 shadow-soft sm:grid-cols-[1.2fr_0.8fr] lg:grid-cols-[1.4fr_0.6fr] lg:p-8">
            <div className="space-y-5">
              <label className="block text-sm font-semibold text-slate-200">Search products</label>
              <div className="relative">
                <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-500" />
                <input
                  value={search}
                  onChange={handleSearch}
                  placeholder="Search by name, style, or collection"
                  className="w-full rounded-3xl border border-white/10 bg-slate-950/70 py-4 pl-12 pr-5 text-sm text-white outline-none placeholder:text-slate-500 focus:border-brand-accent focus:ring-2 focus:ring-brand-accent/20"
                />
              </div>
              <div className="mt-4 flex flex-wrap gap-3">
                {categories.map((option) => (
                  <button
                    key={option}
                    type="button"
                    onClick={() => setCategory(option)}
                    className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
                      category === option
                        ? 'bg-brand-whatsapp text-slate-950'
                        : 'border border-white/10 bg-white/5 text-slate-300 hover:bg-white/10'
                    }`}
                  >
                    {option}
                  </button>
                ))}
              </div>
            </div>
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label className="block text-sm font-semibold text-slate-200">Category</label>
                <select
                  value={category}
                  onChange={(event) => setCategory(event.target.value)}
                  className="mt-3 w-full rounded-3xl border border-white/10 bg-slate-950/80 px-4 py-4 text-sm text-white outline-none focus:border-brand-accent focus:ring-2 focus:ring-brand-accent/20"
                >
                  {categories.map((option) => (
                    <option key={option} value={option}>{option}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-semibold text-slate-200">Sort by</label>
                <select
                  value={sort}
                  onChange={(event) => setSort(event.target.value)}
                  className="mt-3 w-full rounded-3xl border border-white/10 bg-slate-950/80 px-4 py-4 text-sm text-white outline-none focus:border-brand-accent focus:ring-2 focus:ring-brand-accent/20"
                >
                  {sortOptions.map((option) => (
                    <option key={option.value} value={option.value}>{option.label}</option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          <div className="mt-10 flex flex-col gap-3 rounded-[2rem] border border-white/10 bg-white/5 p-6 text-sm text-slate-300 shadow-soft sm:flex-row sm:items-center sm:justify-between">
            <p>
              Showing <span className="font-semibold text-white">{filtered.length}</span> products for <span className="font-semibold text-white">{category}</span>
            </p>
            <p className="text-slate-300">Sorted by <span className="font-semibold text-white">{sortOptions.find((option) => option.value === sort)?.label}</span></p>
          </div>

          <div className="mt-6 grid gap-6 xl:grid-cols-3">
            {filtered.length ? (
              filtered.map((product) => <ProductCard key={product.id} product={product} />)
            ) : (
              <div className="col-span-full rounded-[2rem] border border-white/10 bg-white/5 p-10 text-center text-slate-300">
                <p className="text-xl font-semibold text-white">No products found.</p>
                <p className="mt-3">Adjust your search or explore our trending collections.</p>
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
