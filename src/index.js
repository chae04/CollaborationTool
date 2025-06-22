import ReactDOM from "react-dom/client";
import App from "./App";
import { GoogleOAuthProvider } from "@react-oauth/google";

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <GoogleOAuthProvider
    clientId={process.env.REACT_APP_GOOGLE_AUTH_CLIENT_ID}
    onScriptLoadError={() => console.log("구글로그인 실패")}
    onScriptLoadSuccess={() => console.log("구글로그인 성공")}
  >
    <App />
  </GoogleOAuthProvider>
);

