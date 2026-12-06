
import React from "react";
import "./App.css";
import { Chatbot } from "gts-chatbot-au_bank";

function App() {
  return (
    <div className="container">

      <header className="demo-header">
        <div
          id="aura-launcher-target"
          className="aura-launcher-target"
        />
      </header>

      <main className="demo-content">
        <Chatbot
          config={{
            API_BASE_URL: "https://api.genaitechsol.shop",
            PROJECT_NAME: "au-bank",
            HEADER_SELECTOR: "#aura-launcher-target",
            INLINE_WIDGET: true,
          }}
        />

        {/* Original demo card */}
        <div className="hero">
          <h1>Demo Chatbot for AU BANK</h1>
          <p>
            Welcome to the AI-powered banking assistant.
          </p>
        </div>

      </main>

    </div>
  );
}

export default App;
