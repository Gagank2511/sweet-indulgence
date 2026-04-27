import React from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Box, Container, Typography, Grid, Divider, TextField, IconButton } from '@mui/material';
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutline';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import AddIcon from '@mui/icons-material/Add';
import RemoveIcon from '@mui/icons-material/Remove';
import LocalShippingOutlinedIcon from '@mui/icons-material/LocalShippingOutlined';
import SecurityIcon from '@mui/icons-material/Security';
import RecyclingIcon from '@mui/icons-material/Recycling';
import { useCartStore } from '../store/cartStore';
import { useAuthStore } from '../store/authStore';

export default function CartPage() {
  const navigate = useNavigate();
  const { items, updateItem, removeItem, total } = useCartStore();
  const { isAuthenticated } = useAuthStore();

  const shipping = total() > 50 ? 0 : 5.99;
  const tax = total() * 0.08;
  const orderTotal = total() + shipping + tax;

  if (items.length === 0) {
    return (
      <Container maxWidth="md" sx={{ py: 12, textAlign: 'center' }}>
        <Typography variant="h3" sx={{ fontWeight: 400, mb: 2 }}>Your bag is empty</Typography>
        <Typography color="text.secondary" sx={{ mb: 4 }}>
          Discover our artisanal treats and fill it up!
        </Typography>
        <button
          onClick={() => navigate('/menu')}
          style={{
            background: 'linear-gradient(135deg, #E8547A, #C43360)',
            color: '#fff', border: 'none', borderRadius: '50px',
            padding: '14px 36px', fontWeight: 700, cursor: 'pointer',
            fontFamily: "'DM Sans', sans-serif", fontSize: 16,
          }}
        >
          Browse Menu
        </button>
      </Container>
    );
  }

  return (
    <Container maxWidth="lg" sx={{ py: 6 }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', mb: 4 }}>
        <Box>
          <Typography variant="h3" sx={{ fontWeight: 400 }}>Your Shopping Bag</Typography>
          <Typography variant="body2" color="text.secondary">
            You have {items.length} artisanal {items.length === 1 ? 'treat' : 'treats'} in your cart.
          </Typography>
        </Box>
        <Link to="/menu" style={{ textDecoration: 'none', color: '#E8547A', fontSize: 14, fontWeight: 600 }}>
          ← Continue Browsing
        </Link>
      </Box>

      <Grid container spacing={4}>
        {/* Cart Items */}
        <Grid item xs={12} md={8}>
          {items.map((item) => (
            <Box
              key={item.id}
              sx={{
                background: '#fff', borderRadius: '20px', p: 3, mb: 2,
                display: 'flex', gap: 3, boxShadow: '0 2px 16px rgba(0,0,0,0.05)',
                transition: 'box-shadow 0.2s',
                '&:hover': { boxShadow: '0 4px 24px rgba(0,0,0,0.08)' },
              }}
            >
              <img
                src={item.product.imageUrl}
                alt={item.product.name}
                style={{ width: 100, height: 100, borderRadius: '14px', objectFit: 'cover', flexShrink: 0 }}
              />
              <Box sx={{ flex: 1, minWidth: 0 }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                  <Box>
                    <Typography fontWeight={700} sx={{ mb: 0.5 }}>{item.product.name}</Typography>
                    <Typography variant="caption" color="text.secondary">
                      {item.product.category?.name}
                    </Typography>
                  </Box>
                  <Typography fontWeight={700} fontSize={18}>
                    ${(item.product.price * item.quantity).toFixed(2)}
                  </Typography>
                </Box>

                <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mt: 2 }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', border: '1.5px solid #F0EDED', borderRadius: '50px', overflow: 'hidden' }}>
                    <IconButton size="small" onClick={() => updateItem(item.id, item.quantity - 1)} sx={{ borderRadius: 0 }}>
                      <RemoveIcon sx={{ fontSize: 16 }} />
                    </IconButton>
                    <Typography sx={{ px: 2, fontWeight: 600 }}>{item.quantity}</Typography>
                    <IconButton size="small" onClick={() => updateItem(item.id, item.quantity + 1)} sx={{ borderRadius: 0 }}>
                      <AddIcon sx={{ fontSize: 16 }} />
                    </IconButton>
                  </Box>

                  <Box sx={{ display: 'flex', gap: 1 }}>
                    <button style={{ background: 'none', border: 'none', color: '#8A8A8A', cursor: 'pointer', fontSize: 13, display: 'flex', alignItems: 'center', gap: 4 }}>
                      <FavoriteBorderIcon sx={{ fontSize: 16 }} /> Save
                    </button>
                    <button
                      onClick={() => removeItem(item.id)}
                      style={{ background: 'none', border: 'none', color: '#8A8A8A', cursor: 'pointer', fontSize: 13, display: 'flex', alignItems: 'center', gap: 4 }}
                    >
                      <DeleteOutlineIcon sx={{ fontSize: 16 }} /> Remove
                    </button>
                  </Box>
                </Box>
              </Box>
            </Box>
          ))}

          {/* Free Delivery Banner */}
          {total() >= 50 && (
            <Box sx={{ background: '#FFF0F4', borderRadius: '16px', p: 2.5, display: 'flex', alignItems: 'center', gap: 2 }}>
              <LocalShippingOutlinedIcon sx={{ color: '#E8547A' }} />
              <Box>
                <Typography fontWeight={700} sx={{ color: '#E8547A', fontSize: 14 }}>Free Premium Delivery</Typography>
                <Typography variant="caption" color="text.secondary">
                  Congratulations! Your order qualifies for free white-glove delivery.
                </Typography>
              </Box>
            </Box>
          )}
        </Grid>

        {/* Order Summary */}
        <Grid item xs={12} md={4}>
          <Box sx={{ background: '#fff', borderRadius: '20px', p: 3, boxShadow: '0 2px 20px rgba(0,0,0,0.06)', position: 'sticky', top: 80 }}>
            <Typography variant="h6" fontWeight={700} sx={{ mb: 3 }}>Order Summary</Typography>

            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5, mb: 3 }}>
              <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                <Typography variant="body2" color="text.secondary">Subtotal</Typography>
                <Typography variant="body2">${total().toFixed(2)}</Typography>
              </Box>
              <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                <Typography variant="body2" color="text.secondary">Estimated Shipping</Typography>
                <Typography variant="body2" sx={{ color: shipping === 0 ? '#22c55e' : 'inherit', fontWeight: shipping === 0 ? 600 : 400 }}>
                  {shipping === 0 ? 'Free' : `$${shipping.toFixed(2)}`}
                </Typography>
              </Box>
              <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                <Typography variant="body2" color="text.secondary">Tax (8%)</Typography>
                <Typography variant="body2">${tax.toFixed(2)}</Typography>
              </Box>
            </Box>

            <Divider sx={{ mb: 2 }} />

            <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 3 }}>
              <Typography fontWeight={700} fontSize={16}>Total</Typography>
              <Typography fontWeight={700} fontSize={20} color="primary">${orderTotal.toFixed(2)}</Typography>
            </Box>

            {/* Promo code */}
            <Box sx={{ mb: 3 }}>
              <Typography variant="body2" fontWeight={600} sx={{ mb: 1.5 }}>Apply Promo Code</Typography>
              <Box sx={{ display: 'flex', gap: 1 }}>
                <TextField size="small" placeholder="e.g. SWEET10" sx={{ flex: 1 }} />
                <button style={{
                  background: 'transparent', color: '#E8547A',
                  border: '1.5px solid #E8547A', borderRadius: '50px',
                  padding: '8px 16px', fontWeight: 600, cursor: 'pointer',
                  fontFamily: "'DM Sans', sans-serif", fontSize: 13,
                }}>
                  Apply
                </button>
              </Box>
            </Box>

            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1, mb: 3 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <SecurityIcon sx={{ fontSize: 16, color: '#8A8A8A' }} />
                <Typography variant="caption" color="text.secondary">Secure Checkout Guaranteed</Typography>
              </Box>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <RecyclingIcon sx={{ fontSize: 16, color: '#8A8A8A' }} />
                <Typography variant="caption" color="text.secondary">Carbon Neutral Shipping Available</Typography>
              </Box>
            </Box>

            <button
              onClick={() => {
                if (!isAuthenticated) {
                  navigate('/login?redirect=/checkout');
                } else {
                  navigate('/checkout');
                }
              }}
              style={{
                width: '100%', padding: '16px',
                background: 'linear-gradient(135deg, #E8547A, #C43360)',
                color: '#fff', border: 'none', borderRadius: '50px',
                fontWeight: 700, fontSize: 15, cursor: 'pointer',
                fontFamily: "'DM Sans', sans-serif",
                boxShadow: '0 6px 20px rgba(232,84,122,0.35)',
              }}
            >
              Proceed to Checkout
            </button>
            <Typography variant="caption" color="text.secondary" sx={{ display: 'block', textAlign: 'center', mt: 1.5 }}>
              By proceeding, you agree to our{' '}
              <Link to="/" style={{ color: '#E8547A' }}>Terms of Service</Link>.
            </Typography>
          </Box>
        </Grid>
      </Grid>
    </Container>
  );
}
