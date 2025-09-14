import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { addItem, removeItem, updateQuantity } from '../redux/cartSlice';
import CartItem from './CartItem';

const Cart = () => {
  const items = useSelector((state) => state.cart.items);
  const dispatch = useDispatch();

  // For adding new items - simple input form
  const [newItemName, setNewItemName] = useState('');
  const [newItemPrice, setNewItemPrice] = useState('');
  const [newItemQty, setNewItemQty] = useState(1);

  const handleAddItem = () => {
    if (!newItemName.trim() || !newItemPrice || newItemPrice <= 0 || newItemQty <= 0) return;

    dispatch(addItem({
      id: Date.now(), // simple unique id
      name: newItemName,
      price: parseFloat(newItemPrice),
      quantity: newItemQty,
    }));

    // Reset form
    setNewItemName('');
    setNewItemPrice('');
    setNewItemQty(1);
  };

  const handleRemove = (id) => dispatch(removeItem(id));
  const handleUpdateQty = (id, qty) => dispatch(updateQuantity({ id, quantity: qty }));

  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <div style={{ maxWidth: 500, margin: '40px auto', fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif" }}>
      <h2 style={{ textAlign: 'center', marginBottom: 20 }}>Shopping Cart</h2>

      <div style={{ marginBottom: 20 }}>
        <input
          type="text"
          placeholder="Item name"
          value={newItemName}
          onChange={(e) => setNewItemName(e.target.value)}
          style={{ marginRight: 8, padding: 8 }}
        />
        <input
          type="number"
          placeholder="Price"
          value={newItemPrice}
          onChange={(e) => setNewItemPrice(e.target.value)}
          style={{ marginRight: 8, width: 80, padding: 8 }}
        />
        <input
          type="number"
          placeholder="Quantity"
          value={newItemQty}
          min={1}
          onChange={(e) => setNewItemQty(Number(e.target.value))}
          style={{ marginRight: 8, width: 80, padding: 8 }}
        />
        <button onClick={handleAddItem} style={{ padding: '8px 12px' }}>
          Add Item
        </button>
      </div>

      <div>
        {items.length === 0 ? (
          <p style={{ textAlign: 'center' }}>Your cart is empty.</p>
        ) : (
          items.map((item) => (
            <CartItem
              key={item.id}
              item={item}
              onRemove={handleRemove}
              onUpdateQuantity={handleUpdateQty}
            />
          ))
        )}
      </div>

      <h3 style={{ textAlign: 'right', marginTop: 20 }}>
        Total: ${total.toFixed(2)}
      </h3>
    </div>
  );
};

export default Cart;
