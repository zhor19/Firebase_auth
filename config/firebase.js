import admin from "firebase-admin";
import dotenv from "dotenv";
import { readFileSync, existsSync } from "fs";

dotenv.config();

const path = process.env.FIREBASE_CREDENTIALS;

if (!existsSync(path)) {
  console.error("❌ No se encuentra el archivo de credenciales:", path);
  process.exit(1);
}

const serviceAccount = JSON.parse(readFileSync(path));

admin.initializeApp({
  credential: admin.credential.cert(serviceAccount),
});

console.log("✅ Firebase inicializado correctamente");

export default admin;
