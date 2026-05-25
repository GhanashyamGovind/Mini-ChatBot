import { useState, useEffect } from 'react'
import { ChatInput } from './components/ChatInput'
import { Chatbot } from 'supersimpledev';
import ChatMessages from './components/ChatMessages';
import './App.css'


    function App() {

      const [chatMessages, setChatMessages] = useState(JSON.parse(localStorage.getItem('message'))||[]);

      // const [chatMessages, setChatMessages] = array
      // const chatMessages = array[0];
      // const setChatMessages = array[1]

      useEffect(() => {

        localStorage.setItem('message', JSON.stringify(chatMessages))

        Chatbot.addResponses({
          'goodbye' : 'Goodbye. Have a great day!',
          'give me a unique id' : function () {
            return `Sure! Here a unique ID: ${crypto.randomUUID()}`;
          }
        });

      // [] tells useEffect to only run once. We only want to run
      // this setup code once because we only want to add these
      // extra responses once.
      }, [chatMessages])

      return (
        <div className="app-container">
          {chatMessages.length === 0 && (
            <p className="welcome-message">
              welcome to the chatbot Project! send a message using the text box below.  
            </p>
          )}
          <ChatMessages
          chatMessages={chatMessages}
          />
          <ChatInput
            chatMessages={chatMessages}
            setChatMessages={setChatMessages}
           />
        </div>
      );
    }

   

export default App
