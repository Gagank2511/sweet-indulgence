import React, { useEffect, useState, useCallback } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  Box, Container, Typography, Grid, Chip, Slider, FormGroup,
  FormControlLabel, Checkbox, Select, MenuItem, FormControl,
  Pagination, Drawer, IconButton, useMediaQuery, useTheme,
} from '@mui/material';
import FilterListIcon from '@mui/icons-material/FilterList';
import CloseIcon from '@mui/icons-material/Close';
import { productService } from '../services/productService';
import { Product, Category } from '../types';
import ProductCard, { ProductCardSkeleton } from '../components/common/ProductCard';

export default function MenuPage() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    setMounted(true);
  }, []);
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const [searchParams, setSearchParams] = useSearchParams();

  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [totalPages, setTotalPages] = useState(1);
  const [total, setTotal] = useState(0);
  const [filterOpen, setFilterOpen] = useState(false);

  const [priceRange, setPriceRange] = useState<[number, number]>([0, 100]);
  const [dietary, setDietary] = useState({ glutenFree: false, organic: false });
  const [sort, setSort] = useState('createdAt');

  const currentPage = parseInt(searchParams.get('page') || '1');
  const currentCategory = searchParams.get('category') || '';

  const fetchProducts = useCallback(async () => {
    setLoading(true);
    try {
      const result = await productService.getProducts({
        category: currentCategory || undefined,
        minPrice: priceRange[0] > 0 ? priceRange[0] : undefined,
        maxPrice: priceRange[1] < 100 ? priceRange[1] : undefined,
        sort,
        page: currentPage,
        limit: 18,
      });
      setProducts(result.products);
      setTotalPages(result.pagination.totalPages);
      setTotal(result.pagination.total);
    } finally {
      setLoading(false);
    }
  }, [currentCategory, priceRange, sort, currentPage]);

  useEffect(() => {
    productService.getCategories().then(setCategories);
  }, []);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  const handleCategory = (slug: string) => {
    const params = new URLSearchParams(searchParams);
    if (slug === currentCategory) {
      params.delete('category');
    } else {
      params.set('category', slug);
    }
    params.set('page', '1');
    setSearchParams(params);
  };

  const handlePageChange = (_: any, page: number) => {
    const params = new URLSearchParams(searchParams);
    params.set('page', String(page));
    setSearchParams(params);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const FiltersContent = () => (
    <Box sx={{ width: { xs: '100%', md: 220 }, flexShrink: 0 }}>
      <Typography fontWeight={700} sx={{ mb: 2 }}>Price Range</Typography>
      {mounted && (
        <Slider
          value={priceRange}
          onChange={(_, v) => setPriceRange(v as [number, number])}
          min={0} max={100} step={5}
          valueLabelDisplay="auto"
          valueLabelFormat={(v) => `$${v}`}
          sx={{ color: '#E8547A', mb: 3 }}
        />
      )}
      <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 3 }}>
        <Typography variant="caption">${priceRange[0]}</Typography>
        <Typography variant="caption">${priceRange[1]}</Typography>
      </Box>

      <Typography fontWeight={700} sx={{ mb: 2 }}>Dietary Preference</Typography>
      <FormGroup sx={{ mb: 3 }}>
        {[
          { key: 'glutenFree', label: 'Gluten Free' },
          { key: 'organic', label: 'Organic' },
        ].map((opt) => (
          <FormControlLabel
            key={opt.key}
            control={
              <Checkbox
                size="small"
                checked={dietary[opt.key as keyof typeof dietary]}
                onChange={(e) => setDietary({ ...dietary, [opt.key]: e.target.checked })}
                sx={{ color: '#E8547A', '&.Mui-checked': { color: '#E8547A' } }}
              />
            }
            label={<Typography variant="body2">{opt.label}</Typography>}
          />
        ))}
      </FormGroup>

      <Typography fontWeight={700} sx={{ mb: 2 }}>Occasion</Typography>
      <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
        {['Birthday', 'Wedding', 'Gift', 'Anniversary'].map((occ) => (
          <Chip key={occ} label={occ} size="small" variant="outlined"
            sx={{ cursor: 'pointer', '&:hover': { background: '#FFF0F4', borderColor: '#E8547A', color: '#E8547A' } }} />
        ))}
      </Box>

      <button
        onClick={fetchProducts}
        style={{
          marginTop: 24, width: '100%',
          background: 'linear-gradient(135deg, #E8547A, #C43360)',
          color: '#fff', border: 'none', borderRadius: '50px',
          padding: '12px', fontWeight: 600, cursor: 'pointer',
          fontFamily: "'DM Sans', sans-serif", fontSize: 14,
        }}
      >
        Apply Filters
      </button>
    </Box>
  );

  return (
    <Box>
      {/* Header */}
      <Box sx={{ background: '#FAF8F6', py: 8, textAlign: 'center', borderBottom: '1px solid #F0EDED' }}>
        <Container maxWidth="lg">
          <Typography variant="h2" sx={{ fontWeight: 400, mb: 1 }}>The Artisan Collection</Typography>
          <Typography variant="body1" color="text.secondary">
            Explore our curated selection of hand-crafted delicacies, baked daily with premium ingredients and a touch of magic.
          </Typography>
        </Container>
      </Box>

      <Container maxWidth="lg" sx={{ py: 6 }}>
        {/* Category Pills */}
        <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap', mb: 4 }}>
          <Chip
            label="All"
            onClick={() => handleCategory('')}
            sx={{
              background: !currentCategory ? '#E8547A' : '#fff',
              color: !currentCategory ? '#fff' : '#3D3D3D',
              border: `1px solid ${!currentCategory ? '#E8547A' : '#E0E0E0'}`,
              fontWeight: 600, cursor: 'pointer',
              '&:hover': { background: !currentCategory ? '#C43360' : '#FFF0F4' },
            }}
          />
          {categories.map((cat) => (
            <Chip
              key={cat.id}
              label={cat.name}
              onClick={() => handleCategory(cat.slug)}
              sx={{
                background: currentCategory === cat.slug ? '#E8547A' : '#fff',
                color: currentCategory === cat.slug ? '#fff' : '#3D3D3D',
                border: `1px solid ${currentCategory === cat.slug ? '#E8547A' : '#E0E0E0'}`,
                fontWeight: 600, cursor: 'pointer',
                '&:hover': { background: currentCategory === cat.slug ? '#C43360' : '#FFF0F4' },
              }}
            />
          ))}
        </Box>

        <Box sx={{ display: 'flex', gap: 5 }}>
          {/* Sidebar - desktop */}
          {!isMobile && <FiltersContent />}

          {/* Main Content */}
          <Box sx={{ flex: 1, minWidth: 0 }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                {isMobile && (
                  <IconButton onClick={() => setFilterOpen(true)} sx={{ border: '1px solid #F0EDED', borderRadius: '12px' }}>
                    <FilterListIcon />
                  </IconButton>
                )}
                <Typography variant="body2" color="text.secondary">
                  {total} Delicacies Found
                </Typography>
                <Box sx={{ display: 'flex', gap: 1 }}>
                  <Chip size="small" icon={<span>🚀</span>} label="Express Delivery" variant="outlined" />
                  <Chip size="small" icon={<span>✓</span>} label="Freshness Guaranteed" variant="outlined" />
                </Box>
              </Box>
              <FormControl size="small">
                <Select
                  value={sort}
                  onChange={(e) => setSort(e.target.value)}
                  sx={{ borderRadius: '12px', minWidth: 140 }}
                >
                  <MenuItem value="createdAt">Trending</MenuItem>
                  <MenuItem value="price">Price: Low–High</MenuItem>
                  <MenuItem value="rating">Top Rated</MenuItem>
                  <MenuItem value="name">Name A–Z</MenuItem>
                </Select>
              </FormControl>
            </Box>

            <Grid container spacing={2.5}>
              {loading
                ? Array.from({ length: 9 }).map((_, i) => (
                  <Grid item xs={6} sm={4} key={i}>
                    <ProductCardSkeleton />
                  </Grid>
                ))
                : products.map((product) => (
                  <Grid item xs={6} sm={4} key={product.id}>
                    <ProductCard product={product} />
                  </Grid>
                ))}
            </Grid>

            {!loading && products.length === 0 && (
              <Box sx={{ textAlign: 'center', py: 10 }}>
                <Typography variant="h5" sx={{ fontFamily: "'Cormorant Garamond', serif", mb: 1 }}>
                  No treats found
                </Typography>
                <Typography color="text.secondary">Try adjusting your filters</Typography>
              </Box>
            )}

            {totalPages > 1 && (
              <Box sx={{ display: 'flex', justifyContent: 'center', mt: 6 }}>
                <Pagination
                  count={totalPages}
                  page={currentPage}
                  onChange={handlePageChange}
                  sx={{
                    '& .MuiPaginationItem-root': { borderRadius: '50%' },
                    '& .Mui-selected': { background: '#E8547A !important', color: '#fff' },
                  }}
                />
              </Box>
            )}
          </Box>
        </Box>
      </Container>

      {/* Mobile Filter Drawer */}
      <Drawer anchor="left" open={filterOpen} onClose={() => setFilterOpen(false)}
        PaperProps={{ sx: { width: 300, p: 3 } }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 3 }}>
          <Typography fontWeight={700} fontSize={18}>Filters</Typography>
          <IconButton onClick={() => setFilterOpen(false)}><CloseIcon /></IconButton>
        </Box>
        <FiltersContent />
      </Drawer>
    </Box>
  );
}
