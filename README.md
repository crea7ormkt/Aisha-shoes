# AISHA SHOES · site catálogo

Site estático (HTML + JS), pedidos pelo WhatsApp, painel do lojista em `#admin`.

## Publicar no Render
1. Render › New › Static Site › conecte este repositório do GitHub.
2. Build command: deixe vazio. Publish directory: `.` (raiz).
   (ou New › Blueprint, que lê o `render.yaml` com os cabeçalhos de segurança já prontos)
3. Depois, em Settings › Custom Domains, conecte `aishashoes.com.br`.

## Publicar no Netlify (alternativa)
1. Netlify › Add new site › Import from Git › escolha este repositório.
2. Build command: deixe vazio. Publish directory: `/` (raiz).
3. Depois, em Domain management, conecte `aishashoes.com.br`.

## Ligar o banco de dados (Firebase)
1. Crie o projeto no Firebase, ative Firestore e Authentication (e-mail/senha).
2. Crie o usuário `contato@aishashoes.com.br` e desative a inscrição pública
   (Authentication › Configurações › Ações do usuário).
3. Cole o objeto de configuração Web em `js/firebase-config.js`.
4. Cole `firestore.rules` em Firestore › Regras › Publicar.
5. Em Authentication › Configurações › Domínios autorizados, adicione o domínio do site.

Sem Firebase, o site roda em modo demonstração (dados só no navegador).
