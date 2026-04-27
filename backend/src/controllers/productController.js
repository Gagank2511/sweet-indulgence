const prisma = require('../lib/prisma');

const getProducts = async (req, res, next) => {
  try {
    const {
      category, search, minPrice, maxPrice,
      sort = 'createdAt', order = 'desc',
      page = 1, limit = 18,
    } = req.query;

    const where = { isActive: true }; // Only show active products to customers
    if (category) where.category = { slug: category };
    if (search) where.name = { contains: search };
    if (minPrice || maxPrice) {
      where.price = {};
      if (minPrice) where.price.gte = parseFloat(minPrice);
      if (maxPrice) where.price.lte = parseFloat(maxPrice);
    }

    const validSortFields = ['price', 'rating', 'createdAt', 'name'];
    const sortField = validSortFields.includes(sort) ? sort : 'createdAt';

    const [products, total] = await Promise.all([
      prisma.product.findMany({
        where,
        include: { category: { select: { name: true, slug: true } } },
        orderBy: { [sortField]: order === 'asc' ? 'asc' : 'desc' },
        skip: (parseInt(page) - 1) * parseInt(limit),
        take: parseInt(limit),
      }),
      prisma.product.count({ where }),
    ]);

    res.json({
      products,
      pagination: {
        total,
        page: parseInt(page),
        limit: parseInt(limit),
        totalPages: Math.ceil(total / parseInt(limit)),
      },
    });
  } catch (err) {
    next(err);
  }
};

const getProduct = async (req, res, next) => {
  try {
    const { id } = req.params;
    const product = await prisma.product.findFirst({
      where: { id: parseInt(id), isActive: true },
      include: { category: { select: { name: true, slug: true } } },
    });
    if (!product) return res.status(404).json({ error: 'Product not found' });
    res.json(product);
  } catch (err) {
    next(err);
  }
};

const getCategories = async (req, res, next) => {
  try {
    const categories = await prisma.category.findMany({
      include: { _count: { select: { products: { where: { isActive: true } } } } },
    });
    res.json(categories);
  } catch (err) {
    next(err);
  }
};

const getFeatured = async (req, res, next) => {
  try {
    const products = await prisma.product.findMany({
      where: { isActive: true, OR: [{ isPopular: true }, { isBestseller: true }] },
      include: { category: { select: { name: true, slug: true } } },
      take: 8,
    });
    res.json(products);
  } catch (err) {
    next(err);
  }
};

module.exports = { getProducts, getProduct, getCategories, getFeatured };
