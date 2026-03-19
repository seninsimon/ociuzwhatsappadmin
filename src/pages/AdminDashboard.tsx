// pages/AdminDashboard.jsx
import { useEffect, useState } from "react";
import Sidebar from "../components/Sidebar";
import ChatWindow from "../components/ChatWindow";
import MessageInput from "../components/MessageInput";
import { getUsers, getMessages, sendMessage } from "../../services/api";

export default function AdminDashboard() {
  const [users, setUsers] = useState<any>([]);
  const [selectedUser, setSelectedUser] = useState<any>(null);
  const [messages, setMessages] = useState<any>([]);

  // Load users
  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    const res = await getUsers();
    setUsers(res.data);
  };

  // Load messages when user selected
  useEffect(() => {
    if (selectedUser) {
      fetchMessages(selectedUser.phone);
    }
  }, [selectedUser]);

  const fetchMessages = async (phone : any) => {
    const res = await getMessages(phone);
    setMessages(res.data);
  };

  const handleSend = async (text : any) => {
    await sendMessage({
      phone: selectedUser.phone,
      text,
    });

    fetchMessages(selectedUser.phone);
  };

  return (
    <div className="h-screen flex">
      <Sidebar
        users={users}
        selected={selectedUser}
        onSelect={setSelectedUser}
      />

      <div className="flex-1 flex flex-col">
        {selectedUser ? (
          <>
            <div className="p-4 border-b font-semibold">
              {selectedUser.name || selectedUser.phone}
            </div>

            <ChatWindow messages={messages} />

            <MessageInput onSend={handleSend} />
          </>
        ) : (
          <div className="flex-1 flex items-center justify-center text-gray-400">
            Select a user to start chatting
          </div>
        )}
      </div>
    </div>
  );
}