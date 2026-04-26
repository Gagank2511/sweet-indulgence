const bcrypt = require('bcryptjs');
const prisma = require('../lib/prisma');

const getProfile = async (req, res, next) => {
  try {
    const user = await prisma.user.findUnique({
      where: { id: req.user.id },
      select: { id: true, name: true, email: true, avatar: true, createdAt: true },
    });
    res.json(user);
  } catch (err) { next(err); }
};

const updateProfile = async (req, res, next) => {
  try {
    const { name, avatar } = req.body;
    const user = await prisma.user.update({
      where: { id: req.user.id },
      data: { name, avatar },
      select: { id: true, name: true, email: true, avatar: true },
    });
    res.json(user);
  } catch (err) { next(err); }
};

const getWishlist = async (req, res, next) => {
  try {
    const items = await prisma.wishlistItem.findMany({
      where: { userId: req.user.id },
      include: { product: { include: { category: { select: { name: true } } } } },
    });
    res.json(items);
  } catch (err) { next(err); }
};

const toggleWishlist = async (req, res, next) => {
  try {
    const { productId } = req.body;
    const existing = await prisma.wishlistItem.findUnique({
      where: { userId_productId: { userId: req.user.id, productId: parseInt(productId) } },
    });
    if (existing) {
      await prisma.wishlistItem.delete({ where: { id: existing.id } });
      return res.json({ action: 'removed' });
    }
    const item = await prisma.wishlistItem.create({
      data: { userId: req.user.id, productId: parseInt(productId) },
      include: { product: true },
    });
    res.status(201).json({ action: 'added', item });
  } catch (err) { next(err); }
};

const getAddresses = async (req, res, next) => {
  try {
    const addresses = await prisma.address.findMany({ where: { userId: req.user.id } });
    res.json(addresses);
  } catch (err) { next(err); }
};

const addAddress = async (req, res, next) => {
  try {
    const { label, street, city, state, zip, country, isDefault } = req.body;
    if (isDefault) {
      await prisma.address.updateMany({ where: { userId: req.user.id }, data: { isDefault: false } });
    }
    const address = await prisma.address.create({
      data: { label, street, city, state, zip, country: country || 'US', isDefault: !!isDefault, userId: req.user.id },
    });
    res.status(201).json(address);
  } catch (err) { next(err); }
};

module.exports = { getProfile, updateProfile, getWishlist, toggleWishlist, getAddresses, addAddress };
