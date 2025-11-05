const router = require("express").Router()

const { Blog } = require("../models/index");
// const { Op } = require("sequelize");
const { sequelize } = require("../util/database");

router.get('/', async (_, res) => {
  // todo
  const results = await Blog.findAll({
    attributes: ['author', [sequelize.fn('COUNT', sequelize.col('title')), 'Articles'], [sequelize.fn('SUM', sequelize.col('likes')), 'likes']],
    group: 'author',
    order: [['likes', 'DESC']]
  })
  res.json(results)
})

module.exports = router