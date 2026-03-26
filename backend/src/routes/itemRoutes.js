const express = require('express');
const {
  createItem,
  getItems,
  getItemById,
  updateItem,
  deleteItem,
} = require('../controllers/itemController');

const router = express.Router();

router.route('/').post(createItem).get(getItems);
router.route('/:id').get(getItemById).put(updateItem).delete(deleteItem);

module.exports = router;