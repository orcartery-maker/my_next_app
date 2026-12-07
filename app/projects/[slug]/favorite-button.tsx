"use client";

import { useState } from "react";

export default function FavoriteButton() {
  const [favorited, setFavorited] = useState(false);

  return (
    <button
      onClick={() => setFavorited(!favorited)}
      className="border rounded px-3 py-1 mb-4"
    >
      {favorited ? "Favorited" : "Add to favorites"}
    </button>
  );
}