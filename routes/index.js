const {Router} = require('express');

const nextId = 3;

const indexRouter = Router();

const messages = [
    {
    id: 1,
    text: "Hi there!",
    user: "Amando",
    added: new Date()
  },
  {
    id: 2,
    text: "Hello World!",
    user: "Charles",
    added: new Date()
  }
]

indexRouter.get('/', (req, res) => {
    res.render('index', {title: "Mini Messageboard", messages: messages});
})

indexRouter.get('/new', (req, res) => {
    res.render('form');
})

indexRouter.post('/new', (req, res) => {
    const reqInfo = req.body;
    messages.push({id: nextId++, text: reqInfo.message, user: reqInfo.name, added: new Date()});
    res.redirect('/')
})

indexRouter.get('/message/:messageId', (req, res) => {
    const messageId = Number(req.params.messageId);
    if (Number.isNaN(messageId)) {
        return res.status(400).send('Invalid message id');
    }

    const message = messages.find(m => m.id === messageId);
    if (!message) {
        return res.status(404).send('Message not found');
    }

    res.render('message', { title: `Message from ${message.user}`, message });
})


module.exports = indexRouter;