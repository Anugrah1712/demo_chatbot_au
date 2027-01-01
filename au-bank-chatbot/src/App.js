
import React from "react";
import "./App.css";
import { Chatbot } from "gts-chatbot-au_bank";

function App() {
  return (
    <>
      <header id="aura-launcher-target" />

      <main className="container">
        <div className="demo-content">
          <Chatbot
            config={{
              API_BASE_URL: "https://api.genaitechsol.shop",
              PROJECT_NAME: "au-bank",
              INLINE_WIDGET: true,
              HEADER_SELECTOR: "#aura-launcher-target",
            }}
          />
          <div className="hero">
            <h1>AU Bank Chatbot</h1>
            <p>
              Welcome to the AI-powered banking assistant.
            </p>
          </div>
        </div>
      </main>
    </>
  );
}

export default App;
