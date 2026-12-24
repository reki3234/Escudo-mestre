/* Dados de classes, trilhas, poderes e rituais (resumos em texto próprio; números conferidos) */
window.OP_CLASSES={
"classes": [
{
"nome": "Combatente",
"pv": [
20,
4
],
"pe": [
2,
2
],
"san": [
12,
3
],
"proficiencias": "Armas simples, táticas e proteções leves",
"periciasTreinadas": "Luta ou Pontaria; Fortitude ou Reflexos; mais 1 perícia à escolha (conforme os dados)",
"resumo": "Lutador treinado em todo tipo de arma, que enfrenta o perigo de frente com força e coragem.",
"habilidades": [
{
"nome": "Ataque Especial",
"texto": "Ao atacar, você paga 2 PE para ganhar +5 no teste de ataque ou na rolagem de dano. Cada +1 PE a mais dá outro +5, distribuído como quiser entre ataque e dano. Progressão: NEX 5% 2 PE (+5); 25% 3 PE (+10); 55% 4 PE (+15); 85% 5 PE (+20). Ex.: em NEX 55%, 4 PE dão +5 no ataque e +10 no dano."
}
],
"poderes": [
{
"nome": "Armamento Pesado",
"pre": "For 2",
"texto": "Você passa a ter proficiência com armas pesadas."
},
{
"nome": "Artista Marcial",
"pre": "",
"texto": "Seus ataques desarmados causam 1d6, podem ser letais e contam como armas ágeis. O dano sobe para 1d8 em NEX 35% e para 1d10 em NEX 70%."
},
{
"nome": "Ataque de Oportunidade",
"pre": "",
"texto": "Quando um ser deixa voluntariamente um espaço adjacente a você, gaste uma reação e 1 PE para fazer um ataque corpo a corpo contra ele."
},
{
"nome": "Combater com Duas Armas",
"pre": "Agi 3, treinado em Luta ou Pontaria",
"texto": "Empunhando duas armas (ao menos uma leve) e usando agredir, você ataca com cada uma delas. Em troca, sofre –1d20 em todos os testes de ataque até o início do seu próximo turno."
},
{
"nome": "Combate Defensivo",
"pre": "Int 2",
"texto": "Ao agredir, você pode lutar na defensiva: até o próximo turno recebe +5 na Defesa, mas sofre –1d20 em todos os testes de ataque."
},
{
"nome": "Golpe Demolidor",
"pre": "For 2, treinado em Luta",
"texto": "Ao usar a manobra quebrar ou atacar um objeto, gaste 1 PE para causar dois dados de dano extras do mesmo tipo da arma."
},
{
"nome": "Golpe Pesado",
"pre": "",
"texto": "O dano de suas armas corpo a corpo aumenta em mais um dado do mesmo tipo."
},
{
"nome": "Incansável",
"pre": "",
"texto": "Uma vez por cena, gaste 2 PE para fazer uma ação de investigação adicional, usando Força ou Agilidade como atributo-base do teste."
},
{
"nome": "Presteza Atlética",
"pre": "",
"texto": "Ao fazer um teste de facilitar a investigação, gaste 1 PE para usar Força ou Agilidade como atributo-base. Se passar, o próximo aliado que usar seu bônus também recebe +1d20 no teste."
},
{
"nome": "Proteção Pesada",
"pre": "NEX 30%",
"texto": "Você passa a ter proficiência com proteções pesadas."
},
{
"nome": "Reflexos Defensivos",
"pre": "Agi 2",
"texto": "Você recebe +2 na Defesa e nos testes de resistência."
},
{
"nome": "Saque Rápido",
"pre": "treinado em Iniciativa",
"texto": "Sacar ou guardar itens vira ação livre (em vez de ação de movimento). Se usar a regra opcional de munição, uma vez por rodada você recarrega uma arma de disparo como ação livre."
},
{
"nome": "Segurar o Gatilho",
"pre": "NEX 60%",
"texto": "Ao acertar um ataque com arma de fogo, você pode atacar de novo o mesmo alvo com a mesma arma, pagando 2 PE por cada ataque já feito no turno (o 1º extra custa 2 PE, o 2º custa 4 PE, e assim por diante), até errar ou atingir seu limite de PE por rodada."
},
{
"nome": "Sentido Tático",
"pre": "treinado em Percepção e Tática",
"texto": "Com uma ação de movimento e 2 PE você analisa o ambiente e recebe, até o fim da cena, bônus na Defesa e nos testes de resistência igual ao seu Intelecto."
},
{
"nome": "Tanque de Guerra",
"pre": "Proteção Pesada",
"texto": "Usando proteção pesada, a Defesa e a resistência a dano dela aumentam em +2."
},
{
"nome": "Tiro Certeiro",
"pre": "treinado em Pontaria",
"texto": "Com arma de disparo, você soma sua Agilidade ao dano e ignora a penalidade contra alvos engajados em corpo a corpo, mesmo sem mirar."
},
{
"nome": "Tiro de Cobertura",
"pre": "",
"texto": "Com ação padrão e 1 PE, você dispara uma arma de fogo contra alguém no alcance só para forçá-lo a se abrigar: teste de Pontaria contra a Vontade do alvo. Se vencer, até o início do seu próximo turno ele não sai do lugar e sofre –5 em ataques. O mestre pode dar +5 na Vontade do alvo em local muito perigoso. É um efeito de medo."
},
{
"nome": "Transcender",
"pre": "",
"texto": "Escolha um poder paranormal e receba-o, sem ganhar Sanidade nesse aumento de NEX. Pode ser escolhido várias vezes."
},
{
"nome": "Treinamento em Perícia",
"pre": "",
"texto": "Escolha duas perícias e torne-se treinado nelas. A partir de NEX 35% pode escolher perícias já treinadas para virar veterano; a partir de NEX 70%, veteranas para virar expert. Pode ser escolhido várias vezes."
}
],
"trilhas": [
{
"nome": "Aniquilador",
"habilidades": [
{
"nex": 10,
"nome": "A Favorita",
"texto": "Você elege uma arma como favorita (ex.: katana, fuzil de assalto); a categoria dela é reduzida em I."
},
{
"nex": 40,
"nome": "Técnica Secreta",
"texto": "A categoria da arma favorita fica reduzida em II. Ao atacar com ela, gaste 2 PE para aplicar um efeito ao ataque, e +2 PE por efeito adicional. Amplo: o ataque atinge também um alvo adjacente ao original dentro do alcance (mesmo teste). Destruidor: +1 no multiplicador de crítico."
},
{
"nex": 65,
"nome": "Técnica Sublime",
"texto": "Acrescenta à Técnica Secreta: Letal (+2 na margem de ameaça; escolhido duas vezes, +5) e Perfurante (ignora até 5 pontos de resistência a dano do alvo, de qualquer tipo)."
},
{
"nex": 99,
"nome": "Máquina de Matar",
"texto": "A categoria da arma favorita fica reduzida em III, ela ganha +2 na margem de ameaça e +1 dado de dano do mesmo tipo."
}
]
},
{
"nome": "Comandante de Campo",
"habilidades": [
{
"nex": 10,
"nome": "Inspirar Confiança",
"texto": "Com uma reação e 2 PE, faça um aliado em alcance curto rolar novamente um teste que acabou de fazer."
},
{
"nex": 40,
"nome": "Estrategista",
"texto": "Com ação padrão e 1 PE por aliado (no máximo seu Intelecto) em alcance curto, cada aliado afetado ganha uma ação de movimento adicional no próximo turno dele."
},
{
"nex": 65,
"nome": "Brecha na Guarda",
"texto": "Uma vez por rodada, quando um aliado causa dano a um inimigo em seu alcance curto, gaste reação e 2 PE para que você ou outro aliado em alcance curto faça um ataque adicional contra esse inimigo. Inspirar Confiança e Estrategista passam a ter alcance médio."
},
{
"nex": 99,
"nome": "Oficial Comandante",
"texto": "Com ação padrão e 5 PE, cada aliado que você veja em alcance médio ganha uma ação padrão adicional no próximo turno."
}
]
},
{
"nome": "Guerreiro",
"habilidades": [
{
"nex": 10,
"nome": "Técnica Letal",
"texto": "+2 na margem de ameaça em todos os seus ataques corpo a corpo."
},
{
"nex": 40,
"nome": "Revidar",
"texto": "Ao bloquear um ataque, gaste reação e 2 PE para fazer um ataque corpo a corpo contra o inimigo que atacou."
},
{
"nex": 65,
"nome": "Força Opressora",
"texto": "Ao acertar um corpo a corpo, gaste 1 PE para fazer derrubar ou empurrar contra o alvo como ação livre. Empurrar dá +5 para cada 10 de dano causado; se vencer o teste oposto ao derrubar, gaste 1 PE para um ataque adicional contra o alvo caído."
},
{
"nex": 99,
"nome": "Potência Máxima",
"texto": "Seu Ataque Especial com armas corpo a corpo tem todos os bônus numéricos dobrados (ex.: 5 PE para +5 ataque e +15 dano viram +10 e +30)."
}
]
},
{
"nome": "Operações Especiais",
"habilidades": [
{
"nex": 10,
"nome": "Iniciativa Aprimorada",
"texto": "+5 em Iniciativa e uma ação de movimento adicional na primeira rodada."
},
{
"nex": 40,
"nome": "Ataque Extra",
"texto": "Uma vez por rodada, ao atacar, gaste 2 PE para fazer um ataque adicional."
},
{
"nex": 65,
"nome": "Surto de Adrenalina",
"texto": "Uma vez por rodada, gaste 5 PE para realizar uma ação padrão ou de movimento adicional."
},
{
"nex": 99,
"nome": "Sempre Alerta",
"texto": "Você ganha uma ação padrão adicional no início de cada cena de combate."
}
]
},
{
"nome": "Tropa de Choque",
"habilidades": [
{
"nex": 10,
"nome": "Casca Grossa",
"texto": "+1 PV para cada 5% de NEX e, ao bloquear, soma seu Vigor à resistência a dano recebida."
},
{
"nex": 40,
"nome": "Cai Dentro",
"texto": "Quando um oponente em alcance curto ataca um aliado, gaste reação e 1 PE: ele faz teste de Vontade (DT Vig) e, se falhar, deve atacar você. Só funciona se você puder ser atacado e estiver ao alcance do ataque. Quem passa fica imune a esse poder até o fim da cena."
},
{
"nex": 65,
"nome": "Duro de Matar",
"texto": "Ao sofrer dano não paranormal, gaste reação e 2 PE para reduzi-lo à metade. Em NEX 85% também funciona contra dano paranormal."
},
{
"nex": 99,
"nome": "Inquebrável",
"texto": "Machucado, você recebe +5 na Defesa e resistência a dano 5. Morrendo, não fica indefeso e pode agir, mas segue as regras normais de morte."
}
]
}
],
"tabela": [
"Ataque especial (2 PE, +5)",
"Habilidade de trilha",
"Poder de combatente",
"Aumento de atributo",
"Ataque especial (3 PE, +10)",
"Poder de combatente",
"Grau de treinamento",
"Habilidade de trilha",
"Poder de combatente",
"Aumento de atributo, versatilidade",
"Ataque especial (4 PE, +15)",
"Poder de combatente",
"Habilidade de trilha",
"Grau de treinamento",
"Poder de combatente",
"Aumento de atributo",
"Ataque especial (5 PE, +20)",
"Poder de combatente",
"Aumento de atributo",
"Habilidade de trilha"
]
},
{
"nome": "Especialista",
"pv": [
16,
3
],
"pe": [
3,
3
],
"san": [
16,
4
],
"proficiencias": "Armas simples e proteções leves",
"periciasTreinadas": "7 perícias à escolha do jogador (sem perícias fixas)",
"resumo": "Agente que resolve mistérios e enfrenta o paranormal com técnica, raciocínio rápido e lábia, mais que com força bruta.",
"habilidades": [
{
"nome": "Eclético",
"texto": "Ao testar uma perícia, gaste 2 PE para receber os benefícios de ser treinado nela."
},
{
"nome": "Perito",
"texto": "Escolha duas perícias em que seja treinado (exceto Luta e Pontaria). Ao testá-las, gaste 2 PE para somar +1d6 ao resultado; cada +1 PE aumenta o dado. Progressão: NEX 5% 2 PE (+1d6); 25% 3 PE (+1d8); 55% 4 PE (+1d10); 85% 5 PE (+1d12)."
}
],
"poderes": [
{
"nome": "Artista Marcial",
"pre": "",
"texto": "Seus ataques desarmados causam 1d6, podem ser letais e contam como armas ágeis. O dano sobe para 1d8 em NEX 35% e para 1d10 em NEX 70%."
},
{
"nome": "Balística Avançada",
"pre": "",
"texto": "Você ganha proficiência com armas táticas de fogo e +2 no dano com elas."
},
{
"nome": "Conhecimento Aplicado",
"pre": "Int 2",
"texto": "Ao testar uma perícia (exceto Luta e Pontaria), gaste 2 PE para trocar o atributo-base dela por Int."
},
{
"nome": "Engenhosidade",
"pre": "",
"texto": "Em NEX 40%, ao usar Eclético, gaste mais 2 PE para ter os benefícios de veterano na perícia. Em NEX 75%, gaste mais 4 PE para os de expert."
},
{
"nome": "Hacker",
"pre": "treinado em Tecnologia",
"texto": "+5 em testes de Tecnologia para invadir sistemas, e hackear qualquer sistema leva apenas uma ação completa."
},
{
"nome": "Mãos Rápidas",
"pre": "Agi 3, treinado em Crime",
"texto": "Ao fazer um teste de Crime, pague 1 PE para fazê-lo como ação livre."
},
{
"nome": "Mochila de Utilidades",
"pre": "",
"texto": "Um item à sua escolha (exceto arma) conta como uma categoria abaixo e ocupa 1 espaço a menos."
},
{
"nome": "Movimento Tático",
"pre": "treinado em Atletismo",
"texto": "Gaste 1 PE para ignorar, até o fim do turno, a penalidade de deslocamento por terreno difícil e por escalar."
},
{
"nome": "Na Trilha Certa",
"pre": "",
"texto": "Ao passar num teste para procurar pistas, gaste 1 PE para receber +1d20 no próximo teste. Custos e bônus acumulam (um segundo sucesso permite pagar 2 PE por +2d20 no teste seguinte, e assim por diante)."
},
{
"nome": "Nerd",
"pre": "",
"texto": "Uma vez por cena, gaste 2 PE e faça um teste de Atualidades (DT 20). Se passar, recebe uma informação útil para a cena (dica de pista numa investigação, fraqueza de inimigo num combate etc.)."
},
{
"nome": "Ninja Urbano",
"pre": "",
"texto": "Você ganha proficiência com armas táticas corpo a corpo e de disparo (exceto de fogo) e +2 no dano com elas."
},
{
"nome": "Pensamento Ágil",
"pre": "",
"texto": "Uma vez por rodada, em cena de investigação, gaste 2 PE para fazer uma ação de procurar pistas adicional."
},
{
"nome": "Perito em Explosivos",
"pre": "",
"texto": "Você soma seu Intelecto à DT para resistir aos seus explosivos e pode excluir da explosão um número de alvos igual ao seu Intelecto."
},
{
"nome": "Primeira Impressão",
"pre": "",
"texto": "+2d20 no primeiro teste de Diplomacia, Enganação, Intimidação ou Intuição da cena."
},
{
"nome": "Transcender",
"pre": "",
"texto": "Escolha um poder paranormal e receba-o, sem ganhar Sanidade nesse aumento de NEX. Pode ser escolhido várias vezes."
},
{
"nome": "Treinamento em Perícia",
"pre": "",
"texto": "Escolha duas perícias e torne-se treinado nelas. A partir de NEX 35% pode escolher perícias já treinadas para virar veterano; a partir de NEX 70%, veteranas para virar expert. Pode ser escolhido várias vezes."
}
],
"trilhas": [
{
"nome": "Atirador de Elite",
"habilidades": [
{
"nex": 10,
"nome": "Mira de Elite",
"texto": "Você ganha proficiência com armas de fogo de balas longas e soma seu Intelecto ao dano com elas."
},
{
"nex": 40,
"nome": "Disparo Letal",
"texto": "Ao usar mirar, gaste 1 PE para dar +2 na margem de ameaça do próximo ataque, até o fim do seu próximo turno."
},
{
"nex": 65,
"nome": "Disparo Impactante",
"texto": "Com arma de fogo de calibre grosso, gaste 2 PE para fazer derrubar, desarmar, empurrar e quebrar por meio de um ataque à distância."
},
{
"nex": 99,
"nome": "Atirar para Matar",
"texto": "Em acerto crítico com arma de fogo, você causa dano máximo sem rolar os dados."
}
]
},
{
"nome": "Infiltrador",
"habilidades": [
{
"nex": 10,
"nome": "Ataque Furtivo",
"texto": "Uma vez por rodada, ao atingir alvo desprevenido (corpo a corpo ou alcance curto) ou que você flanqueia, gaste 1 PE para causar +1d6 do mesmo tipo da arma. O extra sobe para +2d6 em NEX 40%, +3d6 em 65% e +4d6 em 99%."
},
{
"nex": 40,
"nome": "Gatuno",
"texto": "+5 em Atletismo e Crime, e você pode se deslocar normalmente ao se esconder, sem penalidade em Furtividade."
},
{
"nex": 65,
"nome": "Assassinar",
"texto": "Com ação de movimento e 3 PE, analise um alvo em alcance curto: até o fim do seu próximo turno, o primeiro Ataque Furtivo que o ferir tem os dados extras dobrados. Além disso, se sofrer dano do ataque, o alvo fica inconsciente ou morrendo, à sua escolha (Fortitude DT Agi evita)."
},
{
"nex": 99,
"nome": "Sombra Fugaz",
"texto": "Ao testar Furtividade após atacar ou fazer outra ação chamativa, gaste 3 PE para ignorar a penalidade de –3d20."
}
]
},
{
"nome": "Médico de Campo",
"habilidades": [
{
"nex": 10,
"nome": "Paramédico",
"texto": "Com ação padrão e 2 PE, cure 2d10 PV de si ou de aliado adjacente. Ganha +1d10 de cura em NEX 40%, 65% e 99%, com +1 PE por dado adicional."
},
{
"nex": 40,
"nome": "Equipe de Trauma",
"texto": "Com ação padrão e 2 PE, remova uma condição negativa (exceto morrendo) de um aliado adjacente."
},
{
"nex": 65,
"nome": "Resgate",
"texto": "Uma vez por rodada, se um aliado machucado ou morrendo estiver em alcance curto, você pode se aproximar dele com ação livre (dentro do deslocamento normal). Ao curar PV ou remover condições, você e o aliado ganham +5 na Defesa até o início do seu próximo turno. Carregar um personagem ocupa metade dos espaços para você."
},
{
"nex": 99,
"nome": "Reanimação",
"texto": "Uma vez por cena, gaste ação completa e 10 PE para reviver um personagem morto na mesma cena (exceto por dano massivo)."
}
]
},
{
"nome": "Negociador",
"habilidades": [
{
"nex": 10,
"nome": "Eloquência",
"texto": "Com ação completa e 1 PE por alvo em alcance curto, faça teste de Diplomacia, Enganação ou Intimidação contra a Vontade dos alvos. Se vencer, eles ficam fascinados enquanto você se concentrar (ação padrão por rodada). Alvo hostil ou em combate recebe +5 na resistência e novo teste a cada rodada de concentração. Quem passa fica imune por um dia."
},
{
"nex": 40,
"nome": "Discurso Motivador",
"texto": "Com ação padrão e 4 PE, você e os aliados em alcance curto ganham +1d20 em testes de perícia até o fim da cena. Em NEX 65%, 8 PE dão +2d20."
},
{
"nex": 65,
"nome": "Eu Conheço um Cara",
"texto": "Uma vez por missão, use sua rede de contatos para um favor (trocar o equipamento do grupo como numa nova preparação, achar local de descanso, ser resgatado de uma cena etc.). O mestre decide quando e quais favores."
},
{
"nex": 99,
"nome": "Truque de Mestre",
"texto": "Gaste 5 PE para simular o efeito de qualquer habilidade que um aliado tenha usado na cena. Ignora pré-requisitos, mas paga todos os custos (ações, PE, materiais) e usa seus parâmetros."
}
]
},
{
"nome": "Técnico",
"habilidades": [
{
"nex": 10,
"nome": "Inventário Otimizado",
"texto": "Você soma Intelecto à Força para calcular a capacidade de carga (ex.: For 1 e Int 3 dão 20 espaços)."
},
{
"nex": 40,
"nome": "Remendão",
"texto": "Com ação completa e 1 PE, remova a condição quebrado de um equipamento adjacente até o fim da cena. Equipamentos gerais têm categoria reduzida em I para você."
},
{
"nex": 65,
"nome": "Improvisar",
"texto": "Com ação completa e 2 PE mais 2 PE por categoria do item, crie uma versão funcional de um equipamento geral com materiais ao redor, seguindo as regras normais de espaço e categoria. Ele se torna inútil ao fim da cena."
},
{
"nex": 99,
"nome": "Preparado para Tudo",
"texto": "Quando precisar de um item (exceto arma), gaste ação de movimento e 3 PE por categoria do item para lembrar que o guardou na bolsa; depois ele segue as regras de inventário."
}
]
}
],
"tabela": [
"Eclético, perito (2 PE, +1d6)",
"Habilidade de trilha",
"Poder de especialista",
"Aumento de atributo",
"Perito (3 PE, +1d8)",
"Poder de especialista",
"Grau de treinamento",
"Engenhosidade (veterano), habilidade de trilha",
"Poder de especialista",
"Aumento de atributo, versatilidade",
"Perito (4 PE, +1d10)",
"Poder de especialista",
"Habilidade de trilha",
"Grau de treinamento",
"Engenhosidade (expert), poder de especialista",
"Aumento de atributo",
"Perito (5 PE, +1d12)",
"Poder de especialista",
"Aumento de atributo",
"Habilidade de trilha"
]
},
{
"nome": "Ocultista",
"pv": [
12,
2
],
"pe": [
4,
4
],
"san": [
20,
5
],
"proficiencias": "Armas simples",
"periciasTreinadas": "Ocultismo e Vontade, mais 3 perícias à escolha",
"resumo": "Estudioso do Outro Lado que domina rituais paranormais para combater as próprias entidades.",
"habilidades": [
{
"nome": "Escolhido pelo Outro Lado",
"texto": "Marcado por uma experiência paranormal, você conjura rituais. Começa com três rituais de 1º círculo e acessa o 1º círculo desde o início, o 2º em NEX 25%, o 3º em NEX 55% e o 4º em NEX 85%. A cada avanço de NEX aprende um ritual de qualquer círculo que já alcance; esses rituais não contam no limite de rituais conhecidos."
}
],
"poderes": [
{
"nome": "Camuflar Ocultismo",
"pre": "",
"texto": "Com ação livre, esconda símbolos e sigilos em objetos ou na pele, deixando-os invisíveis a todos menos você. Ao lançar um ritual, gaste +2 PE para fazê-lo sem componentes e sem gesticular (mesmo com as mãos presas); outros só percebem com teste de Ocultismo (DT 25)."
},
{
"nome": "Criar Selo",
"pre": "",
"texto": "Você fabrica selos paranormais de rituais que conhece, gastando uma ação de interlúdio e PE iguais ao custo do ritual. Pode ter ao mesmo tempo um número de selos igual à sua Presença."
},
{
"nome": "Envolto em Mistério",
"pre": "",
"texto": "Sua aparência assombrosa permite manipular e assustar pessoas ignorantes ou supersticiosas (o mestre define quem). Em regra, +5 em Enganação e Intimidação contra quem não é treinado em Ocultismo."
},
{
"nome": "Especialista em Elemento",
"pre": "",
"texto": "Escolha um elemento: a DT para resistir aos seus rituais desse elemento aumenta em +2."
},
{
"nome": "Ferramentas Paranormais",
"pre": "",
"texto": "A categoria de um item paranormal é reduzida em I e você ativa itens paranormais sem pagar o custo em PE."
},
{
"nome": "Fluxo de Poder",
"pre": "NEX 60%",
"texto": "Você mantém dois efeitos sustentados de rituais ao mesmo tempo com apenas uma ação livre, pagando o custo de cada um."
},
{
"nome": "Guiado pelo Paranormal",
"pre": "",
"texto": "Uma vez por cena, gaste 2 PE para fazer uma ação de investigação adicional."
},
{
"nome": "Identificação Paranormal",
"pre": "",
"texto": "+10 em testes de Ocultismo para identificar criaturas, objetos ou rituais."
},
{
"nome": "Improvisar Componentes",
"pre": "",
"texto": "Uma vez por cena, com ação completa, faça teste de Investigação (DT 15); se passar, acha objetos que servem de componentes ritualísticos de um elemento à escolha. O mestre decide se é possível na cena."
},
{
"nome": "Intuição Paranormal",
"pre": "",
"texto": "Ao usar facilitar investigação, você soma Intelecto ou Presença (à escolha) ao teste."
},
{
"nome": "Mestre em Elemento",
"pre": "Especialista em Elemento no elemento escolhido, NEX 45%",
"texto": "Escolha um elemento: o custo de lançar rituais dele cai em –1 PE."
},
{
"nome": "Ritual Potente",
"pre": "Int 2",
"texto": "Você soma seu Intelecto ao dano ou à cura dos seus rituais."
},
{
"nome": "Ritual Predileto",
"pre": "",
"texto": "Escolha um ritual que conhece: o custo dele cai em –1 PE, acumulando com outras reduções."
},
{
"nome": "Tatuagem Ritualística",
"pre": "",
"texto": "Símbolos na pele reduzem em –1 PE o custo de rituais de alcance pessoal que têm você como alvo."
},
{
"nome": "Transcender",
"pre": "",
"texto": "Escolha um poder paranormal e receba-o, sem ganhar Sanidade nesse aumento de NEX. Pode ser escolhido várias vezes."
},
{
"nome": "Treinamento em Perícia",
"pre": "",
"texto": "Escolha duas perícias e torne-se treinado nelas. A partir de NEX 35% pode escolher perícias já treinadas para virar veterano; a partir de NEX 70%, veteranas para virar expert. Pode ser escolhido várias vezes."
}
],
"trilhas": [
{
"nome": "Conduíte",
"habilidades": [
{
"nex": 10,
"nome": "Ampliar Ritual",
"texto": "Ao lançar um ritual, gaste +2 PE para aumentar o alcance em um passo (curto a médio, médio a longo, longo a extremo) ou dobrar a área de efeito."
},
{
"nex": 40,
"nome": "Acelerar Ritual",
"texto": "Uma vez por rodada, some 4 PE ao custo de um ritual para conjurá-lo como ação livre."
},
{
"nex": 65,
"nome": "Anular Ritual",
"texto": "Ao ser alvo de um ritual, gaste PE iguais ao custo pago por ele e faça teste oposto de Ocultismo contra o conjurador; se vencer, o ritual é anulado e perde todos os efeitos."
},
{
"nex": 99,
"nome": "Canalizar o Medo",
"texto": "Você aprende o ritual Canalizar o Medo."
}
]
},
{
"nome": "Flagelador",
"habilidades": [
{
"nex": 10,
"nome": "Poder do Flagelo",
"texto": "Ao conjurar um ritual, você pode pagar o custo em PE com seus próprios PV, à taxa de 2 PV por PE. Esses PV só se recuperam com descanso."
},
{
"nex": 40,
"nome": "Abraçar a Dor",
"texto": "Ao sofrer dano não paranormal, gaste reação e 2 PE para reduzi-lo à metade."
},
{
"nex": 65,
"nome": "Absorver Agonia",
"texto": "Ao reduzir inimigos a 0 PV com um ritual, você recebe PE temporários iguais ao círculo do ritual (ex.: ritual de 2º círculo dá 2 PE)."
},
{
"nex": 99,
"nome": "Medo Tangível",
"texto": "Você aprende o ritual Medo Tangível."
}
]
},
{
"nome": "Graduado",
"habilidades": [
{
"nex": 10,
"nome": "Saber Ampliado",
"texto": "Você aprende um ritual de 1º círculo e, a cada novo círculo acessado, um ritual adicional dele. Esses rituais não contam no limite de rituais."
},
{
"nex": 40,
"nome": "Grimório Ritualístico",
"texto": "Você cria um grimório com rituais de 1º ou 2º círculo em quantidade igual ao seu Intelecto, e inclui um novo ritual a cada círculo novo acessado; eles não contam no limite de conhecidos. Para conjurar um deles, gaste antes uma ação completa folheando-o. Ocupa 1 espaço; se perdido, é refeito com duas ações de interlúdio."
},
{
"nex": 65,
"nome": "Rituais Eficientes",
"texto": "A DT para resistir a todos os seus rituais aumenta em +5."
},
{
"nex": 99,
"nome": "Conhecendo o Medo",
"texto": "Você aprende o ritual Conhecendo o Medo."
}
]
},
{
"nome": "Intuitivo",
"habilidades": [
{
"nex": 10,
"nome": "Mente Sã",
"texto": "Você recebe resistência paranormal +5 (+5 em testes de resistência contra efeitos paranormais)."
},
{
"nex": 40,
"nome": "Presença Poderosa",
"texto": "Você soma sua Presença ao limite de PE por turno, apenas para conjurar rituais (não afeta a DT)."
},
{
"nex": 65,
"nome": "Inabalável",
"texto": "Você recebe resistência a dano mental e paranormal 10. Se for alvo de efeito paranormal em que Vontade reduz o dano à metade, passar no teste anula o dano por completo."
},
{
"nex": 99,
"nome": "Presença do Medo",
"texto": "Você aprende o ritual Presença do Medo."
}
]
},
{
"nome": "Lâmina Paranormal",
"habilidades": [
{
"nex": 10,
"nome": "Lâmina Maldita",
"texto": "Você aprende o ritual Amaldiçoar Arma; se já o conhece, gaste +1 PE ao lançá-lo para reduzir a conjuração a ação de movimento. Ao conjurá-lo, pode usar Ocultismo no lugar de Luta ou Pontaria nos ataques com a arma amaldiçoada."
},
{
"nex": 40,
"nome": "Gladiador Paranormal",
"texto": "Ao acertar um corpo a corpo em um inimigo, você recebe 2 PE temporários, até um máximo por cena igual ao seu limite de PE. Somem no fim da cena."
},
{
"nex": 65,
"nome": "Conjuração Marcial",
"texto": "Uma vez por rodada, ao lançar ritual de execução padrão, gaste 2 PE para fazer um ataque corpo a corpo como ação livre."
},
{
"nex": 99,
"nome": "Lâmina do Medo",
"texto": "Você aprende o ritual Lâmina do Medo."
}
]
}
],
"tabela": [
"Escolhido pelo Outro Lado (1º círculo)",
"Habilidade de trilha",
"Poder de ocultista",
"Aumento de atributo",
"Escolhido pelo Outro Lado (2º círculo)",
"Poder de ocultista",
"Grau de treinamento",
"Habilidade de trilha",
"Poder de ocultista",
"Aumento de atributo, versatilidade",
"Escolhido pelo Outro Lado (3º círculo)",
"Poder de ocultista",
"Habilidade de trilha",
"Grau de treinamento",
"Poder de ocultista",
"Aumento de atributo",
"Escolhido pelo Outro Lado (4º círculo)",
"Poder de ocultista",
"Aumento de atributo",
"Habilidade de trilha"
]
}
],
"mundano": {
"nome": "Mundano",
"pv": [
8,
0
],
"pe": [
1,
0
],
"san": [
8,
0
],
"habilidades": [
{
"nome": "Empenho",
"texto": "Ao fazer um teste de perícia, você pode gastar 1 PE para receber +2 nesse teste."
}
]
}
};
window.OP_RITUAIS=[
{
"nome": "Alterar Destino",
"circulo": 4,
"elemento": "Energia",
"pe": 10,
"execucao": "Reação",
"alcance": "Pessoal",
"alvoTipo": "Alvo",
"alvo": "Você",
"duracao": "Instantânea",
"resistencia": "Nenhuma",
"descricao": "Você antevê seu futuro imediato e escolhe o melhor desfecho, recebendo +15 em um teste de resistência ou na Defesa contra um ataque.",
"discente": {
"pe": 0,
"req": "",
"texto": ""
},
"verdadeiro": {
"pe": 5,
"req": "",
"texto": "Muda o alcance para curto e o alvo para um aliado à sua escolha."
},
"fonte": "Livro de regras"
},
{
"nome": "Alterar Memória",
"circulo": 3,
"elemento": "Conhecimento",
"pe": 6,
"execucao": "Padrão",
"alcance": "Toque",
"alvoTipo": "Alvo",
"alvo": "1 pessoa",
"duracao": "Instantânea",
"resistencia": "Vontade anula",
"descricao": "Você invade a mente do alvo para alterar ou apagar suas memórias da última hora. Ao alterar, pode mudar detalhes de eventos recentes (quem foi encontrado, endereço visitado), sem reescrevê-los por completo. O alvo recupera as memórias após 1d4 dias.",
"discente": {
"pe": 0,
"req": "",
"texto": ""
},
"verdadeiro": {
"pe": 4,
"req": "4º círculo",
"texto": "Passa a afetar memórias de até 24 horas atrás."
},
"fonte": "Livro de regras"
},
{
"nome": "Amaldiçoar Arma",
"circulo": 1,
"elemento": "Varia",
"pe": 1,
"execucao": "Padrão",
"alcance": "Toque",
"alvoTipo": "Alvo",
"alvo": "1 arma corpo a corpo ou pacote de munição",
"duracao": "Cena",
"resistencia": "Nenhuma",
"descricao": "Ao aprender o ritual, escolha Conhecimento, Energia, Morte ou Sangue; ele passa a ter esse elemento. A arma ou munição imbuída causa +1d6 de dano do tipo do elemento escolhido.",
"discente": {
"pe": 2,
"req": "2º círculo",
"texto": "O bônus de dano passa a +2d6."
},
"verdadeiro": {
"pe": 5,
"req": "3º círculo e afinidade",
"texto": "O bônus de dano passa a +4d6."
},
"fonte": "Livro de regras"
},
{
"nome": "Amaldiçoar Tecnologia",
"circulo": 1,
"elemento": "Energia",
"pe": 1,
"execucao": "Padrão",
"alcance": "Toque",
"alvoTipo": "Alvo",
"alvo": "1 acessório ou arma de fogo",
"duracao": "Cena",
"resistencia": "Nenhuma",
"descricao": "Você faz o item funcionar acima de sua capacidade com Energia: ele recebe uma modificação à sua escolha.",
"discente": {
"pe": 2,
"req": "2º círculo",
"texto": "O item recebe duas modificações."
},
"verdadeiro": {
"pe": 5,
"req": "3º círculo e afinidade",
"texto": "O item recebe três modificações."
},
"fonte": "Livro de regras"
},
{
"nome": "Âncora Temporal",
"circulo": 3,
"elemento": "Morte",
"pe": 6,
"execucao": "Padrão",
"alcance": "Curto",
"alvoTipo": "Alvo",
"alvo": "1 ser",
"duracao": "Cena",
"resistencia": "Vontade parcial",
"descricao": "Uma aura espiralada envolve o alvo. No início de cada turno dele, faz teste de Vontade; se falhar, não pode se deslocar naquele turno (ainda pode agir). Se passar dois turnos seguidos, o efeito termina.",
"discente": {
"pe": 0,
"req": "",
"texto": ""
},
"verdadeiro": {
"pe": 4,
"req": "4º círculo",
"texto": "O alvo passa a ser seres à sua escolha."
},
"fonte": "Livro de regras"
},
{
"nome": "Aprimorar Físico",
"circulo": 2,
"elemento": "Sangue",
"pe": 3,
"execucao": "Padrão",
"alcance": "Toque",
"alvoTipo": "Alvo",
"alvo": "1 ser",
"duracao": "Cena",
"resistencia": "Nenhuma",
"descricao": "O alvo tem músculos e ligamentos reforçados e recebe +1 em Agilidade ou Força, à escolha dele.",
"discente": {
"pe": 3,
"req": "3º círculo",
"texto": "O bônus passa a +2."
},
"verdadeiro": {
"pe": 7,
"req": "4º círculo e afinidade",
"texto": "O bônus passa a +3."
},
"fonte": "Livro de regras"
},
{
"nome": "Aprimorar Mente",
"circulo": 2,
"elemento": "Conhecimento",
"pe": 3,
"execucao": "Padrão",
"alcance": "Toque",
"alvoTipo": "Alvo",
"alvo": "1 ser",
"duracao": "Cena",
"resistencia": "Nenhuma",
"descricao": "A mente do alvo é energizada pelo Conhecimento, dando +1 em Intelecto ou Presença, à escolha dele (não concede PE nem perícias treinadas).",
"discente": {
"pe": 3,
"req": "3º círculo",
"texto": "O bônus passa a +2."
},
"verdadeiro": {
"pe": 7,
"req": "4º círculo e afinidade",
"texto": "O bônus passa a +3."
},
"fonte": "Livro de regras"
},
{
"nome": "Arma Atroz",
"circulo": 1,
"elemento": "Sangue",
"pe": 1,
"execucao": "Padrão",
"alcance": "Toque",
"alvoTipo": "Alvo",
"alvo": "1 arma corpo a corpo",
"duracao": "Sustentada",
"resistencia": "Nenhuma",
"descricao": "A arma é coberta por veias carmesim e emana violência, fornecendo +2 em testes de ataque e +1 na margem de ameaça.",
"discente": {
"pe": 2,
"req": "2º círculo",
"texto": "O bônus em ataque passa a +5."
},
"verdadeiro": {
"pe": 5,
"req": "3º círculo e afinidade",
"texto": "Bônus de +5 em ataque e +2 na margem de ameaça e no multiplicador de crítico."
},
"fonte": "Livro de regras"
},
{
"nome": "Armadura de Sangue",
"circulo": 1,
"elemento": "Sangue",
"pe": 1,
"execucao": "Padrão",
"alcance": "Pessoal",
"alvoTipo": "Alvo",
"alvo": "Você",
"duracao": "Cena",
"resistencia": "Nenhuma",
"descricao": "Seu sangue escorre e forma uma carapaça que dá +5 na Defesa. O bônus acumula com outros rituais, mas não com bônus de equipamento.",
"discente": {
"pe": 5,
"req": "3º círculo",
"texto": "Passa a dar +10 na Defesa e resistência 5 a balístico, corte, impacto e perfuração."
},
"verdadeiro": {
"pe": 9,
"req": "4º círculo e afinidade",
"texto": "Passa a dar +15 na Defesa e resistência 10 a balístico, corte, impacto e perfuração."
},
"fonte": "Livro de regras"
},
{
"nome": "Barganha Insana",
"circulo": 3,
"elemento": "Morte",
"pe": 6,
"execucao": "Completa",
"alcance": "Pessoal",
"alvoTipo": "Alvo",
"alvo": "Você",
"duracao": "Instantânea",
"resistencia": "Nenhuma",
"descricao": "Você entrega à Morte parte de sua percepção temporal e recupera todos os PV e PE, além de remover todas as condições negativas. No fim da cena, perde 1d4 de Sanidade permanentemente. Cada conjuração escurece seu sangue e acinzenta sua pele, e se diz que usos repetidos podem transformá-lo em um luzídio.",
"discente": {
"pe": 0,
"req": "",
"texto": ""
},
"verdadeiro": {
"pe": 0,
"req": "",
"texto": ""
},
"fonte": "Livro de regras"
},
{
"nome": "Canalizar o Medo",
"circulo": 4,
"elemento": "Medo",
"pe": 10,
"execucao": "Padrão",
"alcance": "Toque",
"alvoTipo": "Alvo",
"alvo": "1 pessoa",
"duracao": "Permanente até ser descarregada",
"resistencia": "Nenhuma",
"descricao": "Você transfere poder a outra pessoa: escolha um ritual de até 3º círculo que você conheça, e o alvo pode conjurá-lo uma vez na forma básica sem pagar PE (pode usar formas avançadas gastando PE próprios). Até que seja conjurado, seus PE máximos diminuem no valor do custo do ritual.",
"discente": {
"pe": 0,
"req": "",
"texto": ""
},
"verdadeiro": {
"pe": 0,
"req": "",
"texto": ""
},
"fonte": "Livro de regras"
},
{
"nome": "Capturar o Coração",
"circulo": 4,
"elemento": "Sangue",
"pe": 10,
"execucao": "Padrão",
"alcance": "Curto",
"alvoTipo": "Alvo",
"alvo": "1 pessoa",
"duracao": "Cena",
"resistencia": "Vontade parcial",
"descricao": "Você desperta no alvo uma paixão obsessiva por você, que passa a querer agradá-lo mesmo contra os amigos. No início de cada turno dele, teste de Vontade; se falhar, age para ajudá-lo o melhor que puder. Se passar dois turnos seguidos, o efeito termina.",
"discente": {
"pe": 0,
"req": "",
"texto": ""
},
"verdadeiro": {
"pe": 0,
"req": "",
"texto": ""
},
"fonte": "Livro de regras"
},
{
"nome": "Chamas do Caos",
"circulo": 2,
"elemento": "Energia",
"pe": 3,
"execucao": "Padrão",
"alcance": "Curto",
"alvoTipo": "Alvo",
"alvo": "Veja texto",
"duracao": "Cena",
"resistencia": "Nenhuma",
"descricao": "Você manipula calor e fogo e escolhe um efeito. Chamejar: uma arma corpo a corpo causa +1d6 de dano de fogo. Esquentar: um objeto sofre 1d6 de dano de fogo por rodada e causa o mesmo a quem o empunhar ou vestir; ação completa para resfriá-lo cancela o efeito. Extinguir: apaga uma chama Grande ou menor, criando fumaça em esfera de 3m de raio que dá camuflagem. Modelar: move uma chama Grande ou menor 9m por rodada (ação livre), causando 3d6 de dano de fogo a seres atravessados, uma vez por rodada por ser.",
"discente": {
"pe": 3,
"req": "",
"texto": "A duração passa a sustentada, com resistência Reflexos reduz à metade; em vez do normal, uma vez por rodada, com ação de movimento, projeta uma labareda em alvo em alcance curto que sofre 4d6 de dano de Energia."
},
"verdadeiro": {
"pe": 7,
"req": "3º círculo",
"texto": "Como discente, mas o dano passa a 8d6."
},
"fonte": "Livro de regras"
},
{
"nome": "Cicatrização",
"circulo": 1,
"elemento": "Morte",
"pe": 1,
"execucao": "Padrão",
"alcance": "Toque",
"alvoTipo": "Alvo",
"alvo": "1 ser",
"duracao": "Instantânea",
"resistencia": "Nenhuma",
"descricao": "Você acelera o tempo ao redor das feridas do alvo, que cicatrizam na hora: recupera 3d8+3 PV, mas envelhece 1 ano.",
"discente": {
"pe": 2,
"req": "2º círculo",
"texto": "A cura passa a 5d8+5 PV."
},
"verdadeiro": {
"pe": 9,
"req": "4º círculo e afinidade com Morte",
"texto": "Alcance curto, alvo seres escolhidos e cura de 7d8+7 PV."
},
"fonte": "Livro de regras"
},
{
"nome": "Cinerária",
"circulo": 1,
"elemento": "Medo",
"pe": 1,
"execucao": "Padrão",
"alcance": "Curto",
"alvoTipo": "Área",
"alvo": "Nuvem de 6m de raio",
"duracao": "Cena",
"resistencia": "Nenhuma",
"descricao": "Você cria uma névoa de essência paranormal; rituais conjurados dentro dela têm DT +5.",
"discente": {
"pe": 2,
"req": "",
"texto": "Além do normal, rituais conjurados na névoa custam -2 PE."
},
"verdadeiro": {
"pe": 5,
"req": "",
"texto": "Além do normal, rituais conjurados na névoa causam dano maximizado."
},
"fonte": "Livro de regras"
},
{
"nome": "Coincidência Forçada",
"circulo": 1,
"elemento": "Energia",
"pe": 1,
"execucao": "Padrão",
"alcance": "Curto",
"alvoTipo": "Alvo",
"alvo": "1 ser",
"duracao": "Cena",
"resistencia": "Nenhuma",
"descricao": "Você manipula o caos para dar sorte ao alvo, que recebe +2 em testes de perícias.",
"discente": {
"pe": 2,
"req": "2º círculo",
"texto": "O alvo passa a ser aliados à sua escolha."
},
"verdadeiro": {
"pe": 5,
"req": "3º círculo e afinidade",
"texto": "Alvo: aliados à sua escolha, e o bônus passa a +5."
},
"fonte": "Livro de regras"
},
{
"nome": "Compreensão Paranormal",
"circulo": 1,
"elemento": "Conhecimento",
"pe": 1,
"execucao": "Padrão",
"alcance": "Toque",
"alvoTipo": "Alvo",
"alvo": "1 ser ou objeto",
"duracao": "Cena",
"resistencia": "Vontade anula",
"descricao": "Você ganha compreensão sobrenatural da linguagem. Tocando um objeto com informação, entende o texto de qualquer idioma humano (não vale para símbolos ou sigilos paranormais); tocando uma pessoa, comunica-se como se tivessem idioma em comum; tocando um ser não inteligente, percebe sentimentos básicos como medo ou felicidade. Alvo involuntário tem direito a teste de Vontade.",
"discente": {
"pe": 2,
"req": "2º círculo",
"texto": "Alcance curto e alvos escolhidos, e você entende todos os afetados."
},
"verdadeiro": {
"pe": 5,
"req": "3º círculo",
"texto": "Alcance pessoal e alvo você; em vez do normal, você fala, entende e escreve qualquer idioma humano."
},
"fonte": "Livro de regras"
},
{
"nome": "Conhecendo o Medo",
"circulo": 4,
"elemento": "Medo",
"pe": 10,
"execucao": "Padrão",
"alcance": "Toque",
"alvoTipo": "Alvo",
"alvo": "1 pessoa",
"duracao": "Cena",
"resistencia": "Vontade parcial",
"descricao": "Você instila medo absoluto no alvo. Se falhar na resistência, sua Sanidade cai a 0 e ele enlouquece; se passar, sofre 10d6 de dano mental e fica apavorado por 1 rodada. Quem enlouquece assim vira uma criatura Paranormal, a critério do mestre.",
"discente": {
"pe": 0,
"req": "",
"texto": ""
},
"verdadeiro": {
"pe": 0,
"req": "",
"texto": ""
},
"fonte": "Livro de regras"
},
{
"nome": "Contenção Fantasmagórica",
"circulo": 2,
"elemento": "Energia",
"pe": 3,
"execucao": "Padrão",
"alcance": "Médio",
"alvoTipo": "Alvo",
"alvo": "1 ser",
"duracao": "Cena",
"resistencia": "Reflexos anula",
"descricao": "Três laços de Energia surgem do chão e deixam o alvo agarrado. O alvo pode gastar ação padrão em teste de Atletismo (DT do ritual) para destruir um laço, mais um laço extra a cada 5 pontos acima da DT. Os laços podem ser atacados: Defesa 10, 10 PV, RD 5 e imunidade a Energia. Destruídos todos, o ritual termina. Afetam criaturas incorpóreas.",
"discente": {
"pe": 3,
"req": "3º círculo",
"texto": "Passa a 6 laços, e você escolhe o alvo de cada um, com mínimo de dois laços por alvo."
},
"verdadeiro": {
"pe": 5,
"req": "3º círculo e afinidade",
"texto": "Como discente, e cada laço destruído libera uma onda de choque que causa 2d6+2 de dano de Energia ao alvo agarrado."
},
"fonte": "Livro de regras"
},
{
"nome": "Consumir Manancial",
"circulo": 1,
"elemento": "Morte",
"pe": 1,
"execucao": "Padrão",
"alcance": "Pessoal",
"alvoTipo": "Alvo",
"alvo": "Você",
"duracao": "Instantânea",
"resistencia": "Nenhuma",
"descricao": "Você suga o tempo de vida de plantas, insetos e do solo ao redor, gerando lodo e recebendo 3d6 PV temporários, que somem no fim da cena.",
"discente": {
"pe": 2,
"req": "2º círculo",
"texto": "Os PV temporários passam a 6d6."
},
"verdadeiro": {
"pe": 5,
"req": "3º círculo e afinidade",
"texto": "Área: esfera de 6m de raio centrada em você, resistência Fortitude reduz à metade. Em vez do normal, drena todos os seres vivos da área causando 3d6 de dano de Morte a cada um e você recebe PV temporários iguais ao dano total até o fim da cena."
},
"fonte": "Livro de regras"
},
{
"nome": "Contato Paranormal",
"circulo": 3,
"elemento": "Conhecimento",
"pe": 6,
"execucao": "Completa",
"alcance": "Pessoal",
"alvoTipo": "Alvo",
"alvo": "Você",
"duracao": "1 dia",
"resistencia": "Nenhuma",
"descricao": "Você barganha com o Conhecimento e recebe seis d6. Ao fazer um teste de perícia, pode gastar um deles, rolá-lo e somar ao teste. Sempre que rolar 6, a entidade drena 2 pontos de Sanidade de você. O ritual acaba se os dados acabarem ou sua Sanidade chegar a 0.",
"discente": {
"pe": 4,
"req": "4º círculo",
"texto": "Os dados passam a d8; ao rolar 8, a entidade drena 3 de Sanidade."
},
"verdadeiro": {
"pe": 9,
"req": "4º círculo e afinidade",
"texto": "Os dados passam a d12; ao rolar 12, a entidade drena 5 de Sanidade."
},
"fonte": "Livro de regras"
},
{
"nome": "Controle Mental",
"circulo": 4,
"elemento": "Conhecimento",
"pe": 10,
"execucao": "Padrão",
"alcance": "Médio",
"alvoTipo": "Alvo",
"alvo": "1 pessoa ou animal",
"duracao": "Sustentada",
"resistencia": "Vontade parcial",
"descricao": "Você domina a mente do alvo, que obedece a todos os comandos exceto ordens suicidas. Ao fim de cada turno dele, faz teste de Vontade para se livrar; quem passa fica pasmo por 1 rodada.",
"discente": {
"pe": 5,
"req": "",
"texto": "O alvo passa a ser até cinco pessoas ou animais."
},
"verdadeiro": {
"pe": 10,
"req": "afinidade com Conhecimento",
"texto": "O alvo passa a ser até dez pessoas ou animais."
},
"fonte": "Livro de regras"
},
{
"nome": "Convocação Instantânea",
"circulo": 3,
"elemento": "Energia",
"pe": 6,
"execucao": "Padrão",
"alcance": "Ilimitado",
"alvoTipo": "Alvo",
"alvo": "1 objeto de até 2 espaços",
"duracao": "Instantânea",
"resistencia": "Vontade anula",
"descricao": "Você traz à sua mão um objeto de qualquer lugar, desde que preparado antes com o símbolo do ritual e de no máximo 2 espaços. Se outra pessoa o empunha, ela pode negar com teste de Vontade, mas você descobre onde está o objeto e quem o carrega (ou sua aparência). Por até 1h, pode gastar ação de movimento para devolvê-lo ao local anterior.",
"discente": {
"pe": 4,
"req": "",
"texto": "O alvo passa a ser objeto de até 10 espaços."
},
"verdadeiro": {
"pe": 9,
"req": "",
"texto": "Alvo: 1 recipiente Médio com itens de até 10 espaços; duração permanente. O recipiente fica escondido no Outro Lado e você o convoca a um espaço adjacente livre, ou o devolve, com ação padrão, usando uma miniatura do objeto (utensílio categoria II). Ao conjurar, você perde 1 PE permanentemente."
},
"fonte": "Livro de regras"
},
{
"nome": "Convocar o Algoz",
"circulo": 4,
"elemento": "Morte",
"pe": 10,
"execucao": "Padrão",
"alcance": "1,5m",
"alvoTipo": "Alvo",
"alvo": "1 pessoa",
"duracao": "Sustentada",
"resistencia": "Vontade parcial, Fortitude parcial",
"descricao": "Você cria a imagem do maior medo do alvo, vista com nitidez só por ele (os demais veem um vulto). O algoz surge adjacente a você e, ao fim de cada turno seu, flutua 12m em direção à vítima. Se terminar em alcance curto dela, teste de Vontade ou fica abalada; se terminar adjacente, teste de Fortitude: falha deixa a vítima com 0 PV, sucesso causa 6d6 de dano de Morte (nunca abaixo de 1 PV). Persegue além do alcance do ritual, é incorpóreo e imune a dano; some só se deixar o alvo morrendo ou for dissipado.",
"discente": {
"pe": 0,
"req": "",
"texto": ""
},
"verdadeiro": {
"pe": 0,
"req": "",
"texto": ""
},
"fonte": "Livro de regras"
},
{
"nome": "Corpo Adaptado",
"circulo": 1,
"elemento": "Sangue",
"pe": 1,
"execucao": "Padrão",
"alcance": "Toque",
"alvoTipo": "Alvo",
"alvo": "1 pessoa ou animal",
"duracao": "Cena",
"resistencia": "Vontade parcial, Fortitude parcial",
"descricao": "Você altera a biologia do alvo para ambientes hostis: fica imune a calor e frio extremos, respira na água se respira ar (ou vice-versa) e não sufoca em fumaça densa.",
"discente": {
"pe": 2,
"req": "",
"texto": "A duração passa a 1 dia."
},
"verdadeiro": {
"pe": 5,
"req": "",
"texto": "Alcance curto e alvo pessoas ou animais escolhidos."
},
"fonte": "Livro de regras"
},
{
"nome": "Decadência",
"circulo": 1,
"elemento": "Morte",
"pe": 1,
"execucao": "Padrão",
"alcance": "Toque",
"alvoTipo": "Alvo",
"alvo": "1 ser",
"duracao": "Instantânea",
"resistencia": "Fortitude reduz à metade",
"descricao": "Espirais de trevas em sua mão definham o alvo, que sofre 2d8+2 de dano de Morte.",
"discente": {
"pe": 2,
"req": "",
"texto": "Resistência passa a nenhuma e o dano a 3d8+3. Você transfere as espirais a uma arma e faz um ataque corpo a corpo; se acertar, soma o dano da arma e do ritual."
},
"verdadeiro": {
"pe": 5,
"req": "3º círculo",
"texto": "Alcance pessoal, alvo área de explosão com 6m de raio e dano de 8d8+8, afetando todos os seres na área."
},
"fonte": "Livro de regras"
},
{
"nome": "Definhar",
"circulo": 1,
"elemento": "Morte",
"pe": 1,
"execucao": "Padrão",
"alcance": "Curto",
"alvoTipo": "Alvo",
"alvo": "1 ser",
"duracao": "Cena",
"resistencia": "Fortitude parcial",
"descricao": "Uma lufada de cinzas drena o alvo, que fica fatigado; se passar na resistência, fica vulnerável.",
"discente": {
"pe": 2,
"req": "2º círculo",
"texto": "Em vez do normal, o alvo fica exausto; se passar, fica fatigado."
},
"verdadeiro": {
"pe": 5,
"req": "3º círculo e afinidade com Morte",
"texto": "Como discente, mas o alvo passa a ser até 5 seres."
},
"fonte": "Livro de regras"
},
{
"nome": "Deflagração de Energia",
"circulo": 4,
"elemento": "Energia",
"pe": 10,
"execucao": "Completa",
"alcance": "Pessoal",
"alvoTipo": "Área",
"alvo": "Explosão de 15m de raio",
"duracao": "Instantânea",
"resistencia": "Fortitude parcial",
"descricao": "Você acumula Energia e a libera numa explosão: todos na área sofrem 3d10x10 de dano de Energia e itens tecnológicos (armas de fogo, acessórios, utensílios) quebram. Você não é afetado. Quem passa em Fortitude sofre metade do dano e seus itens voltam a funcionar após 1d4 rodadas.",
"discente": {
"pe": 0,
"req": "",
"texto": ""
},
"verdadeiro": {
"pe": 5,
"req": "",
"texto": "Afeta apenas alvos à sua escolha."
},
"fonte": "Livro de regras"
},
{
"nome": "Desacelerar Impacto",
"circulo": 2,
"elemento": "Morte",
"pe": 3,
"execucao": "Reação",
"alcance": "Curto",
"alvoTipo": "Alvo",
"alvo": "1 ser ou objetos somando até 10 espaços",
"duracao": "Até chegar ao solo ou cena, o que vier primeiro",
"resistencia": "Nenhuma",
"descricao": "O alvo cai lentamente a 18m por rodada, sem sofrer dano. Por ser reação, pode salvar você ou um aliado de quedas inesperadas. Projéteis afetados causam metade do dano. Só funciona em queda livre ou similar, não contra golpes ou mergulhos de atacantes voadores.",
"discente": {
"pe": 3,
"req": "",
"texto": "O total de alvos passa a seres ou objetos somando até 100 espaços."
},
"verdadeiro": {
"pe": 0,
"req": "",
"texto": ""
},
"fonte": "Livro de regras"
},
{
"nome": "Descarnar",
"circulo": 2,
"elemento": "Sangue",
"pe": 3,
"execucao": "Padrão",
"alcance": "Toque",
"alvoTipo": "Alvo",
"alvo": "1 ser",
"duracao": "Instantânea",
"resistencia": "Fortitude parcial",
"descricao": "Lacerações surgem no alvo, que sofre 6d8 de dano (metade corte, metade Sangue) e fica com hemorragia. No início de cada turno dele, teste de Fortitude: falha causa 2d8 de dano de Sangue; passar dois turnos seguidos estanca a hemorragia. Quem passa na resistência inicial sofre metade do dano e não sangra.",
"discente": {
"pe": 3,
"req": "3º círculo",
"texto": "O dano direto passa a 10d8 e o da hemorragia a 4d8."
},
"verdadeiro": {
"pe": 7,
"req": "3º círculo e afinidade",
"texto": "Alvo você, duração sustentada. Seus ataques corpo a corpo causam 4d8 de dano de Sangue adicional e aplicam hemorragia automaticamente; o alvo ainda faz Fortitude no início de seus turnos."
},
"fonte": "Livro de regras"
},
{
"nome": "Detecção de Ameaças",
"circulo": 2,
"elemento": "Conhecimento",
"pe": 3,
"execucao": "Padrão",
"alcance": "Pessoal",
"alvoTipo": "Área",
"alvo": "Esfera de 18m de raio",
"duracao": "Cena",
"resistencia": "Nenhuma",
"descricao": "Você percebe perigos ao redor. Quando um ser hostil ou armadilha entra na área, pode gastar ação de movimento para teste de Percepção (DT 20); se passar, sabe direção e distância do perigo.",
"discente": {
"pe": 3,
"req": "3º círculo",
"texto": "Além do normal, você não fica desprevenido contra perigos detectados e recebe +5 em resistência contra armadilhas."
},
"verdadeiro": {
"pe": 5,
"req": "4º círculo",
"texto": "A duração passa a 1 dia e concede os benefícios de discente."
},
"fonte": "Livro de regras"
},
{
"nome": "Dissonância Acústica",
"circulo": 2,
"elemento": "Energia",
"pe": 3,
"execucao": "Padrão",
"alcance": "Médio",
"alvoTipo": "Área",
"alvo": "Esfera com 6m de raio",
"duracao": "Sustentada",
"resistencia": "Nenhuma",
"descricao": "Você cria uma área de dissonância sonora: todos os seres nela ficam surdos e não podem conjurar rituais.",
"discente": {
"pe": 1,
"req": "",
"texto": "Alvo: 1 objeto. Em vez do normal, ele emana silêncio num raio de 3m; se o dono for involuntário, pode anulá-lo com teste de Vontade."
},
"verdadeiro": {
"pe": 3,
"req": "3º círculo",
"texto": "Duração cena. Em vez do normal, nenhum som sai da área, mas quem está dentro fala, ouve e conjura normalmente."
},
"fonte": "Livro de regras"
},
{
"nome": "Dissipar Ritual",
"circulo": 3,
"elemento": "Medo",
"pe": 6,
"execucao": "Padrão",
"alcance": "Médio",
"alvoTipo": "Área",
"alvo": "1 ser ou objeto, ou esfera com 3m de raio",
"duracao": "Instantânea",
"resistencia": "Nenhuma",
"descricao": "Você dissipa rituais ativos como se sua duração tivesse acabado (não afeta efeitos de rituais instantâneos). Faça teste de Ocultismo: anula rituais com DT igual ou menor que o resultado. Num item amaldiçoado, torna-o mundano por um dia; se alguém o porta, pode negar com teste de Vontade.",
"discente": {
"pe": 0,
"req": "",
"texto": ""
},
"verdadeiro": {
"pe": 0,
"req": "",
"texto": ""
},
"fonte": "Livro de regras"
},
{
"nome": "Distorcer Aparência",
"circulo": 1,
"elemento": "Sangue",
"pe": 1,
"execucao": "Padrão",
"alcance": "Pessoal",
"alvoTipo": "Alvo",
"alvo": "Você",
"duracao": "Cena",
"resistencia": "Vontade desacredita",
"descricao": "Você assume a aparência de outra pessoa (altura, peso, pele, cabelo, voz, impressão digital etc.), com +10 em Enganação para disfarce, sem ganhar habilidades nem alterar outras estatísticas.",
"discente": {
"pe": 2,
"req": "",
"texto": "Alcance curto e alvo 1 ser; alvo involuntário anula com teste de Vontade."
},
"verdadeiro": {
"pe": 5,
"req": "3º círculo",
"texto": "Como discente, mas o alvo passa a ser seres escolhidos."
},
"fonte": "Livro de regras"
},
{
"nome": "Distorção Temporal",
"circulo": 4,
"elemento": "Morte",
"pe": 10,
"execucao": "Padrão",
"alcance": "Pessoal",
"alvoTipo": "Alvo",
"alvo": "Veja texto",
"duracao": "Veja texto",
"resistencia": "Nenhuma",
"descricao": "Você cria um bolsão temporal de 3 rodadas em que age livremente, mas não pode se deslocar nem interagir com seres e objetos. Efeitos contínuos não o afetam e os que você iniciar não afetam a área ao redor. Efeitos de área e de duração maior agem normalmente quando o bolsão acaba.",
"discente": {
"pe": 0,
"req": "",
"texto": ""
},
"verdadeiro": {
"pe": 0,
"req": "",
"texto": ""
},
"fonte": "Livro de regras"
},
{
"nome": "Eco Espiral",
"circulo": 2,
"elemento": "Morte",
"pe": 3,
"execucao": "Padrão",
"alcance": "Curto",
"alvoTipo": "Alvo",
"alvo": "1 ser",
"duracao": "2 rodadas",
"resistencia": "Fortitude reduz à metade",
"descricao": "Surge em suas mãos uma cópia de cinzas do alvo. No início do próximo turno, gaste ação padrão para se concentrar nela, ou ela se dissipa. No segundo turno, gaste ação padrão para descarregá-la: ela explode e o alvo sofre dano de Morte igual ao dano que sofreu na rodada de concentração (Fortitude reduz à metade). Sem isso, dissipa-se.",
"discente": {
"pe": 3,
"req": "",
"texto": "O alvo passa a ser até 5 seres."
},
"verdadeiro": {
"pe": 7,
"req": "4º círculo e afinidade",
"texto": "Duração até 3 rodadas: concentre-se nas duas primeiras e descarregue na terceira."
},
"fonte": "Livro de regras"
},
{
"nome": "Eletrocussão",
"circulo": 1,
"elemento": "Energia",
"pe": 1,
"execucao": "Padrão",
"alcance": "Curto",
"alvoTipo": "Alvo",
"alvo": "1 ser ou objeto",
"duracao": "Instantânea",
"resistencia": "Fortitude parcial",
"descricao": "Uma corrente elétrica atinge o alvo, que sofre 3d6 de dano de eletricidade e fica vulnerável por uma rodada; se passar, sofre metade e evita a condição. Contra objetos eletrônicos, dobra o dano e ignora resistência.",
"discente": {
"pe": 2,
"req": "2º círculo",
"texto": "Alvo vira área de linha de 30m; raio que causa 6d6 de dano de Energia a todos os seres e objetos livres na área."
},
"verdadeiro": {
"pe": 5,
"req": "3º círculo",
"texto": "Área vira alvos escolhidos; um relâmpago por alvo, cada um causando 8d6 de dano de Energia."
},
"fonte": "Livro de regras"
},
{
"nome": "Embaralhar",
"circulo": 1,
"elemento": "Energia",
"pe": 1,
"execucao": "Padrão",
"alcance": "Pessoal",
"alvoTipo": "Alvo",
"alvo": "Você",
"duracao": "Cena",
"resistencia": "Nenhuma",
"descricao": "Você cria três cópias ilusórias que imitam suas ações e confundem inimigos, dando +6 na Defesa. Cada ataque que erra você dissipa uma imagem e reduz o bônus em 2. O oponente precisa ver as cópias; se você estiver invisível ou o atacante de olhos fechados, não há bônus.",
"discente": {
"pe": 2,
"req": "2º círculo",
"texto": "Passa a 5 cópias e bônus de +10 na Defesa."
},
"verdadeiro": {
"pe": 5,
"req": "3º círculo",
"texto": "Passa a 8 cópias e bônus de +16. Além disso, cada cópia destruída emite um clarão que deixa ofuscado por uma rodada o ser que a destruiu."
},
"fonte": "Livro de regras"
},
{
"nome": "Enfeitiçar",
"circulo": 1,
"elemento": "Conhecimento",
"pe": 1,
"execucao": "Padrão",
"alcance": "Curto",
"alvoTipo": "Alvo",
"alvo": "1 pessoa",
"duracao": "Cena",
"resistencia": "Vontade anula",
"descricao": "O alvo fica prestativo e interpreta suas palavras e ações da forma mais favorável, sem ficar sob seu controle. Você ganha +10 em Diplomacia com ele. Alvo hostil ou em combate recebe +5 na resistência. Ação hostil sua ou de aliados contra o alvo dissipa o efeito e ele volta à atitude anterior (ou pior, segundo o mestre).",
"discente": {
"pe": 2,
"req": "2º círculo",
"texto": "Em vez do normal, você sugere uma ação aceitável (a critério do mestre) e o alvo a cumpre; o efeito termina ao executá-la. Pode definir uma condição específica para a sugestão."
},
"verdadeiro": {
"pe": 5,
"req": "3º círculo",
"texto": "Afeta todos os alvos dentro do alcance."
},
"fonte": "Livro de regras"
},
{
"nome": "Esconder dos Olhos",
"circulo": 2,
"elemento": "Conhecimento",
"pe": 3,
"execucao": "Livre",
"alcance": "Pessoal",
"alvoTipo": "Alvo",
"alvo": "Você",
"duracao": "1 rodada",
"resistencia": "Nenhuma",
"descricao": "Você fica invisível com equipamento, com camuflagem total e +15 em Furtividade; seres que não o veem ficam desprevenidos contra seus ataques. Termina se você atacar ou usar habilidade hostil (agir sobre objetos livres ou causar dano indireto não conta). Objetos apanhados ficam invisíveis, luzes não, e partes de itens além do seu alcance natural ficam visíveis.",
"discente": {
"pe": 3,
"req": "3º círculo",
"texto": "Duração sustentada. Em vez do normal, cria esfera de invisibilidade de 3m: você e aliados dentro ficam invisíveis (visíveis se agirem de forma hostil) e quem sair da esfera fica visível."
},
"verdadeiro": {
"pe": 7,
"req": "4º círculo e afinidade",
"texto": "Execução padrão, alcance toque, alvo 1 ser e duração sustentada; o efeito não é dissipado se o alvo atacar ou agir hostilmente."
},
"fonte": "Livro de regras"
},
{
"nome": "Espirais da Perdição",
"circulo": 1,
"elemento": "Morte",
"pe": 1,
"execucao": "Padrão",
"alcance": "Curto",
"alvoTipo": "Alvo",
"alvo": "1 ser",
"duracao": "Cena",
"resistencia": "Nenhuma",
"descricao": "Espirais no corpo do alvo tornam seus movimentos lentos: -1d20 em testes de ataque.",
"discente": {
"pe": 2,
"req": "2º círculo",
"texto": "A penalidade passa a -2d20."
},
"verdadeiro": {
"pe": 8,
"req": "3º círculo",
"texto": "Penalidade de -2d20 e o alvo passa a ser seres escolhidos."
},
"fonte": "Livro de regras"
},
{
"nome": "Ferver Sangue",
"circulo": 3,
"elemento": "Sangue",
"pe": 6,
"execucao": "Padrão",
"alcance": "Curto",
"alvoTipo": "Alvo",
"alvo": "1 ser",
"duracao": "Sustentada",
"resistencia": "Fortitude parcial",
"descricao": "O sangue do alvo ferve. Ao conjurar e no início de cada turno dele, teste de Fortitude: falha causa 4d8 de dano de Sangue e deixa fraco; sucesso causa metade e evita fraco naquele turno. Passar dois turnos seguidos encerra o efeito.",
"discente": {
"pe": 0,
"req": "",
"texto": ""
},
"verdadeiro": {
"pe": 4,
"req": "4º círculo e afinidade",
"texto": "O alvo passa a ser seres escolhidos."
},
"fonte": "Livro de regras"
},
{
"nome": "Fim Inevitável",
"circulo": 4,
"elemento": "Morte",
"pe": 10,
"execucao": "Completa",
"alcance": "Extremo",
"alvoTipo": "Efeito",
"alvo": "Buraco negro com 1,5m de diâmetro",
"duracao": "4 rodadas",
"resistencia": "Fortitude parcial",
"descricao": "Você cria um vácuo em espaço desocupado. No início de cada um dos seus quatro turnos seguintes, todos a até 90m dele, você incluído, fazem Fortitude; falha deixa caído e puxado 30m em direção ao vácuo (objetos soltos também). Gastar ação de movimento para se segurar em objeto fixo dá +5 na resistência. Quem começa o turno tocando o vácuo sofre 100 de dano de Morte por rodada.",
"discente": {
"pe": 5,
"req": "afinidade",
"texto": "Duração 5 rodadas e você não é afetado."
},
"verdadeiro": {
"pe": 10,
"req": "afinidade",
"texto": "Duração 6 rodadas e seres escolhidos dentro do alcance não são afetados."
},
"fonte": "Livro de regras"
},
{
"nome": "Flagelo de Sangue",
"circulo": 2,
"elemento": "Sangue",
"pe": 3,
"execucao": "Padrão",
"alcance": "Toque",
"alvoTipo": "Alvo",
"alvo": "1 pessoa",
"duracao": "Cena",
"resistencia": "Fortitude parcial",
"descricao": "Você toca uma pessoa e grava uma marca escarificada junto com uma ordem (ex.: \"siga-me\"). A cada rodada em que o alvo desobedecer, a marca causa 10d6 de dano de Sangue e o deixa enjoado na rodada (Fortitude reduz o dano à metade e evita a condição). Passar nesse teste dois turnos seguidos apaga a marca.",
"discente": {
"pe": 3,
"req": "3º círculo",
"texto": "O alvo passa a ser 1 ser (exceto criaturas de Sangue)."
},
"verdadeiro": {
"pe": 7,
"req": "4º círculo e afinidade",
"texto": "Como discente, e a duração passa a 1 dia."
},
"fonte": "Livro de regras"
},
{
"nome": "Forma Monstruosa",
"circulo": 3,
"elemento": "Sangue",
"pe": 6,
"execucao": "Padrão",
"alcance": "Pessoal",
"alvoTipo": "Alvo",
"alvo": "Você",
"duracao": "Cena",
"resistencia": "Nenhuma",
"descricao": "Você assume uma forma monstruosa de Sangue: o equipamento se funde ao corpo (inacessível, mas bônus de equipamento se mantêm) e objetos nas mãos viram garras. Fica Grande, com +5 em ataque e dano corpo a corpo e 30 PV temporários. Tomado de fúria, não fala nem conjura e a cada rodada deve atacar o ser mais próximo (aliado ou inimigo), ou se aproximar dele; se for aliado, pode fazer teste de Vontade (DT do ritual) para escolher quem atacar no turno.",
"discente": {
"pe": 3,
"req": "",
"texto": "Além do normal, imunidade a atordoamento, fadiga, sangramento, sono e veneno."
},
"verdadeiro": {
"pe": 9,
"req": "4º círculo e afinidade",
"texto": "Os bônus de ataque e dano passam a +10 e os PV temporários a 50."
},
"fonte": "Livro de regras"
},
{
"nome": "Fortalecimento Sensorial",
"circulo": 1,
"elemento": "Sangue",
"pe": 1,
"execucao": "Padrão",
"alcance": "Pessoal",
"alvoTipo": "Alvo",
"alvo": "Você",
"duracao": "Cena",
"resistencia": "Nenhuma",
"descricao": "Você potencializa seus sentidos e recebe +1d20 em Investigação, Luta, Percepção e Pontaria.",
"discente": {
"pe": 2,
"req": "2º círculo",
"texto": "Além do normal, inimigos sofrem -1d20 em ataques contra você."
},
"verdadeiro": {
"pe": 5,
"req": "4º círculo e afinidade",
"texto": "Além do normal, fica imune a surpreendido e desprevenido e recebe +10 em Defesa e Reflexos."
},
"fonte": "Livro de regras"
},
{
"nome": "Hemofagia",
"circulo": 2,
"elemento": "Sangue",
"pe": 3,
"execucao": "Padrão",
"alcance": "Toque",
"alvoTipo": "Alvo",
"alvo": "1 ser",
"duracao": "Instantânea",
"resistencia": "Fortitude reduz à metade",
"descricao": "Você arranca o sangue do alvo pela pele, causando 6d6 de dano de Sangue, e absorve metade do dano causado como PV.",
"discente": {
"pe": 3,
"req": "",
"texto": "Resistência passa a nenhuma; como parte da execução, pode atacar corpo a corpo com uma arma, somando dano do ataque e do ritual e recuperando metade do total como PV."
},
"verdadeiro": {
"pe": 7,
"req": "4º círculo",
"texto": "Alcance pessoal, alvo você, duração cena. Em vez do normal, a cada rodada gasta ação padrão para tocar 1 ser e causar 4d6 de dano de Sangue, recuperando metade como PV."
},
"fonte": "Livro de regras"
},
{
"nome": "Inexistir",
"circulo": 4,
"elemento": "Conhecimento",
"pe": 10,
"execucao": "Padrão",
"alcance": "Toque",
"alvoTipo": "Alvo",
"alvo": "1 ser",
"duracao": "Instantânea",
"resistencia": "Vontade parcial",
"descricao": "Você toca o alvo para apagá-lo da existência: textos de sua vida brilham na pele e ele sofre 10d12+10 de dano de Conhecimento. Se passar na resistência, sofre 2d12 e fica debilitado por uma rodada. Em qualquer caso, se os PV chegarem a 0 ou menos, ele é apagado sem deixar vestígio.",
"discente": {
"pe": 5,
"req": "",
"texto": "O dano passa a 15d12+15 e o dano resistido a 3d12."
},
"verdadeiro": {
"pe": 10,
"req": "afinidade",
"texto": "O dano passa a 20d12+20 e o dano resistido a 4d12."
},
"fonte": "Livro de regras"
},
{
"nome": "Invadir Mente",
"circulo": 2,
"elemento": "Conhecimento",
"pe": 3,
"execucao": "Padrão",
"alcance": "Médio ou toque",
"alvoTipo": "Alvo",
"alvo": "1 ser ou 2 pessoas voluntárias",
"duracao": "Instantânea ou 1 dia",
"resistencia": "Vontade parcial ou nenhuma",
"descricao": "Escolha um efeito. Rajada mental (alcance médio, alvo 1 ser, instantânea, Vontade parcial): causa 6d6 de dano de Conhecimento e atordoa por uma rodada; passar na resistência reduz o dano à metade e evita o atordoamento (um alvo só é atordoado uma vez por cena). Ligação telepática (alcance toque, 2 pessoas voluntárias, 1 dia): cria elo mental entre duas pessoas (você pode ser uma), que se comunicam à distância.",
"discente": {
"pe": 3,
"req": "3º círculo",
"texto": "Rajada passa a 10d6 de dano. Na ligação, em vez do normal, você vê e ouve pelos sentidos do alvo com ação de movimento para se concentrar; alvo involuntário pode suprimir o ritual por uma hora com Vontade."
},
"verdadeiro": {
"pe": 7,
"req": "4º círculo",
"texto": "Rajada passa a 10d6 e atinge seres escolhidos. Na ligação, vínculo entre até 5 pessoas."
},
"fonte": "Livro de regras"
},
{
"nome": "Invólucro de Carne",
"circulo": 4,
"elemento": "Sangue",
"pe": 10,
"execucao": "Padrão",
"alcance": "Curto",
"alvoTipo": "Efeito",
"alvo": "1 clone seu",
"duracao": "Cena",
"resistencia": "Nenhuma",
"descricao": "De uma poça de sangue surge uma cópia sua, com as mesmas estatísticas e cópia do equipamento mundano, sem consciência (Intelecto e Presença nulos). Com ação de movimento você dá uma ordem, que ela cumpre ao fim de cada turno seu, aceitando até ordens perigosas. Alternativamente, no início do turno você a controla num transe, usando os sentidos dela. Quem interage pode perceber a farsa com Percepção (DT do ritual). A cópia vira sangue coagulado ao chegar a 0 PV ou sair do alcance.",
"discente": {
"pe": 0,
"req": "",
"texto": ""
},
"verdadeiro": {
"pe": 0,
"req": "",
"texto": ""
},
"fonte": "Livro de regras"
},
{
"nome": "Lâmina do Medo",
"circulo": 4,
"elemento": "Medo",
"pe": 10,
"execucao": "Padrão",
"alcance": "Toque",
"alvoTipo": "Alvo",
"alvo": "1 ser",
"duracao": "Instantânea",
"resistencia": "Fortitude parcial",
"descricao": "Você golpeia um alvo adjacente com uma fenda na Realidade. Se falhar em Fortitude, fica com 0 PV e morrendo; se passar, sofre 10d8 de dano de Medo (ignora resistências) e fica apavorado por uma rodada. Quem sobrevive a ficar morrendo por ele tem uma ferida que nunca cicatriza e causa dor constante. Aprender exige um poder de trilha específico.",
"discente": {
"pe": 0,
"req": "",
"texto": ""
},
"verdadeiro": {
"pe": 0,
"req": "",
"texto": ""
},
"fonte": "Livro de regras"
},
{
"nome": "Localização",
"circulo": 2,
"elemento": "Conhecimento",
"pe": 3,
"execucao": "Padrão",
"alcance": "Pessoal",
"alvoTipo": "Área",
"alvo": "Círculo com 90m de raio",
"duracao": "Cena",
"resistencia": "Nenhuma",
"descricao": "Você encontra uma pessoa ou objeto à sua escolha, em termos gerais ou específicos, e sente direção e distância do mais próximo do tipo; pode se mover para continuar buscando. Buscas muito específicas exigem imagem mental precisa, senão o ritual falha e os PE são gastos. Uma fina camada de chumbo bloqueia.",
"discente": {
"pe": 3,
"req": "",
"texto": "Alcance toque, alvo 1 pessoa, duração 1 hora. Em vez do normal, a pessoa descobre o caminho mais direto para entrar ou sair de um lugar (não localiza pessoas/objetos); perde o conhecimento se passar mais de uma hora no trajeto."
},
"verdadeiro": {
"pe": 7,
"req": "4º círculo",
"texto": "A área passa a círculo de 1km de raio."
},
"fonte": "Livro de regras"
},
{
"nome": "Luz",
"circulo": 1,
"elemento": "Energia",
"pe": 1,
"execucao": "Padrão",
"alcance": "Curto",
"alvoTipo": "Alvo",
"alvo": "1 objeto",
"duracao": "Cena",
"resistencia": "Vontade anula",
"descricao": "O objeto emite luz colorida, sem calor, num raio de 9m; guardá-lo interrompe a luz. Se estiver com pessoa involuntária, ela anula com teste de Vontade.",
"discente": {
"pe": 2,
"req": "2º círculo",
"texto": "Alcance longo e efeito de 4 esferas de luz de 10cm de diâmetro, que você posiciona no alcance e move uma vez por rodada com ação livre. Cada uma ilumina 6m de raio sem calor; ser que ocupe o espaço de uma fica ofuscado e sem camuflagem por escuridão ou invisibilidade."
},
"verdadeiro": {
"pe": 5,
"req": "3º círculo",
"texto": "A luz é cálida como a do sol: aliados na área recebem +1d20 em Vontade e inimigos ficam ofuscados."
},
"fonte": "Livro de regras"
},
{
"nome": "Medo Tangível",
"circulo": 4,
"elemento": "Medo",
"pe": 10,
"execucao": "Padrão",
"alcance": "Pessoal",
"alvoTipo": "Alvo",
"alvo": "Você",
"duracao": "Cena",
"resistencia": "Nenhuma",
"descricao": "Seu corpo vira manifestação do Medo: fica imune a atordoado, cego, debilitado, enjoado, envenenado, exausto, fatigado, fraco, lento, ofuscado e paralisado, a doenças e venenos, e não sofre dano extra de críticos e ataques furtivos. Dano balístico, de corte, impacto ou perfuração não reduz seus PV abaixo de 1.",
"discente": {
"pe": 0,
"req": "",
"texto": ""
},
"verdadeiro": {
"pe": 0,
"req": "",
"texto": ""
},
"fonte": "Livro de regras"
},
{
"nome": "Mergulho Mental",
"circulo": 3,
"elemento": "Conhecimento",
"pe": 6,
"execucao": "Padrão",
"alcance": "Toque",
"alvoTipo": "Alvo",
"alvo": "1 pessoa",
"duracao": "Sustentada",
"resistencia": "Vontade parcial",
"descricao": "Você mergulha nos pensamentos do alvo e fica desprevenido. No início de cada turno seu em que sustentar e tocá-lo, o alvo faz Vontade; se falhar, responde uma pergunta de sim ou não sem poder mentir. O que você descobre depende das perguntas e do mestre, rendendo pistas.",
"discente": {
"pe": 0,
"req": "",
"texto": ""
},
"verdadeiro": {
"pe": 4,
"req": "4º círculo",
"texto": "Execução 1 dia, alcance ilimitado, e componente ritualístico: cuba de ouro com água e máscara (acessório categoria II). Faz o mergulho à distância, precisando de informação sobre o alvo (nome completo) e objeto pessoal ou foto."
},
"fonte": "Livro de regras"
},
{
"nome": "Miasma Entrópico",
"circulo": 2,
"elemento": "Morte",
"pe": 3,
"execucao": "Padrão",
"alcance": "Médio",
"alvoTipo": "Área",
"alvo": "Nuvem com 6m de raio",
"duracao": "Instantânea",
"resistencia": "Fortitude parcial",
"descricao": "Uma explosão de emanações tóxicas causa 4d8 de dano químico aos seres na área e os deixa enjoados por 1 rodada; quem passa sofre metade e não enjoa.",
"discente": {
"pe": 3,
"req": "",
"texto": "O dano passa a 6d8 de Morte."
},
"verdadeiro": {
"pe": 7,
"req": "3º círculo",
"texto": "Duração 3 rodadas; quem inicia o turno na área sofre o dano de novo."
},
"fonte": "Livro de regras"
},
{
"nome": "Nuvem de Cinzas",
"circulo": 1,
"elemento": "Morte",
"pe": 1,
"execucao": "Padrão",
"alcance": "Curto",
"alvoTipo": "Efeito",
"alvo": "Nuvem com 6m de raio e 6m de altura",
"duracao": "Cena",
"resistencia": "Nenhuma",
"descricao": "Uma nuvem de fuligem eleva-se do ponto escolhido: seres a até 1,5m têm camuflagem e a partir de 3m têm camuflagem total. Vento forte a dispersa em 4 rodadas, vendaval em 1. Não funciona sob a água.",
"discente": {
"pe": 2,
"req": "2º círculo",
"texto": "Você escolhe seres no alcance ao conjurar; eles enxergam através da nuvem."
},
"verdadeiro": {
"pe": 5,
"req": "3º círculo",
"texto": "A nuvem fica quase sólida: seres dentro têm deslocamento 3m e -2 em ataques."
},
"fonte": "Livro de regras"
},
{
"nome": "Ódio Incontrolável",
"circulo": 1,
"elemento": "Sangue",
"pe": 1,
"execucao": "Padrão",
"alcance": "Toque",
"alvoTipo": "Alvo",
"alvo": "1 pessoa",
"duracao": "Cena",
"resistencia": "Nenhuma",
"descricao": "O alvo entra em frenesi: +2 em ataque e dano corpo a corpo e resistência 5 a balístico, corte, impacto e perfuração. Não pode fazer ações que exijam calma (Furtividade, conjurar rituais) e deve atacar alguém todo turno, mesmo aliado se for o único ao alcance.",
"discente": {
"pe": 2,
"req": "",
"texto": "Além do normal, ao usar agredir pode fazer um ataque corpo a corpo adicional contra o mesmo alvo."
},
"verdadeiro": {
"pe": 5,
"req": "3º círculo e afinidade",
"texto": "Bônus de ataque e dano passam a +5 e o alvo sofre só metade do dano balístico, de corte, impacto e perfuração."
},
"fonte": "Livro de regras"
},
{
"nome": "Ouvir os Sussurros",
"circulo": 1,
"elemento": "Conhecimento",
"pe": 1,
"execucao": "Completa",
"alcance": "Pessoal",
"alvoTipo": "Alvo",
"alvo": "Você",
"duracao": "Instantânea",
"resistencia": "Nenhuma",
"descricao": "Você consulta os sussurros do Outro Lado com uma pergunta de sim ou não sobre algo que fará na mesma cena. O mestre rola 1d6 em segredo: de 2 a 6 você recebe resposta (sim, não ou sim e não); com 1 o ritual falha e dá \"não\", sem você saber. Repetir sobre o mesmo assunto dá sempre o primeiro resultado.",
"discente": {
"pe": 2,
"req": "2º círculo",
"texto": "Execução 1 minuto. Pergunta sobre evento até um dia no futuro; com 2 a 6 vem uma resposta (frase, profecia ou enigma), com pistas; em falha, nenhuma resposta."
},
"verdadeiro": {
"pe": 5,
"req": "3º círculo",
"texto": "Execução 10 minutos e duração 5 rodadas. Uma pergunta por rodada, respondida com sim, não ou ninguém sabe; o mestre rola a falha a cada pergunta, e falha dá \"ninguém sabe\"."
},
"fonte": "Livro de regras"
},
{
"nome": "Paradoxo",
"circulo": 2,
"elemento": "Morte",
"pe": 3,
"execucao": "Padrão",
"alcance": "Médio",
"alvoTipo": "Área",
"alvo": "Esfera com 6m de raio",
"duracao": "Instantânea",
"resistencia": "Fortitude reduz à metade",
"descricao": "Uma implosão de distorção temporal causa 6d6 de dano de Morte a todos os seres na área.",
"discente": {
"pe": 3,
"req": "",
"texto": "Efeito: esfera Média (1,5m de diâmetro), duração cena. Em vez do normal, a esfera causa 4d6 de dano de Morte a quem estiver no seu espaço; você a move 9m com ação de movimento, e um ser sofre dano dela uma vez por rodada."
},
"verdadeiro": {
"pe": 7,
"req": "4º círculo",
"texto": "Dano passa a 13d6. Seres reduzidos a 0 PV fazem Fortitude; se falharem, viram cinzas e morrem."
},
"fonte": "Livro de regras"
},
{
"nome": "Perturbação",
"circulo": 1,
"elemento": "Conhecimento",
"pe": 1,
"execucao": "Padrão",
"alcance": "Curto",
"alvoTipo": "Alvo",
"alvo": "1 pessoa",
"duracao": "1 rodada",
"resistencia": "Vontade anula",
"descricao": "Você dá uma ordem que o alvo ouça (sem precisar entender); se falhar, obedece no próprio turno. Escolha: Fuja (gasta o turno se afastando), Largue (solta itens e não os pega até o próximo turno), Pare (fica pasmo), Sente-se (senta no chão e não levanta até o próximo turno) ou Venha (gasta o turno se aproximando).",
"discente": {
"pe": 2,
"req": "",
"texto": "Alvo passa a 1 ser e adiciona o comando Sofra: dor aguda de 3d8 de dano de Conhecimento e abalado por uma rodada."
},
"verdadeiro": {
"pe": 5,
"req": "3º círculo e afinidade",
"texto": "Alvo passa a até 5 seres, ou adiciona o comando Ataque: o alvo age agredindo outro alvo à sua escolha em alcance médio."
},
"fonte": "Livro de regras"
},
{
"nome": "Poeira da Podridão",
"circulo": 3,
"elemento": "Morte",
"pe": 6,
"execucao": "Padrão",
"alcance": "Médio",
"alvoTipo": "Área",
"alvo": "Nuvem com 6m de raio",
"duracao": "Sustentada",
"resistencia": "Fortitude",
"descricao": "Uma nuvem de poeira apodrece quem está nela. Ao conjurar e no início de cada turno seu, seres e objetos na área sofrem 4d8 de dano de Morte (Fortitude reduz à metade); quem falha não recupera PV por uma rodada.",
"discente": {
"pe": 0,
"req": "",
"texto": ""
},
"verdadeiro": {
"pe": 4,
"req": "",
"texto": "O dano passa a 4d8+16."
},
"fonte": "Livro de regras"
},
{
"nome": "Polarização Caótica",
"circulo": 1,
"elemento": "Energia",
"pe": 1,
"execucao": "Padrão",
"alcance": "Curto",
"alvoTipo": "Alvo",
"alvo": "Você",
"duracao": "Sustentada",
"resistencia": "Vontade anula",
"descricao": "Você gera uma aura magnética e escolhe um efeito. Atrair: com ação de movimento, puxa objeto metálico de espaço 2 ou menor no alcance, que voa às suas mãos ou pés. Repelir: repele objetos de espaço 2 ou menor e você recebe resistência 5 a balístico, corte, impacto e perfuração.",
"discente": {
"pe": 2,
"req": "",
"texto": "A energia é expelida de uma vez, arremessando até 10 objetos (ou 10 espaços), a até 3m uns dos outros. Causam de 1 de dano de impacto por espaço (macios) até 1d6 por espaço (duros ou afiados); seres atingidos fazem Reflexos para metade. Seres podem ser arremessados, com Vontade para evitar; quem bate em superfície sólida sofre 1d6 de impacto a cada 3m voados."
},
"verdadeiro": {
"pe": 5,
"req": "",
"texto": "Alcance médio. Com ação de movimento, levita e move um ser ou objeto de espaço 10 ou menor por até 9m; o ser anula com Vontade. O alvo cai se sair do alcance ou o efeito acabar."
},
"fonte": "Livro de regras"
},
{
"nome": "Possessão",
"circulo": 4,
"elemento": "Conhecimento",
"pe": 10,
"execucao": "Padrão",
"alcance": "Longo",
"alvoTipo": "Alvo",
"alvo": "1 pessoa viva ou morta",
"duracao": "1 dia",
"resistencia": "Vontade anula",
"descricao": "Você projeta sua consciência no corpo de uma pessoa viva ou morta e assume o controle total (se viva, a consciência dela vai para seu corpo inerte). Usa sua ficha com Agilidade, Força, Vigor e deslocamento do alvo. Se o alvo passar, sabe da tentativa e fica imune por um dia. Se um dos envolvidos morrer, a mente sobrevivente fica presa no corpo novo, salvo novo uso do ritual. Voltar ao seu corpo é ação livre.",
"discente": {
"pe": 0,
"req": "",
"texto": ""
},
"verdadeiro": {
"pe": 0,
"req": "",
"texto": ""
},
"fonte": "Livro de regras"
},
{
"nome": "Presença do Medo",
"circulo": 4,
"elemento": "Medo",
"pe": 10,
"execucao": "Padrão",
"alcance": "Pessoal",
"alvoTipo": "Área",
"alvo": "Emanação de 9m de raio",
"duracao": "Sustentada",
"resistencia": "Nenhuma",
"descricao": "Você emana pavor puro. Alvos na área ao conjurar e no início de cada turno deles sofrem 5d8 de dano mental e 5d8 de dano de Medo (Vontade reduz ambos à metade); quem falha fica atordoado por uma rodada (uma vez por cena).",
"discente": {
"pe": 0,
"req": "",
"texto": ""
},
"verdadeiro": {
"pe": 0,
"req": "",
"texto": ""
},
"fonte": "Livro de regras"
},
{
"nome": "Proteção contra Rituais",
"circulo": 2,
"elemento": "Medo",
"pe": 3,
"execucao": "Padrão",
"alcance": "Toque",
"alvoTipo": "Alvo",
"alvo": "1 ser",
"duracao": "Cena",
"resistencia": "Nenhuma",
"descricao": "Uma aura de Medo protege o alvo: resistência 5 a paranormal e +5 em testes de resistência contra rituais e habilidades de criaturas paranormais.",
"discente": {
"pe": 3,
"req": "3º círculo",
"texto": "O alvo passa a até 5 seres tocados."
},
"verdadeiro": {
"pe": 6,
"req": "4º círculo",
"texto": "Até 5 seres tocados, resistência a dano 10 e bônus de +10 nos testes de resistência."
},
"fonte": "Livro de regras"
},
{
"nome": "Purgatório",
"circulo": 3,
"elemento": "Sangue",
"pe": 6,
"execucao": "Padrão",
"alcance": "Curto",
"alvoTipo": "Área",
"alvo": "6m de raio",
"duracao": "Sustentada",
"resistencia": "Fortitude parcial",
"descricao": "Uma poça de sangue pegajoso torna inimigos na área vulneráveis a dano balístico, de corte, impacto e perfuração. Quem tenta sair sofre 6d6 de dano de Sangue e faz Fortitude: se passar, sai; se falhar, a dor o impede de se mover e perde a ação de movimento.",
"discente": {
"pe": 0,
"req": "",
"texto": ""
},
"verdadeiro": {
"pe": 0,
"req": "",
"texto": ""
},
"fonte": "Livro de regras"
},
{
"nome": "Rejeitar Névoa",
"circulo": 2,
"elemento": "Medo",
"pe": 3,
"execucao": "Padrão",
"alcance": "Curto",
"alvoTipo": "Área",
"alvo": "Nuvem de 6m de raio",
"duracao": "Cena",
"resistencia": "Nenhuma",
"descricao": "Um redemoinho de névoa faz rituais conjurados na área custarem +2 PE por círculo e terem a execução aumentada em um passo (livre para movimento, movimento para padrão, padrão para completa, completa para duas rodadas). Anula Cinerária, a menos que o conjurador desta gaste uma ação completa por rodada para mantê-la, neutralizando os dois.",
"discente": {
"pe": 2,
"req": "",
"texto": "Além do normal, a DT de resistência contra rituais conjurados na área diminui em 5."
},
"verdadeiro": {
"pe": 5,
"req": "",
"texto": "Como discente, e o dano de rituais dentro da névoa é sempre mínimo."
},
"fonte": "Livro de regras"
},
{
"nome": "Salto Fantasma",
"circulo": 3,
"elemento": "Energia",
"pe": 6,
"execucao": "Padrão",
"alcance": "Médio",
"alvoTipo": "Alvo",
"alvo": "Você",
"duracao": "Instantânea",
"resistencia": "Nenhuma",
"descricao": "Seu corpo vira Energia e viaja a outro ponto que você tenha observado (pessoalmente, foto, vídeo), sem precisar de linha de efeito, podendo atravessar portas. Depois não pode agir no resto do turno. Não aparece dentro de corpo sólido; sem espaço livre, surge na área vazia mais próxima.",
"discente": {
"pe": 2,
"req": "",
"texto": "Execução reação. Em vez do normal, salta para espaço adjacente (1,5m) e recebe +10 na Defesa e em Reflexos contra um ataque ou efeito prestes a atingi-lo."
},
"verdadeiro": {
"pe": 4,
"req": "",
"texto": "Alcance longo e alvo você e até dois seres voluntários que esteja tocando."
},
"fonte": "Livro de regras"
},
{
"nome": "Sopro do Caos",
"circulo": 2,
"elemento": "Energia",
"pe": 3,
"execucao": "Padrão",
"alcance": "Médio",
"alvoTipo": "Área",
"alvo": "Varia",
"duracao": "Sustentada",
"resistencia": "Veja o texto",
"descricao": "Você altera massas de ar de forma caótica e escolhe um efeito. Ascender: ergue um ser ou objeto Médio, que sobe ou desce até 6m por rodada (ação de movimento), até 30m de altura, sem movimento horizontal; fica vulnerável e alvo involuntário faz Fortitude no início de cada turno para encerrar; também pode fazer manobra derrubar contra voador usando Ocultismo. Sopro: lufada em cone de 4,5m que empurra alvos Médios ou menores (manobra empurrar com Ocultismo, uma rolagem para todos) e age como vento forte; manter exige ação padrão. Vento: cria área de vento forte, aumentando em um passo um vento existente; manter exige ação de movimento.",
"discente": {
"pe": 3,
"req": "",
"texto": "Passa a afetar alvos Grandes."
},
"verdadeiro": {
"pe": 9,
"req": "",
"texto": "Passa a afetar alvos Enormes."
},
"fonte": "Livro de regras"
},
{
"nome": "Tecer Ilusão",
"circulo": 1,
"elemento": "Conhecimento",
"pe": 1,
"execucao": "Padrão",
"alcance": "Médio",
"alvoTipo": "Efeito",
"alvo": "Ilusão que se estende a até 4 cubos de 1,5m",
"duracao": "Cena",
"resistencia": "Vontade desacredita",
"descricao": "Você cria uma ilusão visual ou sonora simples (volume de voz de uma pessoa por cubo de 1,5m), sem cheiros, texturas, temperaturas ou sons complexos. Seres e objetos a atravessam sem dano, mas ela pode esconder uma armadilha ou emboscada. Dissipa-se se você sair do alcance.",
"discente": {
"pe": 2,
"req": "2º círculo",
"texto": "Até 8 cubos de 1,5m e duração sustentada. Combina imagem e som, permite sons complexos, odores, sensações térmicas e táteis (seres só a atravessam passando em Vontade); você a move ou altera com ação livre por rodada. Não causa nem sofre dano; persiste uma rodada após você parar de sustentar."
},
"verdadeiro": {
"pe": 5,
"req": "3º círculo",
"texto": "Ilusão de perigo mortal: ao conjurar e no início de cada turno seu, quem interage faz Vontade; se falhar, acredita e sofre 6d6 de dano de Conhecimento, racionalizando a cada falha. Passar em dois testes seguidos anula o efeito para ele."
},
"fonte": "Livro de regras"
},
{
"nome": "Tela de Ruído",
"circulo": 2,
"elemento": "Energia",
"pe": 3,
"execucao": "Padrão",
"alcance": "Pessoal",
"alvoTipo": "Alvo",
"alvo": "Você",
"duracao": "Cena",
"resistencia": "Nenhuma",
"descricao": "Uma película de energia absorve impacto: você recebe 30 PV temporários, apenas contra dano balístico, de corte, impacto e perfuração. Alternativamente, como reação ao sofrer dano, recebe resistência 15 apenas contra esse dano.",
"discente": {
"pe": 3,
"req": "",
"texto": "Os PV temporários passam a 60 e a resistência a 30."
},
"verdadeiro": {
"pe": 7,
"req": "4º círculo",
"texto": "Alcance curto, alvo 1 ser ou objeto Enorme ou menor. Em vez do normal, cria esfera imóvel do tamanho do alvo que nada atravessa (seres respiram normalmente); o alvo faz Reflexos para não ser aprisionado."
},
"fonte": "Livro de regras"
},
{
"nome": "Teletransporte",
"circulo": 4,
"elemento": "Energia",
"pe": 10,
"execucao": "Padrão",
"alcance": "Toque",
"alvoTipo": "Alvo",
"alvo": "Até 5 seres voluntários",
"duracao": "Instantânea",
"resistencia": "Nenhuma",
"descricao": "Você transforma até 5 seres voluntários e seus equipamentos em energia e os faz reaparecer num local à escolha a até 1.000km. Faça teste de Ocultismo: DT 25 (lugar frequentado), DT 30 (já visitado uma vez), DT 35 (nunca visitado, só descrito por quem esteve lá); sem visita ou descrição, não é possível. Se falhar, chega a lugar parecido mas errado (até 1d10x10 km); se falhar por 5 ou mais, o ritual falha, os PE são gastos e você fica atordoado por 1d4 rodadas.",
"discente": {
"pe": 0,
"req": "",
"texto": ""
},
"verdadeiro": {
"pe": 5,
"req": "",
"texto": "Pode se teletransportar para qualquer local da Terra."
},
"fonte": "Livro de regras"
},
{
"nome": "Tentáculos de Lodo",
"circulo": 3,
"elemento": "Morte",
"pe": 6,
"execucao": "Padrão",
"alcance": "Médio",
"alvoTipo": "Área",
"alvo": "Círculo com 6m de raio",
"duracao": "Cena",
"resistencia": "Nenhuma",
"descricao": "Tentáculos de lodo da Morte surgem de uma fenda. Ao conjurar e no início de cada turno seu, você faz manobra agarrar (Ocultismo no lugar de Luta) contra cada alvo na área; se vencer, o ser é agarrado, e se já estava agarrado sofre 4d6 de dano (metade impacto, metade Morte). A área é terreno difícil e os tentáculos são imunes a dano.",
"discente": {
"pe": 0,
"req": "",
"texto": ""
},
"verdadeiro": {
"pe": 5,
"req": "",
"texto": "O raio passa a 9m e o dano dos tentáculos a 6d6."
},
"fonte": "Livro de regras"
},
{
"nome": "Terceiro Olho",
"circulo": 1,
"elemento": "Conhecimento",
"pe": 1,
"execucao": "Padrão",
"alcance": "Pessoal",
"alvoTipo": "Alvo",
"alvo": "Você",
"duracao": "Cena",
"resistencia": "Nenhuma",
"descricao": "Seus olhos veem auras paranormais em alcance longo, de rituais, itens amaldiçoados e criaturas. Você sabe o elemento e o poder: fraca (rituais de 1º círculo, VD até 80), moderada (2º e 3º círculos, VD 81 a 280), poderosa (4º círculo, VD 281 ou mais). Com ação de movimento, descobre se um ser visível em alcance médio tem poderes paranormais ou conjura rituais, e de quais elementos.",
"discente": {
"pe": 2,
"req": "",
"texto": "A duração passa a 1 dia."
},
"verdadeiro": {
"pe": 5,
"req": "",
"texto": "Também enxerga objetos e seres invisíveis, como formas translúcidas."
},
"fonte": "Livro de regras"
},
{
"nome": "Transfigurar Água",
"circulo": 3,
"elemento": "Energia",
"pe": 6,
"execucao": "Padrão",
"alcance": "Longo",
"alvoTipo": "Área",
"alvo": "Esfera com 30m de raio",
"duracao": "Cena",
"resistencia": "Veja o texto",
"descricao": "Você dá comportamento caótico a um corpo de água e escolhe um efeito. Congelar: água mundana na área congela e nadadores ficam imóveis (escapar: ação padrão e Atletismo contra a DT). Derreter: gelo mundano vira água e o ritual termina (pode criar terreno difícil). Enchente: eleva a água até 4,5m, ou, à escolha, alvo é uma embarcação que ganha +6m de deslocamento. Evaporar: água e gelo mundano somem e seres vivos sofrem 5d8 de dano de Energia (Fortitude reduz à metade; criaturas de Morte sofrem o dobro); o ritual termina. Partir: baixa a água até 4,5m, abrindo caminho seco em água rasa ou criando redemoinho em água profunda (Pilotagem contra a DT livra barcos).",
"discente": {
"pe": 0,
"req": "",
"texto": ""
},
"verdadeiro": {
"pe": 5,
"req": "",
"texto": "O deslocamento da enchente passa a +12m e o dano de evaporar a 10d8."
},
"fonte": "Livro de regras"
},
{
"nome": "Transfigurar Terra",
"circulo": 3,
"elemento": "Energia",
"pe": 6,
"execucao": "Padrão",
"alcance": "Longo",
"alvoTipo": "Área",
"alvo": "9 cubos com 1,5m de lado",
"duracao": "Instantânea",
"resistencia": "Veja o texto",
"descricao": "Você imbui terra, pedra, lama, argila ou areia com Energia e escolhe um efeito. Amolecer: em teto, coluna ou suporte, causa desabamento de 10d6 de dano de impacto (Reflexos reduz à metade); em piso, cria terreno difícil de areia ou argila. Modelar: faz objetos simples Enormes ou menores de pedra ou argila, sem partes móveis, incluindo paredes com cobertura total (RD 8 e 50 PV a cada 3m). Solidificar: lama ou areia vira terra ou pedra, deixando seres na superfície agarrados (soltam-se com ação padrão e Atletismo contra a DT).",
"discente": {
"pe": 3,
"req": "",
"texto": "A área passa a 15 cubos de 1,5m de lado."
},
"verdadeiro": {
"pe": 7,
"req": "4º círculo",
"texto": "Também afeta todos os minerais e metais."
},
"fonte": "Livro de regras"
},
{
"nome": "Transfusão Vital",
"circulo": 2,
"elemento": "Sangue",
"pe": 3,
"execucao": "Padrão",
"alcance": "Toque",
"alvoTipo": "Alvo",
"alvo": "1 ser",
"duracao": "Instantânea",
"resistencia": "Nenhuma",
"descricao": "Você toca o alvo e transfere sua vitalidade: sofre até 30 de dano de Sangue e o alvo recupera a mesma quantidade de PV. Você não pode ficar com menos de 1 PV por este ritual.",
"discente": {
"pe": 3,
"req": "3º círculo",
"texto": "Pode transferir até 50 PV."
},
"verdadeiro": {
"pe": 7,
"req": "4º círculo",
"texto": "Pode transferir até 100 PV."
},
"fonte": "Livro de regras"
},
{
"nome": "Velocidade Mortal",
"circulo": 2,
"elemento": "Morte",
"pe": 3,
"execucao": "Padrão",
"alcance": "Curto",
"alvoTipo": "Alvo",
"alvo": "1 ser",
"duracao": "Sustentada",
"resistencia": "Nenhuma",
"descricao": "Você acelera o alvo, que pode fazer uma ação de movimento adicional por turno, sem poder usá-la para conjurar rituais.",
"discente": {
"pe": 3,
"req": "",
"texto": "Em vez da ação de movimento, o alvo recebe uma ação padrão adicional por turno."
},
"verdadeiro": {
"pe": 7,
"req": "4º círculo e afinidade",
"texto": "O alvo passa a ser alvos escolhidos."
},
"fonte": "Livro de regras"
},
{
"nome": "Vidência",
"circulo": 3,
"elemento": "Conhecimento",
"pe": 6,
"execucao": "Completa",
"alcance": "Ilimitado",
"alvoTipo": "Alvo",
"alvo": "1 ser",
"duracao": "5 rodadas",
"resistencia": "Vontade anula",
"descricao": "Por uma superfície reflexiva você vê e ouve um ser escolhido a qualquer distância e seus arredores (cerca de 6m). No início de cada turno dele, o alvo faz resistência para impedir a vidência naquele turno; passar em dois testes seguidos encerra o ritual e o torna imune por uma semana. Exige informação sobre o alvo (nome ou foto), que modifica o teste: mínimo +10; algumas informações ou já visto +5; conhece bem 0; pertence pessoal -5; parte do corpo -10.",
"discente": {
"pe": 0,
"req": "",
"texto": ""
},
"verdadeiro": {
"pe": 0,
"req": "",
"texto": ""
},
"fonte": "Livro de regras"
},
{
"nome": "Vínculo de Sangue",
"circulo": 4,
"elemento": "Sangue",
"pe": 10,
"execucao": "Padrão",
"alcance": "Curto",
"alvoTipo": "Alvo",
"alvo": "1 ser",
"duracao": "Cena",
"resistencia": "Fortitude anula",
"descricao": "Você marca a si e ao alvo com um símbolo de Sangue. Sempre que você sofrer dano, o alvo faz Fortitude; se falhar, você sofre metade do dano e ele a outra metade. Pode conjurar com efeito inverso, recebendo metade de todo dano que o alvo sofreria. Alvos voluntários não fazem teste.",
"discente": {
"pe": 0,
"req": "",
"texto": ""
},
"verdadeiro": {
"pe": 0,
"req": "",
"texto": ""
},
"fonte": "Livro de regras"
},
{
"nome": "Vomitar Pestes",
"circulo": 3,
"elemento": "Sangue",
"pe": 6,
"execucao": "Padrão",
"alcance": "Médio",
"alvoTipo": "Efeito",
"alvo": "1 enxame Grande (quadrado de 3m)",
"duracao": "Sustentada",
"resistencia": "Reflexos reduz à metade",
"descricao": "Você vomita um enxame de criaturas de Sangue num ponto adjacente; ele passa pelo espaço de outros seres. No fim de cada turno seu, causa 5d12 de dano de Sangue a quem estiver no espaço dele (Reflexos reduz à metade). Você o move 12m com ação de movimento.",
"discente": {
"pe": 2,
"req": "",
"texto": "Além do normal, quem falha em Reflexos fica agarrado; escapa com ação padrão e Acrobacia ou Atletismo, e mover o enxame o liberta."
},
"verdadeiro": {
"pe": 5,
"req": "",
"texto": "O enxame vira Enorme (cubo de 6m de lado) e ganha voo de 18m."
},
"fonte": "Livro de regras"
},
{
"nome": "Zerar Entropia",
"circulo": 3,
"elemento": "Morte",
"pe": 6,
"execucao": "Padrão",
"alcance": "Curto",
"alvoTipo": "Alvo",
"alvo": "1 pessoa",
"duracao": "Cena",
"resistencia": "Vontade parcial",
"descricao": "Você zera a entropia do alvo em relação ao ambiente, deixando-o paralisado; se passar, fica lento. No início de cada turno dele, pode gastar ação completa para novo teste de Vontade e encerrar o efeito se passar.",
"discente": {
"pe": 4,
"req": "4º círculo",
"texto": "O alvo passa a ser 1 ser."
},
"verdadeiro": {
"pe": 11,
"req": "4º círculo",
"texto": "O alvo passa a ser seres escolhidos."
},
"fonte": "Livro de regras"
}
];
