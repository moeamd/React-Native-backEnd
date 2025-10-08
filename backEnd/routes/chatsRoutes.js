import express from  'express';
import { createChat, getMessage, getUserChats ,sendMessage} from '../controllers/chatsControllers.js';
import { authMiddleware } from '../middleware/authMiddleware.js';

const router = express.Router();

router.post('/', createChat);
router.get('/', getUserChats);
router.post('/:chatId/messages',authMiddleware, sendMessage);
router.get('/:chatId/messages',authMiddleware, getMessage);


export const chatRouter = router ;