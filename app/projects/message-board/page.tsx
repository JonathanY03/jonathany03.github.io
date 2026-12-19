"use client";
import { useState } from "react";

const API_URL = "https://n62fkghy4a.execute-api.us-east-2.amazonaws.com/default/messageBoard";

interface Message {
    thread_id: string;
    item_id: string;
    type: string;
    time: string;
    visitor: string; // TODO: maybe don't expose this in front-end (enforce this by removing in back-end)
    message: string;
    expires: number;
}

function getVisitorId(): string {
    let visitorId = localStorage.getItem("visitorId");
    if (!visitorId) {
        visitorId = crypto.randomUUID();
        localStorage.setItem("visitorId", visitorId);
    }
    return visitorId;
}

const Page = () => {
    const [msg, setMsg] = useState<string>("");
    const [messages, setMessages] = useState<Message[]>([]);

    const handleSetMsg = (value: string) => {
        if (value.length > 1024) return;
        setMsg(value);
    }

    const handlePostMsg = async () => {
        if (msg.trim().length === 0) return;
        if (msg.length > 1024) return;
        try {
            await fetch(API_URL, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    action: "postMessage",
                    visitor: getVisitorId(),
                    message: msg
                })
            });
            setMsg("");
        } catch (error) {
            console.error(error);
        }
    }

    const handleGetMessages = async () => {
        try {
            const response = await fetch(API_URL, {
                method: "GET",
                headers: {
                    "Content-Type": "application/json"
                }
            });
            const data = await response.json();
            setMessages(data);
        } catch (error) {
            console.error(error);
        }
    }

    return (
        <div className="flex flex-col items-center">
            <div className="w-[80%]">
                <h1 className="text-3xl mb-4 text-center">Message Board</h1>
                
                <textarea
                    value={msg}
                    onChange={(e) => handleSetMsg(e.target.value)}
                    placeholder="message"
                    className="w-full min-h-16 overflow-y-auto break-words border rounded-md px-2"
                />
                <p className="text-sm text-gray-500">{msg.length} / 1024</p>
                <button className="rounded-md border px-2 hover:underline" onClick={handlePostMsg}>
                    Post
                </button>

                <h2 className="text-2xl mt-2 mb-2">Posted Messages</h2>

                <div className="space-y-2">
                    {messages.map((message, index) => (
                        <div key={index} className="border rounded-md p-2 break-words">
                            {message.message}
                        </div>
                    ))}
                </div>

            </div>
        </div>
    );
}

export default Page;
