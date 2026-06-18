const db = require('../db/queries');
const {body, validationResult, matchedData} = require('express-validator');


const validateFormInputs = [
    body('name').trim()
    .isAlpha().withMessage('Username must only contain letters and no space.')
    .isLength({min:2, max: 20}).withMessage('Name must be between 2 and 20 characters.'),

    body('message').trim()
    .isLength({min: 1, max: 200}).withMessage('Message must be between 1 and 200 characters.')
    .escape(),
]

async function getMessages(req, res) {
    const messages = await db.getAllMessages();
    res.render('index', {title: "Mini Messageboard", messages: messages});
}


const messageCreatePost = [
    validateFormInputs,
    async (req, res) => {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).render("form", {
                errors: errors.array(),
            })
        }
        const { name, message } = matchedData(req);
        await db.insertMessage(name, message);
        res.redirect('/');
    }
]

async function getMessage(req, res) {
    const messageId = Number(req.params.messageId);
    
    if (Number.isNaN(messageId)) {
        return res.status(400).send('Invalid message id');
    }

    const message = await db.getMessage(messageId);

    if (!message) {
        return res.status(404).send('Message not found');
    }

    res.render('message', { title: `Message from ${message.user}`, message });
}

module.exports = {
    getMessages,
    messageCreatePost,
    getMessage
}