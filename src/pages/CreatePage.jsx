import { useState } from "react";
import { useNavigate } from "react-router-dom";

import { createPost } from "../services/postService";

import "./CreatePage.css";

function fileToBase64(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

export default function CreatePage() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    title: "",
    description: "",
    pickup_start_time: "",
    pickup_end_time: "",
    weight: "",
    id_category: "",
    original_price: "",
    current_price: "",
    quantity: "",
    tags: "",
  });

  const [images, setImages] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  function handleChange(e) {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  }

  async function handleImages(e) {
    setError("");

    const files = Array.from(e.target.files || []);

    const base64Images = await Promise.all(
      files.map((file) => fileToBase64(file))
    );

    setImages(base64Images);
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setLoading(true);

    const payload = {
      ...form,

      pickup_start_time: new Date(
        form.pickup_start_time
      ).toISOString(),
      pickup_end_time: new Date(
        form.pickup_end_time
      ).toISOString(),

      id_category: Number(form.id_category),
      weight: Number(form.weight),
      original_price: Number(form.original_price),
      current_price: Number(form.current_price),
      quantity: Number(form.quantity),

      tags: form.tags
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean),

      images,
    };

    try {
      await createPost(payload);
      navigate("/");
    } catch (err) {
      console.error(err);

      const message =
        err?.response?.data?.message ||
        err?.response?.data?.error ||
        err?.message ||
        "Failed to create post";

      if (message.toLowerCase().includes("food")) {
        setError("Your images must contain food-related content.");
      } else {
        setError(message);
      }
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="create-page">
      <form className="create-card" onSubmit={handleSubmit}>
        <h1>Create Post</h1>

        {error && <div className="error">{error}</div>}

        <input
          name="title"
          placeholder="Title"
          value={form.title}
          onChange={handleChange}
          required
        />

        <textarea
          name="description"
          placeholder="Description"
          value={form.description}
          onChange={handleChange}
          required
        />

        <input
          name="id_category"
          type="number"
          placeholder="Category ID"
          value={form.id_category}
          onChange={handleChange}
          required
        />

        <label>
          Pickup Start
          <input
            type="datetime-local"
            name="pickup_start_time"
            value={form.pickup_start_time}
            onChange={handleChange}
            required
          />
        </label>

        <label>
          Pickup End
          <input
            type="datetime-local"
            name="pickup_end_time"
            value={form.pickup_end_time}
            onChange={handleChange}
            required
          />
        </label>

        <input
          name="weight"
          type="number"
          step="0.01"
          placeholder="Weight"
          value={form.weight}
          onChange={handleChange}
          required
        />

        <input
          name="quantity"
          type="number"
          placeholder="Quantity"
          value={form.quantity}
          onChange={handleChange}
          required
        />

        <input
          name="original_price"
          type="number"
          step="0.01"
          placeholder="Original Price"
          value={form.original_price}
          onChange={handleChange}
          required
        />

        <input
          name="current_price"
          type="number"
          step="0.01"
          placeholder="Current Price"
          value={form.current_price}
          onChange={handleChange}
          required
        />

        <input
          name="tags"
          placeholder="Tags (comma separated)"
          value={form.tags}
          onChange={handleChange}
        />

        <input
          type="file"
          multiple
          accept="image/*"
          onChange={handleImages}
        />

        <div className="preview">
          {images.map((img, i) => (
            <img key={i} src={img} alt={`Preview ${i + 1}`} />
          ))}
        </div>

        <button type="submit" disabled={loading}>
          {loading ? "Creating..." : "Create"}
        </button>
      </form>
    </div>
  );
}