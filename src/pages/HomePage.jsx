// src/pages/HomePage.jsx
import React from "react";
import Stories from "../components/Stories/Stories";
import CreatePost from "../components/CreatePost/CreatePost";

export default function HomePage({ darkMode, posts }) {
  return (
    <>
      <Stories darkMode={darkMode} />
      <CreatePost darkMode={darkMode} />
      {posts}
    </>
  );
}
