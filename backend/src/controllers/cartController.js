const prisma = require('../lib/prisma');

const getCart = async (req, res, next) => {
  try {
    const items = await prisma.cartItem.findMany({
      where: { userId: req.user.id },
      include: { product: { include: { category: { select: { name: true } } } } },
    });
    res.json(items);
  } catch (err) { next(err); }
};

const addToCart = async (req, res, next) => {
  try {
    const { productId, quantity = 1 } = req.body;
    if (!productId) return res.status(400).json({ error: 'productId is required' });

    const product = await prisma.product.findUnique({ where: { id: parseInt(productId) } });
    if (!product) return res.status(404).json({ error: 'Product not found' });

    const existing = await prisma.cartItem.findUnique({
      where: { userId_productId: { userId: req.user.id, productId: parseInt(productId) } },
    });

    let item;
    if (existing) {
      item = await prisma.cartItem.update({
        where: { id: existing.id },
        data: { quantity: existing.quantity + parseInt(quantity) },
        include: { product: true },
      });
    } else {
      item = await prisma.cartItem.create({
        data: { userId: req.user.id, productId: parseInt(productId), quantity: parseInt(quantity) },
        include: { product: true },
      });
    }
    res.status(201).json(item);
  } catch (err) { next(err); }
};

const updateCart = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { quantity } = req.body;
    if (quantity < 1) {
      await prisma.cartItem.deleteMany({ where: { id: parseInt(id), userId: req.user.id } });
      return res.json({ message: 'Item removed' });
    }
    const item = await prisma.cartItem.updateMany({
      where: { id: parseInt(id), userId: req.user.id },
      data: { quantity: parseInt(quantity) },
    });
    res.json(item);
  } catch (err) { next(err); }
};

const removeFromCart = async (req, res, next) => {
  try {
    const { id } = req.params;
    await prisma.cartItem.deleteMany({ where: { id: parseInt(id), userId: req.user.id } });
    res.json({ message: 'Item removed from cart' });
  } catch (err) { next(err); }
};

const clearCart = async (req, res, next) => {
  try {
    await prisma.cartItem.deleteMany({ where: { userId: req.user.id } });
    res.json({ message: 'Cart cleared' });
  } catch (err) { next(err); }
};

module.exports = { getCart, addToCart, updateCart, removeFromCart, clearCart };
