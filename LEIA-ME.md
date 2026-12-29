# Magia Animal 1.0.0

A criança pensa num bicho e o **Micro**, um computadorzinho mágico em 3D, tenta adivinhar com perguntas de sim ou não. Quando ele erra, ela vence, toca o jingle, e o Micro aprende o bicho novo. É a recriação do programa em BASIC da revista, com uma rede neural no lugar da árvore. A partir de 3 anos: tudo é falado, os botões são grandes e ninguém precisa ler.

## Instalar
```
cd /opt/docker/compose && unzip -o magia-animal-1.0.0.zip && cd magia-animal
docker compose up -d --build
```
Abra `http://IP-DA-MAQUINA:7071`. A primeira montagem baixa cerca de 500 MB (PyTorch e o ouvido em português) e leva alguns minutos. Porta ocupada? Troque o `7071` no `docker-compose.yml`.

**Microfone:** o navegador só libera em endereço com **https**. No Cloudflare Tunnel, crie um hostname público apontando para `http://IP-DA-MAQUINA:7071` (ou `http://magia-animal:8000`, se o cloudflared estiver na mesma rede Docker). Pelo IP com http o jogo funciona, só com os botões. Na primeira vez, toque em Permitir quando o navegador pedir o microfone. Se o link ficar aberto na internet, proteja com o Cloudflare Access ou crie um PIN no cantinho dos adultos.

## Como se joga
1. **Jogar**, e pensar num bicho. Quem é pequeno pode **Escolher** uma figura: o Micro cobre os olhos com o chapéu, e o botão do olho mostra a figura de novo enquanto está apertado.
2. Responder falando ("sim", "não", "não sei") ou nos botões. O alto-falante repete a pergunta.
3. Se o Micro não adivinha, a criança venceu: jingle, confete e estrela. Ele pergunta que bicho era, ela fala ou aponta, e ele pede duas lições.
4. **Bichos** é um álbum: toque num para ver em 3D, girar com o dedo e ouvir uma curiosidade.

## Cantinho dos adultos (engrenagem, no alto)
Dificuldade (a automática equilibra as vitórias), o que ele aprendeu e como corrigir, a rede neural ao vivo, a árvore como na revista, bicho novo, pergunta nova, recomeçar com 2, 12 ou 42 bichos, e PIN.

## A rede neural
`app/rede.py` traz a rede de decisão da K-ia (camadas densas com GELU e dropout, AdamW, classes abertas, 15% separados para medir a qualidade, guarda o melhor treino). É uma cópia adaptada: não fala com a K-ia nem com serviço nenhum. Entradas = respostas; saídas = bichos. Treina de novo a cada partida, em menos de 1 segundo com 12 bichos (cerca de 4 com os 42).
O jogo também embute dois modelos prontos, que não decidem nada: um transforma som em letras (ouvido) e outro lê nomes novos em voz alta (Kokoro, ~350 MB, só baixa quando um adulto cria o primeiro bicho ou pergunta; até lá o navegador fala).

## Privacidade
O som é analisado no servidor e descartado. Fica guardado só o texto do que foi entendido, quando a criança confirma a figura, para acertar de primeira na próxima vez. Não há anúncio, conta, nem pedido para fora.

## Pastas
`dados/` guarda tudo o que ele aprendeu: para backup, copie essa pasta. `web/` tem o código das figuras (`npm i && npm run monta`; só para quem quiser mudar). `testes/teste_magia.py` testa o jogo no ar, mas **apaga o aprendizado**: use numa pasta de dados nova.

## Atualizar
Descompacte por cima e rode `docker compose up -d --build`. A pasta `dados/` não é tocada.

## Créditos
Ouvido: NVIDIA FastConformer pt (CC BY 4.0), convertido pelo sherpa-onnx. Voz: Kokoro-82M (Apache 2.0). Desenhos das perguntas: Fluent Emoji, Microsoft (MIT). three.js (MIT). Letra Baloo 2 (OFL). Bichos, Micro, sons e jingle foram feitos para este jogo.

## 1.0.1: abre também sem 3D
- Se o navegador estiver sem aceleração gráfica (WebGL), se a placa de vídeo parar ou se o aparelho for lento demais, o jogo troca sozinho para figuras prontas. As regras, a voz e o aprendizado são os mesmos. No canto aparece "v1.0.1 sem 3D".
- Para ligar o 3D no Chrome: Configurações → Sistema → "Usar aceleração gráfica quando disponível", e reabrir. `chrome://gpu` mostra o estado do WebGL.
- `/?2d` no endereço força o modo sem 3D.
- Se algo impedir a abertura, aparece o motivo e o botão "Tentar de novo", em vez de só as bolinhas.
- Figuras: `web/plano.mjs`; código: `web/plano.js`; vigia da abertura: `web/espera.js`.

