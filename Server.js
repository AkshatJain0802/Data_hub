const express = require("express");
const app = express();
const PORT = 5000;

app.use(express.json());

let blogPosts = [];
let nextId = 1;

// read all posts
app.get("/posts", (req, res) => {
  res.status(200).json({
    success: true,
    count: blogPosts.length,
    data: blogPosts
  });
});

// Read one post with the help of unique id
app.get("/posts/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const post = blogPosts.find((p) => p.id === id);

  if (!post) {
    return res.status(404).json({ success: false, message: `Post with id ${id} not found.` });
  }

  res.status(200).json({ success: true, data: post });
});

// create post for POSTING
app.post("/posts", (req, res) => {
  const { title, content, author } = req.body;

  if (!title || !content || !author) {
    return res.status(400).json({
      success: false,
      message: "title, content, and author are all required."
    });
  }

  const newPost = {
    id: nextId++,
    title,
    content,
    author,
    createdAt: new Date().toISOString()
  };

  blogPosts.push(newPost);

  res.status(201).json({
    success: true,
    message: "Post created successfully.",
    data: newPost
  });
});

// Update POST
app.put("/posts/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const index = blogPosts.findIndex((p) => p.id === id);

  if (index === -1) {
    return res.status(404).json({ success: false, message: `Post with id ${id} not found.` });
  }

  const { title, content, author } = req.body;

  blogPosts[index] = {
    ...blogPosts[index],
    ...(title && { title }),
    ...(content && { content }),
    ...(author && { author }),
    updatedAt: new Date().toISOString()
  };

  res.status(200).json({
    success: true,
    message: "Post updated successfully.",
    data: blogPosts[index]
  });
});

// Delete POST
app.delete("/posts/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const index = blogPosts.findIndex((p) => p.id === id);

  if (index === -1) {
    return res.status(404).json({ success: false, message: `Post with id ${id} not found.` });
  }

  const deleted = blogPosts.splice(index, 1)[0];

  res.status(200).json({
    success: true,
    message: `Post "${deleted.title}" deleted successfully.`,
    data: deleted 
  });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});