import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

import { getPost, updatePost } from "../services/postService";

import "./CreatePage.css";

function fileToBase64(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

function formatForDateTimeLocal(dateString) {
  if (!dateString) return "";

  const date = new Date(dateString);

  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  const hours = String(date.getHours()).padStart(2, "0");
  const minutes = String(date.getMinutes()).padStart(2, "0");

  return `${year}-${month}-${day}T${hours}:${minutes}`;
}

export default function EditPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    title: "",
    description: "",
    id_category: "",
    pickup_start_time: "",
    pickup_end_time: "",
    weight: "",
    quantity: "",
    original_price: "",
    current_price: "",
    tags: "",
  });

  const [images, setImages] = useState([]);

  useEffect(() => {
    getPost(id).then((data) => {
      const p = data.post || data;

      setForm({
        title: p.title ?? "",
        description: p.description ?? "",
        id_category: p.category?.id_category ?? "",

        pickup_start_time: formatForDateTimeLocal(
          p.pickup_start_time
        ),
        pickup_end_time: formatForDateTimeLocal(
          p.pickup_end_time
        ),

        weight: p.weight ?? "",
        quantity: p.quantity ?? "",
        original_price: p.original_price ?? "",
        current_price: p.current_price ?? "",
        tags: (p.tags || []).map((t) => t.name).join(", "),
      });

      if (p.images?.length) {
        setImages(p.images.map((img) => img.s3_link));
      }
    });
  }, [id]);

  function handleChange(e) {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  }

  async function handleImages(e) {
    const files = Array.from(e.target.files || []);

    const base64Images = await Promise.all(
      files.map((file) => fileToBase64(file))
    );

    setImages(base64Images);
  }

  async function handleSubmit(e) {
    e.preventDefault();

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
      quantity: Number(form.quantity),
      original_price: Number(form.original_price),
      current_price: Number(form.current_price),

      tags: form.tags
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean),

      images,
    };

    await updatePost(id, payload);
    navigate(`/post/${id}`);
  }

  return (
    <div className="create-page">
      <form className="create-card" onSubmit={handleSubmit}>
        <h1>Edit Post</h1>

        <input
          name="title"
          value={form.title}
          placeholder="Title"
          onChange={handleChange}
        />

        <textarea
          name="description"
          value={form.description}
          placeholder="Description"
          onChange={handleChange}
        />

        <input
          name="id_category"
          type="number"
          value={form.id_category}
          placeholder="Category ID"
          onChange={handleChange}
        />

        <label>
          Pickup Start
          <input
            type="datetime-local"
            name="pickup_start_time"
            value={form.pickup_start_time}
            onChange={handleChange}
          />
        </label>

        <label>
          Pickup End
          <input
            type="datetime-local"
            name="pickup_end_time"
            value={form.pickup_end_time}
            onChange={handleChange}
          />
        </label>

        <input
          name="weight"
          type="number"
          step="0.01"
          value={form.weight}
          placeholder="Weight"
          onChange={handleChange}
        />

        <input
          name="quantity"
          type="number"
          value={form.quantity}
          placeholder="Quantity"
          onChange={handleChange}
        />

        <input
          name="original_price"
          type="number"
          step="0.01"
          value={form.original_price}
          placeholder="Original Price"
          onChange={handleChange}
        />

        <input
          name="current_price"
          type="number"
          step="0.01"
          value={form.current_price}
          placeholder="Current Price"
          onChange={handleChange}
        />

        <input
          name="tags"
          value={form.tags}
          placeholder="Tags (comma separated)"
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

        <button type="submit">Save</button>
      </form>
    </div>
  );
}