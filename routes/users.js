var express = require('express');
var router = express.Router();
const { dataUser } = require('../data2_fixed');

router.get('/', function (req, res, next) {
  res.json(dataUser);
});

router.get('/:username', function (req, res, next) {
  const u = dataUser.find((x) => x.username === req.params.username);
  if (!u) return res.status(404).json({ message: 'User not found' });
  res.json(u);
});

router.post('/', function (req, res, next) {
  const body = req.body;
  if (!body || !body.username) return res.status(400).json({ message: 'username required' });
  if (dataUser.find((x) => x.username === body.username)) return res.status(409).json({ message: 'username exists' });
  const now = new Date().toISOString();
  const newUser = Object.assign({}, body, { creationAt: now, updatedAt: now });
  dataUser.push(newUser);
  res.status(201).json(newUser);
});

router.put('/:username', function (req, res, next) {
  const idx = dataUser.findIndex((x) => x.username === req.params.username);
  if (idx === -1) return res.status(404).json({ message: 'User not found' });
  const now = new Date().toISOString();
  const updated = Object.assign({}, dataUser[idx], req.body, { updatedAt: now });
  dataUser[idx] = updated;
  res.json(updated);
});

router.delete('/:username', function (req, res, next) {
  const idx = dataUser.findIndex((x) => x.username === req.params.username);
  if (idx === -1) return res.status(404).json({ message: 'User not found' });
  const removed = dataUser.splice(idx, 1)[0];
  res.json(removed);
});

module.exports = router;
