function ItemCard({ item }) {
  return (
    <div>
      <p>Name: {item.name}</p>
      <p>Quantity: {item.quantity}</p>
      <p>Purpose: {item.purpose}</p>
    </div>
  );
}

export default ItemCard;