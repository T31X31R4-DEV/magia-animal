"""Os bichos do álbum e as perguntas. O que a máquina SABE sobre cada um não está aqui: ela aprende jogando.
A tabela FATOS só serve para o "começo" (os bichos que ela já conhece no 1º dia) e para um adulto mandar ensinar tudo de uma vez."""

# código: (o/a, nome, outros jeitos de falar, uma coisa legal para contar)
BICHOS = {
    "baleia": ("a", "baleia", "baleinha|baleião", "A baleia é o maior bicho do mundo, e canta debaixo da água!"),
    "leao": ("o", "leão", "leãozinho|rei leão", "O leão ruge tão alto que dá para ouvir de muito longe. Roaaar!"),
    "zebra": ("a", "zebra", "zebrinha", "Cada zebra tem listras diferentes. Nenhuma é igual à outra!"),
    "castor": ("o", "castor", "castorzinho", "O castor corta árvores com os dentes e faz uma casa no rio!"),
    "porcoespinho": ("o", "porco-espinho", "ouriço|espinho|bicho de espinho", "O porco-espinho levanta os espinhos quando está com medo."),
    "camelo": ("o", "camelo", "camelinho|dromedário", "O camelo guarda comida na corcova e aguenta muito calor!"),
    "cachorro": ("o", "cachorro", "cachorrinho|cão|au au|auau|dog", "O cachorro balança o rabo quando está feliz. Au, au!"),
    "gato": ("o", "gato", "gatinho|miau|gata", "O gato dorme quase o dia inteiro. Miau!"),
    "vaca": ("a", "vaca", "vaquinha|mumu|boi|muu", "A vaca dá leite, e do leite a gente faz queijo. Muuu!"),
    "cavalo": ("o", "cavalo", "cavalinho|pocotó|égua|pônei", "O cavalo consegue dormir em pé!"),
    "porco": ("o", "porco", "porquinho|oinc", "O porco adora rolar na lama para ficar fresquinho. Oinc, oinc!"),
    "ovelha": ("a", "ovelha", "ovelhinha|carneiro|carneirinho|béé|bé", "A lã da ovelha vira casaco quentinho. Béééé!"),
    "galinha": ("a", "galinha", "galinhazinha|galo|cocó|pintinho|galinha pintadinha", "A galinha bota ovo e cuida dos pintinhos. Có, có, có!"),
    "pato": ("o", "pato", "patinho|quá quá|quaquá", "A pena do pato não molha! Quá, quá, quá!"),
    "coelho": ("o", "coelho", "coelhinho", "O coelho tem orelhas compridas para escutar tudo."),
    "elefante": ("o", "elefante", "elefantinho|fante", "O elefante usa a tromba para beber água e tomar banho!"),
    "girafa": ("a", "girafa", "girafinha", "A girafa é o bicho mais alto do mundo. Come folha lá no alto da árvore!"),
    "macaco": ("o", "macaco", "macaquinho|mico|gorila", "O macaco pula de galho em galho. U-u, a-a!"),
    "tigre": ("o", "tigre", "tigrinho|tigrão", "O tigre gosta de nadar, sabia? É um ótimo nadador!"),
    "urso": ("o", "urso", "ursinho|ursão", "O urso dorme o inverno inteirinho!"),
    "jacare": ("o", "jacaré", "jacarezinho|crocodilo", "O jacaré tem uma boca enorme, cheia de dentes!"),
    "tartaruga": ("a", "tartaruga", "tartaruguinha|jabuti|cágado", "A tartaruga carrega a casa nas costas, e anda bem devagar."),
    "cobra": ("a", "cobra", "cobrinha|serpente|jiboia", "A cobra não tem patas e anda deslizando. Sssss!"),
    "sapo": ("o", "sapo", "sapinho|perereca|rã", "O sapo dá pulos bem altos. Croac, croac!"),
    "peixe": ("o", "peixe", "peixinho|nemo", "O peixe respira debaixo da água!"),
    "tubarao": ("o", "tubarão", "tubarãozinho|baby shark", "O tubarão troca de dentes a vida toda."),
    "golfinho": ("o", "golfinho", "golfinhozinho|boto", "O golfinho é muito esperto e adora pular nas ondas!"),
    "polvo": ("o", "polvo", "polvinho", "O polvo tem oito braços e três corações!"),
    "pinguim": ("o", "pinguim", "pinguinzinho", "O pinguim não voa, mas nada como um foguete!"),
    "coruja": ("a", "coruja", "corujinha", "A coruja fica acordada de noite. Uh, uh!"),
    "papagaio": ("o", "papagaio", "papagainho|loro|louro|arara|periquito", "O papagaio imita a voz da gente!"),
    "borboleta": ("a", "borboleta", "borboletinha", "A borboleta nasce lagarta e depois ganha asas!"),
    "abelha": ("a", "abelha", "abelhinha|abeia", "A abelha faz o mel visitando as flores. Bzzzz!"),
    "joaninha": ("a", "joaninha", "joana", "A joaninha come os bichinhos que estragam as plantas."),
    "aranha": ("a", "aranha", "aranhinha|dona aranha", "A aranha tem oito patas e faz a própria teia!"),
    "caranguejo": ("o", "caranguejo", "caranguejinho|siri", "O caranguejo anda de lado!"),
    "rinoceronte": ("o", "rinoceronte", "rinocerontezinho|rino", "O rinoceronte tem um chifre bem no nariz!"),
    "onca": ("a", "onça", "oncinha|onça pintada|leopardo", "A onça-pintada mora no Brasil, e adora nadar!"),
    "canguru": ("o", "canguru", "canguruzinho", "O filhotinho do canguru mora na bolsa da mamãe!"),
    "dinossauro": ("o", "dinossauro", "dino|dinossaurinho|tiranossauro|rex", "Os dinossauros viveram há muito, muito tempo!"),
    "flamingo": ("o", "flamingo", "flaminguinho", "O flamingo dorme de pé numa perna só!"),
    "serpente": ("a", "serpente marinha", "monstro do mar|dragão|dragão do mar", "A serpente marinha só existe nas histórias dos marinheiros!"),
}

