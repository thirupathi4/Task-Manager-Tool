const mongoose = require('mongoose');
const Item = require('../models/Item');

const isProduction = process.env.NODE_ENV === 'production';

const buildErrorResponse = (defaultMessage, error) => {
  const response = { message: defaultMessage };

  if (!isProduction && error?.message) {
    response.error = error.message;
  }

  return response;
};

const normalizePayload = (payload = {}) => {
  const updateData = {};

  if (payload.title !== undefined) {
    updateData.title = String(payload.title).trim();
  }

  if (payload.description !== undefined) {
    updateData.description = String(payload.description).trim();
  }

  if (payload.completed !== undefined) {
    updateData.completed = Boolean(payload.completed);
  }

  return updateData;
};

const createItem = async (req, res) => {
  try {
    const payload = normalizePayload(req.body);
    const { title } = payload;

    if (!title) {
      return res.status(400).json({ message: 'Title is required' });
    }

    const item = await Item.create(payload);

    return res.status(201).json({
      message: 'Item created successfully',
      data: item,
    });
  } catch (error) {
    return res.status(500).json(buildErrorResponse('Failed to create item', error));
  }
};

const getItems = async (req, res) => {
  try {
    const items = await Item.find().sort({ createdAt: -1 });

    return res.status(200).json({
      count: items.length,
      data: items,
    });
  } catch (error) {
    return res.status(500).json(buildErrorResponse('Failed to fetch items', error));
  }
};

const getItemById = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: 'Invalid item ID' });
    }

    const item = await Item.findById(id);

    if (!item) {
      return res.status(404).json({ message: 'Item not found' });
    }

    return res.status(200).json({
      data: item,
    });
  } catch (error) {
    return res.status(500).json(buildErrorResponse('Failed to fetch item', error));
  }
};

const updateItem = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: 'Invalid item ID' });
    }

    const updateData = normalizePayload(req.body);

    if (updateData.title !== undefined && !updateData.title) {
      return res.status(400).json({ message: 'Title cannot be empty' });
    }

    const item = await Item.findByIdAndUpdate(id, updateData, {
      new: true,
      runValidators: true,
    });

    if (!item) {
      return res.status(404).json({ message: 'Item not found' });
    }

    return res.status(200).json({
      message: 'Item updated successfully',
      data: item,
    });
  } catch (error) {
    return res.status(500).json(buildErrorResponse('Failed to update item', error));
  }
};

const deleteItem = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: 'Invalid item ID' });
    }

    const item = await Item.findByIdAndDelete(id);

    if (!item) {
      return res.status(404).json({ message: 'Item not found' });
    }

    return res.status(200).json({
      message: 'Item deleted successfully',
    });
  } catch (error) {
    return res.status(500).json(buildErrorResponse('Failed to delete item', error));
  }
};

module.exports = {
  createItem,
  getItems,
  getItemById,
  updateItem,
  deleteItem,
};
