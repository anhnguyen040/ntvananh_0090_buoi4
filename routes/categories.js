var express = require('express');
var router = express.Router();
let { categories, products } = require('../utils/data');
let slugify = require('slugify');
let { IncrementalId } = require('../utils/IncrementalIdHandler');

/**
 * GET PRODUCTS BY CATEGORY ID
 * PHẢI ĐẶT TRÊN CÙNG
 * /api/v1/categories/:id/products
 */
router.get('/:id/products', (req, res) => {
  let result = products.filter(p =>
    !p.isDeleted && p.category.id == req.params.id
  );
  res.json(result);
});

/**
 * GET ALL (query theo name)
 */
router.get('/', (req, res) => {
  let nameQ = req.query.name || '';
  let result = categories.filter(c =>
    !c.isDeleted &&
    c.name.toLowerCase().includes(nameQ.toLowerCase())
  );
  res.json(result);
});

/**
 * GET BY SLUG
 */
router.get('/slug/:slug', (req, res) => {
  let cat = categories.find(c =>
    !c.isDeleted && c.slug === req.params.slug
  );
  cat ? res.json(cat) : res.status(404).json({ message: 'SLUG NOT FOUND' });
});

/**
 * GET BY ID
 */
router.get('/:id', (req, res) => {
  let cat = categories.find(c =>
    !c.isDeleted && c.id == req.params.id
  );
  cat ? res.json(cat) : res.status(404).json({ message: 'ID NOT FOUND' });
});

/**
 * CREATE
 */
router.post('/', (req, res) => {
  let newCat = {
    id: IncrementalId(categories),
    name: req.body.name,
    slug: slugify(req.body.name, { lower: true }),
    image: req.body.image,
    creationAt: new Date(),
    updatedAt: new Date(),
    isDeleted: false
  };
  categories.push(newCat);
  res.status(201).json(newCat);
});

/**
 * EDIT
 */
router.put('/:id', (req, res) => {
  let cat = categories.find(c => c.id == req.params.id);
  if (!cat) return res.status(404).json({ message: 'ID NOT FOUND' });

  Object.assign(cat, req.body, { updatedAt: new Date() });
  res.json(cat);
});

/**
 * DELETE (soft delete)
 */
router.delete('/:id', (req, res) => {
  let cat = categories.find(c => c.id == req.params.id);
  if (!cat) return res.status(404).json({ message: 'ID NOT FOUND' });

  cat.isDeleted = true;
  res.json(cat);
});

module.exports = router;
