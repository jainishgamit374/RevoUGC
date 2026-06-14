const express = require('express');
const { Product } = require('../models/Product');
const { cacheMiddleware } = require('../middleware/cacheResponse');

const router = express.Router();

/**
 * GET /api/products
 * Optimizations:
 * - pagination
 * - field projection via select
 * - lean() for faster read-only response
 */
router.get('/', cacheMiddleware({ ttl: 120 }), async (req, res) => {
  try {
    const page = Math.max(Number(req.query.page) || 1, 1);
    const limit = Math.min(Math.max(Number(req.query.limit) || 20, 1), 100);
    const skip = (page - 1) * limit;

    const category = req.query.category;
    const sortBy = req.query.sortBy || 'createdAt';
    const sortOrder = req.query.sortOrder === 'asc' ? 1 : -1;

    const filter = { isActive: true };
    if (category) filter.category = category;

    const [items, total] = await Promise.all([
      Product.find(filter)
        .select('name slug category brand price rating thumbnail createdAt')
        .sort({ [sortBy]: sortOrder })
        .skip(skip)
        .limit(limit)
        .lean(),
      Product.countDocuments(filter),
    ]);

    res.json({
      data: items,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.get('/:slug', cacheMiddleware({ ttl: 300 }), async (req, res) => {
  try {
    const product = await Product.findOne({ slug: req.params.slug, isActive: true })
      .select('name slug category brand price rating description thumbnail createdAt')
      .lean();

    if (!product) {
      return res.status(404).json({ error: 'Product not found' });
    }

    return res.json(product);
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
});

module.exports = {
  productsRouter: router,
};
