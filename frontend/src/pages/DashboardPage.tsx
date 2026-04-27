import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Box, Container, Grid, Typography, Avatar, Divider, Chip, List,
  ListItem, ListItemIcon, ListItemText, LinearProgress, Skeleton,
} from '@mui/material';
import ShoppingBagOutlinedIcon from '@mui/icons-material/ShoppingBagOutlined';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import CardGiftcardIcon from '@mui/icons-material/CardGiftcard';
import LocationOnOutlinedIcon from '@mui/icons-material/LocationOnOutlined';
import PersonOutlineIcon from '@mui/icons-material/PersonOutline';
import NotificationsNoneIcon from '@mui/icons-material/NotificationsNone';
import LogoutIcon from '@mui/icons-material/Logout';
import StarIcon from '@mui/icons-material/Star';
import EmailIcon from '@mui/icons-material/Email';
import { useAuthStore } from '../store/authStore';
import { orderService } from '../services/orderService';
import { Order } from '../types';

const statusColors: Record<string, { bg: string; color: string }> = {
  confirmed: { bg: '#F0FFF4', color: '#22c55e' },
  pending: { bg: '#FFFBF0', color: '#F59E0B' },
  delivered: { bg: '#F0FFF4', color: '#22c55e' },
  baking: { bg: '#FFF0F4', color: '#E8547A' },
};

