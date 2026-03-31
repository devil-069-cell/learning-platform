import React, { useState } from "react";
import { checkConnection } from "../lib/stellar.js";
import "./Landing.css";

export default function Landing({ onConnect }) {
    const [isBusy, setIsBusy] = useState(false);
    const [error, setError] = useState(null);

    const handleConnect = async () => {
        setIsBusy(true);
        setError(null);
        try {
            const user = await checkConnection();
            if (user?.publicKey) {
                onConnect(user.publicKey);
            } else {
                setError("Wallet not found. Please install Freighter.");
            }
        } catch (err) {
            setError(err?.message || "Connection failed.");
        } finally {
            setIsBusy(false);
        }
    };

    return (
        <div className="landing-page">
            {/* Background */}
            <div className="landing-bg" />

            {/* Nav */}
            <nav className="landing-nav">
                <span className="landing-nav-logo">
                    🎓 Learning Platform
                </span>
                <button
                    className={`landing-connect-btn${isBusy ? " loading" : ""}`}
                    onClick={handleConnect}
                    disabled={isBusy}
                    id="connect-wallet-btn"
                >
                    {isBusy ? (
                        <span className="connect-spinner" />
                    ) : (
                        "Connect Wallet"
                    )}
                </button>
            </nav>

            {/* Hero Content */}
            <div className="landing-hero">
                <div className="landing-hero-glass">
                    <span className="landing-hero-icon">🎓</span>
                    <p className="landing-kicker">Stellar Soroban Project 9</p>
                    <h1 className="landing-title">Learning Platform</h1>
                    <p className="landing-subtitle">
                        "Education is the passport to the future." — Create courses,
                        enroll students, and track progress on-chain.
                    </p>
                    <button
                        className={`landing-hero-btn${isBusy ? " loading" : ""}`}
                        onClick={handleConnect}
                        disabled={isBusy}
                        id="connect-wallet-hero-btn"
                    >
                        {isBusy ? <span className="connect-spinner" /> : "Connect Wallet to Get Started"}
                    </button>

                    {error && (
                        <p className="landing-error">{error}</p>
                    )}
                </div>

                {/* Feature pills */}
                <div className="landing-pills">
                    <span className="pill">📚 Create Courses</span>
                    <span className="pill">🧑‍🎓 Enroll Students</span>
                    <span className="pill">✅ Track Progress</span>
                    <span className="pill">⭐ Rate & Review</span>
                </div>
            </div>
        </div>
    );
}
