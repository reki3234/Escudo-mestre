# Escudo do Mestre — app de mesa para Ordem Paranormal

Bestiário · Grimório · Soundboard · Gerador de NPC · Arsenal. Tudo offline, dados guardados no próprio celular.

## Como gerar o APK (sem instalar nada no PC)

1. Crie uma conta grátis em github.com e um repositório **privado** novo (ex.: `escudo-mestre`).
2. Envie o conteúdo desta pasta para o repositório (botão *Add file → Upload files*, arraste tudo, inclusive a pasta `.github`). Se o GitHub não enviar a pasta oculta `.github`, crie o arquivo na mão: *Add file → Create new file*, nome `.github/workflows/build-apk.yml`, e cole o conteúdo do arquivo que está nesta pasta.
3. Abra a aba **Actions** → *Gerar APK*. Ele roda sozinho; se não rodar, clique em *Run workflow*. Leva uns 4–6 min.
4. Quando ficar verde, clique na execução e baixe **EscudoDoMestre-apk** (zip com `app-debug.apk`).
5. Passe o APK para o celular, abra e permita “instalar apps desconhecidos”.

## Alternativa: Android Studio
Abra esta pasta no Android Studio (Hedgehog ou mais novo) e use *Build → Build APK(s)*.

## Dicas
- Som com tela bloqueada: o app cria uma notificação “Escudo do Mestre” enquanto toca (é o que impede o Android de matar o áudio). Aceite a permissão de notificações.
- Em Android com economia de bateria agressiva (Xiaomi, Samsung etc.), coloque o app em “Sem restrições” na bateria.
- Seus áudios ficam dentro do app; o backup JSON (Configurações) cobre tudo menos os áudios.
- Para mexer nas tabelas do gerador de NPC: `app/src/main/assets/www/js/data-npc.js`. Armas padrão: `data-weapons.js`.
- Requer Android 10 ou superior.

## Fichas (criaturas e NPCs)
Estrutura no estilo da ficha do CRIS: pentágono de atributos, barras de Vida/Sanidade/Esforço, Defesa, Bloqueio, Esquiva, Perícias, Armas, Rituais e Habilidades. Toque no lápis para editar. Armas e rituais puxados do catálogo/grimório viram cópias: editar na ficha não altera o original. Criaturas antigas migram sozinhas.

## NEX e rituais do livro
Na ficha de NPC há a seção *Progressão (NEX)*: escolha classe (Mundano, Combatente, Especialista, Ocultista), NEX (0, 5, 10 … 95, 99) e trilha. O app calcula PV, SAN, PE, PE por turno, DT de rituais e círculo máximo, e *Aplicar cálculo* grava na ficha. Também adiciona habilidades de classe/trilha até o NEX e poderes da classe. O grimório já vem com os 83 rituais do livro (restaurar em Configurações). Os textos são resumos; confira detalhes no livro.

## Jogadores e links de ficha
Aba **Jogadores**: crie o agente (mesma ficha dos NPCs, com NEX/classe) e toque em *Compartilhar ficha com o jogador*. O link leva a ficha inteira dentro do endereço, sem servidor.
Para o link funcionar o app precisa estar na internet (o APK sozinho não tem endereço):
1. No GitHub: *Settings → Pages → Source: GitHub Actions* (em conta grátis o repositório precisa ser público; alternativa: arrastar a pasta `app/src/main/assets/www` em netlify.com/drop).
2. O workflow `.github/workflows/pages.yml` publica o app em `https://SEU-USUARIO.github.io/NOME-DO-REPO/`.
3. Cole esse endereço no campo da tela de compartilhar (só na primeira vez).
O jogador abre o link no celular e vê só a aba Jogadores, com a ficha dele (dá para controlar vida, sanidade e PE). Se você mudar a ficha, mande o link de novo: ela é atualizada. Sem link: *Copiar código* ou *Salvar arquivo*, e o jogador usa *Importar ficha*.
Atenção: quem tem o link vê toda a ficha. Imagens do personagem não vão no link.

## Atualização: ficha para baixar
O link foi trocado por *Baixar ficha para enviar ao jogador* (arquivo .json). O jogador usa Jogadores → Importar ficha. O workflow de GitHub Pages ficou opcional.

