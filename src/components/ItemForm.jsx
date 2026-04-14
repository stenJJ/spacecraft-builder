import { useState } from "react";

function ItemForm({ addItem }) {
  const [formData, setFormData] = useState({
    name: "",
    quantity: "",
    purpose: ""
  });

  const [errors, setErrors] = useState({
    name: false,
    quantity: false,
    purpose: false
  });

  function handleChange(event) {
    const { name, value } = event.target;

    setFormData((oldData) => ({
      ...oldData,
      [name]: value
    }));
  }

  function handleSubmit(event) {
    event.preventDefault();

    const newErrors = {
      name: !formData.name,
      quantity: !formData.quantity,
      purpose: !formData.purpose
    };

    setErrors(newErrors);

    if (newErrors.name || newErrors.quantity || newErrors.purpose) {
      return;
    }

    addItem({
      id: Date.now(),
      name: formData.name,
      quantity: formData.quantity,
      purpose: formData.purpose
    });

    setFormData({
      name: "",
      quantity: "",
      purpose: ""
    });

    setErrors({
      name: false,
      quantity: false,
      purpose: false
    });
  }

  return (
    <form onSubmit={handleSubmit}>
      <div>
        <input
          name="name"
          placeholder="Item name"
          value={formData.name}
          onChange={handleChange}
          style={{ border: errors.name ? "2px solid red" : "" }}
        />
      </div>

      <div>
        <input
          name="quantity"
          type="number"
          placeholder="Quantity"
          value={formData.quantity}
          onChange={handleChange}
          style={{ border: errors.quantity ? "2px solid red" : "" }}
        />
      </div>

      <div>
        <input
          name="purpose"
          placeholder="Purpose"
          value={formData.purpose}
          onChange={handleChange}
          style={{ border: errors.purpose ? "2px solid red" : "" }}
        />
      </div>

      <button>Add Item</button>
    </form>
  );
}

export default ItemForm;