## 1.0.2: ouve sempre e lembra na hora
- **Microfone:** a partir da segunda partida, a captura antiga continuava ligada e misturava silêncio com a voz. Agora ela é desligada de verdade; se o som parar de chegar, ou depois de três tentativas sem entender, o microfone é religado sozinho. Depois de repetir quatro vezes ele para de falar, mas segue ouvindo.
- **Casinha no meio de uma pergunta:** o botão "Jogar" não some mais.
- **Bicho ensinado vale já na partida seguinte.** A rede dá o palpite e a memória confere (`Rede.chances`); antes só valia quando o treino terminava. O que a criança não contou sobre um bicho do álbum, ele lê no álbum com peso menor. No começo "revista" continua sabendo só o que ouve.
- **Sem palpite absurdo:** bicho que contraria uma resposta óbvia (`OBVIAS` em `jogo.py`) ou duas outras não é palpite. Se nenhum combina, ele pergunta mais um pouco, desiste e pede para aprender.

## 1.1.0: mais esperto, por voz, com termômetro e nome
- **Perguntas com sentido:** antes de perguntar, o robô confere com os bichos do álbum se a resposta já não está dada (`Jogo._pergunta`), e leva em conta que pode ser um bicho que ainda não conhece (`Jogo._mundo`). Perguntas raras ("faz mel?") só quando desconfia. As lições seguem a mesma regra.
- **Tudo por voz:** no início "jogar", "brincar", "bichos" ou "seu nome"; depois "já pensei" ou "escolher"; no fim "de novo" ou "parar". O navegador só libera som e microfone após o primeiro toque na página: vale em qualquer lugar da tela. O áudio vai só para este servidor e não é guardado. Para desligar: cantinho dos adultos, "ouvir".
- **Termômetro:** o quanto o robô acha que está perto (`calor`, 0 a 1). Tá frio, morno, quente, pelando; ele fala quando muda.
- **Nome do robô:** a plaquinha na tela inicial. Por voz, pelos botões ou escrito. Fica no navegador, então cada computador tem o seu. 150 nomes têm voz gravada; os outros usam a voz do navegador.
- **Sessões:** cada abertura tem placar e dificuldade próprios (`X-Jogador`, só na memória do servidor). Recarregar a página continua a mesma sessão. O que se aprende sobre os bichos é de todos. O cantinho dos adultos mostra o total.
- **Versão** no canto de cima, à direita, em todas as telas ("2D" = sem aceleração gráfica).

## 1.1.1: microfone no tablet
- Microfone riscado = desligado. Tocar nele tenta de novo e, se não ligar, explica o motivo e o que fazer (sem https, bloqueado no site, bloqueado no Android, em uso, sem som). Vale também no meio da partida.
- Quem negou a permissão uma vez: o site não pode perguntar de novo por conta própria, é regra do Chrome. Libere no ícone ao lado do endereço, em Permissões; ao liberar, o jogo liga o microfone.
- Aparelho que não aceita os filtros de voz, demora a mandar som ou não tem AudioWorklet também funciona.

## 1.2.0: figura para os bichos novos, e ele não desiste no primeiro erro
- **Figura:** ao criar um bicho, o servidor procura o nome na Wikipédia em português, confere se é mesmo um bicho, busca fotos livres no Wikimedia Commons, recorta o animal e pinta como figurinha. Leva de 10 a 40 segundos; até lá aparece o ovo. Os bichos já criados ganham a sua quando o jogo reinicia.
- **Escolher ou trocar:** cantinho dos adultos, "Figuras dos bichos novos": até 4 opções, procurar por outro nome, sem figura, ou uma foto da família (essa não sai do servidor). Autor e licença ficam ao lado de cada foto.
- **Internet:** só o nome do bicho sai, para pt.wikipedia.org, commons.wikimedia.org e os endereços de imagem deles. O recorte e a pintura são locais (`app/figuras.py`). Sem internet, o jogo segue com o ovo. `CONTATO` no `docker-compose.yml` é opcional.
- **Palpite errado:** ganha mais perguntas (3, 5 ou 6, conforme a dificuldade), faz pelo menos 3 antes de desistir enquanto houver o que perguntar, e pode dar 2, 3 ou 4 palpites.
- Testes: `testes/teste_figuras.py`.

## 1.2.1: a tela não apaga no meio da partida
- O jogo pede ao aparelho para manter a tela acesa (Screen Wake Lock) desde o primeiro toque, e renova a cada toque ou resposta por voz. Depois de 10 minutos sem uso, solta.
- Se o navegador recusar (antigo, endereço http, economia de bateria), toca um vídeo minúsculo e mudo, que também segura a tela na maioria dos aparelhos.
