import { TABLES } from "../supabase/tables";

export const APP_NAME = "EcoColet";

/** Prefixo legado do Firestore / Storage (Supabase Storage: use o mesmo padrão no bucket). */
export const APP_COLLECTION = "eco_colet";
export const APP_ROOT_DOC_ID = "app";

/** @deprecated Use `TABLES` do módulo `../supabase/tables`. */
export const SUBCOLLECTIONS = {
  usuarios: TABLES.profiles,
  moradores: TABLES.moradores,
  parceiros: TABLES.parceiros,
  pontosColeta: TABLES.pontosColeta,
  solicitacoes: TABLES.solicitacoesColeta,
  coletas: TABLES.coletasRealizadas,
  conteudos: TABLES.conteudosEducativos,
  notificacoes: TABLES.notificacoes,
};

export { TABLES };

export const STORAGE_ROOT_PREFIX = "eco_colet";

export function storagePathFor(...segments) {
  return [STORAGE_ROOT_PREFIX, ...segments].join("/");
}
