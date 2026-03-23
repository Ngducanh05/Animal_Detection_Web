import React from "react";
import { useOktaAuth } from "@okta/okta-react";

export default function LoginPage() {
  const { oktaAuth, authState } = useOktaAuth();

  const handleLogin = async () => {
    // Okta sẽ tự động chuyển hướng người dùng đến trang đăng nhập của Okta
    await oktaAuth.signInWithRedirect({ originalUri: "/" });
  };

  return (
    <div className="av-auth-container">
      <div className="av-panel av-auth-card">
        <div className="av-logo-mark" style={{ margin: "0 auto 20px" }}>AI</div>
        <h2>Welcome Back</h2>
        <p className="av-muted">Sign in with your Okta account</p>

        {/* Thay thế toàn bộ form bằng nút bấm này */}
        <button 
          onClick={handleLogin} 
          className="av-btn av-btn-primary" 
          style={{ width: '100%', marginTop: '24px' }}
        >
          Sign In with Okta
        </button>
      </div>
    </div>
  );
}