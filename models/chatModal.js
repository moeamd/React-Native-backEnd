
import { db } from "../config/firebase.js";

const chatCollection = db.collection('chats')

export default chatCollection;