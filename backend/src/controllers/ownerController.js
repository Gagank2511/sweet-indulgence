const prisma = require('../lib/prisma');

// ─── Helpers ────────────────────────────────────────────────────────────────

const slugify = (str) =>
  str.toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

// ─── Dashboard Stats ─────────────────────────────────────────────────────────

const getDashboardStats = async (req, res, next) => {
  try {
    const [
      totalOrders,
      totalRevenue,
      totalProducts,
      totalCustomers,
      recentOrders,
      lowStockProducts,
      ordersByStatus,
    ] = await Promise.all([
      prisma.order.count(),
      prisma.order.aggregate({ _sum: { total: true } }),
      prisma.product.count({ where: { isActive: true } }),
      prisma.user.count({ where: { role: 'customer' } }),
      prisma.order.findMany({
        take: 8,
        orderBy: { createdAt: 'desc' },
        include: {
          user: { select: { name: true, email: true } },
          items: { include: { product: { select: { name: true } } } },
        },
      }),
      prisma.product.findMany({
        where: { stock: { lte: 20 }, isActive: true },
        orderBy: { stock: 'asc' },
        take: 5,
        select: { id: true, name: true, stock: true, imageUrl: true },
      }),
      prisma.order.groupBy({
        by: ['status'],
        _count: { status: true },
      }),
    ]);

    res.json({
      stats: {
        totalOrders,
        totalRevenue: totalRevenue._sum.total || 0,
        totalProducts,
        totalCustomers,
      },
      recentOrders,
      lowStockProducts,
      ordersByStatus,
    });
  } catch (err) {
    next(err);
  }
};

// ─── Product Management ───────────────────────────────────────────────────────

const getAllProductsAdmin = async (req, res, next) => {
  try {
    const { search, category, page = 1, limit = 20 } = req.query;
    const where = {};
    if (search) where.name = { contains: search };
    if (category) where.category = { slug: category };

    const [products, total] = await Promise.all([
      prisma.product.findMany({
        where,
        include: { category: { select: { name: true, slug: true } } },
        orderBy: { createdAt: 'desc' },
        skip: (parseInt(page) - 1) * parseInt(limit),
        take: parseInt(limit),
      }),
      prisma.product.count({ where }),
    ]);

    res.json({ products, pagination: { total, page: parseInt(page), limit: parseInt(limit), totalPages: Math.ceil(total / parseInt(limit)) } });
  } catch (err) {
    next(err);
  }
};

const createProduct = async (req, res, next) => {
  try {
    const {
      name, description, price, imageUrl, categoryId,
      stock, isOrganic, isGlutenFree, isArtisan,
      isPopular, isNew, isBestseller, badge, ingredients, allergens,
    } = req.body;

    if (!name || !description || !price || !imageUrl || !categoryId)
      return res.status(400).json({ error: 'name, description, price, imageUrl, and categoryId are required' });

    const slug = slugify(name) + '-' + Date.now();

    const product = await prisma.product.create({
      data: {
        name,
        slug,
        description,
        price: parseFloat(price),
        imageUrl,
        categoryId: parseInt(categoryId),
        stock: stock ? parseInt(stock) : 100,
        isOrganic: !!isOrganic,
        isGlutenFree: !!isGlutenFree,
        isArtisan: isArtisan !== false,
        isPopular: !!isPopular,
        isNew: !!isNew,
        isBestseller: !!isBestseller,
        badge: badge || null,
        ingredients: ingredients || null,
        allergens: allergens || null,
        isActive: true,
      },
      include: { category: true },
    });

    res.status(201).json(product);
  } catch (err) {
    next(err);
  }
};

const updateProduct = async (req, res, next) => {
  try {
    const { id } = req.params;
    const {
      name, description, price, imageUrl, categoryId,
      stock, isOrganic, isGlutenFree, isArtisan,
      isPopular, isNew, isBestseller, isActive, badge,
      ingredients, allergens,
    } = req.body;

    const existing = await prisma.product.findUnique({ where: { id: parseInt(id) } });
    if (!existing) return res.status(404).json({ error: 'Product not found' });

    const data = {};
    if (name !== undefined) { data.name = name; data.slug = slugify(name) + '-' + existing.id; }
    if (description !== undefined) data.description = description;
    if (price !== undefined) data.price = parseFloat(price);
    if (imageUrl !== undefined) data.imageUrl = imageUrl;
    if (categoryId !== undefined) data.categoryId = parseInt(categoryId);
    if (stock !== undefined) data.stock = parseInt(stock);
    if (isOrganic !== undefined) data.isOrganic = !!isOrganic;
    if (isGlutenFree !== undefined) data.isGlutenFree = !!isGlutenFree;
    if (isArtisan !== undefined) data.isArtisan = !!isArtisan;
    if (isPopular !== undefined) data.isPopular = !!isPopular;
    if (isNew !== undefined) data.isNew = !!isNew;
    if (isBestseller !== undefined) data.isBestseller = !!isBestseller;
    if (isActive !== undefined) data.isActive = !!isActive;
    if (badge !== undefined) data.badge = badge || null;
    if (ingredients !== undefined) data.ingredients = ingredients || null;
    if (allergens !== undefined) data.allergens = allergens || null;

    const product = await prisma.product.update({
      where: { id: parseInt(id) },
      data,
      include: { category: true },
    });

    res.json(product);
  } catch (err) {
    next(err);
  }
};

