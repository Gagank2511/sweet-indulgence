import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import {
  AppBar, Toolbar, Box, IconButton, Badge, Avatar,
  Menu, MenuItem, Drawer, List, ListItem, ListItemText,
  Divider, useMediaQuery, useTheme, Chip,
} from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import ShoppingBagOutlinedIcon from '@mui/icons-material/ShoppingBagOutlined';
import MenuIcon from '@mui/icons-material/Menu';
import CloseIcon from '@mui/icons-material/Close';
import DashboardIcon from '@mui/icons-material/Dashboard';
import { useAuthStore } from '../../store/authStore';
import { useCartStore } from '../../store/cartStore';

export default function Navbar() {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const navigate = useNavigate();
  const location = useLocation();

  const { user, isAuthenticated, logout } = useAuthStore();
  const { itemCount, openCart } = useCartStore();
  const isOwner = user?.role === 'owner';

  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { label: 'Home', path: '/' },
    { label: 'Menu', path: '/menu' },
    { label: 'Gifts', path: '/menu?category=seasonal' },
    { label: 'About', path: '/#about' },
  ];

  const isActive = (path: string) =>
    path === '/' ? location.pathname === '/' : location.pathname.startsWith(path.split('?')[0]);

  const handleClose = () => setAnchorEl(null);
  const handleLogout = () => { logout(); handleClose(); navigate('/'); };

  return (
    <AppBar
      position="sticky"
      elevation={0}
      sx={{
        background: 'rgba(255,255,255,0.96)',
        backdropFilter: 'blur(12px)',
        borderBottom: '1px solid #F0EDED',
        color: '#1A1A1A',
      }}
    >
      <Toolbar
        sx={{
          maxWidth: 1280, width: '100%', mx: 'auto',
          px: { xs: 2, md: 4 }, justifyContent: 'space-between',
        }}
      >
        {/* Logo */}
        <Link to="/" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: 8 }}>
          <Box sx={{
            width: 32, height: 32, borderRadius: '8px',
            background: 'linear-gradient(135deg,#E8547A,#C43360)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <span style={{ color: '#fff', fontSize: 16 }}>◇</span>
          </Box>
          <span style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 20, fontWeight: 600, color: '#E8547A' }}>
            Sweet Indulgence
          </span>
        </Link>

        {/* Desktop nav links */}
        {!isMobile && (
          <Box sx={{ display: 'flex', gap: 0.5 }}>
            {navLinks.map((link) => (
              <Link key={link.label} to={link.path} style={{
                textDecoration: 'none', padding: '8px 16px', borderRadius: '50px',
                fontSize: 14, fontWeight: isActive(link.path) ? 600 : 400,
                color: isActive(link.path) ? '#E8547A' : '#3D3D3D',
                background: isActive(link.path) ? '#FFF0F4' : 'transparent',
                transition: 'all 0.2s',
              }}>
                {link.label}
              </Link>
            ))}
          </Box>
        )}

        {/* Right side */}
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          {/* Search */}
          <IconButton sx={{ color: '#3D3D3D' }} onClick={() => navigate('/menu')}>
            <SearchIcon />
          </IconButton>

          {/* Cart — hidden for owners (they don't shop) */}
          {!isOwner && (
            <IconButton sx={{ color: '#3D3D3D' }} onClick={openCart}>
              <Badge
                badgeContent={itemCount()}
                color="primary"
                sx={{ '& .MuiBadge-badge': { background: '#E8547A', fontSize: 10 } }}
              >
                <ShoppingBagOutlinedIcon />
              </Badge>
            </IconButton>
          )}

          {isAuthenticated ? (
            <>
              {/* Owner shortcut badge */}
              {isOwner && !isMobile && (
                <Chip
                  icon={<DashboardIcon sx={{ fontSize: '16px !important' }} />}
                  label="Owner Portal"
                  onClick={() => navigate('/owner')}
                  sx={{
                    background: 'linear-gradient(135deg,#E8547A,#C43360)',
                    color: '#fff', fontWeight: 700, cursor: 'pointer',
                    '& .MuiChip-icon': { color: '#fff' },
                    '&:hover': { opacity: 0.9 },
                  }}
                />
              )}

              {/* Avatar menu */}
              <IconButton onClick={(e) => setAnchorEl(e.currentTarget)} sx={{ p: 0.5 }}>
                <Avatar
                  src={user?.avatar}
                  sx={{
                    width: 34, height: 34, fontSize: 14,
                    background: isOwner
                      ? 'linear-gradient(135deg,#E8547A,#C43360)'
                      : '#4A2C2A',
                    border: isOwner ? '2px solid #E8547A' : 'none',
                  }}
                >
                  {user?.name?.[0]?.toUpperCase()}
                </Avatar>
              </IconButton>

              <Menu
                anchorEl={anchorEl}
                open={Boolean(anchorEl)}
                onClose={handleClose}
                PaperProps={{
                  sx: {
                    borderRadius: '14px', mt: 1, minWidth: 200,
                    boxShadow: '0 8px 30px rgba(0,0,0,0.12)',
                  },
                }}
              >
                {/* Role label */}
                <Box sx={{ px: 2, py: 1.5, borderBottom: '1px solid #F0EDED' }}>
                  <Box sx={{ fontFamily: "'DM Sans', sans-serif", fontSize: 13, fontWeight: 700, color: '#1A1A1A' }}>
                    {user?.name}
                  </Box>
                  <Chip
                    label={isOwner ? '👑 Owner' : '🛍️ Customer'}
                    size="small"
                    sx={{
                      mt: 0.5, height: 20, fontSize: 11, fontWeight: 700,
                      background: isOwner ? '#FFF0F4' : '#F0F4FF',
                      color: isOwner ? '#E8547A' : '#6366F1',
                    }}
                  />
                </Box>

                {isOwner ? (
                  <MenuItem onClick={() => { navigate('/owner'); handleClose(); }}>
                    <DashboardIcon sx={{ fontSize: 16, mr: 1.5, color: '#E8547A' }} />
                    Owner Portal
                  </MenuItem>
                ) : (
                  <MenuItem onClick={() => { navigate('/dashboard'); handleClose(); }}>
                    My Account
                  </MenuItem>
                )}

                {!isOwner && (
                  <MenuItem onClick={() => { navigate('/dashboard'); handleClose(); }}>
                    My Orders
                  </MenuItem>
                )}

                <Divider />
                <MenuItem onClick={handleLogout} sx={{ color: '#E8547A', fontWeight: 600 }}>
                  Sign Out
                </MenuItem>
              </Menu>
            </>
          ) : (
            !isMobile && (
              <Link to="/login">
                <button style={{
                  background: 'linear-gradient(135deg,#E8547A,#C43360)',
                  color: '#fff', border: 'none', borderRadius: '50px',
                  padding: '8px 20px', fontSize: 14, fontWeight: 600,
                  cursor: 'pointer', fontFamily: "'DM Sans', sans-serif",
                }}>
                  Sign In
                </button>
              </Link>
            )
          )}

          {/* Mobile hamburger */}
          {isMobile && (
            <IconButton onClick={() => setMobileOpen(true)} sx={{ color: '#3D3D3D' }}>
              <MenuIcon />
            </IconButton>
          )}
        </Box>
      </Toolbar>

      {/* Mobile drawer */}
      <Drawer
        anchor="right"
        open={mobileOpen}
        onClose={() => setMobileOpen(false)}
        PaperProps={{ sx: { width: 280, p: 3 } }}
      >
        <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 3 }}>
          <span style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 20, color: '#E8547A', fontWeight: 600 }}>
            Menu
          </span>
          <IconButton onClick={() => setMobileOpen(false)}><CloseIcon /></IconButton>
        </Box>

        <List disablePadding>
          {navLinks.map((link) => (
            <ListItem key={link.label} disablePadding>
              <Link to={link.path} style={{ textDecoration: 'none', width: '100%' }}
                onClick={() => setMobileOpen(false)}>
                <ListItemText
                  primary={link.label}
                  primaryTypographyProps={{
                    sx: {
                      py: 1, fontWeight: isActive(link.path) ? 600 : 400,
                      color: isActive(link.path) ? '#E8547A' : '#3D3D3D',
                    },
                  }}
                />
              </Link>
            </ListItem>
          ))}
        </List>

        <Divider sx={{ my: 2 }} />

        {isAuthenticated ? (
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
            {isOwner ? (
              <button
                onClick={() => { navigate('/owner'); setMobileOpen(false); }}
                style={{
                  width: '100%', padding: '12px',
                  background: 'linear-gradient(135deg,#E8547A,#C43360)',
                  color: '#fff', border: 'none', borderRadius: '50px',
                  fontWeight: 600, cursor: 'pointer', fontFamily: "'DM Sans', sans-serif",
                }}
              >
                👑 Owner Portal
              </button>
            ) : (
              <button
                onClick={() => { navigate('/dashboard'); setMobileOpen(false); }}
                style={{
                  width: '100%', padding: '12px',
                  background: '#FAF8F6', color: '#1A1A1A',
                  border: '1px solid #F0EDED', borderRadius: '50px',
                  fontWeight: 600, cursor: 'pointer', fontFamily: "'DM Sans', sans-serif",
                }}
              >
                My Account
              </button>
            )}
            <button
              onClick={() => { logout(); setMobileOpen(false); }}
              style={{
                width: '100%', padding: '12px',
                background: 'transparent', color: '#E8547A',
                border: '1px solid #E8547A', borderRadius: '50px',
                fontWeight: 600, cursor: 'pointer', fontFamily: "'DM Sans', sans-serif",
              }}
            >
              Sign Out
            </button>
          </Box>
        ) : (
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
            <Link to="/login" onClick={() => setMobileOpen(false)}>
              <button style={{
                width: '100%', padding: '12px',
                background: 'linear-gradient(135deg,#E8547A,#C43360)',
                color: '#fff', border: 'none', borderRadius: '50px',
                fontWeight: 600, cursor: 'pointer', fontFamily: "'DM Sans', sans-serif",
              }}>
                Sign In
              </button>
            </Link>
            <Link to="/register" onClick={() => setMobileOpen(false)}>
              <button style={{
                width: '100%', padding: '12px',
                background: 'transparent', color: '#E8547A',
                border: '1px solid #E8547A', borderRadius: '50px',
                fontWeight: 600, cursor: 'pointer', fontFamily: "'DM Sans', sans-serif",
              }}>
                Create Account
              </button>
            </Link>
          </Box>
        )}
      </Drawer>
    </AppBar>
  );
}
