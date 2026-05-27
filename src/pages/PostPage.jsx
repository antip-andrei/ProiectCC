import { useEffect, useState } from "react";
import { useParams, useLocation, useNavigate } from "react-router-dom";

import { getPost } from "../services/postService";
import { isReserved, reservePost, unreservePost } from "../services/reservationService";

import { isLoggedIn } from "../auth";

import "./PostPage.css";

export default function PostPage() {
  const { id } = useParams();
  const location = useLocation();
  const navigate = useNavigate();

  const [post, setPost] = useState(null);
  const [reserved, setReserved] = useState(false);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [actionLoading, setActionLoading] = useState(false);

  const [activeImage, setActiveImage] = useState(0);

  const logged = isLoggedIn();

  async function loadData() {
    setLoading(true);
    setError(null);

    try {
      const data = await getPost(id);
      const postData = data.post || data;
      setPost(postData);

      if (logged) {
        const res = await isReserved(id);
        setReserved(res.reserved);
      } else {
        setReserved(false);
      }
    } catch (err) {
      console.error(err);
      setError("Failed to load post");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadData();
  }, [id, logged, location.key]);

  async function handleReserveToggle() {
    if (!logged) return;

    setActionLoading(true);

    try {
      if (reserved) {
        await unreservePost(id);
        setReserved(false);
      } else {
        await reservePost(id);
        setReserved(true);
      }
    } catch (err) {
      console.error(err);
      alert("Reservation action failed");
    } finally {
      setActionLoading(false);
    }
  }

  if (loading) return <p>Loading...</p>;
  if (error) return <p>{error}</p>;
  if (!post) return <p>Post not found</p>;

  const images = post.images?.length
    ? post.images.map((img) => img.s3_link)
    : [];

  const itemsLeft =
    (post.quantity ?? 0) - (post.no_reservations ?? 0);

  return (
    <div className="page">
      <div className="top-gallery">
        <div
          className="main-image"
          style={{
            backgroundImage: `url(${images[activeImage] || ""})`,
          }}
        />

        <div className="image-wheel">
          {images.map((img, index) => (
            <img
              key={index}
              src={img}
              className={index === activeImage ? "thumb active" : "thumb"}
              onClick={() => setActiveImage(index)}
              alt="post"
            />
          ))}
        </div>
      </div>

      <div className="bottom-info">
        <h1 className="title">{post.title}</h1>

        <div
          className="owner clickable"
          onClick={() => navigate(`/profile/${post.user?.id_user}`)}
        >
          <img
            src={post.user?.s3_link}
            alt="owner"
            className="owner-avatar"
          />
          <span className="owner-name">{post.user?.name}</span>
        </div>

        <p className="description">{post.description}</p>

        <div className="info-grid">
          <p>
            <b>Pickup:</b> {post.pickup_start_time} → {post.pickup_end_time}
          </p>

          <p>
            <b>Category:</b> {post.category?.name}
          </p>

          <p>
            <b>Items left:</b> {itemsLeft}
          </p>

          <p>
            <b>Weight:</b> {post.weight}
          </p>

          <p>
            <b>Price:</b>{" "}
            {post.current_price === 0 ? "FREE" : post.current_price}
          </p>
        </div>

        <div className="tags">
          {post.tags?.map((t) => (
            <span key={t.id_tag} className="tag">
              {t.name}
            </span>
          ))}
        </div>

        {logged ? (
          itemsLeft > 0 ? (
            <button
              onClick={handleReserveToggle}
              disabled={actionLoading}
              className="reserve-btn"
            >
              {actionLoading
                ? "Processing..."
                : reserved
                ? "Unreserve"
                : "Reserve"}
            </button>
          ) : (
            <p className="login-msg">Sold out</p>
          )
        ) : (
          <p className="login-msg">Login to reserve this post</p>
        )}
      </div>
    </div>
  );
}