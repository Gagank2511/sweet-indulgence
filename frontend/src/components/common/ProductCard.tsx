import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Box, Typography, Rating, Chip, IconButton, Skeleton } from '@mui/material';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import FavoriteIcon from '@mui/icons-material/Favorite';
import AddIcon from '@mui/icons-material/Add';
import { Product } from '../../types';
import { useCartStore } from '../../store/cartStore';
import { useWishlistStore } from '../../store/wishlistStore';
import { useAuthStore } from '../../store/authStore';
import toast from 'react-hot-toast';

interface Props {
  product: Product;
}

export default function ProductCard({ product }: Props) {
  const navigate = useNavigate();
  const { addItem } = useCartStore();
  const { toggle, isWishlisted } = useWishlistStore();
  const { isAuthenticated } = useAuthStore();
  const wishlisted = isWishlisted(product.id);

  const handleAddToCart = async (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!isAuthenticated) {
      toast.error('Please sign in to add items to cart');
      return;
    }
    await addItem(product.id);
  };

  const handleWishlist = async (e: React.MouseEvent) => {
    e.stopPropagation();
    await toggle(product.id);
  };

  const badgeColors: Record<string, { bg: string; color: string }> = {
    'POPULAR': { bg: '#FFF0F4', color: '#E8547A' },
    'Popular': { bg: '#FFF0F4', color: '#E8547A' },
    'NEW': { bg: '#F0FFF4', color: '#22c55e' },
    'New': { bg: '#F0FFF4', color: '#22c55e' },
    'BESTSELLER': { bg: '#FFFBF0', color: '#C9A84C' },
  };

  const badgeStyle = product.badge ? (badgeColors[product.badge] || { bg: '#F0EDED', color: '#3D3D3D' }) : null;

  return (
    <Box
      onClick={() => navigate(`/products/${product.id}`)}
      sx={{
        background: '#fff',
        borderRadius: '20px',
        overflow: 'hidden',
        cursor: 'pointer',
        transition: 'transform 0.3s ease, box-shadow 0.3s ease',
        boxShadow: '0 2px 16px rgba(0,0,0,0.06)',
        '&:hover': {
          transform: 'translateY(-6px)',
          boxShadow: '0 12px 40px rgba(0,0,0,0.12)',
        },
        '&:hover .add-btn': {
          opacity: 1,
          transform: 'translateY(0)',
        },
      }}
    >
      {/* Image */}
      <Box sx={{ position: 'relative', height: 200, overflow: 'hidden' }}>
        <img
          src={product.imageUrl}
          alt={product.name}
          style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.4s ease' }}
          onMouseEnter={(e) => (e.currentTarget.style.transform = 'scale(1.05)')}
          onMouseLeave={(e) => (e.currentTarget.style.transform = 'scale(1)')}
        />

        {/* Badge */}
        {badgeStyle && (
          <Chip
            label={product.badge}
            size="small"
            sx={{
              position: 'absolute', top: 12, left: 12,
              background: badgeStyle.bg, color: badgeStyle.color,
              fontWeight: 700, fontSize: 10, height: 22,
              border: `1px solid ${badgeStyle.color}20`,
            }}
          />
        )}

        {/* Wishlist */}
        <IconButton
          onClick={handleWishlist}
          className="wishlist-btn"
          sx={{
            position: 'absolute', top: 8, right: 8,
            background: 'rgba(255,255,255,0.9)',
            backdropFilter: 'blur(4px)',
            width: 34, height: 34,
            '&:hover': { background: '#FFF0F4' },
          }}
        >
          {wishlisted
            ? <FavoriteIcon sx={{ fontSize: 16, color: '#E8547A' }} />
            : <FavoriteBorderIcon sx={{ fontSize: 16, color: '#8A8A8A' }} />}
        </IconButton>

        {/* Add to cart button */}
        <button
          className="add-btn"
          onClick={handleAddToCart}
          style={{
            position: 'absolute', bottom: 12, right: 12,
            background: 'linear-gradient(135deg, #E8547A, #C43360)',
            color: '#fff', border: 'none', borderRadius: '50%',
            width: 36, height: 36, cursor: 'pointer',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            opacity: 0, transform: 'translateY(8px)',
            transition: 'opacity 0.25s ease, transform 0.25s ease',
            boxShadow: '0 4px 12px rgba(232,84,122,0.4)',
          }}
        >
          <AddIcon sx={{ fontSize: 18 }} />
        </button>
      </Box>

      {/* Info */}
      <Box sx={{ p: 2 }}>
        <Typography variant="caption" sx={{ color: '#E8547A', fontWeight: 600, textTransform: 'uppercase', letterSpacing: 0.5, fontSize: 10 }}>
          {product.category?.name}
        </Typography>
        <Typography variant="body2" fontWeight={600} sx={{ mt: 0.5, mb: 1, lineHeight: 1.3 }}>
          {product.name}
        </Typography>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1.5 }}>
          <Rating value={product.rating} precision={0.1} size="small" readOnly
            sx={{ '& .MuiRating-iconFilled': { color: '#F59E0B' }, fontSize: 14 }} />
          <Typography variant="caption" color="text.secondary">({product.reviewCount})</Typography>
        </Box>
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <Typography variant="h6" sx={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 600, color: '#1A1A1A' }}>
            ${product.price.toFixed(2)}
          </Typography>
          <button
            onClick={handleAddToCart}
            style={{
              background: 'transparent', color: '#E8547A',
              border: '1.5px solid #E8547A', borderRadius: '50px',
              padding: '4px 14px', fontSize: 12, fontWeight: 600,
              cursor: 'pointer', fontFamily: "'DM Sans', sans-serif",
              transition: 'all 0.2s',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = '#E8547A';
              e.currentTarget.style.color = '#fff';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = 'transparent';
              e.currentTarget.style.color = '#E8547A';
            }}
          >
            Add
          </button>
        </Box>
      </Box>
    </Box>
  );
}

export function ProductCardSkeleton() {
  return (
    <Box sx={{ borderRadius: '20px', overflow: 'hidden', background: '#fff' }}>
      <Skeleton variant="rectangular" height={200} />
      <Box sx={{ p: 2 }}>
        <Skeleton width="40%" height={14} sx={{ mb: 1 }} />
        <Skeleton width="80%" height={18} sx={{ mb: 1 }} />
        <Skeleton width="60%" height={14} sx={{ mb: 1.5 }} />
        <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
          <Skeleton width={60} height={24} />
          <Skeleton width={50} height={28} sx={{ borderRadius: '50px' }} />
        </Box>
      </Box>
    </Box>
  );
}
