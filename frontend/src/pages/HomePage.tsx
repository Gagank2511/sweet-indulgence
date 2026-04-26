import React, { useEffect, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Box, Typography, Grid, Container, Chip } from '@mui/material';
import LocalShippingOutlinedIcon from '@mui/icons-material/LocalShippingOutlined';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import { productService } from '../services/productService';
import { Product, Category } from '../types';
import ProductCard, { ProductCardSkeleton } from '../components/common/ProductCard';

const heroImage = 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=1600&q=80';
const chocolatesImg = 'https://images.unsplash.com/photo-1481391319762-47dff72954d9?w=600';

const testimonial = {
  quote: '"The most exquisite cakes I have ever tasted. Each bite is a journey of flavors. Their attention to detail in the packaging makes it a perfect gift for any luxury occasion."',
  name: 'Isabella Montgomery',
  title: 'Fashion Designer, NYC',
  avatar: 'https://i.pravatar.cc/60?img=47',
};

export default function HomePage() {
  const navigate = useNavigate();
  const [featured, setFeatured] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([productService.getFeatured(), productService.getCategories()])
      .then(([prods, cats]) => {
        setFeatured(prods);
        setCategories(cats.slice(0, 3));
      })
      .finally(() => setLoading(false));
  }, []);

  const categoryImages: Record<string, string> = {
    cakes: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=600',
    macarons: 'https://images.unsplash.com/photo-1569864358642-9d1684040f43?w=600',
    pastries: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=600',
  };

  return (
    <Box>
      {/* Hero Section */}
      <Box
        sx={{
          position: 'relative',
          height: { xs: '70vh', md: '85vh' },
          overflow: 'hidden',
          display: 'flex',
          alignItems: 'center',
        }}
      >
        <Box
          sx={{
            position: 'absolute', inset: 0,
            backgroundImage: `url(${heroImage})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            filter: 'brightness(0.55)',
          }}
        />
        <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 1 }}>
          <Chip
            label="EST. 1994 • PARIS & NYC"
            size="small"
            sx={{
              background: 'rgba(255,255,255,0.15)',
              backdropFilter: 'blur(4px)',
              color: '#fff',
              border: '1px solid rgba(255,255,255,0.3)',
              mb: 3, letterSpacing: 2, fontSize: 10,
            }}
          />
          <Typography
            variant="h1"
            sx={{
              fontSize: { xs: '3rem', md: '5rem' },
              fontWeight: 400, color: '#fff', lineHeight: 1.1,
              mb: 2, maxWidth: 700,
              animation: 'fadeInUp 0.8s ease',
              '@keyframes fadeInUp': {
                from: { opacity: 0, transform: 'translateY(30px)' },
                to: { opacity: 1, transform: 'translateY(0)' },
              },
            }}
          >
            Indulge in{' '}
            <span style={{ color: '#E8547A', fontStyle: 'italic' }}>Sweet</span>
            {' '}Perfection
          </Typography>
          <Typography
            variant="body1"
            sx={{ color: 'rgba(255,255,255,0.85)', maxWidth: 480, mb: 4, lineHeight: 1.8 }}
          >
            Discover a symphony of artisanal flavors handcrafted with the finest ingredients to create moments of pure, blissful elegance.
          </Typography>
          <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
            <button
              onClick={() => navigate('/menu')}
              style={{
                background: 'linear-gradient(135deg, #E8547A, #C43360)',
                color: '#fff', border: 'none', borderRadius: '50px',
                padding: '14px 32px', fontSize: 16, fontWeight: 700,
                cursor: 'pointer', fontFamily: "'DM Sans', sans-serif",
                boxShadow: '0 8px 24px rgba(232,84,122,0.4)',
                transition: 'transform 0.2s',
              }}
              onMouseEnter={(e) => (e.currentTarget.style.transform = 'translateY(-2px)')}
              onMouseLeave={(e) => (e.currentTarget.style.transform = 'none')}
            >
              Order Now
            </button>
            <button
              onClick={() => navigate('/menu')}
              style={{
                background: 'rgba(255,255,255,0.15)',
                backdropFilter: 'blur(4px)',
                color: '#fff', border: '1px solid rgba(255,255,255,0.4)',
                borderRadius: '50px', padding: '14px 32px',
                fontSize: 16, fontWeight: 600, cursor: 'pointer',
                fontFamily: "'DM Sans', sans-serif",
              }}
            >
              Explore Menu
            </button>
          </Box>
        </Container>
      </Box>

      {/* Categories Section */}
      <Container maxWidth="lg" sx={{ py: 10 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', mb: 5 }}>
          <Box>
            <Chip label="Collection" size="small" sx={{ background: '#FFF0F4', color: '#E8547A', fontWeight: 600, mb: 1.5 }} />
            <Typography variant="h3" sx={{ fontSize: { xs: '2rem', md: '2.5rem' }, fontWeight: 400 }}>
              A World of Delicate Delights
            </Typography>
          </Box>
          <Link to="/menu" style={{ textDecoration: 'none', color: '#E8547A', fontSize: 14, fontWeight: 600 }}>
            View All Categories →
          </Link>
        </Box>

        <Grid container spacing={3}>
          {categories.map((cat) => (
            <Grid item xs={12} md={4} key={cat.id}>
              <Box
                onClick={() => navigate(`/menu?category=${cat.slug}`)}
                sx={{
                  position: 'relative', height: 260, borderRadius: '20px',
                  overflow: 'hidden', cursor: 'pointer',
                  '&:hover img': { transform: 'scale(1.08)' },
                  '&:hover .cat-overlay': { background: 'rgba(0,0,0,0.4)' },
                }}
              >
                <img
                  src={categoryImages[cat.slug] || cat.imageUrl}
                  alt={cat.name}
                  style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.5s ease' }}
                />
                <Box
                  className="cat-overlay"
                  sx={{
                    position: 'absolute', inset: 0,
                    background: 'linear-gradient(to top, rgba(0,0,0,0.6) 0%, rgba(0,0,0,0.1) 60%)',
                    transition: 'background 0.3s',
                  }}
                />
                <Box sx={{ position: 'absolute', bottom: 20, left: 20 }}>
                  <Typography variant="h5" sx={{ color: '#fff', fontWeight: 500 }}>
                    {cat.name}
                  </Typography>
                  <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.8)' }}>
                    Browse Collection
                  </Typography>
                </Box>
              </Box>
            </Grid>
          ))}
        </Grid>
      </Container>

      {/* Promo Banner */}
      <Box sx={{ background: '#FDF3EE', py: 6, px: 3 }}>
        <Container maxWidth="lg">
          <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 4, flexWrap: 'wrap' }}>
            <Box>
              <Typography variant="h4" sx={{ fontWeight: 400, mb: 1 }}>
                Sweet Moments,{' '}
                <span style={{ color: '#E8547A', fontStyle: 'italic' }}>Delivered To Your Door.</span>
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                Get 15% off your first order over $50. Use code <strong>SWEET15</strong> at checkout.
              </Typography>
              <Box sx={{ display: 'flex', gap: 3 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <LocalShippingOutlinedIcon sx={{ fontSize: 18, color: '#E8547A' }} />
                  <Typography variant="caption" fontWeight={600}>Free Shipping</Typography>
                </Box>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <AccessTimeIcon sx={{ fontSize: 18, color: '#E8547A' }} />
                  <Typography variant="caption" fontWeight={600}>Same Day Delivery</Typography>
                </Box>
              </Box>
              <button
                onClick={() => navigate('/menu')}
                style={{
                  marginTop: 20,
                  background: '#4A2C2A', color: '#fff', border: 'none',
                  borderRadius: '50px', padding: '12px 28px',
                  fontWeight: 600, cursor: 'pointer',
                  fontFamily: "'DM Sans', sans-serif", fontSize: 14,
                }}
              >
                Claim Offer Now
              </button>
            </Box>
            <img
              src={chocolatesImg}
              alt="Chocolates"
              style={{ width: 200, height: 200, borderRadius: '50%', objectFit: 'cover', boxShadow: '0 12px 40px rgba(0,0,0,0.15)' }}
            />
          </Box>
        </Container>
      </Box>

      {/* Baker's Signature Section */}
      <Container maxWidth="lg" sx={{ py: 10 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 5 }}>
          <Box>
            <Typography variant="h3" sx={{ fontSize: { xs: '1.8rem', md: '2.2rem' }, fontWeight: 400 }}>
              Baker's Signature Choice
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Our most beloved creations, crafted daily with passion.
            </Typography>
          </Box>
        </Box>

        <Grid container spacing={3}>
          {loading
            ? Array.from({ length: 4 }).map((_, i) => (
                <Grid item xs={6} sm={4} md={3} key={i}>
                  <ProductCardSkeleton />
                </Grid>
              ))
            : featured.slice(0, 4).map((product) => (
                <Grid item xs={6} sm={4} md={3} key={product.id}>
                  <ProductCard product={product} />
                </Grid>
              ))}
        </Grid>
      </Container>

      {/* Testimonial */}
      <Box sx={{ background: '#FAF8F6', py: 10, textAlign: 'center' }}>
        <Container maxWidth="md">
          <Typography sx={{ fontSize: 48, color: '#E8547A', lineHeight: 0.5, mb: 2 }}>"</Typography>
          <Typography
            variant="h5"
            sx={{
              fontFamily: "'Cormorant Garamond', serif",
              fontWeight: 400, fontStyle: 'italic',
              lineHeight: 1.8, mb: 4, color: '#3D3D3D',
            }}
          >
            {testimonial.quote}
          </Typography>
          <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 2 }}>
            <img
              src={testimonial.avatar}
              alt={testimonial.name}
              style={{ width: 48, height: 48, borderRadius: '50%', objectFit: 'cover' }}
            />
            <Box sx={{ textAlign: 'left' }}>
              <Typography fontWeight={600} fontSize={14}>{testimonial.name}</Typography>
              <Typography variant="caption" color="text.secondary" sx={{ textTransform: 'uppercase', letterSpacing: 1 }}>
                {testimonial.title}
              </Typography>
            </Box>
          </Box>
        </Container>
      </Box>

      {/* Elite Society CTA */}
      <Box
        sx={{
          background: '#1A1A1A', color: '#fff',
          py: 8, px: 3, mx: { md: 6 }, my: 6,
          borderRadius: { md: '24px' },
        }}
      >
        <Container maxWidth="lg">
          <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 4, flexWrap: 'wrap' }}>
            <Box sx={{ maxWidth: 480 }}>
              <Typography variant="h4" sx={{ mb: 1.5, fontWeight: 400 }}>
                Join the Elite Sweet Society
              </Typography>
              <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.7)', mb: 3, lineHeight: 1.8 }}>
                Subscribe to receive exclusive access to seasonal drops, secret recipes, and VIP event invites.
              </Typography>
              <Box sx={{ display: 'flex', gap: 1 }}>
                <input
                  placeholder="Enter your email address"
                  style={{
                    flex: 1, padding: '12px 20px',
                    background: 'rgba(255,255,255,0.1)',
                    border: '1px solid rgba(255,255,255,0.2)',
                    borderRadius: '50px', color: '#fff',
                    fontFamily: "'DM Sans', sans-serif", fontSize: 14,
                    outline: 'none',
                  }}
                />
                <button style={{
                  background: 'linear-gradient(135deg, #E8547A, #C43360)',
                  color: '#fff', border: 'none', borderRadius: '50px',
                  padding: '12px 24px', fontWeight: 600, cursor: 'pointer',
                  fontFamily: "'DM Sans', sans-serif", whiteSpace: 'nowrap',
                }}>
                  Join Now
                </button>
              </Box>
            </Box>
            <img
              src="https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=400"
              alt="Cupcakes"
              style={{ width: 240, height: 200, objectFit: 'cover', borderRadius: '16px' }}
            />
          </Box>
        </Container>
      </Box>
    </Box>
  );
}
