import { useEffect } from "react";
import MastermindView from "./Mastermind.view";
import { useSubscribe, useUpdate } from '@astra-js/database';
import { sampleChats } from "./sampleChats";
import { v4 as uuidv4 } from 'uuid';

export default function MastermindPage() {

    const { data: userData = [] } = useSubscribe<any[]>('mastermind-chatlist', {
        where: [['userID', '==', 'gr']],
        enabled: true,
    });

    const { execute: updateChats } = useUpdate<any>('mastermind-chatlist');

    console.log('Subscribed chat items:', userData);

    const handleNewFolder = () => {
        const currentChats = userData?.[0]?.chats || [];
        const newFolder = {
            id: uuidv4(),
            parentID: 'root',
            prompt: 'New Folder'
        };
        const updatedChats = [...currentChats, newFolder];
        
        if (userData?.[0]?.id) {
            updateChats({
                id: userData?.[0].id,
                chats: updatedChats,
                userID: 'gr'
            });
        }
    };

    const handleSaveNewURL = (newURL: string) => {
        console.log('Saving new URL:', newURL);
        const currentChats = userData?.[0]?.chats || [];
        const newChatItem = {
            id: uuidv4(),
            parentID: 'root',
            prompt: 'New Chat',
            url: newURL,
        };
        const updatedChats = [...currentChats, newChatItem];
        
        if (userData?.[0]?.id) {
            updateChats({
                id: userData?.[0].id,
                chats: updatedChats,
                userID: 'gr'
            });
        }
    };

    const handleDelete = (chatID: string) => {
        const currentChats = userData?.[0]?.chats || [];
        // Remove the chat with the given ID and any of its children
        const updatedChats = currentChats.filter((chat: any) => chat.id !== chatID && chat.parentID !== chatID);
        
        if (userData?.[0]?.id) {
            updateChats({
                id: userData?.[0].id,
                chats: updatedChats,
                userID: 'gr'
            });
        }
    }

    return (
        <MastermindView 
            chatItems={userData?.[0]?.chats} 
            onChange={(newChats) => {
                if (userData?.[0]?.id) {
                    updateChats({
                        id: userData?.[0].id,
                        chats: newChats,
                        userID: 'gr'
                    });
                }
            }}
            onNewFolder={handleNewFolder}
            onSaveNewURL={handleSaveNewURL}
            onDelete={handleDelete}
         />
    )
}