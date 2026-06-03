import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { Loader2, ArrowLeft, Minus, Plus, ShoppingBag, Star, Zap } from 'lucide-react';

export default function ProductDetail() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [name, setName] = useState('');
  const [reviewMessage, setReviewMessage] = useState('');
  const { addToCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    window.scrollTo(0, 0);
    const fetchProduct = async () => {
      try {
        const res = await fetch(`/api/products/${id}`);
        if (!res.ok) {
          throw new Error('Product not found');
        }
        const data = await res.json();
        setProduct(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  const submitHandler = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch(`/api/products/${id}/reviews`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ rating, comment, name }),
      });
      
      if (!res.ok) {
        throw new Error('Failed to submit review');
      }

      setReviewMessage('Review submitted successfully!');
      setRating(5);
      setComment('');
      setName('');
      
      // refetch product to update reviews list
      const updatedRes = await fetch(`/api/products/${id}`);
      if (updatedRes.ok) {
        const updatedData = await updatedRes.json();
        setProduct(updatedData);
      }
    } catch (error) {
      setReviewMessage('Error submitting review.');
    }
  };

  const handleAddToCart = () => {
    if (product) {
      addToCart(product, quantity);
    }
  };

  const handleBuyNow = async () => {
    if (!user) {
      navigate('/login');
      return;
    }
    
    if (product) {
      const orderData = {
        userId: user._id,
        orderItems: [{
          name: product.name,
          qty: quantity,
          image: product.imageUrl,
          price: product.price,
          product: product._id
        }],
        totalPrice: product.price * quantity,
      };
      
      try {
        const res = await fetch('/api/orders', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(orderData)
        });
        
        if (res.ok) {
          navigate('/profile');
        } else {
          alert('Failed to place order');
        }
      } catch (e) {
        alert('Error placing order');
      }
    }
  };



  if (loading) {
    return (
      <div className="flex justify-center items-center h-[50vh]">
        <Loader2 className="animate-spin text-[#c9405e]" size={48} />
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="flex flex-col items-center justify-center h-[50vh] space-y-4">
        <h2 className="text-2xl font-bold text-[#3a1c2c]">Oops! {error || "Product not found"}</h2>
        <Link to="/shop" className="text-[#c9405e] hover:underline flex items-center gap-2">
          <ArrowLeft size={16} /> Back to Shop
        </Link>
      </div>
    );
  }



  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 bg-[#fff8f5]">
      <Link to="/shop" className="inline-flex items-center text-[#8c6070] hover:text-[#c9405e] mb-8 transition-colors">
        <ArrowLeft size={20} className="mr-2" />
        Back to Shop
      </Link>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-24">
        {/* Image Section */}
        <div className="bg-white rounded-3xl p-4 shadow-[0_4px_20px_rgba(155,79,106,0.05)] flex items-center justify-center relative overflow-hidden group" style={{ height: '260px' }}>
          <div className="absolute top-4 left-4 z-10 bg-white/90 backdrop-blur px-4 py-1.5 rounded-full text-sm font-bold text-[#c9405e] tracking-wider uppercase">
            {product.category}
          </div>
          <img 
            src={product.imageUrl} 
            alt={product.name} 
            className="w-full object-contain transition-transform duration-500 group-hover:scale-105"
            style={{ height: '100%', maxHeight: '220px' }}
          />
        </div>

        {/* Details Section */}
        <div className="flex flex-col justify-center">
          <h1 className="text-4xl md:text-5xl font-black text-[#3a1c2c] font-['Playfair_Display'] leading-tight mb-4">
            {product.name}
          </h1>
          
          <div className="text-3xl font-bold text-[#c9405e] mb-6">
            ${product.price.toFixed(2)}
          </div>

          {product.skinTypes && product.skinTypes.length > 0 && (
            <div className="mb-6 flex flex-wrap gap-2 items-center">
              <span className="text-[#8c6070] font-semibold mr-2">Great for:</span>
              {product.skinTypes.map(type => (
                <span key={type} className="inline-flex items-center px-4 py-1.5 rounded-full text-sm font-bold bg-[#fdf0f3] text-[#c9405e] border border-[#f9d8e1]">
                  {type}
                </span>
              ))}
            </div>
          )}

          <p className="text-[#8c6070] text-lg leading-relaxed mb-8">
            {product.description}
          </p>

          <div className="space-y-6">
            <div className="flex items-center space-x-4">
              <span className="text-[#3a1c2c] font-semibold text-lg">Quantity:</span>
              <div className="flex items-center border-2 border-[#fdf0f3] rounded-full p-1 bg-white">
                <button 
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="p-3 text-[#8c6070] hover:text-[#c9405e] transition-colors rounded-full hover:bg-[#fdf0f3]"
                  disabled={quantity <= 1}
                >
                  <Minus size={20} />
                </button>
                <span className="w-16 text-center font-bold text-xl text-[#3a1c2c]">
                  {quantity}
                </span>
                <button 
                  onClick={() => setQuantity(quantity + 1)}
                  className="p-3 text-[#8c6070] hover:text-[#c9405e] transition-colors rounded-full hover:bg-[#fdf0f3]"
                >
                  <Plus size={20} />
                </button>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <button 
                onClick={handleAddToCart}
                className="flex-1 flex items-center justify-center space-x-3 bg-white hover:bg-[#fff8f5] text-[#c9405e] border-2 border-[#c9405e] py-4 px-8 rounded-full font-bold text-lg transition-all transform hover:-translate-y-1"
              >
                <ShoppingBag size={24} />
                <span>Add to Cart</span>
              </button>
              
              <button 
                onClick={handleBuyNow}
                className="flex-1 flex items-center justify-center space-x-3 bg-[#c9405e] hover:bg-[#b0304c] text-white py-4 px-8 rounded-full font-bold text-lg transition-all transform hover:-translate-y-1 shadow-[0_8px_20px_rgba(201,64,94,0.3)]"
              >
                <Zap size={24} />
                <span>Buy Now • ${(product.price * quantity).toFixed(2)}</span>
              </button>
            </div>
          </div>
          
          <div className="mt-12 grid grid-cols-2 gap-4 border-t border-[#f9d8e1] pt-8">
            <div className="text-center p-4 bg-white rounded-2xl shadow-[0_2px_10px_rgba(155,79,106,0.03)] border border-[#fff8f5]">
              <div className="font-bold text-[#3a1c2c] mb-1">Free Shipping</div>
              <div className="text-sm text-[#8c6070]">On orders over $50</div>
            </div>
            <div className="text-center p-4 bg-white rounded-2xl shadow-[0_2px_10px_rgba(155,79,106,0.03)] border border-[#fff8f5]">
              <div className="font-bold text-[#3a1c2c] mb-1">Easy Returns</div>
              <div className="text-sm text-[#8c6070]">30-day money back</div>
            </div>
          </div>
        </div>
      </div>

      {/* Reviews Section */}
      <div className="mt-16 bg-white rounded-3xl p-8 shadow-[0_4px_20px_rgba(155,79,106,0.05)] border border-[#f9d8e1]">
        <h2 className="text-2xl font-black text-[#3a1c2c] mb-8 font-['Playfair_Display']">Customer Reviews</h2>
        
        {/* Review Form */}
        <div className="mb-12 bg-[#fff8f5] p-6 rounded-2xl border border-[#f9d8e1]">
          <h3 className="text-lg font-bold text-[#3a1c2c] mb-4">Write a Review</h3>
          {reviewMessage && (
            <div className={`p-3 rounded mb-4 ${reviewMessage.includes('success') ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
              {reviewMessage}
            </div>
          )}
          <form onSubmit={submitHandler} className="space-y-4">
            <div>
              <label className="block text-sm font-semibold text-[#8c6070] mb-1">Your Name</label>
              <input 
                type="text" 
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                className="w-full border border-[#f9d8e1] rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-[#c9405e]"
                placeholder="Enter your name"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-[#8c6070] mb-1">Rating</label>
              <select 
                value={rating} 
                onChange={(e) => setRating(Number(e.target.value))}
                className="w-full border border-[#f9d8e1] rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-[#c9405e] bg-white"
              >
                <option value="5">5 - Excellent</option>
                <option value="4">4 - Very Good</option>
                <option value="3">3 - Good</option>
                <option value="2">2 - Fair</option>
                <option value="1">1 - Poor</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-semibold text-[#8c6070] mb-1">Comment</label>
              <textarea 
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                required
                rows="3"
                className="w-full border border-[#f9d8e1] rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-[#c9405e]"
                placeholder="Write your review here..."
              ></textarea>
            </div>
            <button 
              type="submit"
              className="bg-[#3a1c2c] hover:bg-[#5c3e4b] text-white px-6 py-2 rounded-lg font-semibold transition-colors"
            >
              Submit Review
            </button>
          </form>
        </div>

        {(!product.reviews || product.reviews.length === 0) ? (
          <p className="text-[#8c6070]">No reviews yet. Be the first to review this product!</p>
        ) : (
          <div className="space-y-6">
            {product.reviews.map((review, index) => (
              <div key={review._id || index} className="border-b border-[#fdf0f3] pb-6 last:border-0 last:pb-0">
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <h3 className="font-bold text-[#3a1c2c]">{review.name}</h3>
                    <div className="flex text-[#fbbf24] mt-1">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} size={14} fill={i < review.rating ? "currentColor" : "none"} className={i < review.rating ? "text-[#fbbf24]" : "text-gray-300"} />
                      ))}
                    </div>
                  </div>
                  <span className="text-sm text-[#8c6070]">Recently</span>
                </div>
                <p className="text-[#5c3e4b] mt-3">{review.comment}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
