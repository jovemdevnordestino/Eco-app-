import { collection, doc, setDoc, serverTimestamp } from "firebase/firestore";

export const APP_NAME = "Eco Colet";
export const APP_COLLECTION = "eco_colet";
export const APP_ROOT_DOC_ID = "app";

export const SUBCOLLECTIONS = {
  usuarios: "usuarios",
  moradores: "moradores",
  parceiros: "parceiros",
  pontosColeta: "pontos_coleta",
  solicitacoes: "solicitacoes_coleta",
  coletas: "coletas_realizadas",
  conteudos: "conteudos_educativos",
  notificacoes: "notificacoes",
};

export function ecoColetRootDocRef(db) {
  return doc(db, APP_COLLECTION, APP_ROOT_DOC_ID);
}

export function ecoColetSubcollectionRef(db, subKey) {
  const name = SUBCOLLECTIONS[subKey] ?? subKey;
  return collection(db, APP_COLLECTION, APP_ROOT_DOC_ID, name);
}

export const STORAGE_ROOT_PREFIX = "eco_colet";

export function storagePathFor(...segments) {
  return [STORAGE_ROOT_PREFIX, ...segments].join("/");
}

export async function ensureEcoColetRootDocument(db) {
  await setDoc(
    ecoColetRootDocRef(db),
    {
      appName: APP_NAME,
      slug: APP_COLLECTION,
      updatedAt: serverTimestamp(),
    },
    { merge: true }
  );
}
