import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  Box, Container, Grid, Typography, Rating, Chip, IconButton,
  Accordion, AccordionSummary, AccordionDetails, Skeleton, CircularProgress,
} from '@mui/material';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import ShareIcon from '@mui/icons-material/Share';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import FavoriteIcon from '@mui/icons-material/Favorite';
import AddIcon from '@mui/icons-material/Add';
import RemoveIcon from '@mui/icons-material/Remove';
import LocalFloristIcon from '@mui/icons-material/LocalFlorist';
import GrainIcon from '@mui/icons-material/Grain';
import HandymanIcon from '@mui/icons-material/Handyman';
import { productService } from '../services/productService';
import { Product } from '../types';
import { useCartStore } from '../store/cartStore';
import { useWishlistStore } from '../store/wishlistStore';
import { useAuthStore } from '../store/authStore';
import ProductCard from '../components/common/ProductCard';
import toast from 'react-hot-toast';

export default function ProductDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [product, setProduct] = useState<Product | null>(null);
  const [related, setRelated] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const [selectedImg, setSelectedImg] = useState(0);
  const [adding, setAdding] = useState(false);

  const { addItem } = useCartStore();
  const { toggle, isWishlisted } = useWishlistStore();
  const { isAuthenticated } = useAuthStore();

  useEffect(() => {
    if (!id) return;
    setLoading(true);
    productService.getProduct(parseInt(id))
      .then((p) => {
        setProduct(p);
        // fetch related products from same category
        return productService.getProducts({ category: p.category?.slug, limit: 4 });
      })
      .then((res) => setRelated(res.products.filter((p) => p.id !== parseInt(id!)).slice(0, 4)))
      .finally(() => setLoading(false));
  }, [id]);

  const handleAddToCart = async () => {
    if (!isAuthenticated) {
      toast.error('Please sign in to add items to cart');
      navigate('/login');
      return;
    }
    setAdding(true);
    await addItem(product!.id, quantity);
    setAdding(false);
  };

  if (loading) {
    return (
      <Container maxWidth="lg" sx={{ py: 8 }}>
        <Grid container spacing={6}>
          <Grid item xs={12} md={6}>
            <Skeleton variant="rectangular" height={500} sx={{ borderRadius: '20px' }} />
          </Grid>
          <Grid item xs={12} md={6}>
            <Skeleton width="60%" height={40} sx={{ mb: 2 }} />
            <Skeleton width="40%" height={32} sx={{ mb: 2 }} />
            <Skeleton width="100%" height={120} sx={{ mb: 3 }} />
            <Skeleton width="80%" height={48} sx={{ borderRadius: '50px' }} />
          </Grid>
        </Grid>
      </Container>
    );
  }

  if (!product) return null;

  const wishlisted = isWishlisted(product.id);

  const sizeOptions = [
    { label: 'Petite', sub: '(4")' },
    { label: 'Standard', sub: '(6")' },
    { label: 'Grand', sub: '(8")' },
    { label: 'Party', sub: '(10")' },
  ];

  return (
    <Box>
      {/* Breadcrumb */}
      <Box sx={{ background: '#FAF8F6', py: 2, borderBottom: '1px solid #F0EDED' }}>
        <Container maxWidth="lg">
          <Typography variant="caption" color="text.secondary">
            Home &gt; {product.category?.name} &gt;{' '}
            <span style={{ fontWeight: 600, color: '#1A1A1A', textTransform: 'uppercase', fontSize: 11 }}>
              {product.name}
            </span>
          </Typography>
        </Container>
      </Box>

      <Container maxWidth="lg" sx={{ py: 6 }}>
        <Grid container spacing={6}>
          {/* Images */}
          <Grid item xs={12} md={6}>
            <Box sx={{ position: 'relative', mb: 2 }}>
              {product.badge && (
                <Chip
                  label={product.badge === 'POPULAR' || product.badge === 'Popular' ? "Chef's Choice" : product.badge}
                  sx={{ position: 'absolute', top: 16, left: 16, zIndex: 1, background: '#FFF0F4', color: '#E8547A', fontWeight: 700 }}
                />
              )}
              <img
                src={product.imageUrl}
                alt={product.name}
                style={{ width: '100%', height: 480, objectFit: 'cover', borderRadius: '20px' }}
              />
            </Box>
            {/* Thumbnail strip */}
            <Box sx={{ display: 'flex', gap: 1 }}>
              {[product.imageUrl,
                'https://images.unsplash.com/photo-1586985289688-ca3cf47d3e6e?w=200',
                'https://images.unsplash.com/photo-1571115177098-24ec42ed204d?w=200',
                'https://images.unsplash.com/photo-1488477181946-6428a0291777?w=200',
              ].map((img, i) => (
                <Box
                  key={i}
                  onClick={() => setSelectedImg(i)}
                  sx={{
                    width: 72, height: 72, borderRadius: '12px', overflow: 'hidden',
                    cursor: 'pointer', border: selectedImg === i ? '2px solid #E8547A' : '2px solid transparent',
                    opacity: selectedImg === i ? 1 : 0.7, transition: 'all 0.2s',
                    '&:hover': { opacity: 1 },
                  }}
                >
                  <img src={img} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                </Box>
              ))}
            </Box>
          </Grid>

          {/* Details */}
          <Grid item xs={12} md={6}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <Box sx={{ flex: 1 }}>
                <Typography variant="h3" sx={{ fontWeight: 400, lineHeight: 1.1 }}>
                  {product.name.split(' ').slice(0, -1).join(' ')}{' '}
                  <span style={{ color: '#E8547A', fontStyle: 'italic' }}>
                    {product.name.split(' ').slice(-1)[0]}
                  </span>
                </Typography>
              </Box>
              <Box sx={{ display: 'flex', gap: 1 }}>
                <IconButton sx={{ border: '1px solid #F0EDED' }}><ShareIcon fontSize="small" /></IconButton>
                <IconButton onClick={() => toggle(product.id)} sx={{ border: '1px solid #F0EDED' }}>
                  {wishlisted
                    ? <FavoriteIcon fontSize="small" sx={{ color: '#E8547A' }} />
                    : <FavoriteBorderIcon fontSize="small" />}
                </IconButton>
              </Box>
            </Box>

            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, my: 2 }}>
              <Rating value={product.rating} precision={0.1} size="small" readOnly
                sx={{ '& .MuiRating-iconFilled': { color: '#F59E0B' } }} />
              <Typography variant="body2" color="text.secondary">({product.reviewCount} reviews)</Typography>
            </Box>

            <Typography variant="h4" sx={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 600, mb: 2 }}>
              ${product.price.toFixed(2)}
            </Typography>

            <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.9, mb: 4 }}>
              {product.description}
            </Typography>

            {/* Size selector - shown for cakes */}
            {product.category?.slug === 'cakes' && (
              <Box sx={{ mb: 3 }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1.5 }}>
                  <Typography variant="body2" fontWeight={700} sx={{ textTransform: 'uppercase', letterSpacing: 0.5, fontSize: 11 }}>
                    Cake Size
                  </Typography>
                  <Typography variant="body2" color="primary" sx={{ fontWeight: 600, fontSize: 12 }}>
                    Standard (6")
                  </Typography>
                </Box>
                <Box sx={{ display: 'flex', gap: 1 }}>
                  {sizeOptions.map((s, i) => (
                    <Box
                      key={s.label}
                      sx={{
                        flex: 1, textAlign: 'center', py: 1.5, px: 0.5,
                        border: `2px solid ${i === 1 ? '#E8547A' : '#F0EDED'}`,
                        background: i === 1 ? '#FFF0F4' : '#fff',
                        borderRadius: '12px', cursor: 'pointer',
                        transition: 'all 0.2s',
                        '&:hover': { borderColor: '#E8547A' },
                      }}
                    >
                      <Typography variant="caption" fontWeight={i === 1 ? 700 : 400} sx={{ display: 'block', color: i === 1 ? '#E8547A' : 'inherit' }}>
                        {s.label}
                      </Typography>
                      <Typography variant="caption" sx={{ fontSize: 10, color: '#8A8A8A' }}>
                        {s.sub}
                      </Typography>
                    </Box>
                  ))}
                </Box>
              </Box>
            )}

            {/* Quantity */}
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 3 }}>
              <Typography variant="body2" fontWeight={700} sx={{ textTransform: 'uppercase', letterSpacing: 0.5, fontSize: 11 }}>
                Quantity
              </Typography>
              <Box sx={{ display: 'flex', alignItems: 'center', border: '1.5px solid #F0EDED', borderRadius: '50px', overflow: 'hidden' }}>
                <IconButton size="small" onClick={() => setQuantity(Math.max(1, quantity - 1))} sx={{ borderRadius: 0, px: 1.5 }}>
                  <RemoveIcon fontSize="small" />
                </IconButton>
                <Typography sx={{ minWidth: 32, textAlign: 'center', fontWeight: 600 }}>{quantity}</Typography>
                <IconButton size="small" onClick={() => setQuantity(quantity + 1)} sx={{ borderRadius: 0, px: 1.5 }}>
                  <AddIcon fontSize="small" />
                </IconButton>
              </Box>
            </Box>

            {/* Add to Cart */}
            <button
              onClick={handleAddToCart}
              disabled={adding}
              style={{
                width: '100%', padding: '16px',
                background: adding ? '#ddd' : 'linear-gradient(135deg, #E8547A, #C43360)',
                color: '#fff', border: 'none', borderRadius: '50px',
                fontWeight: 700, fontSize: 16, cursor: adding ? 'not-allowed' : 'pointer',
                fontFamily: "'DM Sans', sans-serif", marginBottom: 16,
                display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
                boxShadow: adding ? 'none' : '0 6px 20px rgba(232,84,122,0.35)',
                transition: 'all 0.2s',
              }}
            >
              {adding ? <CircularProgress size={18} sx={{ color: '#fff' }} /> : '🛍️'}
              {adding ? 'Adding...' : `Add to Cart — $${(product.price * quantity).toFixed(2)}`}
            </button>

            {/* Badges */}
            <Box sx={{ display: 'flex', gap: 3, mb: 3 }}>
              {product.isOrganic && (
                <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 0.5 }}>
                  <LocalFloristIcon sx={{ color: '#22c55e', fontSize: 20 }} />
                  <Typography variant="caption" color="text.secondary">Organic</Typography>
                </Box>
              )}
              {product.isGlutenFree && (
                <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 0.5 }}>
                  <GrainIcon sx={{ color: '#F59E0B', fontSize: 20 }} />
                  <Typography variant="caption" color="text.secondary">Gluten Free</Typography>
                </Box>
              )}
              {product.isArtisan && (
                <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 0.5 }}>
                  <HandymanIcon sx={{ color: '#E8547A', fontSize: 20 }} />
                  <Typography variant="caption" color="text.secondary">Artisan</Typography>
                </Box>
              )}
            </Box>

            {/* Accordions */}
            <Accordion disableGutters elevation={0} sx={{ border: '1px solid #F0EDED', borderRadius: '12px !important', mb: 1 }}>
              <AccordionSummary expandIcon={<ExpandMoreIcon />}>
                <Typography fontWeight={600} fontSize={14}>Pure Ingredients</Typography>
              </AccordionSummary>
              <AccordionDetails>
                <Typography variant="body2" color="text.secondary">
                  {product.ingredients || 'Premium organic ingredients sourced from trusted artisan suppliers. No artificial preservatives, colors, or flavors.'}
                </Typography>
              </AccordionDetails>
            </Accordion>

            <Accordion disableGutters elevation={0} sx={{ border: '1px solid #F0EDED', borderRadius: '12px !important' }}>
              <AccordionSummary expandIcon={<ExpandMoreIcon />}>
                <Typography fontWeight={600} fontSize={14}>Safe Delivery</Typography>
              </AccordionSummary>
              <AccordionDetails>
                <Typography variant="body2" color="text.secondary">
                  Shipped in temperature-controlled, sustainable packaging. Arrives fresh within 24–48 hours.
                </Typography>
              </AccordionDetails>
            </Accordion>
          </Grid>
        </Grid>

        {/* Related Products */}
        {related.length > 0 && (
          <Box sx={{ mt: 10 }}>
            <Box sx={{ mb: 4 }}>
              <Typography variant="h4" sx={{ fontWeight: 400 }}>
                Complete Your{' '}
                <span style={{ color: '#E8547A', fontStyle: 'italic' }}>Spread</span>
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Customers who loved this also treated themselves to these delights.
              </Typography>
            </Box>
            <Grid container spacing={3}>
              {related.map((p) => (
                <Grid item xs={6} sm={3} key={p.id}>
                  <ProductCard product={p} />
                </Grid>
              ))}
            </Grid>
          </Box>
        )}

        {/* Newsletter strip */}
        <Box sx={{ mt: 8, background: '#FFF0F4', borderRadius: '20px', p: 4, display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 3, flexWrap: 'wrap' }}>
          <Box>
            <Typography variant="caption" sx={{ textTransform: 'uppercase', color: '#E8547A', fontWeight: 700, letterSpacing: 1 }}>
              Join the Club
            </Typography>
            <Typography variant="h5" sx={{ fontWeight: 400 }}>Savor the <em>Exclusives</em></Typography>
            <Typography variant="body2" color="text.secondary">
              Subscribe to get secret recipes, seasonal launches, and 15% off your first luxury dessert order.
            </Typography>
          </Box>
          <Box sx={{ display: 'flex', gap: 1 }}>
            <input
              placeholder="Your sweet email address"
              style={{
                padding: '10px 20px', background: '#fff',
                border: '1px solid #F5C0CD', borderRadius: '50px',
                fontFamily: "'DM Sans', sans-serif", fontSize: 14, outline: 'none', width: 250,
              }}
            />
            <button style={{
              background: '#E8547A', color: '#fff', border: 'none',
              borderRadius: '50px', padding: '10px 20px',
              fontWeight: 600, cursor: 'pointer', fontFamily: "'DM Sans', sans-serif",
            }}>
              Join Now
            </button>
          </Box>
        </Box>
      </Container>
    </Box>
  );
}
