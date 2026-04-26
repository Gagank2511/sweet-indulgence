const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcryptjs');

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Seeding database...');

  // ── Categories ──────────────────────────────────────────────────────────────
  const categories = await Promise.all([
    prisma.category.upsert({ where: { slug: 'cakes' }, update: {}, create: { name: 'Cakes', slug: 'cakes', description: 'Artisanal signature cakes', imageUrl: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=400' } }),
    prisma.category.upsert({ where: { slug: 'macarons' }, update: {}, create: { name: 'Macarons', slug: 'macarons', description: 'French artisan macarons', imageUrl: 'https://images.unsplash.com/photo-1569864358642-9d1684040f43?w=400' } }),
    prisma.category.upsert({ where: { slug: 'pastries' }, update: {}, create: { name: 'Pastries', slug: 'pastries', description: 'Gourmet pastries', imageUrl: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=400' } }),
    prisma.category.upsert({ where: { slug: 'chocolates' }, update: {}, create: { name: 'Chocolates', slug: 'chocolates', description: 'Premium chocolates', imageUrl: 'https://images.unsplash.com/photo-1481391319762-47dff72954d9?w=400' } }),
    prisma.category.upsert({ where: { slug: 'seasonal' }, update: {}, create: { name: 'Seasonal', slug: 'seasonal', description: 'Seasonal specials', imageUrl: 'https://images.unsplash.com/photo-1606983340126-99ab4feaa64a?w=400' } }),
  ]);
  const [cakesCat, macaronsCat, pastriesCat, chocolatesCat, seasonalCat] = categories;

  // ── Products ────────────────────────────────────────────────────────────────
  const products = [
    { name: 'Velvet Rose Macarons', slug: 'velvet-rose-macarons', description: 'Delicate almond shells filled with infused organic rose petal buttercream.', price: 24.00, imageUrl: 'https://images.unsplash.com/photo-1569864358642-9d1684040f43?w=600', rating: 4.9, reviewCount: 124, isPopular: true, badge: 'POPULAR', categoryId: macaronsCat.id, isOrganic: true, isArtisan: true, stock: 50 },
    { name: 'Midnight Truffle Cake', slug: 'midnight-truffle-cake', description: 'Dark chocolate mousse layered with hazelnut praline and mirror glaze.', price: 65.00, imageUrl: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=600', rating: 4.8, reviewCount: 98, isNew: true, badge: 'NEW', categoryId: cakesCat.id, isArtisan: true, stock: 20 },
    { name: 'Golden Honey Tart', slug: 'golden-honey-tart', description: 'Buttery tart shell with lavender-infused honey custard and seasonal fruits.', price: 18.50, imageUrl: 'https://images.unsplash.com/photo-1519915028121-7d3463d20b13?w=600', rating: 4.7, reviewCount: 76, categoryId: pastriesCat.id, isOrganic: true, stock: 40 },
    { name: 'Sicilian Pistachio Eclair', slug: 'sicilian-pistachio-eclair', description: 'Choux pastry filled with rich Sicilian pistachio cream, topped with emerald glaze.', price: 12.00, imageUrl: 'https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=600', rating: 4.8, reviewCount: 134, isPopular: true, badge: 'POPULAR', categoryId: pastriesCat.id, isArtisan: true, stock: 60 },
    { name: 'Champagne Strawberry Mousse', slug: 'champagne-strawberry-mousse', description: 'Light mousse cake with champagne-soaked strawberries and vanilla bean cream.', price: 44.00, imageUrl: 'https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=600', rating: 4.9, reviewCount: 134, categoryId: cakesCat.id, isOrganic: true, isArtisan: true, stock: 15 },
    { name: 'Vanilla Bean Croissant', slug: 'vanilla-bean-croissant', description: 'Laminated butter pastry with Madagascar vanilla bean and flaky golden layers.', price: 8.50, imageUrl: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=600', rating: 4.6, reviewCount: 134, categoryId: pastriesCat.id, isArtisan: true, stock: 80 },
    { name: 'Artisanal Praline Box', slug: 'artisanal-praline-box', description: 'Handcrafted selection of Belgian dark chocolate pralines with seasonal fillings.', price: 35.00, imageUrl: 'https://images.unsplash.com/photo-1481391319762-47dff72954d9?w=600', rating: 4.8, reviewCount: 134, isNew: true, categoryId: chocolatesCat.id, isArtisan: true, stock: 30 },
    { name: 'Lemon Lavender Scones', slug: 'lemon-lavender-scones', description: 'Tender scones with candied lemon zest and Provençal lavender, served with clotted cream.', price: 14.00, imageUrl: 'https://images.unsplash.com/photo-1586444248902-2f64eddc13df?w=600', rating: 4.5, reviewCount: 134, categoryId: pastriesCat.id, stock: 45 },
    { name: 'Raspberry Rose Tart', slug: 'raspberry-rose-tart', description: 'Crisp pastry shell with rose petal custard and fresh raspberry coulis.', price: 22.00, imageUrl: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?w=600', rating: 4.7, reviewCount: 134, isPopular: true, badge: 'POPULAR', categoryId: pastriesCat.id, isOrganic: true, isArtisan: true, stock: 35 },
    { name: 'Caramel Pecan Brownie', slug: 'caramel-pecan-brownie', description: 'Fudgy dark chocolate brownie with sea salt caramel swirl and candied pecans.', price: 9.50, imageUrl: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=600', rating: 4.8, reviewCount: 134, isNew: true, categoryId: chocolatesCat.id, stock: 55 },
    { name: 'Matcha Opera Cake', slug: 'matcha-opera-cake', description: 'Japanese-inspired opera cake with ceremonial matcha buttercream and white chocolate.', price: 58.00, imageUrl: 'https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?w=600', rating: 4.8, reviewCount: 134, isNew: true, categoryId: cakesCat.id, isArtisan: true, stock: 12 },
    { name: 'Blueberry Lemon Muffins', slug: 'blueberry-lemon-muffins', description: 'Light and fluffy muffins bursting with wild blueberries and fresh lemon zest.', price: 7.00, imageUrl: 'https://images.unsplash.com/photo-1607958996333-41aef7caefaa?w=600', rating: 4.4, reviewCount: 134, categoryId: pastriesCat.id, stock: 70 },
    { name: 'Hazelnut Praline Macaron', slug: 'hazelnut-praline-macaron', description: 'Crisp macaron shells with Piedmont hazelnut praline and dark chocolate ganache.', price: 26.00, imageUrl: 'https://images.unsplash.com/photo-1569864358642-9d1684040f43?w=600', rating: 4.8, reviewCount: 134, isNew: true, categoryId: macaronsCat.id, isArtisan: true, stock: 40 },
    { name: 'Dark Chocolate Souffle', slug: 'dark-chocolate-souffle', description: 'Warm, cloud-like souffle with 70% Ecuadorian dark chocolate and vanilla ice cream.', price: 16.00, imageUrl: 'https://images.unsplash.com/photo-1587314168485-3236d6710814?w=600', rating: 4.8, reviewCount: 134, isPopular: true, badge: 'POPULAR', categoryId: chocolatesCat.id, isGlutenFree: true, stock: 25 },
    { name: 'Coconut Cloud Cake', slug: 'coconut-cloud-cake', description: 'Light coconut sponge layered with passion fruit curd and toasted coconut flakes.', price: 60.00, imageUrl: 'https://images.unsplash.com/photo-1621303837174-89787a7d4729?w=600', rating: 5.0, reviewCount: 134, categoryId: cakesCat.id, isGlutenFree: true, isArtisan: true, stock: 10 },
    { name: 'Gingerbread Cookies', slug: 'gingerbread-cookies', description: 'Warmly spiced gingerbread cookies with hand-painted royal icing decorations.', price: 10.00, imageUrl: 'https://images.unsplash.com/photo-1607920592519-bab8a0817e49?w=600', rating: 4.5, reviewCount: 134, categoryId: seasonalCat.id, stock: 100 },
    { name: 'Wildberry Mousse Cake', slug: 'wildberry-mousse-cake', description: 'Layers of mixed berry compote, vanilla mousse, and almond dacquoise.', price: 42.00, imageUrl: 'https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=600', rating: 4.9, reviewCount: 124, isPopular: true, badge: 'Popular', categoryId: cakesCat.id, isOrganic: true, stock: 18 },
    { name: 'Salted Caramel Eclair', slug: 'salted-caramel-eclair', description: 'Classic choux with house-made salted caramel cream and bronze glaze.', price: 6.50, imageUrl: 'https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=600', rating: 4.8, reviewCount: 124, categoryId: pastriesCat.id, isArtisan: true, stock: 65 },
    { name: 'Velvet Rose Cupcake', slug: 'velvet-rose-cupcake', description: 'Red velvet cupcake with cream cheese frosting and crystallized rose petals.', price: 4.95, imageUrl: 'https://images.unsplash.com/photo-1587668178277-295251f900ce?w=600', rating: 4.7, reviewCount: 124, isNew: true, categoryId: cakesCat.id, stock: 90 },
    { name: 'Noir Chocolate Truffles', slug: 'noir-chocolate-truffles', description: 'Hand-rolled dark chocolate truffles dusted with organic cocoa and edible gold.', price: 28.00, imageUrl: 'https://images.unsplash.com/photo-1481391319762-47dff72954d9?w=600', rating: 4.9, reviewCount: 124, isBestseller: true, categoryId: chocolatesCat.id, isArtisan: true, stock: 45 },
  ];

  for (const p of products) {
    await prisma.product.upsert({ where: { slug: p.slug }, update: {}, create: { ...p, isActive: true } });
  }

  // ── Owner account ────────────────────────────────────────────────────────────
  const ownerPwd = await bcrypt.hash('owner123', 12);
  await prisma.user.upsert({
    where: { email: 'owner@sweetindulgence.com' },
    update: {},
    create: {
      name: 'Charlotte Dubois',
      email: 'owner@sweetindulgence.com',
      password: ownerPwd,
      role: 'owner',  // ← OWNER ROLE
    },
  });

  // ── Demo customer ────────────────────────────────────────────────────────────
  const customerPwd = await bcrypt.hash('password123', 12);
  await prisma.user.upsert({
    where: { email: 'demo@sweetindulgence.com' },
    update: {},
    create: {
      name: 'Sophie Williams',
      email: 'demo@sweetindulgence.com',
      password: customerPwd,
      role: 'customer',
      addresses: {
        create: [
          { label: 'Home', street: '245 Rosewood Lane', city: 'Beverly Hills', state: 'CA', zip: '90210', isDefault: true },
          { label: 'Work', street: '100 Wilshire Blvd Suite 2100', city: 'Santa Monica', state: 'CA', zip: '90401' },
        ],
      },
    },
  });

  console.log('✅ Seed complete!');
  console.log('   👑 Owner:    owner@sweetindulgence.com  / owner123');
  console.log('   🛍️  Customer: demo@sweetindulgence.com   / password123');
}

main().catch(console.error).finally(() => prisma.$disconnect());
