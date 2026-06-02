import { loginWithGoogle, loginWithFacebook } from "./firebase.js";

window.loginWithGoogle = async () => {
  const result = await loginWithGoogle();
  console.log("Google User:", result.user);
};

window.loginWithFacebook = async () => {
  const result = await loginWithFacebook();
  console.log("Facebook User:", result.user);
};
