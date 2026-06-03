import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import { Loader2 } from 'lucide-react';

export default function Shop() {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchParams] = useSearchParams();
  const category = searchParams.get('category');
  const query = searchParams.get('q');
  const [selectedSkinType, setSelectedSkinType] = useState('All');

  const skinTypesList = ['All', 'Oily', 'Dry', 'Combination', 'Sensitive', 'Normal'];

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await fetch('/api/products');
        const data = await res.json();
        setProducts(data);
      } catch (error) {
        console.error("Error fetching products:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  useEffect(() => {
    let filtered = products;
    
    if (category) {
      filtered = filtered.filter(p => p.category === category);
    }
    
    if (query) {
      const q = query.toLowerCase();
      filtered = filtered.filter(p => 
        p.name.toLowerCase().includes(q) || 
        p.description.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q)
      );
    }
    
    if (selectedSkinType && selectedSkinType !== 'All') {
      filtered = filtered.filter(p => p.skinTypes && p.skinTypes.includes(selectedSkinType));
    }

    setFilteredProducts(filtered);
  }, [category, query, products, selectedSkinType]);

  return (
    <div style={{
      minHeight: '100vh',
      padding: '48px 32px',
      maxWidth: '1280px',
      margin: '0 auto',
      backgroundColor: '#fff8f5'
    }}>
      <div style={{ marginBottom: '48px', textAlign: 'center' }}>
        <h1 style={{
          fontSize: 'clamp(36px, 5vw, 56px)',
          fontFamily: "'Playfair Display', serif",
          fontWeight: '900',
          color: '#3a1c2c',
          marginBottom: '16px',
        }}>
          Curated Collection
        </h1>
        <p style={{
          color: '#8c6070',
          fontSize: '18px',
          maxWidth: '600px',
          margin: '0 auto',
        }}>
          Discover our premium range of cosmetics, designed to enhance your natural beauty.
        </p>
      </div>

      <div style={{
        display: 'flex',
        justifyContent: 'center',
        flexWrap: 'wrap',
        gap: '12px',
        marginBottom: '48px'
      }}>
        {skinTypesList.map(type => {
          const isSelected = selectedSkinType === type;
          return (
            <button
              key={type}
              onClick={() => setSelectedSkinType(type)}
              style={{
                padding: '8px 20px',
                borderRadius: '999px',
                border: `2px solid ${isSelected ? '#e8537a' : '#f0d9e1'}`,
                backgroundColor: isSelected ? '#e8537a' : 'transparent',
                color: isSelected ? '#fff' : '#8c6070',
                fontWeight: '600',
                cursor: 'pointer',
                transition: 'all 0.2s',
                fontFamily: "'Inter', sans-serif"
              }}
            >
              {type === 'All' ? 'All Skin Types' : type}
            </button>
          );
        })}
      </div>

      {loading ? (
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '256px' }}>
          <Loader2 style={{ animation: 'spin 1s linear infinite', color: '#e8537a' }} size={48} />
        </div>
      ) : (
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
          gap: '32px',
        }}>
          {filteredProducts.map(product => (
            <ProductCard key={product._id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
