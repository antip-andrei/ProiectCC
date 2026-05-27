import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

import FoodCard from "../components/FoodCard";

import { getUser, getUserPosts, getReservedPosts } from "../services/profileService";
import { deletePost } from "../services/postService";
import { unreservePost } from "../services/reservationService";

import "./ProfilePage.css";

export default function ProfilePage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const currentUserId = Number(localStorage.getItem("user_id"));
  const isOwnProfile = Number(id) === currentUserId;

  const [user, setUser] = useState(null);
  const [posts, setPosts] = useState([]);
  const [reserved, setReserved] = useState([]);

  useEffect(() => {
    getUser(id).then((data) => setUser(data.user));
    getUserPosts(id).then((data) => setPosts(data.posts));

    if (isOwnProfile) {
      getReservedPosts(id).then((data) => setReserved(data.posts));
    }
  }, [id, isOwnProfile]);

  async function handleDelete(postId) {
    await deletePost(postId);
    setPosts((prev) => prev.filter((p) => p.id_post !== postId));
  }

  async function handleUnreserve(postId) {
    await unreservePost(postId);
    setReserved((prev) => prev.filter((p) => p.id_post !== postId));
  }

  return (
    <div className="profile">
      {user && (
        <div className="profile__header">
          <img src={user.s3_link} alt="profile" className="profile__avatar" />

          <div>
            <h2 className="profile__name">{user.name}</h2>
            <p className="profile__desc">{user.description}</p>
          </div>
        </div>
      )}

      {isOwnProfile && (
        <button
          className="profile__create"
          onClick={() => navigate("/create")}
        >
          Create New Post
        </button>
      )}

      <div className="profile__grid">
        <div className="profile__column">
          <h3>Posts</h3>

          {posts.map((post) => (
            <div key={post.id_post} className="profile__card">
              <FoodCard post={post} />

              {isOwnProfile && (
                <div className="profile__actions">
                  <button onClick={() => navigate(`/edit/${post.id_post}`)}>
                    Edit
                  </button>

                  <button onClick={() => handleDelete(post.id_post)}>
                    Delete
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>

        {isOwnProfile && (
          <div className="profile__column profile__column--reserved">
            <h3>Reserved</h3>

            {reserved.map((post) => (
              <div key={post.id_post} className="profile__card">
                <FoodCard post={post} />

                <div className="profile__actions">
                  <button onClick={() => handleUnreserve(post.id_post)}>
                    Unreserve
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}