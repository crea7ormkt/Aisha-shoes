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
  firebase: {
    apiKey: "AIzaSyCgrmlpBwtKzQz7AnQvZjo1gtAmoC2KlMY",
    authDomain: "aisha-shoes.firebaseapp.com",
    projectId: "aisha-shoes",
    storageBucket: "aisha-shoes.firebasestorage.app",
    messagingSenderId: "259383012624",
    appId: "1:259383012624:web:ff0104a867db35c3f50995"
  },
  /* exemplo:
  firebase: {
    apiKey: "AIza...",
    authDomain: "aisha-shoes.firebaseapp.com",
    projectId: "aisha-shoes",
    appId: "1:000000000000:web:0000000000000000"
  },
  */
  // logins do painel criados em Authentication > Usuários (lojista e suporte Crea7or).
  // O painel pede só a senha; os e-mails ficam aqui e também em firestore.rules.
  adminEmails: ["aishashoes@gmail.com", "crea7ormkt@gmail.com"]
};
