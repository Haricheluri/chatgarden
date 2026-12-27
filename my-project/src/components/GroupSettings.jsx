
import React, { useEffect, useState } from "react";
import { X, UserPlus, UserMinus } from "lucide-react";
import { useApi } from "../utils/api";

export default function GroupSettings({ chat, onClose, onUpdated }) {

    const api = useApi();

    const loggeduser = JSON.parse(
        sessionStorage.getItem("user") || "null"
    );

    const currentUserId = loggeduser?.id || loggeduser?._id;
    const adminId = chat.groupAdmin?._id || chat.groupAdmin;

    const [groupname, setGroupname] = useState(chat.groupName || "");
    const [users, setUsers] = useState([]);
    const [memberId, setMemberId] = useState("");
    const [participants, setParticipants] = useState(chat.participants || []);
    const [loading, setLoading] = useState(false);

    const isAdmin = String(adminId) === String(currentUserId);

    useEffect(() => {
        async function fetchUsers() {
            try {
                const res = await api.get("/users");
                setUsers(res.data);
            } catch (err) {
                console.log(err);
            }
        }

        fetchUsers();
    }, []);

    const participantIds = participants.map(p =>
        String(p._id || p)
    );

    const availableUsers = users.filter(
        user => !participantIds.includes(String(user._id))
    );

    async function refreshChat() {
        try {
            const res = await api.get("/fetchchats");

            const updatedChat = res.data.find(
                item => String(item._id) === String(chat._id)
            );

            if (updatedChat) {
                setParticipants(updatedChat.participants);
                onUpdated(updatedChat);
            }
        } catch (err) {
            console.log(err);
        }
    }

    async function renameGroup() {
        if (!groupname.trim()) {
            return alert("Enter group name");
        }

        try {
            setLoading(true);

            await api.put("/renameGroupChat", {
                newname: groupname.trim(),
                chatid: chat._id
            });

            alert("Group renamed successfully");
            await refreshChat();

        } catch (err) {
            alert(err.response?.data || "Rename failed");
        } finally {
            setLoading(false);
        }
    }

    async function addMember() {
        if (!memberId) {
            return alert("Select a user");
        }

        try {
            setLoading(true);

            await api.put("/addToGroup", {
                participantId: memberId,
                chatid: chat._id
            });

            setMemberId("");
            alert("Member added successfully");
            await refreshChat();

        } catch (err) {
            alert(err.response?.data || "Could not add member");
        } finally {
            setLoading(false);
        }
    }

    async function removeMember(id) {
        if (!window.confirm("Remove this member from the group?")) {
            return;
        }

        try {
            setLoading(true);

            await api.put("/removeFromGroup", {
                participantId: id,
                chatid: chat._id
            });

            alert("Member removed successfully");
            await refreshChat();

        } catch (err) {
            alert(err.response?.data || "Could not remove member");
        } finally {
            setLoading(false);
        }
    }

    if (!isAdmin) return null;

    return (
        <div className="fixed inset-0 z-[70] flex justify-center items-center
            bg-black/60 backdrop-blur-md p-4">

            <div className="w-full max-w-md max-h-[85vh] overflow-y-auto
                flex flex-col gap-5 p-6 rounded-2xl border border-white/20
                bg-slate-950 text-white">

                {/* Header */}
                <div className="flex justify-between items-center">
                    <h2 className="text-xl font-bold">
                        Group Settings
                    </h2>

                    <button onClick={onClose}>
                        <X />
                    </button>
                </div>

                {/* Rename */}
                <div className="flex flex-col gap-2">
                    <label className="text-sm text-gray-300">
                        Group Name
                    </label>

                    <input
                        value={groupname}
                        onChange={e => setGroupname(e.target.value)}
                        className="p-3 rounded-xl bg-white/5 border
                            border-white/20 outline-none focus:border-purple-500"
                    />

                    <button
                        disabled={loading}
                        onClick={renameGroup}
                        className="p-3 rounded-xl bg-purple-600
                            hover:bg-purple-700 disabled:opacity-50"
                    >
                        Rename Group
                    </button>
                </div>

                {/* Add Members */}
                <div className="flex flex-col gap-2">
                    <h3 className="font-semibold flex items-center gap-2">
                        <UserPlus size={18} />
                        Add Members
                    </h3>

                    <select
                        value={memberId}
                        onChange={e => setMemberId(e.target.value)}
                        className="p-3 rounded-xl bg-slate-900
                            border border-white/20 outline-none"
                    >
                        <option value="">Select a user</option>

                        {availableUsers.map(user => (
                            <option key={user._id} value={user._id}>
                                {user.name}
                            </option>
                        ))}
                    </select>

                    <button
                        disabled={loading || !memberId}
                        onClick={addMember}
                        className="p-3 rounded-xl bg-purple-600
                            hover:bg-purple-700 disabled:opacity-50"
                    >
                        Add Member
                    </button>
                </div>

                {/* Members */}
                <div className="flex flex-col gap-2">
                    <h3 className="font-semibold">
                        Group Members ({participants.length})
                    </h3>

                    {participants.map(person => {
                        const id = person._id || person;
                        const name = person.name || "Member";

                        return (
                            <div
                                key={id}
                                className="flex justify-between items-center
                                    p-3 rounded-xl bg-white/5 border border-white/10"
                            >
                                <span className="text-sm">{name}</span>

                                {String(id) !== String(adminId) && (
                                    <button
                                        disabled={loading}
                                        onClick={() => removeMember(id)}
                                        className="text-red-400 hover:text-red-300"
                                        title="Remove member"
                                    >
                                        <UserMinus size={18} />
                                    </button>
                                )}

                                {String(id) === String(adminId) && (
                                    <span className="text-xs text-purple-400">
                                        Admin
                                    </span>
                                )}
                            </div>
                        );
                    })}
                </div>

            </div>
        </div>
    );
}
