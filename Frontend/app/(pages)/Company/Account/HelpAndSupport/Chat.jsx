import React, { useEffect, useState } from 'react';
import { View, FlatList, TextInput, Button, Text, StyleSheet, SafeAreaView, Dimensions, KeyboardAvoidingView, TouchableOpacity, Platform, Keyboard } from 'react-native';
import io from 'socket.io-client';
import Ionicons from '@expo/vector-icons/Ionicons';
import FontAwesome from '@expo/vector-icons/FontAwesome';
import dynamicSize from '../../../../../components/dynamicSize';

const { height, width } = Dimensions.get("window");



const ChatScreen = () => {
    const [messages, setMessages] = useState([]);
    const [newMessage, setNewMessage] = useState('');
    const [userName, setUserName] = useState("");

    const socket = io('http://192.168.29.96:3000', {
        transports: ['websocket'],
    });
    useEffect(() => {
        setUserName(socket?.id);
        
        // Listen for incoming messages
        socket.on('chat message', (message) => {
            setMessages((prevMessages) => [...prevMessages, message]);
        });
        
        // Fetch past messages when component mounts
        socket.on('past messages', (pastMessages) => {
            setMessages(pastMessages);
        });
        
        return () => {
            socket.off('chat message');
            socket.off('past messages');
        };
    }, [userName]);
    
    
    const handleSendMessage = () => {
        if (newMessage.trim()) {
            socket.emit('chat message', {
                sender: userName,
                content: newMessage,
            });
            console.log(socket.id),",,,,,"
            setNewMessage('');
        }
    };

    const renderItem = ({ item }) => (
        <View style={[styles.messageBubble, { alignItems: userName === item.sender ? "flex-end" : "flex-start", width: "100%" }]}>
            <Text style={styles.messageSender}>{item.sender}</Text>
            <View style={[styles.messageContent, { backgroundColor: userName === item.sender ? '#DCF8C6' : '#E4E6EB' }]}>
                <Text style={[styles.messageText, { color: userName === item.sender ? '#000' : '#000' }]}>{item.content}</Text>
            </View>
        </View>
    );

    return (
        <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>

            {/* Chat messages */}
            <View style={{ height: height }}>

                <FlatList
                    data={messages}
                    renderItem={renderItem}
                    keyExtractor={(item, index) => index.toString()}
                    style={styles.messagesContainer}
                    contentContainerStyle={{ paddingBottom: 150 }}
                />

            </View>
            {/* Message input */}
            <View style={styles.inputContainer}>
                <TextInput
                    style={styles.input}
                    value={newMessage}
                    onChangeText={setNewMessage}
                    placeholder="Type a message..."
                    placeholderTextColor="#999"
                    multiline
                />
                <TouchableOpacity onPress={handleSendMessage} style={styles.sendButton}>
                    <Ionicons name="send" size={24} color="white" />
                </TouchableOpacity>
            </View>
        </KeyboardAvoidingView>
    );
};

const styles = StyleSheet.create({
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 10,
        backgroundColor: '#075E54',
        justifyContent: 'space-between',
    },
    headerTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#fff',
    },
    messagesContainer: {
        flex: 1,
        paddingHorizontal: 10,
    },
    messageBubble: {
        marginBottom: 10,
        // flexDirection: 'row',
        width: '100%',
    },
    messageContent: {
        maxWidth: '80%',
        padding: 10,
        borderRadius: 20,
        marginBottom: 5,
    },
    messageText: {
        fontSize: 16,
    },
    messageSender: {
        fontSize: 12,
        color: '#777',
        textAlign: 'right',
    },
    inputContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#fff',
        padding: 10,
        paddingBottom:20,
        borderTopWidth: 1,
        borderTopColor: '#ddd',
        position: 'absolute',
        bottom:55,
        left: 0,
        right: 0,
        zIndex: 10, // Ensure input stays above the messages
    },
    input: {
        flex: 1,
        height: 50,
        paddingHorizontal: 10,
        borderRadius: 20,
        backgroundColor: '#f0f0f0',
        fontSize: 16,
    },
    sendButton: {
        backgroundColor: '#075E54',
        padding: 12,
        borderRadius: 20,
        marginLeft: 10,
    },
});

export default ChatScreen;
