import React from "react";
import Button from "../common/Button";

export default function CategorySelect({ categories, onSelect }) {
  return (
    <div className="trivia-category-select">
      <p className="sub-text">Choose a category to start, or play a mixed round.</p>
      <div className="trivia-category-grid">
        {categories.map((category) => (
          <Button key={category} onClick={() => onSelect(category)}>
            {category}
          </Button>
        ))}
      </div>
    </div>
  );
}
