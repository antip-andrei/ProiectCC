import { useEffect, useState } from "react";

import { getCategories, getTags } from "../services/metaService";

import "./Filters.css";

export default function Filters({ categories, setCategories, tags, setTags }) {
  const [allCategories, setAllCategories] = useState([]);
  const [allTags, setAllTags] = useState([]);

  useEffect(() => {
    getCategories().then((data) => setAllCategories(data.categories));
    getTags().then((data) => setAllTags(data.tags));
  }, []);

  const toggle = (id, state, setState) => {
    if (state.includes(id)) {
      setState(state.filter((x) => x !== id));
    } else {
      setState([...state, id]);
    }
  };

  return (
    <div className="filters">
      <h2 className="filters__title">Filters</h2>

      <h4 className="filters__section">Categories</h4>
      <div className="filters__group">
        {allCategories.map((cat) => (
          <label key={cat.id_category} className="filters__item">
            <input
              type="checkbox"
              checked={categories.includes(cat.id_category)}
              onChange={() =>
                toggle(cat.id_category, categories, setCategories)
              }
            />
            <span>{cat.name}</span>
          </label>
        ))}
      </div>

      <h4 className="filters__section">Tags</h4>
      <div className="filters__group">
        {allTags.map((tag) => (
          <label key={tag.id_tag} className="filters__item">
            <input
              type="checkbox"
              checked={tags.includes(tag.id_tag)}
              onChange={() => toggle(tag.id_tag, tags, setTags)}
            />
            <span>{tag.name}</span>
          </label>
        ))}
      </div>
    </div>
  );
}