# código: (pergunta, desenho)
PERGUNTAS = {
    "agua": ("Ele vive na água?", "1f30a"),
    "voa": ("Ele voa?", "1f985"),
    "pelo": ("Ele tem pelo fofinho?", "1f9f8"),
    "listras": ("Ele tem listras?", "listras"),
    "espinhos": ("Ele tem espinhos?", "espinhos"),
    "esguicha": ("Ele esguicha água?", "26f2"),
    "roi": ("Ele rói madeira?", "1fab5"),
    "tromba": ("Ele tem uma tromba?", "tromba"),
    "pescoco": ("Ele tem o pescoço bem comprido?", "pescoco"),
    "penas": ("Ele tem penas?", "1fab6"),
    "grande": ("Ele é maior do que um carro?", "1f697"),
    "pequeno": ("Ele cabe na sua mão?", "1f90f"),
    "chifre": ("Ele tem chifre?", "chifre"),
    "juba": ("Ele tem uma juba, cheia de cabelo?", "juba"),
    "fazenda": ("Ele mora na fazenda?", "1f69c"),
    "pula": ("Ele anda pulando?", "pulo"),
    "casco": ("Ele tem uma casca dura nas costas?", "casco"),
    "quatro": ("Ele tem quatro patas?", "1f43e"),
    "muitas": ("Ele tem mais de quatro patas?", "muitas"),
    "carne": ("Ele come carne?", "1f356"),
    "orelhao": ("Ele tem orelhas grandes?", "orelhao"),
    "pintas": ("Ele tem pintinhas?", "pintas"),
    "verde": ("Ele é verde?", "verde"),
    "preto": ("Ele é preto e branco?", "preto"),
    "rasteja": ("Ele se arrasta no chão?", "rasteja"),
    "corcova": ("Ele tem uma corcova nas costas?", "corcova"),
    "casa": ("Ele mora em casa, com a gente?", "1f3e0"),
    "mel": ("Ele faz mel?", "1f36f"),
    "bolsa": ("Ele carrega o filhote numa bolsa na barriga?", "bolsa"),
    "gelo": ("Ele mora no gelo?", "2744-fe0f"),
    "bico": ("Ele tem bico?", "bico"),
    "noite": ("Ele gosta de ficar acordado de noite?", "1f319"),
    "dentes": ("Ele tem dentes bem grandes?", "1f9b7"),
    "banana": ("Ele adora banana?", "1f34c"),
}
_S = {
    "baleia": "agua esguicha grande", "leao": "pelo juba quatro carne dentes", "zebra": "pelo listras quatro preto", "castor": "agua pelo roi quatro dentes", "porcoespinho": "espinhos quatro noite",
    "camelo": "pelo quatro corcova pescoco", "cachorro": "pelo quatro casa carne", "gato": "pelo quatro casa carne noite", "vaca": "pelo quatro fazenda chifre preto pintas", "cavalo": "pelo quatro fazenda",
    "porco": "quatro fazenda", "ovelha": "pelo quatro fazenda", "galinha": "penas fazenda bico", "pato": "agua penas voa bico fazenda", "coelho": "pelo pula orelhao quatro casa", "elefante": "tromba grande orelhao quatro esguicha",
    "girafa": "pelo pescoco grande quatro pintas", "macaco": "pelo banana", "tigre": "pelo listras quatro carne dentes", "urso": "pelo quatro dentes", "jacare": "agua verde quatro carne dentes rasteja",
    "tartaruga": "agua casco quatro verde", "cobra": "rasteja carne verde", "sapo": "agua verde pula quatro pequeno", "peixe": "agua pequeno", "tubarao": "agua carne dentes grande", "golfinho": "agua pula",
    "polvo": "agua muitas", "pinguim": "agua penas gelo preto bico", "coruja": "penas voa noite bico", "papagaio": "penas voa verde bico casa", "borboleta": "voa pequeno muitas", "abelha": "voa pequeno muitas listras mel",
    "joaninha": "voa pequeno muitas pintas casco", "aranha": "pequeno muitas", "caranguejo": "agua casco muitas pequeno", "rinoceronte": "chifre grande quatro", "onca": "pelo quatro pintas carne dentes noite",
    "canguru": "pelo pula bolsa orelhao", "dinossauro": "grande carne dentes verde", "flamingo": "penas pescoco bico voa agua", "serpente": "agua verde pescoco grande rasteja dentes",
}
# respostas que mudam de criança para criança: a máquina começa sem opinião
_TALVEZ = {"grande": "leao camelo urso cavalo vaca tubarao golfinho polvo cobra jacare", "carne": "urso coruja aranha polvo golfinho pinguim peixe porco porcoespinho macaco sapo galinha", "agua": "flamingo pato sapo jacare tartaruga caranguejo castor pinguim serpente",
           "pelo": "zebra vaca cavalo camelo girafa porco porcoespinho elefante rinoceronte", "casa": "peixe tartaruga coelho papagaio", "pequeno": "sapo peixe caranguejo castor pato", "voa": "galinha pato flamingo joaninha", "dentes": "tubarao camelo cavalo porco macaco castor cobra cachorro gato golfinho",
           "pintas": "vaca cachorro cavalo cobra dinossauro gato galinha sapo tartaruga peixe", "verde": "tartaruga cobra papagaio dinossauro peixe", "rasteja": "jacare tartaruga serpente caranguejo", "pula": "golfinho macaco", "esguicha": "elefante golfinho polvo", "quatro": "macaco canguru dinossauro sapo",
           "orelhao": "cachorro macaco canguru elefante porco", "noite": "gato onca porcoespinho leao", "pescoco": "camelo cavalo dinossauro serpente pato", "chifre": "vaca ovelha girafa", "preto": "vaca pinguim gato cachorro", "fazenda": "cachorro gato pato coelho", "muitas": "polvo borboleta", "casco": "joaninha",
           "gelo": "urso baleia", "listras": "gato peixe", "corcova": "", "espinhos": "", "roi": "coelho", "bico": "polvo tartaruga", "banana": "elefante papagaio"}
