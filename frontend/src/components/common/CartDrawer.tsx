import React from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Drawer, Box, Typography, IconButton, Divider,
  Avatar, CircularProgress,
} from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutline';
import AddIcon from '@mui/icons-material/Add';
import RemoveIcon from '@mui/icons-material/Remove';
import ShoppingBagOutlinedIcon from '@mui/icons-material/ShoppingBagOutlined';
import { useCartStore } from '../../store/cartStore';
import { useAuthStore } from '../../store/authStore';

export default function CartDrawer() {
  const navigate = useNavigate();
  const { items, isOpen, isLoading, closeCart, updateItem, removeItem, total } = useCartStore();
  const { isAuthenticated } = useAuthStore();

  const handleCheckout = () => {
    closeCart();
    if (!isAuthenticated) {
      navigate('/login?redirect=/checkout');
    } else {
      navigate('/checkout');
    }
  };

  const shipping = total() > 50 ? 0 : 5.99;
  const tax = total() * 0.08;
  const orderTotal = total() + shipping + tax;

  return (
    <Drawer
      anchor="right"
      open={isOpen}
      onClose={closeCart}
      PaperProps={{
        sx: {
          width: { xs: '100%', sm: 420 },
          display: 'flex', flexDirection: 'column',
          background: '#FAF8F6',
        },
      }}
    >
      {/* Header */}
      <Box sx={{ p: 3, display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: '#fff', borderBottom: '1px solid #F0EDED' }}>
        <Box>
          <Typography variant="h6" sx={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 600 }}>
            Your Shopping Bag
          </Typography>
          <Typography variant="caption" color="text.secondary">
            {items.length} artisanal {items.length === 1 ? 'treat' : 'treats'}
          </Typography>
        </Box>
        <IconButton onClick={closeCart}><CloseIcon /></IconButton>
      </Box>

      {/* Items */}
      <Box sx={{ flex: 1, overflowY: 'auto', p: 2 }}>
        {isLoading ? (
          <Box sx={{ display: 'flex', justifyContent: 'center', pt: 6 }}>
            <CircularProgress size={32} sx={{ color: '#E8547A' }} />
          </Box>
        ) : items.length === 0 ? (
          <Box sx={{ textAlign: 'center', pt: 8, px: 4 }}>
            <ShoppingBagOutlinedIcon sx={{ fontSize: 64, color: '#F5C0CD', mb: 2 }} />
            <Typography variant="h6" sx={{ fontFamily: "'Cormorant Garamond', serif", mb: 1 }}>
              Your bag is empty
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
              Discover our artisanal treats and fill it up!
            </Typography>
            <button
              onClick={() => { closeCart(); navigate('/menu'); }}
              style={{
                background: 'linear-gradient(135deg, #E8547A, #C43360)',
                color: '#fff', border: 'none', borderRadius: '50px',
                padding: '12px 28px', fontWeight: 600, cursor: 'pointer',
                fontFamily: "'DM Sans', sans-serif",
              }}
            >
              Browse Menu
            </button>
          </Box>
        ) : (
          items.map((item) => (
            <Box key={item.id}
              sx={{
                background: '#fff', borderRadius: '16px', p: 2, mb: 2,
                display: 'flex', gap: 2, boxShadow: '0 2px 12px rgba(0,0,0,0.04)',
              }}
            >
              <Avatar
                src={item.product.imageUrl}
                variant="rounded"
                sx={{ width: 72, height: 72, borderRadius: '12px' }}
              />
              <Box sx={{ flex: 1, minWidth: 0 }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                  <Typography variant="body2" fontWeight={600} noWrap sx={{ maxWidth: '70%' }}>
                    {item.product.name}
                  </Typography>
                  <IconButton size="small" onClick={() => removeItem(item.id)} sx={{ color: '#ccc', '&:hover': { color: '#E8547A' }, p: 0.5 }}>
                    <DeleteOutlineIcon fontSize="small" />
                  </IconButton>
                </Box>
                <Typography variant="caption" color="text.secondary">
                  ${item.product.price.toFixed(2)} each
                </Typography>
                <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mt: 1 }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, background: '#FAF8F6', borderRadius: '50px', border: '1px solid #F0EDED' }}>
                    <IconButton size="small" onClick={() => updateItem(item.id, item.quantity - 1)} sx={{ p: 0.5 }}>
                      <RemoveIcon sx={{ fontSize: 14 }} />
                    </IconButton>
                    <Typography variant="body2" sx={{ minWidth: 20, textAlign: 'center', fontWeight: 600 }}>
                      {item.quantity}
                    </Typography>
                    <IconButton size="small" onClick={() => updateItem(item.id, item.quantity + 1)} sx={{ p: 0.5 }}>
                      <AddIcon sx={{ fontSize: 14 }} />
                    </IconButton>
                  </Box>
                  <Typography variant="body2" fontWeight={700} color="primary">
                    ${(item.product.price * item.quantity).toFixed(2)}
                  </Typography>
                </Box>
              </Box>
            </Box>
          ))
        )}
      </Box>

      {/* Footer */}
      {items.length > 0 && (
        <Box sx={{ p: 3, background: '#fff', borderTop: '1px solid #F0EDED' }}>
          {total() > 50 && (
            <Box sx={{ background: '#FFF0F4', borderRadius: '12px', p: 1.5, mb: 2, textAlign: 'center' }}>
              <Typography variant="caption" sx={{ color: '#E8547A', fontWeight: 600 }}>
                🎉 Free Premium Delivery on your order!
              </Typography>
            </Box>
          )}
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1, mb: 2 }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
              <Typography variant="body2" color="text.secondary">Subtotal</Typography>
              <Typography variant="body2">${total().toFixed(2)}</Typography>
            </Box>
            <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
              <Typography variant="body2" color="text.secondary">Shipping</Typography>
              <Typography variant="body2" sx={{ color: shipping === 0 ? '#22c55e' : 'inherit' }}>
                {shipping === 0 ? 'Free' : `$${shipping.toFixed(2)}`}
              </Typography>
            </Box>
            <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
              <Typography variant="body2" color="text.secondary">Tax (8%)</Typography>
              <Typography variant="body2">${tax.toFixed(2)}</Typography>
            </Box>
            <Divider sx={{ my: 0.5 }} />
            <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
              <Typography fontWeight={700}>Total</Typography>
              <Typography fontWeight={700} color="primary">${orderTotal.toFixed(2)}</Typography>
            </Box>
          </Box>
          <button
            onClick={handleCheckout}
            style={{
              width: '100%', padding: '14px',
              background: 'linear-gradient(135deg, #E8547A, #C43360)',
              color: '#fff', border: 'none', borderRadius: '50px',
              fontWeight: 700, cursor: 'pointer', fontSize: 15,
              fontFamily: "'DM Sans', sans-serif",
              boxShadow: '0 4px 15px rgba(232,84,122,0.3)',
            }}
          >
            Proceed to Checkout
          </button>
          <Typography variant="caption" color="text.secondary" sx={{ display: 'block', textAlign: 'center', mt: 1 }}>
            🔒 Secure SSL Checkout
          </Typography>
        </Box>
      )}
    </Drawer>
  );
}
