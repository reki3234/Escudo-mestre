/* Condições de Ordem Paranormal — resumos em texto próprio (confira os números no seu exemplar do livro) */
(function () {
  const C = (n, cat, e) => ({ n, cat, e });
  OP.CONDICOES = [
    C('Abalado', 'Medo', '−1d20 em testes de perícia. Abalado de novo vira Apavorado.'),
    C('Apavorado', 'Medo', '−2d20 em testes de perícia e não se aproxima por vontade própria da fonte do medo.'),
    C('Alquebrado', 'Mental', 'Habilidades e rituais custam +1 PE.'),
    C('Confuso', 'Mental', 'Age ao acaso na rodada (role na tabela de confusão do livro).'),
    C('Esmorecido', 'Mental', '−2d20 em testes de Intelecto e Presença.'),
    C('Frustrado', 'Mental', '−1d20 em testes de Intelecto e Presença.'),
    C('Fascinado', 'Mental', '−2d20 em Percepção; só presta atenção ao que o fascina.'),
    C('Pasmo', 'Mental', 'Não pode fazer ações.'),
    C('Agarrado', 'Movimento', 'Desprevenido e imóvel; −1d20 em ataques.'),
    C('Enredado', 'Movimento', 'Lento e vulnerável; −1d20 em ataques.'),
    C('Imóvel', 'Movimento', 'Deslocamento reduzido a 0.'),
    C('Lento', 'Movimento', 'Deslocamento pela metade; não corre nem investe.'),
    C('Paralisado', 'Movimento', 'Imóvel e indefeso; só faz ações puramente mentais.'),
    C('Caído', 'Movimento', '−2d20 em ataques corpo a corpo, deslocamento 1,5 m e fica mais fácil de ser acertado de perto.'),
    C('Debilitado', 'Físico', '−2d20 em testes de Agilidade, Força e Vigor e perícias deles.'),
    C('Fraco', 'Físico', '−1d20 em testes de Agilidade, Força e Vigor e perícias deles.'),
    C('Fatigado', 'Físico', 'Fraco e vulnerável.'),
    C('Exausto', 'Físico', 'Debilitado, lento e vulnerável.'),
    C('Enjoado', 'Físico', 'Só pode fazer uma ação padrão ou de movimento por rodada.'),
    C('Doente', 'Físico', 'Sofre os efeitos da doença (definidos por ela).'),
    C('Envenenado', 'Físico', 'Sofre os efeitos do veneno (definidos por ele).'),
    C('Cego', 'Sentidos', 'Desprevenido e lento; −2d20 em testes de Agilidade e Força; erra ataques com mais frequência.'),
    C('Ofuscado', 'Sentidos', '−1d20 em ataques e Percepção.'),
    C('Surdo', 'Sentidos', 'Não ouve; −2d20 em Iniciativa e Percepção baseada em audição.'),
    C('Desprevenido', 'Vulnerável', '−5 na Defesa e −1d20 em Reflexos.'),
    C('Surpreendido', 'Vulnerável', 'Desprevenido e sem reações.'),
    C('Vulnerável', 'Vulnerável', '−2 na Defesa.'),
    C('Indefeso', 'Vulnerável', 'Desprevenido, −10 na Defesa e falha automática em Reflexos; pode sofrer golpe de misericórdia.'),
    C('Em chamas', 'Dano contínuo', '1d6 de dano de fogo por rodada; gasta uma ação padrão para apagar.'),
    C('Sangrando', 'Dano contínuo', 'Perde PV a cada rodada até estancar (teste de Vigor).'),
    C('Atordoado', 'Incapacitação', 'Desprevenido e não pode fazer ações.'),
    C('Inconsciente', 'Incapacitação', 'Indefeso e sem ações; cai no chão.'),
    C('Petrificado', 'Incapacitação', 'Inconsciente e com resistência a dano.'),
    C('Morrendo', 'Incapacitação', 'Chegou a 0 PV: inconsciente e a morte se aproxima (veja a regra de morte do livro).')
  ];
  OP.CONDICAO_CATS = ['Medo', 'Mental', 'Movimento', 'Físico', 'Sentidos', 'Vulnerável', 'Dano contínuo', 'Incapacitação'];
})();
