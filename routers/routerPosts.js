const express = require(`express`);
const router = express.Router();

const posts = require(`../Data/posts`);
const controllerPost = require(`./../controllers/controllerPosts`);

//index
router.get(`/`, (req, res) => {
  res.json(posts);
});

//Show
router.get(`/:id`, controllerPost.show);
//Store
router.post(`/`, controllerPost.create);
//Update
router.put(`/:id`, controllerPost.update);

//Modify
router.patch(`/:id`, controllerPost.modify);

//Destroy
router.delete(`/:id`, controllerPost.destroy);

module.exports = router;
