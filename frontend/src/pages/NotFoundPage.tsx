import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Box, Container, Typography } from '@mui/material';

export default function NotFoundPage() {
  const navigate = useNavigate();
  return (
    <Container maxWidth="sm" sx={{ py: 16, textAlign: 'center' }}>
      <Typography sx={{ fontSize: 80, mb: 1 }}>🍰</Typography>
      <Typography variant="h2" sx={{ fontWeight: 400, mb: 1 }}>404</Typography>
      <Typography variant="h5" sx={{ fontFamily: "'Cormorant Garamond', serif", mb: 2 }}>
        Oops! This page doesn't exist.
      </Typography>
      <Typography color="text.secondary" sx={{ mb: 4 }}>
        Looks like this sweet got eaten already. Let's find you something delicious.
      </Typography>
      <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center' }}>
        <button
          onClick={() => navigate('/')}
          style={{
            background: 'linear-gradient(135deg, #E8547A, #C43360)',
            color: '#fff', border: 'none', borderRadius: '50px',
            padding: '12px 28px', fontWeight: 600, cursor: 'pointer',
            fontFamily: "'DM Sans', sans-serif",
          }}
        >
          Go Home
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
          Browse Menu
        </button>
      </Box>
    </Container>
  );
}
