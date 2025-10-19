// migrar.js

const admin = require('firebase-admin');

// Carregue as chaves de cada projeto
const serviceAccountOrigem = require('./origem-key.json');
const serviceAccountDestino = require('./destino-key.json');

// Inicialize os apps do Firebase, dando um nome único para cada um
const appOrigem = admin.initializeApp({
  credential: admin.credential.cert(serviceAccountOrigem)
}, 'origem');

const appDestino = admin.initializeApp({
  credential: admin.credential.cert(serviceAccountDestino)
}, 'destino');


// Crie referências para os bancos de dados de cada projeto
const dbOrigem = appOrigem.firestore();
const dbDestino = appDestino.firestore();

// --- AQUI COMEÇA A LÓGICA DA MIGRAÇÃO ---

// Lista de coleções que você quer migrar
const colecoesParaMigrar = ['inscricoes', 'jogos', 'usuarios']; // Adicione os nomes das suas coleções aqui

async function migrarDados() {
  console.log('Iniciando a migração...');

  for (const nomeColecao of colecoesParaMigrar) {
    console.log(`Migrando coleção: ${nomeColecao}...`);
    
    // Pega todos os documentos da coleção de origem
    const snapshot = await dbOrigem.collection(nomeColecao).get();

    if (snapshot.empty) {
      console.log(`Coleção ${nomeColecao} está vazia, pulando.`);
      continue;
    }

    let contador = 0;
    // Percorre cada documento e o insere no banco de destino
    for (const doc of snapshot.docs) {
      // Usamos .set() com o mesmo ID do documento de origem
      await dbDestino.collection(nomeColecao).doc(doc.id).set(doc.data());
      contador++;
    }
    console.log(`Sucesso! ${contador} documentos migrados para a coleção ${nomeColecao}.`);
  }

  console.log('Migração concluída com sucesso!');
}

// Executa a função de migração
migrarDados().catch(error => console.error('Ocorreu um erro:', error));