import React from 'react';

const CartItem = ({ item, onRemove, onUpdateQuantity }) => {
  return (
    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 12, alignItems: 'center' }}>
      <div>
        <strong>{item.name}</strong> - ${item.price.toFixed(2)}
      </div>
      <div>
        <input
          type="number"
          value={item.quantity}
          min={1}
          onChange={(e) => onUpdateQuantity(item.id, Number(e.target.value))}
          style={{ width: '60px', marginRight: '10px' }}
        />
        <button onClick={() => onRemove(item.id)}>Remove</button>
      </div>
    </div>
  );
};

export default CartItem;
