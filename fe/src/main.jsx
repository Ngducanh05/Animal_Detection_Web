import React from "react";
import ReactDOM from "react-dom/client";
import { OktaAuth } from "@okta/okta-auth-js";
import { Security } from "@okta/okta-react";
import App from "./App";
import "./assets/app.css";

const oktaAuth = new OktaAuth({
  issuer: "https://integrator-7501320.okta.com/oauth2/default",
  clientId: "0oa111b1hd8oq9C0X698",
  redirectUri: window.location.origin + "/login/callback"
});

const restoreOriginalUri = async (_oktaAuth, originalUri) => {
  window.location.replace(originalUri || "/");
};

const root = ReactDOM.createRoot(document.getElementById("root"));

root.render(
  <React.StrictMode>
    <Security oktaAuth={oktaAuth} restoreOriginalUri={restoreOriginalUri}>
      <App />
    </Security>
  </React.StrictMode>
);