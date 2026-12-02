/* =========================================================
   AISHA SHOES — configuração do Firebase
   Enquanto "firebase" estiver como null, o site roda em
   MODO DEMONSTRAÇÃO (produtos salvos só neste navegador,
   senha do painel: aisha-demo).

   Para ativar o banco de dados real, cole aqui o objeto que o
   Firebase mostra em: Configurações do projeto > Seus apps > Web.
   Esses dados são públicos por natureza (não são senha);
   a proteção fica nas regras do Firestore (firestore.rules).
   ========================================================= */
window.AISHA_FIREBASE = {
  firebase: null,
  /* exemplo:
  firebase: {
    apiKey: "AIza...",
    authDomain: "aisha-shoes.firebaseapp.com",
    projectId: "aisha-shoes",
    appId: "1:000000000000:web:0000000000000000"
  },
  */
  // e-mail do usuário do lojista criado em Authentication > Usuários.
  // O painel pede só a senha; o e-mail fica aqui.
  adminEmail: "contato@aishashoes.com.br"
};
