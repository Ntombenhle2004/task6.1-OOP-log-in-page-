class UserAuth {
  constructor() {
    this.users = JSON.parse(localStorage.getItem("users")) || [];
    this.currentUser = JSON.parse(localStorage.getItem("currentUser")) || null;
  }

  signup(u, e, p) {
    if (this.users.some((x) => x.username === u || x.email === e))
      return alert("Already have an account"), false;
    const user = {
      id: Date.now(),
      username: u,
      email: e,
      password: p,
      createdAt: new Date().toLocaleString(),
      loggedIn: false,
    };
    this.users.push(user);
    localStorage.setItem("users", JSON.stringify(this.users));
    alert("Sign up successful");
    return true;
  }

  login(u, p) {
    const user = this.users.find((x) => x.username === u && x.password === p);
    if (!user) return alert("Invalid username or password"), false;
    user.loggedIn = true;
    this.currentUser = user;
    localStorage.setItem("users", JSON.stringify(this.users));
    localStorage.setItem("currentUser", JSON.stringify(user));
    return true;
  }

  logout() {
    if (!this.currentUser) return;
    const user = this.users.find((x) => x.id === this.currentUser.id);
    if (user) user.loggedIn = false;
    this.currentUser = null;
    localStorage.setItem("users", JSON.stringify(this.users));
    localStorage.removeItem("currentUser");
  }

  getProfile() {
    return this.currentUser;
  }
}

const auth = new UserAuth();
const form = document.querySelector("form");

if (form && document.getElementById("Email")) {
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const u = document.getElementById("username").value.trim();
    const eMail = document.getElementById("Email").value.trim();
    const p = document.getElementById("password").value.trim();
    if (u && eMail && p && auth.signup(u, eMail, p))
      window.location.href = "login.html";
  });
}

if (form && !document.getElementById("Email")) {
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const u = document.getElementById("username").value.trim();
    const p = document.getElementById("password").value.trim();
    if (u && p && auth.login(u, p)) window.location.href = "profile.html";
  });
}


const profileDiv = document.getElementById("signOut");
const userInfoDiv = document.getElementById("userInfo");

if (profileDiv && userInfoDiv) {
  if (!auth.currentUser || !auth.currentUser.loggedIn) {
    window.location.href = "login.html"; 
  } else {
    const user = auth.getProfile();
    userInfoDiv.innerHTML = `
      <p><strong>Username:</strong> ${user.username}</p>
      <p><strong>Email:</strong> ${user.email}</p>
      <p><strong>Created Date:</strong> ${user.createdAt}</p>
      <p><strong>Logged In:</strong> ${user.loggedIn}</p>
    `;

    document.getElementById("Profile").addEventListener("click", () => {
      auth.logout();
      window.location.href = "login.html"; 
    });
  }
}
