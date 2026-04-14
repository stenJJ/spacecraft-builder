import ItemCard from "./ItemCard";
import ItemAction from "./ItemAction";

function InventoryDisplay({ inventory, deleteItem }) {
  return (
    <div>
      <h2>Inventory</h2>

      {inventory.map((item) => (
        <div key={item.id}>
          <ItemCard item={item} />
          <ItemAction id={item.id} deleteItem={deleteItem} />
        </div>
      ))}
    </div>
  );
}

export default InventoryDisplay;