# Script de Migração do Firestore para Plano Gratuito

Este é um script simples em Node.js para migrar coleções e documentos do Cloud Firestore de um projeto Firebase para outro.

Esta solução é ideal para quem está no plano gratuito (Spark) e não pode usar as ferramentas de `gcloud import/export`, que exigem o plano pago (Blaze).

## Problema que Resolve

O Firebase não permite a exportação ou importação de dados do Firestore no plano gratuito. Este script contorna essa limitação conectando-se aos dois projetos simultaneamente (origem e destino) e copiando os dados documento por documento via Admin SDK.

## Pré-requisitos

-   Node.js (v18 ou superior) instalado.
-   Dois projetos no Firebase (um de origem e um de destino).
-   Permissões de proprietário ou editor em ambos os projetos.

## Como Configurar e Usar

1.  **Clone este repositório:**
    ```bash
    git clone git@github.com:Jhowkley/firebase-firestore-migrator.git
    cd firebase-firestore-migrator
    ```

2.  **Instale as dependências:**
    ```bash
    npm install
    ```

3.  **Obtenha as Chaves de Serviço (Service Accounts):**
    Este script precisa de chaves de administrador para ambos os projetos.

    -   Siga os passos no Console do Firebase: **Configurações do Projeto** > **Contas de Serviço**.
    -   Clique em **"Gerar nova chave privada"** para o projeto de **ORIGEM**.
    -   Faça o mesmo para o projeto de **DESTINO**.

    Você terá dois arquivos `.json` baixados.

    -   Copie o arquivo `origem-key.example.json` para um novo arquivo chamado `origem-key.json`.
    -   Copie o arquivo `destino-key.example.json` para um novo arquivo chamado `destino-key.json`.
    -   Abra o `.json` real do projeto de **origem** que você baixou, copie seu conteúdo e cole-o dentro do arquivo `origem-key.json` que você acabou de criar (substituindo o conteúdo de exemplo).
    -   Faça o mesmo para o de **destino**.

    **⚠️ ATENÇÃO:** O arquivo `.gitignore` já está configurado para impedir que `origem-key.json` e `destino-key.json` sejam enviados ao GitHub. **Nunca publique suas chaves de serviço.**

4.  **Ative a API do Firestore no Projeto de Destino:**
    Se o projeto de destino for novo, você pode precisar ativar a API manualmente. Acesse o link que aparecerá no erro do terminal (algo como `console.developers.google.com/apis/api/firestore.googleapis.com/...`) e clique em "ATIVAR".

5.  **Configure o Script:**
    -   Abra o arquivo `migrar.js`.
    -   Edite a lista `colecoesParaMigrar` para incluir os nomes exatos das coleções que você deseja copiar:
    ```javascript
    // Lista de coleções que você quer migrar
    const colecoesParaMigrar = ['usuarios', 'produtos', 'pedidos']; // Adicione as suas aqui!
    ```

6.  **Execute a Migração:**
    ```bash
    node migrar.js
    ```

O script irá logar o progresso no terminal.

## Limitações

-   **Sub-coleções:** Este script simples migra apenas coleções de nível raiz. Ele **não** migra sub-coleções aninhadas dentro de documentos. Para isso, o script precisaria ser modificado para usar uma função recursiva.
-   **Limites do Plano Gratuito:** O plano Spark tem limites diários de leitura e escrita (aprox. 50k leituras/dia, 20k escritas/dia). Se seu banco de dados for muito grande, a migração pode ser interrompida pelo limite. Se isso acontecer, você pode ter que executá-la em partes ou esperar 24 horas.