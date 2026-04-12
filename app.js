const express = require(`express`);
const app = express();
const port = 3000;
const routerPost = require(`./routers/routerPosts`);
const notFound = require(`./middlewares/notFound`);
const errorHandler = require(`./middlewares/errorHandler`);
app.use(express.json());
app.use(express.static(`public`));

//benvenuto
app.get(`/`, (req, res) => {
  res.send(`Benvenuti sul server`);
});

app.use(`/posts`, routerPost);

app.listen(port, () => {
  console.log("server attivo");
});

app.use(errorHandler);
app.use(notFound);
