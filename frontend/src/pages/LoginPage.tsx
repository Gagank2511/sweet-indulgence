import React, { useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import {
  Box, Typography, TextField, Divider, Alert, CircularProgress, InputAdornment, IconButton,
} from '@mui/material';
import VisibilityIcon from '@mui/icons-material/Visibility';
import VisibilityOffIcon from '@mui/icons-material/VisibilityOff';
import EmailIcon from '@mui/icons-material/Email';
import LockIcon from '@mui/icons-material/Lock';
import { useAuthStore } from '../store/authStore';

interface FormData {
  email: string;
  password: string;
  keepSignedIn: boolean;
}

const donutImg = 'https://images.unsplash.com/photo-1551024601-bec78aea704b?w=800&q=80';

export default function LoginPage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const redirect = searchParams.get('redirect') || '/';
  const { login, isLoading } = useAuthStore();
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');

  const { register, handleSubmit, formState: { errors } } = useForm<FormData>();

  const onSubmit = async (data: FormData) => {
    setError('');
    try {
      await login(data.email, data.password);
      navigate(redirect);
    } catch (err: any) {
      setError(err.response?.data?.error || 'Invalid email or password');
    }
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
          <Typography variant="caption" sx={{ color: '#8A8A8A', letterSpacing: 2, textTransform: 'uppercase', fontSize: 10 }}>
            Artisanal Patisserie
          </Typography>
        </Link>
      </Box>

      {/* Main card */}
      <Box sx={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', p: 3 }}>
        <Box sx={{
          background: '#fff', borderRadius: '24px',
          overflow: 'hidden', maxWidth: 900, width: '100%',
          boxShadow: '0 8px 40px rgba(0,0,0,0.10)',
          display: 'flex',
        }}>
          {/* Left image panel */}
          <Box sx={{
            flex: 1, minHeight: 500, position: 'relative',
            display: { xs: 'none', md: 'block' },
          }}>
            <img src={donutImg} alt="Dessert" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            <Box sx={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(0,0,0,0.65) 0%, rgba(0,0,0,0.1) 60%)' }} />
            <Box sx={{ position: 'absolute', bottom: 40, left: 36, right: 36 }}>
              <Typography variant="h4" sx={{ color: '#fff', fontWeight: 500, lineHeight: 1.2 }}>
                Experience the Art of{' '}
                <span style={{ color: '#E8547A', fontStyle: 'italic' }}>Perfect</span> Sweets.
              </Typography>
              <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.75)', mt: 1.5, lineHeight: 1.7 }}>
                Log in to access your curated collection of artisanal desserts and exclusive offers.
              </Typography>
            </Box>
          </Box>

          {/* Right form panel */}
          <Box sx={{ flex: 1, p: { xs: 4, md: 5 }, display: 'flex', flexDirection: 'column', justifyContent: 'center', minWidth: { md: 400 } }}>
            <Typography variant="h4" fontWeight={700} sx={{ mb: 0.5 }}>Welcome Back</Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
              Please enter your details to sign in to your account.
            </Typography>

            {error && <Alert severity="error" sx={{ mb: 2, borderRadius: '12px' }}>{error}</Alert>}

            {/* Social buttons */}
            <Box sx={{ display: 'flex', gap: 1.5, mb: 3 }}>
              {['Google', 'Apple'].map((provider) => (
                <Box key={provider} sx={{
                  flex: 1, border: '1.5px solid #F0EDED', borderRadius: '12px',
                  py: 1.25, display: 'flex', alignItems: 'center', justifyContent: 'center',
                  gap: 1, cursor: 'pointer', transition: 'all 0.2s',
                  '&:hover': { borderColor: '#E8547A', background: '#FFF0F4' },
                }}>
                  <span>{provider === 'Google' ? '🔵' : '🍎'}</span>
                  <Typography variant="body2" fontWeight={600}>{provider}</Typography>
                </Box>
              ))}
            </Box>

            <Divider sx={{ mb: 3 }}>
              <Typography variant="caption" sx={{ color: '#8A8A8A', textTransform: 'uppercase', letterSpacing: 1 }}>
                or login with
              </Typography>
            </Divider>

            <Box component="form" onSubmit={handleSubmit(onSubmit)} sx={{ display: 'flex', flexDirection: 'column', gap: 2.5 }}>
              <Box>
                <Typography variant="caption" fontWeight={700} sx={{ textTransform: 'uppercase', letterSpacing: 0.5, mb: 1, display: 'block' }}>
                  Email Address
                </Typography>
                <TextField
                  fullWidth
                  placeholder="name@example.com"
                  type="email"
                  error={!!errors.email}
                  helperText={errors.email?.message}
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <EmailIcon sx={{ fontSize: 18, color: '#8A8A8A' }} />
                      </InputAdornment>
                    ),
                  }}
                  {...register('email', {
                    required: 'Email is required',
                    pattern: { value: /\S+@\S+\.\S+/, message: 'Invalid email address' },
                  })}
                />
              </Box>

              <Box>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                  <Typography variant="caption" fontWeight={700} sx={{ textTransform: 'uppercase', letterSpacing: 0.5 }}>
                    Password
                  </Typography>
                  <Link to="/forgot-password" style={{ textDecoration: 'none', color: '#E8547A', fontSize: 13, fontWeight: 600 }}>
                    Forgot Password?
                  </Link>
                </Box>
                <TextField
                  fullWidth
                  placeholder="••••••••"
                  type={showPassword ? 'text' : 'password'}
                  error={!!errors.password}
                  helperText={errors.password?.message}
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <LockIcon sx={{ fontSize: 18, color: '#8A8A8A' }} />
                      </InputAdornment>
                    ),
                    endAdornment: (
                      <InputAdornment position="end">
                        <IconButton size="small" onClick={() => setShowPassword(!showPassword)} edge="end">
                          {showPassword ? <VisibilityOffIcon fontSize="small" /> : <VisibilityIcon fontSize="small" />}
                        </IconButton>
                      </InputAdornment>
                    ),
                  }}
                  {...register('password', { required: 'Password is required', minLength: { value: 6, message: 'Minimum 6 characters' } })}
                />
              </Box>

              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <input type="checkbox" id="keep" {...register('keepSignedIn')} style={{ accentColor: '#E8547A' }} />
                <label htmlFor="keep" style={{ fontSize: 14, color: '#3D3D3D', cursor: 'pointer' }}>
                  Keep me signed in
                </label>
              </Box>

              <button
                type="submit"
                disabled={isLoading}
                style={{
                  width: '100%', padding: '14px',
                  background: isLoading ? '#ddd' : 'linear-gradient(135deg, #E8547A, #C43360)',
                  color: '#fff', border: 'none', borderRadius: '50px',
                  fontWeight: 700, fontSize: 16, cursor: isLoading ? 'not-allowed' : 'pointer',
                  fontFamily: "'DM Sans', sans-serif",
                  display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
                  boxShadow: isLoading ? 'none' : '0 6px 20px rgba(232,84,122,0.35)',
                  transition: 'all 0.2s',
                }}
              >
                {isLoading && <CircularProgress size={18} sx={{ color: '#fff' }} />}
                {isLoading ? 'Signing in...' : 'Sign In →'}
              </button>

              <Typography variant="body2" sx={{ textAlign: 'center', color: '#8A8A8A' }}>
                Don't have an account?{' '}
                <Link to="/register" style={{ textDecoration: 'none', color: '#E8547A', fontWeight: 700 }}>
                  Sign up for free
                </Link>
              </Typography>
            </Box>
          </Box>
        </Box>
      </Box>

      {/* Footer links */}
      <Box sx={{ p: 3, display: 'flex', justifyContent: 'center', gap: 4 }}>
        {['Privacy Policy', 'Terms of Service', 'Contact Support'].map((item) => (
          <Link key={item} to="/" style={{ textDecoration: 'none', color: '#8A8A8A', fontSize: 13 }}>
            {item}
          </Link>
        ))}
      </Box>
    </Box>
  );
}