const deleteProduct = async (req, res, next) => {
  try {
    const { id } = req.params;
    // Soft delete — set isActive = false to preserve order history
    await prisma.product.update({
      where: { id: parseInt(id) },
      data: { isActive: false },
    });
    res.json({ message: 'Product deactivated successfully' });
  } catch (err) {
    next(err);
  }
};

// ─── Category Management ──────────────────────────────────────────────────────

const createCategory = async (req, res, next) => {
  try {
    const { name, description, imageUrl } = req.body;
    if (!name) return res.status(400).json({ error: 'Category name is required' });
    const slug = slugify(name);
    const category = await prisma.category.create({ data: { name, slug, description, imageUrl } });
    res.status(201).json(category);
  } catch (err) {
    if (err.code === 'P2002') return res.status(409).json({ error: 'Category already exists' });
    next(err);
  }
};

const updateCategory = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { name, description, imageUrl } = req.body;
    const data = {};
    if (name) { data.name = name; data.slug = slugify(name); }
    if (description !== undefined) data.description = description;
    if (imageUrl !== undefined) data.imageUrl = imageUrl;
    const category = await prisma.category.update({ where: { id: parseInt(id) }, data });
    res.json(category);
  } catch (err) {
    next(err);
  }
};

// ─── Order Management ─────────────────────────────────────────────────────────

const getAllOrders = async (req, res, next) => {
  try {
    const { status, page = 1, limit = 20 } = req.query;
    const where = status ? { status } : {};

    const [orders, total] = await Promise.all([
      prisma.order.findMany({
        where,
        include: {
          user: { select: { id: true, name: true, email: true } },
          items: { include: { product: { select: { name: true, imageUrl: true } } } },
          address: true,
        },
        orderBy: { createdAt: 'desc' },
        skip: (parseInt(page) - 1) * parseInt(limit),
        take: parseInt(limit),
      }),
      prisma.order.count({ where }),
    ]);

    res.json({ orders, pagination: { total, page: parseInt(page), limit: parseInt(limit), totalPages: Math.ceil(total / parseInt(limit)) } });
  } catch (err) {
    next(err);
  }
};

const updateOrderStatus = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { status } = req.body;
    const validStatuses = ['pending', 'confirmed', 'baking', 'dispatched', 'delivered', 'cancelled'];
    if (!validStatuses.includes(status))
      return res.status(400).json({ error: `Invalid status. Must be one of: ${validStatuses.join(', ')}` });

    const order = await prisma.order.update({
      where: { id: parseInt(id) },
      data: { status },
      include: { user: { select: { name: true, email: true } } },
    });
    res.json(order);
  } catch (err) {
    next(err);
  }
};

// ─── Customer Management ──────────────────────────────────────────────────────

const getAllCustomers = async (req, res, next) => {
  try {
    const { page = 1, limit = 20 } = req.query;
    const [customers, total] = await Promise.all([
      prisma.user.findMany({
        where: { role: 'customer' },
        select: {
          id: true, name: true, email: true, avatar: true, createdAt: true,
          _count: { select: { orders: true } },
        },
        orderBy: { createdAt: 'desc' },
        skip: (parseInt(page) - 1) * parseInt(limit),
        take: parseInt(limit),
      }),
      prisma.user.count({ where: { role: 'customer' } }),
    ]);
    res.json({ customers, pagination: { total, page: parseInt(page), limit: parseInt(limit), totalPages: Math.ceil(total / parseInt(limit)) } });
  } catch (err) {
    next(err);
  }
};

module.exports = {
  getDashboardStats,
  getAllProductsAdmin,
  createProduct,
  updateProduct,
  deleteProduct,
  createCategory,
  updateCategory,
  getAllOrders,
  updateOrderStatus,
  getAllCustomers,
};
