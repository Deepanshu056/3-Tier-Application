const Item = require('../models/Item');

exports.getItems = async (req, res) => {
  try {
    const items = await Item.find({ userId: req.user.id }).sort({ createdAt: -1 });
    res.json(items);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.createItem = async (req, res) => {
  try {
    const { title, description } = req.body;
    
    const item = new Item({
      title,
      description,
      userId: req.user.id,
    });
    
    await item.save();
    res.status(201).json(item);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.updateItem = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, description } = req.body;
    
    const item = await Item.findOne({ _id: id, userId: req.user.id });
    
    if (!item) {
      return res.status(404).json({ message: 'Item not found' });
    }
    
    item.title = title || item.title;
    item.description = description || item.description;
    await item.save();
    
    res.json(item);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.deleteItem = async (req, res) => {
  try {
    const { id } = req.params;
    
    const item = await Item.findOneAndDelete({ _id: id, userId: req.user.id });
    
    if (!item) {
      return res.status(404).json({ message: 'Item not found' });
    }
    
    res.json({ message: 'Item deleted successfully' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};