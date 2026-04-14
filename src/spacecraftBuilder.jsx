import { useState } from "react";
import ItemForm from "./components/ItemForm";
import InventoryDisplay from "./components/InventoryDisplay";

function SpacecraftBuilder() {
  const [inventory, setInventory] = useState([]);

  function addItem(newItem) {
    setInventory((oldInventory) => [...oldInventory, newItem]);
  }

  function deleteItem(id) {
    setInventory((oldInventory) =>
      oldInventory.filter((item) => item.id !== id)
    );
  }

  return (
    <div>
      <h1>Spacecraft Builder</h1>
      <ItemForm addItem={addItem} />
      <InventoryDisplay inventory={inventory} deleteItem={deleteItem} />
    </div>
  );
}

export default SpacecraftBuilder;