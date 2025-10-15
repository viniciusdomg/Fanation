import { initializeApp, cert } from "firebase-admin/app";
import { getStorage } from 'firebase-admin/storage'
import serviceAccount from "../../firebase-credentials.json" with { type: "json" };

initializeApp({
  credential: cert(serviceAccount),
  storageBucket: "pessoal-fanation.firebasestorage.app"
});

const bucket = getStorage().bucket();

export default bucket;