FATOS = {b: {q: (1.0 if q in _S[b].split() else -1.0) * (.35 if b in _TALVEZ.get(q, "").split() else 1.0) for q in PERGUNTAS} for b in BICHOS}

COMECO = {"revista": ["baleia", "leao"],                              # como no programa original: dois bichos e uma pergunta
          "filhote": ["baleia", "leao", "cachorro", "gato", "vaca", "galinha", "elefante", "peixe", "coelho", "borboleta", "tartaruga", "macaco"],
          "sabida": list(BICHOS)}


# nomes para o robô: os primeiros aparecem como figurinhas; todos têm voz gravada e são entendidos pelo microfone
NOMES = ("Pipoca Faísca Bipe Biscoito Pingo Bolota Tico Zezé Lulu Robô Nino Estrela "
         "Micro Mimi Bibi Bob Bidu Totó Teco Kiko Kika Lola Lili Lino Nina Nico Nono Pepe Pipo Pitoco Pituca Paçoca Pudim Brigadeiro Bombom Jujuba Chiclete Batata Banana Abacate Limão Coco Cookie Panqueca Tapioca Farofa "
         "Trovão Relâmpago Foguete Cometa Lua Sol Júpiter Marte Raio Turbo Max Rex Thor Hulk Zico Zeca Zuzu Juca Chico Chiquinho Beto Betinho Tonico Tuca Tuti Toby Fred Felipe Pedro João Joãozinho José Miguel Davi Arthur Gabriel "
         "Lucas Mateus Rafael Bernardo Heitor Samuel Enzo Theo Gael Caio Bruno Daniel Vitor Vinícius Gustavo Leo Luiz Paulo Marcos Carlos Antônio Francisco Maria Ana Júlia Alice Sofia Helena Laura Luísa Manuela Valentina Isabela Beatriz Clara "
         "Cecília Lara Lívia Melissa Yasmin Mariana Gabriela Rafaela Duda Bia Malu Bela Princesa Rei Amigo Amigão Fofinho Fofo Bebê Mágico Merlim Cartola Maguinho Tela Botão Parafuso Chip Pixel Bit Byte Robozinho Computador Teixeira").split()