export default function DashboardPage() {
  const navigate = useNavigate();
  const { user, logout } = useAuthStore();
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('orders');

  useEffect(() => {
    orderService.getOrders()
      .then(setOrders)
      .finally(() => setLoading(false));
  }, []);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const points = 1250;
  const nextTier = 1500;
  const progress = (points / nextTier) * 100;

  const navItems = [
    { id: 'orders', label: 'Order History', icon: <ShoppingBagOutlinedIcon /> },
    { id: 'wishlist', label: 'Wishlist', icon: <FavoriteBorderIcon /> },
    { id: 'rewards', label: 'Rewards & Points', icon: <CardGiftcardIcon /> },
    { id: 'addresses', label: 'Saved Addresses', icon: <LocationOnOutlinedIcon /> },
    { id: 'account', label: 'Account Details', icon: <PersonOutlineIcon /> },
    { id: 'notifications', label: 'Notifications', icon: <NotificationsNoneIcon /> },
  ];

  return (
    <Container maxWidth="lg" sx={{ py: 6 }}>
      <Grid container spacing={4}>
        {/* Sidebar */}
        <Grid item xs={12} md={3}>
          <Box sx={{ background: '#fff', borderRadius: '20px', p: 3, boxShadow: '0 2px 20px rgba(0,0,0,0.06)', mb: 3 }}>
            <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', mb: 3 }}>
              <Box sx={{ position: 'relative', mb: 1.5 }}>
                <Avatar
                  src={user?.avatar}
                  sx={{ width: 72, height: 72, background: 'linear-gradient(135deg,#E8547A,#C43360)', fontSize: 28 }}
                >
                  {user?.name?.[0]?.toUpperCase()}
                </Avatar>
                <Box sx={{ position: 'absolute', bottom: 2, right: 2, width: 14, height: 14, background: '#22c55e', borderRadius: '50%', border: '2px solid #fff' }} />
              </Box>
              <Typography fontWeight={700}>{user?.name}</Typography>
              <Typography variant="caption" color="text.secondary">
                Member since {new Date(user?.createdAt || Date.now()).toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
              </Typography>
              <button style={{ marginTop: 12, background: 'transparent', color: '#E8547A', border: '1px solid #E8547A', borderRadius: '50px', padding: '6px 20px', fontSize: 12, fontWeight: 600, cursor: 'pointer', fontFamily: "'DM Sans', sans-serif" }}>
                Edit Profile
              </button>
            </Box>

            <List disablePadding>
              {navItems.map((item) => (
                <ListItem
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  sx={{
                    borderRadius: '12px', mb: 0.5, cursor: 'pointer',
                    background: activeTab === item.id ? '#E8547A' : 'transparent',
                    color: activeTab === item.id ? '#fff' : '#3D3D3D',
                    '&:hover': { background: activeTab === item.id ? '#C43360' : '#FFF0F4', color: '#E8547A' },
                    transition: 'all 0.2s',
                  }}
                >
                  <ListItemIcon sx={{ color: 'inherit', minWidth: 38 }}>{item.icon}</ListItemIcon>
                  <ListItemText primary={item.label} primaryTypographyProps={{ fontSize: 14, fontWeight: activeTab === item.id ? 700 : 400 }} />
                </ListItem>
              ))}
            </List>

            <Divider sx={{ my: 2 }} />

            <ListItem onClick={handleLogout} sx={{ borderRadius: '12px', cursor: 'pointer', color: '#8A8A8A', '&:hover': { color: '#E8547A', background: '#FFF0F4' } }}>
              <ListItemIcon sx={{ color: 'inherit', minWidth: 38 }}><LogoutIcon /></ListItemIcon>
              <ListItemText primary="Sign Out" primaryTypographyProps={{ fontSize: 14 }} />
            </ListItem>
          </Box>
        </Grid>

        {/* Main Content */}
        <Grid item xs={12} md={9}>
          {/* Header */}
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 4 }}>
            <Box>
              <Typography variant="h3" fontWeight={400}>Welcome back, {user?.name?.split(' ')[0]}</Typography>
              <Typography color="text.secondary">Manage your sweet orders and profile preferences.</Typography>
            </Box>
            <Box sx={{ textAlign: 'right' }}>
              <Typography variant="caption" color="text.secondary" sx={{ textTransform: 'uppercase', letterSpacing: 1, fontSize: 10 }}>
                Last Login
              </Typography>
              <Typography variant="body2" fontWeight={600}>Today, 9:45 AM</Typography>
            </Box>
          </Box>

          {/* Loyalty Card */}
          <Box sx={{ background: '#FFF0F4', borderRadius: '20px', p: 3, mb: 4, position: 'relative', overflow: 'hidden' }}>
            <Box sx={{ position: 'absolute', right: 20, top: 20 }}>
              <StarIcon sx={{ color: '#E8547A', opacity: 0.2, fontSize: 80 }} />
            </Box>
            <Typography variant="caption" sx={{ color: '#E8547A', fontWeight: 700, textTransform: 'uppercase', letterSpacing: 1, fontSize: 10 }}>
              Member Gold Status
            </Typography>
            <Typography variant="h4" fontWeight={700} sx={{ my: 1 }}>
              {points.toLocaleString()} Sweet Points
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
              You're only {nextTier - points} points away from a free Macaron Gift Box!
            </Typography>
            <LinearProgress
              variant="determinate"
              value={progress}
              sx={{
                height: 8, borderRadius: 4, mb: 1.5,
                backgroundColor: 'rgba(232,84,122,0.15)',
                '& .MuiLinearProgress-bar': {
                  background: 'linear-gradient(90deg, #E8547A, #C43360)',
                  borderRadius: 4,
                },
              }}
            />
            <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
              <Typography variant="caption" color="text.secondary">Current Tier: <strong>SWEETHEART</strong></Typography>
              <Typography variant="caption" color="text.secondary">Next Goal: <strong>SUGAR ROYALTY</strong></Typography>
            </Box>
          </Box>

          {/* Orders */}
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
              <ShoppingBagOutlinedIcon sx={{ color: '#E8547A' }} />
              <Typography variant="h5" fontWeight={400}>Recent Orders</Typography>
            </Box>
            <button style={{ background: 'none', border: 'none', color: '#E8547A', fontWeight: 600, cursor: 'pointer', fontSize: 14, fontFamily: "'DM Sans', sans-serif" }}>
              View All Orders
            </button>
          </Box>

          {loading ? (
            Array.from({ length: 3 }).map((_, i) => (
              <Box key={i} sx={{ background: '#fff', borderRadius: '16px', p: 2.5, mb: 2 }}>
                <Skeleton width="40%" height={20} sx={{ mb: 1 }} />
                <Skeleton width="60%" height={16} />
              </Box>
            ))
          ) : orders.length === 0 ? (
            <Box sx={{ background: '#fff', borderRadius: '20px', p: 6, textAlign: 'center', boxShadow: '0 2px 16px rgba(0,0,0,0.05)' }}>
              <ShoppingBagOutlinedIcon sx={{ fontSize: 48, color: '#F5C0CD', mb: 2 }} />
              <Typography variant="h6" sx={{ fontFamily: "'Cormorant Garamond', serif", mb: 1 }}>No orders yet</Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>Start exploring our artisanal collection</Typography>
              <button onClick={() => navigate('/menu')} style={{ background: 'linear-gradient(135deg, #E8547A, #C43360)', color: '#fff', border: 'none', borderRadius: '50px', padding: '12px 28px', fontWeight: 600, cursor: 'pointer', fontFamily: "'DM Sans', sans-serif" }}>
                Shop Now
              </button>
            </Box>
          ) : (
            orders.map((order) => {
              const st = statusColors[order.status] || { bg: '#F0EDED', color: '#3D3D3D' };
              return (
                <Box
                  key={order.id}
                  sx={{
                    background: '#fff', borderRadius: '16px', p: 2.5, mb: 2,
                    display: 'flex', alignItems: 'center', gap: 2.5,
                    boxShadow: '0 2px 12px rgba(0,0,0,0.04)',
                    cursor: 'pointer', transition: 'box-shadow 0.2s',
                    '&:hover': { boxShadow: '0 4px 20px rgba(0,0,0,0.08)' },
                  }}
                >
                  <Box sx={{ display: 'flex' }}>
                    {order.items.slice(0, 2).map((item, i) => (
                      <Avatar
                        key={i}
                        src={item.product.imageUrl}
                        variant="rounded"
                        sx={{ width: 48, height: 48, borderRadius: '10px', ml: i > 0 ? -2 : 0, border: '2px solid #fff' }}
                      />
                    ))}
                  </Box>
                  <Box sx={{ flex: 1 }}>
                    <Typography fontWeight={700} sx={{ mb: 0.25 }}>Order #{order.orderNumber.split('-')[1]}</Typography>
                    <Typography variant="caption" color="text.secondary">
                      🕐 {new Date(order.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                    </Typography>
                  </Box>
                  <Box sx={{ textAlign: 'right' }}>
                    <Typography variant="caption" color="text.secondary" display="block">Total</Typography>
                    <Typography fontWeight={700}>${order.total.toFixed(2)}</Typography>
                  </Box>
                  <Chip
                    label={order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                    size="small"
                    sx={{ background: st.bg, color: st.color, fontWeight: 700, minWidth: 80 }}
                  />
                </Box>
              );
            })
          )}

          {/* Support Banner */}
          <Box sx={{ background: '#4A2C2A', borderRadius: '20px', p: 3, mt: 4, display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 3 }}>
            <Box>
              <Typography color="#fff" fontWeight={700} sx={{ mb: 0.5 }}>Need a hand with your order?</Typography>
              <Typography sx={{ color: 'rgba(255,255,255,0.7)', fontSize: 14 }}>
                Our pastry concierge is available 24/7 to ensure your sweet experience is perfect.
              </Typography>
            </Box>
            <button style={{
              background: 'transparent', color: '#fff',
              border: '1.5px solid rgba(255,255,255,0.4)',
              borderRadius: '50px', padding: '10px 20px',
              fontWeight: 600, cursor: 'pointer',
              fontFamily: "'DM Sans', sans-serif", whiteSpace: 'nowrap',
              display: 'flex', alignItems: 'center', gap: 8,
            }}>
              <EmailIcon sx={{ fontSize: 16 }} /> Contact Support
            </button>
          </Box>
        </Grid>
      </Grid>
    </Container>
  );
}
