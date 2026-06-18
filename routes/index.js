const {Router} = require('express');
const {getMessages, messageCreatePost, getMessage} = require('../controllers/index')

const indexRouter = Router();

indexRouter.get('/', getMessages)

indexRouter.get('/new', (req, res) => {
    res.render('form', { errors: [], data: {} });
})

indexRouter.post('/new', messageCreatePost)

indexRouter.get('/message/:messageId', getMessage)


module.exports = indexRouter;