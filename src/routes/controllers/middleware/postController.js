let posts = [
  { id: 1, title: "First Post", content: "Hello World" },
  { id: 2, title: "Second Post", content: "Node.js is awesome" }
];

// GET all posts
exports.getAllPosts = (req, res) => {
  res.status(200).json(posts);
};

// GET single post
exports.getPostById = (req, res) => {
  const id = parseInt(req.params.id);
  const post = posts.find(p => p.id === id);

  if (!post) {
    return res.status(404).json({ message: "Post not found" });
  }

  res.status(200).json(post);
};

// CREATE post
exports.createPost = (req, res) => {
  const { title, content } = req.body;

  if (!title || !content) {
    return res.status(400).json({
      message: "Title and content are required"
    });
  }

  const newPost = {
    id: Date.now(),
    title,
    content
  };

  posts.push(newPost);

  res.status(201).json({
    message: "Post created successfully",
    data: newPost
  });
};

// UPDATE post
exports.updatePost = (req, res) => {
  const id = parseInt(req.params.id);
  const post = posts.find(p => p.id === id);

  if (!post) {
  const error = new Error("Post not found");
  error.status = 404;
  return next(error);
}

  const { title, content } = req.body;

  post.title = title || post.title;
  post.content = content || post.content;

  res.status(200).json({
    message: "Post updated successfully",
    data: post
  });
};

// DELETE post
exports.deletePost = (req, res) => {
  const id = parseInt(req.params.id);
  posts = posts.filter(p => p.id !== id);

  res.status(200).json({
    message: "Post deleted successfully"
  });
};
