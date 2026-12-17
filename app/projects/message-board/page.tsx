"use client";
import { useState } from "react";

const Page = () => {
    const [msg, setMsg] = useState<string>("");

    const handleSetMsg = (value: string) => {
        if (value.length > 1024) return;
        setMsg(value);
    }

    const handlePostMsg = () => {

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
                
            </div>
        </div>
    );
}

export default Page;
