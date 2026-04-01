const express = require(`express`);
const app = express();
const port = 3000;
const routerPost = require(`./routers/routerPosts`);
app.use(express.static(`public`));

const posts = require(`./Data/posts`);

//benvenuto
app.get(`/`, (req, res) => {
  res.send(`Benvenuti sul server`);
});

app.use(`/posts`, routerPost);

app.listen(port, () => {
  console.log("server attivo");
});
