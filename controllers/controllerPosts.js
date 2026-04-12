const { post } = require("../routers/routerPosts");
const posts = require(`./../Data/posts`);

// INDEX
function index(req, res) {
  const tags = req.query.tags;
  console.log(tags);
  let filteredPosts = posts;
  if (tags) {
    console.log("sto filtrando");
    filteredPosts = posts.filter((e) => e.tags.includes(tags));
    console.log(filteredPosts);
  }
  res.json(filteredPosts);
}

// SHOW
function show(req, res) {
  const id = parseInt(req.params.id);
  const found = posts.find((element) => element.id === id);
  if (found) {
    res.json(found);
  } else {
    res.status(404);
    return res.json({
      error: "Not Found",
      message: "Post not found",
    });
  }
}

// CREATE
function create(req, res) {
  const newId = posts.length + 1;

  const newPost = {
    id: newId,
    title: req.body.title,
    content: req.body.content,
    image: req.body.image,
    tags: req.body.image,
    tags: req.body.tags,
  };
  posts.push(newPost);
  console.log(newPost);
  res.status(201);
  res.json(newPost);
}

// UPDATE
function update(req, res) {
  const id = parseInt(req.params.id);
  const postFound = posts.find((e) => e.id === id);

  if (postFound) {
    ((postFound.id = req.body.id),
      (postFound.title = req.body.title),
      (postFound.content = req.body.content),
      (postFound.image = req.body.image),
      (postFound.tags = req.body.tags),
      console.log(posts));
    res.send("Post modificato (update)");
  } else {
    res.status(404);
    res.json({
      error: "404",
      message: "Post not found",
    });
  }
}

// MODIFY
function modify(req, res) {
  const id = parseInt(req.params.id);
  const postFound = posts.find((e) => e.id === id);

  if (postFound) {
    res.send("post modificato (patch)");
  } else {
    res.status(404);
    return res.json({
      error: "404",
      message: "Post not found",
    });
  }
}

//DESTROY
function destroy(req, res) {
  const id = parseInt(req.params.id);
  const found = posts.find((e) => e.id === id);
  if (found) {
    posts.splice(posts.indexOf(found), 1);
    console.log(posts);
    return res.sendStatus(204);
  } else {
    res.status(404);
    return res.json({
      error: "404",
      message: "Post not found",
    });
  }
}

module.exports = { index, show, create, update, modify, destroy };
