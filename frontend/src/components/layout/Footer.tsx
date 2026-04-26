import React from 'react';
import { Link } from 'react-router-dom';
import { Box, Grid, Typography, TextField, Divider, IconButton } from '@mui/material';
import InstagramIcon from '@mui/icons-material/Instagram';
import FacebookIcon from '@mui/icons-material/Facebook';
import TwitterIcon from '@mui/icons-material/Twitter';

export default function Footer() {
  return (
    <Box
      component="footer"
      sx={{
        background: '#FAF8F6',
        borderTop: '1px solid #F0EDED',
        pt: 8, pb: 4, mt: 'auto',
      }}
    >
      <Box sx={{ maxWidth: 1280, mx: 'auto', px: { xs: 3, md: 6 } }}>
        <Grid container spacing={6}>
          {/* Brand */}
          <Grid item xs={12} md={3}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
              <Box sx={{ width: 28, height: 28, borderRadius: '6px', background: 'linear-gradient(135deg,#E8547A,#C43360)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <span style={{ color: '#fff', fontSize: 14 }}>◇</span>
              </Box>
              <span style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 18, fontWeight: 600, color: '#E8547A' }}>Sweet Indulgence</span>
            </Box>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 3, lineHeight: 1.8 }}>
              Crafting exquisite moments of sweetness with premium ingredients and artisanal passion.
            </Typography>
            <Box sx={{ display: 'flex', gap: 1 }}>
              {[InstagramIcon, FacebookIcon, TwitterIcon].map((Icon, i) => (
                <IconButton key={i} size="small" sx={{ color: '#8A8A8A', '&:hover': { color: '#E8547A' } }}>
                  <Icon fontSize="small" />
                </IconButton>
              ))}
            </Box>
          </Grid>

          {/* Discover */}
          <Grid item xs={6} md={2}>
            <Typography variant="subtitle2" fontWeight={700} sx={{ mb: 2, textTransform: 'uppercase', letterSpacing: 1, fontSize: 11 }}>
              Discover
            </Typography>
            {['The Full Menu', 'New Arrivals', 'Best Sellers', 'Gift Cards'].map((item) => (
              <Link key={item} to="/menu" style={{ display: 'block', textDecoration: 'none', color: '#8A8A8A', fontSize: 14, marginBottom: 10, transition: 'color 0.2s' }}
                onMouseEnter={(e) => (e.currentTarget.style.color = '#E8547A')}
                onMouseLeave={(e) => (e.currentTarget.style.color = '#8A8A8A')}>
                {item}
              </Link>
            ))}
          </Grid>

          {/* Services */}
          <Grid item xs={6} md={2}>
            <Typography variant="subtitle2" fontWeight={700} sx={{ mb: 2, textTransform: 'uppercase', letterSpacing: 1, fontSize: 11 }}>
              Services
            </Typography>
            {['Bespoke Cakes', 'Catering', 'Delivery Info', 'FAQ'].map((item) => (
              <Link key={item} to="/" style={{ display: 'block', textDecoration: 'none', color: '#8A8A8A', fontSize: 14, marginBottom: 10, transition: 'color 0.2s' }}
                onMouseEnter={(e) => (e.currentTarget.style.color = '#E8547A')}
                onMouseLeave={(e) => (e.currentTarget.style.color = '#8A8A8A')}>
                {item}
              </Link>
            ))}
          </Grid>

          {/* Newsletter */}
          <Grid item xs={12} md={4}>
            <Typography variant="subtitle2" fontWeight={700} sx={{ mb: 2, textTransform: 'uppercase', letterSpacing: 1, fontSize: 11 }}>
              Sweet Updates
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
              Join our newsletter for exclusive recipes and treats.
            </Typography>
            <Box sx={{ display: 'flex', gap: 1 }}>
              <TextField
                size="small"
                placeholder="Your email"
                sx={{
                  flex: 1,
                  '& .MuiOutlinedInput-root': {
                    borderRadius: '50px',
                    background: '#fff',
                    '& fieldset': { borderColor: '#E8547A' },
                  },
                }}
              />
              <button style={{
                background: 'linear-gradient(135deg, #E8547A, #C43360)',
                color: '#fff', border: 'none', borderRadius: '50px',
                padding: '8px 20px', fontWeight: 600, cursor: 'pointer',
                fontSize: 13, fontFamily: "'DM Sans', sans-serif", whiteSpace: 'nowrap',
              }}>
                Subscribe
              </button>
            </Box>
            <Typography variant="caption" color="text.secondary" sx={{ mt: 1, display: 'block' }}>
              By signing up, you agree to our Privacy Policy.
            </Typography>
          </Grid>
        </Grid>

        <Divider sx={{ my: 4, borderColor: '#F0EDED' }} />

        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 2 }}>
          <Typography variant="caption" color="text.secondary">
            © 2026 Sweet Indulgence. All rights reserved. Made with love for sweets.
          </Typography>
          <Box sx={{ display: 'flex', gap: 3 }}>
            {['Privacy Policy', 'Terms of Service', 'Contact Support'].map((item) => (
              <Link key={item} to="/" style={{ textDecoration: 'none', color: '#8A8A8A', fontSize: 12 }}>
                {item}
              </Link>
            ))}
          </Box>
        </Box>
      </Box>
    </Box>
  );
}
