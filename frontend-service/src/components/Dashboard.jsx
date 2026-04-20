import React, { useState, useEffect } from 'react';
import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3002';

function Dashboard({ user, onLogout, token }) {
  const [items, setItems] = useState([]);
  const [newItem, setNewItem] = useState({ title: '', description: '' });
  const [editingId, setEditingId] = useState(null);
  const [editForm, setEditForm] = useState({ title: '', description: '' });

  useEffect(() => {
    fetchItems();
  }, []);

  const fetchItems = async () => {
    try {
      const response = await axios.get(`${API_URL}/api/items`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setItems(response.data);
    } catch (error) {
      console.error('Error fetching items:', error);
    }
  };

  const createItem = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post(`${API_URL}/api/items`, newItem, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setItems([response.data, ...items]);
      setNewItem({ title: '', description: '' });
    } catch (error) {
      console.error('Error creating item:', error);
    }
  };

  const updateItem = async (id) => {
    try {
      const response = await axios.put(`${API_URL}/api/items/${id}`, editForm, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setItems(items.map(item => item._id === id ? response.data : item));
      setEditingId(null);
      setEditForm({ title: '', description: '' });
    } catch (error) {
      console.error('Error updating item:', error);
    }
  };

  const deleteItem = async (id) => {
    if (window.confirm('Are you sure?')) {
      try {
        await axios.delete(`${API_URL}/api/items/${id}`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        setItems(items.filter(item => item._id !== id));
      } catch (error) {
        console.error('Error deleting item:', error);
      }
    }
  };

  const startEdit = (item) => {
    setEditingId(item._id);
    setEditForm({ title: item.title, description: item.description });
  };

  return (
    <div className="container">
      <div className="dashboard">
        <div className="dashboard-header">
          <div>
            <h1>Welcome, {user.name}!</h1>
            <p>Email: {user.email}</p>
          </div>
          <button onClick={onLogout} className="logout-btn">Logout</button>
        </div>

        <div className="item-form">
          <h3>Create New Item</h3>
          <form onSubmit={createItem}>
            <input
              type="text"
              placeholder="Title"
              value={newItem.title}
              onChange={(e) => setNewItem({ ...newItem, title: e.target.value })}
              required
            />
            <textarea
              placeholder="Description"
              value={newItem.description}
              onChange={(e) => setNewItem({ ...newItem, description: e.target.value })}
              required
            />
            <button type="submit">Create Item</button>
          </form>
        </div>

        <div>
          <h3>Your Items</h3>
          {items.length === 0 ? (
            <p>No items yet. Create your first item!</p>
          ) : (
            <ul className="item-list">
              {items.map(item => (
                <li key={item._id} className="item-item">
                  {editingId === item._id ? (
                    <div>
                      <input
                        type="text"
                        value={editForm.title}
                        onChange={(e) => setEditForm({ ...editForm, title: e.target.value })}
                        placeholder="Title"
                      />
                      <textarea
                        value={editForm.description}
                        onChange={(e) => setEditForm({ ...editForm, description: e.target.value })}
                        placeholder="Description"
                      />
                      <div className="item-actions">
                        <button onClick={() => updateItem(item._id)} className="edit-btn">Save</button>
                        <button onClick={() => setEditingId(null)} className="delete-btn">Cancel</button>
                      </div>
                    </div>
                  ) : (
                    <div>
                      <div className="item-title">{item.title}</div>
                      <div className="item-description">{item.description}</div>
                      <div className="item-actions">
                        <button onClick={() => startEdit(item)} className="edit-btn">Edit</button>
                        <button onClick={() => deleteItem(item._id)} className="delete-btn">Delete</button>
                      </div>
                    </div>
                  )}
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}

export default Dashboard;