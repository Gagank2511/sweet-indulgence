import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Box, Container, Typography, Grid, Divider, Avatar,
  CircularProgress
} from '@mui/material';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import CreditCardIcon from '@mui/icons-material/CreditCard';
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutline';
import SecurityIcon from '@mui/icons-material/Security';
import LocalShippingOutlinedIcon from '@mui/icons-material/LocalShippingOutlined';
import { userService } from '../services/userService';
import { orderService } from '../services/orderService';
import { Address } from '../types';
import { useCartStore } from '../store/cartStore';
import toast from 'react-hot-toast';

const steps = ['Address', 'Payment', 'Confirm'];

export default function CheckoutPage() {
  const navigate = useNavigate();
  const { items, total, clearCart } = useCartStore();
  const [addresses, setAddresses] = useState<Address[]>([]);
  const [selectedAddress, setSelectedAddress] = useState<number | null>(null);
  const [step, setStep] = useState(0);
  const [placing, setPlacing] = useState(false);
  const [, setOrderId] = useState<number | null>(null);

  // Pricing is calculated server-side to ensure a single source of truth.
  // We display an optimistic estimate locally, then confirm from the order response.
  const estimatedShipping = total() > 50 ? 0 : 5.99;
  const estimatedTax = parseFloat((total() * 0.08).toFixed(2));
  const estimatedTotal = parseFloat((total() + estimatedShipping + estimatedTax).toFixed(2));

  const [confirmedOrder, setConfirmedOrder] = useState<{
    shipping: number; tax: number; total: number;
  } | null>(null);

  const shipping = confirmedOrder?.shipping ?? estimatedShipping;
  const tax = confirmedOrder?.tax ?? estimatedTax;
  const orderTotal = confirmedOrder?.total ?? estimatedTotal;

  useEffect(() => {
    userService.getAddresses().then((addrs) => {
      setAddresses(addrs);
      const def = addrs.find((a) => a.isDefault);
      if (def) setSelectedAddress(def.id);
    });
  }, []);

  const handlePlaceOrder = async () => {
    setPlacing(true);
    try {
      const order = await orderService.createOrder(selectedAddress || undefined);
      setOrderId(order.id);
      // Use backend-confirmed totals as the single source of truth
      setConfirmedOrder({
        shipping: Number(order.shipping),
        tax: Number(order.tax),
        total: Number(order.total),
      });
      await clearCart();
      setStep(2);
    } catch (err: any) {
      toast.error(err.response?.data?.error || 'Failed to place order');
    } finally {
      setPlacing(false);
    }
  };

  if (step === 2) {
    return (
      <Container maxWidth="sm" sx={{ py: 12, textAlign: 'center' }}>
        <Box sx={{ background: '#FFF0F4', width: 80, height: 80, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', mx: 'auto', mb: 3 }}>
          <CheckCircleOutlineIcon sx={{ fontSize: 44, color: '#E8547A' }} />
        </Box>
        <Typography variant="h3" sx={{ fontWeight: 400, mb: 1.5 }}>Order Confirmed!</Typography>
        <Typography color="text.secondary" sx={{ mb: 4, lineHeight: 1.8 }}>
          Your artisanal treats are being lovingly prepared. You'll receive a confirmation email shortly.
        </Typography>
        <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center' }}>
          <button
            onClick={() => navigate('/dashboard')}
            style={{
              background: 'linear-gradient(135deg, #E8547A, #C43360)',
              color: '#fff', border: 'none', borderRadius: '50px',
              padding: '12px 28px', fontWeight: 600, cursor: 'pointer',
              fontFamily: "'DM Sans', sans-serif",
            }}
          >
            View Orders
          </button>
          <button
            onClick={() => navigate('/menu')}
            style={{
              background: 'transparent', color: '#E8547A',
              border: '1.5px solid #E8547A', borderRadius: '50px',
              padding: '12px 28px', fontWeight: 600, cursor: 'pointer',
              fontFamily: "'DM Sans', sans-serif",
            }}
          >
            Continue Shopping
          </button>
        </Box>
      </Container>
    );
  }

  return (
    <Container maxWidth="lg" sx={{ py: 6 }}>
      {/* Progress Steps */}
      <Box sx={{ display: 'flex', justifyContent: 'center', mb: 6 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0 }}>
          {steps.map((s, i) => (
            <React.Fragment key={s}>
              <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 1 }}>
                <Box sx={{
                  width: 44, height: 44, borderRadius: '50%',
                  background: i <= step ? '#E8547A' : '#F0EDED',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  border: i === step ? '3px solid #FFF0F4' : 'none',
                  boxShadow: i === step ? '0 0 0 3px #E8547A' : 'none',
                }}>
                  {i === 0 && <LocationOnIcon sx={{ fontSize: 20, color: i <= step ? '#fff' : '#8A8A8A' }} />}
                  {i === 1 && <CreditCardIcon sx={{ fontSize: 20, color: i <= step ? '#fff' : '#8A8A8A' }} />}
                  {i === 2 && <CheckCircleOutlineIcon sx={{ fontSize: 20, color: i <= step ? '#fff' : '#8A8A8A' }} />}
                </Box>
                <Typography variant="caption" sx={{ fontWeight: i === step ? 700 : 400, color: i === step ? '#E8547A' : '#8A8A8A', textTransform: 'uppercase', letterSpacing: 1, fontSize: 10 }}>
                  {s}
                </Typography>
              </Box>
              {i < steps.length - 1 && (
                <Box sx={{ width: 80, height: 2, background: i < step ? '#E8547A' : '#F0EDED', mx: 0.5, mb: 3.5 }} />
              )}
            </React.Fragment>
          ))}
        </Box>
      </Box>

      <Grid container spacing={4}>
        {/* Left: Address / Payment */}
        <Grid item xs={12} md={8}>
          {step === 0 && (
            <Box>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
                <Box>
                  <Typography variant="h4" fontWeight={400}>Delivery Address</Typography>
                  <Typography variant="body2" color="text.secondary">Where should we send your sweet treats?</Typography>
                </Box>
                <button style={{ background: 'transparent', color: '#E8547A', border: '1.5px solid #E8547A', borderRadius: '50px', padding: '8px 20px', fontWeight: 600, cursor: 'pointer', fontFamily: "'DM Sans', sans-serif", fontSize: 13 }}>
                  + Add New
                </button>
              </Box>

              <Grid container spacing={2} sx={{ mb: 3 }}>
                {addresses.map((addr) => (
                  <Grid item xs={12} sm={6} key={addr.id}>
                    <Box
                      onClick={() => setSelectedAddress(addr.id)}
                      sx={{
                        p: 3, border: `2px solid ${selectedAddress === addr.id ? '#E8547A' : '#F0EDED'}`,
                        borderRadius: '16px', cursor: 'pointer',
                        background: selectedAddress === addr.id ? '#FFF0F4' : '#fff',
                        transition: 'all 0.2s', position: 'relative',
                        '&:hover': { borderColor: '#E8547A' },
                      }}
                    >
                      {addr.isDefault && (
                        <Box sx={{ position: 'absolute', top: 12, left: 12, background: '#E8547A', color: '#fff', borderRadius: '50px', px: 1.5, py: 0.25 }}>
                          <Typography variant="caption" fontWeight={700} fontSize={10}>Default</Typography>
                        </Box>
                      )}
                      {selectedAddress === addr.id && (
                        <Box sx={{ position: 'absolute', top: 12, right: 12 }}>
                          <CheckCircleOutlineIcon sx={{ color: '#E8547A', fontSize: 20 }} />
                        </Box>
                      )}
                      <Typography variant="caption" sx={{ textTransform: 'uppercase', letterSpacing: 1, color: '#8A8A8A', fontSize: 10 }}>{addr.label}</Typography>
                      <Typography fontWeight={700} sx={{ mt: 2, mb: 0.5 }}>{addr.label}</Typography>
                      <Typography variant="body2" color="text.secondary">
                        {addr.street}, {addr.city}, {addr.state} {addr.zip}
                      </Typography>
                    </Box>
                  </Grid>
                ))}

                <Grid item xs={12} sm={6}>
                  <Box sx={{ p: 3, border: '2px dashed #F0EDED', borderRadius: '16px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%', minHeight: 120, cursor: 'pointer', '&:hover': { borderColor: '#E8547A', background: '#FFF0F4' } }}>
                    <Typography sx={{ fontSize: 28, color: '#ccc', mb: 1 }}>+</Typography>
                    <Typography variant="body2" color="text.secondary">Add another address</Typography>
                  </Box>
                </Grid>
              </Grid>

              <Box sx={{ background: '#FAF8F6', borderRadius: '14px', p: 2.5, display: 'flex', alignItems: 'flex-start', gap: 2 }}>
                <LocalShippingOutlinedIcon sx={{ color: '#E8547A', mt: 0.25 }} />
                <Box>
                  <Typography variant="body2" fontWeight={700}>Standard Shipping (Free)</Typography>
                  <Typography variant="caption" color="text.secondary">
                    Arrives in 2–4 business days. Your desserts are shipped in climate-controlled packaging.
                  </Typography>
                </Box>
              </Box>
            </Box>
          )}

          {step === 1 && (
            <Box>
              <Typography variant="h4" fontWeight={400} sx={{ mb: 3 }}>Payment Details</Typography>
              <Box sx={{ background: '#fff', borderRadius: '16px', p: 3, border: '1px solid #F0EDED' }}>
                <Typography fontWeight={600} sx={{ mb: 2.5 }}>Card Information</Typography>
                <Grid container spacing={2}>
                  <Grid item xs={12}>
                    <label style={{ fontSize: 12, fontWeight: 600, textTransform: 'uppercase', letterSpacing: 0.5, color: '#8A8A8A' }}>Card Number</label>
                    <input placeholder="1234 5678 9012 3456" style={{ width: '100%', padding: '12px 16px', marginTop: 6, border: '1.5px solid #F0EDED', borderRadius: '12px', fontFamily: "'DM Sans', sans-serif", fontSize: 15, outline: 'none' }} />
                  </Grid>
                  <Grid item xs={8}>
                    <label style={{ fontSize: 12, fontWeight: 600, textTransform: 'uppercase', letterSpacing: 0.5, color: '#8A8A8A' }}>Expiry Date</label>
                    <input placeholder="MM / YY" style={{ width: '100%', padding: '12px 16px', marginTop: 6, border: '1.5px solid #F0EDED', borderRadius: '12px', fontFamily: "'DM Sans', sans-serif", fontSize: 15, outline: 'none' }} />
                  </Grid>
                  <Grid item xs={4}>
                    <label style={{ fontSize: 12, fontWeight: 600, textTransform: 'uppercase', letterSpacing: 0.5, color: '#8A8A8A' }}>CVV</label>
                    <input placeholder="•••" style={{ width: '100%', padding: '12px 16px', marginTop: 6, border: '1.5px solid #F0EDED', borderRadius: '12px', fontFamily: "'DM Sans', sans-serif", fontSize: 15, outline: 'none' }} />
                  </Grid>
                  <Grid item xs={12}>
                    <label style={{ fontSize: 12, fontWeight: 600, textTransform: 'uppercase', letterSpacing: 0.5, color: '#8A8A8A' }}>Cardholder Name</label>
                    <input placeholder="Name on card" style={{ width: '100%', padding: '12px 16px', marginTop: 6, border: '1.5px solid #F0EDED', borderRadius: '12px', fontFamily: "'DM Sans', sans-serif", fontSize: 15, outline: 'none' }} />
                  </Grid>
                </Grid>
              </Box>
            </Box>
          )}
        </Grid>

        {/* Right: Order Summary */}
        <Grid item xs={12} md={4}>
          <Box sx={{ background: '#fff', borderRadius: '20px', p: 3, boxShadow: '0 2px 20px rgba(0,0,0,0.06)', position: 'sticky', top: 80 }}>
            <Typography fontWeight={700} sx={{ mb: 3 }}>Order Summary</Typography>

            {items.slice(0, 3).map((item) => (
              <Box key={item.id} sx={{ display: 'flex', gap: 2, mb: 2, alignItems: 'center' }}>
                <Avatar src={item.product.imageUrl} variant="rounded" sx={{ width: 52, height: 52, borderRadius: '10px' }} />
                <Box sx={{ flex: 1 }}>
                  <Typography variant="body2" fontWeight={600} noWrap>{item.product.name}</Typography>
                  <Typography variant="caption" color="text.secondary">Qty: {item.quantity}</Typography>
                </Box>
                <Typography variant="body2" fontWeight={700}>${(item.product.price * item.quantity).toFixed(2)}</Typography>
              </Box>
            ))}

            <Divider sx={{ my: 2 }} />

            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1, mb: 3 }}>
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
                <Typography variant="body2" color="text.secondary">Tax</Typography>
                <Typography variant="body2">${tax.toFixed(2)}</Typography>
              </Box>
              <Divider sx={{ my: 0.5 }} />
              <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                <Typography fontWeight={700}>Total</Typography>
                <Typography fontWeight={700} color="primary" fontSize={18}>${orderTotal.toFixed(2)}</Typography>
              </Box>
            </Box>

            {step === 0 && (
              <button
                onClick={() => setStep(1)}
                disabled={!selectedAddress}
                style={{
                  width: '100%', padding: '14px',
                  background: selectedAddress ? 'linear-gradient(135deg, #E8547A, #C43360)' : '#ddd',
                  color: '#fff', border: 'none', borderRadius: '50px',
                  fontWeight: 700, cursor: selectedAddress ? 'pointer' : 'not-allowed',
                  fontFamily: "'DM Sans', sans-serif", fontSize: 15,
                }}
              >
                Continue to Payment
              </button>
            )}

            {step === 1 && (
              <button
                onClick={handlePlaceOrder}
                disabled={placing}
                style={{
                  width: '100%', padding: '14px',
                  background: placing ? '#ddd' : 'linear-gradient(135deg, #E8547A, #C43360)',
                  color: '#fff', border: 'none', borderRadius: '50px',
                  fontWeight: 700, cursor: placing ? 'not-allowed' : 'pointer',
                  fontFamily: "'DM Sans', sans-serif", fontSize: 15,
                  display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
                }}
              >
                {placing && <CircularProgress size={16} sx={{ color: '#fff' }} />}
                {placing ? 'Placing Order...' : 'Place Order'}
              </button>
            )}

            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 1, mt: 2 }}>
              <SecurityIcon sx={{ fontSize: 16, color: '#8A8A8A' }} />
              <Typography variant="caption" color="text.secondary">Secure SSL Checkout</Typography>
            </Box>
          </Box>
        </Grid>
      </Grid>
    </Container>
  );
}
