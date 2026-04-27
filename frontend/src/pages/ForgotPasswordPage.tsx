import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { Box, Typography, TextField, Alert, InputAdornment } from '@mui/material';
import EmailIcon from '@mui/icons-material/Email';
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutline';

interface FormData {
  email: string;
}

export default function ForgotPasswordPage() {
  const [sent, setSent] = useState(false);
  const { register, handleSubmit, formState: { errors } } = useForm<FormData>();

  const onSubmit = async (_data: FormData) => {
    // NOTE: Password reset email functionality is not implemented in this
    // prototype version. The UI demonstrates the intended UX flow only.
    // Production implementation would require a mailer service (e.g. SendGrid)
    // and a backend /api/auth/forgot-password endpoint with token generation.
    setSent(true);
  };

  return (
    <Box sx={{ minHeight: '100vh', background: '#FAF8F6', display: 'flex', flexDirection: 'column' }}>
      {/* Logo */}
      <Box sx={{ p: 3, display: 'flex', justifyContent: 'center' }}>
        <Link to="/" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: 8 }}>
          <Box sx={{ width: 30, height: 30, borderRadius: '8px', background: 'linear-gradient(135deg,#E8547A,#C43360)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <span style={{ color: '#fff', fontSize: 14 }}>◇</span>
          </Box>
          <Typography sx={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 20, fontWeight: 600, color: '#E8547A' }}>
            Sweet Indulgence
          </Typography>
        </Link>
      </Box>

      <Box sx={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', p: 3 }}>
        <Box sx={{ background: '#fff', borderRadius: '24px', p: { xs: 4, md: 6 }, maxWidth: 460, width: '100%', boxShadow: '0 8px 40px rgba(0,0,0,0.10)', textAlign: 'center' }}>
          {/* Icon */}
          <Box sx={{ width: 64, height: 64, borderRadius: '50%', background: '#FFF0F4', display: 'flex', alignItems: 'center', justifyContent: 'center', mx: 'auto', mb: 3 }}>
            <Box sx={{ width: 32, height: 32, borderRadius: '8px', background: 'transparent', border: '2px solid #E8547A', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <span style={{ color: '#E8547A', fontSize: 16 }}>◇</span>
            </Box>
          </Box>

          {sent ? (
            <>
              <CheckCircleOutlineIcon sx={{ fontSize: 52, color: '#22c55e', mb: 2 }} />
              <Typography variant="h5" fontWeight={700} sx={{ mb: 1 }}>Check Your Email</Typography>
              <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.8, mb: 4 }}>
                We've sent a recovery link to your email address. Follow the instructions to reset your password and get back to your sweets.
              </Typography>
              <Link to="/login">
                <button style={{
                  width: '100%', padding: '14px',
                  background: 'linear-gradient(135deg, #E8547A, #C43360)',
                  color: '#fff', border: 'none', borderRadius: '50px',
                  fontWeight: 700, cursor: 'pointer', fontFamily: "'DM Sans', sans-serif",
                }}>
                  Back to Sign In
                </button>
              </Link>
            </>
          ) : (
            <>
              <Typography variant="h4" fontWeight={700} sx={{ mb: 1 }}>Lost Your Access?</Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 4, lineHeight: 1.8 }}>
                Enter your email address below and we'll send you a link to get back to your sweets.
              </Typography>

              <Box component="form" onSubmit={handleSubmit(onSubmit)} sx={{ textAlign: 'left' }}>
                <Typography variant="caption" fontWeight={700} sx={{ textTransform: 'uppercase', letterSpacing: 0.5, mb: 1, display: 'block' }}>
                  Email Address
                </Typography>
                <TextField
                  fullWidth
                  placeholder="hello@sweetindulgence.com"
                  type="email"
                  error={!!errors.email}
                  helperText={errors.email?.message}
                  sx={{ mb: 3 }}
                  InputProps={{
                    startAdornment: <InputAdornment position="start"><EmailIcon sx={{ fontSize: 18, color: '#8A8A8A' }} /></InputAdornment>,
                  }}
                  {...register('email', {
                    required: 'Email is required',
                    pattern: { value: /\S+@\S+\.\S+/, message: 'Invalid email address' },
                  })}
                />

                <Alert severity="info" sx={{ mb: 2, borderRadius: '12px', textAlign: 'left' }}>
                  Password reset by email is not yet implemented in this prototype.
                  Please contact the Sweet Indulgence support team directly to reset your password.
                </Alert>
                <button
                  type="submit"
                  disabled
                  style={{
                    width: '100%', padding: '14px',
                    background: '#ddd',
                    color: '#888', border: 'none', borderRadius: '50px',
                    fontWeight: 700, fontSize: 16, cursor: 'not-allowed',
                    fontFamily: "'DM Sans', sans-serif",
                    marginBottom: 16,
                  }}
                >
                  Send Recovery Link (Not yet available)
                </button>

                <Link to="/login" style={{ display: 'block', textAlign: 'center', textDecoration: 'none', color: '#3D3D3D', fontSize: 14, fontWeight: 600 }}>
                  ← Back to Sign In
                </Link>
              </Box>
            </>
          )}
        </Box>
      </Box>

      {/* Support */}
      <Box sx={{ pb: 4, textAlign: 'center' }}>
        <Typography variant="body2" color="text.secondary">
          Having trouble? Contact our{' '}
          <Link to="/" style={{ color: '#E8547A', fontWeight: 600, textDecoration: 'none' }}>
            Sweet Support Team
          </Link>{' '}
          for further assistance.
        </Typography>
      </Box>
    </Box>
  );
}
