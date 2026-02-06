var express = require('express');
var router = express.Router();
let { products } = require('../utils/data');
let slugify = require('slugify');
let { IncrementalId } = require('../utils/IncrementalIdHandler');

/**
 * GET ALL
 */
router.get('/', (req, res) => {
  res.json(products.filter(p => !p.isDeleted));
});

/**
 * GET BY ID
 */
router.get('/:id', (req, res) => {
  let p = products.find(p => !p.isDeleted && p.id == req.params.id);
  p ? res.json(p) : res.status(404).json({ message: 'ID NOT FOUND' });
});

/**
 * GET BY SLUG
 */
router.get('/slug/:slug', (req, res) => {
  let p = products.find(p => !p.isDeleted && p.slug === req.params.slug);
  p ? res.json(p) : res.status(404).json({ message: 'SLUG NOT FOUND' });
});

/**
 * CREATE
 */
router.post('/', (req, res) => {
  let newP = {
    id: IncrementalId(products),
    title: req.body.title,
    slug: slugify(req.body.title, { lower: true }),
    price: req.body.price,
    category: req.body.category,
    isDeleted: false
  };
  products.push(newP);
  res.status(201).json(newP);
});

/**
 * EDIT
 */
router.put('/:id', (req, res) => {
  let p = products.find(p => p.id == req.params.id);
  if (!p) return res.status(404).json({ message: 'ID NOT FOUND' });

  Object.assign(p, req.body);
  res.json(p);
});

/**
 * DELETE
 */
router.delete('/:id', (req, res) => {
  let p = products.find(p => p.id == req.params.id);
  if (!p) return res.status(404).json({ message: 'ID NOT FOUND' });

  p.isDeleted = true;
  res.json(p);
});

module.exports = router;
