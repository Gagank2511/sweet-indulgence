import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import {
  Box, Typography, TextField, Divider, Alert, CircularProgress,
  InputAdornment, IconButton, LinearProgress,
} from '@mui/material';
import VisibilityIcon from '@mui/icons-material/Visibility';
import VisibilityOffIcon from '@mui/icons-material/VisibilityOff';
import PersonIcon from '@mui/icons-material/Person';
import EmailIcon from '@mui/icons-material/Email';
import LockIcon from '@mui/icons-material/Lock';
import CardGiftcardIcon from '@mui/icons-material/CardGiftcard';
import { useAuthStore } from '../store/authStore';

interface FormData {
  name: string;
  email: string;
  password: string;
  agreeTerms: boolean;
}

const chefImg = 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=800&q=80';

const getPasswordStrength = (password: string): { score: number; label: string; color: string } => {
  if (!password) return { score: 0, label: '', color: '#ddd' };
  let score = 0;
  if (password.length >= 8) score++;
  if (/[A-Z]/.test(password)) score++;
  if (/[0-9]/.test(password)) score++;
  if (/[^A-Za-z0-9]/.test(password)) score++;
  const map: Record<number, { label: string; color: string }> = {
    0: { label: 'Weak', color: '#ef4444' },
    1: { label: 'Weak', color: '#ef4444' },
    2: { label: 'Fair', color: '#F59E0B' },
    3: { label: 'Good', color: '#22c55e' },
    4: { label: 'Strong', color: '#16a34a' },
  };
  return { score: (score / 4) * 100, ...map[score] };
};