## Atualizar a ficha de um jogador
Mudou algo na ficha dele (ritual, arma, atributo, NEX)? Na ficha do jogador toque em *Baixar ficha* e envie o arquivo de novo. Quando ele importar, o app mostra o que mudou e atualiza a mesma ficha, mantendo vida, sanidade, PE atuais, condições, anotações e itens dele. No seu app, o card do jogador mostra "● alterada desde o último envio" quando há mudanças ainda não enviadas.
Condições: botão *Condições* na ficha (aparecem em vermelho na tela principal).

## Tempo real (Firebase) — passo a passo
1. Entre em https://console.firebase.google.com com uma conta Google → *Criar um projeto* (pode desligar o Google Analytics).
2. No menu *Build / Criação* → *Realtime Database* → *Criar banco de dados* → escolha qualquer região → *Iniciar no modo de teste*.
3. Aba **Regras**: troque o conteúdo por `{ "rules": { ".read": true, ".write": true } }` e toque em *Publicar* (o modo de teste expira em 30 dias, por isso esse passo).
4. Aba **Dados**: copie o endereço que aparece no topo (algo como `https://nome-default-rtdb.firebaseio.com`).
5. No app: Configurações → *Ao vivo* → cole o endereço → *Ligar*.
6. Baixe e envie **uma vez** o arquivo de cada jogador (ele precisa importar de novo; o arquivo agora leva o código da sua sala). Depois disso a ficha dele atualiza sozinha.
O que o mestre muda (ritual, arma, atributo, NEX…) aparece na hora para o jogador. Vida, sanidade, PE, condições, notas e inventário valem para os dois lados (quem mexeu por último vale). Cada ficha usa um código secreto na sala, mas as regras acima deixam o banco aberto: não divulgue o endereço. Precisa de internet nos dois aparelhos; sem sinal a ficha continua funcionando e sincroniza quando voltar.

## Importante: atualizar o APK sem perder dados
O APK agora usa sempre a mesma assinatura (`app/escudo-debug.keystore`), então as próximas versões instalam por cima da anterior sem apagar nada. Esta versão (com permissão de internet) tem assinatura diferente da primeira: antes de instalar, em Configurações → *Exportar backup*, desinstale a antiga, instale a nova e use *Importar backup*. (Os arquivos de áudio não entram no backup.)

## Jogadores acessam por link (sem arquivo)
1. Suba o projeto num repositório PÚBLICO do GitHub. Em Settings → Pages → Source: **GitHub Actions**. O workflow `pages.yml` publica o app em `https://SEUUSUARIO.github.io/NOME-DO-REPO/`.
2. No app do mestre: Configurações → Ao vivo → cole a URL do Firebase e toque Ligar; cole o endereço do site acima em "Endereço do site do app".
3. Abra a ficha do jogador → "Baixar ficha para enviar ao jogador" → **Enviar link da ficha**. Mande pelo WhatsApp.
4. O jogador abre o link no navegador do celular: a ficha carrega da nuvem e atualiza ao vivo. Pode "Adicionar à tela inicial".
Atenção: as regras do Firebase estão abertas; não compartilhe o endereço do banco, só os links das fichas.

## Tabletop (mesa de RPG)
Igual ao mapa de RPG do mestre. Zoom livre: pinça com dois dedos (ou roda do mouse) para aproximar uma área, arraste para mover o mapa. Os tokens são arrastáveis.
- ☰ abre o menu: mapas (trocar, renomear, trocar a imagem 🖼, remover ✕, ＋ adicionar), mapa do boss oculto, monstros em cards (＋ Colocar põe no meio do mapa, ＋ Novo monstro com seu PNG; fundo branco some sozinho).
- Na Vila, toque numa zona roxa para entrar no local; ← volta; 🚪 entra na escola.
- Barra de baixo (com um token selecionado): Virar (espelha), Girar ↺ / ↻ (15° por toque), Menor / Maior, Remover. Token selecionado ganha aura branca. Toque num espaço vazio para esconder/mostrar a interface.
- Tempo real: com o "Ao vivo" ligado, ☰ → "Enviar link da mesa" e abra no tablet (ou no celular dos jogadores). Quem abre o link move os tokens; só o mestre troca de mapa.
