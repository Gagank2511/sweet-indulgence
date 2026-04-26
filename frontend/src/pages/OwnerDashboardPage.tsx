import React, { useEffect, useState, useCallback } from 'react';
import {
  Box, Grid, Typography, Avatar, Chip,
  TextField, MenuItem, Select, FormControl, InputLabel,
  Dialog, DialogTitle, DialogContent, DialogActions,
  Table, TableHead, TableBody, TableRow, TableCell,
  TableContainer, Skeleton, LinearProgress, IconButton,
  InputAdornment, Tooltip,
} from '@mui/material';
import DashboardIcon from '@mui/icons-material/Dashboard';
import RestaurantMenuIcon from '@mui/icons-material/RestaurantMenu';
import ShoppingBagOutlinedIcon from '@mui/icons-material/ShoppingBagOutlined';
import PeopleOutlineIcon from '@mui/icons-material/PeopleOutline';
import AddCircleOutlineIcon from '@mui/icons-material/AddCircleOutline';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import SearchIcon from '@mui/icons-material/Search';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import InventoryIcon from '@mui/icons-material/Inventory';
import CloseIcon from '@mui/icons-material/Close';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import LogoutIcon from '@mui/icons-material/Logout';
import { ownerService, ProductPayload } from '../services/ownerService';
import { productService } from '../services/productService';
import { DashboardStats, Product, Category, Order } from '../types';
import { useAuthStore } from '../store/authStore';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';

// ─── Stat Card ───────────────────────────────────────────────────────────────

