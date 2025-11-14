import admin from "../config/firebase.js";

// formularios
export const showRegister = (req, res) => res.render("register");
export const showLogin = (req, res) => res.render("login");

// registrar usuario
export const registerUser = async (req, res) => {
  const { email, password } = req.body;

  try {
    const userRecord = await admin.auth().createUser({ email, password });
    console.log("✅ Usuario creado:", userRecord.uid);
    res.render("home", { user: userRecord });
  } catch (error) {
    console.error("❌ Error al registrar:", error);
    res.send(`Error al registrar: ${error.message}`);
  }
};

// inicio de sesión
export const loginUser = async (req, res) => {
  const { email } = req.body;

  try {
    const user = await admin.auth().getUserByEmail(email);
    res.render("home", { user });
  } catch (error) {
    res.send(`Error al iniciar sesión: ${error.message}`);
  }
};

// página de inicio
export const showHome = (req, res) => {
  res.render("home", { user: null });
};

// Cerrar sesión
export const logoutUser = (req, res) => {
  res.redirect("/login");
};
