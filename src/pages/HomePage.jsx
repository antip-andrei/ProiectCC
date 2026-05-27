import { useEffect, useState } from "react";

import Filters from "../components/Filters";
import FoodCard from "../components/FoodCard";

import { getPosts } from "../services/postService";

import "./HomePage.css";

export default function HomePage() {
  const [posts, setPosts] = useState([]);
  const [page, setPage] = useState(1);
  const [pageSize] = useState(6);

  const [categories, setCategories] = useState([]);
  const [tags, setTags] = useState([]);

  const [loading, setLoading] = useState(false);

  async function loadPosts() {
    setLoading(true);

    try {
      const data = await getPosts({
        page,
        page_size: pageSize,
        categories,
        tags,
      });

      setPosts(data.posts);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadPosts();
  }, [page, categories, tags]);

  return (
    <div className="home">

      <div className="home__main">
        <div className="home__filters">
          <Filters
            categories={categories}
            setCategories={setCategories}
            tags={tags}
            setTags={setTags}
          />
        </div>

        <div className="home__grid">
          {loading ? (
            <p>Loading...</p>
          ) : (
            posts.map((post) => (
              <FoodCard key={post.id_post} post={post} />
            ))
          )}
        </div>
      </div>

      <div className="home__pagination">
        <button onClick={() => setPage((p) => Math.max(p - 1, 1))}>
          Prev
        </button>

        <span>Page {page}</span>

        <button onClick={() => setPage((p) => p + 1)}>Next</button>
      </div>

    </div>
  );
}