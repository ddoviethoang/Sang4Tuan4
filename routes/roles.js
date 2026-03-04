var express = require('express');
var router = express.Router();
const { dataRole, dataUser } = require('../data2_fixed');

function nextRoleId() {
  // role ids are like 'r1', 'r2' — compute next numeric suffix
  const nums = dataRole.map(r => parseInt((r.id || '').replace(/^r/, '') || '0'));
  const max = nums.length ? Math.max(...nums) : 0;
  return 'r' + (max + 1);
}

router.get('/', function (req, res, next) {
  res.json(dataRole);
});

router.get('/:id', function (req, res, next) {
  const r = dataRole.find((x) => x.id === req.params.id);
  if (!r) return res.status(404).json({ message: 'Role not found' });
  res.json(r);
});

router.post('/', function (req, res, next) {
  const body = req.body;
  if (!body || !body.name) return res.status(400).json({ message: 'name required' });
  const now = new Date().toISOString();
  const newRole = {
    id: nextRoleId(),
    name: body.name,
    description: body.description || '',
    creationAt: now,
    updatedAt: now
  };
  dataRole.push(newRole);
  res.status(201).json(newRole);
});

router.put('/:id', function (req, res, next) {
  const idx = dataRole.findIndex((x) => x.id === req.params.id);
  if (idx === -1) return res.status(404).json({ message: 'Role not found' });
  const now = new Date().toISOString();
  const updated = Object.assign({}, dataRole[idx], req.body, { updatedAt: now });
  dataRole[idx] = updated;
  res.json(updated);
});

router.delete('/:id', function (req, res, next) {
  const idx = dataRole.findIndex((x) => x.id === req.params.id);
  if (idx === -1) return res.status(404).json({ message: 'Role not found' });
  const removed = dataRole.splice(idx, 1)[0];
  res.json(removed);
});

// GET /roles/:id/users -> users with role id
router.get('/:id/users', function (req, res, next) {
  const roleId = req.params.id;
  const users = dataUser.filter(u => u.role && u.role.id === roleId);
  res.json(users);
});

module.exports = router;
