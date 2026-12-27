
import React from 'react';

export default function ChatItem(props) {

    const user = JSON.parse(sessionStorage.getItem('user') || 'null');

    const chatname = props.isgroup === 'true' || props.isgroup === true
        ? props.groupname
        : props.participants?.find(
            (person) => String(person._id) !== String(user?.id || user?._id)
        )?.name;

    const chatId = props.chat?._id;

    const lastOpened = Number(
        sessionStorage.getItem(`lastOpened_${chatId}`) || 0
    );

    const messageTime = props.msg?.createdAt
        ? new Date(props.msg.createdAt).getTime()
        : 0;

    const hasUnseenMessage =
        messageTime > lastOpened &&
        String(props.msg?.sender?._id || props.msg?.sender) !==
        String(user?.id || user?._id);

    const openChat = () => {
        sessionStorage.setItem(`lastOpened_${chatId}`, Date.now());
        props.setshowchat(props.chat);
    };

    return (
        <div
            onClick={openChat}
            className={`flex justify-between items-center w-full mt-2 p-3 rounded-xl border transition-all duration-200 cursor-pointer
                ${hasUnseenMessage
                    ? "border-purple-500/50 bg-purple-950/40"
                    : "border-white/10 bg-slate-900/60 hover:bg-purple-950/30 hover:border-purple-500/30"
                }`}
        >

            <div className="flex items-center gap-3 min-w-0">

                <div className="w-10 h-10 shrink-0 rounded-full flex justify-center items-center bg-linear-to-br from-purple-500 to-indigo-700 border border-purple-400/30 shadow-md shadow-purple-950/40">
                    <span className="text-white font-semibold text-sm">
                        {chatname?.charAt(0)?.toUpperCase() || "U"}
                    </span>
                </div>

                <div className="flex flex-col min-w-0 gap-1">

                    <h1 className={`text-sm truncate ${
                        hasUnseenMessage
                            ? "font-bold text-white"
                            : "font-semibold text-slate-100"
                    }`}>
                        {chatname || "Chat"}
                    </h1>

                    <p className={`text-xs truncate ${
                        hasUnseenMessage
                            ? "text-purple-300 font-semibold"
                            : "text-slate-400"
                    }`}>
                        {props.msg?.content || "Start a conversation"}
                    </p>

                </div>

            </div>

            <div className="flex flex-col items-end gap-2 shrink-0 ml-2">

                <span className="text-[11px] text-slate-500">
                    {props.msg?.createdAt
                        ? new Date(props.msg.createdAt).toLocaleTimeString([], {
                            hour: "2-digit",
                            minute: "2-digit"
                        })
                        : ""}
                </span>

                {hasUnseenMessage && (
                    <span className="px-2 py-1 rounded-full bg-purple-600 text-white text-[10px] font-semibold">
                        NEW
                    </span>
                )}

            </div>

        </div>
    );
}
