
import React from "react";
import { useRouteError, useNavigate } from "react-router-dom";

export default function Error() {

    const error = useRouteError();
    const navigate = useNavigate();

    return (
        <div className="flex flex-col items-center justify-center min-h-screen
            bg-slate-950 text-white px-4">

            <h1 className="text-8xl font-bold text-purple-500">
                404
            </h1>

            <h2 className="text-2xl font-semibold mt-4">
                Oops! Page Not Found
            </h2>

            <p className="text-gray-400 mt-2 text-center">
                Sorry, the page you are looking for doesn't exist.
            </p>

            {error?.statusText && (
                <p className="text-gray-500 text-sm mt-2">
                    {error.statusText}
                </p>
            )}

            <button
                onClick={() => navigate("/")}
                className="mt-6 px-6 py-2 bg-purple-600
                    hover:bg-purple-700 rounded-lg transition"
            >
                Go Home
            </button>

        </div>
    );
}
