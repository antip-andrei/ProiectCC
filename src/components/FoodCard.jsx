import { useNavigate } from "react-router-dom";

import "./FoodCard.css";

export default function FoodCard({ post }) {
  const navigate = useNavigate();

  const itemsLeft =
    (post.quantity ?? 0) - (post.no_reservations ?? 0);

  return (
    <div className="card" onClick={() => navigate(`/post/${post.id_post}`)}>
      <div
        className="card-image"
        style={{ backgroundImage: `url(${post.thumbnail})` }}
      >
        <div className="quantity">
          {itemsLeft} left
        </div>

        <div className="user">
          <img src={post.user.user_image} alt="user" />
          <span className="username">{post.user.name}</span>
        </div>
      </div>

      <div className="card-content">
        <h3 className="title">{post.title}</h3>

        <div className="prices">
          <span className="old">{post.original_price}€</span>
          <span className="new">{post.current_price}€</span>
        </div>
      </div>
    </div>
  );
}