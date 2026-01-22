import { useEffect, useState } from 'react';
import ProductCard from '../components/ProductCard';
import { Input } from '../components/ui/input';
import { useCategories, useProducts, useSearchProducts } from '../queries/productQueries';
import { SkeletonCard } from '../components/SkeletonCard';

function Home() {
  const [searchCategory, setSearchCategory] = useState('All');
  const [apiSearch, setApiSearch] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');

  const { data: categories = [] } = useCategories();
  const { data: products = [], isLoading: isLoadingProducts } = useProducts(searchCategory === 'All' ? undefined : searchCategory);
  const { data: searchResults = [], isLoading: isSearching } = useSearchProducts(debouncedSearch, debouncedSearch.length > 0);

  const options = ['All', ...categories];

  useEffect(() => {
    const timer = setTimeout(() => setDebouncedSearch(apiSearch.trim()), 400);
    return () => clearTimeout(timer);
  }, [apiSearch]);

  const displayProducts = debouncedSearch
    ? searchCategory !== 'All'
      ? searchResults.filter((item: any) => item.category === searchCategory)
      : searchResults
    : products;

  const isLoading = debouncedSearch ? isSearching : isLoadingProducts;

  function handlCategorySearch(e: React.ChangeEvent<HTMLSelectElement>) {
    setSearchCategory(e.target.value);
    setApiSearch('');
  }

  if (isLoading) return <SkeletonCard />;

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
        displayProducts.length === 0 && !isLoading && (
          <p>No products match your search.</p>
        )
      }
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '20px' }}>
        {displayProducts.map((product: any) => (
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