export default function RegisterPage() {
  const navigate = useNavigate();
  const { register: registerUser, isLoading } = useAuthStore();
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [password, setPassword] = useState('');

  const { register, handleSubmit, formState: { errors } } = useForm<FormData>();

  const strength = getPasswordStrength(password);

  const onSubmit = async (data: FormData) => {
    if (!data.agreeTerms) {
      setError('Please agree to the Terms of Service and Privacy Policy');
      return;
    }
    setError('');
    try {
      await registerUser(data.name, data.email, data.password);
      navigate('/');
    } catch (err: any) {
      setError(err.response?.data?.error || 'Registration failed. Please try again.');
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
        </Link>
      </Box>

      <Box sx={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', p: 3 }}>
        <Box sx={{
          background: '#fff', borderRadius: '24px',
          overflow: 'hidden', maxWidth: 920, width: '100%',
          boxShadow: '0 8px 40px rgba(0,0,0,0.10)',
          display: 'flex',
        }}>
          {/* Left image panel */}
          <Box sx={{ flex: 1, minHeight: 580, position: 'relative', display: { xs: 'none', md: 'block' } }}>
            <img src={chefImg} alt="Chef" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            <Box sx={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(74,44,42,0.85) 0%, rgba(0,0,0,0.1) 60%)' }} />
            <Box sx={{ position: 'absolute', bottom: 36, left: 36, right: 36 }}>
              <Typography variant="h4" sx={{ color: '#fff', fontWeight: 500, lineHeight: 1.25, mb: 1.5 }}>
                Where every bite tells a story.
              </Typography>
              <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.75)', lineHeight: 1.8, mb: 3 }}>
                Join our exclusive circle of dessert lovers and get first access to limited-edition seasonal releases.
              </Typography>
              {/* Loyalty badge */}
              <Box sx={{ background: 'rgba(255,255,255,0.12)', backdropFilter: 'blur(8px)', borderRadius: '14px', p: 2, display: 'flex', alignItems: 'center', gap: 1.5, border: '1px solid rgba(255,255,255,0.2)' }}>
                <Box sx={{ width: 36, height: 36, borderRadius: '50%', background: 'rgba(232,84,122,0.3)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <CardGiftcardIcon sx={{ color: '#E8547A', fontSize: 18 }} />
                </Box>
                <Box>
                  <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)', textTransform: 'uppercase', letterSpacing: 1, fontSize: 10 }}>
                    Loyalty Program
                  </Typography>
                  <Typography variant="body2" sx={{ color: '#fff', fontWeight: 600 }}>
                    Earn 50 points on signup
                  </Typography>
                </Box>
              </Box>
            </Box>
          </Box>

          {/* Right form */}
          <Box sx={{ flex: 1, p: { xs: 4, md: 5 }, display: 'flex', flexDirection: 'column', justifyContent: 'center', minWidth: { md: 420 } }}>
            <Typography variant="h4" fontWeight={700} sx={{ mb: 0.5 }}>Create Account</Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
              Begin your journey into a world of exquisite sweetness.
            </Typography>

            {error && <Alert severity="error" sx={{ mb: 2, borderRadius: '12px' }}>{error}</Alert>}

            {/* Social */}
            <Box sx={{ display: 'flex', gap: 1.5, mb: 3 }}>
              {['Google', 'Apple'].map((p) => (
                <Box key={p} sx={{ flex: 1, border: '1.5px solid #F0EDED', borderRadius: '12px', py: 1.25, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 1, cursor: 'pointer', '&:hover': { borderColor: '#E8547A', background: '#FFF0F4' }, transition: 'all 0.2s' }}>
                  <span>{p === 'Google' ? '🔵' : '🍎'}</span>
                  <Typography variant="body2" fontWeight={600}>{p}</Typography>
                </Box>
              ))}
            </Box>

            <Divider sx={{ mb: 3 }}>
              <Typography variant="caption" sx={{ color: '#8A8A8A', textTransform: 'uppercase', letterSpacing: 1 }}>or join with email</Typography>
            </Divider>

            <Box component="form" onSubmit={handleSubmit(onSubmit)} sx={{ display: 'flex', flexDirection: 'column', gap: 2.5 }}>
              <Box>
                <Typography variant="caption" fontWeight={700} sx={{ textTransform: 'uppercase', letterSpacing: 0.5, mb: 1, display: 'block' }}>
                  Full Name
                </Typography>
                <TextField
                  fullWidth placeholder="Evelyn Rose"
                  error={!!errors.name}
                  helperText={errors.name?.message}
                  InputProps={{
                    startAdornment: <InputAdornment position="start"><PersonIcon sx={{ fontSize: 18, color: '#8A8A8A' }} /></InputAdornment>,
                  }}
                  {...register('name', { required: 'Name is required', minLength: { value: 2, message: 'Name too short' } })}
                />
              </Box>

              <Box>
                <Typography variant="caption" fontWeight={700} sx={{ textTransform: 'uppercase', letterSpacing: 0.5, mb: 1, display: 'block' }}>
                  Email Address
                </Typography>
                <TextField
                  fullWidth placeholder="evelyn@example.com" type="email"
                  error={!!errors.email}
                  helperText={errors.email?.message}
                  InputProps={{
                    startAdornment: <InputAdornment position="start"><EmailIcon sx={{ fontSize: 18, color: '#8A8A8A' }} /></InputAdornment>,
                  }}
                  {...register('email', {
                    required: 'Email is required',
                    pattern: { value: /\S+@\S+\.\S+/, message: 'Invalid email' },
                  })}
                />
              </Box>

              <Box>
                <Typography variant="caption" fontWeight={700} sx={{ textTransform: 'uppercase', letterSpacing: 0.5, mb: 1, display: 'block' }}>
                  Create Password
                </Typography>
                <TextField
                  fullWidth placeholder="••••••••"
                  type={showPassword ? 'text' : 'password'}
                  error={!!errors.password}
                  helperText={errors.password?.message}
                  InputProps={{
                    startAdornment: <InputAdornment position="start"><LockIcon sx={{ fontSize: 18, color: '#8A8A8A' }} /></InputAdornment>,
                    endAdornment: (
                      <InputAdornment position="end">
                        <IconButton size="small" onClick={() => setShowPassword(!showPassword)} edge="end">
                          {showPassword ? <VisibilityOffIcon fontSize="small" /> : <VisibilityIcon fontSize="small" />}
                        </IconButton>
                      </InputAdornment>
                    ),
                  }}
                  {...register('password', {
                    required: 'Password is required',
                    minLength: { value: 8, message: 'Minimum 8 characters' },
                    onChange: (e) => setPassword(e.target.value),
                  })}
                />
                {/* Password strength */}
                {password && (
                  <Box sx={{ mt: 1 }}>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.5 }}>
                      <Typography variant="caption" sx={{ textTransform: 'uppercase', letterSpacing: 0.5, fontSize: 10, color: '#8A8A8A' }}>
                        Security Strength
                      </Typography>
                      <Typography variant="caption" sx={{ fontWeight: 700, color: strength.color, fontSize: 10 }}>
                        {strength.label}
                      </Typography>
                    </Box>
                    <LinearProgress
                      variant="determinate"
                      value={strength.score}
                      sx={{
                        height: 4, borderRadius: 2,
                        backgroundColor: '#F0EDED',
                        '& .MuiLinearProgress-bar': { backgroundColor: strength.color, borderRadius: 2 },
                      }}
                    />
                  </Box>
                )}
              </Box>

              <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 1 }}>
                <input type="checkbox" id="terms" {...register('agreeTerms')} style={{ accentColor: '#E8547A', marginTop: 3 }} />
                <label htmlFor="terms" style={{ fontSize: 13, color: '#3D3D3D', cursor: 'pointer', lineHeight: 1.6 }}>
                  I agree to the{' '}
                  <Link to="/" style={{ color: '#E8547A', fontWeight: 600 }}>Terms of Service</Link>
                  {' '}and{' '}
                  <Link to="/" style={{ color: '#E8547A', fontWeight: 600 }}>Privacy Policy</Link>.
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
                }}
              >
                {isLoading && <CircularProgress size={18} sx={{ color: '#fff' }} />}
                {isLoading ? 'Creating account...' : 'Start My Journey →'}
              </button>

              <Typography variant="body2" sx={{ textAlign: 'center', color: '#8A8A8A' }}>
                Already have an account?{' '}
                <Link to="/login" style={{ textDecoration: 'none', color: '#E8547A', fontWeight: 700 }}>
                  Sign In
                </Link>
              </Typography>
            </Box>
          </Box>
        </Box>
      </Box>

      <Box sx={{ p: 3, display: 'flex', justifyContent: 'center', gap: 4 }}>
        {['Privacy Policy', 'Terms of Service', 'Contact Support'].map((item) => (
          <Link key={item} to="/" style={{ textDecoration: 'none', color: '#8A8A8A', fontSize: 13 }}>{item}</Link>
        ))}
      </Box>
    </Box>
  );
}
