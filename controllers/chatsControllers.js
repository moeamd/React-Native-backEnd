import chatCollection from "../models/chatModal.js";

export const createChat = async (req,res)=> {
    try {
        const {members} = req.body;
        const createdAt = new Date().toISOString();
        console.log("members:", members);
        const  newChat = await chatCollection.add({
            members,
            createdAt,
            lastMessage:null,
            lastMessageAt: new Date().toISOString(),
        })
    
        res.status(201).json({id: newChat.id})
    }catch (err) {
        res.status(500).json({error: err.message})
    }

}
export const getUserChats = async (req,res)=> {
    try {
        const userId = req.user.id;
        console.log(userId);
        
        const snapshot = await chatCollection.where('members', "array-contains",userId).get();
        if (snapshot.empty) {
            return res.status(200).json([])
        }
        const chats = snapshot.docs.map(doc=> ({
            id: doc.id,
            ...doc.data(),
        }))

        res.status(200).json(chats)
    }catch(err) {
        res.status(500).json({error : err.message})
    }
}

export const sendMessage = async (req,res)=> {
    try{
    const {chatId} = req.params;
    const userId = req.user.id;
    const { text} = req.body;
    
    const chatDoc = await chatCollection.doc(chatId).get();
    if (!chatDoc.exists) {
        return res.status(404).json({ error: "Chat not found" });
    }
    const chatData = chatDoc.data();

    if (!chatData.members.includes(userId)) {
        return res.status(403).json({ error: "You are not a member of this chat" });
    }
    const message = {
        senderId:userId,
        text,
        createdAt: new Date().toISOString(),
        seenBy: [userId],
    }
    const messageRef =  chatCollection.doc(chatId).collection('messages');
    const msgDoc = await messageRef.add(message);
    
    await chatCollection.doc(chatId).update({
        lastMessage:text,
        lastMessageAt: message.createdAt,
    })

        res.status(200).json({id:msgDoc.id, ...message})
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
}


export const getMessage = async (req,res)=> {
    try {
        const { chatId } = req.params;
        const messagesRef =  chatCollection.doc(chatId).collection('messages');
        const snapshot = await messagesRef.orderBy("createdAt").get();

        const messages = snapshot.docs.map((doc)=> ({id:doc.id , ... doc.data()}))
        res.status(200).json(messages)

    } catch (err) {
    res.status(500).json({ error: err.message });
    }
}