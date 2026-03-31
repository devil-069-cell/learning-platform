import React, { useState } from "react";
import Landing from "./pages/Landing";
import Profile from "./pages/Profile";

export default function App() {
    const [page, setPage] = useState("landing");
    const [walletAddress, setWalletAddress] = useState(null);

    const handleConnect = (publicKey) => {
        setWalletAddress(publicKey);
        setPage("profile");
    };

    const handleDisconnect = () => {
        setWalletAddress(null);
        setPage("landing");
    };

    return (
        <>
            {page === "landing" && (
                <Landing onConnect={handleConnect} />
            )}
            {page === "profile" && (
                <Profile
                    walletAddress={walletAddress}
                    onDisconnect={handleDisconnect}
                />
            )}
        </>
    );
}