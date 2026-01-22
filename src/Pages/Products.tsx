import { useEffect, useState } from 'react';
import ProductCard from '../components/ProductCard';
import { Input } from '../components/ui/input';
import { FetchProducts, SearchProductsByName, getCategories } from '../hooks/useProduct';
import { SkeletonCard } from '../components/SkeletonCard';

function Home() {
  const [products, setProducts] = useState([]);
  const [options, setOptions] = useState<string[]>(['All']);
  const [searchCategory, setSearchCategory] = useState('All');
  const [apiSearch, setApiSearch] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function loadCategories() {
      const data = await getCategories();
      setOptions(['All', ...(data || [])]);
    }
    loadCategories();
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => setDebouncedSearch(apiSearch.trim()), 400);
    return () => clearTimeout(timer);
  }, [apiSearch]);

  useEffect(() => {
    async function getProducts(category?: string, query?: string) {
      setIsLoading(true);

      if (query) {
        const data = await SearchProductsByName(query);
        const narrowed = category && category !== 'All'
          ? (data || []).filter((item: { category?: string }) => item.category === category)
          : data;
        setProducts(narrowed || []);
      } else {
        const data = await FetchProducts(category);
        setProducts(data || []);
      }

      setIsLoading(false);
    }

    getProducts(searchCategory, debouncedSearch);
  }, [searchCategory, debouncedSearch]);

  function handlCategorySearch(e: React.ChangeEvent<HTMLSelectElement>) {
    setSearchCategory(e.target.value);
    setApiSearch('');
  }

  if (isLoading) return <SkeletonCard />;
  if (products.length === 0) return <p>No products available.</p>;

  return (
    <>

      <label className="text-2xl block font-medium mb-1">Name</label>

      <div style={{ marginBottom: '12px' }}>
        <Input
          type="text"
          placeholder="Search products by name"
          value={apiSearch}
          onChange={(e) => setApiSearch(e.target.value)}
          style={{ maxWidth: '400px' }}
        />
      </div>

      <div>
        <label className="block text-sm font-medium mb-1">Category</label>
        <select
          value={searchCategory}
          onChange={handlCategorySearch}
          className="w-full border border-gray-300 rounded px-3 py-2 mb-4"
        >
          {options.map((opt) => (
            <option key={opt} value={opt}>{opt}</option>
          ))}
        </select>
      </div>

      {
        products.length === 0 && (
          <p>No products match your search.</p>
        )
      }
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '20px' }}>
        {products.map((product: { id: number; name: string; price: number; category?: string; quantity?: number; Cartbool?: boolean }) => (
          <ProductCard
            key={product.id}
            id={product.id}
            name={product.title}
            price={product.price}
            category={product.category}
            quantity={product.stock}
            Cartbool={true}
          />
        ))}
      </div>
    </>
  )
}

export default Home