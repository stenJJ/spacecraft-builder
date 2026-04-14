function ItemAction({ id, deleteItem }) {
  return (
    <button onClick={() => deleteItem(id)}>
      Delete
    </button>
  );
}

export default ItemAction;