function StatCard({ label, value, icon, color, sub }: {
  label: string; value: string | number; icon: React.ReactNode; color: string; sub?: string;
}) {
  return (
    <Box sx={{ background: '#fff', borderRadius: '20px', p: 3, boxShadow: '0 2px 16px rgba(0,0,0,0.05)' }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <Box>
          <Typography variant="caption" sx={{ color: '#8A8A8A', textTransform: 'uppercase', letterSpacing: 1, fontSize: 11 }}>
            {label}
          </Typography>
          <Typography variant="h4" sx={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 600, mt: 0.5 }}>
            {value}
          </Typography>
          {sub && <Typography variant="caption" sx={{ color: '#22c55e', fontWeight: 600 }}>{sub}</Typography>}
        </Box>
        <Box sx={{ width: 48, height: 48, borderRadius: '14px', background: color, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff' }}>
          {icon}
        </Box>
      </Box>
    </Box>
  );
}

// ─── Status badge colours ────────────────────────────────────────────────────

const STATUS_COLORS: Record<string, { bg: string; color: string }> = {
  pending: { bg: '#FFFBF0', color: '#F59E0B' },
  confirmed: { bg: '#EFF6FF', color: '#3B82F6' },
  baking: { bg: '#FFF0F4', color: '#E8547A' },
  dispatched: { bg: '#F0F9FF', color: '#0EA5E9' },
  delivered: { bg: '#F0FFF4', color: '#22c55e' },
  cancelled: { bg: '#FFF1F1', color: '#EF4444' },
};

// ─── Empty product form ───────────────────────────────────────────────────────

const EMPTY_FORM: ProductPayload & { id?: number } = {
  name: '', description: '', price: 0, imageUrl: '',
  categoryId: 0, stock: 100, badge: '', ingredients: '', allergens: '',
  isOrganic: false, isGlutenFree: false, isArtisan: true,
  isPopular: false, isNew: false, isBestseller: false, isActive: true,
};

// ─── Main Component ──────────────────────────────────────────────────────────

export default function OwnerDashboardPage() {
  const navigate = useNavigate();
  const { user, logout } = useAuthStore();

  const [activeTab, setActiveTab] = useState(0);
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [customers, setCustomers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  // Product dialog
  const [productDialog, setProductDialog] = useState(false);
  const [editingProduct, setEditingProduct] = useState<(ProductPayload & { id?: number }) | null>(null);
  const [saving, setSaving] = useState(false);

  // Search / filter
  const [productSearch, setProductSearch] = useState('');
  const [orderStatusFilter, setOrderStatusFilter] = useState('');

  // ── Fetch helpers ──────────────────────────────────────────────────────────

  const fetchStats = useCallback(async () => {
    const data = await ownerService.getDashboardStats();
    setStats(data);
  }, []);

  const fetchProducts = useCallback(async () => {
    const data = await ownerService.getProducts({ search: productSearch });
    setProducts(data.products);
  }, [productSearch]);

  const fetchOrders = useCallback(async () => {
    const data = await ownerService.getOrders({ status: orderStatusFilter || undefined });
    setOrders(data.orders);
  }, [orderStatusFilter]);

  const fetchCustomers = useCallback(async () => {
    const data = await ownerService.getCustomers();
    setCustomers(data.customers);
  }, []);

  useEffect(() => {
    productService.getCategories().then(setCategories);
  }, []);

  useEffect(() => {
    setLoading(true);
    Promise.all([fetchStats(), fetchProducts(), fetchOrders(), fetchCustomers()])
      .finally(() => setLoading(false));
  }, [fetchStats, fetchProducts, fetchOrders, fetchCustomers]);

  // ── Product CRUD ───────────────────────────────────────────────────────────

  const openCreate = () => { setEditingProduct({ ...EMPTY_FORM }); setProductDialog(true); };

  const openEdit = (p: Product) => {
    setEditingProduct({
      id: p.id, name: p.name, description: p.description, price: p.price,
      imageUrl: p.imageUrl, categoryId: p.categoryId, stock: p.stock,
      badge: p.badge || '', ingredients: p.ingredients || '', allergens: p.allergens || '',
      isOrganic: p.isOrganic, isGlutenFree: p.isGlutenFree, isArtisan: p.isArtisan,
      isPopular: p.isPopular, isNew: p.isNew, isBestseller: p.isBestseller,
      isActive: (p as any).isActive !== false,
    });
    setProductDialog(true);
  };

  const handleSaveProduct = async () => {
    if (!editingProduct) return;
    const { id, ...payload } = editingProduct;
    if (!payload.name || !payload.description || !payload.price || !payload.imageUrl || !payload.categoryId) {
      toast.error('Please fill in all required fields');
      return;
    }
    setSaving(true);
    try {
      if (id) {
        await ownerService.updateProduct(id, payload);
        toast.success('Product updated!');
      } else {
        await ownerService.createProduct(payload);
        toast.success('Product created!');
      }
      setProductDialog(false);
      fetchProducts();
      fetchStats();
    } catch (err: any) {
      toast.error(err.response?.data?.error || 'Failed to save product');
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteProduct = async (id: number) => {
    if (!window.confirm('Deactivate this product? It will be hidden from the menu.')) return;
    try {
      await ownerService.deleteProduct(id);
      toast.success('Product deactivated');
      fetchProducts();
      fetchStats();
    } catch {
      toast.error('Failed to deactivate product');
    }
  };

  const handleOrderStatus = async (orderId: number, status: string) => {
    try {
      await ownerService.updateOrderStatus(orderId, status);
      toast.success('Order status updated');
      fetchOrders();
      fetchStats();
    } catch {
      toast.error('Failed to update status');
    }
  };

  // ── Sidebar nav ────────────────────────────────────────────────────────────

  const navItems = [
    { label: 'Overview', icon: <DashboardIcon /> },
    { label: 'Menu Management', icon: <RestaurantMenuIcon /> },
    { label: 'Orders', icon: <ShoppingBagOutlinedIcon /> },
    { label: 'Customers', icon: <PeopleOutlineIcon /> },
  ];

  return (
    <Box sx={{ minHeight: '100vh', background: '#FAF8F6', display: 'flex' }}>
      {/* ── Sidebar ── */}
      <Box sx={{
        width: 260, background: '#1A1A1A', color: '#fff',
        display: 'flex', flexDirection: 'column', flexShrink: 0,
        position: 'sticky', top: 0, height: '100vh', overflowY: 'auto',
      }}>
        {/* Brand */}
        <Box sx={{ p: 3, borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 0.5 }}>
            <Box sx={{ width: 32, height: 32, borderRadius: '8px', background: 'linear-gradient(135deg,#E8547A,#C43360)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <span style={{ color: '#fff', fontSize: 14 }}>◇</span>
            </Box>
            <Box>
              <Typography sx={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 16, fontWeight: 600, color: '#E8547A', lineHeight: 1 }}>
                Sweet Indulgence
              </Typography>
              <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.4)', fontSize: 10, textTransform: 'uppercase', letterSpacing: 1 }}>
                Owner Portal
              </Typography>
            </Box>
          </Box>
        </Box>

        {/* User */}
        <Box sx={{ p: 3, borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
            <Avatar sx={{ width: 40, height: 40, background: 'linear-gradient(135deg,#E8547A,#C43360)', fontSize: 16 }}>
              {user?.name?.[0]?.toUpperCase()}
            </Avatar>
            <Box>
              <Typography variant="body2" fontWeight={700} sx={{ color: '#fff' }}>{user?.name}</Typography>
              <Chip label="Owner" size="small" sx={{ background: '#E8547A22', color: '#E8547A', fontSize: 10, height: 18, fontWeight: 700 }} />
            </Box>
          </Box>
        </Box>

        {/* Nav */}
        <Box sx={{ flex: 1, py: 2 }}>
          {navItems.map((item, i) => (
            <Box
              key={item.label}
              onClick={() => setActiveTab(i)}
              sx={{
                display: 'flex', alignItems: 'center', gap: 1.5,
                px: 3, py: 1.75, mx: 1.5, mb: 0.5, borderRadius: '12px',
                cursor: 'pointer', transition: 'all 0.2s',
                background: activeTab === i ? 'rgba(232,84,122,0.15)' : 'transparent',
                color: activeTab === i ? '#E8547A' : 'rgba(255,255,255,0.6)',
                '&:hover': { background: 'rgba(255,255,255,0.06)', color: '#fff' },
              }}
            >
              {item.icon}
              <Typography variant="body2" fontWeight={activeTab === i ? 700 : 400}>{item.label}</Typography>
            </Box>
          ))}
        </Box>

        {/* Bottom actions */}
        <Box sx={{ p: 2, borderTop: '1px solid rgba(255,255,255,0.08)', display: 'flex', flexDirection: 'column', gap: 1 }}>
          <Box onClick={() => navigate('/')} sx={{ display: 'flex', alignItems: 'center', gap: 1.5, px: 2, py: 1.25, borderRadius: '10px', cursor: 'pointer', color: 'rgba(255,255,255,0.5)', '&:hover': { color: '#fff', background: 'rgba(255,255,255,0.06)' } }}>
            <Typography variant="caption">← View Store</Typography>
          </Box>
          <Box onClick={() => { logout(); navigate('/'); }} sx={{ display: 'flex', alignItems: 'center', gap: 1.5, px: 2, py: 1.25, borderRadius: '10px', cursor: 'pointer', color: 'rgba(255,255,255,0.5)', '&:hover': { color: '#E8547A', background: 'rgba(232,84,122,0.08)' } }}>
            <LogoutIcon sx={{ fontSize: 16 }} />
            <Typography variant="caption">Sign Out</Typography>
          </Box>
        </Box>
      </Box>

      {/* ── Main content ── */}
      <Box sx={{ flex: 1, p: 4, overflowY: 'auto' }}>

        {/* ══ TAB 0: Overview ══════════════════════════════════════════════════ */}
        {activeTab === 0 && (
          <Box>
            <Typography variant="h4" sx={{ fontWeight: 400, mb: 0.5 }}>Good day, {user?.name?.split(' ')[0]} 👑</Typography>
            <Typography color="text.secondary" sx={{ mb: 4 }}>Here's what's happening at your patisserie today.</Typography>

            {/* Stats */}
            <Grid container spacing={3} sx={{ mb: 5 }}>
              {loading ? Array.from({ length: 4 }).map((_, i) => (
                <Grid item xs={12} sm={6} lg={3} key={i}>
                  <Skeleton variant="rectangular" height={110} sx={{ borderRadius: '20px' }} />
                </Grid>
              )) : stats && (<>
                <Grid item xs={12} sm={6} lg={3}>
                  <StatCard label="Total Revenue" value={`$${stats.stats.totalRevenue.toFixed(0)}`} icon={<TrendingUpIcon />} color="linear-gradient(135deg,#E8547A,#C43360)" sub="All time" />
                </Grid>
                <Grid item xs={12} sm={6} lg={3}>
                  <StatCard label="Total Orders" value={stats.stats.totalOrders} icon={<ShoppingBagOutlinedIcon />} color="linear-gradient(135deg,#4A2C2A,#7C3D38)" />
                </Grid>
                <Grid item xs={12} sm={6} lg={3}>
                  <StatCard label="Active Products" value={stats.stats.totalProducts} icon={<InventoryIcon />} color="linear-gradient(135deg,#C9A84C,#A8862A)" />
                </Grid>
                <Grid item xs={12} sm={6} lg={3}>
                  <StatCard label="Customers" value={stats.stats.totalCustomers} icon={<PeopleOutlineIcon />} color="linear-gradient(135deg,#6366F1,#4F46E5)" />
                </Grid>
              </>)}
            </Grid>

            <Grid container spacing={3}>
              {/* Recent Orders */}
              <Grid item xs={12} lg={8}>
                <Box sx={{ background: '#fff', borderRadius: '20px', p: 3, boxShadow: '0 2px 16px rgba(0,0,0,0.05)' }}>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 3 }}>
                    <Typography fontWeight={700}>Recent Orders</Typography>
                    <button onClick={() => setActiveTab(2)} style={{ background: 'none', border: 'none', color: '#E8547A', fontWeight: 600, cursor: 'pointer', fontSize: 13, fontFamily: "'DM Sans', sans-serif" }}>View all →</button>
                  </Box>
                  {loading ? <Skeleton variant="rectangular" height={200} /> : (
                    <TableContainer>
                      <Table size="small">
                        <TableHead>
                          <TableRow>
                            <TableCell sx={{ fontWeight: 700, fontSize: 11, textTransform: 'uppercase', letterSpacing: 0.5, color: '#8A8A8A', border: 'none' }}>Order</TableCell>
                            <TableCell sx={{ fontWeight: 700, fontSize: 11, textTransform: 'uppercase', letterSpacing: 0.5, color: '#8A8A8A', border: 'none' }}>Customer</TableCell>
                            <TableCell sx={{ fontWeight: 700, fontSize: 11, textTransform: 'uppercase', letterSpacing: 0.5, color: '#8A8A8A', border: 'none' }}>Total</TableCell>
                            <TableCell sx={{ fontWeight: 700, fontSize: 11, textTransform: 'uppercase', letterSpacing: 0.5, color: '#8A8A8A', border: 'none' }}>Status</TableCell>
                          </TableRow>
                        </TableHead>
                        <TableBody>
                          {(stats?.recentOrders || []).map((order: any) => {
                            const sc = STATUS_COLORS[order.status] || { bg: '#F0EDED', color: '#3D3D3D' };
                            return (
                              <TableRow key={order.id} sx={{ '&:last-child td': { border: 0 } }}>
                                <TableCell sx={{ border: 'none', py: 1.5 }}>
                                  <Typography variant="body2" fontWeight={600}>#{order.orderNumber?.split('-')[1]}</Typography>
                                  <Typography variant="caption" color="text.secondary">{new Date(order.createdAt).toLocaleDateString()}</Typography>
                                </TableCell>
                                <TableCell sx={{ border: 'none' }}>
                                  <Typography variant="body2">{order.user?.name}</Typography>
                                </TableCell>
                                <TableCell sx={{ border: 'none' }}>
                                  <Typography variant="body2" fontWeight={600}>${order.total?.toFixed(2)}</Typography>
                                </TableCell>
                                <TableCell sx={{ border: 'none' }}>
                                  <Chip label={order.status} size="small" sx={{ background: sc.bg, color: sc.color, fontWeight: 700, fontSize: 11 }} />
                                </TableCell>
                              </TableRow>
                            );
                          })}
                        </TableBody>
                      </Table>
                    </TableContainer>
                  )}
                </Box>
              </Grid>

              {/* Low Stock */}
              <Grid item xs={12} lg={4}>
                <Box sx={{ background: '#fff', borderRadius: '20px', p: 3, boxShadow: '0 2px 16px rgba(0,0,0,0.05)', height: '100%' }}>
                  <Typography fontWeight={700} sx={{ mb: 3 }}>Low Stock Alert ⚠️</Typography>
                  {loading ? <Skeleton variant="rectangular" height={160} /> : (
                    (stats?.lowStockProducts || []).length === 0 ? (
                      <Box sx={{ textAlign: 'center', py: 4 }}>
                        <CheckCircleIcon sx={{ color: '#22c55e', fontSize: 40, mb: 1 }} />
                        <Typography variant="body2" color="text.secondary">All products well-stocked</Typography>
                      </Box>
                    ) : (
                      (stats?.lowStockProducts || []).map((p) => (
                        <Box key={p.id} sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2 }}>
                          <Avatar src={p.imageUrl} variant="rounded" sx={{ width: 40, height: 40, borderRadius: '10px' }} />
                          <Box sx={{ flex: 1, minWidth: 0 }}>
                            <Typography variant="body2" fontWeight={600} noWrap>{p.name}</Typography>
                            <LinearProgress
                              variant="determinate"
                              value={Math.min((p.stock / 50) * 100, 100)}
                              sx={{ height: 4, borderRadius: 2, mt: 0.5, '& .MuiLinearProgress-bar': { background: p.stock <= 10 ? '#EF4444' : '#F59E0B' } }}
                            />
                          </Box>
                          <Chip label={`${p.stock} left`} size="small" sx={{ background: p.stock <= 10 ? '#FFF1F1' : '#FFFBF0', color: p.stock <= 10 ? '#EF4444' : '#F59E0B', fontWeight: 700, fontSize: 11 }} />
                        </Box>
                      ))
                    )
                  )}
                </Box>
              </Grid>
            </Grid>
          </Box>
        )}

        {/* ══ TAB 1: Menu Management ════════════════════════════════════════ */}
        {activeTab === 1 && (
          <Box>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4 }}>
              <Box>
                <Typography variant="h4" fontWeight={400}>Menu Management</Typography>
                <Typography color="text.secondary">Add, edit, or deactivate products on your menu.</Typography>
              </Box>
              <button
                onClick={openCreate}
                style={{
                  background: 'linear-gradient(135deg,#E8547A,#C43360)',
                  color: '#fff', border: 'none', borderRadius: '50px',
                  padding: '12px 24px', fontWeight: 700, cursor: 'pointer',
                  fontFamily: "'DM Sans', sans-serif", fontSize: 14,
                  display: 'flex', alignItems: 'center', gap: 8,
                  boxShadow: '0 4px 16px rgba(232,84,122,0.35)',
                }}
              >
                <AddCircleOutlineIcon sx={{ fontSize: 18 }} /> Add Product
              </button>
            </Box>

            {/* Search */}
            <Box sx={{ mb: 3 }}>
              <TextField
                placeholder="Search products…"
                size="small"
                value={productSearch}
                onChange={(e) => setProductSearch(e.target.value)}
                sx={{ width: 320 }}
                InputProps={{
                  startAdornment: <InputAdornment position="start"><SearchIcon sx={{ fontSize: 18, color: '#8A8A8A' }} /></InputAdornment>,
                }}
              />
            </Box>

            {/* Products table */}
            <Box sx={{ background: '#fff', borderRadius: '20px', boxShadow: '0 2px 16px rgba(0,0,0,0.05)', overflow: 'hidden' }}>
              <TableContainer>
                <Table>
                  <TableHead sx={{ background: '#FAF8F6' }}>
                    <TableRow>
                      {['Product', 'Category', 'Price', 'Stock', 'Status', 'Actions'].map((h) => (
                        <TableCell key={h} sx={{ fontWeight: 700, fontSize: 11, textTransform: 'uppercase', letterSpacing: 0.5, color: '#8A8A8A', border: 'none', py: 2 }}>{h}</TableCell>
                      ))}
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {loading ? Array.from({ length: 6 }).map((_, i) => (
                      <TableRow key={i}>
                        {Array.from({ length: 6 }).map((_, j) => (
                          <TableCell key={j} sx={{ border: 'none' }}><Skeleton height={40} /></TableCell>
                        ))}
                      </TableRow>
                    )) : products.map((p) => (
                      <TableRow key={p.id} sx={{ '&:hover': { background: '#FAF8F6' }, '&:last-child td': { border: 0 } }}>
                        <TableCell sx={{ border: 'none', py: 2 }}>
                          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                            <Avatar src={p.imageUrl} variant="rounded" sx={{ width: 48, height: 48, borderRadius: '12px' }} />
                            <Box>
                              <Typography variant="body2" fontWeight={600}>{p.name}</Typography>
                              {p.badge && <Chip label={p.badge} size="small" sx={{ fontSize: 10, height: 18, background: '#FFF0F4', color: '#E8547A', fontWeight: 700 }} />}
                            </Box>
                          </Box>
                        </TableCell>
                        <TableCell sx={{ border: 'none' }}>
                          <Typography variant="body2" color="text.secondary">{p.category?.name}</Typography>
                        </TableCell>
                        <TableCell sx={{ border: 'none' }}>
                          <Typography variant="body2" fontWeight={700}>${p.price.toFixed(2)}</Typography>
                        </TableCell>
                        <TableCell sx={{ border: 'none' }}>
                          <Chip
                            label={`${p.stock} units`} size="small"
                            sx={{
                              background: p.stock <= 10 ? '#FFF1F1' : p.stock <= 20 ? '#FFFBF0' : '#F0FFF4',
                              color: p.stock <= 10 ? '#EF4444' : p.stock <= 20 ? '#F59E0B' : '#22c55e',
                              fontWeight: 700, fontSize: 11,
                            }}
                          />
                        </TableCell>
                        <TableCell sx={{ border: 'none' }}>
                          <Chip
                            label={(p as any).isActive !== false ? 'Active' : 'Hidden'}
                            size="small"
                            sx={{
                              background: (p as any).isActive !== false ? '#F0FFF4' : '#F0EDED',
                              color: (p as any).isActive !== false ? '#22c55e' : '#8A8A8A',
                              fontWeight: 700, fontSize: 11,
                            }}
                          />
                        </TableCell>
                        <TableCell sx={{ border: 'none' }}>
                          <Box sx={{ display: 'flex', gap: 0.5 }}>
                            <Tooltip title="Edit product">
                              <IconButton size="small" onClick={() => openEdit(p)} sx={{ color: '#3D3D3D', '&:hover': { color: '#E8547A', background: '#FFF0F4' } }}>
                                <EditIcon fontSize="small" />
                              </IconButton>
                            </Tooltip>
                            <Tooltip title="Deactivate product">
                              <IconButton size="small" onClick={() => handleDeleteProduct(p.id)} sx={{ color: '#3D3D3D', '&:hover': { color: '#EF4444', background: '#FFF1F1' } }}>
                                <DeleteIcon fontSize="small" />
                              </IconButton>
                            </Tooltip>
                          </Box>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TableContainer>
            </Box>
          </Box>
        )}

        {/* ══ TAB 2: Orders ════════════════════════════════════════════════ */}
        {activeTab === 2 && (
          <Box>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4 }}>
              <Box>
                <Typography variant="h4" fontWeight={400}>Order Management</Typography>
                <Typography color="text.secondary">Track and update the status of all customer orders.</Typography>
              </Box>
              <FormControl size="small" sx={{ minWidth: 180 }}>
                <Select
                  value={orderStatusFilter}
                  onChange={(e) => setOrderStatusFilter(e.target.value)}
                  displayEmpty
                  sx={{ borderRadius: '12px' }}
                >
                  <MenuItem value="">All Statuses</MenuItem>
                  {['pending', 'confirmed', 'baking', 'dispatched', 'delivered', 'cancelled'].map((s) => (
                    <MenuItem key={s} value={s} sx={{ textTransform: 'capitalize' }}>{s}</MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Box>

            <Box sx={{ background: '#fff', borderRadius: '20px', boxShadow: '0 2px 16px rgba(0,0,0,0.05)', overflow: 'hidden' }}>
              <TableContainer>
                <Table>
                  <TableHead sx={{ background: '#FAF8F6' }}>
                    <TableRow>
                      {['Order #', 'Customer', 'Items', 'Total', 'Date', 'Status', 'Update'].map((h) => (
                        <TableCell key={h} sx={{ fontWeight: 700, fontSize: 11, textTransform: 'uppercase', letterSpacing: 0.5, color: '#8A8A8A', border: 'none', py: 2 }}>{h}</TableCell>
                      ))}
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {loading ? Array.from({ length: 6 }).map((_, i) => (
                      <TableRow key={i}>{Array.from({ length: 7 }).map((_, j) => (
                        <TableCell key={j} sx={{ border: 'none' }}><Skeleton height={36} /></TableCell>
                      ))}</TableRow>
                    )) : orders.map((order: any) => {
                      const sc = STATUS_COLORS[order.status] || { bg: '#F0EDED', color: '#3D3D3D' };
                      return (
                        <TableRow key={order.id} sx={{ '&:hover': { background: '#FAF8F6' }, '&:last-child td': { border: 0 } }}>
                          <TableCell sx={{ border: 'none', py: 2 }}>
                            <Typography variant="body2" fontWeight={700}>#{order.orderNumber?.split('-')[1]}</Typography>
                          </TableCell>
                          <TableCell sx={{ border: 'none' }}>
                            <Typography variant="body2" fontWeight={600}>{order.user?.name}</Typography>
                            <Typography variant="caption" color="text.secondary">{order.user?.email}</Typography>
                          </TableCell>
                          <TableCell sx={{ border: 'none' }}>
                            <Box sx={{ display: 'flex' }}>
                              {(order.items || []).slice(0, 2).map((item: any, i: number) => (
                                <Avatar key={i} src={item.product?.imageUrl} variant="rounded"
                                  sx={{ width: 32, height: 32, borderRadius: '8px', ml: i > 0 ? -1 : 0, border: '2px solid #fff' }} />
                              ))}
                              {order.items?.length > 2 && (
                                <Avatar sx={{ width: 32, height: 32, borderRadius: '8px', ml: -1, border: '2px solid #fff', background: '#F0EDED', color: '#8A8A8A', fontSize: 11 }}>
                                  +{order.items.length - 2}
                                </Avatar>
                              )}
                            </Box>
                          </TableCell>
                          <TableCell sx={{ border: 'none' }}>
                            <Typography variant="body2" fontWeight={700}>${order.total?.toFixed(2)}</Typography>
                          </TableCell>
                          <TableCell sx={{ border: 'none' }}>
                            <Typography variant="caption" color="text.secondary">
                              {new Date(order.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                            </Typography>
                          </TableCell>
                          <TableCell sx={{ border: 'none' }}>
                            <Chip label={order.status} size="small" sx={{ background: sc.bg, color: sc.color, fontWeight: 700, fontSize: 11, textTransform: 'capitalize' }} />
                          </TableCell>
                          <TableCell sx={{ border: 'none' }}>
                            <Select
                              size="small"
                              value={order.status}
                              onChange={(e) => handleOrderStatus(order.id, e.target.value)}
                              sx={{ borderRadius: '10px', fontSize: 13, minWidth: 130 }}
                            >
                              {['pending', 'confirmed', 'baking', 'dispatched', 'delivered', 'cancelled'].map((s) => (
                                <MenuItem key={s} value={s} sx={{ textTransform: 'capitalize', fontSize: 13 }}>{s}</MenuItem>
                              ))}
                            </Select>
                          </TableCell>
                        </TableRow>
                      );
                    })}
                  </TableBody>
                </Table>
              </TableContainer>
              {!loading && orders.length === 0 && (
                <Box sx={{ textAlign: 'center', py: 8 }}>
                  <Typography color="text.secondary">No orders found</Typography>
                </Box>
              )}
            </Box>
          </Box>
        )}

        {/* ══ TAB 3: Customers ═════════════════════════════════════════════ */}
        {activeTab === 3 && (
          <Box>
            <Box sx={{ mb: 4 }}>
              <Typography variant="h4" fontWeight={400}>Customers</Typography>
              <Typography color="text.secondary">View all registered customer accounts.</Typography>
            </Box>

            <Box sx={{ background: '#fff', borderRadius: '20px', boxShadow: '0 2px 16px rgba(0,0,0,0.05)', overflow: 'hidden' }}>
              <TableContainer>
                <Table>
                  <TableHead sx={{ background: '#FAF8F6' }}>
                    <TableRow>
                      {['Customer', 'Email', 'Orders', 'Joined'].map((h) => (
                        <TableCell key={h} sx={{ fontWeight: 700, fontSize: 11, textTransform: 'uppercase', letterSpacing: 0.5, color: '#8A8A8A', border: 'none', py: 2 }}>{h}</TableCell>
                      ))}
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {loading ? Array.from({ length: 6 }).map((_, i) => (
                      <TableRow key={i}>{Array.from({ length: 4 }).map((_, j) => (
                        <TableCell key={j} sx={{ border: 'none' }}><Skeleton height={40} /></TableCell>
                      ))}</TableRow>
                    )) : customers.map((c) => (
                      <TableRow key={c.id} sx={{ '&:hover': { background: '#FAF8F6' }, '&:last-child td': { border: 0 } }}>
                        <TableCell sx={{ border: 'none', py: 2 }}>
                          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                            <Avatar src={c.avatar} sx={{ width: 38, height: 38, background: '#E8547A', fontSize: 14 }}>
                              {c.name?.[0]?.toUpperCase()}
                            </Avatar>
                            <Typography variant="body2" fontWeight={600}>{c.name}</Typography>
                          </Box>
                        </TableCell>
                        <TableCell sx={{ border: 'none' }}>
                          <Typography variant="body2" color="text.secondary">{c.email}</Typography>
                        </TableCell>
                        <TableCell sx={{ border: 'none' }}>
                          <Chip label={`${c._count?.orders || 0} orders`} size="small" sx={{ background: '#FFF0F4', color: '#E8547A', fontWeight: 700, fontSize: 11 }} />
                        </TableCell>
                        <TableCell sx={{ border: 'none' }}>
                          <Typography variant="caption" color="text.secondary">
                            {new Date(c.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                          </Typography>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TableContainer>
              {!loading && customers.length === 0 && (
                <Box sx={{ textAlign: 'center', py: 8 }}>
                  <Typography color="text.secondary">No customers yet</Typography>
                </Box>
              )}
            </Box>
          </Box>
        )}
      </Box>

      {/* ══ Product Create / Edit Dialog ═════════════════════════════════════ */}
      <Dialog open={productDialog} onClose={() => setProductDialog(false)} maxWidth="md" fullWidth
        PaperProps={{ sx: { borderRadius: '20px' } }}>
        <DialogTitle sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', pb: 1 }}>
          <Typography variant="h6" fontWeight={700}>
            {editingProduct?.id ? 'Edit Product' : 'Add New Product'}
          </Typography>
          <IconButton onClick={() => setProductDialog(false)}><CloseIcon /></IconButton>
        </DialogTitle>

        <DialogContent dividers sx={{ pt: 3 }}>
          {editingProduct && (
            <Grid container spacing={2.5}>
              {/* Name */}
              <Grid item xs={12} sm={8}>
                <TextField fullWidth label="Product Name *" value={editingProduct.name}
                  onChange={(e) => setEditingProduct({ ...editingProduct, name: e.target.value })} />
              </Grid>

              {/* Category */}
              <Grid item xs={12} sm={4}>
                <FormControl fullWidth>
                  <InputLabel>Category *</InputLabel>
                  <Select label="Category *" value={editingProduct.categoryId || ''}
                    onChange={(e) => setEditingProduct({ ...editingProduct, categoryId: Number(e.target.value) })}>
                    {categories.map((c) => <MenuItem key={c.id} value={c.id}>{c.name}</MenuItem>)}
                  </Select>
                </FormControl>
              </Grid>

              {/* Description */}
              <Grid item xs={12}>
                <TextField fullWidth multiline rows={3} label="Description *" value={editingProduct.description}
                  onChange={(e) => setEditingProduct({ ...editingProduct, description: e.target.value })} />
              </Grid>

              {/* Price + Stock */}
              <Grid item xs={6} sm={3}>
                <TextField fullWidth label="Price ($) *" type="number" value={editingProduct.price}
                  onChange={(e) => setEditingProduct({ ...editingProduct, price: parseFloat(e.target.value) || 0 })} />
              </Grid>
              <Grid item xs={6} sm={3}>
                <TextField fullWidth label="Stock (units)" type="number" value={editingProduct.stock}
                  onChange={(e) => setEditingProduct({ ...editingProduct, stock: parseInt(e.target.value) || 0 })} />
              </Grid>
              <Grid item xs={12} sm={3}>
                <TextField fullWidth label="Badge (optional)" placeholder="e.g. NEW" value={editingProduct.badge}
                  onChange={(e) => setEditingProduct({ ...editingProduct, badge: e.target.value })} />
              </Grid>
              <Grid item xs={12} sm={3}>
                <FormControl fullWidth>
                  <InputLabel>Visibility</InputLabel>
                  <Select label="Visibility" value={editingProduct.isActive ? 'active' : 'hidden'}
                    onChange={(e) => setEditingProduct({ ...editingProduct, isActive: e.target.value === 'active' })}>
                    <MenuItem value="active">Active (visible)</MenuItem>
                    <MenuItem value="hidden">Hidden</MenuItem>
                  </Select>
                </FormControl>
              </Grid>

              {/* Image URL */}
              <Grid item xs={12}>
                <TextField fullWidth label="Image URL *" placeholder="https://…" value={editingProduct.imageUrl}
                  onChange={(e) => setEditingProduct({ ...editingProduct, imageUrl: e.target.value })} />
              </Grid>

              {/* Preview */}
              {editingProduct.imageUrl && (
                <Grid item xs={12}>
                  <Box sx={{ display: 'flex', gap: 2, alignItems: 'center' }}>
                    <img src={editingProduct.imageUrl} alt="preview"
                      style={{ width: 80, height: 80, objectFit: 'cover', borderRadius: '12px', border: '1px solid #F0EDED' }}
                      onError={(e) => { (e.target as HTMLImageElement).style.display = 'none'; }} />
                    <Typography variant="caption" color="text.secondary">Image preview</Typography>
                  </Box>
                </Grid>
              )}

              {/* Ingredients / Allergens */}
              <Grid item xs={12} sm={6}>
                <TextField fullWidth multiline rows={2} label="Ingredients" value={editingProduct.ingredients}
                  onChange={(e) => setEditingProduct({ ...editingProduct, ingredients: e.target.value })} />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField fullWidth multiline rows={2} label="Allergens" value={editingProduct.allergens}
                  onChange={(e) => setEditingProduct({ ...editingProduct, allergens: e.target.value })} />
              </Grid>

              {/* Toggles */}
              <Grid item xs={12}>
                <Typography variant="caption" fontWeight={700} sx={{ textTransform: 'uppercase', letterSpacing: 0.5, color: '#8A8A8A', display: 'block', mb: 1.5 }}>
                  Tags & Attributes
                </Typography>
                <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                  {([
                    { key: 'isOrganic', label: '🌿 Organic' },
                    { key: 'isGlutenFree', label: '🌾 Gluten Free' },
                    { key: 'isArtisan', label: '🤝 Artisan' },
                    { key: 'isPopular', label: '🔥 Popular' },
                    { key: 'isNew', label: '✨ New' },
                    { key: 'isBestseller', label: '⭐ Bestseller' },
                  ] as { key: keyof typeof editingProduct; label: string }[]).map(({ key, label }) => (
                    <Chip
                      key={key}
                      label={label}
                      onClick={() => setEditingProduct({ ...editingProduct, [key]: !editingProduct[key] })}
                      sx={{
                        cursor: 'pointer',
                        background: editingProduct[key] ? '#E8547A' : '#F0EDED',
                        color: editingProduct[key] ? '#fff' : '#3D3D3D',
                        fontWeight: editingProduct[key] ? 700 : 400,
                        transition: 'all 0.2s',
                        '&:hover': { background: editingProduct[key] ? '#C43360' : '#E0DDDD' },
                      }}
                    />
                  ))}
                </Box>
              </Grid>
            </Grid>
          )}
        </DialogContent>

        <DialogActions sx={{ p: 3, gap: 1 }}>
          <button onClick={() => setProductDialog(false)} style={{ background: 'transparent', color: '#3D3D3D', border: '1.5px solid #F0EDED', borderRadius: '50px', padding: '10px 24px', fontWeight: 600, cursor: 'pointer', fontFamily: "'DM Sans', sans-serif" }}>
            Cancel
          </button>
          <button
            onClick={handleSaveProduct}
            disabled={saving}
            style={{
              background: saving ? '#ddd' : 'linear-gradient(135deg,#E8547A,#C43360)',
              color: '#fff', border: 'none', borderRadius: '50px',
              padding: '10px 28px', fontWeight: 700, cursor: saving ? 'not-allowed' : 'pointer',
              fontFamily: "'DM Sans', sans-serif", fontSize: 14,
            }}
          >
            {saving ? 'Saving…' : editingProduct?.id ? 'Save Changes' : 'Create Product'}
          </button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}