def cod_nome(n):
    import re, unicodedata
    return re.sub(r"[^a-z]", "", "".join(c for c in unicodedata.normalize("NFD", n.lower()) if unicodedata.category(c) != "Mn"))


def frases():
    """Tudo o que o Micro fala com voz gravada: {nome do arquivo: texto}."""
    f = {
        "oi": "Oi! Vamos brincar de adivinhar?", "oieu": "Oi! Eu sou", "vamos": "Vamos brincar de adivinhar?", "falajogar": "É só falar: jogar!", "falapensei": "Já pensou? Então fala: já pensei!", "falanovo": "Quer mais? Fala: de novo!",
        "semnome": "Eu ainda não tenho nome. Quer me dar um? Aperta a plaquinha!", "batiza": "Oba! Como eu vou me chamar? Fala um nome, ou aperta um!", "assim": "É assim?", "chamo": "Agora eu me chamo", "gosteinome": "Adorei! Obrigado!",
        "frio": "Hum, tá frio.", "morno": "Tá esquentando!", "quente": "Tá quente!", "pelando": "Tá pelando!", "esfriou": "Ih, esfriou!", "pense": "Pense num bicho bem legal. Mas não me conta, hein! É segredo.", "pronto": "Já pensou? Então aperta o botão verde!",
        "escolha": "Eu vou tapar os olhos. Escolhe um bicho aí!", "olhando": "Tá bom! Já escolheu? Agora eu vou adivinhar!", "comeca": "Oba! Vou fazer umas perguntas.",
        "hmm1": "Hummm.", "hmm2": "Ah, tá!", "hmm3": "Entendi!", "hmm4": "Interessante!", "hmm5": "Hum, deixa eu pensar.",
        "sei": "Já sei! Já sei!", "acho": "Eu acho que é…", "denovo": "Hum, então deixa eu pensar mais.", "errei1": "Ih, errei! Mas eu não desisto. Vou perguntar mais!", "errei2": "Não é esse? Então eu quero mais pistas!", "errei3": "Opa, passei perto? Deixa eu perguntar mais um pouco!",
        "ganhei1": "Acertei! Você me ajudou direitinho!", "ganhei2": "Eba! Adivinhei! Quer brincar de novo?", "ganhei3": "Acertei! Que bicho legal você escolheu!",
        "venceu1": "Você venceu! Parabéns! Você é demais!", "venceu2": "Uau! Você ganhou de mim! Parabéns!", "venceu3": "Não consegui adivinhar! Você é muito esperto! Parabéns!",
        "qual": "Que bicho era? Me conta! Pode falar, ou apertar a figura.", "ouvi": "Foi esse que você falou?", "naoentendi": "Não escutei direito. Fala de novo?", "aperte": "Então aperta a figura do bicho!",
        "ensina": "Esse eu não conhecia! Me ensina?", "ensina2": "Me conta mais um pouquinho sobre ele.", "aprendi": "Oba, aprendi! Agora eu sei mais um bicho!", "lembrar": "Obrigado! Da próxima vez eu vou lembrar!",
        "opa": "Opa! Acho que me confundi. Obrigado por me ensinar!", "tchau": "Tchau! Foi muito legal brincar com você!", "album": "Esse é o álbum dos bichos. Aperta um!", "surpresa": "Olha só! Um bicho novinho!", "simnao": "Sim, ou não?",
    }
    for q, (t, _) in PERGUNTAS.items():
        f["q-" + q] = t
    for b, (o, n, _, c) in BICHOS.items():
        f["n-" + b] = f"{o.upper()} {n}!"
        f["p-" + b] = f"É {o} {n}?"
        f["c-" + b] = c
    for n in NOMES:
        f["r-" + cod_nome(n)] = n + "!"
    return f
