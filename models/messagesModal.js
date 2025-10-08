import { db } from "../config/firebase.js";


const messageCollection = (chatId) => 
  db.collection("chats").doc(chatId).collection("messages");

export default messageCollection;
